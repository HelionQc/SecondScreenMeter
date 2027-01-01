// Second Screen Meter relay, (c) 2026 Helion. See LICENSE.txt.
// Passes the numbers of a live fight from the meter to the people who have the link. It keeps no history:
// only the last picture, in memory, and it forgets everything when the link ends.
import { DurableObject } from 'cloudflare:workers';

const VERSION = '1';
const CODE = /^[A-Za-z0-9_-]{22}$/, KEY = /^[A-Za-z0-9_-]{43}$/, PASS = /^[\w.-]{40,3000}$/;
const DAY = 86400000, MAX_VIEWERS = 100, MAX_BYTES = 262144;
const CORS = { 'Access-Control-Allow-Origin': '*', 'Cache-Control': 'no-store', 'X-Content-Type-Options': 'nosniff' };
const say = (o, status = 200) => new Response(JSON.stringify(o), { status, headers: { ...CORS, 'Content-Type': 'application/json' } });
const hash = async t => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)))].map(b => b.toString(16).padStart(2, '0')).join('');

export default {
  async fetch(req, env) {
    const url = new URL(req.url), live = name => env.LIVE.get(env.LIVE.idFromName(name));
    if (req.method === 'OPTIONS') return new Response(null, { headers: { ...CORS, 'Access-Control-Allow-Methods': 'GET, POST', 'Access-Control-Allow-Headers': 'Content-Type' } });
    if (url.pathname === '/' && req.method === 'GET') return say({ relay: 'second-screen-meter', version: VERSION });
    // the first meter that connects owns this relay. After that, only its key can go live here
    if (url.pathname === '/claim' && req.method === 'POST') {
      const key = (await req.text()).slice(0, 100);
      return KEY.test(key) ? say({ relay: 'second-screen-meter', version: VERSION, yours: await live('owner').own(await hash(key), true) }) : say({ error: 'key' }, 400);
    }
    const m = url.pathname.match(/^\/(host|watch)\/([^/]+)$/);
    if (!m || !CODE.test(m[2])) return say({ error: 'not found' }, 404);
    if (req.headers.get('Upgrade') !== 'websocket') return say({ error: 'websocket' }, 426);
    return live('live:' + m[2]).fetch(req);
  }
};

export class Live extends DurableObject {
  last = [];                                            // [look, numbers], as they came
  constructor(ctx, env) { super(ctx, env); ctx.setWebSocketAutoResponse(new WebSocketRequestResponsePair('ping', 'pong')); }   // keeps a quiet line open
  async own(h, claim) {
    const has = await this.ctx.storage.get('owner');
    if (!has && claim) { await this.ctx.storage.put('owner', h); return true; }
    return has === h;
  }
  async fetch(req) {
    const host = new URL(req.url).pathname.startsWith('/host/'), [a, b] = Object.values(new WebSocketPair());
    if (host) { this.ctx.acceptWebSocket(b, ['new']); return new Response(null, { status: 101, webSocket: a }); }
    const until = await this.ctx.storage.get('until');
    if (!until || until <= Date.now() || this.watching() >= MAX_VIEWERS) {
      b.accept(); b.close(until > Date.now() ? 4013 : 4004, until > Date.now() ? 'full' : 'ended');
      return new Response(null, { status: 101, webSocket: a });
    }
    this.ctx.acceptWebSocket(b, ['watch']);
    b.serializeAttachment({ id: crypto.randomUUID(), n: 0, at: 0 });
    b.send(JSON.stringify({ r: 'state', on: !!this.host(), until }));
    for (const x of this.last) if (x) b.send(x);
    this.count(!this.last[0] || !this.last[1]);
    return new Response(null, { status: 101, webSocket: a });
  }
  host() { return this.ctx.getWebSockets('new').find(w => w.readyState === 1 && (w.deserializeAttachment() || {}).ok); }
  watching(but) { return this.ctx.getWebSockets('watch').filter(w => w !== but && w.readyState === 1).length; }
  count(want, but) { const h = this.host(); if (h) try { h.send(JSON.stringify({ r: 'watching', n: this.watching(but), want: !!want })); } catch {} }
  all(m) { for (const w of this.ctx.getWebSockets('watch')) try { w.send(m); } catch {} }

