// Settings of the "deposit timeline" tool. Edit the values here, nothing else needs to change.
// All delays are in months, counted from the deposit date unless stated otherwise. The tool shows one month per
// step, as an estimate: the decision usually takes `decision` months, and can take up to `maxDecision`.
export const DELAYS = {
  completeness: 1,
  instruction: { start: 2, end: 5 },
  committee: 6,
  decision: 6,
  maxDecision: 9,
  /** After an adjournment, counted from the decision. */
  nextCommittee: 2,
  /** Average answer time to an EDOF access request, counted from the decision. */
  edofAnswer: 2,
  /** Satisa advice: start preparing the renewal this long before the registration ends. */
  renewalLeadTime: 12,
} as const;

/** Possible registration lengths, in years (5 is the maximum). The tool shows the dates of each. */
export const REGISTRATION_YEARS = [3, 5] as const;

// Committee meeting dates ("yyyy-mm-dd"), to copy each year from the official PDF.
// Leave empty while a year is not published: the tool then only shows the time window.
export const COMMITTEE_SESSIONS: string[] = [];

export const LAST_UPDATE = "décembre 2026";
export const VADEMECUM_VERSION = "01/2026";

export const EXTERNAL_LINKS = {
  committeeCalendar:
    "https://www.francecompetences.fr/ressources-de-la-certification-professionnelle/calendrier-des-commissions/",
  decisions: "https://www.francecompetences.fr/deliberation-de-la-commission-de-la-certification-professionnelle/",
  register:
    "https://www.francecompetences.fr/recherche-resultats/?types=certification&search=&pageType=certification&active=1",
  emergingJobs:
    "https://www.francecompetences.fr/app/uploads/2026/11/Liste-Metiers-en-evolution-ou-en-emergence_octobre_2026.pdf",
  vademecum:
    "https://www.francecompetences.fr/fiche/la-commission-de-la-certification-professionnelle-met-a-disposition-un-vademecum-actualise/",
  trainingAccount: "https://www.moncompteformation.gouv.fr/",
} as const;
