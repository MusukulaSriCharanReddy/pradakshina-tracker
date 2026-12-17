<p align="center">
  <img src="public/banner.jpg" alt="Pradakshina — Lord Ganesha circumambulating Lord Shiva and Mata Parvati at Mount Kailash" width="100%" />
</p>

<h1 align="center">Pradakshina Tracker</h1>

<p align="center"><i>|| Śrī Gaṇēśāya Namaḥ ||</i></p>

<p align="center">
  <b>Walk with devotion. The phone keeps count.</b><br />
  A quiet, privacy-first web app that counts temple rounds by itself, using the phone's GPS.
</p>

<p align="center">
  <a href="https://pradakshina-tracker-steel.vercel.app">
    <img src="https://img.shields.io/badge/OPEN_THE_APP-A3311F?style=for-the-badge&logo=vercel&logoColor=white" alt="Open the app" />
  </a>
  &nbsp;
  <a href="pradakshina-tracker-docs/media/Pradakshina_Tracker_demo.mp4">
    <img src="https://img.shields.io/badge/WATCH_DEMO-3D352D?style=for-the-badge&logo=youtube&logoColor=white" alt="Watch the demo" />
  </a>
  &nbsp;
  <a href="mailto:musukulasricharanreddy@gmail.com">
    <img src="https://img.shields.io/badge/CONTACT-D97706?style=for-the-badge&logo=gmail&logoColor=white" alt="Contact" />
  </a>
</p>

<p align="center">
  <a href="https://github.com/MusukulaSriCharanReddy/pradakshina-tracker/actions/workflows/ci.yml"><img src="https://img.shields.io/github/actions/workflow/status/MusukulaSriCharanReddy/pradakshina-tracker/ci.yml?branch=main&style=flat-square&label=checks&labelColor=555555" alt="Checks" /></a>
  <img src="https://img.shields.io/badge/Next.js-16-000000?style=flat-square&logo=next.js&labelColor=555555" alt="Next.js 16" />
  <img src="https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react&logoColor=white&labelColor=555555" alt="React 19" />
  <img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=flat-square&logo=typescript&logoColor=white&labelColor=555555" alt="TypeScript 5" />
  <img src="https://img.shields.io/badge/tests-37_passing-C47737?style=flat-square&labelColor=555555" alt="37 tests passing" />
  <img src="https://img.shields.io/github/license/MusukulaSriCharanReddy/pradakshina-tracker?style=flat-square&color=C47737&labelColor=555555" alt="MIT license" />
</p>

---

## What it does

In Hindu tradition, when Lord Shiva and Mata Parvati offered the fruit of wisdom to whoever first circled the universe, Lord Kartikeya flew across the heavens on his peacock. Lord Ganesha calmly walked around his parents, saying *"My parents contain the entire universe."* That walk is *pradakshina*.

Counting 108 rounds shouldn't need a notebook or a clicker in the sanctum. With this app:

1. **Choose a sankalpa.** 3, 9, 11, 21, 51, 108, or your own number.
2. **Stand before the deity and press start.** A 3-2-1 countdown fixes your starting point, *Mūla sthānam* (Point A).
3. **Walk.** Each time you leave Point A and come back, the app counts a round, rings a temple bell, vibrates and lights one bead on a 108-bead japa mala.

No login, no ads, no server. Your location never leaves the phone.

<p align="center">
  <a href="pradakshina-tracker-docs/media/Pradakshina_Tracker_demo.mp4">
    <img src="pradakshina-tracker-docs/media/demo.gif" alt="Demo: a three-round sankalpa walked in practice mode" width="280" />
  </a>
  <br />
  <sub><i>A 3-round sankalpa in practice mode, at 2× speed. Click for the full video.</i></sub>
</p>

## Screenshots

