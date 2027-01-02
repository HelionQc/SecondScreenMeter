# Second Screen Meter

[EN](README.md) · **FR** · Aussi disponible en anglais

**Tout votre combat McM, en direct, sur l'écran que vous n'utilisez presque pas.** Un compteur de combat gratuit pour le Monde contre Monde de Guild Wars 2, créé par Helion.

> Outil de fans non officiel. Ni créé, ni approuvé, ni soutenu par ArenaNet, NCSOFT ou ArcDPS. À utiliser à vos propres risques.

![Le compteur avec les dégâts, les soins, les avantages, les purifications et les suppressions d'avantages](img/fr/app-gold.webp)

[**▶ Lire la vidéo de 41 secondes**](https://helionqc.github.io/SecondScreenMeter/fr.html#video)

**[Voir la page](https://helionqc.github.io/SecondScreenMeter/fr.html)** · **[Exemple de rapport de raid](https://helionqc.github.io/SecondScreenMeter/example/?lang=fr)**

## État

Version de test bêta. Elle marche, mais vous pouvez trouver des problèmes. Il y a deux téléchargements pour Windows 10 ou 11, et un seul suffit :

- **[Version navigateur](https://helionqc.github.io/SecondScreenMeter/download/SecondScreenMeterBrowser.zip)** (recommandée) : seulement le fichier d'add-on, sans appli. Le compteur s'ouvre dans Edge ou Chrome.
- **[Appli Windows](https://helionqc.github.io/SecondScreenMeter/download/SecondScreenMeterApp.zip)** : l'appli et le même fichier d'add-on. Elle a des overlays transparents.

**Langue :** le compteur s'affiche en français si votre PC est en français. Sinon, cliquez sur **Français** en bas du menu de gauche.

## Ce qu'il fait

- **Navigateur ou appli** : le compteur s'ouvre dans Edge ou Chrome sur `localhost:8317`, ou dans une appli Windows, avec des mises à jour en un clic
- **Vue smartphone et tablette** sur votre Wi-Fi : le compteur affiche un code sur votre PC, scannez-le avec l'appareil photo, touchez le lien, c'est fait. En lecture seule, avec vos onglets du PC
- **En direct** (facultatif) : un lien pour regarder votre combat en cours, par exemple pour un ami sur GeForce NOW
- **Fenêtres en direct** pour les dégâts, la contribution aux mises à terre, les soins, la barrière, les avantages, les purifications, les suppressions d'avantages, le contrôle, les interruptions, les dégâts évités, les équipes et plus
- **Spikes de dégâts** : les plus gros moments de chaque joueur, de l'escouade et de vous-même, avec des graphiques
- **Overlays** au-dessus du jeu, avec un fond transparent et un verrou qui laisse passer les clics
- **Rapports de raid** en page web sur votre propre GitHub, pour une session ou pour un commandant
- **Messages Discord** pour un combat, un raid entier, ou chaque combat automatiquement, en anglais ou en français
- **Modèles** : 24 prêts à l'emploi, dont six pour smartphones et tablettes, ou les vôtres, à partager avec un code court
- **Profil** : builds, garde-robe et équipement depuis l'API officielle, avec des liens à coller dans le chat du jeu
- **Votre propre style** : 10 thèmes, 10 polices, 10 couleurs de titre ou la vôtre, icônes d'onglets, image d'arrière-plan

![Fenêtres des spikes de dégâts](img/fr/spikes.webp)

Chaque étape, avec la clé API, le smartphone, les rapports de raid, le direct et la musique : **[lire le Guide](https://helionqc.github.io/SecondScreenMeter/guide.fr.html)**

## Installer

Il vous faut Windows 10 ou 11 et [ArcDPS](https://www.deltaconnected.com/arcdps/) qui marche déjà dans le jeu. Pour les chiffres de soins, installez aussi [ArcDPS Healing Stats](https://github.com/Krappa322/arcdps_healing_stats).

1. Fermez le jeu et extrayez le zip.
2. Copiez `arcdps_secondscreen.dll` à côté de `Gw2-64.exe`.
3. **Version navigateur :** lancez le jeu, puis ouvrez `http://localhost:8317` dans Edge ou Chrome. **Appli Windows :** gardez `SecondScreenMeter.exe` et `WebView2Loader.dll` ensemble dans un dossier, lancez l'appli, puis le jeu.

Avec l'appli Windows, Windows peut dire « application non reconnue », car elle est nouvelle et non signée. Vous pouvez comparer vos fichiers avec [CHECKSUMS.txt](CHECKSUMS.txt) avant de décider de les lancer.

Si votre antivirus bloque un fichier, laissez-le bloqué et signalez-le ici. Ne désactivez pas votre antivirus.

## Bon à savoir

- Il ne fait qu'afficher des informations : aucune touche, aucune automatisation.
- **Petit délai :** les chiffres en direct ont un léger retard sur le jeu. Les comptes plus complets arrivent quelques secondes après chaque combat.
- Les chiffres en direct peuvent manquer des joueurs loin de vous. La lecture du log ArcDPS après le combat les corrige.
- Les combats restent sur votre PC, sauf si vous les publiez ou les partagez. Les rapports et messages montrent le nom des joueurs, ou seulement les classes et spécialisations avec l'option Anonyme.
- Les noms de joueurs des images et de l'exemple sont inventés.
- Le nom des compétences vient des logs et reste en anglais.

## Crédits

Créé par [Helion](https://github.com/HelionQc).

**Merci** à [deltaconnected](https://www.deltaconnected.com/arcdps/) pour ArcDPS, qui donne au compteur ses données de combat, et à [Krappa322](https://github.com/Krappa322/arcdps_healing_stats) pour ArcDPS Healing Stats, qui partage les soins et la barrière. Ce compteur n'existerait pas sans eux. Ils ne l'ont pas créé et n'en assurent pas le support.

Certains chiffres d'équipes McM viennent de WvW Fight Analysis, Copyright (c) 2023 Raidcore.GG, licence MIT. Les termes français du jeu ont été vérifiés avec le [Guild Wars 2 Wiki Français](https://wiki-fr.guildwars2.com/wiki/Accueil). Voir [THIRD-PARTY.txt](THIRD-PARTY.txt).

## Licence et confidentialité

Copyright (c) 2026 Helion. Gratuit pour un usage personnel et non commercial. Partagez le lien, pas des copies ni des versions modifiées. Voir la [licence et la confidentialité](https://helionqc.github.io/SecondScreenMeter/legal.fr.html). En cas de différence, la version anglaise compte.

© ArenaNet LLC. All rights reserved. NCSOFT, ArenaNet, Guild Wars, Guild Wars 2, GW2, Heart of Thorns, Path of Fire, End of Dragons, Secrets of the Obscure, Janthir Wilds, Visions of Eternity, and all associated logos, designs, and composite marks are trademarks or registered trademarks of NCSOFT Corporation. All other trademarks are the property of their respective owners.
