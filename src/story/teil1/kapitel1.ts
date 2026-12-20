import { falsch, weiter } from "../helfer";
import type { Seite } from "../types";

export const kapitel1: Seite[] = [
  {
    id: "k1-start",
    kapitel: 1,
    bild: "intro-dachboden",
    bildAlt: "Finn steht mit der Laterne auf dem dunklen Dachboden.",
    beimBetreten: [{ nimm: "laterne" }],
    text: [
      "Du stehst mitten auf dem Dachboden. Der Regen trommelt laut aufs Dach.",
      "Links steht ein alter Schrank. Rechts liegt ein Berg aus Kisten. Hinten stehen ein Sofa und die große Truhe.",
    ],
    wahl: [
      weiter("Ich öffne den alten Schrank.", "k1-schrank", { wenn: { nicht: { flag: "schrank" } } }),
      weiter("Ich schaue in die Kisten.", "k1-kisten", { wenn: { nicht: { flag: "zettel" } } }),
      weiter("Ich gehe zum Sofa.", "k1-sofa", {
        wenn: { alle: [{ flag: "zettel" }, { nicht: { hat: "truhenschluessel" } }] },
      }),
      weiter("Ich gehe zur großen Truhe.", "k1-truhe-zu"),
    ],
  },
  {
    id: "k1-schrank",
    kapitel: 1,
    text: [
      "Die Schranktür quietscht laut. Drinnen hängen alte Mäntel. Sie riechen nach Mottenkugeln.",
      "Unten im Schrank liegt ein langes Seil. Es ist dick und fest.",
    ],
    wahl: [
      weiter("Ich nehme das Seil mit.", "k1-start", { effekte: [{ setze: "schrank" }, { nimm: "seil" }] }),
      weiter("Ich lasse das Seil liegen.", "k1-start", { effekte: [{ setze: "schrank" }] }),
    ],
  },
  {
    id: "k1-kisten",
    kapitel: 1,
    text: [
      "Du hebst den Deckel der ersten Kiste. Darin sind nur alte Zeitungen.",
      "In der zweiten Kiste liegt ein Zettel. Darauf steht in krakeliger Schrift:",
      "Der Schlüssel für die Truhe liegt unter dem roten Kissen.",
    ],
    wahl: [weiter("Ich stecke den Zettel ein.", "k1-start", { effekte: [{ setze: "zettel" }] })],
  },
  {
    id: "k1-sofa",
    kapitel: 1,
    text: [
      "Das Sofa ist alt und durchgesessen. Darauf liegen drei Kissen.",
      "Ein blaues Kissen, ein rotes Kissen und ein grünes Kissen.",
    ],
    wahl: [
      falsch("Ich schaue unter das blaue Kissen.", "Da ist nur Staub. Was stand noch mal auf dem Zettel?"),
      weiter("Ich schaue unter das rote Kissen.", "k1-schluessel", { effekte: [{ nimm: "truhenschluessel" }] }),
      falsch("Ich schaue unter das grüne Kissen.", "Da liegt nur eine tote Fliege. Igitt! Lies den Zettel noch mal."),
    ],
  },
  {
    id: "k1-schluessel",
    kapitel: 1,
    text: ["Unter dem roten Kissen liegt ein kleiner Schlüssel. Er ist aus Messing und ganz kalt."],
    wahl: [weiter("Ich gehe damit zur Truhe.", "k1-truhe-zu")],
  },
  {
    id: "k1-truhe-zu",
    kapitel: 1,
    text: ["Die Truhe ist schwer und alt. An ihr hängt ein dickes Schloss. Sie ist abgeschlossen."],
    wahl: [
      weiter("Ich schließe die Truhe auf.", "k1-truhe", {
        wenn: { hat: "truhenschluessel" },
        effekte: [{ gib: "truhenschluessel" }, { nimm: "karte" }],
      }),
      weiter("Ich suche erst den Schlüssel.", "k1-start", { wenn: { nicht: { hat: "truhenschluessel" } } }),
    ],
  },
  {
    id: "k1-truhe",
    kapitel: 1,
    bild: "k1-truhe",
    bildAlt: "Finn kniet neben der offenen Truhe und hält eine alte Karte, die leicht leuchtet.",
    text: [
      "Das Schloss springt auf. Langsam hebst du den Deckel. Ganz oben liegt eine alte Karte.",
      "Die Karte leuchtet ein bisschen. Oben steht in großen Buchstaben: LESANIEN.",
    ],
    wahl: [weiter("Ich falte die Karte auf.", "k1-karte")],
  },
  {
    id: "k1-karte",
    kapitel: 1,
    bild: "k1-karte",
    bildAlt: "Eine alte Karte mit Wald, Fluss und Burg. Goldene Buchstaben steigen von ihr auf.",
    text: [
      "Auf der Karte sind ein Wald, ein Fluss und eine Burg im Nebel. Aber viele Buchstaben fehlen.",
      "Plötzlich erscheint eine Schrift. Die Buchstaben glühen wie Gold.",
    ],
    wahl: [weiter("Ich lese die Schrift.", "k1-botschaft")],
  },
  {
    id: "k1-botschaft",
    kapitel: 1,
    beimBetreten: [{ buchstabe: "F" }],
    text: [
      "„Hilfe! Der Buchstabendieb stiehlt unsere Buchstaben. Bald kann in Lesanien niemand mehr lesen.“",
      "„Nur ein mutiges Kind kann uns retten.“",
      "Unter der Schrift liegt ein kleiner goldener Buchstabe. Es ist ein F.",
    ],
    wahl: [
      weiter("Ich lege meine Hand auf die Karte.", "k1-portal"),
      weiter("Ich rufe erst mal Oma.", "k1-oma"),
    ],
  },
  {
    id: "k1-oma",
    kapitel: 1,
    text: [
      "Du rufst laut nach Oma. Aber unten läuft das Radio. Oma hört dich nicht.",
      "Die Schrift auf der Karte wird schwächer. Bald ist sie ganz weg.",
    ],
    wahl: [weiter("Ich lege schnell meine Hand auf die Karte.", "k1-portal")],
  },
  {
    id: "k1-portal",
    kapitel: 1,
    bild: "k1-portal",
    bildAlt: "Finn wird in einen Wirbel aus goldenen Buchstaben gezogen.",
    text: [
      "Die Karte wird warm. Goldene Buchstaben wirbeln um dich herum. Der Dachboden verschwimmt.",
      "Du fällst und fällst. Dann landest du weich im Gras.",
    ],
    wahl: [weiter("Ich stehe auf und schaue mich um.", "k1-wortheim")],
  },
  {
    id: "k1-wortheim",
    kapitel: 1,
    bild: "k1-wortheim",
    bildAlt: "Finn steht in einem Dorf mit schiefen Häusern und leeren Schildern. Ein Rabe sitzt auf einem Zaun.",
    text: [
      "Du stehst in einem kleinen Dorf. Die Häuser sind schief und alt. Aber alle Schilder sind leer.",
      "Auf einem Zaun sitzt ein großer schwarzer Rabe. Er schaut dich an.",
    ],
    wahl: [
      weiter("Ich spreche den Raben an.", "k1-rabe"),
      weiter("Ich schaue mir die Schilder an.", "k1-baecker", { wenn: { nicht: { flag: "baecker" } } }),
    ],
  },
  {
    id: "k1-baecker",
    kapitel: 1,
    text: [
      "Über einem Laden hängt ein Schild. Darauf steht nur: B CKEREI. Ein Buchstabe fehlt.",
      "Drinnen sitzt ein Bäcker und schnieft. „Keiner findet mehr meinen Laden“, jammert er.",
      "Welcher Buchstabe fehlt?",
    ],
    wahl: [
      falsch("Das O fehlt. Es heißt BOCKEREI.", "„BOCKEREI?“, ruft der Bäcker. „Ich backe doch keine Ziegenböcke!“"),
      weiter("Das Ä fehlt. Es heißt BÄCKEREI.", "k1-baecker2", { effekte: [{ setze: "baecker" }, { nimm: "brot" }] }),
      falsch("Das U fehlt. Es heißt BUCKEREI.", "Der Bäcker schüttelt den Kopf. „Das Wort gibt es nicht. Lies noch mal.“"),
    ],
  },
  {
    id: "k1-baecker2",
    kapitel: 1,
    text: [
      "Du malst mit Kreide ein Ä auf das Schild. Der Bäcker strahlt.",
      "„Danke! Nimm das für deine Reise.“ Er gibt dir ein großes, frisches Brot.",
    ],
    wahl: [weiter("Danke! Jetzt rede ich mit dem Raben.", "k1-rabe")],
  },
  {
    id: "k1-rabe",
    kapitel: 1,
    text: [
      "„Endlich!“, krächzt der Rabe. „Ich bin Rufus. Wir haben auf dich gewartet.“",
      "„Du hast die Karte. Also bist du das Kind aus der Botschaft.“",
    ],
    wahl: [
      weiter("Ich bin nur ein Kind. Ich bin kein Held.", "k1-kein-held"),
      weiter("Ja, das bin ich. Was ist hier los?", "k1-rufus"),
    ],
  },
  {
    id: "k1-kein-held",
    kapitel: 1,
    text: [
      "Rufus legt den Kopf schief. „Kannst du lesen?“",
      "„Ja, klar“, sagst du.",
      "„Dann bist du hier ein Held“, sagt Rufus. „Bei uns kann das bald keiner mehr.“",
    ],
    wahl: [weiter("Okay. Was ist hier los?", "k1-rufus")],
  },
  {
    id: "k1-rufus",
    kapitel: 1,
    text: [
      "„Das erklärt dir am besten die Bürgermeisterin“, sagt Rufus.",
      "Er breitet die Flügel aus und fliegt voraus zum Marktplatz.",
    ],
    wahl: [weiter("Ich folge Rufus.", "k1-buergermeisterin")],
  },
  {
    id: "k1-buergermeisterin",
    kapitel: 1,
    bild: "k1-buergermeisterin",
    bildAlt: "Die Bürgermeisterin mit rotem Schal steht vor einer Tafel mit leeren Zetteln.",
    text: [
      "Die Bürgermeisterin heißt Wilma. Sie steht vor einer Tafel mit leeren Zetteln.",
      "„Der Buchstabendieb heißt Krakel“, sagt sie. „Jede Nacht stiehlt er Buchstaben.“",
      "„Er bringt sie in die Nebelburg. Dort wohnt er ganz allein.“",
    ],
    wahl: [
      weiter("Warum macht Krakel das?", "k1-warum"),
      weiter("Wie komme ich zur Nebelburg?", "k1-weg"),
    ],
  },
  {
    id: "k1-warum",
    kapitel: 1,
    text: [
      "„Das weiß keiner“, sagt Wilma. „Krakel spricht mit niemandem.“",
      "Rufus plustert sein Gefieder auf. „Ein Dieb ist ein Dieb“, krächzt er.",
    ],
    wahl: [weiter("Wie komme ich zur Nebelburg?", "k1-weg")],
  },
  {
    id: "k1-weg",
    kapitel: 1,
    text: [
      "„Der Weg führt durch den Wörterwald“, sagt Wilma. „Dann musst du über den Fluss.“",
      "„Sammle unterwegs die goldenen Buchstaben. Krakel verliert oft welche.“",
    ],
    wahl: [weiter("Ich mache mich sofort auf den Weg.", "k1-ende")],
  },
  {
    id: "k1-ende",
    kapitel: 1,
    text: [
      "Wilma drückt dir fest die Hand. Rufus landet auf deiner Schulter.",
      "„Ich komme mit“, sagt er. „Allein schaffst du das nicht. Und ich auch nicht.“",
    ],
    wahl: [weiter("Los geht's! Auf in den Wörterwald.", "k2-start")],
  },
];
