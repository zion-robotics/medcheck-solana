export const LANGS = { en: "English", pcm: "Pidgin", yo: "Yoruba", ha: "Hausa", ig: "Igbo" } as const;
export type Lang = keyof typeof LANGS;
export type Status = "genuine" | "recalled" | "expired" | "unregistered" | "flagged";

// Have native speakers review the non-English lines before the demo.
export const MESSAGES: Record<Lang, Record<Status, string>> = {
  en: {
    genuine: "This batch is registered and genuine. Safe to use.",
    recalled: "Warning. This batch has been recalled. Do not use it.",
    expired: "Warning. This batch has expired. Do not use it.",
    unregistered: "This batch is not in the registry. Treat it as suspicious and report it.",
    flagged: "Warning. This product matches a NAFDAC alert. Do not use it.",
  },
  pcm: {
    genuine: "This batch dey registered and e correct. You fit use am.",
    recalled: "Warning. Dem don recall this batch. No use am.",
    expired: "Warning. This drug don expire. No use am.",
    unregistered: "This batch no dey the registry. Treat am as fake and report am.",
    flagged: "Warning. This product match one NAFDAC alert. No use am.",
  },
  yo: {
    genuine: "A ti forukọsilẹ ẹgbẹ oogun yii, o jẹ ojulowo. O ni aabo lati lo.",
    recalled: "Ikilọ. A ti pe ẹgbẹ oogun yii pada. Ma lo o.",
    expired: "Ikilọ. Oogun yii ti pari. Ma lo o.",
    unregistered: "Ẹgbẹ oogun yii ko si ninu iwe iforukọsilẹ. Ka a si ayederu, ki o si jabo rẹ.",
    flagged: "Ikilọ. Oogun yii baamu ikilọ NAFDAC kan. Ma lo o.",
  },
  ha: {
    genuine: "An yi rajistar wannan rukunin magani, na gaske ne. Yana da lafiya a yi amfani da shi.",
    recalled: "Gargadi. An dawo da wannan rukunin magani. Kada a yi amfani da shi.",
    expired: "Gargadi. Wannan magani ya kare ranar amfani. Kada a yi amfani da shi.",
    unregistered: "Wannan rukunin ba ya cikin rajista. A dauke shi na bogi, a kuma kai rahoto.",
    flagged: "Gargadi. Wannan samfur ya yi daidai da gargadin NAFDAC. Kada a yi amfani da shi.",
  },
  ig: {
    genuine: "E debanyela otu ọgwụ a, ọ bụ eziokwu. Ọ dị mma iji ya.",
    recalled: "Ịdọ aka na ntị. E weghachitela otu ọgwụ a. Ejila ya.",
    expired: "Ịdọ aka na ntị. Ọgwụ a agwụla oge. Ejila ya.",
    unregistered: "Otu ọgwụ a adịghị n'ọkwa e debanyere. Were ya dị ka ụgha, ma kọọ ya.",
    flagged: "Ịdọ aka na ntị. Ọgwụ a kwekọrọ na ọkwa NAFDAC. Ejila ya.",
  },
};
