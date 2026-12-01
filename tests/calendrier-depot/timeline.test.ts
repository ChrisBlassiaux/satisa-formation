import test from "node:test";
import assert from "node:assert/strict";
import {
  addMonths,
  capitalize,
  formatFullDate,
  fromTo,
  markDate,
  parseIsoDate,
  splitDates,
  toIsoDate,
  unmarkDates,
} from "../../lib/depositTimeline/dates.ts";
import { decodeLink, encodeLink, pdfFileName } from "../../lib/depositTimeline/link.ts";
import { computeTimeline } from "../../lib/depositTimeline/timeline.ts";

const date = (iso: string) => {
  const parsed = parseIsoDate(iso);
  assert.ok(parsed, `date invalide : ${iso}`);
  return parsed;
};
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

test("calendrier d'un dépôt au 15 janvier 2027, pour 5 ans : un mois par étape", () => {
  const t = computeTimeline(date("2027-01-15"), []);
  assert.equal(toIsoDate(t.completeness), "2027-02-15");
  assert.deepEqual([toIsoDate(t.instruction.start), toIsoDate(t.instruction.end)], ["2027-03-15", "2027-06-15"]);
  assert.equal(toIsoDate(t.committee), "2027-07-15");
  assert.equal(toIsoDate(t.decision), "2027-07-15");
  assert.equal(toIsoDate(t.nextCommittee), "2027-09-15");
  assert.equal(toIsoDate(t.edofAnswer), "2027-09-15");
});

test("fin d'enregistrement et renouvellement : les deux durées possibles", () => {
  const t = computeTimeline(date("2027-01-15"), []);
  assert.deepEqual(
    t.registrations.map((r) => [r.years, toIsoDate(r.end), toIsoDate(r.renewalStart)]),
    [
      [3, "2030-07-15", "2029-07-15"],
      [5, "2032-07-15", "2031-07-15"],
    ],
  );
});

test("fin de mois : l'écrêtage ne se cumule pas d'une étape à l'autre", () => {
  const t = computeTimeline(date("2027-08-31"), []);
  assert.equal(toIsoDate(t.decision), "2028-02-29");
  assert.equal(toIsoDate(t.nextCommittee), "2028-04-30");
});

test("séances de la commission : seules celles du mois prévu, triées", () => {
  const sessions = ["2027-12-16", "2027-07-29", "2027-06-25", "2027-07-01"];
  const t = computeTimeline(date("2027-01-15"), sessions);
  assert.deepEqual(t.committeeSessions.map(toIsoDate), ["2027-07-01", "2027-07-29"]);
});

test("formulation des dates", () => {
  assert.equal(plain(fromTo(date("2027-04-15"), date("2027-10-15"))), "d'avril à octobre 2027");
  assert.equal(plain(fromTo(date("2027-03-15"), date("2027-06-15"))), "de mars à juin 2027");
  assert.equal(plain(fromTo(date("2027-11-15"), date("2028-02-15"))), "de novembre 2027 à février 2028");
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
  const values = { deposit: "2027-01-15", registry: "rs", project: "Technicien du sommeil & co" } as const;
  const hash = encodeLink(values);
  assert.ok(hash.startsWith("#"));
  assert.deepEqual(decodeLink(hash), values);
  assert.deepEqual(decodeLink("#depot=2027-02-30&repertoire=autre"), null);
  // Older links carried a duration: it is ignored.
  assert.deepEqual(decodeLink("#depot=2027-01-15&duree=3"), { deposit: "2027-01-15" });
  assert.equal(decodeLink(""), null);
  assert.equal(decodeLink("#main"), null);
  assert.equal(decodeLink(`#projet=${"a".repeat(200)}`)?.project?.length, 80);
});

test("nom du fichier PDF", () => {
  const values = { deposit: "2027-01-15", registry: "rncp", project: "" } as const;
  assert.equal(pdfFileName(values), "calendrier-depot-rncp-2027-01");
  assert.equal(pdfFileName({ ...values, project: " Éducateur / Santé " }), "calendrier-depot-educateur-sante-2027-01");
});
