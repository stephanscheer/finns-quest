import { describe, expect, test } from "vitest";
import { lintStory } from "../src/engine/lint";
import { pruefeStory } from "../src/engine/validator";
import { gibZahlEin, springeZuKapitel, merkeNachgefragt, neuesSpiel, waehleAntwort } from "../src/engine/spiel";
import { saetze, woerter } from "../src/engine/text";
import { sichtbareWahlen } from "../src/engine/zustand";
import { falsch, weiter } from "../src/story/helfer";
import type { Seite, Story } from "../src/story/types";

function mini(seiten: Seite[], extra: Partial<Story> = {}): Story {
  return {
    id: "test",
    teil: 1,
    titel: "Test",
    titelbild: "test",
    speicher: "test.save",
    urkunde: { text: "", orden: "", unterschrift: "" },
    sammlung: "Buchstaben",
    fund: (z) => z,
    start: seiten[0]!.id,
    intro: [],
    kapitel: [{ nr: 1, titel: "Eins", start: seiten[0]!.id }],
    zauberwort: [{ id: "A", zeichen: "A" }],
    gegenstaende: [{ id: "seil", name: "Seil" }],
    seiten: Object.fromEntries(seiten.map((s) => [s.id, s])),
    ...extra,
  };
}

const s = (id: string, wahl: Seite["wahl"], rest: Partial<Seite> = {}): Seite => ({ id, kapitel: 1, text: ["Hallo."], wahl, ...rest });

describe("Validator", () => {
  test("V1: fehlendes Ziel wird gemeldet", () => {
    const f = pruefeStory(mini([s("a", [weiter("Los", "gibtsnicht")])]));
    expect(f.some((x) => x.startsWith("V1"))).toBe(true);
  });

  test("V2: unerreichbare Seite wird gemeldet", () => {
    const f = pruefeStory(mini([s("a", [weiter("Los", "ende")]), s("ende", [], { ende: "gut" }), s("insel", [weiter("x", "ende")])]));
    expect(f).toContain("V2: insel nicht erreichbar");
  });

  test("V3: Schleife ohne Ausgang wird gemeldet", () => {
    const f = pruefeStory(
      mini([
        s("a", [weiter("Links", "b"), weiter("Rechts", "ende")]),
        s("b", [weiter("Zurück", "c")]),
        s("c", [weiter("Weiter", "b")]),
        s("ende", [], { ende: "gut" }),
      ]),
    );
    expect(f.some((x) => x.startsWith("V3: b"))).toBe(true);
  });

  test("V4: Zustand ohne sichtbare Wahl wird gemeldet", () => {
    const f = pruefeStory(
      mini([
        s("a", [weiter("Los", "b")]),
        s("b", [weiter("Nur mit Seil", "ende", { wenn: { hat: "seil" } })]),
        s("ende", [], { ende: "gut" }),
      ]),
    );
    expect(f.some((x) => x.startsWith("V4: b"))).toBe(true);
  });

  test("V5, V6: Ende mit Wahl und Wahl ohne Hinweis werden gemeldet", () => {
    const f = pruefeStory(
      mini([s("a", [weiter("Los", "ende"), { text: "Stumm" }]), s("ende", [weiter("Nochmal", "a")], { ende: "gut" })]),
    );
    expect(f.some((x) => x.startsWith("V5: ende"))).toBe(true);
    expect(f.some((x) => x.startsWith("V6: a"))).toBe(true);
  });

  test("V4, V5: Seite mit Eingabe braucht keine Wahl; Ziel der Eingabe muss existieren", () => {
    const eingabe = { loesung: 7, ziel: "ende", hilfen: ["Zähl nach.", "Es ist 7."] };
    expect(pruefeStory(mini([s("a", [], { eingabe }), s("ende", [], { ende: "gut" })]))).toEqual([]);
    const f = pruefeStory(mini([s("a", [], { eingabe: { ...eingabe, ziel: "weg" } }), s("ende", [], { ende: "gut" })]));
    expect(f.some((x) => x.startsWith("V1: a → Eingabe"))).toBe(true);
  });

  test("V29: letzte Hilfe muss die Lösung nennen, mindestens 2 Hilfen", () => {
    const ende = s("ende", [], { ende: "gut" });
    const ohneLoesung = pruefeStory(mini([s("a", [], { eingabe: { loesung: 12, ziel: "ende", hilfen: ["Zähl nach.", "Es sind 1 und 2."] } }), ende]));
    expect(ohneLoesung.some((x) => x.startsWith("V29: a → Eingabe: letzte Hilfe"))).toBe(true);
    const eineHilfe = pruefeStory(mini([s("a", [], { eingabe: { loesung: 3, ziel: "ende", hilfen: ["Es ist 3."] } }), ende]));
    expect(eineHilfe.some((x) => x.startsWith("V29: a → Eingabe: mindestens 2"))).toBe(true);
  });

  test("V26: Kapitelstart mit leerem Zustand darf nicht hängen", () => {
    const seiten = [
      s("a", [weiter("Seil nehmen", "k2", { effekte: [{ nimm: "seil" }] })]),
      s("k2", [weiter("Klettern", "ende", { wenn: { hat: "seil" } })], { kapitel: 2 }),
      s("ende", [], { ende: "gut" }),
    ];
    expect(pruefeStory(mini(seiten))).toEqual([]);
    const f = pruefeStory(mini(seiten, { kapitel: [{ nr: 1, titel: "1", start: "a" }, { nr: 2, titel: "2", start: "k2" }] }));
    expect(f.some((x) => x.startsWith("V4: k2"))).toBe(true);
  });
});

