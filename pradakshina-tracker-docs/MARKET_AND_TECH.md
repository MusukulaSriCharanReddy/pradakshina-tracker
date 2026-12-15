# Pradakshina Tracker: how it works, data, and market check

*Written December 15, 2026.* Screenshots and the demo video are in [`media/`](media/).

## What it is

A mobile web app (installable as a PWA) that counts temple rounds by itself. You stand at the deity, choose a sankalpa (3, 9, 11, 21, 51, 108 or your own number), press start, and walk. Each time you leave your start point and come back, it counts one round, rings a bell, vibrates, and lights one bead on a 108-bead japa mala. A new shloka shows on every visit. There is no login, no server and no ads.

## How a round is counted

The rule is: **start at Point A → go more than 20 m away → come back within 8 m = +1 round.** The path, direction and speed do not matter.

1. **Fixing Point A.** A 3-2-1 countdown collects several GPS readings while you stand still and averages them. If the signal is not good enough (worse than ±15 m), the app waits rather than guessing.
2. **Leaving.** Two readings in a row must be more than 20 m from Point A. One GPS jump alone cannot start a round.
3. **Returning.** Two readings in a row must be within 8 m. The return circle is always at least 5 m smaller than the leave circle, so the two can never overlap and create fake rounds.
4. **Filtering.** Readings worse than the accuracy limit, or older than 30 seconds, are ignored. Distance walked only adds up accepted readings.
5. **Restoring.** If the tab closes or the phone refreshes, the same session, count and Point A come back and GPS restarts.

The counting engine (`src/lib/counting-engine.ts`) is plain TypeScript with no React or browser code, so it is tested on its own: **37 unit tests pass** (engine, restore, spike protection, shlokas).

## Tech stack

| Layer | What is used |
|---|---|
| Framework | Next.js 16.4.3 (App Router, Turbopack), React 19.3, TypeScript 5 |
| Styling | Tailwind CSS 4 (temple-wall theme: limewash, kaavi stripes, turmeric) |
| Fonts | Bundled locally with @fontsource: Mukta (interface), Tiro Devanagari Sanskrit (verses and Roman-script Telugu), Cinzel (carved capitals) |
| Location | Browser Geolocation API (`watchPosition`, high accuracy) |
| Distance | Haversine formula (`src/lib/geo-utils.ts`) |
| Sound | Web Audio API: temple bell made in code, works offline |
| Feedback | Vibration API, Speech Synthesis (spoken count), Screen Wake Lock |
| Storage | Browser localStorage only |
| Tests | Node's built-in test runner (`node --test`), run on TypeScript directly |
| Hosting | Vercel |

## Data the app uses

This is all the data in the app. None of it leaves the phone.

**Each GPS reading** (`LocationPoint`): `latitude`, `longitude`, `accuracy` (metres), `timestamp`.

**Saved in localStorage under 3 keys:**

| Key | What it holds |
|---|---|
| `pradakshina_active_session_v1` | The walk in progress: id, target, count, Point A, state, previous state (for pause), mode (gps or practice), start and update time, total distance walked |
| `pradakshina_session_history_v1` | Last 100 finished walks: date, start and end time, duration, target rounds, completed rounds, approximate distance, mode |
| `pradakshina_user_settings_v1` | Leave distance (20 m), return distance (8 m), accuracy limit (±15 m), readings to confirm (2), bell, vibration, spoken count, transliteration, new shloka each round, practice mode |

**Tracking states:** idle → waiting-for-departure → waiting-for-return → (paused) → completed.

Fonts load from the app itself, so the app makes no calls to Google or any other outside server while you use it.

## The Telugu inscription layer

