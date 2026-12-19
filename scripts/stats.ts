import { minuten, kuerzesterWeg, simuliere, zufall } from "../src/engine/statistik";
import { seitenWoerter, woerter } from "../src/engine/text";
import { story } from "../src/story";

const seiten = Object.values(story.seiten);
const introWoerter = story.intro.reduce((n, f) => n + f.text.reduce((m, a) => m + woerter(a).length, 0), 0);
const alleWoerter = introWoerter + seiten.reduce((n, s) => n + seitenWoerter(s), 0);

const rnd = zufall(1);
const laeufe = Array.from({ length: 2000 }, () => simuliere(story, rnd));
const sortiert = laeufe.map((l) => l.woerter).sort((a, b) => a - b);
const median = sortiert[Math.floor(sortiert.length / 2)]!;
const mittelSeiten = laeufe.reduce((n, l) => n + l.seiten, 0) / laeufe.length;
const superAnteil = laeufe.filter((l) => l.ende === "super").length / laeufe.length;
const kurz = kuerzesterWeg(story);
const kurzWoerter = kurz.woerter + introWoerter;

const fmt = (m: number) => `${Math.round(m)} min`;
const zeilen: [string, string][] = [
  ["Seiten", String(seiten.length)],
  ["Bilder", String(new Set([...story.intro.map((f) => f.bild), ...seiten.flatMap((s) => (s.bild ? [s.bild] : []))]).size)],
  ["Wörter gesamt (alle Zweige)", `${alleWoerter} ≈ ${fmt(minuten(alleWoerter, seiten.length))}`],
  ["Wörter kürzester Weg", `${kurzWoerter} ≈ ${fmt(minuten(kurzWoerter, kurz.seiten))}`],
  ["Wörter typischer Durchlauf (Median)", `${median} ≈ ${fmt(minuten(median, mittelSeiten))}`],
  ["Wörter längster Durchlauf (Simulation)", String(sortiert.at(-1))],
  ["Seiten pro Durchlauf (Mittel)", mittelSeiten.toFixed(1)],
  ["Ende „super“ bei Zufallsspiel", `${Math.round(superAnteil * 100)} %`],
];
const breite = Math.max(...zeilen.map(([k]) => k.length));
console.log(`Finns Quest – @ 40 Wörter/min + 12 s pro Seite\n`);
for (const [k, v] of zeilen) console.log(`${k.padEnd(breite)}  ${v}`);
