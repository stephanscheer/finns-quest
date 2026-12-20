import type { Spielstand } from "../engine/speicher";
import type { Story } from "../story/types";
import { dauer, el } from "./dom";

/** Abschluss-Urkunde (T19), druckbar. */
export function urkunde(story: Story, stand: Spielstand, name: string, zurueck: () => void): HTMLElement {
  const alle = stand.zustand.buchstaben.length === story.zauberwort.length;
  const aufgaben = Object.values(story.seiten).filter((s) => s.eingabe).length;
  const geloest = Object.keys(stand.rechnen ?? {}).length;
  const datum = new Date(stand.beendet ?? Date.now()).toLocaleDateString("de-DE", { day: "numeric", month: "long", year: "numeric" });
  return el(
    "div",
    { class: "urkunde-seite" },
    el(
      "article",
      { class: "urkunde" },
      // Zwei Gruppen: untereinander im Normalfall, nebeneinander auf flachen Querformat-Bildschirmen.
      el(
        "div",
        { class: "urkunde-teil" },
        el("p", { class: "urkunde-kopf" }, "Urkunde"),
        el("h1", {}, name),
        el("p", {}, story.urkunde.text),
        alle ? el("p", { class: "orden" }, story.urkunde.orden) : null,
      ),
      el(
        "div",
        { class: "urkunde-teil" },
        el(
          "dl",
          { class: "statistik" },
          el("dt", {}, "Gelesene Wörter"),
          el("dd", {}, String(stand.gelesenWoerter)),
          aufgaben > 0 ? el("dt", {}, "Rechenaufgaben gelöst") : null,
          aufgaben > 0 ? el("dd", {}, String(geloest)) : null,
          el("dt", {}, "Spielzeit"),
          el("dd", {}, dauer(stand.spielzeitSek)),
          el("dt", {}, story.sammlung),
          el("dd", {}, `${stand.zustand.buchstaben.length} von ${story.zauberwort.length}`),
        ),
        el("p", { class: "datum" }, datum),
        el("p", { class: "unterschrift" }, story.urkunde.unterschrift),
      ),
    ),
    el(
      "div",
      { class: "knopfreihe nicht-drucken" },
      el("button", { class: "knopf", onclick: () => window.print() }, "Drucken"),
      el("button", { class: "knopf", onclick: zurueck }, "Zum Start"),
    ),
  );
}
