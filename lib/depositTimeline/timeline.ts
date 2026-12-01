import { COMMITTEE_SESSIONS, DELAYS, REGISTRATION_YEARS } from "./config.ts";
import { addMonths, parseIsoDate } from "./dates.ts";

export type Registry = "rncp" | "rs";
export type Period = { start: Date; end: Date };

export type Timeline = {
  deposit: Date;
  completeness: Date;
  instruction: Period;
  committee: Date;
  committeeSessions: Date[];
  decision: Date;
  nextCommittee: Date;
  edofAnswer: Date;
  /** One entry per possible registration length. */
  registrations: { years: number; end: Date; renewalStart: Date }[];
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

export function computeTimeline(deposit: Date, sessions = COMMITTEE_SESSIONS): Timeline {
  // Months are always added to the deposit date, so that end-of-month clamping never accumulates.
  const after = (months: number) => addMonths(deposit, months);

  const { completeness, instruction, decision, nextCommittee, edofAnswer, renewalLeadTime } = DELAYS;
  const committee = after(DELAYS.committee);

  return {
    deposit,
    completeness: after(completeness),
    instruction: { start: after(instruction.start), end: after(instruction.end) },
    committee,
    committeeSessions: sessionsWithin({ start: committee, end: committee }, sessions),
    decision: after(decision),
    nextCommittee: after(decision + nextCommittee),
    edofAnswer: after(decision + edofAnswer),
    registrations: REGISTRATION_YEARS.map((years) => ({
      years,
      end: after(decision + years * 12),
      renewalStart: after(decision + years * 12 - renewalLeadTime),
    })),
  };
}
