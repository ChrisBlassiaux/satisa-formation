"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import Link from "next/link";
import Breadcrumb from "@/components/Breadcrumb";
import DepositTimelinePrint from "@/components/DepositTimelinePrint";
import {
  DISCLAIMER,
  DURATION_HELP,
  DURATION_LABEL,
  PHASE_ONE_NOTE,
  contactPath,
  decisionSteps,
  depositLabel,
  keyDates,
  outcomes,
  preparationSteps,
  type TimelineLink,
} from "@/lib/depositTimeline/content";
import {
  capitalize,
  firstDayOfNextMonth,
  formatFullDate,
  parseIsoDate,
  splitDates,
  toIsoDate,
} from "@/lib/depositTimeline/dates";
import { PROJECT_MAX_LENGTH, decodeLink, encodeLink, pdfFileName, type FormValues } from "@/lib/depositTimeline/link";
import { computeTimeline, type Registry } from "@/lib/depositTimeline/timeline";
import { ROUTES } from "@/lib/routes";
import { frenchText as fr } from "@/lib/typography";

const DEFAULTS = { registry: "rncp", duration: 5, project: "" } as const;
const REGISTRIES: { value: Registry; label: string }[] = [
  { value: "rncp", label: "RNCP" },
  { value: "rs", label: "RS" },
];
// One event once the visitor stops changing the settings, not one per keystroke.
const TRACKING_DELAY_MS = 2000;

// window.gtag only exists once the visitor accepted audience measurement (see CookieConsent).
// Never send the deposit date or the project name.
function track(event: string, params?: Record<string, string>) {
  (window as unknown as { gtag?: (...args: unknown[]) => void }).gtag?.("event", event, params);
}

const noSubscription = () => () => {};

function useHydrated(): boolean {
  return useSyncExternalStore(
    noSubscription,
    () => true,
    () => false,
  );
}

// The values of a shared link are read once, then removed from the address so that they reach neither the
// server nor the audience measurement.
function cleanAddress() {
  window.history.replaceState(null, "", `${window.location.pathname}${window.location.search}`);
}

// The document title is the file name suggested by the print dialog.
function printAs(fileName: string) {
  const title = document.title;
  window.addEventListener("afterprint", () => (document.title = title), { once: true });
  document.title = fileName;
  window.print();
}

// Number of times the watched value changed since the visitor started editing the form (0 on the first display).
// Used as a key to restart an animation.
function useRevision(watch: string, live: boolean): number {
  const [state, setState] = useState({ watch, revision: 0 });
  if (state.watch !== watch) setState({ watch, revision: live ? state.revision + 1 : 0 });
  return state.revision;
}

// A text whose computed dates stand out.
function Dated({ text }: { text: string }) {
  return splitDates(fr(text)).map((part, index) =>
    index % 2 ? (
      <strong key={index} className="dt-date">
        {part}
      </strong>
    ) : (
      part
    ),
  );
}

function ResourceLink({ link }: { link: TimelineLink }) {
  return (
    <a className="dt-link" href={link.href} target="_blank" rel="noopener">
      {fr(link.label)}
    </a>
  );
}

type Props = {
  /** Static heading of the cover, rendered by the page. */
  intro: ReactNode;
  /** Static sections shown between the timeline and the final call to action. */
  children: ReactNode;
};

