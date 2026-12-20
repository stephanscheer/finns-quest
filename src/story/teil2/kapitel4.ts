import { weiter } from "../helfer";
import type { Seite } from "../types";

export const kapitel4: Seite[] = [
  {
    id: "z4-start",
    kapitel: 4,
    bild: "t2-glitzerwald",
    bildAlt: "Finn, Krakel und der Rabe gehen durch einen verschneiten Wald. An den Zweigen hängen glitzernde Löffel und Knöpfe.",
    text: [
      "Hinter der Brücke beginnt ein dunkler Wald. An den Zweigen hängt überall etwas.",
      "Löffel, Knöpfe, Schlüssel und Glasstücke baumeln an Fäden. Alles glitzert.",
      "„Hier wohnt die Elster“, flüstert Rufus. „Ganz sicher.“",
    ],
    wahl: [weiter("Wir folgen dem Glitzern.", "z4-weg")],
  },
  {
    id: "z4-weg",
    kapitel: 4,
    text: [
      "Der Weg teilt sich. Links hängen goldene Löffel in den Bäumen. Rechts hängen silberne Knöpfe.",
      "Auf einem Stein sitzt ein Eichhörnchen und schimpft laut.",
    ],
    wahl: [
      weiter("Ich gehe nach links zu den Löffeln.", "z4-links"),
      weiter("Ich gehe nach rechts zu den Knöpfen.", "z4-rechts"),
      weiter("Ich frage das Eichhörnchen.", "z4-eichhoernchen", { wenn: { nicht: { flag: "nuesse" } } }),
      weiter("Ich gehe dorthin, wo der Schnee glitzert.", "z4-tanne", { wenn: { flag: "nuesse" } }),
    ],
  },
  {
    id: "z4-links",
    kapitel: 4,
    text: [
      "Du folgst den goldenen Löffeln. Aber der Weg endet an einer dichten Hecke.",
      "Hier kommst du nicht weiter.",
    ],
    wahl: [weiter("Ich gehe zurück.", "z4-weg")],
  },
  {
    id: "z4-rechts",
    kapitel: 4,
    text: [
      "Du folgst den silbernen Knöpfen. Aber der Weg führt im Kreis.",
      "Plötzlich stehst du wieder an derselben Stelle.",
    ],
    wahl: [weiter("Ich gehe zurück.", "z4-weg")],
  },
  {
    id: "z4-eichhoernchen",
    kapitel: 4,
    bild: "t2-eichhoernchen",
    bildAlt: "Ein rotes Eichhörnchen sitzt auf einem verschneiten Ast neben einem Haufen Nüsse. Finn kniet im Schnee.",
    text: [
      "„Diese diebische Elster!“, schimpft das Eichhörnchen. „Sie hat meine Nüsse geklaut!“",
      "„Ich hatte 24 Nüsse. Die Elster hat 8 Nüsse genommen.“",
      "Wie viele Nüsse hat das Eichhörnchen noch?",
    ],
    wahl: [],
    eingabe: {
      loesung: 16,
      einheit: "Nüsse",
      ziel: "z4-nuesse",
      effekte: [{ setze: "nuesse" }],
      hilfen: [
        "Das Eichhörnchen hatte 24 Nüsse. Davon sind 8 weg.",
        "Rechne in zwei Schritten: Erst 24 minus 4. Dann noch einmal minus 4.",
        "24 minus 8 ist 16. Es hat noch 16 Nüsse.",
      ],
    },
  },
  {
    id: "z4-nuesse",
    kapitel: 4,
    text: [
      "„16 Nüsse. Das reicht zum Glück für den Winter“, sagt das Eichhörnchen.",
      "„Die Elster heißt Glitzer. Ihr Nest ist ganz oben in der höchsten Tanne.“",
      "„Geh nicht zu den Löffeln und nicht zu den Knöpfen. Geh dorthin, wo der Schnee glitzert.“",
    ],
    wahl: [weiter("Danke! Ich gehe zurück zum Weg.", "z4-weg")],
  },
  {
    id: "z4-tanne",
    kapitel: 4,
    bild: "t2-nest",
    bildAlt: "Eine riesige verschneite Tanne. Ganz oben leuchtet ein großes Nest golden.",
    text: [
      "Der Schnee glitzert wie tausend Sterne. Am Ende des Weges steht eine riesige Tanne.",
      "Ganz oben ist ein großes Nest. Es leuchtet golden.",
      "Die Äste sind wie eine Leiter. Krakel zählt: „Bis zum Nest sind es 50 Äste.“",
    ],
    wahl: [weiter("Ich klettere hoch.", "z4-klettern")],
  },
  {
    id: "z4-klettern",
    kapitel: 4,
    text: [
      "Du kletterst und kletterst. Deine Hände sind ganz kalt.",
      "Krakel ruft von unten: „Du hast schon 30 Äste geschafft!“",
      "Wie viele Äste musst du noch klettern?",
    ],
    wahl: [],
    eingabe: {
      loesung: 20,
      einheit: "Äste",
      ziel: "z4-oben",
      hilfen: [
        "Bis zum Nest sind es 50 Äste. 30 Äste hast du schon geschafft.",
        "Rechne: 50 minus 30. Denk an die Zehner: 5 minus 3.",
        "50 minus 30 ist 20. Du musst noch 20 Äste klettern.",
      ],
    },
  },
  {
    id: "z4-oben",
    kapitel: 4,
    text: [
      "Noch 20 Äste. Du schaffst es! Endlich bist du oben.",
      "Im Nest sitzt eine große Elster. Ihre Federn schimmern blau und grün.",
      "Sie breitet die Flügel aus. „Das ist MEIN Schatz!“, kreischt sie.",
    ],
    wahl: [weiter("Ich rede mit der Elster.", "z5-start")],
  },
];
