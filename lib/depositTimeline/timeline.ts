import { COMMITTEE_SESSIONS, DELAYS } from "./config.ts";
import { addMonths, parseIsoDate } from "./dates.ts";

export type Registry = "rncp" | "rs";
export type Duration = 3 | 5;
export type Period = { start: Date; end: Date };

export type Timeline = {
  deposit: Date;
  completenessBy: Date;
  instructor: Period;
  review: Period;
  committee: Period;
  committeeSessions: Date[];
  decision: Period;
  nextCommittee: Period;
  edofAnswer: Period;
  registrationEnd: Period;
  renewalStart: Date;
};

function monthIndex(date: Date): number {
  return date.getFullYear() * 12 + date.getMonth();
}

/** Sessions whose month falls inside the period (the estimates are only accurate to the month). */
export function sessionsWithin(period: Period, sessions: string[]): Date[] {
  return sessions
    .map(parseIsoDate)
    .filter((date): date is Date => date !== null)
    .filter((date) => monthIndex(date) >= monthIndex(period.start) && monthIndex(date) <= monthIndex(period.end))
    .sort((a, b) => a.getTime() - b.getTime());
}

export function computeTimeline(deposit: Date, duration: Duration, sessions = COMMITTEE_SESSIONS): Timeline {
  // Months are always added to the deposit date, so that end-of-month clamping never accumulates.
  const after = (months: number) => addMonths(deposit, months);
  const period = (min: number, max: number): Period => ({ start: after(min), end: after(max) });

  const { decision, nextCommittee, edofAnswer, renewalLeadTime } = DELAYS;
  const committee = period(DELAYS.committee.min, DELAYS.committee.max);
  const years = duration * 12;

  return {
    deposit,
    completenessBy: after(DELAYS.completeness.max),
    instructor: period(DELAYS.instructorAssigned.min, DELAYS.instructorAssigned.max),
    review: period(DELAYS.instructorAssigned.max, DELAYS.reviewEnd.max),
    committee,
    committeeSessions: sessionsWithin(committee, sessions),
    decision: period(decision.min, decision.max),
    nextCommittee: period(decision.min + nextCommittee.min, decision.max + nextCommittee.max),
    edofAnswer: period(decision.min + edofAnswer, decision.max + edofAnswer),
    registrationEnd: period(decision.min + years, decision.max + years),
    renewalStart: after(decision.min + years - renewalLeadTime),
  };
}
