import { describe, expect, test } from "vitest";
import {
  ladeEinstellungen,
  ladeSpielstand,
  SPIELSTAND_KEY,
  speichereSpielstand,
  STANDARD_EINSTELLUNGEN,
  type Ablage,
} from "../src/engine/speicher";
import { neuesSpiel } from "../src/engine/spiel";
import { story } from "../src/story";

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

describe("Speicher", () => {
  test("V12: gespeicherter Stand kommt unverändert zurück", () => {
    const a = ablage();
    const stand = { ...neuesSpiel(story), spielzeitSek: 42, nachgefragt: { rabe: 1 } };
    speichereSpielstand(a, stand);
    expect(ladeSpielstand(a, ids)).toEqual({ status: "ok", stand });
  });

  test("leer → status leer", () => {
    expect(ladeSpielstand(ablage(), ids)).toEqual({ status: "leer" });
  });

  test.each([
    ["kaputtes JSON", "{nicht json"],
    ["falsche Version", JSON.stringify({ ...neuesSpiel(story), v: 2 })],
    ["unbekannte Seite", JSON.stringify({ ...neuesSpiel(story), zustand: { seite: "weg", flags: [], inventar: [], buchstaben: [] } })],
    ["null", "null"],
  ])("V13: %s → unlesbar, kein Absturz", (_, roh) => {
    expect(ladeSpielstand(ablage({ [SPIELSTAND_KEY]: roh }), ids)).toEqual({ status: "unlesbar" });
  });

  test("Einstellungen: Standard bei kaputtem JSON, Teilwerte werden ergänzt", () => {
    expect(ladeEinstellungen(ablage({ "finns-quest.settings.v1": "{{" }))).toEqual(STANDARD_EINSTELLUNGEN);
    expect(ladeEinstellungen(ablage({ "finns-quest.settings.v1": '{"silbenFarben":true}' }))).toEqual({
      ...STANDARD_EINSTELLUNGEN,
      silbenFarben: true,
    });
  });
});
