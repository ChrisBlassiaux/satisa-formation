import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import DepositTimeline from "@/components/DepositTimeline";
import FaqList from "@/components/FaqList";
import { FAQ, TOOL_NAME, USEFUL_LINKS, WAITING } from "@/lib/depositTimeline/content";
import { breadcrumbJsonLd, faqJsonLd } from "@/lib/formations";
import { ROUTES } from "@/lib/routes";
import { frenchText as fr } from "@/lib/typography";

const TITLE = "Délai d'enregistrement RNCP et RS : calculez votre calendrier";
const DESCRIPTION =
  "Entrez votre date de dépôt et obtenez le calendrier estimé de votre certification RNCP ou RS : complétude, instruction, commission, décision et suite. Gratuit, sans inscription.";
const COVER_POINTS = ["Dates estimées mois par mois", "Calendrier à télécharger en PDF", "Gratuit, sans inscription"];

const URL = `https://www.satisa-formation.fr${ROUTES.certificationDelay}`;

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: URL },
  openGraph: {
    title: `${TITLE} - Satisa Formation`,
    description: DESCRIPTION,
    url: URL,
    siteName: "Satisa Formation",
    locale: "fr_FR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: `${TITLE} - Satisa Formation`,
    description: DESCRIPTION,
  },
};

const FAQ_ITEMS = FAQ.map(({ question, answer }) => ({ question: fr(question), answer: fr(answer) }));

const BREADCRUMB_JSON_LD = breadcrumbJsonLd([
  { name: "Boîte à outils", path: ROUTES.tools },
  { name: TOOL_NAME, path: ROUTES.certificationDelay },
]);

export default function DepositTimelinePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd(FAQ)) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(BREADCRUMB_JSON_LD) }} />

      <DepositTimeline
        intro={
          <>
            <div className="sim-cover__text">
              <p className="sim-intro__eyebrow">Simulateur gratuit</p>
              <h1 className="sim-intro__title">{fr("Combien de temps pour enregistrer une certification RNCP ou RS ?")}</h1>
              <p className="sim-intro__lead">
                {fr(
                  "Entrez votre date de dépôt : on vous montre ce qui se passe ensuite chez France Compétences, mois par mois, et ce que vous devrez faire après la décision.",
                )}
              </p>
              <ul className="sim-intro__points">
                {COVER_POINTS.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
            </div>
            <Image
              className="sim-cover__visual"
              src="/images/simulateur/apercu-calendrier-depot-v2.webp"
              alt=""
              aria-hidden="true"
              width={1535}
              height={591}
              quality={90}
              sizes="(min-width: 1000px) 1300px, 120vw"
              priority
            />
          </>
        }
      >
        <section className="section-tinted">
          <div className="container dt-extras">
            <div>
              <h2>{fr(WAITING.title)}</h2>
              <p>{fr(WAITING.intro)}</p>
              <ul className="dt-waiting">
                {WAITING.items.map((item) => (
                  <li key={item}>{fr(item)}</li>
                ))}
              </ul>
            </div>
            <div className="dt-useful">
              <h2>Liens utiles</h2>
              <ul>
                {USEFUL_LINKS.map((link) => (
                  <li key={link.href}>
                    <a className="dt-link" href={link.href} target="_blank" rel="noopener">
                      {fr(link.label)}
                    </a>
                  </li>
                ))}
                <li>
                  <Link className="dt-link" href={ROUTES.certificationRsOuRncp}>
                    {fr("Vous hésitez encore sur le répertoire ? Faites le test")}
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </section>

        <section>
          <div className="container">
            <div className="section-head">
              <p className="eyebrow">Questions fréquentes</p>
              <h2>{fr("Les délais d'un dépôt, en détail")}</h2>
            </div>
            <FaqList items={FAQ_ITEMS} />
          </div>
        </section>
      </DepositTimeline>
    </>
  );
}
