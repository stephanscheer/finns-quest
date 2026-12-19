import type { Story } from "../story/types";
import { betrete, schluessel, seiteVon, sichtbareWahlen, startZustand, waehle, type Zustand } from "./zustand";

export type Knoten = { zustand: Zustand; nach: string[] };

/** Alle von `starts` aus erreichbaren Zustände (Seite + Flags + Inventar + Buchstaben). */
export function zustandsGraph(story: Story, starts: string[], maxZustaende = 200_000): Map<string, Knoten> {
  const graph = new Map<string, Knoten>();
  const offen: Zustand[] = starts.map((s) => betrete(story, startZustand(s), s));
  while (offen.length > 0) {
    const z = offen.pop()!;
    const k = schluessel(z);
    if (graph.has(k)) continue;
    if (graph.size >= maxZustaende) throw new Error(`Mehr als ${maxZustaende} Zustände – Story-Zustand explodiert`);
    const nach: string[] = [];
    for (const w of sichtbareWahlen(seiteVon(story, z.seite), z)) {
      if (!w.ziel) continue;
      const n = waehle(story, z, w).zustand;
      nach.push(schluessel(n));
      offen.push(n);
    }
    graph.set(k, { zustand: z, nach });
  }
  return graph;
}

/** Schlüssel aller Zustände, von denen aus ein Ende erreichbar ist. */
export function endeErreichbar(story: Story, graph: Map<string, Knoten>): Set<string> {
  const vor = new Map<string, string[]>();
  const ok = new Set<string>();
  const offen: string[] = [];
  for (const [k, knoten] of graph) {
    for (const n of knoten.nach) {
      const liste = vor.get(n);
      if (liste) liste.push(k);
      else vor.set(n, [k]);
    }
    if (seiteVon(story, knoten.zustand.seite).ende) {
      ok.add(k);
      offen.push(k);
    }
  }
  while (offen.length > 0) {
    for (const v of vor.get(offen.pop()!) ?? []) {
      if (ok.has(v)) continue;
      ok.add(v);
      offen.push(v);
    }
  }
  return ok;
}
