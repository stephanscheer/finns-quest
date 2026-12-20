import { describe, expect, test } from "vitest";
import { ladeEinstellungen, ladeSpielstand, speichereSpielstand, STANDARD_EINSTELLUNGEN, type Ablage } from "../src/engine/speicher";
import { neuesSpiel } from "../src/engine/spiel";
import { teil1 as story } from "../src/story/teil1";

function ablage(start: Record<string, string> = {}): Ablage & { daten: Record<string, string> } {
  const daten = { ...start };
  return {
    daten,
    getItem: (k) => daten[k] ?? null,
    setItem: (k, v) => void (daten[k] = v),
    removeItem: (k) => void delete daten[k],
  };
}

const ids = new Set(Object.keys(story.seiten));
const KEY = story.speicher;

describe("Speicher", () => {
  test("V12: gespeicherter Stand kommt unverändert zurück", () => {
    const a = ablage();
    const stand = { ...neuesSpiel(story), spielzeitSek: 42, nachgefragt: { rabe: 1 } };
    speichereSpielstand(a, KEY, stand);
    expect(ladeSpielstand(a, KEY, ids)).toEqual({ status: "ok", stand });
  });

  test("leer → status leer", () => {
    expect(ladeSpielstand(ablage(), KEY, ids)).toEqual({ status: "leer" });
  });

  test.each([
    ["kaputtes JSON", "{nicht json"],
    ["falsche Version", JSON.stringify({ ...neuesSpiel(story), v: 2 })],
    ["unbekannte Seite", JSON.stringify({ ...neuesSpiel(story), zustand: { seite: "weg", flags: [], inventar: [], buchstaben: [] } })],
    ["null", "null"],
  ])("V13: %s → unlesbar, kein Absturz", (_, roh) => {
    expect(ladeSpielstand(ablage({ [KEY]: roh }), KEY, ids)).toEqual({ status: "unlesbar" });
  });

  test("Einstellungen: Standard bei kaputtem JSON, Teilwerte werden ergänzt", () => {
    expect(ladeEinstellungen(ablage({ "finns-quest.settings.v1": "{{" }))).toEqual(STANDARD_EINSTELLUNGEN);
    expect(ladeEinstellungen(ablage({ "finns-quest.settings.v1": '{"silbenFarben":false}' }))).toEqual({
      ...STANDARD_EINSTELLUNGEN,
      silbenFarben: false,
    });
  });
});
