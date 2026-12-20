import { weiter } from "../helfer";
import type { Seite } from "../types";

export const kapitel3: Seite[] = [
  {
    id: "z3-start",
    kapitel: 3,
    bild: "t2-bruecke",
    bildAlt: "Zwei kleine Zwerge mit roten Mützen stehen vor einer alten Steinbrücke über einem eisigen Fluss.",
    text: [
      "Über einen eisigen Fluss führt eine alte Steinbrücke. Davor stehen zwei Zwerge mit roten Mützen.",
      "„Ich bin Zipp“, sagt der eine. „Und ich bin Zapp“, sagt der andere.",
      "„Über unsere Brücke kommt nur, wer unsere Rätsel löst!“",
    ],
    wahl: [
      weiter("Ich habe Brezeln für euch.", "z3-brezeln", { wenn: { hat: "brezeln" }, effekte: [{ gib: "brezeln" }, { setze: "satt" }] }),
      weiter("Wie heißt euer erstes Rätsel?", "z3-raetsel1"),
    ],
  },
  {
    id: "z3-brezeln",
    kapitel: 3,
    text: [
      "Die Zwerge machen große Augen. „Brezeln von Bäcker Brezel!“, ruft Zipp.",
      "Sie essen alle Brezeln auf. Dann wischen sie sich die Krümel aus den Bärten.",
      "„Lecker! Aber die Rätsel musst du trotzdem lösen“, sagt Zapp und grinst.",
    ],
    wahl: [weiter("Na gut. Wie heißt euer erstes Rätsel?", "z3-raetsel1")],
  },
  {
    id: "z3-raetsel1",
    kapitel: 3,
    bild: "t2-steine",
    bildAlt: "Ein Weg aus runden, flachen Steinen führt über den halb gefrorenen Fluss. Einige Steine leuchten golden.",
    text: [
      "Vor der Brücke liegen runde Steine im Schnee. Zipp zeigt auf die Zahlen darauf.",
      "5, 10, 15, 20 … Auf dem nächsten Stein fehlt die Zahl.",
      "Welche Zahl gehört auf den nächsten Stein?",
    ],
    wahl: [],
    eingabe: {
      loesung: 25,
      ziel: "z3-raetsel2",
      hilfen: [
        "Schau genau hin: Wie viel kommt von Stein zu Stein dazu?",
        "Es kommt immer 5 dazu. Rechne 20 plus 5.",
        "20 plus 5 ist 25. Auf den nächsten Stein gehört die 25.",
      ],
    },
  },
  {
    id: "z3-raetsel2",
    kapitel: 3,
    text: [
      "„Richtig!“, ruft Zipp. „Jetzt bin ich dran“, sagt Zapp.",
      "Auf seinen Steinen steht: 20, 18, 16, 14 …",
      "Welche Zahl kommt jetzt?",
    ],
    wahl: [],
    eingabe: {
      loesung: 12,
      ziel: "z3-uhr",
      hilfen: [
        "Die Zahlen werden kleiner. Wie viel fällt jedes Mal weg?",
        "Es sind immer 2 weniger. Rechne 14 minus 2.",
        "14 minus 2 ist 12. Die nächste Zahl ist 12.",
      ],
    },
  },
  {
    id: "z3-uhr",
    kapitel: 3,
    uhr: { stunde: 4, minute: 30 },
    text: [
      "„Letztes Rätsel!“, rufen die Zwerge. Zipp hält eine alte Uhr hoch.",
      "Der große Zeiger steht auf der 6. Der kleine Zeiger steht zwischen der 4 und der 5.",
      "„Es ist halb … was? Sag uns die Zahl!“",
    ],
    wahl: [],
    eingabe: {
      loesung: 5,
      ziel: "z3-acht",
      hilfen: [
        "Steht der große Zeiger auf der 6, ist es halb. Bei halb nennt man immer die nächste Stunde.",
        "Es ist 30 Minuten nach 4 Uhr. Bis zur nächsten vollen Stunde ist es noch eine halbe Stunde.",
        "Es ist halb 5. Die Zahl ist 5.",
      ],
    },
  },
  {
    id: "z3-acht",
    kapitel: 3,
    beimBetreten: [{ buchstabe: "Z8" }],
    text: [
      "„Halb fünf! Richtig!“, rufen die Zwerge und tanzen im Kreis.",
      "Zapp holt etwas aus der Tasche. „Das ist heute Nacht vom Himmel gefallen.“ Es ist die goldene 8!",
      "„Ein schwarz-weißer Vogel hat sie verloren. Er flog in den Glitzerwald.“",
    ],
    wahl: [
      weiter("Gibt es hier noch mehr Gold?", "z3-tipp", { wenn: { flag: "satt" } }),
      weiter("Danke! Wir gehen über die Brücke.", "z4-start"),
    ],
  },
  {
    id: "z3-tipp",
    kapitel: 3,
    text: [
      "Zipp kratzt sich am Bart. „Weil du uns Brezeln gebracht hast, verraten wir dir was.“",
      "„Unten am Fluss ist eine Eishöhle. Da drin glitzert es seit gestern.“",
    ],
    wahl: [
      weiter("Ich schaue in die Eishöhle.", "z3-hoehle"),
      weiter("Nein, wir gehen gleich über die Brücke.", "z4-start"),
    ],
  },
  {
    id: "z3-hoehle",
    kapitel: 3,
    bild: "t2-eishoehle",
    bildAlt: "Finn betritt eine kleine Eishöhle mit glitzernden Eiszapfen. Im Eis leuchtet etwas golden.",
    text: [
      "In der Eishöhle ist es kalt und blau. Im Eis steckt etwas Goldenes.",
      "In die Wand sind Zahlen geritzt: 3, 6, 9, 12 …",
      "Krakel liest vor, was darunter steht: „Sag die nächste Zahl, dann schmilzt das Eis.“",
    ],
    wahl: [],
    eingabe: {
      loesung: 15,
      ziel: "z3-zehn",
      effekte: [{ buchstabe: "Z10" }],
      hilfen: [
        "Wie viel kommt jedes Mal dazu? Von 3 zu 6, von 6 zu 9 …",
        "Es kommt immer 3 dazu. Rechne 12 plus 3.",
        "12 plus 3 ist 15. Die nächste Zahl ist 15.",
      ],
    },
  },
  {
    id: "z3-zehn",
    kapitel: 3,
    text: [
      "Das Eis knackt und schmilzt. Heraus fällt die goldene 10!",
      "„Du bist ein echter Rechenmeister“, sagt Krakel. „Rechnen ist fast so toll wie Lesen.“",
    ],
    wahl: [weiter("Jetzt aber über die Brücke!", "z4-start")],
  },
];