export default function DepositTimeline({ intro, children }: Props) {
  const hydrated = useHydrated();
  const [today] = useState(() => new Date());
  const [shared] = useState(() => (typeof window === "undefined" ? null : decodeLink(window.location.hash)));
  const [edits, setEdits] = useState<Partial<FormValues>>({});
  const [openStep, setOpenStep] = useState(1);
  const [copy, setCopy] = useState<{ status: "idle" | "done" | "failed"; url: string }>({ status: "idle", url: "" });
  const trackingTimer = useRef<number | undefined>(undefined);

  const values: FormValues = {
    ...DEFAULTS,
    deposit: hydrated ? toIsoDate(firstDayOfNextMonth(today)) : "",
    ...(hydrated ? shared : null),
    ...edits,
  };

  const deposit = parseIsoDate(values.deposit);
  const timeline = deposit ? computeTimeline(deposit, values.duration) : null;
  const isPast = deposit !== null && toIsoDate(deposit) < toIsoDate(today);
  const live = Object.keys(edits).length > 0;
  const dateRevision = useRevision(values.deposit, live);
  const updateRevision = useRevision(`${values.deposit}|${values.duration}`, live);

  useEffect(() => {
    if (decodeLink(window.location.hash)) cleanAddress();

    // A second link pasted in the same tab only changes the "#" part: the page is not reloaded.
    const onHashChange = () => {
      const next = decodeLink(window.location.hash);
      if (!next) return;
      setEdits({ ...DEFAULTS, ...next });
      cleanAddress();
    };
    window.addEventListener("hashchange", onHashChange);
    return () => {
      window.removeEventListener("hashchange", onHashChange);
      window.clearTimeout(trackingTimer.current);
    };
  }, []);

  function update(change: Partial<FormValues>) {
    setEdits((current) => ({ ...current, ...change }));
    setCopy({ status: "idle", url: "" });
    if ("project" in change) return;
    const next = { ...values, ...change };
    window.clearTimeout(trackingTimer.current);
    trackingTimer.current = window.setTimeout(() => {
      if (parseIsoDate(next.deposit)) {
        track("calendrier_depot_calcul", { repertoire: next.registry, duree: String(next.duration) });
      }
    }, TRACKING_DELAY_MS);
  }

  function downloadPdf() {
    track("calendrier_depot_pdf");
    printAs(pdfFileName(values));
  }

  async function copyLink() {
    const url = `${window.location.origin}${window.location.pathname}${encodeLink(values)}`;
    track("calendrier_depot_lien_copie");
    try {
      await navigator.clipboard.writeText(url);
      setCopy({ status: "done", url });
    } catch {
      setCopy({ status: "failed", url });
    }
  }

  const steps = decisionSteps(values.registry, timeline);

  return (
    <>
      <section className="rsr-cover dt-cover">
        <Breadcrumb />
        <div className="container sim-cover">{intro}</div>

        <div className="container">
          <div className="dt-tool">
            <form className="dt-form" onSubmit={(event) => event.preventDefault()}>
              <div className="dt-form__fields">
                <div className="dt-field">
                  <label htmlFor="dt-deposit" className="dt-field__label">
                    Date de dépôt envisagée
                  </label>
                  <input
                    id="dt-deposit"
                    type="date"
                    required
                    min="2020-01-01"
                    max="2100-12-31"
                    value={values.deposit}
                    onChange={(event) => update({ deposit: event.target.value })}
                  />
                </div>

                <fieldset className="dt-field">
                  <legend className="dt-field__label">Répertoire visé</legend>
                  <div className="dt-segmented">
                    {REGISTRIES.map(({ value, label }) => (
                      <label key={value}>
                        <input
                          type="radio"
                          name="registry"
                          value={value}
                          checked={values.registry === value}
                          onChange={() => update({ registry: value })}
                        />
                        <span>{label}</span>
                      </label>
                    ))}
                  </div>
                  <p className="dt-field__hint">
                    {fr("Il ne change pas les dates. Vous hésitez ?")}{" "}
                    <Link href={ROUTES.certificationRsOuRncp}>Faites le test</Link>
                  </p>
                </fieldset>

                <div className="dt-field">
                  <label htmlFor="dt-project" className="dt-field__label">
                    Nom du projet <span className="dt-field__optional">(facultatif)</span>
                  </label>
                  <input
                    id="dt-project"
                    type="text"
                    maxLength={PROJECT_MAX_LENGTH}
                    autoComplete="off"
                    value={values.project}
                    onChange={(event) => update({ project: event.target.value })}
                  />
                  <p className="dt-field__hint">Affiché seulement dans le PDF.</p>
                </div>
              </div>

              <div className="dt-duration">
                <label className="dt-duration__choice">
                  <input
                    type="checkbox"
                    checked={values.duration === 3}
                    aria-describedby="dt-duration-help"
                    onChange={(event) => update({ duration: event.target.checked ? 3 : 5 })}
                  />
                  <span>{DURATION_LABEL}</span>
                </label>
                <p id="dt-duration-help" className="dt-duration__help">
                  {fr(DURATION_HELP)}
                </p>
              </div>

              {isPast && (
                <p className="dt-form__past">
                  {fr(
                    "Cette date est passée : le calendrier montre où devrait en être un dossier déposé à cette date.",
                  )}
                </p>
              )}
              <noscript>
                <p className="dt-form__past">
                  Activez JavaScript pour calculer vos dates. Le déroulé ci-dessous reste consultable.
                </p>
              </noscript>
            </form>

            <div className="dt-calendar">
              <div className="dt-calendar__head">
                <h2 className="dt-calendar__title" aria-live="polite">
                  {deposit ? (
                    <>
                      Votre calendrier pour un dépôt le{" "}
                      <span key={dateRevision} className={`dt-calendar__date${dateRevision ? " dt-slide" : ""}`}>
                        {formatFullDate(deposit)}
                      </span>
                    </>
                  ) : (
                    "Votre calendrier, à partir de votre date de dépôt"
                  )}
                </h2>
                {/* The line is always there, so that the badge never moves the content. */}
                <p className="dt-calendar__notice" aria-hidden="true">
                  {updateRevision > 0 && (
                    <span key={updateRevision} className="dt-badge">
                      Mis à jour ✓
                    </span>
                  )}
                </p>
              </div>

              <ul className="dt-keys" aria-label="Dates clés estimées" aria-live="polite">
                {keyDates(timeline).map((item) => (
                  <li key={item.label} className="dt-keys__item">
                    <span className="dt-keys__label">{item.label}</span>
                    <strong className="dt-keys__value">{capitalize(item.value)}</strong>
                  </li>
                ))}
              </ul>

              <div className="dt-actions">
                <button type="button" className="btn btn--primary" onClick={downloadPdf} disabled={!timeline}>
                  Télécharger le calendrier en PDF
                </button>
                <button type="button" className="btn dt-actions__copy" onClick={copyLink} disabled={!timeline}>
                  Copier le lien
                </button>
                <a className="dt-actions__more" href="#deroule">
                  {fr("Voir le détail étape par étape")} <span aria-hidden="true">↓</span>
                </a>
              </div>
              <p className="dt-actions__status" role="status">
                {copy.status === "done" && "Lien copié."}
                {copy.status === "failed" && fr("Copie impossible : sélectionnez le lien ci-dessous.")}
              </p>
              {copy.status === "failed" && (
                <input
                  className="dt-actions__url"
                  type="text"
                  readOnly
                  aria-label="Lien vers ce calendrier"
                  value={copy.url}
                  onFocus={(event) => event.target.select()}
                />
              )}
            </div>
          </div>
        </div>
      </section>

      <section id="deroule" className="dt-timeline">
        <div className="container">
          <div className="section-head section-head--wide">
            <p className="eyebrow">Le déroulé</p>
            <h2>{fr("De votre idée à la décision de France Compétences")}</h2>
          </div>

          <div className="dt-phase">
            <div className="dt-phase__head">
              <h3 className="dt-phase__badge">Phase 1 · Préparer</h3>
              <p>Chez vous, avant le dépôt</p>
            </div>
            <p className="dt-phase__note">
              <strong>{fr(PHASE_ONE_NOTE.label)}</strong> {fr(PHASE_ONE_NOTE.text)}
            </p>
            <ol className="dt-prep">
              {preparationSteps(values.registry).map((step) => (
                <li key={step.number} className="dt-prep__item">
                  <span className="dt-num">{step.number}</span>
                  <div>
                    <h4>{fr(step.title)}</h4>
                    <p>{fr(step.text)}</p>
                    {step.link && <ResourceLink link={step.link} />}
                  </div>
                </li>
              ))}
            </ol>
          </div>

          <p className="dt-boundary">
            <span>
              Votre dépôt : <Dated text={depositLabel(timeline)} />
            </span>
          </p>

          <div className="dt-phase">
            <div className="dt-phase__head">
              <h3 className="dt-phase__badge dt-phase__badge--decision">Phase 2 · Obtenir la décision</h3>
              <p>{fr("Chez France Compétences : sélectionnez une étape pour voir son détail")}</p>
            </div>
            <noscript
              dangerouslySetInnerHTML={{ __html: "<style>.dt-step__panel[hidden]{display:block!important}</style>" }}
            />
            <ol className="dt-steps">
              {steps.map((step) => {
                const open = openStep === step.number;
                return (
                  <li key={step.number} className={`dt-step${open ? " dt-step--open" : ""}`}>
                    <button
                      type="button"
                      className="dt-step__button"
                      aria-expanded={open}
                      aria-controls={`dt-step-${step.number}`}
                      onClick={() => setOpenStep(open ? 0 : step.number)}
                    >
                      <span className="dt-num dt-num--decision">{step.number}</span>
                      <span className="dt-step__text">
                        <span className="dt-step__title">{fr(step.title)}</span>
                        {step.dates.map((date, index) => (
                          <span key={index} className="dt-step__date">
                            {date.label && <span className="dt-step__label">{fr(date.label)}</span>}
                            <span>
                              <Dated text={capitalize(date.value)} />
                            </span>
                          </span>
                        ))}
                      </span>
                    </button>
                    <div id={`dt-step-${step.number}`} className="dt-step__panel" hidden={!open}>
                      <dl>
                        {step.details.map((detail) => (
                          <div key={detail.label}>
                            <dt>{detail.label}</dt>
                            <dd>{fr(detail.text)}</dd>
                          </div>
                        ))}
                      </dl>
                      {step.link && <ResourceLink link={step.link} />}
                    </div>
                  </li>
                );
              })}
            </ol>
          </div>

          <h3 className="dt-branches__title">{fr("Après la décision : trois issues possibles")}</h3>
          <div className="dt-branches">
            {outcomes(timeline, values.duration).map((outcome) => (
              <article key={outcome.key} className={`dt-outcome dt-outcome--${outcome.key}`}>
                <h4 className="dt-outcome__title">{outcome.title}</h4>
                <div className="dt-outcome__body">
                  <p>{fr(outcome.intro)}</p>
                  <ol className="dt-outcome__actions">
                    {outcome.actions.map((action) => (
                      <li key={action.title ?? action.text}>
                        {action.title && <strong>{fr(`${action.title} :`)}</strong>}{" "}
                        <Dated text={action.text} />
                      </li>
                    ))}
                  </ol>
                  {outcome.note && (
                    <p className="dt-outcome__note">
                      <strong>{fr(`${outcome.note.label} :`)}</strong> {fr(outcome.note.text)}
                    </p>
                  )}
                </div>
              </article>
            ))}
          </div>

          <p className="dt-disclaimer">{fr(DISCLAIMER)}</p>
        </div>
      </section>

      {children}

      <section>
        <div className="container">
          <div className="cta-banner">
            <div>
              <h2>{fr("Vous préparez un dépôt ?")}</h2>
              <p>Prenons 30 minutes pour en parler.</p>
            </div>
            <div className="cta-banner__actions">
              <Link
                href={contactPath(values.registry)}
                className="btn btn--primary"
                onClick={() => track("calendrier_depot_cta_rdv")}
              >
                Prendre un rendez-vous
              </Link>
            </div>
          </div>
        </div>
      </section>

      {hydrated && timeline && <DepositTimelinePrint values={values} timeline={timeline} generatedOn={today} />}
    </>
  );
}
