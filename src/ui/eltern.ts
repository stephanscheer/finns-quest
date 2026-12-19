import type { Einstellungen, Spielstand } from "../engine/speicher";
import { story } from "../story";
import { dauer, el, frage } from "./dom";

export type ElternAktionen = {
  einstellungen: (e: Einstellungen) => void;
  kapitel: (nr: number) => void;
  loeschen: () => void;
  schliessen: () => void;
};

const GROESSEN: [Einstellungen["schriftGroesse"], string][] = [
  ["normal", "Normal"],
  ["gross", "Groß"],
  ["riesig", "Sehr groß"],
];

function schalter(titel: string, an: boolean, aendern: (an: boolean) => void, notiz?: string): HTMLElement {
  const box = el("input", { type: "checkbox" });
  box.checked = an;
  box.addEventListener("change", () => aendern(box.checked));
  return el("label", { class: "schalter" }, box, el("span", {}, titel), notiz ? el("small", {}, notiz) : null);
}

/** Eltern-Menü: Statistik, nachgefragte Wörter (V27), Einstellungen, Kapitel-Sprung, Löschen. */
export function elternMenue(stand: Spielstand | null, e: Einstellungen, stimmeDa: boolean, a: ElternAktionen): HTMLElement {
  let aktuell = { ...e };
  const setze = (teil: Partial<Einstellungen>) => {
    aktuell = { ...aktuell, ...teil };
    a.einstellungen(aktuell);
  };

  const statistik = stand
    ? el(
        "dl",
        { class: "statistik" },
        el("dt", {}, "Gelesene Wörter"),
        el("dd", {}, String(stand.gelesenWoerter)),
        el("dt", {}, "Spielzeit"),
        el("dd", {}, dauer(stand.spielzeitSek)),
        el("dt", {}, "Seiten gesehen"),
        el("dd", {}, `${stand.besucht.length} von ${Object.keys(story.seiten).length}`),
        el("dt", {}, "Buchstaben"),
        el("dd", {}, `${stand.zustand.buchstaben.length} von ${story.zauberwort.length}`),
        el("dt", {}, "Gerade bei"),
        el("dd", {}, `Kapitel ${story.seiten[stand.zustand.seite]?.kapitel ?? "?"}`),
      )
    : el("p", {}, "Noch kein Spielstand.");

  const gefragt = Object.entries(stand?.nachgefragt ?? {}).sort((x, y) => y[1] - x[1]);
  const woerterListe = gefragt.length
    ? el("ul", { class: "nachgefragt" }, ...gefragt.map(([w, n]) => el("li", {}, w, el("span", {}, `${n}×`))))
    : el("p", {}, "Noch keine Wörter vorlesen lassen.");

  const name = el("input", { type: "text", value: e.name, maxlength: "30" });
  name.addEventListener("change", () => setze({ name: name.value.trim() || "Finn" }));

  const groesse = el(
    "div",
    { class: "auswahl" },
    ...GROESSEN.map(([wert, titel]) => {
      const r = el("input", { type: "radio", name: "schrift", value: wert });
      r.checked = e.schriftGroesse === wert;
      r.addEventListener("change", () => setze({ schriftGroesse: wert }));
      return el("label", {}, r, titel);
    }),
  );

  const menue = el(
    "div",
    { class: "overlay eltern" },
    el(
      "div",
      { class: "dialog breit" },
      el("h2", {}, "Eltern-Menü"),
      el("h3", {}, "Fortschritt"),
      statistik,
      el("h3", {}, "Diese Wörter ließ er sich vorlesen"),
      woerterListe,
      el("h3", {}, "Einstellungen"),
      el("label", { class: "feld" }, el("span", {}, "Name auf der Urkunde"), name),
      el("div", { class: "feld" }, el("span", {}, "Schriftgröße"), groesse),
      schalter("Silben farbig (blau/rot)", e.silbenFarben, (an) => setze({ silbenFarben: an })),
      schalter(
        "Wort antippen → wird vorgelesen",
        e.wortVorlesen,
        (an) => setze({ wortVorlesen: an }),
        stimmeDa ? undefined : "Keine deutsche Stimme gefunden: Android → Einstellungen → Text-in-Sprache → Deutsch installieren.",
      ),
      schalter("Antworten mischen", e.zufallsReihenfolge, (an) => setze({ zufallsReihenfolge: an })),
      el("h3", {}, "Kapitel springen"),
      el("p", { class: "klein" }, "Startet das Kapitel neu. Gesammelte Buchstaben und Gegenstände gehen dabei verloren."),
      el(
        "div",
        { class: "knopfreihe umbruch" },
        ...story.kapitel.map((k) =>
          el(
            "button",
            {
              class: "knopf",
              onclick: async () => {
                if (await frage(`Zu Kapitel ${k.nr} „${k.titel}“ springen?`, "Springen", "Abbrechen")) a.kapitel(k.nr);
              },
            },
            `${k.nr}. ${k.titel}`,
          ),
        ),
      ),
      el("h3", {}, "Spielstand"),
      el(
        "div",
        { class: "knopfreihe" },
        el(
          "button",
          {
            class: "knopf gefahr",
            onclick: async () => {
              if (await frage("Spielstand wirklich löschen? Das kann man nicht rückgängig machen.", "Löschen", "Abbrechen")) a.loeschen();
            },
          },
          "Spielstand löschen",
        ),
        el("button", { class: "knopf", onclick: () => a.schliessen() }, "Schließen"),
      ),
    ),
  );
  return menue;
}
