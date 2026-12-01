import { createPortal } from "react-dom";
import {
  DISCLAIMER,
  ESTIMATE_NOTE,
  PHASE_ONE_SHORT,
  USEFUL_LINKS,
  WAITING,
  contactPath,
  decisionSteps,
  outcomes,
} from "@/lib/depositTimeline/content";
import { capitalize, formatFullDate, splitDates, unmarkDates } from "@/lib/depositTimeline/dates";
import type { FormValues } from "@/lib/depositTimeline/link";
import type { Timeline } from "@/lib/depositTimeline/timeline";
import { SITE_URL } from "@/lib/schema";
import { frenchText as fr } from "@/lib/typography";

type Props = { values: FormValues; timeline: Timeline; generatedOn: Date };

// A text whose computed dates stand out.
function Dated({ text }: { text: string }) {
  return splitDates(fr(text)).map((part, index) => (index % 2 ? <strong key={index}>{part}</strong> : part));
}

// Two A4 pages, only visible when printing. Rendered directly in <body> so that the print styles can hide
// everything else. Must only be mounted in the browser.
export default function DepositTimelinePrint({ values, timeline, generatedOn }: Props) {
  const registry = values.registry === "rncp" ? "RNCP" : "RS";
  const branches = outcomes(timeline);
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
        </p>

        <div className="dt-sheet__prep">
          <p className="dt-sheet__phase">Phase 1 · Préparer chez vous</p>
          <p className="dt-sheet__prep-steps">{PHASE_ONE_SHORT.steps.map((step) => step.replace(/ /g, "\u00a0")).join("  ·  ")}</p>
          <p className="dt-sheet__prep-note">{fr(PHASE_ONE_SHORT.note)}</p>
        </div>

        <p className="dt-sheet__boundary">
          <span>{fr(`Dépôt envisagé : ${formatFullDate(timeline.deposit)}`)}</span>
        </p>

        <p className="dt-sheet__phase dt-sheet__phase--decision">Phase 2 · Obtenir la décision chez France Compétences</p>
        <p className="dt-sheet__estimate">{fr(ESTIMATE_NOTE)}</p>

        <ol className="dt-sheet__steps">
          {decisionSteps(values.registry, timeline).map((step) => (
            <li key={step.number}>
              <div className="dt-sheet__dates">
                <strong>{capitalize(unmarkDates(step.date))}</strong>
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
              <strong>{fr(unmarkDates(outcome.keyDate))}</strong>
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
                    {action.title && <strong>{fr(`${action.title} :`)}</strong>} <Dated text={action.text} />
                    {action.items && (
                      <ul>
                        {action.items.map((item) => (
                          <li key={item}>
                            <Dated text={item} />
                          </li>
                        ))}
                      </ul>
                    )}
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
