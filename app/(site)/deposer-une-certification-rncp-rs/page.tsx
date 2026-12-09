import type { Metadata } from "next";
import Link from "next/link";
import { ROUTES } from "@/lib/routes";
import RsOuRncpBanner, { ADVENT_PROMO_ACTIVE } from "@/components/RsOuRncpBanner";
import Breadcrumb from "@/components/Breadcrumb";
import LinkArrow from "@/components/LinkArrow";

const TITLE = "RNCP ou RS : quel répertoire choisir en 2026 ? - Satisa Formation";
const DESCRIPTION =
  "RNCP ou RS ? Comparez les deux répertoires, choisissez le bon, puis faites-vous accompagner jusqu'à la décision de France Compétences.";

// Date de dernière mise à jour du contenu : à modifier à chaque révision de la page (données structurées).
const LAST_UPDATED_ISO = "2026-12-04";

export const metadata: Metadata = {
  title: "RNCP ou RS : quel répertoire choisir en 2026 ?",
  description: DESCRIPTION,
  alternates: {
    canonical: "https://www.satisa-formation.fr/deposer-une-certification-rncp-rs",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.satisa-formation.fr/deposer-une-certification-rncp-rs",
    siteName: "Satisa Formation",
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
};

const FAQ_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "Quelle est la vraie différence entre RNCP et RS ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Le RNCP certifie un métier complet, structuré en blocs de compétences, avec une portée large sur le marché du travail. Le RS certifie une compétence ou une pratique professionnelle plus ciblée, souvent complémentaire à un métier déjà exercé.",
      },
    },
    {
      "@type": "Question",
      name: "C'est quoi le RS ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Le RS, ou Répertoire Spécifique, recense les certifications qui valident une compétence professionnelle précise, souvent complémentaire à un métier déjà exercé. Enregistré par France Compétences, il ouvre l'accès au CPF, mais ne fixe pas de niveau de qualification, contrairement au RNCP.",
      },
    },
    {
      "@type": "Question",
      name: "Peut-on déposer les deux pour le même organisme ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Oui, tout à fait. Ce sont deux projets distincts et indépendants. Un RS ne se transforme pas en RNCP : ce sont deux certifications avec des niveaux d'exigence et des finalités différentes. Un organisme peut très bien détenir les deux, chacune couvrant des compétences ou des publics différents. Pour passer de l'un à l'autre, lisez : passer d'un RS à un RNCP.",
      },
    },
    {
      "@type": "Question",
      name: "Comment choisir entre RNCP et RS si j'hésite encore ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "C'est précisément l'objet du diagnostic de faisabilité. En environ un mois, il analyse votre projet (besoin en compétences, offre de certifications existante, état de vos promotions et de vos données, dispositif de formation, conformité, modèle économique) et vous remet un verdict argumenté avec le répertoire recommandé, RNCP ou RS, avant tout engagement plus large.",
      },
    },
    {
      "@type": "Question",
      name: "Faut-il déjà avoir des apprenants formés pour déposer un dossier RNCP/RS ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Oui, dans les deux cas. Pour une première demande, France Compétences exige au moins une promotion d'apprenants déjà formés et évalués. Une exception existe pour les métiers émergents. C'est justement l'objet du diagnostic de faisabilité que de vérifier où en est votre projet sur ce point. Découvrez les critères d'éligibilité au RNCP et au RS.",
      },
    },
    {
      "@type": "Question",
      name: "Comment savoir si une formation est RS ou RNCP ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Cherchez la certification sur le site de France Compétences : sa fiche porte un numéro qui commence par RNCP ou par RS. Une formation qui ne débouche sur aucune fiche enregistrée ne prépare ni à l'un ni à l'autre. Pour lire une fiche pas à pas : comment lire une fiche France Compétences.",
      },
    },
    {
      "@type": "Question",
      name: "Quelles sont les chances d'être accepté au RNCP ou au RS ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "En 2025, France Compétences a rendu une décision favorable pour 68 % des demandes RNCP, renouvellements compris, et pour 32,9 % des demandes RS (66,8 % et 39,3 % en 2024). Le RS demande de prouver la valeur d'usage de la compétence sur le marché : note d'opportunité, courriers de soutien d'entreprises ou de branches.",
      },
    },
    {
      "@type": "Question",
      name: "Combien de temps dure un enregistrement au RNCP ou au RS ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Comptez à partir de 10 mois pour le RNCP et à partir de 8 mois pour le RS, de la préparation du dossier à la décision. En 2025, l'instruction par France Compétences a duré en moyenne 4,3 mois au RNCP, après une phase de recevabilité d'environ 10 jours (tous répertoires confondus).",
      },
    },
    {
      "@type": "Question",
      name: "Quelle est la différence entre organisme certificateur et centre habilité ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Le certificateur détient la certification et la délivre. Le centre habilité signe une convention avec lui : il prépare les candidats et peut les évaluer, mais ne peut pas délivrer la certification. Sur la fiche France Compétences, seul le certificateur est mentionné comme tel. Détails : organisme certificateur ou centre habilité.",
      },
    },
  ],
};

