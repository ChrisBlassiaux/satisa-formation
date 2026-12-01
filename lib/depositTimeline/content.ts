// Texts of the tool, shared by the page and its printed version. Every date label has a generic wording
// ("J + 1 mois"), used by the server render and until a deposit date is available.

import type { FaqItem } from "@/lib/formations";
import { ROUTES } from "@/lib/routes";
import { DELAYS, EXTERNAL_LINKS, LAST_UPDATE, REGISTRATION_YEARS, VADEMECUM_VERSION } from "./config.ts";
import { formatFullDate, formatMonthYear, fromTo, markDate, unmarkDates } from "./dates.ts";
import type { Registry, Timeline } from "./timeline.ts";

export const TOOL_NAME = "Calendrier de votre dépôt";
export const CONTACT_ORIGIN = "calendrier-depot";

export type TimelineLink = { label: string; href: string; external?: boolean };

export function contactPath(registry: Registry): string {
  return `${ROUTES.contact}?projet=${registry}&origine=${CONTACT_ORIGIN}`;
}

// Generic wordings, used while there is no deposit date.
const offset = (months: number) => `J + ${months} mois`;
const INSTRUCTION_OFFSET = `J + ${DELAYS.instruction.start} à ${DELAYS.instruction.end} mois`;

export const ESTIMATE_NOTE = `Dates estimées sur la base de ${DELAYS.decision} mois, à titre indicatif : le délai peut aller jusqu'à ${DELAYS.maxDecision} mois.`;

/** The month of an estimated date, or its generic wording. */
function month(date: Date | undefined, months: number): string {
  return date ? markDate(formatMonthYear(date)) : offset(months);
}

function instructionPeriod(timeline: Timeline | null): string {
  return timeline ? markDate(fromTo(timeline.instruction.start, timeline.instruction.end)) : INSTRUCTION_OFFSET;
}

// ---------- Phase 1 : preparation, no dates ----------
export const PHASE_ONE_NOTE = {
  label: "Durée très variable :",
  text: "de quelques mois à plus de deux ans. Tout dépend de votre existant : un métier déjà bien identifié, des référentiels avancés et des promotions déjà formées raccourcissent fortement cette phase. Partir de zéro l'allonge.",
};

export type PreparationStep = { number: number; title: string; text: string; link?: TimelineLink };

export function preparationSteps(registry: Registry): PreparationStep[] {
  const blocks = registry === "rncp" ? ", découpés en blocs pour le RNCP" : "";
  return [
    {
      number: 1,
      title: "Étude d'opportunité",
      text: "Vérifier que le métier ou la compétence répond à un besoin réel, et qu'aucune certification existante ne le couvre déjà.",
    },
    { number: 2, title: "Construire les référentiels", text: `Activités, compétences et évaluation${blocks}.` },
    {
      number: 3,
      title: "Former et évaluer une promotion",
      text: "Une cohorte réelle, évaluée selon vos référentiels, dont vous suivez le devenir professionnel. Sauf pour les métiers en évolution ou en émergence.",
      link: { label: "Liste des métiers en évolution ou en émergence", href: EXTERNAL_LINKS.emergingJobs, external: true },
    },
    {
      number: 4,
      title: "Réunir les pièces et les preuves",
      text: "Règlement de certification, PV de jury, données d'insertion des promotions, lettres de soutien.",
    },
  ];
}

/** Compact version of phase 1 for the printed page. */
export const PHASE_ONE_SHORT = {
  steps: ["Étude d'opportunité", "Référentiels", "Promotion formée et évaluée", "Pièces et preuves"],
  note: "Durée variable selon le projet et votre existant.",
};

/** Label of the boundary between the two phases. */
export function depositLabel(timeline: Timeline | null): string {
  return timeline ? markDate(formatFullDate(timeline.deposit)) : "jour J";
}

// ---------- Phase 2 : France Compétences, with estimated dates ----------
export type DecisionStep = {
  number: number;
  title: string;
  /** Date shown on the timeline. */
  date: string;
  details: { label: string; text: string }[];
  link?: TimelineLink;
  /** One-line description for the printed version. */
  summary: string;
};

