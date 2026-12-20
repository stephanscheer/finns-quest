import type { Seite, Story } from "../types";
import { intro } from "./intro";
import { kapitel1 } from "./kapitel1";
import { kapitel2 } from "./kapitel2";
import { kapitel3 } from "./kapitel3";
import { kapitel4 } from "./kapitel4";
import { kapitel5 } from "./kapitel5";

const alleSeiten: Seite[] = [...kapitel1, ...kapitel2, ...kapitel3, ...kapitel4, ...kapitel5];

export const teil2: Story = {
  id: "teil2",
  teil: 2,
  titel: "Die verlorenen Zahlen",
  titelbild: "t2-zahlhausen",
  speicher: "finns-quest.save.teil2.v1",
  urkunde: {
    text: "hat die goldenen Zahlen nach Zahlhausen zurückgebracht und die Turmuhr wieder zum Laufen gebracht.",
    orden: "★ Meister-Rechner: alle 6 goldenen Zahlen selbst gefunden ★",
    unterschrift: "Glitzer, Uhrvogel von Zahlhausen",
  },
  sammlung: "Goldene Zahlen",
  fund: (z) => `Du hast die goldene ${z} gefunden!`,
  start: "z1-start",
  intro,
  kapitel: [
    { nr: 1, titel: "Die stille Uhr", start: "z1-start" },
    { nr: 2, titel: "Die Backstube", start: "z2-start" },
    { nr: 3, titel: "Die Zahlenbrücke", start: "z3-start" },
    { nr: 4, titel: "Der Glitzerwald", start: "z4-start" },
    { nr: 5, titel: "Glitzer", start: "z5-start" },
  ],
  zauberwort: [
    { id: "Z2", zeichen: "2" },
    { id: "Z4", zeichen: "4" },
    { id: "Z6", zeichen: "6" },
    { id: "Z8", zeichen: "8" },
    { id: "Z10", zeichen: "10" },
    { id: "Z12", zeichen: "12" },
  ],
  gegenstaende: [
    { id: "glocke", name: "Silberne Glocke" },
    { id: "brezeln", name: "Tüte mit Brezeln" },
  ],
  seiten: Object.fromEntries(alleSeiten.map((s) => [s.id, s])),
};
