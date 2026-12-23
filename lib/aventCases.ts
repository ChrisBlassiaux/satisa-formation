import "server-only";
import { ANNEE_AVENT, type CaseAvent } from "@/lib/avent";
import { ROUTES } from "@/lib/routes";

// Contenu des cases et règle d'ouverture, côté serveur uniquement : le navigateur ne reçoit que les cases ouvertes
// (« server-only » fait échouer la compilation si un composant client importe ce fichier).
// Contenu repris du tableau de la page Notion « Le calendrier » (lots 1 à 3 repris du tableau, version du 11/12/2026). Ce tableau peut évoluer :
// le reprendre dans sa dernière version avant chaque mise en production. `href: null` = ressource pas encore validée.
// Pour un fichier : le déposer dans content/avent/ et indiquer son nom avec `fichier`. Jamais dans public/, où il
// serait accessible à tous avant son jour.

/** Une case dont le jour est passé peut-elle encore s'ouvrir (rattrapage) ? Décision à prendre. */
export const RATTRAPAGE_POSSIBLE = true;

type CaseSource = CaseAvent & { fichier?: string };

// Date simulée : en local et sur l'aperçu Vercel (accès réservé à l'équipe) uniquement, jamais en production.
const SIMULATION_POSSIBLE = process.env.NODE_ENV === "development" || process.env.VERCEL_ENV === "preview";

const article = (slug: string) => `${ROUTES.blog}/${slug}`;

