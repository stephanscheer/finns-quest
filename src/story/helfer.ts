import type { Bedingung, Effekt, Wahl } from "./types";

type Extra = { wenn?: Bedingung; effekte?: Effekt[] };

/** Antwort, die zu einer Seite führt. */
export function weiter(text: string, ziel: string, extra: Extra = {}): Wahl {
  return { text, ziel, ...extra };
}

/** Falsche Rätsel-Antwort: Finn bleibt auf der Seite und bekommt einen Hinweis. */
export function falsch(text: string, hinweis: string): Wahl {
  return { text, hinweis };
}
