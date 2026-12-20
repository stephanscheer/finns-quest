import type { Bedingung, Effekt, Eingabe, Seite, Story, Wahl } from "../story/types";

/** Spielrelevanter Zustand. Arrays sind sortiert und ohne Duplikate. */
export type Zustand = {
  seite: string;
  flags: string[];
  inventar: string[];
  buchstaben: string[];
};

export function startZustand(seite: string): Zustand {
  return { seite, flags: [], inventar: [], buchstaben: [] };
}

function mit(liste: string[], wert: string): string[] {
  return liste.includes(wert) ? liste : [...liste, wert].sort();
}

function ohne(liste: string[], wert: string): string[] {
  return liste.includes(wert) ? liste.filter((x) => x !== wert) : liste;
}

export function pruefe(b: Bedingung, z: Zustand): boolean {
  if ("flag" in b) return z.flags.includes(b.flag);
  if ("hat" in b) return z.inventar.includes(b.hat);
  if ("buchstabe" in b) return z.buchstaben.includes(b.buchstabe);
  if ("nicht" in b) return !pruefe(b.nicht, z);
  return b.alle.every((x) => pruefe(x, z));
}

export function wende(effekte: Effekt[] | undefined, z: Zustand): Zustand {
  if (!effekte) return z;
  let n = z;
  for (const e of effekte) {
    if ("setze" in e) n = { ...n, flags: mit(n.flags, e.setze) };
    else if ("loesche" in e) n = { ...n, flags: ohne(n.flags, e.loesche) };
    else if ("nimm" in e) n = { ...n, inventar: mit(n.inventar, e.nimm) };
    else if ("gib" in e) n = { ...n, inventar: ohne(n.inventar, e.gib) };
    else n = { ...n, buchstaben: mit(n.buchstaben, e.buchstabe) };
  }
  return n;
}

export function seiteVon(story: Story, id: string): Seite {
  const s = story.seiten[id];
  if (!s) throw new Error(`Seite fehlt: ${id}`);
  return s;
}

export function sichtbareWahlen(seite: Seite, z: Zustand): Wahl[] {
  return seite.wahl.filter((w) => !w.wenn || pruefe(w.wenn, z));
}

export type Uebergang = { ziel: string; effekte?: Effekt[] };

/** Alle Wege von einer Seite weg: sichtbare Wahlen mit Ziel und die richtige Eingabe. */
export function uebergaenge(seite: Seite, z: Zustand): Uebergang[] {
  const wege: Uebergang[] = sichtbareWahlen(seite, z).filter((w): w is Wahl & Uebergang => w.ziel !== undefined);
  if (seite.eingabe) wege.push(seite.eingabe);
  return wege;
}

/** Betritt eine Seite und wendet deren `beimBetreten`-Effekte an. */
export function betrete(story: Story, z: Zustand, id: string): Zustand {
  return wende(seiteVon(story, id).beimBetreten, { ...z, seite: id });
}

export type Ergebnis = { zustand: Zustand; hinweis?: string };

export function waehle(story: Story, z: Zustand, wahl: Wahl): Ergebnis {
  if (!wahl.ziel) return { zustand: z, hinweis: wahl.hinweis };
  return gehe(story, z, { ziel: wahl.ziel, effekte: wahl.effekte });
}

export function gehe(story: Story, z: Zustand, weg: Uebergang): { zustand: Zustand } {
  return { zustand: betrete(story, wende(weg.effekte, z), weg.ziel) };
}

/** Hilfe nach `fehlversuche` falschen Eingaben (0 = erster Fehler); ab dem Ende der Liste die letzte. */
export function hilfe(eingabe: Eingabe, fehlversuche: number): string {
  return eingabe.hilfen[Math.min(fehlversuche, eingabe.hilfen.length - 1)]!;
}

/** Kanonischer Schlüssel für Graph-Suchen über Zustände. */
export function schluessel(z: Zustand): string {
  return `${z.seite}|${z.flags.join(",")}|${z.inventar.join(",")}|${z.buchstaben.join(",")}`;
}
