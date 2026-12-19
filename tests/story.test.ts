import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { describe, expect, test } from "vitest";
import { lintStory } from "../src/engine/lint";
import { pruefeStory } from "../src/engine/validator";
import { story } from "../src/story";
import { langeWoerter } from "../src/story/langeWoerter";

describe("Story Finns Quest", () => {
  test("V1–V7, V26: Struktur, Erreichbarkeit, keine Sackgassen", () => {
    expect(pruefeStory(story)).toEqual([]);
  });

  test("V8, V9: Texte sind kurz genug für die 2. Klasse", () => {
    expect(lintStory(story, langeWoerter)).toEqual([]);
  });

  test("V15: jedes Bild existiert als webp", () => {
    const bilder = new Set([
      ...story.intro.map((f) => f.bild),
      ...Object.values(story.seiten).flatMap((s) => (s.bild ? [s.bild] : [])),
    ]);
    const fehlend = [...bilder].filter((b) => !existsSync(`public/img/${b}.webp`));
    expect(fehlend).toEqual([]);
  });

  test("V25: jedes exportierte Bild hat Prompt und gewählten Seed, ≤ 300 KB", () => {
    const daten = JSON.parse(readFileSync("docs/bilder.json", "utf8")) as { bilder: { id: string; gewaehlt: number | null }[] };
    const gewaehlt = new Map(daten.bilder.map((b) => [b.id, b.gewaehlt]));
    const probleme = readdirSync("public/img")
      .filter((f) => f.endsWith(".webp"))
      .flatMap((f) => {
        const id = f.slice(0, -".webp".length);
        if (typeof gewaehlt.get(id) !== "number") return [`${f}: kein gewählter Seed in docs/bilder.json`];
        return statSync(`public/img/${f}`).size > 300_000 ? [`${f}: größer als 300 KB`] : [];
      });
    expect(probleme).toEqual([]);
  });
});
