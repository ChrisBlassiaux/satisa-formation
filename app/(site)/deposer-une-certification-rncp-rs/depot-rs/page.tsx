import type { Metadata } from "next";
import Link from "next/link";
import { ROUTES } from "@/lib/routes";
import { contactUrl } from "@/lib/contact";
import OfferAccordion from "@/components/OfferAccordion";
import OfferRowChevron from "@/components/OfferRowChevron";
import PaymentOptions from "@/components/PaymentOptions";
import DiagnosticFaisabilite from "@/components/DiagnosticFaisabilite";
import DepotProcess from "@/components/DepotProcess";
import RsOuRncpBanner from "@/components/RsOuRncpBanner";
import { serviceJsonLd } from "@/lib/schema";
import Breadcrumb from "@/components/Breadcrumb";

const TITLE = "Dépôt RS : accompagnement et tarifs - Satisa Formation";
const DESCRIPTION =
  "Dépôt de certification RS auprès de France Compétences : diagnostic dès 700 € HT, accompagnement à partir de 4 000 € HT. Tarifs fixes.";

export const metadata: Metadata = {
  title: "Dépôt RS : accompagnement et tarifs",
  description: DESCRIPTION,
  alternates: {
    canonical: "https://www.satisa-formation.fr/deposer-une-certification-rncp-rs/depot-rs",
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: "https://www.satisa-formation.fr/deposer-une-certification-rncp-rs/depot-rs",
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
      name: "Comment déposer un dossier RS ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Le dépôt d'un dossier RS suit un parcours similaire au RNCP, mais plus resserré : diagnostic de faisabilité, construction du référentiel de compétences ciblé sur la pratique visée, constitution d'une promotion de titulaires, rédaction du dossier puis dépôt et suivi auprès de France Compétences. Satisa vous accompagne sur tout ou partie de ce parcours, selon la formule choisie.",
      },
    },
    {
      "@type": "Question",
      name: "Combien de temps dure un projet de certification RS ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Comptez à partir de 8 mois entre le diagnostic de faisabilité et la décision de France Compétences, selon la complexité du référentiel et la disponibilité de votre promotion de titulaires.",
      },
    },
    {
      "@type": "Question",
      name: "Dois-je avoir déjà formé des apprenants avant de déposer un dossier RS ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Oui. France Compétences attend des preuves concrètes que la formation fonctionne : des apprenants ayant suivi le parcours et des données démontrant la maîtrise de la compétence visée. Les exigences du RS sont différentes de celles du RNCP : les données d'insertion professionnelle sont moins centrales, l'accent étant mis sur la démonstration de la compétence certifiée. Une promotion de titulaires bien documentée peut suffire selon la qualité des preuves apportées.",
      },
    },
    {
      "@type": "Question",
      name: "Que se passe-t-il si France Compétences refuse le dossier ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Un refus donne lieu à des observations précises de France Compétences. Les formules 2 et 3 incluent le suivi jusqu'à la décision finale et l'analyse des retours reçus. Si le projet RS reste viable malgré le refus, un nouveau dépôt peut être envisagé et fera l'objet d'un accompagnement distinct. Si le refus est lié à une compétence insuffisamment différenciée ou à un manque de besoin réel sur le marché, la viabilité du projet doit être reconsidérée en amont.",
      },
    },
    {
      "@type": "Question",
      name: "Combien coûte un dépôt RS ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Le dépôt auprès de France Compétences est gratuit. Ce qui représente un coût réel, c'est le temps : celui de vos équipes internes mobilisées sur le projet (référent métier, direction, formateurs) et celui de l'accompagnement externe pour construire un dossier solide. Rédiger un référentiel de compétence, constituer les preuves de la maîtrise de cette compétence et rassembler l'ensemble des documents représente plusieurs mois de travail. C'est cette charge que Satisa prend en charge, en tout ou en partie selon la formule choisie, à partir de 4 000€ HT.",
      },
    },
    {
      "@type": "Question",
      name: "Les tarifs affichés sont-ils fixes ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Oui pour les formules 1, 2 et 3. La formule 4 est facturée en régie selon le temps engagé, et la formule 5 est un abonnement mensuel sans engagement de durée minimale.",
      },
    },
    {
      "@type": "Question",
      name: "Puis-je payer en plusieurs fois ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Oui, les formules 2 et 3 proposent chacune une option de paiement échelonné sur plusieurs mois, détaillée dans chaque formule ci-dessus.",
      },
    },
    {
      "@type": "Question",
      name: "Comment inscrire une certification au Répertoire spécifique (RS) ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "L'inscription au RS se demande auprès de France Compétences, qui instruit le dossier puis rend sa décision. Le dossier doit démontrer la valeur d'usage de la compétence certifiée sur le marché : référentiel, preuves issues d'une première promotion de titulaires, note d'opportunité, courriers de soutien d'entreprises ou de branches. Satisa vous accompagne de l'étude de faisabilité jusqu'à la décision.",
      },
    },
    {
      "@type": "Question",
      name: "Quelle différence entre RS et RNCP ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Le RNCP recense des certifications qui valident un métier et fixent un niveau de qualification. Le RS recense des compétences professionnelles précises, souvent complémentaires à un métier déjà exercé, sans niveau de qualification. Les deux sont enregistrés par France Compétences et ouvrent l'accès au CPF.",
      },
    },
    {
      "@type": "Question",
      name: "Quels documents faut-il pour un dossier RS ?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Un dossier se compose de quatre documents centraux : le document à joindre, le référentiel, le règlement de certification et les preuves issues de vos promotions. Des documents d'appui et des pièces administratives s'y ajoutent.",
      },
    },
  ],
};

