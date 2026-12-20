import { weiter } from "../helfer";
import type { Bedingung, Seite } from "../types";

const alleBuchstaben: Bedingung = {
  alle: ["F", "R", "E1", "U", "N", "D", "E2"].map((b) => ({ buchstabe: b })),
};

export const kapitel5: Seite[] = [
  {
    id: "k5-start",
    kapitel: 5,
    bild: "k5-krakel",
    bildAlt: "Der Kobold Krakel hält auf dem Turm einen riesigen Sack voller leuchtender Buchstaben fest.",
    text: [
      "Im Turmzimmer steht ein kleiner Kobold. Er hat spitze Ohren und einen grauen Umhang.",
      "Er hält einen riesigen Sack fest. Daraus leuchten unzählige Buchstaben.",
      "„Geh weg!“, ruft er. „Das sind jetzt meine Buchstaben!“",
    ],
    wahl: [
      weiter("Du bist ein gemeiner Dieb!", "k5-schimpfen"),
      weiter("Warum klaust du die Buchstaben?", "k5-warum"),
      weiter("Ich weiß, dass du nicht lesen kannst.", "k5-wissen", { wenn: { flag: "heft" } }),
    ],
  },
  {
    id: "k5-schimpfen",
    kapitel: 5,
    text: [
      "Krakel zuckt zusammen. Dann drückt er den Sack noch fester an sich.",
      "„Alle schimpfen immer mit mir“, murmelt er. „Und alle lachen über mich.“",
      "Rufus flüstert dir ins Ohr: „Schimpfen hilft hier wohl nicht.“",
    ],
    wahl: [weiter("Warum klaust du die Buchstaben?", "k5-warum")],
  },
  {
    id: "k5-warum",
    kapitel: 5,
    text: [
      "Krakel schaut auf den Boden. Lange sagt er nichts.",
      "„Ich kann nicht lesen“, sagt er dann leise.",
      "„Alle anderen können es. Nur ich nicht. Und alle lachen.“",
    ],
    wahl: [weiter("Und deshalb klaust du die Buchstaben?", "k5-verstehen")],
  },
  {
    id: "k5-wissen",
    kapitel: 5,
    text: [
      "Krakel wird rot bis zu den Ohrspitzen. „Du hast mein Heft gelesen“, flüstert er.",
      "„Ja“, sagst du. „Und weißt du was? Das ist gar nicht schlimm.“",
    ],
    wahl: [weiter("Aber warum klaust du die Buchstaben?", "k5-verstehen")],
  },
  {
    id: "k5-verstehen",
    kapitel: 5,
    text: [
      "„Wenn keiner mehr lesen kann, lacht auch keiner mehr über mich“, sagt Krakel.",
      "Du denkst nach. Lesen war für dich am Anfang auch schwer. Ganz schön schwer sogar.",
      "Was sagst du zu Krakel?",
    ],
    wahl: [
      weiter("Gib sofort die Buchstaben zurück!", "k5-streng"),
      weiter("Ich bringe dir das Lesen bei!", "k5-angebot"),
    ],
  },
  {
    id: "k5-streng",
    kapitel: 5,
    text: [
      "„Nein!“, ruft Krakel und rennt zum Fenster. Der Sack wackelt gefährlich.",
      "Rufus flattert aufgeregt. „Warte! So klappt das nicht.“",
    ],
    wahl: [weiter("Krakel, ich bringe dir das Lesen bei!", "k5-angebot")],
  },
  {
    id: "k5-angebot",
    kapitel: 5,
    text: [
      "Krakel starrt dich an. „Du willst mir helfen? Obwohl ich ein Dieb bin?“",
      "„Klar“, sagst du. „Jeder kann lesen lernen. Man muss nur üben.“",
    ],
    wahl: [weiter("Komm, wir fangen gleich an.", "k5-lesen")],
  },
  {
    id: "k5-lesen",
    kapitel: 5,
    bild: "k5-lesen",
    bildAlt: "Finn und Krakel sitzen im Kerzenlicht auf dem Boden und lesen zusammen in einem Buch.",
    text: [
      "Ihr setzt euch auf den Boden. Du holst die goldenen Buchstaben aus deiner Tasche.",
      "„Daraus legen wir ein Wort“, sagst du. Krakel nickt aufgeregt.",
    ],
    wahl: [
      weiter("Ich lege alle sieben Buchstaben hin.", "k5-freunde", {
        wenn: alleBuchstaben,
        effekte: [{ setze: "alle-gefunden" }],
      }),
      weiter("Ich lege meine Buchstaben hin.", "k5-luecken", { wenn: { nicht: alleBuchstaben } }),
    ],
  },
  {
    id: "k5-freunde",
    kapitel: 5,
    text: [
      "Du legst die Buchstaben in eine Reihe. Krakel schaut sie lange an.",
      "„F – R – E – U – N – D – E“, buchstabiert er langsam. Dann ruft er: „FREUNDE!“",
      "Er hat sein erstes Wort gelesen!",
    ],
    wahl: [weiter("Super, Krakel! Du kannst es!", "k5-zauber")],
  },
  {
    id: "k5-luecken",
    kapitel: 5,
    text: [
      "Du legst deine Buchstaben in eine Reihe. Aber es fehlen ein paar.",
      "Krakel greift in seinen Sack. Er holt die fehlenden Buchstaben heraus. Seine Hände zittern.",
      "„F – R – E – U – N – D – E“, buchstabiert er langsam. Dann ruft er: „FREUNDE!“",
    ],
    wahl: [weiter("Super, Krakel! Du hast es gelesen!", "k5-zauber")],
  },
  {
    id: "k5-zauber",
    kapitel: 5,
    text: [
      "Die Buchstaben beginnen zu leuchten. Auch der Sack strahlt plötzlich hell.",
      "Tausende Buchstaben fliegen aus dem Fenster. Sie fliegen zurück in die Bücher und auf die Schilder.",
      "Krakel lacht. Zum ersten Mal seit vielen Jahren.",
    ],
    wahl: [weiter("Wir gehen zurück ins Dorf.", "k5-fest")],
  },
  {
    id: "k5-fest",
    kapitel: 5,
    text: [
      "Ganz Lesanien feiert. Alle Schilder haben wieder Buchstaben. Der Bäcker verteilt Kuchen.",
      "Wilma schüttelt dir die Hand. Fenja, Igor und Grummel jubeln.",
      "Krakel lernt jetzt jeden Tag ein neues Wort. Und keiner lacht ihn mehr aus.",
    ],
    wahl: [weiter("Ich verabschiede mich von allen.", "k5-abschied")],
  },
  {
    id: "k5-abschied",
    kapitel: 5,
    text: [
      "„Danke“, sagt Krakel. „Du bist mein erster Freund.“",
      "Rufus landet ein letztes Mal auf deiner Schulter. „Komm bald wieder“, krächzt er.",
      "Da wird die Karte in deiner Tasche warm. Goldene Buchstaben wirbeln um dich herum.",
    ],
    wahl: [
      weiter("Ich halte die Karte ganz fest.", "k5-heim-super", { wenn: { flag: "alle-gefunden" } }),
      weiter("Ich halte die Karte ganz fest.", "k5-heim-gut", { wenn: { nicht: { flag: "alle-gefunden" } } }),
    ],
  },
  {
    id: "k5-heim-super",
    kapitel: 5,
    bild: "k5-heimkehr",
    bildAlt: "Finn sitzt im Morgenlicht auf dem Dachboden. Oma kniet neben ihm und lächelt.",
    ende: "super",
    text: [
      "Du sitzt wieder auf Omas Dachboden. Draußen scheint die Sonne.",
      "Oma kommt die Treppe hoch. „Na, war dir langweilig?“, fragt sie.",
      "Du grinst. Auf der Karte leuchten sieben goldene Buchstaben. Du hast sie alle selbst gefunden!",
    ],
    wahl: [],
  },
  {
    id: "k5-heim-gut",
    kapitel: 5,
    bild: "k5-heimkehr",
    bildAlt: "Finn sitzt im Morgenlicht auf dem Dachboden. Oma kniet neben ihm und lächelt.",
    ende: "gut",
    text: [
      "Du sitzt wieder auf Omas Dachboden. Draußen scheint die Sonne.",
      "Oma kommt die Treppe hoch. „Na, war dir langweilig?“, fragt sie.",
      "Du grinst. Auf der Karte steht in goldener Schrift: FREUNDE.",
    ],
    wahl: [],
  },
];
