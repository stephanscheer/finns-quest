import { falsch, weiter } from "../helfer";
import type { Seite } from "../types";

export const kapitel4: Seite[] = [
  {
    id: "k4-start",
    kapitel: 4,
    bild: "k4-burg",
    bildAlt: "Finn schaut von unten zu einer dunklen Burg auf einem Felsen im Nebel hinauf.",
    text: [
      "Der Pfad ist steil und schmal. Je höher du kommst, desto dichter wird der Nebel.",
      "Dann steht die Burg vor dir. Sie ist dunkel und still. Nur ein paar Krähen krächzen.",
    ],
    wahl: [
      weiter("Ich gehe zum großen Tor.", "k4-tor"),
      weiter("Ich klettere mit dem Seil über die Mauer.", "k4-mauer", { wenn: { hat: "seil" } }),
    ],
  },
  {
    id: "k4-mauer",
    kapitel: 4,
    text: [
      "Du wirfst das Seil über einen Haken an der Mauer. Dann kletterst du Stück für Stück hoch.",
      "Oben ist es wackelig. Rufus flattert neben dir her. Geschafft!",
      "Du springst hinunter in den Burghof.",
    ],
    wahl: [weiter("Ich schaue mich im Burghof um.", "k4-hof")],
  },
  {
    id: "k4-tor",
    kapitel: 4,
    bild: "k4-tor",
    bildAlt: "Ein großes Burgtor im Nebel. Daneben ist eine Steintafel mit einer Inschrift.",
    text: [
      "Das Tor ist fest verschlossen. Daneben hängt eine Tafel aus Stein.",
      "Darauf steht: SAG BITTE, DANN GEHT DAS TOR AUF.",
      "Was sagst du?",
    ],
    wahl: [
      falsch("„Tor, geh sofort auf!“", "Das Tor bleibt zu. Rufus kichert. „Lies die Tafel noch mal.“"),
      falsch("„Sesam, öffne dich!“", "„Das ist aus einem anderen Märchen“, krächzt Rufus. „Lies genau.“"),
      weiter("„Bitte, liebes Tor, geh auf!“", "k4-hof"),
    ],
  },
  {
    id: "k4-hof",
    kapitel: 4,
    text: [
      "Der Burghof ist leer. Überall liegt Staub. Eine große Tür führt in einen Saal.",
      "Daneben führt eine schmale Treppe in einen Turm.",
    ],
    wahl: [
      weiter("Ich gehe in den Saal.", "k4-bibliothek"),
      weiter("Ich gehe zur Turmtreppe.", "k4-turm-zu"),
    ],
  },
  {
    id: "k4-bibliothek",
    kapitel: 4,
    bild: "k4-bibliothek",
    bildAlt: "Finn steht in einer riesigen Bibliothek und hält ein Buch mit leeren Seiten.",
    text: [
      "Der Saal ist eine riesige Bibliothek. Tausende Bücher stehen in den Regalen.",
      "Du ziehst ein Buch heraus. Alle Seiten sind leer! Auch im nächsten Buch steht nichts.",
      "„Krakel hat alle Buchstaben geklaut“, flüstert Rufus.",
    ],
    wahl: [
      weiter("Ich gehe zu dem großen Tisch.", "k4-tisch"),
      weiter("Ich gehe zurück in den Hof.", "k4-hof"),
    ],
  },
  {
    id: "k4-tisch",
    kapitel: 4,
    text: [
      "Auf dem Tisch liegt ein kleines Heft. Darin steht etwas in krummer, schiefer Schrift.",
      "Daneben liegt ein großer eiserner Schlüssel.",
    ],
    wahl: [
      weiter("Ich lese das Heft.", "k4-heft"),
      weiter("Ich nehme nur den Schlüssel.", "k4-hof", { effekte: [{ nimm: "schluessel" }] }),
    ],
  },
  {
    id: "k4-heft",
    kapitel: 4,
    beimBetreten: [{ setze: "heft" }],
    text: [
      "Im Heft steht: Ich bin Krakel. Ich kann nicht lesen. Alle lachen über mich.",
      "Wenn keiner mehr lesen kann, lacht auch keiner mehr über mich.",
      "Rufus ist ganz still. „Deshalb klaut er die Buchstaben“, sagt er leise.",
    ],
    wahl: [weiter("Ich nehme den Schlüssel und gehe zum Turm.", "k4-turm-zu", { effekte: [{ nimm: "schluessel" }] })],
  },
  {
    id: "k4-turm-zu",
    kapitel: 4,
    text: ["Am Fuß der Treppe ist eine Tür aus Gittern. Sie ist fest verschlossen."],
    wahl: [
      weiter("Ich schließe die Tür auf.", "k4-turm", { wenn: { hat: "schluessel" }, effekte: [{ gib: "schluessel" }] }),
      weiter("Ich suche einen Schlüssel.", "k4-hof", { wenn: { nicht: { hat: "schluessel" } } }),
    ],
  },
  {
    id: "k4-turm",
    kapitel: 4,
    bild: "k4-turm",
    bildAlt: "Finn steigt eine Wendeltreppe mit Fackeln hinauf. Rufus sitzt auf seiner Schulter.",
    text: [
      "Die Treppe windet sich nach oben. An den Wänden brennen Fackeln.",
      "Goldene Buchstaben schweben die Stufen herunter. Sie kommen von ganz oben.",
    ],
    wahl: [
      weiter("Ich fange einen Buchstaben.", "k4-fangen"),
      weiter("Ich steige schnell weiter.", "k4-oben"),
    ],
  },
  {
    id: "k4-fangen",
    kapitel: 4,
    text: [
      "Du greifst nach einem Buchstaben. Er zappelt in deiner Hand wie ein Fisch.",
      "Auf ihm steht ganz klein: Ich bin der Buchstabe, mit dem ENDE anfängt.",
    ],
    wahl: [
      falsch("Du bist ein D!", "Der Buchstabe zappelt wild. Mit welchem Buchstaben fängt ENDE an?"),
      weiter("Du bist ein E!", "k4-e"),
      falsch("Du bist ein N!", "Der Buchstabe zappelt wild. Schau dir das erste Zeichen von ENDE an."),
    ],
  },
  {
    id: "k4-e",
    kapitel: 4,
    beimBetreten: [{ buchstabe: "E2" }],
    text: [
      "„Richtig!“, piepst der Buchstabe. Er wird ruhig und leuchtet warm. Es ist ein E.",
      "Du steckst ihn zu den anderen in die Tasche.",
    ],
    wahl: [weiter("Ich steige weiter nach oben.", "k4-oben")],
  },
  {
    id: "k4-oben",
    kapitel: 4,
    text: [
      "Oben ist eine schwere Holztür. Davor sitzt eine Katze aus Stein. Ihre Augen glühen grün.",
      "„Nur wer liest, darf hinein“, faucht sie. Neben der Tür hängt ein Schild.",
      "Darauf steht: KLOPF ZWEIMAL. DANN WARTE.",
    ],
    wahl: [
      falsch("Ich klopfe dreimal.", "Die Steinkatze faucht. „Lies das Schild noch mal.“"),
      falsch("Ich trete gegen die Tür.", "„Nichts da!“, faucht die Katze. „Lies erst das Schild!“"),
      weiter("Ich klopfe zweimal und warte.", "k4-d"),
    ],
  },
  {
    id: "k4-d",
    kapitel: 4,
    beimBetreten: [{ buchstabe: "D" }],
    text: [
      "Die Tür knarrt und geht langsam auf. Auf der Schwelle liegt ein goldener Buchstabe. Es ist ein D.",
      "Aus dem Zimmer hörst du jemanden schniefen.",
    ],
    wahl: [weiter("Ich gehe hinein.", "k5-start")],
  },
];