const CASES_AVENT: CaseSource[] = [
  { jour: 1, type: "fiche", titre: "Clarifier pourquoi vous voulez certifier", texte: "Les bonnes et les mauvaises raisons de certifier, pour vérifier que votre projet repose sur des bases solides.", fichier: "01-pourquoi-certifier.pdf", cta: { label: "Télécharger la fiche", href: null } },
  { jour: 2, type: "modele", titre: "Définir la stratégie commerciale de votre certification", texte: "Une grille d'une page à remplir : publics acheteurs, financements mobilisables, entreprises partenaires, canaux d'acquisition et volume de sessions visé.", fichier: "02-strategie-commerciale.docx", cta: { label: "Télécharger la grille", href: null } },
  { jour: 3, type: "outil", titre: "Choisir entre RS et RNCP", texte: "En 2 minutes, voyez vers quel répertoire orienter votre certification.", cta: { label: "Faire le test", href: ROUTES.certificationRsOuRncp } },
  { jour: 4, type: "fiche", titre: "Visualiser les étapes d'un dépôt", texte: "Le parcours d'un dépôt, résumé en une page.", fichier: "04-etapes-du-depot.pdf", cta: { label: "Télécharger la fiche", href: null } },
  { jour: 5, type: "citation", titre: "La citation du week-end", texte: "« Choisir entre RNCP et RS, ce n'est pas une question de prestige. C'est une question de ce que vos apprenants savent faire à la sortie. » Chris", cta: { label: "Lire l'article", href: article("rncp-ou-rs-guide-complet") } },
  { jour: 6, type: "citation", titre: "La citation du week-end", texte: "« Porter une certification, c'est s'engager sur un métier, pas seulement sur une formation. » Chris", cta: { label: "Lire l'article", href: article("organisme-certificateur-ou-organisme-habilite-qui-peut-delivrer-une-certification-rncp-ou-rs") } },
  { jour: 7, type: "fiche", titre: "Analyse d'opportunité : comprendre et remplir", texte: "Ce que contient une étude d'opportunité et ce que l'instructeur y cherche, pour la rédiger solidement.", fichier: "07-etude-opportunite.pdf", cta: { label: "Télécharger la fiche", href: null } },
  { jour: 8, type: "fiche", titre: "Créer ou se faire habiliter ?", texte: "Deux voies pour proposer une certification RNCP ou RS : ce que chacune implique, et comment trancher.", fichier: "08-creer-ou-habiliter.pdf", cta: { label: "Télécharger la fiche", href: null } },
  { jour: 9, type: "fiche", titre: "Les pièces d'un dossier de dépôt", texte: "Les pièces à joindre sur la téléprocédure de France Compétences, RNCP comme RS, à cocher une à une.", fichier: "09-pieces-du-dossier.pdf", cta: { label: "Télécharger la fiche", href: null } },
  { jour: 10, type: "fiche", titre: "Les erreurs qui fragilisent un dossier dès le départ", texte: "Neuf pièges à éviter dès le départ, bien avant de déposer.", fichier: "10-erreurs-du-dossier.pdf", cta: { label: "Télécharger la fiche", href: null } },
  { jour: 11, type: "outil", titre: "Calendrier de votre dépôt RNCP/RS", texte: "Entrez votre date de dépôt : voyez, mois par mois, ce qui se passe ensuite chez France Compétences.", cta: { label: "Ouvrir le calendrier", href: ROUTES.certificationDelay } },
  { jour: 12, type: "citation", titre: "La citation du week-end", texte: "« Le meilleur moment pour préparer un dépôt, c'est avant d'en avoir besoin. » Chris", cta: { label: "Lire l'article", href: article("suis-je-eligible-au-rncp-criteres-d-eligibilite-et-conditions-2026") } },
  { jour: 13, type: "citation", titre: "La citation du week-end", texte: "« Un dossier solide ne raconte pas une formation. Il prouve un métier. » Chris", cta: { label: "Lire l'article", href: article("certification-rncp-suis-je-eligible-au-rs-criteres-de-certification-au-repertoire-specifique") } },
  { jour: 14, type: "fiche", titre: "Lire une fiche RNCP", texte: "Ce qu'une fiche publiée vous apprend sur votre propre dossier, rubrique par rubrique.", fichier: "14-lire-une-fiche-rncp.pdf", cta: { label: "Télécharger la fiche", href: null } },
  { jour: 15, type: "fiche", titre: "Comprendre et structurer un référentiel", texte: "Activités, compétences, blocs et évaluation : comment les organiser.", fichier: "15-structurer-referentiel.pdf", cta: { label: "Télécharger la fiche", href: null } },
  { jour: 16, type: "fiche", titre: "Certification ou formation : ce que France Compétences regarde vraiment", texte: "Ce que France Compétences enregistre, ce qu'elle vérifie, et ce qui reste hors critères.", fichier: "16-certification-ou-formation.pdf", cta: { label: "Télécharger la fiche", href: null } },
  { jour: 17, type: "fiche", titre: "Bien nommer sa certification", texte: "Un intitulé se lit en une seconde : les règles pour bien nommer votre certification, avec un exemple corrigé pas à pas.", fichier: "17-bien-nommer.pdf", cta: { label: "Télécharger la fiche", href: null } },
  { jour: 18, type: "fiche", titre: "Qui fait quoi dans un projet de certification ?", texte: "Huit acteurs, trois phases, un seul porteur : le rôle de chacun, de la construction au suivi après l'enregistrement.", fichier: "18-qui-fait-quoi.pdf", cta: { label: "Télécharger la fiche", href: null } },
  { jour: 19, type: "citation", titre: "La citation du week-end", texte: "« Une compétence qui ne s'évalue pas n'a pas sa place dans un référentiel. » Chris", cta: { label: "Lire l'article", href: article("evaluation-formative-sommative-certificative-quelles-differences-en-formation-professionnelle") } },
  { jour: 20, type: "citation", titre: "La citation du week-end", texte: "« En ligne ou en salle, une épreuve certificative doit prouver la même chose. » Chris", cta: { label: "Lire l'article", href: article("passer-l-examen-d-une-certification-rncp-ou-rs-en-ligne-est-ce-possible-regles-telesurveillance-cnil") } },
  { jour: 21, type: "fiche", titre: "Suivre ses anciens apprenants", texte: "Les chiffres clés, le calcul des deux taux d'insertion et les données à récolter, et quand.", fichier: "21-suivre-ses-apprenants.pdf", cta: { label: "Télécharger la fiche", href: null } },
  { jour: 22, type: "fiche", titre: "Faire seul ou se faire accompagner", texte: "Un arbre de décision pour choisir entre faire seul et vous faire accompagner, avec le coût d'un refus et les signaux d'alerte.", fichier: "22-seul-ou-accompagne.pdf", cta: { label: "Télécharger la fiche", href: null } },
  { jour: 23, type: "outil", titre: "Simulateur de prix e-learning et blended", texte: "Estimez le prix de la digitalisation de votre formation.", cta: { label: "Calculer mon tarif", href: ROUTES.formationsSimulateur } },
  {
    jour: 24,
    type: "offre",
    titre: "Offre exclusive",
    sousTitre: "Pour celles et ceux qui veulent faire de 2027 l'année de leur certification.",
    texte: "24 cases pour préparer votre dépôt RNCP ou RS. Pour la dernière, on vous propose de passer à l'action avec nous.",
    offre: {
      remise: "−10\u00a0%",
      formules: { avant: "sur nos formules", noms: ["Certification guidée", "Certification pilotée"], lien: ROUTES.certificationRncp },
      condition: "réservé aux 2 premiers organismes qui nous écrivent avec le code",
      code: "PROJET2027",
      validite: "jusqu'au 31 janvier 2027",
      etapesTitre: "Comment en profiter",
      etapes: [
        "Cliquez sur «\u00a0Nous contacter\u00a0».",
        "Indiquez le code PROJET2027 dans votre message.",
        "La remise est appliquée sur votre devis.",
      ],
      motDeLaFin: "Merci d'avoir ouvert les 24 cases avec nous. Toutes les ressources restent disponibles ici, à votre rythme.",
    },
    cta: { label: "Nous contacter →", href: ROUTES.contact },
  },
];