| Home | Walking | Pocket mode | Sankalpa Siddhi |
|:---:|:---:|:---:|:---:|
| [<img src="pradakshina-tracker-docs/media/screenshots/01_home.png" width="200" alt="Home screen" />](pradakshina-tracker-docs/media/screenshots/01_home_full.png) | [<img src="pradakshina-tracker-docs/media/screenshots/06_round_1_done.png" width="200" alt="First round counted" />](pradakshina-tracker-docs/media/screenshots/06_round_1_done.png) | [<img src="pradakshina-tracker-docs/media/screenshots/07_pocket_mode.png" width="200" alt="Pocket mode" />](pradakshina-tracker-docs/media/screenshots/07_pocket_mode.png) | [<img src="pradakshina-tracker-docs/media/screenshots/08_sankalpa_siddhi.png" width="200" alt="Summary after the sankalpa" />](pradakshina-tracker-docs/media/screenshots/08_sankalpa_siddhi.png) |
| *Palm-leaf shloka, japa mala, sankalpa* | *Round 1 counted, gold-leaf count* | *Mauna Vratam: dark screen, bell only* | *Time and distance walked* |

All 11 screens are in [`pradakshina-tracker-docs/media/screenshots`](pradakshina-tracker-docs/media/screenshots).

## Features

- **Automatic counting.** Leave Point A, come back, and the round is counted. Any path, any direction, any pace.
- **Ancient Telugu interface.** Every main line is classical Telugu in Roman letters (*Pradakshina Prārambham*, *Mūla sthānam*, *Sankalpa Siddhi*), with a small English line underneath. Text is written in with an ink-sweep animation, and the count glows like gold leaf on each new round.
- **A new shloka on every visit.** 28 traditional verses (Ganesha, Shiva, Devi, Vishnu, Krishna, Rama, Hanuman, the Gita, the Upanishads) in Devanagari, with transliteration and meaning, shown on a palm-leaf (*tāḷapatra*) card. It never repeats the last one.
- **Japa-mala progress.** Each round lights a bead on a 108-bead mala.
- **Temple bell, vibration and spoken count.** All offline.
- **Pocket mode (*Mauna Vratam*).** A dark screen that keeps the phone awake, so you can walk with it in your pocket.
- **Survives a refresh.** A closed tab or reload resumes the same session, count and Point A.
- **Practice mode.** Try a full pradakshina at home, without GPS.
- **Installable.** Add it to the home screen like an app.

## How the counting works

**Start at Point A → go more than 20 m away → come back within 8 m = one round.**

```mermaid
flowchart LR
    A([Start]) --> B["3-2-1 countdown<br/>averages several GPS readings<br/>= Point A"]
    B --> C{"Two readings in a row<br/>more than 20 m away?"}
    C -- yes --> D{"Two readings in a row<br/>within 8 m of Point A?"}
    C -- no --> C
    D -- no --> D
    D -- yes --> E["+1 round<br/>bell · vibration · mala bead"]
    E --> F{Sankalpa reached?}
    F -- no --> C
    F -- yes --> G([Sankalpa Siddhi])
```

What keeps it honest:

- **Steady Point A.** If the sky isn't clear enough for a good fix, the app waits instead of guessing.
- **Spike protection.** One GPS jump can't start or finish a round: leaving and returning each need two readings in a row.
- **No overlap.** The return circle is always at least 5 m smaller than the leave circle, so they can never cause fake rounds.
- **Bad readings ignored.** Readings worse than ±15 m, or older than 30 seconds, are dropped.

All distances can be tuned in Settings. The engine ([`src/lib/counting-engine.ts`](src/lib/counting-engine.ts)) is plain TypeScript with no browser code, so it's fully unit-tested.

## How it's different

Similar apps exist, mostly iPhone-only apps that guess laps from motion sensors, and GPS counters for Tawaf. This one:

- **Runs on any phone with a browser,** Android included. No install, no account.
- **Counts by location:** you have to actually return to where you began.
- **Keeps everything on the phone.** No accounts, no analytics, and the fonts are bundled, so it doesn't call Google or anyone else.
- **Is built for devotion first:** shlokas, the japa mala, the temple bell, and a Telugu identity none of the others have.

