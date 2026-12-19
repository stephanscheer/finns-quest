import type { Spielstand } from "../engine/speicher";
import { story } from "../story";
import { dauer, el } from "./dom";

/** Abschluss-Urkunde (T19), druckbar. */
export function urkunde(stand: Spielstand, name: string, zurueck: () => void): HTMLElement {
  const alle = stand.zustand.buchstaben.length === story.zauberwort.length;
  const datum = new Date(stand.beendet ?? Date.now()).toLocaleDateString("de-DE", { day: "numeric", month: "long", year: "numeric" });
  return el(
    "div",
    { class: "urkunde-seite" },
    el(
      "article",
      { class: "urkunde" },
      el("p", { class: "urkunde-kopf" }, "Urkunde"),
      el("h1", {}, name),
      el("p", {}, "hat das Land Lesanien gerettet und dem Kobold Krakel das Lesen gezeigt."),
      alle ? el("p", { class: "orden" }, "★ Meister-Leser: alle 7 goldenen Buchstaben selbst gefunden ★") : null,
      el(
        "dl",
        { class: "statistik" },
        el("dt", {}, "Gelesene Wörter"),
        el("dd", {}, String(stand.gelesenWoerter)),
        el("dt", {}, "Lesezeit"),
        el("dd", {}, dauer(stand.spielzeitSek)),
        el("dt", {}, "Goldene Buchstaben"),
        el("dd", {}, `${stand.zustand.buchstaben.length} von ${story.zauberwort.length}`),
      ),
      el("p", { class: "datum" }, datum),
      el("p", { class: "unterschrift" }, "Rufus, Rabe und Reisebegleiter"),
    ),
    el(
      "div",
      { class: "knopfreihe nicht-drucken" },
      el("button", { class: "knopf", onclick: () => window.print() }, "Drucken"),
      el("button", { class: "knopf", onclick: zurueck }, "Zum Start"),
    ),
  );
}
