import { parseIsoDate } from "./dates.ts";
import type { Duration, Registry } from "./timeline.ts";

export type FormValues = {
  deposit: string;
  registry: Registry;
  duration: Duration;
  project: string;
};

export const PROJECT_MAX_LENGTH = 80;

// The values travel after the "#" of the address: that part is never sent to the server.
export function encodeLink(values: FormValues): string {
  const params = new URLSearchParams({
    depot: values.deposit,
    repertoire: values.registry,
    duree: String(values.duration),
  });
  const project = values.project.trim();
  if (project) params.set("projet", project);
  return `#${params.toString()}`;
}

/** Reads the values of a shared link, ignoring anything invalid. Returns null when there is nothing usable. */
export function decodeLink(hash: string): Partial<FormValues> | null {
  const params = new URLSearchParams(hash.replace(/^#/, ""));
  const values: Partial<FormValues> = {};

  const deposit = params.get("depot");
  if (deposit && parseIsoDate(deposit)) values.deposit = deposit;
  const registry = params.get("repertoire");
  if (registry === "rncp" || registry === "rs") values.registry = registry;
  const duration = params.get("duree");
  if (duration === "3" || duration === "5") values.duration = duration === "3" ? 3 : 5;
  const project = params.get("projet");
  if (project) values.project = project.slice(0, PROJECT_MAX_LENGTH);

  return Object.keys(values).length > 0 ? values : null;
}

/** File name suggested when saving the printed version: calendrier-depot-{project or registry}-{yyyy-mm}. */
export function pdfFileName(values: FormValues): string {
  const slug = values.project
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  return `calendrier-depot-${slug || values.registry}-${values.deposit.slice(0, 7)}`;
}
