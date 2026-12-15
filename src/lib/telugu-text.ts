/**
 * Interface text in classical Telugu, written in Roman letters (IAST-style),
 * each with a short English gloss underneath.
 *
 * `te` is shown in the inscription style; `en` stays small so first-time users
 * still understand every step. Labels meant for the Cinzel caps face (`caps`)
 * use only macrons and ś, because that face has no under-dot letters.
 */

export interface Line {
  te: string;
  en: string;
}

export const INVOCATION = "|| Śrī Gaṇēśāya Namaḥ ||";

export const T = {
  appName: "Pradakshina",
  appSub: { te: "Ālaya Pradakṣiṇa Gaṇanam", en: "temple round counter" },

  begin: { caps: "Pradakshina Prārambham", en: "Begin pradakshina" },
  newSankalpa: { caps: "Nūtana Sankalpam", en: "New sankalpa" },
  pause: { caps: "Virāmam", en: "Pause" },
  resume: { caps: "Konasāgu", en: "Resume" },
  end: { caps: "Samāptam", en: "End" },
  pocket: { caps: "Mauna Vratam", en: "Pocket mode · dark screen, bell on each round" },

  sankalpa: { caps: "Sankalpam", en: "Rounds you vow to walk" },
  custom: { te: "Mī sontha saṅkhya", en: "Your own count" },
  customPlaceholder: "Saṅkhya · number of rounds",

  remaining: (n: number): Line => ({ te: `inkā ${n} migilāyi`, en: `${n} to go` }),
  ofTarget: (t: number) => `/ ${t}`,
  roundsWord: { te: "pradakṣiṇalu", en: "rounds" },
  complete: { te: "sampūrṇam", en: "rounds complete" },

  nextShloka: { te: "Maroka ślōkam", en: "Another shloka" },

  footer: {
    te: "Ē dārilōnainā, ē vēgamtōnainā — modalupeṭṭina chōṭiki tirigi vastē, oka pradakṣiṇa.",
    en: "Walk any path, at any pace. Each return to where you began is one round.",
  },
  privacy: { te: "Mī sthānam ī phōnu dāṭi veḷḷadu.", en: "Your location never leaves this phone." },

  history: { te: "Pūrva Pradakṣiṇalu", en: "History" },
  settings: { te: "Amarikalu", en: "Settings" },
} as const;

/** The one calm line about what to do now. */
export function statusLine(
  state: "idle" | "waiting-for-departure" | "waiting-for-return" | "paused" | "completed",
  count: number,
  departureRadius: number,
): Line {
  switch (state) {
    case "idle":
      return {
        te: "Swāmi sannidhilō nilabaḍi, sankalpam enchukoni, prārambhinchaṇḍi.",
        en: "Stand before the deity, choose your rounds, and begin.",
      };
    case "waiting-for-departure":
      return count === 0
        ? {
            te: "Mūla sthānam sthirapaḍindi. Naḍaka modalupeṭṭaṇḍi.",
            en: `Point A is set. Walk more than ${departureRadius}m away.`,
          }
        : {
            te: `${count}va pradakṣiṇa sampūrṇam. Munduku sāgaṇḍi.`,
            en: `Round ${count} done. Keep walking for round ${count + 1}.`,
          };
    case "waiting-for-return":
      return {
        te: `${count + 1}va pradakṣiṇa sāgutōndi. Mūla sthānāniki tirigi rāṇḍi.`,
        en: `Walking round ${count + 1}. Return to Point A to complete it.`,
      };
    case "paused":
      return { te: "Virāmam. Ippuḍu lekkinchabaḍavu.", en: "Paused. Rounds are not counted." };
    case "completed":
      return { te: "Sankalpa siddhi. Ōm Tat Sat.", en: "Sankalpa fulfilled." };
  }
}

/** Short status for the dark pocket screen. */
export function pocketLine(
  state: "idle" | "waiting-for-departure" | "waiting-for-return" | "paused" | "completed",
  count: number,
): Line | null {
  switch (state) {
    case "waiting-for-departure":
      return count === 0
        ? { te: "Naḍaka modalupeṭṭaṇḍi", en: "Begin walking" }
        : { te: `${count}va pradakṣiṇa sampūrṇam`, en: `Round ${count} done · keep walking` };
    case "waiting-for-return":
      return { te: `${count + 1}va pradakṣiṇa sāgutōndi`, en: `Round ${count + 1} · return to Point A` };
    case "paused":
      return { te: "Virāmam", en: "Paused" };
    case "completed":
      return { te: "Sankalpa siddhi 🙏", en: "Sankalpa fulfilled" };
    default:
      return null;
  }
}

export const COUNTDOWN = {
  go: { te: "Mī pradakṣiṇa ārambhinchaṇḍi", en: "Point A is set. Walk freely, with devotion." },
  locating: { te: "Mī sthānam kanugoṇṭunnāmu", en: "Finding your place" },
  still: { te: "Mūla sthānam vadda sthiranga nilabaḍaṇḍi", en: "Stand still at Point A" },
  cancel: "Raddu · Cancel",
};

export const SUMMARY = {
  fulfilled: { te: "Sankalpa Siddhi", en: "Sankalpa fulfilled" },
  offered: { te: "Pradakṣiṇa Samarpitam", en: "Pradakshina offered" },
  time: { te: "Kālam", en: "Time" },
  walked: { te: "Naḍaka", en: "Walked" },
};
