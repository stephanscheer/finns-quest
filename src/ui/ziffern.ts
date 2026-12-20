import { el } from "./dom";

const MAX_STELLEN = 3;

/**
 * Ziffernblock für Rechenaufgaben: Anzeige + Tasten 0–9, Löschen, Prüfen.
 * `pruefen` bekommt die Zahl; gibt es `true` zurück (falsch), wird die Anzeige geleert.
 */
export function ziffernblock(einheit: string | undefined, pruefen: (wert: number) => boolean): HTMLElement {
  let wert = "";
  const anzeige = el("output", { class: "ziffern-anzeige", "aria-live": "polite" });
  const ok = el("button", { class: "taste ok", "aria-label": "Prüfen" }, "Prüfen");

  const zeige = () => {
    anzeige.textContent = wert || "?";
    anzeige.classList.toggle("leer", wert === "");
    ok.disabled = wert === "";
  };
  const tippe = (z: string) => {
    if (wert.length >= MAX_STELLEN) return;
    wert = wert === "0" ? z : wert + z;
    zeige();
  };

  const ziffern = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"].map((z) =>
    el("button", { class: "taste", onclick: () => tippe(z) }, z),
  );
  const loeschen = el(
    "button",
    {
      class: "taste loeschen",
      "aria-label": "Löschen",
      onclick: () => {
        wert = wert.slice(0, -1);
        zeige();
      },
    },
    "⌫",
  );
  ok.addEventListener("click", () => {
    if (wert === "") return;
    if (pruefen(Number(wert))) {
      wert = "";
      zeige();
    }
  });
  zeige();

  return el(
    "div",
    { class: "ziffernblock" },
    el("div", { class: "ziffern-zeile" }, anzeige, einheit ? el("span", { class: "ziffern-einheit" }, einheit) : null),
    el("div", { class: "tasten" }, ...ziffern.slice(0, 5), loeschen, ...ziffern.slice(5), ok),
  );
}
