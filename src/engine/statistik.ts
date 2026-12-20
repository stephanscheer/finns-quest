import type { Story } from "../story/types";
import { zustandsGraph } from "./graph";
import { seitenWoerter, woerter } from "./text";
import { betrete, gehe, schluessel, seiteVon, sichtbareWahlen, startZustand, waehle } from "./zustand";

export const WOERTER_PRO_MINUTE = 40;
/** Zeit fürs Bild ansehen, 2 s Wartezeit und Antwort wählen. */
export const SEKUNDEN_PRO_SEITE = 12;
/** Nachdenken und Eintippen bei einer Rechenaufgabe. */
export const SEKUNDEN_PRO_AUFGABE = 60;

export type Durchlauf = { woerter: number; seiten: number; aufgaben: number; ende: string };

/** Kleiner deterministischer Zufallsgenerator (mulberry32). */
export function zufall(seed: number): () => number {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Ein Durchlauf mit zufälligen Antworten. Falsche Rätsel-Antworten werden je Besuch nur einmal versucht.
 * Eingaben (Mathe) gelingen im ersten Versuch.
 */
export function simuliere(story: Story, rnd: () => number, maxSchritte = 5000): Durchlauf {
  let z = betrete(story, startZustand(story.start), story.start);
  const besucht = new Set<string>();
  let woerterGesamt = 0;
  for (const f of story.intro) for (const a of f.text) woerterGesamt += woerter(a).length;
  for (let schritt = 0; schritt < maxSchritte; schritt++) {
    const seite = seiteVon(story, z.seite);
    if (!besucht.has(seite.id)) {
      besucht.add(seite.id);
      woerterGesamt += seitenWoerter(seite);
    }
    if (seite.ende) {
      const aufgaben = [...besucht].filter((id) => story.seiten[id]?.eingabe).length;
      return { woerter: woerterGesamt, seiten: besucht.size, aufgaben, ende: seite.ende };
    }
    if (seite.eingabe) {
      z = gehe(story, z, seite.eingabe).zustand;
      continue;
    }
    let wahlen = sichtbareWahlen(seite, z);
    for (;;) {
      const w = wahlen[Math.floor(rnd() * wahlen.length)]!;
      if (w.ziel) {
        z = waehle(story, z, w).zustand;
        break;
      }
      woerterGesamt += woerter(w.hinweis ?? "").length;
      wahlen = wahlen.filter((x) => x !== w);
    }
  }
  throw new Error(`Durchlauf nach ${maxSchritte} Schritten ohne Ende`);
}

/** Kürzester Weg (in gelesenen Wörtern) von start zu einem Ende. */
export function kuerzesterWeg(story: Story): { woerter: number; seiten: number } {
  const graph = zustandsGraph(story, [story.start]);
  const start = schluessel(betrete(story, startZustand(story.start), story.start));
  const dist = new Map([[start, { woerter: seitenWoerter(seiteVon(story, story.start)), seiten: 1 }]]);
  const offen = new Set([start]);
  while (offen.size > 0) {
    let k = "";
    let d = { woerter: Infinity, seiten: 0 };
    for (const x of offen) if (dist.get(x)!.woerter < d.woerter) [k, d] = [x, dist.get(x)!];
    offen.delete(k);
    const knoten = graph.get(k)!;
    if (seiteVon(story, knoten.zustand.seite).ende) return d;
    for (const n of knoten.nach) {
      const nd = d.woerter + seitenWoerter(seiteVon(story, graph.get(n)!.zustand.seite));
      if (nd < (dist.get(n)?.woerter ?? Infinity)) {
        dist.set(n, { woerter: nd, seiten: d.seiten + 1 });
        offen.add(n);
      }
    }
  }
  throw new Error("Kein Ende erreichbar");
}

export function minuten(woerterAnzahl: number, seiten: number, aufgaben = 0): number {
  return woerterAnzahl / WOERTER_PRO_MINUTE + (seiten * SEKUNDEN_PRO_SEITE + aufgaben * SEKUNDEN_PRO_AUFGABE) / 60;
}