export function decisionSteps(registry: Registry, timeline: Timeline | null): DecisionStep[] {
  const opinion =
    registry === "rncp"
      ? "sur sa durée (5 ans maximum), l'intitulé et le niveau"
      : "sur sa durée (5 ans maximum) et l'intitulé";
  const sessions = timeline?.committeeSessions ?? [];

  return [
    {
      number: 1,
      title: "Déposer le dossier",
      date: timeline ? markDate(formatFullDate(timeline.deposit)) : "Jour J",
      details: [
        { label: "Ce qui se passe", text: "Vous déposez le dossier sur la téléprocédure de France Compétences." },
        {
          label: "Point de vigilance",
          text: "Vérifiez la cohérence entre votre dossier, votre site et vos supports. Une information trompeuse sur vos formations est un motif de refus sans examen du dossier.",
        },
      ],
      summary: "Dépôt sur la téléprocédure de France Compétences.",
    },
    {
      number: 2,
      title: "Complétude administrative",
      date: month(timeline?.completeness, DELAYS.completeness),
      details: [
        {
          label: "Ce qui se passe",
          text: "France Compétences vérifie que toutes les pièces demandées sont présentes et que les dirigeants remplissent la condition d'honorabilité.",
        },
        {
          label: "Deux issues",
          text: "Le dossier est déclaré complet et part en instruction, ou il vous est retourné pour compléments. Dans ce cas, tout le calendrier se décale.",
        },
      ],
      summary: "Vérification des pièces : dossier complet, ou retourné pour compléments.",
    },
    {
      number: 3,
      title: "Instruction",
      date: instructionPeriod(timeline),
      details: [
        {
          label: "Ce qui se passe",
          text: "Le nom de votre instructeur vous est envoyé par mail. Il devient votre interlocuteur unique jusqu'à la décision. Il analyse le dossier au regard des critères d'enregistrement et peut vous demander des compléments ou des précisions.",
        },
        {
          label: "Ensuite",
          text: "Son rapport est supervisé : une seconde analyse, pour garantir l'égalité de traitement. Le dossier n'est inscrit à l'ordre du jour de la commission qu'après cette supervision.",
        },
        {
          label: "À savoir",
          text: "L'instruction n'est pas un accompagnement. L'instructeur évalue votre dossier, il ne vous aide pas à le construire. Un changement d'instructeur peut arriver en cours de route, sans modifier fortement les délais.",
        },
        { label: "Point de vigilance", text: "Répondez vite et précisément aux demandes de compléments." },
      ],
      summary: "Un instructeur unique analyse le dossier, puis son rapport est supervisé.",
    },
    {
      number: 4,
      title: "Commission",
      date: month(timeline?.committee, DELAYS.committee),
      details: [
        {
          label: "Ce qui se passe",
          text: `La commission de la certification professionnelle se réunit une fois par mois. Elle rend un avis sur l'enregistrement et, s'il est favorable, ${opinion}.`,
        },
        {
          label: "À savoir",
          text: "L'instructeur propose un avis favorable, défavorable ou réservé, mais les membres de la commission peuvent demander un débat sur n'importe quel dossier et voter différemment.",
        },
        ...(sessions.length > 0
          ? [{ label: "Séances prévues ce mois-là", text: sessions.map(formatFullDate).join(", ") }]
          : []),
      ],
      link: { label: "Calendrier des commissions", href: EXTERNAL_LINKS.committeeCalendar, external: true },
      summary: "La commission, réunie une fois par mois, rend son avis.",
    },
    {
      number: 5,
      title: "Décision du directeur général",
      date: month(timeline?.decision, DELAYS.decision),
      details: [
        {
          label: "Ce qui se passe",
          text: "Le directeur général de France Compétences entérine l'avis de la commission. La décision est publiée sur le site de France Compétences, à la page des décisions d'enregistrement.",
        },
      ],
      link: { label: "Décisions d'enregistrement", href: EXTERNAL_LINKS.decisions, external: true },
      summary: "La décision est publiée sur le site de France Compétences, à la page des décisions d'enregistrement.",
    },
  ];
}