The full comparison is in [MARKET_AND_TECH.md](pradakshina-tracker-docs/MARKET_AND_TECH.md).

## Tech stack

| Layer | Used |
|---|---|
| Framework | Next.js 16 (App Router), React 19, TypeScript 5 |
| Styling | Tailwind CSS 4, temple-wall theme (limewash, kaavi stripes, turmeric) |
| Fonts | Mukta, Tiro Devanagari Sanskrit, Cinzel, bundled with `@fontsource` |
| Location | Browser Geolocation API, Haversine distance |
| Sound and feel | Web Audio API (bell made in code), Vibration API, Speech Synthesis, Screen Wake Lock |
| Storage | `localStorage` only |
| Tests | Node's built-in test runner, 37 tests |
| Hosting | Vercel |

## Getting started

You need **Node.js 22.18 or newer** (the tests run TypeScript directly).

```bash
git clone https://github.com/MusukulaSriCharanReddy/pradakshina-tracker.git
cd pradakshina-tracker
npm install
npm run dev          # http://localhost:3108
```

On Windows you can also double-click `run.bat`.

To try it on your phone, open `http://<your-computer's-IP>:3108` on the same Wi-Fi. Real GPS needs HTTPS, so use the [live app](https://pradakshina-tracker-steel.vercel.app) for a walk at the temple, or turn on **Practice mode** in Settings.

```bash
npm test             # 37 tests: counting engine, restore, spike protection, shlokas
npm run typecheck    # TypeScript
npm run lint         # ESLint
npm run build        # production build
```

## Project structure

```
src/
├── app/                 # layout, page, PWA manifest, icon, global styles
├── components/          # screens: dashboard, sankalpa, controls, pocket mode, shloka card…
├── hooks/               # use-pradakshina-session: ties GPS, engine, storage and sound together
├── lib/
│   ├── counting-engine.ts   # the round-counting rules (tested)
│   ├── geo-utils.ts         # distance and averaging
│   ├── location-provider.ts # real GPS and practice mode
│   ├── session-storage.ts   # saves and restores sessions, history, settings
│   ├── shlokas.ts           # the 28 verses
│   ├── telugu-text.ts       # every interface line, in Telugu and English
│   └── audio-chime.ts       # the temple bell
└── types/
pradakshina-tracker-docs/    # requirements, architecture, test plan, field log, media
```

## Privacy

The app has no backend. Three things are saved in your browser, and nothing else:

| Saved | What it holds |
|---|---|
| Active session | Target, count, Point A, state, distance walked |
| History | Your last 100 finished walks (date, time, rounds, distance) |
| Settings | Distances, bell, vibration, spoken count and display choices |

Clearing the site's data in your browser removes all of it.

## Status and roadmap

- [x] GPS round counting with spike protection
- [x] Shlokas, japa mala, bell, pocket mode, practice mode
- [x] Ancient Telugu interface
- [ ] Field tests at temples of different sizes ([log](pradakshina-tracker-docs/FIELD_TEST_LOG.md))
- [ ] Compass-based counting for roofed corridors, where GPS is weak
- [ ] Optional Telugu-script (తెలుగు) mode

## Docs

| Doc | About |
|---|---|
| [Product requirements](pradakshina-tracker-docs/PRODUCT_REQUIREMENTS.md) | What the app must do, and for whom |
| [Architecture](pradakshina-tracker-docs/ARCHITECTURE_REPORT.md) | How the parts fit together |
| [Feature list](pradakshina-tracker-docs/FEATURE_LIST.md) | Everything the app does |
| [Test plan](pradakshina-tracker-docs/TEST_PLAN.md) | What is tested and how |
| [Field test log](pradakshina-tracker-docs/FIELD_TEST_LOG.md) | Real temple walks |
| [Market and tech](pradakshina-tracker-docs/MARKET_AND_TECH.md) | Data used, stack, and similar apps |

## License

[MIT](LICENSE) © 2026 Musukula Sri Charan Reddy
