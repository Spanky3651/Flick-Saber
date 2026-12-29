<div align="center">

# Flick Saber

**A two-thumb rhythm game for your phone that plays real Beat Saber custom maps from [BeatSaver](https://beatsaver.com), in a single HTML file.**

[![Live App](https://img.shields.io/badge/▶_play_now-flicksaber.com-1e6bff?style=flat-square&labelColor=0d1117)](https://flicksaber.com/?utm_source=github&utm_campaign=readme-flick-saber)
[![No Install](https://img.shields.io/badge/install-optional-ff1e3c?style=flat-square&labelColor=0d1117)](#getting-started)

### **[▶ Play on your phone](https://flicksaber.com/?utm_source=github&utm_campaign=readme-flick-saber)**

| <img src="docs/play.jpg" width="200" alt="Playing a song: red and blue boxes fly down a dark arena toward two frames, with a swipe pad for each thumb" /> | <img src="docs/songs.jpg" width="200" alt="My songs: saved songs with covers, best scores and sorting" /> | <img src="docs/song.jpg" width="200" alt="A song's sheet: difficulty, how many notes to play, and box travel time" /> | <img src="docs/results.jpg" width="200" alt="Results: a chart of where you missed, with practice from that spot" /> |
| :---: | :---: | :---: | :---: |
| Playing | My songs | Picking a chart | Results and practice |

</div>

---

## What is this?

Beat Saber maps, on your phone, played with your thumbs. Boxes fly at you in time with the music. The left pad cuts red, the right pad cuts blue, and you swipe the way each arrow points.

The maps are the same ones people play in the headset, downloaded from BeatSaver. Pick a song, save it, and play. There is no account, and you don't have to install anything.

## How to play

- **Swipe the way the arrow points**, right as the box reaches its frame. Swipe back and forth without lifting your thumb.
- **Tap the dots.** A swipe in any direction works too.
- **Leave bombs alone.** Keep that thumb still while they pass.
- **Chains** count as one swipe. **Arcs** are just for show, and walls only appear in the map view.
- **Crossovers** start in their real lane, then slide across to their own color's side, so each thumb keeps its own pad. To play on the map's real four lanes instead, turn off **Each hand on its own side** in Settings.

Every Perfect scores 115, like a full cut in Beat Saber. Other hits score less, based on timing and direction, so your percentage here won't match your Beat Saber accuracy. Keep a combo going to multiply your score: 2x at 10, 3x at 30 and 4x at 60.

## Features

- **BeatSaver search** - find any song by name, artist, mapper, map key or link, sort by top rated, newest or curated, and show ranked maps only. Filter by difficulty, BeatLeader stars, notes per second and length
- **Watch the real map** - see a map before you play it in VR, with its real lanes, rows, walls, bombs and speed. Scrub to any part, slow it down, and practice from there
- **Map facts** - NJS, reaction time, walls and bombs for every difficulty
- **Good first songs** - an empty library starts you off with popular songs that have easy charts
- **All, Fewer or Fewest notes** - thin out a chart that is too dense for two thumbs, with a small chart showing how busy each choice is
- **Practice any part** - pick a spot and a speed on the song's page, no full run needed
- **Practice from your misses** - results show where in the song you missed. Pick a spot and practice from there at full speed, 80% or 60%, as many times as you like. Your misses from the full song stay on screen so you can work through them, and practice never touches your scores
- **Easier next try** - after a rough run, results offer the same chart with fewer notes or the mapper's easier difficulty
- **Challenge a friend** - share a picture and a link that opens the same song, difficulty and notes setting with your score to beat. The song keeps a "Beat 86.50%" tag until it's beaten
- **Playlist import** - open a `.bplist` file, such as one from [Playlist Studio](https://spanky3651.github.io/Playlist-Studio/?utm_source=github&utm_campaign=readme-flick-saber), or paste a BeatSaver playlist link, then save the songs you want or all of them
- **Favorites** - keep a list of maps to play in VR, with a BeatSaver link and a copy button for each map's code
- **Jump back in** - your last song sits at the top of the main page with your score, one tap from playing it again
- **My songs** - covers, best scores, full combos, search, sorting, and a button for each playlist you've imported. Songs and scores are kept on your phone
- **3D arena** - built with three.js, with light towers, lasers and a mirror floor that react to the beat. It lowers its own quality on slower phones, or you can switch it off
- **Guided calibration** - tap along to 16 clicks, then check that a flashing box lines up with the sound. Bluetooth headphones need this most
- **Feels like a controller** - separate vibration patterns for hits, perfects, misses and bombs, with a strength setting
- **Tune it** - swipe distance, direction tolerance, box travel time, song speed and sound delay. There are also switches for hit sounds, full screen and a timing helper for Fewer and Fewest notes

## Getting started

1. Open **[Flick Saber](https://flicksaber.com/?utm_source=github&utm_campaign=readme-flick-saber)** on your phone.
2. Pick a song and save it.
3. Choose a difficulty and press Play.
4. Calibrate when it asks. It takes about 15 seconds, then your song is ready.

You can also add a map `.zip` from your phone in Settings.

**Want it on your home screen?** In Chrome on Android, open Settings in the game and tap **Install as an app**, or use **Add to Home screen** in Chrome's menu. The app opens full size and works offline with the songs you've saved.

## What it runs on

Built for and tested in **Chrome on Android**, held upright. On a computer it shows a "touch devices only" message, with a link to try it with a mouse.

iPhones are untested. Beat Saber songs are Ogg files, which Safari only plays on newer versions of iOS.

It plays **Standard** charts in map versions 2, 3 and 4. Maps that need Noodle Extensions or Mapping Extensions are hidden from search.

## Privacy

Your songs, scores and settings stay on your phone. The game sends anonymous counts to [GoatCounter](https://www.goatcounter.com/), with no cookies: visits, which BeatSaver songs get played, difficulty, notes setting, grade, errors, and actions like saving a song, watching a map, adding a favorite, copying a map code, opening a playlist, sharing a challenge, picking an easier version or quitting early. It never sends your name, your files or the names of maps you add yourself. It also loads the list of Ko-fi supporters shown on the support button, without sending your songs, scores or settings.

## Built with

Vanilla HTML, CSS and JavaScript in one `index.html`, with no framework and no build step. `manifest.webmanifest`, `sw.js` and `icons/` only make it installable and let it open offline.

- Maps and playlists - [BeatSaver](https://beatsaver.com)
- 3D arena - [three.js](https://threejs.org/) r170 (MIT), built into the page

## Found a bug?

- **Best:** [open an issue](https://github.com/Spanky3651/Flick-Saber/issues) with the song, the difficulty and what went wrong
- **Or reach me on Discord:** [MSploit](https://discord.com/users/909550896571113492)

## More tools

Other free Beat Saber tools by MSploit:

- **[Playlist Studio](https://spanky3651.github.io/Playlist-Studio/?utm_source=github&utm_campaign=readme-flick-saber)** - Build Beat Saber playlists from BeatLeader and BeatSaver, with your own scores on every map, PP math, and a ready-to-play `.bplist` export.
- **[HSV Config Generator](https://spanky3651.github.io/HSV-Config-Generator/?utm_source=github&utm_campaign=readme-flick-saber)** - A visual editor and live simulator for HitScoreVisualizer configs, with push-to-Quest over USB.
- **[ReeSaber Studio](https://spanky3651.github.io/ReeSaber-Studio/?utm_source=github&utm_campaign=readme-flick-saber)** - A visual preset editor for the ReeSabers mod, with a live 3D preview and `.json` / `.reesaber` export.
- **[Beat Saber Games](https://beatsabergames.com/?utm_source=github&utm_campaign=readme-flick-saber)** - Community Beat Saber games and events.

---

<div align="center">

**Developed by [MSploit](https://beatleader.com/u/msploit)** · [BeatLeader profile](https://beatleader.com/u/msploit)

*Not affiliated with Beat Games or BeatSaver. Maps belong to their mappers and music to its artists.*

</div>
