import { weiter } from "../helfer";
import type { Seite } from "../types";

export const kapitel2: Seite[] = [
  {
    id: "z2-start",
    kapitel: 2,
    bild: "t2-baecker",
    bildAlt: "Ein runder Bäcker mit Schnurrbart hält Finn in der warmen Backstube ein Blech mit Brezeln hin.",
    text: [
      "Die Bäckerei riecht nach frischem Brot. Bäcker Brezel hat Mehl im Gesicht und einen dicken Schnurrbart.",
      "„Paul hat von dir erzählt!“, ruft er. „Morgen ist Winterfest. Ich muss Brezeln backen.“",
      "„Aber in meinem Rezept stehen keine Zahlen mehr!“",
    ],
    wahl: [weiter("Wir helfen dir!", "z2-bleche")],
  },
  {
    id: "z2-bleche",
    kapitel: 2,
    text: [
      "„Für das Fest brauche ich viele Brezeln“, sagt Bäcker Brezel.",
      "„Auf jedes Blech passen 5 Brezeln. Ich habe 3 Bleche.“",
      "Wie viele Brezeln sind das zusammen?",
    ],
    wahl: [],
    eingabe: {
      loesung: 15,
      einheit: "Brezeln",
      ziel: "z2-ofen",
      hilfen: [
        "Auf jedem Blech liegen 5 Brezeln. Und es gibt 3 Bleche.",
        "Rechne: 5 plus 5 plus 5.",
        "5 plus 5 plus 5 ist 15. Das sind 15 Brezeln.",
      ],
    },
  },
  {
    id: "z2-ofen",
    kapitel: 2,
    text: [
      "„15 Brezeln! Ab in den Ofen!“, ruft Bäcker Brezel.",
      "Krakel schnuppert am Ofen. „Mmh. Darf ich eine probieren?“",
      "Bäcker Brezel lacht. „Erst wenn alle fertig sind!“",
    ],
    wahl: [weiter("Was können wir noch tun?", "z2-kinder")],
  },
  {
    id: "z2-kinder",
    kapitel: 2,
    text: [
      "Vier Kinder kommen in die Backstube. Sie wollen Brötchen für die Pause.",
      "Bäcker Brezel hat 12 Brötchen. „Jedes Kind soll gleich viele bekommen“, sagt er.",
      "Wie viele Brötchen bekommt jedes Kind?",
    ],
    wahl: [],
    eingabe: {
      loesung: 3,
      einheit: "Brötchen",
      ziel: "z2-vier",
      hilfen: [
        "Verteile 12 Brötchen auf 4 Kinder. Jedes Kind bekommt gleich viele.",
        "Gib jedem Kind ein Brötchen. Dann noch eins. Wie oft geht das, bis alle weg sind?",
        "12 geteilt durch 4 ist 3. Jedes Kind bekommt 3 Brötchen.",
      ],
    },
  },
  {
    id: "z2-vier",
    kapitel: 2,
    beimBetreten: [{ buchstabe: "Z4" }],
    text: [
      "Die Kinder bedanken sich und laufen los.",
      "Bäcker Brezel holt die Brezeln aus dem Ofen. Ganz unten auf dem Blech glänzt etwas. Es ist die goldene 4!",
      "„Die war in meinem Mehl!“, staunt er. „Der Dieb war also auch hier.“",
    ],
    wahl: [weiter("Hat jemand den Dieb gesehen?", "z2-paul")],
  },
  {
    id: "z2-paul",
    kapitel: 2,
    text: [
      "Paul zeigt auf die Mehlkammer. „Da hat es heute Nacht geraschelt.“",
      "„Und ich habe diese Feder gefunden. Sie ist schwarz und weiß.“",
      "Rufus schaut sich die Feder an. „Eine Elster!“, krächzt er. „Elstern lieben alles, was glitzert.“",
    ],
    wahl: [
      weiter("Ich schaue in die Mehlkammer.", "z2-kammer"),
      weiter("Wohin ist die Elster geflogen?", "z2-abschied"),
    ],
  },
  {
    id: "z2-kammer",
    kapitel: 2,
    bild: "t2-mehlkammer",
    bildAlt: "Finn steht mit einer Laterne zwischen vielen Mehlsäcken. Zwischen zwei Säcken glitzert es golden.",
    text: [
      "In der Mehlkammer stehen viele Säcke. Zwischen zwei Säcken glitzert es.",
      "„Zähl erst meine Säcke“, ruft Bäcker Brezel. „Dann darfst du sie verschieben.“",
      "Es sind 4 Reihen. In jeder Reihe stehen 10 Säcke. Wie viele Säcke sind das?",
    ],
    wahl: [],
    eingabe: {
      loesung: 40,
      einheit: "Säcke",
      ziel: "z2-sechs",
      effekte: [{ buchstabe: "Z6" }],
      hilfen: [
        "Jede Reihe hat 10 Säcke. Zähle in Zehnern: 10, 20 und so weiter.",
        "Rechne: 4-mal 10. Das ist 10 plus 10 plus 10 plus 10.",
        "4-mal 10 ist 40. Es sind 40 Säcke.",
      ],
    },
  },
  {
    id: "z2-sechs",
    kapitel: 2,
    text: [
      "„40 Säcke! Stimmt genau!“, ruft Bäcker Brezel.",
      "Du schiebst zwei Säcke zur Seite. Dahinter liegt die goldene 6!",
    ],
    wahl: [weiter("Wohin ist die Elster geflogen?", "z2-abschied")],
  },
  {
    id: "z2-abschied",
    kapitel: 2,
    beimBetreten: [{ nimm: "brezeln" }],
    text: [
      "„Elstern wohnen im Glitzerwald“, sagt Bäcker Brezel. „Der liegt hinter der Zahlenbrücke.“",
      "Er packt dir eine Tüte mit Brezeln ein. „Die Zwerge an der Brücke lieben Brezeln!“",
    ],
    wahl: [weiter("Auf zur Zahlenbrücke!", "z3-start")],
  },
];
