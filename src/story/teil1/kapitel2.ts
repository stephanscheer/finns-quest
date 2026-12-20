import { falsch, weiter } from "../helfer";
import type { Seite } from "../types";

export const kapitel2: Seite[] = [
  {
    id: "k2-start",
    kapitel: 2,
    bild: "k2-wald",
    bildAlt: "Finn geht auf einem schmalen Pfad durch einen Wald mit riesigen Bäumen. Rufus fliegt voraus.",
    text: [
      "Der Wörterwald ist riesig. Die Bäume sind so alt, dass Buchstaben in ihrer Rinde stehen.",
      "Manche Buchstaben leuchten. Andere sind nur noch leere Kerben.",
    ],
    wahl: [
      weiter("Ich lese, was auf dem ersten Baum steht.", "k2-baum"),
      weiter("Ich gehe einfach weiter.", "k2-weggabel"),
    ],
  },
  {
    id: "k2-baum",
    kapitel: 2,
    text: [
      "In die Rinde ist ein Satz geritzt:",
      "WER WEITER WILL, MUSS GUT LESEN.",
      "Darunter ist ein Pfeil. Er zeigt tief in den Wald hinein.",
    ],
    wahl: [weiter("Ich folge dem Pfeil.", "k2-weggabel")],
  },
  {
    id: "k2-weggabel",
    kapitel: 2,
    bild: "k2-wegweiser",
    bildAlt: "Ein alter Wegweiser mit drei Pfeilen an einer Weggabelung im Wald.",
    text: [
      "Der Weg teilt sich in drei Pfade. An einem Pfosten hängen drei Schilder.",
      "Auf dem ersten steht: ZUM SUMPF. Auf dem zweiten steht: ZUM FLUSS. Auf dem dritten steht: ZUR HÖHLE.",
      "Rufus flüstert: „Krakel ist zum Fluss gelaufen.“",
    ],
    wahl: [
      weiter("Ich nehme den Weg zum Sumpf.", "k2-sumpf"),
      weiter("Ich nehme den Weg zur Höhle.", "k2-hoehle"),
      weiter("Ich nehme den Weg zum Fluss.", "k2-lichtung"),
    ],
  },
  {
    id: "k2-sumpf",
    kapitel: 2,
    text: [
      "Der Boden wird weich und nass. Deine Schuhe versinken im Matsch. Es blubbert und stinkt.",
      "„Falscher Weg!“, krächzt Rufus. „Das ist der Sumpf. Lies die Schilder genau!“",
    ],
    wahl: [weiter("Ich gehe zurück zur Weggabel.", "k2-weggabel")],
  },
  {
    id: "k2-hoehle",
    kapitel: 2,
    text: [
      "Vor dir liegt eine dunkle Höhle. Von drinnen hörst du ein tiefes Schnarchen.",
      "„Da schläft ein Bär“, flüstert Rufus. „Schnell weg hier!“",
    ],
    wahl: [
      weiter("Ich schleiche leise zurück.", "k2-weggabel"),
      weiter("Ich schaue ganz kurz hinein.", "k2-baer"),
    ],
  },
  {
    id: "k2-baer",
    kapitel: 2,
    text: [
      "In der Höhle liegt ein riesiger Bär. Langsam öffnet er ein Auge.",
      "„Raus aus meiner Höhle“, brummt er. „Ich halte Winterschlaf!“",
    ],
    wahl: [weiter("Entschuldigung! Ich bin schon weg.", "k2-weggabel")],
  },
  {
    id: "k2-lichtung",
    kapitel: 2,
    bild: "k2-fuchs",
    bildAlt: "Ein Fuchs mit grünem Schal sitzt auf einem Baumstumpf und schaut Finn an.",
    text: [
      "Du kommst auf eine Lichtung. Auf einem Baumstumpf sitzt ein Fuchs mit grünem Schal.",
      "„Halt“, sagt der Fuchs. „Ich bin Fenja. Hier kommt nur weiter, wer mein Rätsel löst.“",
    ],
    wahl: [weiter("Ich höre mir das Rätsel an.", "k2-raetsel")],
  },
  {
    id: "k2-raetsel",
    kapitel: 2,
    text: [
      "„Ich habe viele Blätter, aber ich bin kein Baum. Ich habe einen Rücken, aber keine Beine.“",
      "„Wer bin ich?“",
      "Fenja grinst. „Lies genau. Dann weißt du es.“",
    ],
    wahl: [
      falsch("Ein Igel!", "„Ein Igel hat doch Beine“, lacht Fenja. „Lies noch mal genau.“"),
      weiter("Ein Buch!", "k2-richtig"),
      falsch("Ein Stuhl!", "„Ein Stuhl hat Beine und keine Blätter“, sagt Fenja. „Versuch es noch mal.“"),
    ],
  },
  {
    id: "k2-richtig",
    kapitel: 2,
    beimBetreten: [{ buchstabe: "R" }],
    text: [
      "„Richtig!“, ruft Fenja. „Ein Buch hat Blätter und einen Rücken.“",
      "„Krakel war heute Nacht hier. Er hat etwas verloren.“",
      "Sie zeigt auf etwas Goldenes im Gras. Es ist ein Buchstabe. Es ist ein R.",
    ],
    wahl: [weiter("Danke, Fenja! Wohin ist Krakel gelaufen?", "k2-fenja")],
  },
  {
    id: "k2-fenja",
    kapitel: 2,
    text: [
      "„Zum Fluss“, sagt Fenja. „Aber pass auf. Bald wird es dunkel im Wald.“",
      "„Und noch etwas. Der alte Igel Igor braucht Hilfe. Sein Bau ist gleich dort drüben.“",
    ],
    wahl: [
      weiter("Ich helfe dem Igel.", "k2-igel"),
      weiter("Ich gehe gleich weiter zum Fluss.", "k2-nacht"),
    ],
  },
  {
    id: "k2-igel",
    kapitel: 2,
    bild: "k2-igel",
    bildAlt: "Ein alter Igel mit Schürze steht in seiner Höhlenküche vor einem leeren Kochbuch.",
    text: [
      "Igor wohnt in einer Höhle unter einer Wurzel. Er trägt eine Schürze und sieht traurig aus.",
      "„Ich will Pilzsuppe kochen“, seufzt er. „Aber Krakel hat Buchstaben aus meinem Rezept geklaut.“",
    ],
    wahl: [weiter("Zeig mir mal das Rezept.", "k2-rezept")],
  },
  {
    id: "k2-rezept",
    kapitel: 2,
    text: [
      "Im Rezept steht: Nimm drei PIL_E. Schneide sie klein. Koche sie in heißem WA_SER.",
      "„Was soll da nur stehen?“, fragt Igor.",
    ],
    wahl: [
      falsch("PILLE und WASSER!", "„Pillen? In meiner Suppe?“, ruft Igor. „Lies noch mal genau.“"),
      falsch("PILZE und WALSER!", "„Was ist denn ein Walser?“, fragt Igor. „Lies noch mal.“"),
      weiter("PILZE und WASSER!", "k2-suppe"),
    ],
  },
  {
    id: "k2-suppe",
    kapitel: 2,
    beimBetreten: [{ buchstabe: "E1" }],
    text: [
      "Bald blubbert die Suppe im Topf. Es duftet herrlich.",
      "„Danke“, sagt Igor. „Das hier hat Krakel fallen lassen.“",
      "Er gibt dir einen goldenen Buchstaben. Es ist ein E.",
    ],
    wahl: [weiter("Danke, Igor! Ich muss weiter.", "k2-nacht")],
  },
  {
    id: "k2-nacht",
    kapitel: 2,
    bild: "k2-nacht",
    bildAlt: "Finn steht nachts im dunklen Wald. Um ihn herum fliegen viele Glühwürmchen.",
    text: [
      "Es wird dunkel im Wald. Die Bäume werfen lange Schatten.",
      "Etwas raschelt im Gebüsch. Rufus rückt ganz dicht an dich heran.",
    ],
    wahl: [
      weiter("Ich zünde meine Laterne an.", "k2-licht", { wenn: { hat: "laterne" } }),
      weiter("Ich gehe im Dunkeln weiter.", "k2-dunkel"),
    ],
  },
  {
    id: "k2-dunkel",
    kapitel: 2,
    text: [
      "Du stolperst über eine Wurzel. Autsch! Dann siehst du kleine Lichter.",
      "Es sind Glühwürmchen! Sie fliegen vor dir her und zeigen dir den Weg.",
    ],
    wahl: [weiter("Ich folge den Glühwürmchen.", "k2-ende")],
  },
  {
    id: "k2-licht",
    kapitel: 2,
    text: [
      "Die Laterne leuchtet hell. Da kommen viele Glühwürmchen angeflogen.",
      "Sie tanzen um das Licht. Dann fliegen sie voraus und zeigen dir den Weg.",
    ],
    wahl: [weiter("Ich folge den Glühwürmchen.", "k2-ende")],
  },
  {
    id: "k2-ende",
    kapitel: 2,
    text: [
      "Nach einer Weile hörst du Wasser rauschen. Der Wald wird heller.",
      "„Der Fluss!“, krächzt Rufus. „Wir haben den Wörterwald geschafft.“",
      "Ihr schlaft unter einer großen Tanne. Am Morgen geht es weiter.",
    ],
    wahl: [weiter("Auf zum Fluss!", "k3-start")],
  },
];
