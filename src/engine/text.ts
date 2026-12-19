import type { Seite } from "../story/types";

const WORT_QUELLE = String.raw`[\p{L}\p{N}]+(?:[-'’][\p{L}\p{N}]+)*`;
const WORT = new RegExp(WORT_QUELLE, "gu");
const ZERLEGER = new RegExp(`(${WORT_QUELLE})`, "u");

/** Text in Stücke; ungerade Indizes sind Wörter, gerade das Dazwischen (Leerzeichen, Satzzeichen). */
export function zerlege(text: string): string[] {
  return text.split(ZERLEGER);
}

/** Wörter eines Textes, ohne Satzzeichen. Bindestrich-Wörter zählen als ein Wort. */
export function woerter(text: string): string[] {
  return text.match(WORT) ?? [];
}

/** Zerlegt einen Absatz in Sätze (Ende bei . ! ? oder …, auch vor schließenden Anführungszeichen). */
export function saetze(absatz: string): string[] {
  return absatz
    .split(/(?<=[.!?…][“”"«»']?)\s+/u)
    .map((s) => s.trim())
    .filter((s) => woerter(s).length > 0);
}

/** Wörter, die Finn auf einer Seite liest: Text und alle Antworten. */
export function seitenWoerter(seite: Seite): number {
  let n = 0;
  for (const a of seite.text) n += woerter(a).length;
  for (const w of seite.wahl) n += woerter(w.text).length;
  return n;
}