const SERVICE_JSON_LD = serviceJsonLd({
  name: "Accompagnement au dépôt RS",
  description:
    "Accompagnement au dépôt RS : diagnostic de faisabilité, étude d'opportunité, référentiels, promotion de titulaires et dossier France Compétences.",
  url: "https://www.satisa-formation.fr/deposer-une-certification-rncp-rs/depot-rs",
  offers: [
    { name: "Diagnostic de faisabilité", price: 700 },
    { name: "Certification guidée", price: 4000 },
    { name: "Certification pilotée", price: 8000 },
    { name: "Ingénieur de certification intégré", price: 500, unit: "jour" },
    { name: "Responsable de certification externalisé", price: 500, unit: "mois" },
  ],
});

const BREADCRUMB_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    { "@type": "ListItem", position: 1, name: "Accueil", item: "https://www.satisa-formation.fr/" },
    {
      "@type": "ListItem",
      position: 2,
      name: "Déposer une certification RNCP/RS",
      item: "https://www.satisa-formation.fr/deposer-une-certification-rncp-rs",
    },
    {
      "@type": "ListItem",
      position: 3,
      name: "Dépôt RS",
      item: "https://www.satisa-formation.fr/deposer-une-certification-rncp-rs/depot-rs",
    },
  ],
};

