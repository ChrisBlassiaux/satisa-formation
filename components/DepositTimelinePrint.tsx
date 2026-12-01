import { createPortal } from "react-dom";
import {
  DISCLAIMER,
  USEFUL_LINKS,
  WAITING,
  capitalize,
  contactPath,
  decisionSteps,
  keyDates,
  outcomes,
} from "@/lib/depositTimeline/content";
import { formatFullDate } from "@/lib/depositTimeline/dates";
import type { FormValues } from "@/lib/depositTimeline/link";
import type { Timeline } from "@/lib/depositTimeline/timeline";
import { SITE_URL } from "@/lib/schema";
import { frenchText as fr } from "@/lib/typography";

type Props = { values: FormValues; timeline: Timeline; generatedOn: Date };

// Two A4 pages, only visible when printing. Rendered directly in <body> so that the print styles can hide
// everything else. Must only be mounted in the browser.
export default function DepositTimelinePrint({ values, timeline, generatedOn }: Props) {
  const registry = values.registry === "rncp" ? "RNCP" : "RS";
  const branches = outcomes(timeline, values.duration);
  const project = values.project.trim();

  return createPortal(
    <div className="dt-print" aria-hidden="true">
      {/* Declared here so that the other pages of the site keep the default print margins. */}
      <style>{"@page { size: A4; margin: 0; }"}</style>

      <section className="dt-sheet">
        <header className="dt-sheet__header">
          <p className="dt-sheet__kicker">Calendrier de dépôt</p>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/images/logo/logo-satisa-noir.svg" alt="Satisa Formation" />
        </header>

        <h1>Calendrier estimé de votre dépôt</h1>
        <p className="dt-sheet__meta">
          {project && <span>{fr(`Projet : ${project}`)}</span>}
          <span>{fr(`Répertoire : ${registry}`)}</span>
          <span>{fr(`Date de dépôt envisagée : ${formatFullDate(timeline.deposit)}`)}</span>
        </p>

        <ul className="dt-sheet__keys">
          {keyDates(timeline).map((item) => (
            <li key={item.label}>
              <span>{item.label}</span>
              <strong>{capitalize(item.value)}</strong>
            </li>
          ))}
        </ul>

        <p className="dt-sheet__phase">{fr("Phase 1 terminée : préparation chez vous")}</p>
        <p className="dt-sheet__phase dt-sheet__phase--decision">Phase 2 · Obtenir la décision chez France Compétences</p>

        <ol className="dt-sheet__steps">
          {decisionSteps(values.registry, timeline).map((step) => (
            <li key={step.number}>
              <div className="dt-sheet__dates">
                {step.dates.map((line) => (
                  <strong key={line}>{capitalize(line)}</strong>
                ))}
              </div>
              <span className="dt-sheet__num">{step.number}</span>
              <div>
                <h2>{fr(step.title)}</h2>
                <p>{fr(step.summary)}</p>
              </div>
            </li>
          ))}
        </ol>

        <p className="dt-sheet__after">{fr("Après la décision : trois issues possibles")}</p>
        <div className="dt-sheet__branches">
          {branches.map((outcome) => (
            <div key={outcome.key} className={`dt-sheet__branch dt-sheet__branch--${outcome.key}`}>
              <h2>{outcome.title}</h2>
              <p>{fr(outcome.summary)}</p>
              <strong>{fr(outcome.keyDate)}</strong>
            </div>
          ))}
        </div>
      </section>

      <section className="dt-sheet">
        <h2 className="dt-sheet__title">{fr("La suite, selon la décision")}</h2>

        <div className="dt-sheet__outcomes">
          {branches.map((outcome) => (
            <div key={outcome.key} className={`dt-sheet__outcome dt-sheet__outcome--${outcome.key}`}>
              <h3>{outcome.title}</h3>
              <p>{fr(outcome.intro)}</p>
              <ol>
                {outcome.actions.map((action) => (
                  <li key={action.title ?? action.text}>
                    {action.title && <strong>{fr(`${action.title} :`)}</strong>} {fr(action.text)}
                  </li>
                ))}
              </ol>
              {outcome.note && (
                <p>
                  <strong>{fr(`${outcome.note.label} :`)}</strong> {fr(outcome.note.text)}
                </p>
              )}
            </div>
          ))}
        </div>

        <div className="dt-sheet__box">
          <h3>{fr(WAITING.title)}</h3>
          <p>{fr(WAITING.intro)}</p>
          <ul>
            {WAITING.items.map((item) => (
              <li key={item}>{fr(item)}</li>
            ))}
          </ul>
        </div>

        <div className="dt-sheet__links">
          <h3>Liens utiles</h3>
          <ul>
            {USEFUL_LINKS.map((link) => (
              <li key={link.href}>
                <a href={link.href}>{fr(link.label)}</a>
              </li>
            ))}
          </ul>
        </div>

        <div className="dt-sheet__end">
          <p className="dt-sheet__disclaimer">
            {fr(DISCLAIMER)} {fr(`Calendrier généré le ${formatFullDate(generatedOn)}.`)}
          </p>
          <footer className="dt-sheet__footer">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/images/logo/logo-satisa-noir.svg" alt="Satisa Formation" />
            <p>
              <strong>par Chris Blassiaux</strong>
              <a href={SITE_URL}>satisa-formation.fr</a>
            </p>
            <p>
              <strong>{fr("Un projet de certification ?")}</strong>
              <a href={`${SITE_URL}${contactPath(values.registry)}`}>Prenons 30 minutes pour en parler →</a>
            </p>
          </footer>
        </div>
      </section>
    </div>,
    document.body,
  );
}
