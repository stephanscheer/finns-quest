import { weiter } from "../helfer";
import type { Bedingung, Seite } from "../types";

const alleZahlen: Bedingung = {
  alle: ["Z2", "Z4", "Z6", "Z8", "Z10", "Z12"].map((id) => ({ buchstabe: id })),
};

export const kapitel5: Seite[] = [
  {
    id: "z5-start",
    kapitel: 5,
    bild: "t2-elster",
    bildAlt: "Eine große Elster sitzt stolz auf einem Nest voller glitzernder Schätze.",
    text: [
      "„Ich bin Glitzer“, sagt die Elster stolz. „Und das hier ist mein Schatz.“",
      "Im Nest liegen Löffel, Knöpfe und Schlüssel. Und ganz oben liegt die goldene 12 von der Turmuhr.",
    ],
    wahl: [
      weiter("Du bist eine Diebin! Gib sie sofort her!", "z5-boese"),
      weiter("Warum sammelst du so viele Sachen?", "z5-warum"),
    ],
  },
  {
    id: "z5-boese",
    kapitel: 5,
    text: [
      "Glitzer plustert sich auf. „Pah! Ich gebe gar nichts her!“",
      "Sie dreht dir den Rücken zu. Rufus flüstert: „Mit Schimpfen kommst du hier nicht weiter.“",
    ],
    wahl: [weiter("Warum sammelst du so viele Sachen?", "z5-warum")],
  },
  {
    id: "z5-warum",
    kapitel: 5,
    text: [
      "Glitzer wird still. „Im Winter fliegen alle anderen Vögel weg“, sagt sie leise.",
      "„Dann bin ich ganz allein. Aber wenn es glitzert, bin ich nicht so traurig.“",
    ],
    wahl: [weiter("Zeig mir doch mal deinen Schatz.", "z5-schatz")],
  },
  {
    id: "z5-schatz",
    kapitel: 5,
    text: [
      "Glitzer zeigt stolz auf ihre Knöpfe. Sie liegen ordentlich in Reihen.",
      "„Ich kann aber nicht zählen“, sagt sie. „Wie viele Knöpfe habe ich?“",
      "Es sind 3 Reihen. In jeder Reihe liegen 4 Knöpfe.",
    ],
    wahl: [],
    eingabe: {
      loesung: 12,
      einheit: "Knöpfe",
      ziel: "z5-zwoelf",
      hilfen: [
        "In jeder Reihe liegen 4 Knöpfe. Und es gibt 3 Reihen.",
        "Rechne: 4 plus 4 plus 4.",
        "4 plus 4 plus 4 ist 12. Glitzer hat 12 Knöpfe.",
      ],
    },
  },
  {
    id: "z5-zwoelf",
    kapitel: 5,
    text: [
      "„12 Knöpfe!“, ruft Glitzer. „So viele! Das ist ja toll!“",
      "Da fällt dir die kleine Glocke von Frau Zeiger ein. Sie glänzt silbern in deiner Tasche.",
    ],
    wahl: [weiter("Ich zeige dir etwas, das noch schöner ist.", "z5-glocke", { effekte: [{ gib: "glocke" }] })],
  },
  {
    id: "z5-glocke",
    kapitel: 5,
    bild: "t2-glocke",
    bildAlt: "Finn hält der Elster auf einem verschneiten Ast eine kleine silberne Glocke hin.",
    text: [
      "Du hältst Glitzer die kleine silberne Glocke hin. Sie läutet hell: Kling, kling!",
      "Glitzer legt den Kopf schief. „Die glitzert UND sie singt!“",
      "„Die Glocke gehört zur Turmuhr“, sagst du. „Komm mit! Dann darfst du sie jeden Tag läuten.“",
    ],
    wahl: [weiter("Bringst du die goldene 12 mit?", "z5-tausch")],
  },
  {
    id: "z5-tausch",
    kapitel: 5,
    beimBetreten: [{ buchstabe: "Z12" }],
    text: [
      "Glitzer überlegt lange. „Dann bin ich nicht mehr allein, oder?“, fragt sie.",
      "„Nie mehr“, sagt Krakel. „In Zahlhausen gibt es ganz viele Freunde.“",
      "Glitzer nimmt die goldene 12 in den Schnabel und legt sie in deine Hand.",
    ],
    wahl: [weiter("Wir gehen zurück nach Zahlhausen!", "z5-turm")],
  },
  {
    id: "z5-turm",
    kapitel: 5,
    bild: "t2-zahlhausen",
    bildAlt: "Finn und Krakel stehen wieder auf dem verschneiten Marktplatz vor dem Uhrturm.",
    text: [
      "Ihr lauft zurück über die Brücke. Glitzer fliegt voraus und läutet die Glocke.",
      "Am Turm wartet Frau Zeiger schon. Du holst deine goldenen Zahlen aus der Tasche.",
    ],
    wahl: [
      weiter("Ich gebe ihr alle sechs goldenen Zahlen.", "z5-alle", { wenn: alleZahlen, effekte: [{ setze: "alle-gefunden" }] }),
      weiter("Ich gebe ihr meine goldenen Zahlen.", "z5-luecken", { wenn: { nicht: alleZahlen } }),
    ],
  },
  {
    id: "z5-alle",
    kapitel: 5,
    text: [
      "Frau Zeiger strahlt. „Alle sechs! Die 2, die 4, die 6, die 8, die 10 und die 12!“",
      "Sie klettert auf den Turm und setzt die Zahlen ein. Sie leuchten golden.",
    ],
    wahl: [weiter("Jetzt muss die Uhr nur noch laufen.", "z5-stellen")],
  },
  {
    id: "z5-luecken",
    kapitel: 5,
    text: [
      "Frau Zeiger zählt nach. „Ein paar fehlen noch“, sagt sie. „Aber das macht nichts.“",
      "„Die fehlenden male ich mit Goldfarbe an.“ Dann setzt sie alle Zahlen ein.",
    ],
    wahl: [weiter("Jetzt muss die Uhr nur noch laufen.", "z5-stellen")],
  },
  {
    id: "z5-stellen",
    kapitel: 5,
    uhr: { stunde: 11, minute: 0 },
    text: [
      "Frau Zeiger stellt die Uhr. Der große Zeiger steht auf der 12. Der kleine steht auf der 11.",
      "„In einer Stunde läutet die Glocke zum Winterfest“, sagt sie.",
      "Wie viel Uhr ist es dann?",
    ],
    wahl: [],
    eingabe: {
      loesung: 12,
      einheit: "Uhr",
      ziel: "z5-fest",
      hilfen: [
        "Jetzt ist es 11 Uhr. Eine Stunde später ist es eine Stunde mehr.",
        "Rechne: 11 plus 1.",
        "11 plus 1 ist 12. Um 12 Uhr läutet die Glocke.",
      ],
    },
  },
  {
    id: "z5-fest",
    kapitel: 5,
    bild: "t2-uhrturm",
    bildAlt: "Der Uhrturm leuchtet in der Nacht. Oben sitzt die Elster neben einer Glocke. Unten feiern die Leute im Schnee.",
    text: [
      "Die Uhr tickt wieder! Um 12 Uhr läutet Glitzer die Glocke: Kling, kling, kling!",
      "Ganz Zahlhausen feiert das Winterfest. Bäcker Brezel verteilt Brezeln. Zipp und Zapp tanzen mit Paul.",
      "Glitzer sitzt stolz oben auf dem Turm. Jetzt ist sie der Uhrvogel von Zahlhausen.",
    ],
    wahl: [weiter("Ich verabschiede mich von allen.", "z5-abschied")],
  },
  {
    id: "z5-abschied",
    kapitel: 5,
    text: [
      "„Danke, Finn“, sagt Krakel. „Lesen kann ich schon. Rechnen lerne ich jetzt auch.“",
      "Rufus krächzt fröhlich. Da wird die Karte in deiner Tasche warm.",
    ],
    wahl: [
      weiter("Ich halte die Karte ganz fest.", "z5-heim-super", { wenn: { flag: "alle-gefunden" } }),
      weiter("Ich halte die Karte ganz fest.", "z5-heim-gut", { wenn: { nicht: { flag: "alle-gefunden" } } }),
    ],
  },
  {
    id: "z5-heim-super",
    kapitel: 5,
    bild: "t2-heimkehr",
    bildAlt: "Finn und Oma sitzen mit Kakao auf dem alten Sofa. Draußen schneit es.",
    ende: "super",
    text: [
      "Du sitzt wieder auf Omas Dachboden. Draußen schneit es leise.",
      "Oma bringt dir einen Kakao. „Wo warst du denn so lange?“, fragt sie.",
      "Du lächelst. Auf der Karte leuchten sechs goldene Zahlen. Du hast sie alle selbst gefunden!",
    ],
    wahl: [],
  },
  {
    id: "z5-heim-gut",
    kapitel: 5,
    bild: "t2-heimkehr",
    bildAlt: "Finn und Oma sitzen mit Kakao auf dem alten Sofa. Draußen schneit es.",
    ende: "gut",
    text: [
      "Du sitzt wieder auf Omas Dachboden. Draußen schneit es leise.",
      "Oma bringt dir einen Kakao. „Wo warst du denn so lange?“, fragt sie.",
      "Du lächelst. Auf der Karte ist jetzt eine kleine goldene Uhr.",
    ],
    wahl: [],
  },
];
