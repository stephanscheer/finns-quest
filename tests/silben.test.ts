import { describe, expect, test } from "vitest";
import { ladeSilben } from "../src/ui/silben";

describe("Silben", () => {
  test.each([
    ["Abenteuer", ["A", "ben", "teu", "er"]],
    ["Oma", ["O", "ma"]],
    ["Ufer", ["U", "fer"]],
    ["Eule", ["Eu", "le"]],
    ["Laterne", ["La", "ter", "ne"]],
    ["Buchstabendieb", ["Buch", "sta", "ben", "dieb"]],
    ["Asche", ["A", "sche"]],
    ["Ende", ["En", "de"]],
    ["ich", ["ich"]],
  ])("%s → %j", async (wort, erwartet) => {
    const silben = await ladeSilben();
    expect(silben(wort)).toEqual(erwartet);
  });
});
