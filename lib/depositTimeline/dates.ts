// Calendar dates without time zone surprises: everything is built and read in local time.

const MIN_YEAR = 2020;
const MAX_YEAR = 2100;

const MONTH_YEAR = new Intl.DateTimeFormat("fr-FR", { month: "long", year: "numeric" });
const MONTH = new Intl.DateTimeFormat("fr-FR", { month: "long" });
const FULL_DATE = new Intl.DateTimeFormat("fr-FR", { day: "numeric", month: "long", year: "numeric" });

/** Parses "yyyy-mm-dd" as a local date (`new Date(iso)` would read it as UTC). Returns null when invalid. */
export function parseIsoDate(value: string): Date | null {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return null;
  const [year, month, day] = [Number(match[1]), Number(match[2]), Number(match[3])];
  if (year < MIN_YEAR || year > MAX_YEAR) return null;
  const date = new Date(year, month - 1, day);
  return date.getMonth() === month - 1 && date.getDate() === day ? date : null;
}

export function toIsoDate(date: Date): string {
  const pad = (value: number) => String(value).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

/** Adds months, clamping to the end of the target month (31 January + 1 month = 28 or 29 February). */
export function addMonths(date: Date, months: number): Date {
  const firstOfTarget = new Date(date.getFullYear(), date.getMonth() + months, 1);
  const lastDay = new Date(firstOfTarget.getFullYear(), firstOfTarget.getMonth() + 1, 0).getDate();
  return new Date(firstOfTarget.getFullYear(), firstOfTarget.getMonth(), Math.min(date.getDate(), lastDay));
}

export function firstDayOfNextMonth(date: Date): Date {
  return new Date(date.getFullYear(), date.getMonth() + 1, 1);
}

export function formatFullDate(date: Date): string {
  const text = FULL_DATE.format(date);
  return date.getDate() === 1 ? text.replace(/^1 /, "1er ") : text;
}

export function formatMonthYear(date: Date): string {
  return MONTH_YEAR.format(date);
}

/** "de mars", "d'avril": French elision before a month starting with a vowel. */
function from(month: string): string {
  return /^[aoà]/.test(month) ? `d'${month}` : `de ${month}`;
}

export function until(date: Date): string {
  return `d'ici ${formatMonthYear(date)}`;
}

/** The year of the first month is only written when it differs from the second one. */
function pair(start: Date, end: Date): [string, string] {
  const sameYear = start.getFullYear() === end.getFullYear();
  return [sameYear ? MONTH.format(start) : formatMonthYear(start), formatMonthYear(end)];
}

function sameMonth(a: Date, b: Date): boolean {
  return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth();
}

export function between(start: Date, end: Date): string {
  if (sameMonth(start, end)) return `vers ${formatMonthYear(end)}`;
  const [first, last] = pair(start, end);
  return `entre ${first} et ${last}`;
}

export function fromTo(start: Date, end: Date): string {
  if (sameMonth(start, end)) return `vers ${formatMonthYear(end)}`;
  const [first, last] = pair(start, end);
  return `${from(first)} à ${last}`;
}

// Computed dates are wrapped in markers inside the texts, so that the page and the PDF can highlight them.
const MARKED = /\[\[(.*?)\]\]/g;

export function markDate(text: string): string {
  return `[[${text}]]`;
}

/** Splits a marked text: the parts with an odd index are the dates. */
export function splitDates(text: string): string[] {
  return text.split(MARKED);
}

export function unmarkDates(text: string): string {
  return text.replace(MARKED, "$1");
}

/** "entre mars et avril 2027" -> "Entre mars et avril 2027", when a label opens a line (marked or not). */
export function capitalize(text: string): string {
  return text.replace(/^(\[\[)?(.)/, (_, open = "", first: string) => `${open}${first.toUpperCase()}`);
}