export default function CertificationRsPage() {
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(SERVICE_JSON_LD) }}
      />

      <RsOuRncpBanner />

      <section className="hero-page hero-page--certification">
        <Breadcrumb />
        <div className="container hero-page__layout">
          <div>
            <p className="eyebrow">Certification RS</p>
            <h1>Dépôt de certification RS auprès de France Compétences</h1>
            <p className="hero-page__subtitle">
              Sans dépôt de certification RS enregistrée auprès de France Compétences, votre expertise reste non
              reconnue officiellement et vos apprenants n&apos;ont accès ni au CPF ni à une certification
              valorisable. Satisa pilote votre enregistrement RS à vos côtés, du référentiel jusqu&apos;à la
              décision finale.
            </p>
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
            <p className="eyebrow">Nos formules</p>
            <h2>Choisissez la formule adaptée à votre projet RS</h2>
          </div>

          <OfferAccordion>
            <div className="offer-row" id="offre-diagnostic">
              <button type="button" className="offer-row__header" aria-expanded="false" aria-controls="offer-body-1">
                <span className="offer-row__title">
                  <span className="offer-row__name-row">
                    <span className="offer-row__index" aria-hidden="true">1</span>
                    <span className="offer-row__name">Diagnostic de faisabilité</span>
                  </span>
                </span>
                <span className="offer-row__meta">
                  <span className="offer-row__price">700 € HT</span>
                  <OfferRowChevron />
                </span>
              </button>
              <div className="offer-row__body" id="offer-body-1" hidden>
                <DiagnosticFaisabilite />
                <Link href={contactUrl("rs", 1)} className="btn btn--primary btn--block">Prendre un rendez-vous</Link>
              </div>
            </div>

            <div className="offer-row-pair">
              <div className="offer-row" id="offre-guidee">
                <button type="button" className="offer-row__header" data-pair="23" aria-expanded="false" aria-controls="offer-body-2">
                  <span className="offer-row__title">
                    <span className="offer-row__name-row">
                      <span className="offer-row__index" aria-hidden="true">2</span>
                      <span className="offer-row__name">Certification guidée</span>
                    </span>
                    <span className="offer-card__subtitle">Vous produisez, nous vous guidons</span>
                  </span>
                  <span className="offer-row__meta">
                    <span className="offer-row__price">4 000 € HT</span>
                    <OfferRowChevron />
                  </span>
                </button>
                <div className="offer-row__body" id="offer-body-2" hidden>
                  <ul className="pricing-card__deliverables">
                    <li>Rétroplanning partagé, vous pilotez l&apos;avancement</li>
                    <li>Trames et modèles de documents fournis</li>
                    <li>Assistance à la rédaction de l&apos;ensemble des livrables : étude d&apos;opportunité, référentiel et documents du dossier</li>
                    <li>Relectures et corrections à chaque étape clé</li>
                    <li>Coordination avec votre référent métier</li>
                    <li>Assistance au dépôt du dossier sur le site de France Compétences</li>
                    <li>Suivi jusqu&apos;à la décision finale de France Compétences</li>
                  </ul>
                  <p className="pricing-card__note">Votre référent métier : responsable pédagogique, ingénieur pédagogique ou formateur.</p>
                  <PaymentOptions
                    options={[
                      { icon: "check", label: "Paiement unique", price: "4 000 € HT" },
                      { icon: "calendar", label: "Paiement échelonné", price: "2 400 €", detail: "à la signature + 400 €/mois pendant 4 mois" },
                    ]}
                  />
                  <Link href={contactUrl("rs", 2)} className="btn btn--primary btn--block">Prendre un rendez-vous</Link>
                </div>
              </div>

              <div className="offer-row" id="offre-pilotee">
                <button type="button" className="offer-row__header" data-pair="23" aria-expanded="false" aria-controls="offer-body-3">
                  <span className="offer-row__title">
                    <span className="offer-row__name-row">
                      <span className="offer-row__index" aria-hidden="true">3</span>
                      <span className="offer-row__name">Certification pilotée</span>
                    </span>
                    <span className="offer-card__subtitle">Nous produisons, vous validez</span>
                  </span>
                  <span className="offer-row__meta">
                    <span className="offer-row__price">8 000 € HT</span>
                    <OfferRowChevron />
                  </span>
                </button>
                <div className="offer-row__body" id="offer-body-3" hidden>
                  <ul className="pricing-card__deliverables">
                    <li>Rétroplanning partagé, nous pilotons l&apos;avancement</li>
                    <li>Rédaction de l&apos;étude d&apos;opportunité</li>
                    <li>Analyse du métier et mapping des compétences avec votre référent métier</li>
                    <li>Rédaction intégrale du référentiel</li>
                    <li>Rédaction de l&apos;ensemble des documents du dossier</li>
                    <li>Pilotage opérationnel de la promotion de titulaires (recrutement, stages, collecte des données d&apos;insertion)</li>
                    <li>Pilotage opérationnel de la collecte des courriers de témoignages et de soutien</li>
                    <li>Assistance au dépôt du dossier sur le site de France Compétences</li>
                    <li>Suivi jusqu&apos;à la décision finale de France Compétences</li>
                  </ul>
                  <p className="pricing-card__note">Votre référent métier : responsable pédagogique, ingénieur pédagogique ou formateur.</p>
                  <PaymentOptions
                    options={[
                      { icon: "check", label: "Paiement unique", price: "8 000 € HT" },
                      { icon: "calendar", label: "Paiement échelonné", price: "3 200 €", detail: "à la signature + 800 €/mois pendant 6 mois" },
                    ]}
                  />
                  <Link href={contactUrl("rs", 3)} className="btn btn--primary btn--block">Prendre un rendez-vous</Link>
                </div>
              </div>
            </div>

            <div className="offer-row">
              <button type="button" className="offer-row__header" aria-expanded="false" aria-controls="offer-body-4">
                <span className="offer-row__title">
                  <span className="offer-row__name-row">
                    <span className="offer-row__index" aria-hidden="true">4</span>
                    <span className="offer-row__name">Ingénieur de certification intégré</span>
                  </span>
                </span>
                <span className="offer-row__meta">
                  <span className="offer-row__price">500 € HT/jour</span>
                  <OfferRowChevron />
                </span>
              </button>
              <div className="offer-row__body" id="offer-body-4" hidden>
                <p className="pricing-card__note">Sous réserve de disponibilité.</p>
                <ul className="pricing-card__deliverables">
                  <li>Intégration freelance dans votre équipe</li>
                  <li>Disponible au quotidien</li>
                  <li>100 % distanciel</li>
                  <li>Différents rythmes possibles</li>
                </ul>
                <Link href={contactUrl("rs", 4)} className="btn btn--primary btn--block">Prendre un rendez-vous</Link>
              </div>
            </div>

            <div className="offer-row">
              <button type="button" className="offer-row__header" aria-expanded="false" aria-controls="offer-body-5">
                <span className="offer-row__title">
                  <span className="offer-row__name-row">
                    <span className="offer-row__index" aria-hidden="true">5</span>
                    <span className="offer-row__name">Responsable de certification externalisé</span>
                  </span>
                </span>
                <span className="offer-row__meta">
                  <span className="offer-row__price">500 € HT/mois</span>
                  <OfferRowChevron />
                </span>
              </button>
              <div className="offer-row__body" id="offer-body-5" hidden>
                <p className="pricing-card__note">Post-dépôt.</p>
                <ul className="pricing-card__deliverables">
                  <li>Réunion mensuelle de suivi de la certification</li>
                  <li>Veille réglementaire RS ciblée</li>
                  <li>Mise à jour des documents opérationnels (grilles, règlement, guide du jury)</li>
                  <li>Service Q/R, réponse sous 48h</li>
                  <li>Audit de conformité annuel</li>
                </ul>
                <Link href={contactUrl("rs", 5)} className="btn btn--primary btn--block">Prendre un rendez-vous</Link>
              </div>
            </div>
          </OfferAccordion>
        </div>
      </section>

      <DepotProcess
        title="Comment se déroule l’accompagnement au dépôt RS"
        intro="Une certification au Répertoire spécifique atteste des compétences complémentaires à un métier : une spécialisation, des compétences transversales ou une activité professionnelle autonome. Depuis octobre 2025, les exigences d’enregistrement au RS se sont fortement renforcées. Voici comment Satisa vous accompagne, du diagnostic jusqu’à la décision."
        stats={[
          { value: "6 étapes", label: "du diagnostic de faisabilité à la décision de France Compétences" },
          { value: "À partir de 8 mois", label: "durée évaluée dès le diagnostic, du diagnostic à la décision, selon l’existant actuel" },
          { value: "0 €", label: "de frais de dépôt : le dépôt auprès de France Compétences est gratuit" },
        ]}
        steps={[
          { title: "Diagnostic de faisabilité", text: "Nous vérifions que votre projet relève bien du Répertoire spécifique et qu’il n’entre pas dans les actions exclues, comme la sensibilisation ou la remise à niveau. Vous savez avant tout investissement si votre projet peut aboutir, en combien de temps et à quelles conditions." },
          { title: "Étude d’opportunité", text: "Nous démontrons que les compétences visées répondent à un besoin professionnel précis et qu’elles complètent un ou plusieurs métiers. L’étude précise aussi le public cible et les prérequis d’accès à votre certification." },
          { title: "Référentiels de compétences et d’évaluation", text: "Avec votre référent métier, nous identifions les compétences à certifier et les situations professionnelles dans lesquelles elles s’exercent. Nous construisons ensuite votre référentiel de compétences et votre référentiel d’évaluation." },
          { title: "Première promotion de titulaires", text: "Vous formez et évaluez vos apprenants selon ces référentiels. Nous organisons la collecte des données montrant ce que la certification apporte au parcours professionnel de vos titulaires." },
          { title: "Constitution et dépôt du dossier", text: "Nous rédigeons ou relisons l’ensemble des pièces selon votre formule, puis déposons le dossier sur la plateforme de France Compétences." },
          { title: "Instruction et décision", text: "Nous vous accompagnons dans la réponse à toutes les demandes de l’instructeur, jusqu’à la décision de France Compétences. Nous analysons ensuite le résultat avec vous." },
        ]}
        audience={[
          "Les organismes de formation qui forment à une compétence spécifique, complémentaire à un métier, et souhaitent la faire certifier au RS",
          "Les organismes dont le projet de certification RS est engagé, mais bloqué faute de référentiels structurés ou de dossier solide",
          "Les équipes pédagogiques qui n’ont pas le temps de piloter seules un projet de plusieurs mois",
        ]}
        limits={
          <>
            La décision appartient à France Compétences. Nous ne garantissons pas l’enregistrement : le diagnostic de faisabilité sert justement à ne lancer que les projets viables. Si votre projet vise un métier complet, découvrez notre{" "}
            <Link href={ROUTES.certificationRncp}>accompagnement au dépôt RNCP</Link>.
          </>
        }
      />


      <section>
        <div className="container">
          <div className="section-head">
            <p className="eyebrow">Questions fréquentes</p>
            <h2>Le dépôt RS en détail</h2>
          </div>
          <div>
            <details className="faq-item">
              <summary className="faq-item__question">
                Comment déposer un dossier RS ?
                <span className="faq-item__icon" aria-hidden="true"></span>
              </summary>
              <p className="faq-item__answer">Le dépôt d&apos;un dossier RS suit un parcours similaire au RNCP, mais plus resserré : diagnostic de faisabilité, construction du référentiel de compétences ciblé sur la pratique visée, constitution d&apos;une promotion de titulaires, rédaction du dossier puis dépôt et suivi auprès de France Compétences. Satisa vous accompagne sur tout ou partie de ce parcours, selon la formule choisie.</p>
            </details>
            <details className="faq-item">
              <summary className="faq-item__question">
                Combien de temps dure un projet de certification RS ?
                <span className="faq-item__icon" aria-hidden="true"></span>
              </summary>
              <p className="faq-item__answer">Comptez à partir de 8 mois entre le diagnostic de faisabilité et la décision de France Compétences, selon la complexité du référentiel et la disponibilité de votre promotion de titulaires.</p>
            </details>
            <details className="faq-item">
              <summary className="faq-item__question">
                Dois-je avoir déjà formé des apprenants avant de déposer un dossier RS ?
                <span className="faq-item__icon" aria-hidden="true"></span>
              </summary>
              <p className="faq-item__answer">
                Oui. France Compétences attend des preuves concrètes que la formation fonctionne : des apprenants ayant suivi le parcours et des données démontrant la maîtrise de la compétence visée. Les exigences du RS sont différentes de celles du RNCP : les données d&apos;insertion professionnelle sont moins centrales, l&apos;accent étant mis sur la démonstration de la compétence certifiée. Une promotion de titulaires bien documentée peut suffire selon la qualité des preuves apportées.{" "}
                <Link
                  href={`${ROUTES.blog}/certification-rncp-suis-je-eligible-au-rs-criteres-de-certification-au-repertoire-specifique`}
                  style={{ fontStyle: "italic", textDecoration: "underline" }}
                >
                  Découvrez tous les critères d&apos;éligibilité au RS.
                </Link>
              </p>
            </details>
            <details className="faq-item">
              <summary className="faq-item__question">
                Que se passe-t-il si France Compétences refuse le dossier ?
                <span className="faq-item__icon" aria-hidden="true"></span>
              </summary>
              <p className="faq-item__answer">Un refus donne lieu à des observations précises de France Compétences. Les formules 2 et 3 incluent le suivi jusqu&apos;à la décision finale et l&apos;analyse des retours reçus. Si le projet RS reste viable malgré le refus, un nouveau dépôt peut être envisagé et fera l&apos;objet d&apos;un accompagnement distinct. Si le refus est lié à une compétence insuffisamment différenciée ou à un manque de besoin réel sur le marché, la viabilité du projet doit être reconsidérée en amont.</p>
            </details>
            <details className="faq-item">
              <summary className="faq-item__question">
                Combien coûte un dépôt RS ?
                <span className="faq-item__icon" aria-hidden="true"></span>
              </summary>
              <p className="faq-item__answer">Le dépôt auprès de France Compétences est gratuit. Ce qui représente un coût réel, c&apos;est le temps : celui de vos équipes internes mobilisées sur le projet (référent métier, direction, formateurs) et celui de l&apos;accompagnement externe pour construire un dossier solide. Rédiger un référentiel de compétence, constituer les preuves de la maîtrise de cette compétence et rassembler l&apos;ensemble des documents représente plusieurs mois de travail. C&apos;est cette charge que Satisa prend en charge, en tout ou en partie selon la formule choisie, à partir de 4 000€ HT.</p>
            </details>
            <details className="faq-item">
              <summary className="faq-item__question">
                Les tarifs affichés sont-ils fixes ?
                <span className="faq-item__icon" aria-hidden="true"></span>
              </summary>
              <p className="faq-item__answer">Oui pour les formules 1, 2 et 3. La formule 4 est facturée en régie selon le temps engagé, et la formule 5 est un abonnement mensuel sans engagement de durée minimale.</p>
            </details>
            <details className="faq-item">
              <summary className="faq-item__question">
                Puis-je payer en plusieurs fois ?
                <span className="faq-item__icon" aria-hidden="true"></span>
              </summary>
              <p className="faq-item__answer">Oui, les formules 2 et 3 proposent chacune une option de paiement échelonné sur plusieurs mois, détaillée dans chaque formule ci-dessus.</p>
            </details>
            <details className="faq-item">
              <summary className="faq-item__question">
                Comment inscrire une certification au Répertoire spécifique (RS) ?
                <span className="faq-item__icon" aria-hidden="true"></span>
              </summary>
              <p className="faq-item__answer">L&apos;inscription au RS se demande auprès de France Compétences, qui instruit le dossier puis rend sa décision. Le dossier doit démontrer la valeur d&apos;usage de la compétence certifiée sur le marché : référentiel, preuves issues d&apos;une première promotion de titulaires, note d&apos;opportunité, courriers de soutien d&apos;entreprises ou de branches. Satisa vous accompagne de l&apos;étude de faisabilité jusqu&apos;à la décision.</p>
            </details>
            <details className="faq-item">
              <summary className="faq-item__question">
                Quelle différence entre RS et RNCP ?
                <span className="faq-item__icon" aria-hidden="true"></span>
              </summary>
              <p className="faq-item__answer">
                Le RNCP recense des certifications qui valident un métier et fixent un niveau de qualification. Le RS recense des compétences professionnelles précises, souvent complémentaires à un métier déjà exercé, sans niveau de qualification. Les deux sont enregistrés par France Compétences et ouvrent l&apos;accès au CPF.{" "}
                <Link href={ROUTES.certification} style={{ fontStyle: "italic", textDecoration: "underline" }}>
                  Consultez notre comparatif RNCP vs RS.
                </Link>
              </p>
            </details>
            <details className="faq-item">
              <summary className="faq-item__question">
                Quels documents faut-il pour un dossier RS ?
                <span className="faq-item__icon" aria-hidden="true"></span>
              </summary>
              <p className="faq-item__answer">
                Un dossier se compose de quatre documents centraux : le document à joindre, le référentiel, le règlement de certification et les preuves issues de vos promotions. Des documents d&apos;appui et des pièces administratives s&apos;y ajoutent.{" "}
                <Link
                  href={`${ROUTES.blog}/que-contient-un-dossier-de-depot-rncp-ou-rs`}
                  style={{ fontStyle: "italic", textDecoration: "underline" }}
                >
                  Le détail pièce par pièce est dans notre article « Que contient un dossier de dépôt RNCP ou RS ? ».
                </Link>
              </p>
            </details>
          </div>
          <div style={{ marginTop: "2rem" }}>
            <p style={{ fontWeight: 700, color: "#002730" }}>
              Vous hésitez encore entre RNCP et RS ?
            </p>
            <p style={{ marginTop: "0.5rem" }}>
              →{" "}
              <Link href={ROUTES.certification} style={{ fontStyle: "italic", textDecoration: "underline" }}>
                Consultez notre comparatif RNCP vs RS
              </Link>
            </p>
            <p style={{ marginTop: "0.5rem" }}>
              →{" "}
              <Link href={ROUTES.certificationRsOuRncp} style={{ fontStyle: "italic", textDecoration: "underline" }}>
                Faites le test gratuit : RS ou RNCP ?
              </Link>
            </p>
            <p style={{ marginTop: "0.5rem" }}>
              →{" "}
              <Link href={ROUTES.certificationDelay} style={{ fontStyle: "italic", textDecoration: "underline" }}>
                Calculez le calendrier de votre dépôt
              </Link>
            </p>
          </div>
          <div style={{ marginTop: "2rem" }}>
            <p style={{ fontWeight: 700, color: "#002730" }}>
              Pour préparer votre dossier :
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
            <p style={{ marginTop: "0.5rem" }}>
              →{" "}
              <Link
                href={`${ROUTES.blog}/passer-d-une-certification-rs-a-un-rncp-est-ce-possible`}
                style={{ fontStyle: "italic", textDecoration: "underline" }}
              >
                Passer d&apos;un RS à un RNCP : est-ce possible ?
              </Link>
            </p>
            <p style={{ marginTop: "0.5rem" }}>
              →{" "}
              <Link
                href={`${ROUTES.blog}/comment-lire-une-fiche-france-competences-rncp-ou-rs`}
                style={{ fontStyle: "italic", textDecoration: "underline" }}
              >
                Comment lire une fiche France Compétences RNCP ou RS ?
              </Link>
            </p>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <div className="cta-banner">
            <div>
              <h2>Un projet de certification RS en tête ?</h2>
              <p>Commençons par un échange pour évaluer la faisabilité de votre projet.</p>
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
