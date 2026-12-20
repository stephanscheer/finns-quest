import { weiter } from "../helfer";
import type { Seite } from "../types";

export const kapitel1: Seite[] = [
  {
    id: "z1-start",
    kapitel: 1,
    bild: "t2-zahlhausen",
    bildAlt: "Finn und Krakel stehen auf einem verschneiten Marktplatz. Hinter ihnen steht ein Uhrturm mit einer großen, fast leeren Uhr.",
    text: [
      "Dann stehst du auf einem verschneiten Marktplatz.",
      "Krakel rennt auf dich zu und umarmt dich. „Finn! Du bist wirklich da!“",
      "Hinter ihm steht ein hoher Turm mit einer großen Uhr. Aber auf der Uhr fehlen die Zahlen.",
    ],
    wahl: [weiter("Krakel, was ist hier passiert?", "z1-krakel")],
  },
  {
    id: "z1-krakel",
    kapitel: 1,
    text: [
      "„Das ist Zahlhausen“, sagt Krakel. „Heute Nacht sind alle Zahlen verschwunden.“",
      "„Die Turmuhr steht still. Auf dem Markt weiß keiner mehr die Preise.“",
      "Rufus landet auf deiner Schulter. „Frag die Uhrmacherin“, krächzt er. „Sie weiß bestimmt mehr.“",
    ],
    wahl: [
      weiter("Ich schaue mir erst die Turmuhr an.", "z1-turm", { wenn: { nicht: { flag: "turm" } } }),
      weiter("Wir gehen zur Uhrmacherin.", "z1-werkstatt"),
    ],
  },
  {
    id: "z1-turm",
    kapitel: 1,
    beimBetreten: [{ setze: "turm" }],
    text: [
      "Die Uhr ist riesig. Die Zeiger stehen still.",
      "Wo sonst die Zahlen sind, ist alles leer. An sechs Stellen schimmert es noch ein bisschen golden.",
      "„Da waren die goldenen Zahlen“, sagt Krakel. „Die 2, die 4, die 6, die 8, die 10 und die 12.“",
    ],
    wahl: [weiter("Wir gehen zur Uhrmacherin.", "z1-werkstatt")],
  },
  {
    id: "z1-werkstatt",
    kapitel: 1,
    bild: "t2-uhrmacherin",
    bildAlt: "Eine alte Uhrmacherin mit Brille sitzt in ihrer Werkstatt voller alter Uhren.",
    text: [
      "Die Werkstatt ist voller Uhren. Aber keine tickt mehr. Alle sind stehen geblieben.",
      "Eine alte Frau mit Lupenbrille schaut auf. „Ich bin Frau Zeiger, die Uhrmacherin.“",
      "„Nur meine Taschenuhr geht noch. Kannst du sie lesen?“",
    ],
    wahl: [weiter("Zeig mal her!", "z1-taschenuhr")],
  },
  {
    id: "z1-taschenuhr",
    kapitel: 1,
    uhr: { stunde: 3, minute: 0 },
    text: [
      "Frau Zeiger legt dir die Taschenuhr in die Hand.",
      "Der große Zeiger zeigt die Minuten. Der kleine Zeiger zeigt die Stunde.",
      "Wie viel Uhr ist es?",
    ],
    wahl: [],
    eingabe: {
      loesung: 3,
      einheit: "Uhr",
      ziel: "z1-zeiger",
      hilfen: [
        "Schau auf den kleinen Zeiger. Auf welche Zahl zeigt er?",
        "Der große Zeiger steht oben auf der 12. Dann ist es eine volle Stunde.",
        "Der kleine Zeiger zeigt auf die 3. Es ist 3 Uhr.",
      ],
    },
  },
  {
    id: "z1-zeiger",
    kapitel: 1,
    text: [
      "„Drei Uhr! Richtig!“, ruft Frau Zeiger.",
      "„Heute Nacht war ein Dieb am Turm. Ich habe nur Flügel gesehen. Schwarz und weiß.“",
      "„Ohne die goldenen Zahlen bleibt die Turmuhr stehen. Und ohne Uhr gibt es kein Winterfest.“",
    ],
    wahl: [weiter("Ich finde die Zahlen wieder!", "z1-glocke")],
  },
  {
    id: "z1-glocke",
    kapitel: 1,
    beimBetreten: [{ nimm: "glocke" }],
    text: [
      "Frau Zeiger gibt dir eine kleine silberne Glocke.",
      "„Die ist heute Nacht vom Turm gefallen. Pass gut auf sie auf.“",
      "„Und hilf den Leuten auf dem Markt. Die sind ganz durcheinander.“",
    ],
    wahl: [weiter("Wir gehen zum Markt.", "z1-markt")],
  },
  {
    id: "z1-markt",
    kapitel: 1,
    bild: "t2-markt",
    bildAlt: "Ein verschneiter Markt mit Ständen voller Äpfel, Birnen und Brot. Die Händler kratzen sich am Kopf.",
    text: [
      "Auf dem Markt ist ein großes Durcheinander. Keiner weiß mehr, was etwas kostet.",
      "Am Obststand schimpft eine Frau. Am Brotstand sitzt ein Junge und weint.",
    ],
    wahl: [
      weiter("Ich gehe zum Obststand.", "z1-obst", { wenn: { nicht: { flag: "obst" } } }),
      weiter("Ich gehe zum Brotstand.", "z1-brot", { wenn: { nicht: { flag: "brot" } } }),
      weiter("Wir gehen zur Bäckerei.", "z2-start", { wenn: { alle: [{ flag: "obst" }, { flag: "brot" }] } }),
    ],
  },
  {
    id: "z1-obst",
    kapitel: 1,
    text: [
      "Die Obstfrau hält einen Zettel hoch. „Ein Kunde hat 3 Äpfel und 1 Birne gekauft.“",
      "„Zusammen kostet das 5 Euro. Ein Apfel kostet 1 Euro. Das weiß ich noch.“",
      "„Aber was kostet eine Birne?“",
    ],
    wahl: [],
    eingabe: {
      loesung: 2,
      einheit: "Euro",
      ziel: "z1-obst-danke",
      effekte: [{ setze: "obst" }, { buchstabe: "Z2" }],
      hilfen: [
        "3 Äpfel kosten 3 Euro. Wie viel fehlt noch bis 5 Euro?",
        "Rechne: 5 minus 3. Das ist der Preis für die Birne.",
        "5 minus 3 ist 2. Die Birne kostet 2 Euro.",
      ],
    },
  },
  {
    id: "z1-obst-danke",
    kapitel: 1,
    text: [
      "„2 Euro! Na klar!“, ruft die Obstfrau.",
      "In ihrer Kasse glitzert etwas. Es ist eine goldene Zahl: die 2!",
      "„Die lag heute Morgen zwischen den Äpfeln. Nimm sie mit!“",
    ],
    wahl: [weiter("Danke! Ich schaue mich weiter um.", "z1-markt")],
  },
  {
    id: "z1-brot",
    kapitel: 1,
    text: [
      "„Ich soll Brot kaufen“, schluchzt der Junge. „Aber ich weiß nicht, wie viel Geld ich zurückbekomme.“",
      "„Ich habe 10 Euro. Das Brot kostet 4 Euro.“",
      "Wie viel Geld bekommt er zurück?",
    ],
    wahl: [],
    eingabe: {
      loesung: 6,
      einheit: "Euro",
      ziel: "z1-paul",
      effekte: [{ setze: "brot" }],
      hilfen: [
        "Er hat 10 Euro. 4 Euro gibt er für das Brot aus.",
        "Rechne: 10 minus 4. Du kannst auch von 4 bis 10 hochzählen.",
        "10 minus 4 ist 6. Er bekommt 6 Euro zurück.",
      ],
    },
  },
  {
    id: "z1-paul",
    kapitel: 1,
    text: [
      "„6 Euro! Danke!“, sagt der Junge und strahlt. „Ich heiße Paul.“",
      "„Mein Opa ist Bäcker Brezel. Er braucht auch Hilfe. Ohne Zahlen kann er nicht backen!“",
    ],
    wahl: [weiter("Wir kommen gleich vorbei.", "z1-markt")],
  },
];