  async webSocketMessage(ws, m) {
    if (!this.ctx.getTags(ws).includes('new')) {        // a viewer can only look, or ask the meter "which line is mine?"
      const v = ws.deserializeAttachment(), now = Date.now(); let q; try { q = typeof m === 'string' && m.length < 4000 && JSON.parse(m); } catch { }
      if (!q || q.r !== 'me' || !PASS.test(q.t) || v.n >= 60) { ws.close(4003, 'look only'); return; }
      if (now - v.at < 2000) return;
      ws.serializeAttachment({ id: v.id, n: v.n + 1, at: now });
      const h = this.host(); if (h) try { h.send(JSON.stringify({ r: 'me', id: v.id, t: q.t })); } catch { }
      return;                                           // passed on, never kept
    }
    const me = ws.deserializeAttachment();
    if (!me) {                                          // the first message of a meter: who it is, and until when
      let q; try { q = JSON.parse(m); } catch { }
      if (!q || !KEY.test(q.key) || !(q.until > Date.now()) || q.until > Date.now() + DAY + 60000
        || !await this.env.LIVE.get(this.env.LIVE.idFromName('owner')).own(await hash(q.key), false)) { ws.close(4001, 'not yours'); return; }
      const s = this.ctx.storage, was = await s.get('until');
      if (was === 0 || (was && was <= Date.now())) { ws.close(4004, 'ended'); return; }   // an ended link never comes back
      const until = was || Math.floor(q.until);
      if (!was) { await s.put('until', until); await s.setAlarm(until); }
      const old = this.host(); if (old) old.close(4009, 'replaced');
      ws.serializeAttachment({ ok: 1 });
      ws.send(JSON.stringify({ r: 'live', until })); this.all(JSON.stringify({ r: 'state', on: true, until })); this.count(true);
      return;
    }
    if (typeof m === 'string') { 
      if (m === 'stop') return this.end();
      let q; try { q = m.length < 400 && JSON.parse(m); } catch { }
      if (q && q.r === 'you' && typeof q.n === 'string') for (const w of this.ctx.getWebSockets('watch')) if (w.readyState === 1 && w.deserializeAttachment().id === q.id) w.send(JSON.stringify({ r: 'you', n: q.n.slice(0, 64) }));
      return;
    }
    const kind = new Uint8Array(m)[0];                  // 1: look and tabs, 2: numbers. The rest of the packet is not read here
    if (m.byteLength > MAX_BYTES || (kind !== 1 && kind !== 2)) return;
    this.last[kind - 1] = m; this.all(m);
  }
  webSocketClose(ws) {
    const meter = this.ctx.getTags(ws).includes('new');
    if (!meter) { const h = this.host(); if (h) try { h.send(JSON.stringify({ r: 'gone', id: ws.deserializeAttachment().id })); } catch { } this.count(false, ws); }
    else if ((ws.deserializeAttachment() || {}).ok && !this.ctx.getWebSockets('new').some(w => w !== ws && w.readyState === 1 && (w.deserializeAttachment() || {}).ok)) this.all(JSON.stringify({ r: 'state', on: false }));
    try { ws.close(); } catch {}
  }
  webSocketError(ws) { this.webSocketClose(ws); }
  async end() {
    this.last = []; await this.ctx.storage.put('until', 0); await this.ctx.storage.setAlarm(Date.now() + 2 * DAY);
    for (const w of this.ctx.getWebSockets()) try { w.send('{"r":"ended"}'); w.close(4004, 'ended'); } catch {}
  }
  async alarm() {                                       // the link is over; two days later even its name is forgotten
    if (await this.ctx.storage.get('until')) await this.end(); else await this.ctx.storage.deleteAll();
  }
}
