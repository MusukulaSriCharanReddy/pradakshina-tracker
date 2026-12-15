<p align="center">
  <img src="public/banner.jpg" alt="Pradakshina — Lord Ganesha circumambulating Lord Shiva and Mata Parvati at Mount Kailash" width="100%" style="border-radius: 16px; box-shadow: 0 10px 30px rgba(61, 53, 45, 0.15);" />
</p>

# Pradakshina Tracker

> A quiet, privacy-first mobile web companion that automatically counts temple circumambulations using browser satellite GPS.

<p align="center">
  <a href="https://pradakshina-tracker-steel.vercel.app">
    <img src="https://img.shields.io/badge/LIVE_DEMO-C47737?style=for-the-badge&logo=vercel&logoColor=white" alt="Live Demo" />
  </a>
  &nbsp;
  <a href="mailto:musukulasricharanreddy@gmail.com">
    <img src="https://img.shields.io/badge/@_CONTACT_ME-D97706?style=for-the-badge&logo=maildotru&logoColor=white" alt="Contact Me" />
  </a>
  &nbsp;
  <a href="https://github.com/MusukulaSriCharanReddy">
    <img src="https://img.shields.io/badge/PORTFOLIO-3D352D?style=for-the-badge&logo=github&logoColor=white" alt="Portfolio" />
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/github/last-commit/MusukulaSriCharanReddy/pradakshina-tracker?style=flat-square&color=C47737&labelColor=555555" alt="Last Commit" />
  &nbsp;
  <img src="https://img.shields.io/github/stars/MusukulaSriCharanReddy/pradakshina-tracker?style=flat-square&color=C47737&labelColor=555555" alt="Stars" />
  &nbsp;
  <img src="https://img.shields.io/github/license/MusukulaSriCharanReddy/pradakshina-tracker?style=flat-square&color=C47737&labelColor=555555" alt="License" />
</p>

---

## About

In Hindu tradition, when Lord Shiva and Mata Parvati offered the fruit of supreme wisdom to whoever first circled the cosmos, Lord Kartikeya flew across the heavens on his peacock. Lord Ganesha calmly walked around his parents at Mount Kailash, saying: *"My parents contain the entire universe."* Pleased by his wisdom and devotion, they blessed him—illuminating the sacred practice of *pradakshina*.

Pradakshina Tracker brings this mindfulness to modern temple visits. Counting 108 rounds shouldn't require carrying a notebook or mechanical clicker into a sanctum. The app automatically tracks rounds in your mobile browser with zero logins, zero ads, and zero external servers—just satellite coordinates, an offline temple bell chime, and subtle palm vibrations.

### Core Rule

$$\text{Start at Point A} \longrightarrow \text{Leave Point A (>20m)} \longrightarrow \text{Return to Point A (<8m)} = \text{Count } + 1$$

Walk any path, direction, or speed. No route calibration or geometric shape validation required.

---

## Features

- **Ancient Telugu interface:** every main line is written in classical Telugu in Roman letters (*Pradakshina Prārambham*, *Mūla sthānam*, *Sankalpa Siddhi*), with a small English line underneath. Shlokas sit on a palm-leaf (tāḷapatra) card, Telugu lines appear with an ink-sweep animation, and the count glows like gold leaf on each new round.
- **A new shloka on every visit:** 28 traditional verses (Ganesha, Shiva, Devi, Vishnu, Krishna, Rama, Hanuman, the Gita, the Upanishads) in Devanagari, with transliteration and meaning. A fresh one appears on each refresh and, optionally, after every round. It never repeats the last one.
- **Japa-mala progress:** each round lights a bead on a 108-bead mala, with the meru bead marking Point A.
- **Automatic GPS counting:** leave Point A, come back, and the round is counted. No tapping.
- **Steady Point A:** the 3-2-1 countdown gathers several GPS readings and averages them. If the sky is not clear enough, the app waits for a better fix instead of guessing.
- **Spike protection:** leaving and returning each need 2 readings in a row. Separate leave (20m) and return (8m) distances, and readings worse than ±15m are ignored. The return distance can never be set to overlap the leave distance.
- **Survives a refresh:** a closed tab or a reload resumes the same session, count and Point A, and GPS restarts by itself.
- **Temple bell, vibration and spoken count:** offline, with a dark pocket mode for walking with the phone away.
- **Practice mode:** try a full pradakshina at home, without GPS.
- **Private:** sessions, history and settings stay in the browser on this phone. No accounts, no servers, no ads.
- **Installable:** add to the home screen. The screen stays awake while you walk.

---

## Screenshots & Demo

<p align="center">
  <img src="pradakshina-tracker-docs/media/screenshots/01_home.png" alt="Home: palm-leaf shloka, japa mala and sankalpa" width="24%" />
  <img src="pradakshina-tracker-docs/media/screenshots/06_round_1_done.png" alt="First round counted" width="24%" />
  <img src="pradakshina-tracker-docs/media/screenshots/07_pocket_mode.png" alt="Mauna Vratam pocket mode" width="24%" />
  <img src="pradakshina-tracker-docs/media/screenshots/08_sankalpa_siddhi.png" alt="Sankalpa Siddhi summary" width="24%" />
</p>

▶ [Watch the 37-second demo (practice mode)](pradakshina-tracker-docs/media/Pradakshina_Tracker_demo.mp4) · More notes on how it works, the data it uses and similar apps: [MARKET_AND_TECH.md](pradakshina-tracker-docs/MARKET_AND_TECH.md)

---

## Tech Stack

<p align="center">
  <a href="https://skillicons.dev">
    <img src="https://skillicons.dev/icons?i=nextjs,react,ts,tailwind" alt="Technology Stack" />
  </a>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Next.js_16-black?style=flat-square&logo=next.js&logoColor=white" alt="Next.js" />
  &nbsp;
  <img src="https://img.shields.io/badge/React_19-20232A?style=flat-square&logo=react&logoColor=61DAFB" alt="React 19" />
  &nbsp;
  <img src="https://img.shields.io/badge/TypeScript_5-3178C6?style=flat-square&logo=typescript&logoColor=white" alt="TypeScript 5" />
  &nbsp;
  <img src="https://img.shields.io/badge/Tailwind_CSS_4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white" alt="Tailwind CSS 4" />
  &nbsp;
  <img src="https://img.shields.io/badge/Web_Audio_API-Native-C47737?style=flat-square" alt="Web Audio API" />
  &nbsp;
  <img src="https://img.shields.io/badge/Geolocation_API-Native-C47737?style=flat-square" alt="Geolocation API" />
</p>

---

## Getting Started

### Prerequisites
- Node.js 22.18 or newer (tests run TypeScript directly)
- npm 10.x or higher

### Quick Start

```bash
# 1. Clone repository
git clone https://github.com/MusukulaSriCharanReddy/pradakshina-tracker.git
cd pradakshina-tracker

# 2. Install dependencies
npm install

# 3. Start development server
npm run dev
```

Open [http://localhost:3108](http://localhost:3108) on your desktop or mobile browser.

### Verification & Testing

```bash
# Run unit tests (37 tests: counting engine, restore, spike protection, shlokas)
npm test

# Type check
npm run typecheck

# Run code linter
npm run lint

# Build optimized production bundle
npm run build
```

---

## License

This project is licensed under the [MIT License](LICENSE).
