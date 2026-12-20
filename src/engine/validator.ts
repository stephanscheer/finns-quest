import type { Bedingung, Effekt, Story } from "../story/types";
import { endeErreichbar, zustandsGraph } from "./graph";
import { uebergaenge } from "./zustand";

/** Prüft Struktur-Invarianten V1–V7, V26, V29. Leere Liste = alles gut. */
export function pruefeStory(story: Story): string[] {
  const fehler: string[] = [];
  const seiten = story.seiten;
  const gegenstaende = new Set(story.gegenstaende.map((g) => g.id));
  const buchstaben = new Set(story.zauberwort.map((b) => b.id));

  const pruefeEffekte = (wo: string, effekte: Effekt[] | undefined) => {
    for (const e of effekte ?? []) {
      if ("nimm" in e && !gegenstaende.has(e.nimm)) fehler.push(`${wo}: unbekannter Gegenstand "${e.nimm}"`);
      if ("gib" in e && !gegenstaende.has(e.gib)) fehler.push(`${wo}: unbekannter Gegenstand "${e.gib}"`);
      if ("buchstabe" in e && !buchstaben.has(e.buchstabe)) fehler.push(`${wo}: unbekannter Buchstabe "${e.buchstabe}"`);
    }
  };
  const pruefeBedingung = (wo: string, b: Bedingung | undefined) => {
    if (!b) return;
    if ("hat" in b && !gegenstaende.has(b.hat)) fehler.push(`${wo}: unbekannter Gegenstand "${b.hat}"`);
    if ("buchstabe" in b && !buchstaben.has(b.buchstabe)) fehler.push(`${wo}: unbekannter Buchstabe "${b.buchstabe}"`);
    if ("nicht" in b) pruefeBedingung(wo, b.nicht);
    if ("alle" in b) for (const x of b.alle) pruefeBedingung(wo, x);
  };

  if (!seiten[story.start]) fehler.push(`V1: start "${story.start}" fehlt`);
  for (const k of story.kapitel) {
    if (!seiten[k.start]) fehler.push(`V1: Kapitel ${k.nr} start "${k.start}" fehlt`);
  }
  for (const [id, s] of Object.entries(seiten)) {
    if (s.id !== id) fehler.push(`${id}: id-Feld "${s.id}" passt nicht`);
    if ((s.wahl.length === 0) !== (s.ende !== undefined || s.eingabe !== undefined)) {
      fehler.push(`V5: ${id}: wahl=[] ⇔ ende | eingabe verletzt`);
    }
    if (s.ende !== undefined && s.eingabe !== undefined) fehler.push(`V5: ${id}: ende und eingabe zugleich`);
    if (s.ende !== undefined && s.ende !== "gut" && s.ende !== "super") fehler.push(`V7: ${id}: Ende "${s.ende}"`);
    if (s.bild && !s.bildAlt) fehler.push(`V15: ${id}: bild ohne bildAlt`);
    if (s.uhr && !(Number.isInteger(s.uhr.stunde) && s.uhr.stunde >= 1 && s.uhr.stunde <= 12)) {
      fehler.push(`${id}: Uhr-Stunde ${s.uhr.stunde} nicht 1–12`);
    }
    if (s.eingabe) {
      const e = s.eingabe;
      const wo = `${id} → Eingabe`;
      if (!seiten[e.ziel]) fehler.push(`V1: ${wo}: Ziel "${e.ziel}" fehlt`);
      if (!Number.isInteger(e.loesung) || e.loesung < 0 || e.loesung > 999) fehler.push(`${wo}: Lösung ${e.loesung} nicht 0–999`);
      if (e.hilfen.length < 2) fehler.push(`V29: ${wo}: mindestens 2 Hilfen`);
      const letzte = e.hilfen.at(-1) ?? "";
      if (!new RegExp(`(?<!\\d)${e.loesung}(?!\\d)`).test(letzte)) fehler.push(`V29: ${wo}: letzte Hilfe nennt Lösung ${e.loesung} nicht`);
      pruefeEffekte(wo, e.effekte);
    }
    pruefeEffekte(id, s.beimBetreten);
    for (const w of s.wahl) {
      const wo = `${id} → "${w.text}"`;
      if (w.ziel && !seiten[w.ziel]) fehler.push(`V1: ${wo}: Ziel "${w.ziel}" fehlt`);
      if (!w.ziel && !w.hinweis) fehler.push(`V6: ${wo}: kein Ziel und kein Hinweis`);
      pruefeEffekte(wo, w.effekte);
      pruefeBedingung(wo, w.wenn);
    }
  }
  if (fehler.length > 0) return fehler;

  // V2: alles von start aus erreichbar
  const haupt = zustandsGraph(story, [story.start]);
  const erreicht = new Set([...haupt.values()].map((k) => k.zustand.seite));
  for (const id of Object.keys(seiten)) {
    if (!erreicht.has(id)) fehler.push(`V2: ${id} nicht erreichbar`);
  }

  // V3, V4, V26: von start und jedem Kapitelstart (leerer Zustand)
  const graph = zustandsGraph(story, [story.start, ...story.kapitel.map((k) => k.start)]);
  const gut = endeErreichbar(story, graph);
  const gemeldet = new Set<string>();
  for (const [k, knoten] of graph) {
    const z = knoten.zustand;
    const seite = seiten[z.seite]!;
    if (!seite.ende && uebergaenge(seite, z).length === 0 && !gemeldet.has(`4${z.seite}`)) {
      gemeldet.add(`4${z.seite}`);
      fehler.push(`V4: ${z.seite}: keine sichtbare Wahl mit Ziel (Zustand ${k})`);
    }
    if (!gut.has(k) && !gemeldet.has(`3${z.seite}`)) {
      gemeldet.add(`3${z.seite}`);
      fehler.push(`V3: ${z.seite}: von hier kein Ende erreichbar (Zustand ${k})`);
    }
  }
  return fehler;
}