describe("Lint V8/V9", () => {
  test("zu langer Satz, zu viele Sätze, zu langes Wort", () => {
    const story = mini([
      s("a", [weiter("Los", "ende")], {
        text: [
          "Eins zwei drei vier fünf sechs sieben acht neun zehn elf zwölf dreizehn vierzehn fünfzehn.",
          "Eins. Zwei. Drei. Vier.",
          "Donaudampfschifffahrt ist lang.",
        ],
      }),
      s("ende", [], { ende: "gut" }),
    ]);
    const f = lintStory(story, new Set());
    expect(f.some((x) => x.includes("Satz mit 15 Wörtern"))).toBe(true);
    expect(f.some((x) => x.includes("Absatz 2: 4 Sätze"))).toBe(true);
    expect(f.some((x) => x.includes("Donaudampfschifffahrt"))).toBe(true);
    expect(lintStory(story, new Set(["donaudampfschifffahrt"])).some((x) => x.includes("Donau"))).toBe(false);
  });

  test("Sätze enden auch vor schließenden Anführungszeichen", () => {
    expect(saetze("„Halt!“ Er rennt. „Wer bist du?“, fragt er.")).toHaveLength(3);
    expect(woerter("„Los geht's!“, ruft Rufus – sofort.")).toEqual(["Los", "geht's", "ruft", "Rufus", "sofort"]);
  });
});

describe("Spielablauf", () => {
  const story = mini([
    s("a", [falsch("Falsch", "Lies noch mal."), weiter("Richtig", "b", { effekte: [{ buchstabe: "A" }] })], { text: ["Eins zwei drei."] }),
    s("b", [weiter("Zurück", "a"), weiter("Ende", "ende", { wenn: { buchstabe: "A" } })], { text: ["Vier fünf."] }),
    s("ende", [], { ende: "super", text: ["Fertig."] }),
  ]);

  test("falsche Antwort → Hinweis, Zustand bleibt", () => {
    const start = neuesSpiel(story);
    const r = waehleAntwort(story, start, story.seiten.a!.wahl[0]!);
    expect(r.hinweis).toBe("Lies noch mal.");
    expect(r.stand).toBe(start);
  });

  test("V20: Wörter zählen nur beim ersten Besuch", () => {
    let st = neuesSpiel(story);
    expect(st.gelesenWoerter).toBe(5); // "Eins zwei drei." + "Falsch" + "Richtig"
    st = waehleAntwort(story, st, story.seiten.a!.wahl[1]!).stand;
    const nachB = st.gelesenWoerter;
    st = waehleAntwort(story, st, story.seiten.b!.wahl[0]!).stand;
    expect(st.gelesenWoerter).toBe(nachB);
    expect(st.zustand.buchstaben).toEqual(["A"]);
  });

  test("Ende setzt beendet; Bedingung auf Buchstaben", () => {
    let st = neuesSpiel(story);
    st = waehleAntwort(story, st, story.seiten.a!.wahl[1]!).stand;
    expect(sichtbareWahlen(story.seiten.b!, st.zustand)).toHaveLength(2);
    st = waehleAntwort(story, st, story.seiten.b!.wahl[1]!).stand;
    expect(st.zustand.seite).toBe("ende");
    expect(st.beendet).toBeTypeOf("string");
  });

  test("Eingabe: falsche Zahl → Hilfen der Reihe nach, letzte bleibt; richtige Zahl → weiter mit Effekten", () => {
    const rechnen = mini([
      s("a", [], { eingabe: { loesung: 6, ziel: "ende", effekte: [{ buchstabe: "A" }], hilfen: ["Eins.", "Zwei.", "Es ist 6."] } }),
      s("ende", [], { ende: "gut" }),
    ]);
    const st = neuesSpiel(rechnen);
    expect([0, 1, 2, 5].map((n) => gibZahlEin(rechnen, st, 4, n).hilfe)).toEqual(["Eins.", "Zwei.", "Es ist 6.", "Es ist 6."]);
    expect(gibZahlEin(rechnen, st, 4, 0).stand).toBe(st);
    const fertig = gibZahlEin(rechnen, st, 6, 2);
    expect(fertig.hilfe).toBeUndefined();
    expect(fertig.stand.zustand).toMatchObject({ seite: "ende", buchstaben: ["A"] });
    expect(fertig.stand.rechnen).toEqual({ a: 2 });
    expect(fertig.stand.beendet).toBeTypeOf("string");
  });

  test("V26: Kapitel-Sprung leert Zustand, behält Statistik", () => {
    let st = neuesSpiel(story);
    st = waehleAntwort(story, st, story.seiten.a!.wahl[1]!).stand;
    st = merkeNachgefragt(merkeNachgefragt(st, "Rabe"), "rabe");
    const sprung = springeZuKapitel(story, st, 1);
    expect(sprung.zustand).toEqual({ seite: "a", flags: [], inventar: [], buchstaben: [] });
    expect(sprung.gelesenWoerter).toBe(st.gelesenWoerter);
    expect(sprung.nachgefragt).toEqual({ rabe: 2 });
  });
});
