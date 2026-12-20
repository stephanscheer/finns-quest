import type { Seite, Story } from "../types";
import { intro } from "./intro";
import { kapitel1 } from "./kapitel1";
import { kapitel2 } from "./kapitel2";
import { kapitel3 } from "./kapitel3";
import { kapitel4 } from "./kapitel4";
import { kapitel5 } from "./kapitel5";

const alleSeiten: Seite[] = [...kapitel1, ...kapitel2, ...kapitel3, ...kapitel4, ...kapitel5];

export const teil1: Story = {
  id: "teil1",
  teil: 1,
  titel: "Das Land der verlorenen Buchstaben",
  titelbild: "k1-karte",
  speicher: "finns-quest.save.v1",
  urkunde: {
    text: "hat das Land Lesanien gerettet und dem Kobold Krakel das Lesen gezeigt.",
    orden: "★ Meister-Leser: alle 7 goldenen Buchstaben selbst gefunden ★",
    unterschrift: "Rufus, Rabe und Reisebegleiter",
  },
  sammlung: "Goldene Buchstaben",
  fund: (z) => `Du hast ein ${z} gefunden!`,
  start: "k1-start",
  intro,
  kapitel: [
    { nr: 1, titel: "Die Karte", start: "k1-start" },
    { nr: 2, titel: "Der Wörterwald", start: "k2-start" },
    { nr: 3, titel: "Der Brückentroll", start: "k3-start" },
    { nr: 4, titel: "Die Nebelburg", start: "k4-start" },
    { nr: 5, titel: "Krakel", start: "k5-start" },
  ],
  zauberwort: [
    { id: "F", zeichen: "F" },
    { id: "R", zeichen: "R" },
    { id: "E1", zeichen: "E" },
    { id: "U", zeichen: "U" },
    { id: "N", zeichen: "N" },
    { id: "D", zeichen: "D" },
    { id: "E2", zeichen: "E" },
  ],
  gegenstaende: [
    { id: "laterne", name: "Laterne" },
    { id: "seil", name: "Seil" },
    { id: "truhenschluessel", name: "Kleiner Schlüssel" },
    { id: "karte", name: "Karte" },
    { id: "brot", name: "Brot" },
    { id: "schluessel", name: "Eiserner Schlüssel" },
  ],
  seiten: Object.fromEntries(alleSeiten.map((s) => [s.id, s])),
};