/** The dates of the top of the page. The committee and the decision share a line while they fall in the same month. */
export function keyDates(timeline: Timeline | null): { label: string; value: string }[] {
  const committee = unmarkDates(month(timeline?.committee, DELAYS.committee));
  const decision = unmarkDates(month(timeline?.decision, DELAYS.decision));
  return [
    { label: "Instruction", value: unmarkDates(instructionPeriod(timeline)) },
    ...(committee === decision
      ? [{ label: "Commission et décision finale", value: decision }]
      : [
          { label: "Commission", value: committee },
          { label: "Décision finale", value: decision },
        ]),
  ];
}

// ---------- The three outcomes ----------
export type Outcome = {
  key: "registered" | "adjourned" | "refused";
  title: string;
  intro: string;
  actions: { title?: string; text: string; items?: string[] }[];
  note?: { label: string; text: string };
  /** One sentence and one key date for the bottom of the first printed page. */
  summary: string;
  keyDate: string;
};

export function outcomes(timeline: Timeline | null): Outcome[] {
  const { nextCommittee, edofAnswer, renewalLeadTime } = DELAYS;
  const monthOf = (date: Date) => markDate(formatMonthYear(date));
  const edof = timeline
    ? `réponse en ${edofAnswer} mois en moyenne (vers ${monthOf(timeline.edofAnswer)})`
    : `réponse en ${edofAnswer} mois en moyenne`;
  const registrations = REGISTRATION_YEARS.map((years) => {
    const dates = timeline?.registrations.find((registration) => registration.years === years);
    return dates
      ? `Sur ${years} ans : fin en ${monthOf(dates.end)}, dossier à préparer dès ${monthOf(dates.renewalStart)}.`
      : `Sur ${years} ans : fin ${years} ans après la décision, dossier à préparer ${renewalLeadTime} mois avant.`;
  });
  const registrationEnd = timeline
    ? `Fin d'enregistrement : ${timeline.registrations
        .map(({ years, end }) => `${monthOf(end)} (${years}\u00a0ans)`)
        .join(" ou ")}`
    : `Fin d'enregistrement : ${REGISTRATION_YEARS.join(" ou ")} ans après la décision`;
  const next = timeline ? `en ${monthOf(timeline.nextCommittee)}` : `${nextCommittee} mois après la décision`;

  return [
    {
      key: "registered",
      title: "Enregistrement",
      intro:
        "Votre certification apparaît dans la liste des décisions publiée par France Compétences, puis sa fiche est consultable sur le répertoire.",
      actions: [
        {
          title: "Figer le cadre",
          text: "référentiels, règlement de certification, jurys. Ils doivent rester cohérents avec ce qui a été enregistré. Tenez compte des éventuelles recommandations accompagnant la décision.",
        },
        {
          title: "Communiquer correctement",
          text: "intitulé, code RNCP ou RS, certificateur, date d'enregistrement, modalités d'évaluation. Le logo France Compétences s'utilise selon sa charte.",
        },
        {
          title: "Créer votre compte certificateur",
          text: "il sert à déclarer vos titulaires, au plus tard 3 mois après l'obtention de leur certification.",
        },
        { title: "Demander l'accès EDOF", text: `pour publier votre offre sur Mon Compte Formation, avec une ${edof}.` },
        {
          title: "Organiser vos sessions de certification",
          text: "inscriptions, vérification des prérequis, jurys, procès-verbaux, réclamations, parchemins.",
        },
        { title: "Mettre à jour votre démarche Qualiopi", text: "avec les éléments de la certification." },
        {
          title: "Habiliter des partenaires (facultatif)",
          text: "vous restez responsable du contrôle de votre réseau.",
        },
        {
          title: "Préparer le renouvellement",
          text: "la durée d'enregistrement est de 5 ans au maximum. Elle peut être de 3 ans, notamment quand les données sur les promotions sont limitées ou pour un métier en évolution ou en émergence.",
          items: registrations,
        },
      ],
      summary: "Votre certification est inscrite au répertoire.",
      keyDate: registrationEnd,
    },
    {
      key: "adjourned",
      title: "Ajournement",
      intro: "C'est rare. La commission estime qu'il manque des précisions, sans rejeter le projet.",
      actions: [
        {
          title: "Comprendre ce qui est attendu",
          text: "un échange avec l'instructeur est possible, environ 3 semaines après la notification.",
        },
        { title: "Compléter le dossier", text: `il repasse ensuite à une commission suivante, ${next}.` },
      ],
      summary: "Des précisions sont attendues, le projet n'est pas rejeté.",
      keyDate: `Nouvelle commission ${next}`,
    },
    {
      key: "refused",
      title: "Refus",
      intro: "Le refus vous est notifié par mail, avec l'avis de la commission.",
      actions: [
        {
          title: "Demander l'échange avec l'instructeur",
          text: "organisé en général 15 à 20 jours après la notification, environ 30 minutes, pour comprendre l'avis et les améliorations attendues. Cet échange est unique et n'engage pas France Compétences sur un futur dépôt.",
        },
        { title: "Retravailler le dossier", text: "sur les points soulevés, avant de redéposer." },
      ],
      note: {
        label: "À savoir",
        text: "après trois refus en cinq ans sur un projet similaire, il faut attendre un an après le dernier refus avant de redéposer. En cas de refus répétés pour fausse déclaration, copie d'un référentiel existant ou information trompeuse, France Compétences peut interdire tout nouveau dépôt pendant deux ans maximum.",
      },
      summary: "Le dossier est à retravailler avant un nouveau dépôt.",
      keyDate: "Échange avec l'instructeur environ 3 semaines après la notification",
    },
  ];
}

