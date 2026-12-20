import { kuerzesterWeg, minuten, SEKUNDEN_PRO_AUFGABE, SEKUNDEN_PRO_SEITE, simuliere, WOERTER_PRO_MINUTE, zufall } from "../src/engine/statistik";
import { seitenWoerter, woerter } from "../src/engine/text";
import { abenteuer } from "../src/story";

const fmt = (m: number) => `${Math.round(m)} min`;

console.log(
  `Finns Quest – @ ${WOERTER_PRO_MINUTE} Wörter/min + ${SEKUNDEN_PRO_SEITE} s pro Seite + ${SEKUNDEN_PRO_AUFGABE} s pro Rechenaufgabe`,
);

for (const story of abenteuer) {
  const seiten = Object.values(story.seiten);
  const aufgabenGesamt = seiten.filter((s) => s.eingabe).length;
  const introWoerter = story.intro.reduce((n, f) => n + f.text.reduce((m, a) => m + woerter(a).length, 0), 0);
  const alleWoerter = introWoerter + seiten.reduce((n, s) => n + seitenWoerter(s), 0);

  const rnd = zufall(1);
  const laeufe = Array.from({ length: 2000 }, () => simuliere(story, rnd)).sort((a, b) => a.woerter - b.woerter);
  const median = laeufe[Math.floor(laeufe.length / 2)]!;
  const mittelSeiten = laeufe.reduce((n, l) => n + l.seiten, 0) / laeufe.length;
  const superAnteil = laeufe.filter((l) => l.ende === "super").length / laeufe.length;
  const kurz = kuerzesterWeg(story);
  const kurzWoerter = kurz.woerter + introWoerter;

  const zeilen: [string, string][] = [
    ["Seiten", String(seiten.length)],
    ["Bilder", String(new Set([...story.intro.map((f) => f.bild), ...seiten.flatMap((s) => (s.bild ? [s.bild] : []))]).size)],
    ["Rechenaufgaben (alle Zweige)", String(aufgabenGesamt)],
    ["Wörter gesamt (alle Zweige)", `${alleWoerter} ≈ ${fmt(minuten(alleWoerter, seiten.length, aufgabenGesamt))}`],
    ["Wörter kürzester Weg", `${kurzWoerter} ≈ ${fmt(minuten(kurzWoerter, kurz.seiten))}${aufgabenGesamt > 0 ? " + Rechnen" : ""}`],
    [
      "Typischer Durchlauf (Median)",
      `${median.woerter} Wörter, ${median.aufgaben} Aufgaben ≈ ${fmt(minuten(median.woerter, median.seiten, median.aufgaben))}`,
    ],
    ["Wörter längster Durchlauf (Simulation)", String(laeufe.at(-1)!.woerter)],
    ["Seiten pro Durchlauf (Mittel)", mittelSeiten.toFixed(1)],
    ["Ende „super“ bei Zufallsspiel", `${Math.round(superAnteil * 100)} %`],
  ];
  const breite = Math.max(...zeilen.map(([k]) => k.length));
  console.log(`\nTeil ${story.teil}: ${story.titel}\n`);
  for (const [k, v] of zeilen) console.log(`${k.padEnd(breite)}  ${v}`);
}
