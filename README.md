# Second Screen Meter

**EN** · [FR](README.fr.md) · Also available in French

**Your whole WvW fight, live, on the screen you barely use.** A free combat meter for Guild Wars 2 World versus World, made by Helion.

> Unofficial fan tool. Not made, approved or supported by ArenaNet, NCSOFT or ArcDPS. Use at your own risk.

![The meter with damage, healing, boons, cleanses and strips](img/app-gold.webp)

[**▶ Play the 41 second video**](https://helionqc.github.io/SecondScreenMeter/#video)

[<img src="img/preview.gif" width="300" alt="Preview of the video: damage, healing, spikes, saved fights, themes and the smartphone view">](https://helionqc.github.io/SecondScreenMeter/#video)

**[Visit the page](https://helionqc.github.io/SecondScreenMeter/)** · **[Example raid report](https://helionqc.github.io/SecondScreenMeter/example/)**

## Status

Beta test version. It works, but you may find problems. There are two downloads for Windows 10 or 11, and you only need one:

- **[Browser version](https://helionqc.github.io/SecondScreenMeter/download/SecondScreenMeterBrowser.zip)** (recommended, 0.8 MB): only the add-on file, no app. The meter opens in Edge or Chrome.
- **[Windows app](https://helionqc.github.io/SecondScreenMeter/download/SecondScreenMeterApp.zip)** (1.3 MB): the app and the same add-on file. It has see-through overlays.

## What it does

- **Browser or app**: the meter opens in Edge or Chrome at `localhost:8317`, or in a Windows app, both with one-click updates
- **Smartphone and tablet view** on your home Wi-Fi: the meter on your PC shows a code, scan it with the camera, tap the link, done. View only, with your tabs from the PC
- **Go live** (optional): a link for people to look at your current fight, for example a friend on GeForce NOW
- **Live windows** for damage, down contribution, healing, barrier, boons, cleanses, strips, crowd control, interrupts, damage avoided, teams and more
- **Spike damage**: the biggest moments of each player, the squad and yourself, with graphs
- **Overlays** above the game, with a see-through background and a lock that lets clicks through
- **Raid reports** as a web page on your own GitHub, for a session or for one commander
- **Discord posts** for one fight, a whole raid, or every fight automatically
- **Setups**: 24 ready-made ones, six of them for smartphones and tablets, or save and share your own with a short code
- **Profile**: builds, fashion and gear from the official API, with links to paste in the game's chat
- **Your own look**: 10 themes, 10 fonts, 10 title colours or your own colour, tab icons, background image

![Spike damage windows](img/spikes.webp)

| Raid report | Neon Pulse theme |
| --- | --- |
| ![Raid report](img/report.webp) | ![Neon Pulse theme](img/app-neon.webp) |

Every step, with API key, smartphone, raid reports, Go live and music: **[read the Guide](https://helionqc.github.io/SecondScreenMeter/guide.html)**

## Install

You need Windows 10 or 11 and [ArcDPS](https://www.deltaconnected.com/arcdps/) already working in the game. For healing numbers, also install [ArcDPS Healing Stats](https://github.com/Krappa322/arcdps_healing_stats).

1. Close the game and extract the zip.
2. Copy `arcdps_secondscreen.dll` next to `Gw2-64.exe`.
3. **Browser version:** start the game, then open `http://localhost:8317` in Edge or Chrome. **Windows app:** keep `SecondScreenMeter.exe` and `WebView2Loader.dll` together in one folder, start it, then start the game.

With the Windows app, Windows may say "unrecognized app", because it is new and not signed. You can compare your files with [CHECKSUMS.txt](CHECKSUMS.txt) before you decide to run them.

If your antivirus blocks a file, leave it blocked and open an issue here. Do not turn your antivirus off.

## Good to know

- It only displays information: no key presses, no automation.
- **Small delay:** live numbers run a little behind the game. The fuller counts come a few seconds after each fight. Raid reports and updates can take a minute or two to show up on GitHub.
- Live numbers can miss players far from you. Reading the ArcDPS log after the fight corrects them.
- Fights stay on your PC unless you publish or share them. Reports and posts show player names, or only classes and specializations with the Anonymous option.
- Player names in the pictures and the example are made up.
- `app.html` and `update.json` are read by the Update button in the app and in the browser.

## Credits

Made by [Helion](https://github.com/HelionQc).

**Thank you** to [deltaconnected](https://www.deltaconnected.com/arcdps/) for ArcDPS, which gives the meter its combat data, and to [Krappa322](https://github.com/Krappa322/arcdps_healing_stats) for ArcDPS Healing Stats, which shares healing and barrier. This meter could not exist without them. They did not make it and do not support it.

Some WvW team numbers come from WvW Fight Analysis, Copyright (c) 2023 Raidcore.GG, MIT licence. See [THIRD-PARTY.txt](THIRD-PARTY.txt).

## Licence and privacy

Copyright (c) 2026 Helion. Free for personal, non-commercial use. Please share the link, not copies or changed versions. See [LICENSE.txt](LICENSE.txt) and the [privacy notes](https://helionqc.github.io/SecondScreenMeter/legal.html#privacy).

© ArenaNet LLC. All rights reserved. NCSOFT, ArenaNet, Guild Wars, Guild Wars 2, GW2, Heart of Thorns, Path of Fire, End of Dragons, Secrets of the Obscure, Janthir Wilds, Visions of Eternity, and all associated logos, designs, and composite marks are trademarks or registered trademarks of NCSOFT Corporation. All other trademarks are the property of their respective owners.