export const WAITING = {
  title: "Pendant l'attente, ce que vous pouvez préparer",
  intro:
    "Pendant l'instruction, votre certification n'est pas encore active. Vous pouvez en parler, sur votre site ou les réseaux sociaux, à condition de ne pas la présenter comme déjà enregistrée. Vous pouvez aussi préparer ce qui arrivera juste après la décision :",
  items: [
    "continuer à suivre le devenir de vos titulaires, ces données resservent au renouvellement ;",
    "préparer le déroulé de vos sessions de certification (convocations, grilles, PV) ;",
    "préparer les éléments de votre future demande d'accès EDOF ;",
    "lister ce qui devra être mis à jour dans votre démarche Qualiopi et sur votre site le jour de l'enregistrement.",
  ],
};

export const USEFUL_LINKS: TimelineLink[] = [
  { label: "Calendrier des commissions", href: EXTERNAL_LINKS.committeeCalendar, external: true },
  { label: "Décisions d'enregistrement", href: EXTERNAL_LINKS.decisions, external: true },
  { label: "Répertoire des certifications", href: EXTERNAL_LINKS.register, external: true },
  { label: "Liste des métiers en évolution ou en émergence", href: EXTERNAL_LINKS.emergingJobs, external: true },
  { label: "Vademecum de la certification professionnelle", href: EXTERNAL_LINKS.vademecum, external: true },
  { label: "Mon Compte Formation", href: EXTERNAL_LINKS.trainingAccount, external: true },
];

export const DISCLAIMER = `Dates indicatives, calculées à partir des délais moyens observés. Elles ne constituent pas un engagement : une demande de compléments, l'ordre du jour de la commission ou un ajournement peuvent les décaler. Dernière mise à jour du contenu : ${LAST_UPDATE} (Vademecum France Compétences ${VADEMECUM_VERSION}).`;

export const FAQ: FaqItem[] = [
  {
    question: "Combien de temps faut-il pour enregistrer une certification RNCP ?",
    answer: `Comptez en moyenne ${DELAYS.decision} à ${DELAYS.maxDecision} mois entre le dépôt du dossier et la décision de France Compétences, auxquels s'ajoute la phase de préparation avant le dépôt, très variable selon votre existant.`,
  },
  {
    question: "Peut-on accélérer l'instruction d'un dossier ?",
    answer:
      "Pas directement : l'ordre de passage en commission dépend de France Compétences. En revanche, un dossier complet dès le dépôt et des réponses rapides aux demandes de compléments évitent de perdre plusieurs mois.",
  },
  {
    question: "Le délai est-il le même pour le RS et le RNCP ?",
    answer:
      "La procédure est la même pour les deux répertoires : complétude, instruction, supervision, commission puis décision.",
  },
  {
    question: "Que se passe-t-il si la commission refuse le dossier ?",
    answer:
      "Vous pouvez demander un échange avec l'instructeur pour comprendre l'avis, puis retravailler le dossier avant de le redéposer. Après trois refus en cinq ans sur un projet similaire, un délai d'un an s'impose avant un nouveau dépôt.",
  },
];
