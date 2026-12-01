import test from "node:test";
import assert from "node:assert/strict";
import {
  addMonths,
  between,
  capitalize,
  formatFullDate,
  fromTo,
  markDate,
  parseIsoDate,
  splitDates,
  toIsoDate,
  unmarkDates,
  until,
} from "../../lib/depositTimeline/dates.ts";
import { decodeLink, encodeLink, pdfFileName } from "../../lib/depositTimeline/link.ts";
import { computeTimeline, type Period } from "../../lib/depositTimeline/timeline.ts";

const date = (iso: string) => {
  const parsed = parseIsoDate(iso);
  assert.ok(parsed, `date invalide : ${iso}`);
  return parsed;
};
const isoPeriod = ({ start, end }: Period) => [toIsoDate(start), toIsoDate(end)];
// Intl uses non-breaking spaces in some environments: compare with plain ones.
const plain = (text: string) => text.replace(/[  ]/g, " ");

test("lecture d'une date en heure locale, sans décalage d'un jour", () => {
  const parsed = date("2027-01-15");
  assert.deepEqual([parsed.getFullYear(), parsed.getMonth(), parsed.getDate()], [2027, 0, 15]);
});

test("dates impossibles ou incomplètes refusées", () => {
  for (const value of ["", "2027-02-29", "2027-13-01", "0002-01-15", "15/01/2027"]) {
    assert.equal(parseIsoDate(value), null, value);
  }
});

test("ajout de mois : écrêtage en fin de mois, années bissextiles, changement d'année", () => {
  const add = (iso: string, months: number) => toIsoDate(addMonths(date(iso), months));
  assert.equal(add("2027-01-31", 1), "2027-02-28");
  assert.equal(add("2028-01-31", 1), "2028-02-29");
  assert.equal(add("2028-02-29", 12), "2029-02-28");
  assert.equal(add("2027-08-31", 6), "2028-02-29");
  assert.equal(add("2027-11-15", 3), "2028-02-15");
  assert.equal(add("2027-03-31", -1), "2027-02-28");
});

test("calendrier d'un dépôt au 15 janvier 2027, pour 5 ans", () => {
  const t = computeTimeline(date("2027-01-15"), 5, []);
  assert.equal(toIsoDate(t.completenessBy), "2027-02-15");
  assert.deepEqual(isoPeriod(t.instructor), ["2027-02-15", "2027-03-15"]);
  assert.deepEqual(isoPeriod(t.review), ["2027-03-15", "2027-09-15"]);
  assert.deepEqual(isoPeriod(t.committee), ["2027-06-15", "2027-09-15"]);
  assert.deepEqual(isoPeriod(t.decision), ["2027-07-15", "2027-10-15"]);
  assert.deepEqual(isoPeriod(t.nextCommittee), ["2027-08-15", "2028-01-15"]);
  assert.deepEqual(isoPeriod(t.edofAnswer), ["2027-09-15", "2027-12-15"]);
  assert.deepEqual(isoPeriod(t.registrationEnd), ["2032-07-15", "2032-10-15"]);
  assert.equal(toIsoDate(t.renewalStart), "2031-07-15");
});

test("durée de 3 ans", () => {
  const t = computeTimeline(date("2027-01-15"), 3, []);
  assert.deepEqual(isoPeriod(t.registrationEnd), ["2030-07-15", "2030-10-15"]);
  assert.equal(toIsoDate(t.renewalStart), "2029-07-15");
});

test("fin de mois : l'écrêtage ne se cumule pas d'une étape à l'autre", () => {
  const t = computeTimeline(date("2027-08-31"), 5, []);
  assert.deepEqual(isoPeriod(t.decision), ["2028-02-29", "2028-05-31"]);
});

test("séances de la commission : seules celles de la fenêtre, triées", () => {
  const sessions = ["2027-12-16", "2027-09-24", "2027-05-28", "2027-06-25"];
  const t = computeTimeline(date("2027-01-15"), 5, sessions);
  assert.deepEqual(t.committeeSessions.map(toIsoDate), ["2027-06-25", "2027-09-24"]);
});

test("formulation des périodes", () => {
  assert.equal(plain(between(date("2027-06-15"), date("2027-09-15"))), "entre juin et septembre 2027");
  assert.equal(plain(between(date("2027-11-15"), date("2028-02-15"))), "entre novembre 2027 et février 2028");
  assert.equal(plain(between(date("2027-06-01"), date("2027-06-30"))), "vers juin 2027");
  assert.equal(plain(fromTo(date("2027-04-15"), date("2027-10-15"))), "d'avril à octobre 2027");
  assert.equal(plain(fromTo(date("2027-03-15"), date("2027-09-15"))), "de mars à septembre 2027");
  assert.equal(plain(until(date("2027-02-15"))), "d'ici février 2027");
  assert.equal(plain(formatFullDate(date("2027-02-01"))), "1er février 2027");
});

test("dates repérées dans les textes : mise en évidence, retrait des repères, majuscule", () => {
  const text = `Instructeur nommé ${markDate("entre mars et avril 2027")}`;
  assert.deepEqual(splitDates(text), ["Instructeur nommé ", "entre mars et avril 2027", ""]);
  assert.equal(unmarkDates(text), "Instructeur nommé entre mars et avril 2027");
  assert.equal(capitalize(markDate("d'ici mars 2027")), "[[D'ici mars 2027]]");
  assert.equal(capitalize("entre mars et avril"), "Entre mars et avril");
});

test("lien de partage : aller-retour, valeurs invalides ignorées", () => {
  const values = { deposit: "2027-01-15", registry: "rs", duration: 3, project: "Technicien du sommeil & co" } as const;
  const hash = encodeLink(values);
  assert.ok(hash.startsWith("#"));
  assert.deepEqual(decodeLink(hash), values);
  assert.deepEqual(decodeLink("#depot=2027-02-30&repertoire=autre&duree=4"), null);
  assert.equal(decodeLink(""), null);
  assert.equal(decodeLink("#main"), null);
  assert.equal(decodeLink(`#projet=${"a".repeat(200)}`)?.project?.length, 80);
});

test("nom du fichier PDF", () => {
  const values = { deposit: "2027-01-15", registry: "rncp", duration: 5, project: "" } as const;
  assert.equal(pdfFileName(values), "calendrier-depot-rncp-2027-01");
  assert.equal(pdfFileName({ ...values, project: " Éducateur / Santé " }), "calendrier-depot-educateur-sante-2027-01");
});
