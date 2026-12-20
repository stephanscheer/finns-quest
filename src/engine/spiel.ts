import type { Story, Wahl } from "../story/types";
import type { Spielstand } from "./speicher";
import { seitenWoerter } from "./text";
import { betrete, gehe, hilfe, seiteVon, startZustand, waehle, type Zustand } from "./zustand";

/** V20: Wörter einer Seite zählen nur beim ersten Besuch. */
function besuche(story: Story, stand: Spielstand, z: Zustand): Spielstand {
  const neu = { ...stand, zustand: z };
  if (stand.besucht.includes(z.seite)) return neu;
  const seite = seiteVon(story, z.seite);
  return {
    ...neu,
    besucht: [...stand.besucht, z.seite],
    gelesenWoerter: stand.gelesenWoerter + seitenWoerter(seite),
    beendet: seite.ende ? (stand.beendet ?? new Date().toISOString()) : stand.beendet,
  };
}

export function neuesSpiel(story: Story): Spielstand {
  const leer: Spielstand = {
    v: 1,
    zustand: startZustand(story.start),
    introFertig: false,
    besucht: [],
    gelesenWoerter: 0,
    spielzeitSek: 0,
    nachgefragt: {},
  };
  return besuche(story, leer, betrete(story, leer.zustand, story.start));
}

export function introBeendet(stand: Spielstand, introWoerter: number): Spielstand {
  return stand.introFertig ? stand : { ...stand, introFertig: true, gelesenWoerter: stand.gelesenWoerter + introWoerter };
}

export function waehleAntwort(story: Story, stand: Spielstand, wahl: Wahl): { stand: Spielstand; hinweis?: string } {
  const { zustand, hinweis } = waehle(story, stand.zustand, wahl);
  if (hinweis !== undefined) return { stand, hinweis };
  return { stand: besuche(story, stand, zustand) };
}

/**
 * Zahl auf einer Eingabe-Seite prüfen. `fehlversuche` = falsche Eingaben bisher auf dieser Seite.
 * Falsch → Hilfe (V29: spätestens die letzte nennt die Lösung). Richtig → weiter, Fehlversuche werden gemerkt.
 */
export function gibZahlEin(story: Story, stand: Spielstand, wert: number, fehlversuche: number): { stand: Spielstand; hilfe?: string } {
  const seite = seiteVon(story, stand.zustand.seite);
  const eingabe = seite.eingabe;
  if (!eingabe) throw new Error(`Seite ${seite.id} hat keine Eingabe`);
  if (wert !== eingabe.loesung) return { stand, hilfe: hilfe(eingabe, fehlversuche) };
  const rechnen = { ...stand.rechnen, [seite.id]: stand.rechnen?.[seite.id] ?? fehlversuche };
  return { stand: besuche(story, { ...stand, rechnen }, gehe(story, stand.zustand, eingabe).zustand) };
}

/** V26: Kapitel-Sprung startet mit leerem Zustand am Kapitelanfang; Statistik bleibt erhalten. */
export function springeZuKapitel(story: Story, stand: Spielstand, nr: number): Spielstand {
  const kapitel = story.kapitel.find((k) => k.nr === nr);
  if (!kapitel) throw new Error(`Kapitel ${nr} gibt es nicht`);
  const { beendet: _, ...rest } = stand;
  return besuche(story, { ...rest, introFertig: true }, betrete(story, startZustand(kapitel.start), kapitel.start));
}

export function merkeNachgefragt(stand: Spielstand, wort: string): Spielstand {
  const w = wort.toLowerCase();
  return { ...stand, nachgefragt: { ...stand.nachgefragt, [w]: (stand.nachgefragt[w] ?? 0) + 1 } };
}