- Every main line of the interface is **classical Telugu in Roman letters**, with a small English line under it so anyone can follow. Examples: *Pradakshina Prārambham* (Begin), *Mūla sthānam* (Point A), *Virāmam* (Pause), *Samāptam* (End), *Mauna Vratam* (Pocket mode), *Sankalpa Siddhi* (Sankalpa fulfilled), *inkā 12 migilāyi* (12 to go), *Maroka ślōkam* (Another shloka), *Amarikalu* (Settings), *Pūrva Pradakṣiṇalu* (History).
- All the text lives in one file, `src/lib/telugu-text.ts`, so wording is easy to change.
- **Palm-leaf shloka card** (tāḷapatra): leaf colour, faint fibres, burnt edges and the two string holes of a bound manuscript.
- **Ink-sweep animation:** Telugu lines appear as if written left to right with a gold glint at the pen edge. It re-runs when the status changes.
- **Gold-leaf count:** the big number glows gold for a moment on each new round.
- Carved Cinzel capitals for the title and buttons, and a stone divider above the footer.
- Animations turn off for people who set their phone to reduce motion.

## Does this exist in the market?

**Short answer: yes, the idea exists, but not in this form.** Automatic round counters appeared in 2025–2026, mostly on iPhone, and the Islamic Tawaf counters solved the same problem years earlier.

| App | Platform | How it counts | Notes |
|---|---|---|---|
| Pradakshina-Parikrama ("Pradakshina Path") | iOS + Apple Watch, free, Apr 2026 | Manual tap or iPhone motion sensing | Vow tracking with temple name, spoken progress |
| Pradakshana | iOS | Motion sensing + manual add/undo | Haptics, movable tiles |
| Irumudi: Ayyappa Deeksha | iOS | Stopwatch + manual counter | Says it does not use GPS |
| 108 Pradakshina Counter (japacounteronline.in) | Website | Manual tap | Privacy-first web counter |
| Vrindavan Parikrama Braj Guide | Android | GPS on a fixed route map | Long pilgrim routes, not temple rounds |
| Umrah Guide GPS Tawaf counter | iOS | GPS + step sensors | Closest technical match; local-only data |
| Tawaf (Grand Mosque, 2015) | Android | Bluetooth beacons | Chose BLE because it was easier on battery than GPS |

### Where Pradakshina Tracker is different

- **Works on any phone with a browser**, Android included. The competing pradakshina apps are iPhone-only.
- **No install, no account:** open a link at the temple.
- **Location-based return to Point A**, with spike protection and a guaranteed gap between the two circles. Motion-sensing apps guess laps from turning and steps.
- **Devotional layer:** a new shloka on each visit, the japa mala, the temple bell and the Telugu inscription look. No competitor found has a Telugu-first design.

### Honest weak spots

- **Roofed corridors and small sanctums.** Phone GPS is often ±5–15 m and gets worse under stone roofs. A round around a small sanctum may be only 30–40 m long, so the 20 m / 8 m circles may not fit. This is where the motion-sensing iPhone apps do better.
- **Battery:** GPS for 108 rounds uses more battery than motion sensing.
- **No app-store presence**, so people will not find it by searching the store.
- **Field testing:** `FIELD_TEST_LOG.md` should show real temple walks before claiming accuracy.

## Suggested next steps

1. **Motion fallback for indoor temples:** use the phone compass to count each full 360° turn when GPS accuracy is poor.
2. A field test at 2–3 temples of different sizes, logged in `FIELD_TEST_LOG.md`.
3. Optional Telugu-script mode (తెలుగు) next to the Roman-script Telugu.
4. Upgrade Next.js (16.4.3 has a known security advisory).

## Sources

- [Pradakshina-Parikrama on the App Store](https://apps.apple.com/app/id6761313172)
- [Pradakshana on the App Store](https://apps.apple.com/kw/app/6754614425)
- [Irumudi: Ayyappa Deeksha](https://apps.apple.com/app/id6830369707)
- [108 Pradakshina Counter (web)](https://japacounteronline.in/108-pradakshina-counter/)
- [Vrindavan Parikrama Braj Guide](https://play.google.com/store/apps/details?id=com.parikrama)
- [Umrah Guide GPS Tawaf counter](https://apps.apple.com/us/app/-/id6754767732)
- [Tawaf app (Grand Mosque) on APKCombo](https://apkcombo.com/tawaf/com.uqu.Tawaf/)
