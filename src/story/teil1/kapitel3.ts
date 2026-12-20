import { falsch, weiter } from "../helfer";
import type { Seite } from "../types";

export const kapitel3: Seite[] = [
  {
    id: "k3-start",
    kapitel: 3,
    bild: "k3-fluss",
    bildAlt: "Finn steht am Ufer eines breiten Flusses. Eine alte Steinbrücke führt hinüber.",
    text: [
      "Der Fluss ist breit und wild. Über ihn führt eine alte Steinbrücke.",
      "Unter der Brücke steigt Rauch auf. Dort kocht jemand etwas.",
      "Weiter unten am Ufer liegt ein kleines Boot.",
    ],
    wahl: [
      weiter("Ich gehe zur Brücke.", "k3-troll"),
      weiter("Ich gehe zum Boot.", "k3-ufer"),
    ],
  },
  {
    id: "k3-ufer",
    kapitel: 3,
    bild: "k3-faehre",
    bildAlt: "Ein alter Fährmann mit grauem Bart sitzt in einem Boot und hält einen Brief.",
    text: [
      "Im Boot sitzt ein alter Fährmann mit grauem Bart.",
      "Er hält einen Brief in der Hand und seufzt tief.",
    ],
    wahl: [
      weiter("Was ist los? Kann ich helfen?", "k3-faehrmann", { wenn: { nicht: { flag: "brief" } } }),
      weiter("Kannst du mich über den Fluss rudern?", "k3-ruder", { wenn: { flag: "brief" } }),
      weiter("Ich gehe lieber zur Brücke.", "k3-troll"),
    ],
  },
  {
    id: "k3-faehrmann",
    kapitel: 3,
    text: [
      "„Meine Tochter hat mir geschrieben“, sagt er. „Aber meine Augen sind zu schwach.“",
      "„Und Krakel hat auch noch Buchstaben geklaut. Kannst du mir den Brief vorlesen?“",
    ],
    wahl: [
      weiter("Na klar. Gib mal her!", "k3-brief"),
      weiter("Tut mir leid, ich habe keine Zeit.", "k3-troll"),
    ],
  },
  {
    id: "k3-brief",
    kapitel: 3,
    text: [
      "Im Brief steht:",
      "Lieber Papa! Mir geht es gut. Ich bin jetzt Mama.",
      "Das Baby heißt Nele. Komm uns bald besuchen! Deine Marta",
    ],
    wahl: [weiter("Ich gebe ihm den Brief zurück.", "k3-frage")],
  },
  {
    id: "k3-frage",
    kapitel: 3,
    text: ["Der Fährmann wischt sich eine Träne ab. „Ein Baby! Wie heißt das Baby?“, fragt er."],
    wahl: [
      falsch("Marta.", "„Marta ist doch meine Tochter“, sagt der Fährmann. „Schau noch mal in den Brief.“"),
      weiter("Nele.", "k3-opa"),
      falsch("Papa.", "Der Fährmann lacht. „Papa bin ich! Wie heißt das Baby?“"),
    ],
  },
  {
    id: "k3-opa",
    kapitel: 3,
    beimBetreten: [{ setze: "brief" }, { buchstabe: "N" }],
    text: [
      "„Nele!“, ruft der Fährmann. „Ich bin Opa!“ Er lacht und weint zugleich.",
      "„Danke, Kind. Das hier hat Krakel in mein Boot geworfen.“",
      "Er gibt dir einen goldenen Buchstaben. Es ist ein N.",
    ],
    wahl: [
      weiter("Kannst du mich über den Fluss rudern?", "k3-ruder"),
      weiter("Danke! Ich nehme lieber die Brücke.", "k3-troll"),
    ],
  },
  {
    id: "k3-ruder",
    kapitel: 3,
    text: [
      "Der Fährmann rudert dich über den Fluss. Das Wasser glitzert in der Sonne.",
      "„Krakel ist kein böser Kerl“, sagt er leise. „Er ist nur sehr einsam.“",
    ],
    wahl: [weiter("Danke fürs Rudern!", "k3-ende")],
  },
  {
    id: "k3-troll",
    kapitel: 3,
    bild: "k3-troll",
    bildAlt: "Ein riesiger Troll mit Moosbart sitzt unter der Steinbrücke und schaut Finn an.",
    text: [
      "Unter der Brücke sitzt ein riesiger Troll. Sein Bart ist aus Moos. Er rührt in einem Topf.",
      "„Wer über meine Brücke will, muss drei Rätsel lösen“, brummt er. „Ich bin Grummel.“",
    ],
    wahl: [
      weiter("Gut. Ich löse deine Rätsel.", "k3-r1"),
      weiter("Ich biete dir mein Brot an.", "k3-brot", { wenn: { hat: "brot" }, effekte: [{ gib: "brot" }] }),
      weiter("Ich gehe lieber zum Boot.", "k3-ufer"),
    ],
  },
  {
    id: "k3-brot",
    kapitel: 3,
    text: [
      "Grummel schnuppert. „Frisches Brot!“ Seine Augen werden ganz groß.",
      "„Dafür musst du nur ein Rätsel lösen“, sagt er. „Aber das schwerste!“",
    ],
    wahl: [weiter("Ich bin bereit.", "k3-r3")],
  },
  {
    id: "k3-r1",
    kapitel: 3,
    text: ["„Erstes Rätsel“, brummt Grummel. „Was wird immer nasser, je mehr es trocknet?“"],
    wahl: [
      falsch("Ein Fisch.", "„Ein Fisch ist immer nass“, brummt Grummel. „Denk noch mal nach.“"),
      falsch("Die Sonne.", "„Die Sonne wird nie nass“, lacht Grummel. „Versuch es noch mal.“"),
      weiter("Ein Handtuch.", "k3-r2"),
    ],
  },
  {
    id: "k3-r2",
    kapitel: 3,
    text: [
      "„Nicht schlecht“, brummt Grummel. „Zweites Rätsel. Lies ganz genau!“",
      "„Tom ist größer als Paul. Paul ist größer als Ben. Wer ist der Kleinste?“",
    ],
    wahl: [
      falsch("Tom.", "„Tom ist doch der Größte“, sagt Grummel. „Lies noch mal.“"),
      weiter("Ben.", "k3-r3"),
      falsch("Paul.", "„Paul ist größer als Ben“, sagt Grummel. „Lies noch mal genau.“"),
    ],
  },
  {
    id: "k3-r3",
    kapitel: 3,
    text: [
      "„Letztes Rätsel“, sagt Grummel. Er grinst breit.",
      "„Ich habe viele Zähne, aber ich beiße nie. Ich helfe dir bei den Haaren. Wer bin ich?“",
    ],
    wahl: [
      weiter("Ein Kamm!", "k3-geschafft"),
      falsch("Ein Hai!", "„Ein Hai beißt aber sehr wohl!“, sagt Grummel. „Lies noch mal.“"),
      falsch("Ein Hund!", "„Ein Hund beißt manchmal“, brummt Grummel. „Lies noch mal genau.“"),
    ],
  },
  {
    id: "k3-geschafft",
    kapitel: 3,
    beimBetreten: [{ buchstabe: "U" }],
    text: [
      "Grummel lacht so laut, dass die Brücke wackelt. „Du bist schlau, kleiner Mensch!“",
      "„Krakel ist heute über meine Brücke gerannt. Dabei hat er das hier verloren.“",
      "Er gibt dir einen goldenen Buchstaben. Es ist ein U.",
    ],
    wahl: [weiter("Weißt du etwas über Krakel?", "k3-grummel")],
  },
  {
    id: "k3-grummel",
    kapitel: 3,
    text: [
      "Grummel wird still. „Krakel war früher oft im Dorf“, sagt er. „Er stand immer vor der Schule.“",
      "„Aber er ging nie hinein. Er schaute nur durchs Fenster.“",
    ],
    wahl: [weiter("Komisch. Danke, Grummel!", "k3-ende")],
  },
  {
    id: "k3-ende",
    kapitel: 3,
    text: [
      "Am anderen Ufer beginnt ein steiler Pfad. Oben auf dem Berg liegt dichter Nebel.",
      "„Die Nebelburg“, flüstert Rufus. „Dort wohnt Krakel.“",
    ],
    wahl: [weiter("Ich steige zur Burg hinauf.", "k4-start")],
  },
];