/**
 * Dernier jour ouvrable à la date donnée : 0 avant le 1er décembre, de 1 à 24 en décembre,
 * 25 une fois les 24 jours passés (tout est alors ouvrable). Calculé à l'heure de Paris.
 */
export function jourOuvrable(maintenant: Date): number {
  const parties = new Intl.DateTimeFormat("fr-FR", { timeZone: "Europe/Paris", year: "numeric", month: "numeric", day: "numeric" })
    .formatToParts(maintenant)
    .reduce<Record<string, number>>((acc, p) => {
      if (p.type === "year" || p.type === "month" || p.type === "day") acc[p.type] = Number(p.value);
      return acc;
    }, {});
  const { year, month, day } = parties;
  if (year < ANNEE_AVENT || (year === ANNEE_AVENT && month < 12)) return 0;
  if (year === ANNEE_AVENT && month === 12) return Math.min(day, 25);
  return 25;
}

/** Jour à appliquer à une requête : la date du serveur, ou la date simulée (`?jour=`) quand c'est permis. */
export function jourDeLaRequete(request: Request) {
  const demande = new URL(request.url).searchParams.get("jour");
  const valeur = SIMULATION_POSSIBLE && demande !== null ? Number(demande) : NaN;
  const simule = Number.isInteger(valeur) && valeur >= 0 && valeur <= 25;
  return { jour: simule ? valeur : jourOuvrable(new Date()), simule, simulationPossible: SIMULATION_POSSIBLE };
}

function sourcesOuvertes(jour: number): CaseSource[] {
  return CASES_AVENT.filter((c) => c.jour === jour || (RATTRAPAGE_POSSIBLE && c.jour < jour));
}

/** Cases ouvertes, telles qu'envoyées au navigateur : un fichier devient un lien vers la route de téléchargement. */
export function casesOuvertes(jour: number, simule: boolean): CaseAvent[] {
  return sourcesOuvertes(jour).map(({ fichier, ...c }) => {
    if (!fichier) return c;
    const href = `${ROUTES.advent}/fichiers/${c.jour}${simule ? `?jour=${jour}` : ""}`;
    return { ...c, cta: { label: c.cta?.label ?? "Télécharger", href, telechargement: true } };
  });
}

/** Nom du fichier d'une case, seulement si elle est ouverte. */
export function fichierOuvert(numero: number, jour: number): string | undefined {
  return sourcesOuvertes(jour).find((c) => c.jour === numero)?.fichier;
}