const BREADCRUMB_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Accueil", item: "https://www.satisa-formation.fr/" },
    {
      "@type": "ListItem",
      position: 2,
      name: "Certification RNCP/RS",
      item: "https://www.satisa-formation.fr/deposer-une-certification-rncp-rs",
    },
  ],
};

const WEBPAGE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: "RNCP ou RS : quel répertoire choisir en 2026 ?",
  url: "https://www.satisa-formation.fr/deposer-une-certification-rncp-rs",
  dateModified: LAST_UPDATED_ISO,
  author: {
    "@type": "Person",
    name: "Chris Blassiaux",
    url: "https://www.satisa-formation.fr/a-propos",
  },
};

export default function CertificationPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(FAQ_JSON_LD) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_JSON_LD) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(WEBPAGE_JSON_LD) }}
      />

      <RsOuRncpBanner />

      <section className="hero-page hero-page--certification hero-page--wide-h1">
        <Breadcrumb />
        <div className="container hero-page__layout">
          <div>
            <p className="eyebrow">Certification RNCP/RS</p>
            <h1>RNCP ou RS : quelle certification choisir pour votre organisme de formation ?</h1>
            <p className="hero-page__subtitle">
              Le RNCP reconnaît un métier, avec un niveau de qualification et des blocs de compétences. Le RS
              (Répertoire Spécifique) reconnaît une compétence précise, sans niveau. Les deux ouvrent l&apos;accès
              au CPF. Si votre formation prépare à un métier entier, visez le RNCP ; si elle valide une compétence,
              visez le RS.
            </p>
            <div className="hero__actions" style={{ marginTop: "1.5rem" }}>
              <Link href={ROUTES.certificationRncp} className="btn btn--dark">
                Dépôt de certification RNCP
              </Link>
              <Link href={ROUTES.certificationRs} className="btn btn--outline">
                Dépôt de certification RS
              </Link>
            </div>
            {ADVENT_PROMO_ACTIVE && (
              <p className="hero-page__test-link">
                RNCP ou RS ?{" "}
                <Link href={ROUTES.certificationRsOuRncp}>
                  Faire le test gratuit <LinkArrow />
                </Link>
              </p>
            )}
          </div>
          <div className="hero-page__visual" aria-hidden="true">
            <div className="hero-page__visual-shape">
              <svg viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="50" cy="38" r="26" />
                <path d="M38 38l8 8 16-16" />
                <path d="M36 60l-10 28 14-5 9 12" />
                <path d="M64 60l10 28-14-5-9 12" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Comparatif</p>
            <h2>Quelle est la différence entre RNCP et RS ?</h2>
            <p className="hero-page__subtitle">
              La certification RNCP certifie un métier complet. La certification RS certifie une compétence ou
              une pratique ciblée. Le bon choix dépend de ce que vos apprenants font une fois formés.
            </p>
          </div>
          <div className="grid grid--2">
            <div className="card card--service">
              <div className="compare-card__body">
                <span className="tag card__tag">Répertoire national des certifications professionnelles</span>
                <h3>RNCP</h3>
                <p>
                  Certifie un métier complet, structuré en blocs de compétences. Pour les organismes qui forment
                  sur un poste ou une fonction entière.
                </p>
                <dl className="compare-facts">
                  <dt>Certifie</dt>
                  <dd>Un métier, avec niveau de qualification et blocs de compétences</dd>
                  <dt>Durée</dt>
                  <dd>À partir de 10 mois</dd>
                  <dt>Accompagnement</dt>
                  <dd>De 5 000 à 10 000 € HT</dd>
                  <dt>Adapté si</dt>
                  <dd>Vous formez sur un poste entier</dd>
                </dl>
              </div>
              <Link href={ROUTES.certificationRncp} className="btn btn--primary">Accompagnement au dépôt RNCP : voir l&apos;offre</Link>
            </div>
            <div className="card card--service">
              <div className="compare-card__body">
                <span className="tag card__tag">Répertoire spécifique</span>
                <h3>RS</h3>
                <p>
                  Certifie une compétence ou une pratique professionnelle ciblée. Pour les organismes qui forment
                  sur un savoir-faire précis.
                </p>
                <dl className="compare-facts">
                  <dt>Certifie</dt>
                  <dd>Une compétence ciblée, sans niveau</dd>
                  <dt>Durée</dt>
                  <dd>À partir de 8 mois</dd>
                  <dt>Accompagnement</dt>
                  <dd>De 4 000 à 8 000 € HT</dd>
                  <dt>Adapté si</dt>
                  <dd>Vous formez sur une pratique précise</dd>
                </dl>
              </div>
              <Link href={ROUTES.certificationRs} className="btn btn--primary">Accompagnement au dépôt RS : voir l&apos;offre</Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section-tinted">
        <div className="container" style={{ maxWidth: "720px" }}>
          <div className="section-head">
            <h2>RNCP ou RS : comment choisir ?</h2>
          </div>
          <div>
            <div className="decision-row">
              <span className="decision-row__who">Choisissez le RNCP</span>
              <p>
                si votre formation prépare à un métier entier et que vos apprenants doivent pouvoir se prévaloir
                d&apos;un titre reconnu sur l&apos;ensemble d&apos;une fonction.
              </p>
            </div>
            <div className="decision-row">
              <span className="decision-row__who">Choisissez le RS</span>
              <p>
                si votre formation cible une compétence précise, avec un référentiel plus resserré et complémentaire
                à un métier déjà exercé.
              </p>
            </div>
            <div className="decision-row">
              <span className="decision-row__who" style={{ color: "#4a6b70" }}>Vous hésitez encore</span>
              <p>
                le diagnostic de faisabilité (<span>700 € HT</span>) tranche la question avec vous,
                avant tout engagement sur une formule de dépôt.
              </p>
            </div>
            <div className="decision-row">
              <span className="decision-row__who" style={{ color: "#4a6b70" }}>Vous doutez de votre éligibilité</span>
              <p>
                au moins une promotion déjà formée, activité déjà exercée, référentiel construit : certains
                critères sont à réunir avant de déposer, quel que soit le répertoire visé.
              </p>
            </div>
          </div>
          <div className="decision-test">
            <p>
              <strong>Pas encore tranché ?</strong> Répondez à 10 questions : verdict en 2 minutes, gratuit, sans
              inscription.
            </p>
            <Link href={ROUTES.certificationRsOuRncp} className="btn btn--primary">
              Faire le test gratuit
            </Link>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Votre situation</p>
            <h2>Dans quelle situation êtes-vous ?</h2>
          </div>
          <div className="profile-cards">
            <div className="profile-card">
              <span className="profile-card__number">1</span>
              <h3>Vous formez sans certification enregistrée</h3>
              <p className="profile-card__description">
                Vous animez des formations sur votre expertise, vos apprenants progressent, mais ils repartent avec
                une attestation de formation, pas une certification reconnue. Le CPF vous est fermé, et une partie
                de votre marché aussi.
              </p>
              <ul className="profile-card__list profile-card__list--negative">
                <li>
                  <span className="profile-card__mark" aria-hidden="true">✗</span>
                  L&apos;accès au CPF fermé pour vos apprenants
                </li>
                <li>
                  <span className="profile-card__mark" aria-hidden="true">✗</span>
                  La reconnaissance officielle de votre expertise absente
                </li>
                <li>
                  <span className="profile-card__mark" aria-hidden="true">✗</span>
                  Des candidats qui préfèrent un concurrent certifié
                </li>
              </ul>
              <div className="profile-card__satisa">
                On construit votre dossier de certification RNCP ou RS, jusqu&apos;à la décision de France
                Compétences.
              </div>
            </div>

            <div className="profile-card">
              <span className="profile-card__number">2</span>
              <h3>Vous êtes organisme habilité sur une certification tierce</h3>
              <p className="profile-card__description">
                Vous formez sur une certification qui appartient à un autre organisme. Vous versez une redevance
                pour chaque candidat. Vous dépendez d&apos;un certificateur qui peut modifier le référentiel, ne
                pas renouveler la certification, ou retirer votre habilitation.
              </p>
              <ul className="profile-card__list profile-card__list--negative">
                <li>
                  <span className="profile-card__mark" aria-hidden="true">✗</span>
                  Une marge rognée pour chaque candidat (redevance versée au certificateur)
                </li>
                <li>
                  <span className="profile-card__mark" aria-hidden="true">✗</span>
                  Votre indépendance et toute exclusivité sur votre positionnement perdues
                </li>
                <li>
                  <span className="profile-card__mark" aria-hidden="true">✗</span>
                  Un actif que vous ne possédez pas et ne pourrez jamais valoriser
                </li>
              </ul>
              <div className="profile-card__satisa">
                On vous accompagne pour déposer votre propre certification et ne plus dépendre d&apos;un tiers.
              </div>
              <p className="profile-card__more">
                →{" "}
                <Link href={`${ROUTES.blog}/organisme-certificateur-ou-organisme-habilite-qui-peut-delivrer-une-certification-rncp-ou-rs`}>
                  comprendre le rôle d&apos;un centre habilité
                </Link>
              </p>
            </div>

            <div className="profile-card profile-card--featured">
              <span className="profile-card__badge">Objectif</span>
              <span className="profile-card__number">3</span>
              <h3>Vous êtes certificateur</h3>
              <p className="profile-card__description">
                Vous possédez votre propre certification RNCP ou RS. Vos apprenants accèdent au CPF, vous encaissez
                une redevance pour chaque candidat formé dans votre réseau d&apos;organismes habilités, et votre
                référentiel vous appartient. C&apos;est le profil le plus solide commercialement.
              </p>
              <ul className="profile-card__list profile-card__list--positive">
                <li>
                  <span className="profile-card__mark" aria-hidden="true">✓</span>
                  Accès au CPF ouvert pour vos apprenants
                </li>
                <li>
                  <span className="profile-card__mark" aria-hidden="true">✓</span>
                  Une redevance encaissée pour chaque candidat de votre réseau
                </li>
                <li>
                  <span className="profile-card__mark" aria-hidden="true">✓</span>
                  Un actif qui vous appartient et valorise votre structure
                </li>
                <li>
                  <span className="profile-card__mark" aria-hidden="true">✓</span>
                  La possibilité de déposer d&apos;autres certifications pour élargir votre offre
                </li>
              </ul>
              <div className="profile-card__satisa">
                On vous accompagne pour déposer une nouvelle certification ou piloter le renouvellement de
                l&apos;existante.
              </div>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Ce qui différencie Satisa</p>
            <h2>Notre accompagnement pour votre certification RNCP ou RS</h2>
          </div>
          <div className="grid grid--3">
            <div className="card">
              <span className="card__icon card__icon--accent" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 5c2-1.2 5-1.2 8 0v13c-3-1.2-6-1.2-8 0V5z" />
                  <path d="M20 5c-2-1.2-5-1.2-8 0v13c3-1.2 6-1.2 8 0V5z" />
                </svg>
              </span>
              <h3>La pédagogie intégrée à la certification</h3>
              <p>Ingénieur pédagogique avant d&apos;être ingénieur de certification : le référentiel de compétences construit avec vous est pensé pour être formé, pas seulement pour être déposé.</p>
            </div>
            <div className="card">
              <span className="card__icon" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="9" />
                  <polygon points="15.5 8.5 13.2 13.2 8.5 15.5 10.8 10.8 15.5 8.5" />
                </svg>
              </span>
              <h3>Un accompagnement qui s&apos;adapte à votre équipe</h3>
              <p>Selon la formule choisie, Satisa prend en charge tout ou une partie du projet : rétroplanning, rédaction, coordination avec votre référent métier, jusqu&apos;à la décision finale.</p>
            </div>
            <div className="card">
              <span className="card__icon card__icon--accent" aria-hidden="true">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M1 12s4-7 11-7 11 7 11 7-4 7-11 7-11-7-11-7z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              </span>
              <h3>Tarifs clairs et affichés</h3>
              <p>
                Diagnostic de faisabilité : 700 € HT. Dépôt RNCP : de 5 000 à 10 000 € HT. Dépôt RS : de 4 000 à
                8 000 € HT. Chaque formule affiche son prix dès la première page de son offre, sans devis à demander
                en amont.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Questions fréquentes</p>
            <h2>Questions fréquentes sur le RNCP et le RS</h2>
          </div>
          <div>
            <details className="faq-item">
              <summary className="faq-item__question">
                Quelle est la vraie différence entre RNCP et RS ?
                <span className="faq-item__icon" aria-hidden="true"></span>
              </summary>
              <p className="faq-item__answer">Le RNCP certifie un métier complet, structuré en blocs de compétences, avec une portée large sur le marché du travail. Le RS certifie une compétence ou une pratique professionnelle plus ciblée, souvent complémentaire à un métier déjà exercé.</p>
            </details>
            <details className="faq-item">
              <summary className="faq-item__question">
                C&apos;est quoi le RS ?
                <span className="faq-item__icon" aria-hidden="true"></span>
              </summary>
              <p className="faq-item__answer">Le RS, ou Répertoire Spécifique, recense les certifications qui valident une compétence professionnelle précise, souvent complémentaire à un métier déjà exercé. Enregistré par France Compétences, il ouvre l&apos;accès au CPF, mais ne fixe pas de niveau de qualification, contrairement au RNCP.</p>
            </details>
            <details className="faq-item">
              <summary className="faq-item__question">
                Peut-on déposer les deux pour le même organisme ?
                <span className="faq-item__icon" aria-hidden="true"></span>
              </summary>
              <p className="faq-item__answer">Oui, tout à fait. Ce sont deux projets distincts et indépendants. Un RS ne se transforme pas en RNCP : ce sont deux certifications avec des niveaux d&apos;exigence et des finalités différentes. Un organisme peut très bien détenir les deux, chacune couvrant des compétences ou des publics différents.{" "}
                Pour passer de l&apos;un à l&apos;autre, lisez :{" "}
                <Link
                  href={`${ROUTES.blog}/passer-d-une-certification-rs-a-un-rncp-est-ce-possible`}
                  style={{ fontStyle: "italic", textDecoration: "underline" }}
                >
                  passer d&apos;un RS à un RNCP
                </Link>
                .
              </p>
            </details>
            <details className="faq-item">
              <summary className="faq-item__question">
                Comment choisir entre RNCP et RS si j&apos;hésite encore ?
                <span className="faq-item__icon" aria-hidden="true"></span>
              </summary>
              <p className="faq-item__answer">C&apos;est précisément l&apos;objet du diagnostic de faisabilité. En environ un mois, il analyse votre projet (besoin en compétences, offre de certifications existante, état de vos promotions et de vos données, dispositif de formation, conformité, modèle économique) et vous remet un verdict argumenté avec le répertoire recommandé, RNCP ou RS, avant tout engagement plus large.</p>
            </details>
            <details className="faq-item">
              <summary className="faq-item__question">
                Faut-il déjà avoir des apprenants formés pour déposer un dossier RNCP/RS ?
                <span className="faq-item__icon" aria-hidden="true"></span>
              </summary>
              <p className="faq-item__answer">
                Oui, dans les deux cas. Pour une première demande, France Compétences exige au moins une promotion d&apos;apprenants déjà formés et évalués. Une exception existe pour les métiers émergents. C&apos;est justement l&apos;objet du diagnostic de faisabilité que de vérifier où en est votre projet sur ce point.{" "}
                Découvrez les critères d&apos;éligibilité{" "}
                <Link
                  href={`${ROUTES.blog}/suis-je-eligible-au-rncp-criteres-d-eligibilite-et-conditions-2026`}
                  style={{ fontStyle: "italic", textDecoration: "underline" }}
                >
                  au RNCP
                </Link>{" "}
                et{" "}
                <Link
                  href={`${ROUTES.blog}/certification-rncp-suis-je-eligible-au-rs-criteres-de-certification-au-repertoire-specifique`}
                  style={{ fontStyle: "italic", textDecoration: "underline" }}
                >
                  au RS
                </Link>
                .
              </p>
            </details>
            <details className="faq-item">
              <summary className="faq-item__question">
                Comment savoir si une formation est RS ou RNCP ?
                <span className="faq-item__icon" aria-hidden="true"></span>
              </summary>
              <p className="faq-item__answer">
                Cherchez la certification sur le site de France Compétences : sa fiche porte un numéro qui commence par RNCP ou par RS. Une formation qui ne débouche sur aucune fiche enregistrée ne prépare ni à l&apos;un ni à l&apos;autre.{" "}
                Pour lire une fiche pas à pas :{" "}
                <Link
                  href={`${ROUTES.blog}/comment-lire-une-fiche-france-competences-rncp-ou-rs`}
                  style={{ fontStyle: "italic", textDecoration: "underline" }}
                >
                  comment lire une fiche France Compétences
                </Link>
                .
              </p>
            </details>
            <details className="faq-item">
              <summary className="faq-item__question">
                Quelles sont les chances d&apos;être accepté au RNCP ou au RS ?
                <span className="faq-item__icon" aria-hidden="true"></span>
              </summary>
              <p className="faq-item__answer">En 2025, France Compétences a rendu une décision favorable pour 68 % des demandes RNCP, renouvellements compris, et pour 32,9 % des demandes RS (66,8 % et 39,3 % en 2024). Le RS demande de prouver la valeur d&apos;usage de la compétence sur le marché : note d&apos;opportunité, courriers de soutien d&apos;entreprises ou de branches.</p>
            </details>
            <details className="faq-item">
              <summary className="faq-item__question">
                Combien de temps dure un enregistrement au RNCP ou au RS ?
                <span className="faq-item__icon" aria-hidden="true"></span>
              </summary>
              <p className="faq-item__answer">Comptez à partir de 10 mois pour le RNCP et à partir de 8 mois pour le RS, de la préparation du dossier à la décision. En 2025, l&apos;instruction par France Compétences a duré en moyenne 4,3 mois au RNCP, après une phase de recevabilité d&apos;environ 10 jours (tous répertoires confondus).</p>
            </details>
            <details className="faq-item">
              <summary className="faq-item__question">
                Quelle est la différence entre organisme certificateur et centre habilité ?
                <span className="faq-item__icon" aria-hidden="true"></span>
              </summary>
              <p className="faq-item__answer">Le certificateur détient la certification et la délivre. Le centre habilité signe une convention avec lui : il prépare les candidats et peut les évaluer, mais ne peut pas délivrer la certification. Sur la fiche France Compétences, seul le certificateur est mentionné comme tel.{" "}
                Détails :{" "}
                <Link
                  href={`${ROUTES.blog}/organisme-certificateur-ou-organisme-habilite-qui-peut-delivrer-une-certification-rncp-ou-rs`}
                  style={{ fontStyle: "italic", textDecoration: "underline" }}
                >
                  organisme certificateur ou centre habilité
                </Link>
                . Pour le devenir :{" "}
                <Link
                  href={`${ROUTES.blog}/comment-devenir-organisme-habilite-sur-une-certification-rncp-ou-rs`}
                  style={{ fontStyle: "italic", textDecoration: "underline" }}
                >
                  devenir organisme habilité RNCP ou RS
                </Link>
                .</p>
            </details>
          </div>
          <div style={{ marginTop: "2rem" }}>
            <p style={{ fontWeight: 700, color: "#002730" }}>
              Pour aller plus loin, consultez nos articles de blog associés :
            </p>
            <p style={{ marginTop: "0.5rem" }}>
              →{" "}
              <Link
                href={`${ROUTES.blog}/rncp-ou-rs-guide-complet`}
                style={{ fontStyle: "italic", textDecoration: "underline" }}
              >
                RNCP ou RS : CPF, budget et délais en 2026
              </Link>
            </p>
            <p style={{ marginTop: "0.5rem" }}>
              →{" "}
              <Link
                href={`${ROUTES.blog}/que-contient-un-dossier-de-depot-rncp-ou-rs`}
                style={{ fontStyle: "italic", textDecoration: "underline" }}
              >
                Que contient un dossier de dépôt RNCP ou RS ?
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="cta-banner">
            <div>
              <h2>Un projet de certification en tête ?</h2>
              <p>30 minutes pour cadrer votre besoin et trancher entre RNCP et RS, sans engagement.</p>
            </div>
            <div className="cta-banner__actions">
              <Link href={ROUTES.contact} className="btn btn--primary">Prendre un rendez-vous</Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
