import type { Story } from "../story/types";
import { saetze, woerter } from "./text";

export const GRENZEN = {
  satzWoerter: 14,
  absatzSaetze: 3,
  seitenWoerter: 70,
  wahlWoerter: 10,
  wortBuchstaben: 14,
} as const;

/** Lesbarkeits-Regeln V8 & V9 für alle Texte der Story. Leere Liste = alles gut. */
export function lintStory(story: Story, langeWoerter: ReadonlySet<string>): string[] {
  const fehler: string[] = [];

  const pruefeWoerter = (wo: string, text: string) => {
    for (const w of woerter(text)) {
      if (w.length > GRENZEN.wortBuchstaben && !langeWoerter.has(w.toLowerCase())) {
        fehler.push(`V9: ${wo}: Wort "${w}" hat ${w.length} Buchstaben`);
      }
    }
  };
  const pruefeAbsaetze = (wo: string, absaetze: string[]) => {
    let summe = 0;
    absaetze.forEach((a, i) => {
      const s = saetze(a);
      if (s.length > GRENZEN.absatzSaetze) fehler.push(`V8: ${wo} Absatz ${i + 1}: ${s.length} Sätze`);
      for (const satz of s) {
        const n = woerter(satz).length;
        if (n > GRENZEN.satzWoerter) fehler.push(`V8: ${wo}: Satz mit ${n} Wörtern: "${satz}"`);
      }
      summe += woerter(a).length;
      pruefeWoerter(wo, a);
    });
    if (summe > GRENZEN.seitenWoerter) fehler.push(`V8: ${wo}: ${summe} Wörter auf der Seite`);
  };

  story.intro.forEach((f, i) => pruefeAbsaetze(`Intro ${i + 1}`, f.text));
  for (const s of Object.values(story.seiten)) {
    pruefeAbsaetze(s.id, s.text);
    for (const w of s.wahl) {
      const n = woerter(w.text).length;
      if (n > GRENZEN.wahlWoerter) fehler.push(`V8: ${s.id}: Wahl mit ${n} Wörtern: "${w.text}"`);
      pruefeWoerter(s.id, w.text);
      if (w.hinweis) pruefeAbsaetze(`${s.id} Hinweis`, [w.hinweis]);
    }
    s.eingabe?.hilfen.forEach((h, i) => pruefeAbsaetze(`${s.id} Hilfe ${i + 1}`, [h]));
  }
  return fehler;
}
