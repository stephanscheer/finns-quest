import type { Einstellungen, Spielstand } from "../engine/speicher";
import type { Story } from "../story/types";
import { dauer, el, frage } from "./dom";

export type ElternAktionen = {
  einstellungen: (e: Einstellungen) => void;
  kapitel: (story: Story, nr: number) => void;
  loeschen: (story: Story) => void;
  schliessen: () => void;
};

export type AbenteuerStand = { story: Story; stand: Spielstand | null };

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

function statistik(story: Story, stand: Spielstand): HTMLElement {
  const aufgaben = Object.values(story.seiten).filter((s) => s.eingabe).length;
  const geloest = Object.values(stand.rechnen ?? {});
  const zeilen: [string, string][] = [
    ["Gelesene Wörter", String(stand.gelesenWoerter)],
    ["Spielzeit", dauer(stand.spielzeitSek)],
    ["Seiten gesehen", `${stand.besucht.length} von ${Object.keys(story.seiten).length}`],
    [story.sammlung, `${stand.zustand.buchstaben.length} von ${story.zauberwort.length}`],
  ];
  if (aufgaben > 0) {
    const ersterVersuch = geloest.filter((f) => f === 0).length;
    zeilen.push(["Rechenaufgaben", `${geloest.length} gelöst, ${ersterVersuch} davon im 1. Versuch`]);
  }
  zeilen.push(["Gerade bei", stand.beendet ? "Geschafft" : `Kapitel ${story.seiten[stand.zustand.seite]?.kapitel ?? "?"}`]);
  return el("dl", { class: "statistik" }, ...zeilen.flatMap(([k, v]) => [el("dt", {}, k), el("dd", {}, v)]));
}

/** Abschnitt je Abenteuer: Statistik, nachgefragte Wörter (V27), Kapitel-Sprung, Löschen. */
function abschnitt({ story, stand }: AbenteuerStand, a: ElternAktionen): HTMLElement {
  const gefragt = Object.entries(stand?.nachgefragt ?? {}).sort((x, y) => y[1] - x[1]);
  return el(
    "section",
    { class: "eltern-abenteuer" },
    el("h3", {}, `Teil ${story.teil}: ${story.titel}`),
    stand ? statistik(story, stand) : el("p", {}, "Noch kein Spielstand."),
    el("h4", {}, "Diese Wörter ließ er sich vorlesen"),
    gefragt.length
      ? el("ul", { class: "nachgefragt" }, ...gefragt.map(([w, n]) => el("li", {}, w, el("span", {}, `${n}×`))))
      : el("p", {}, "Noch keine Wörter vorlesen lassen."),
    el("h4", {}, "Kapitel springen"),
    el("p", { class: "klein" }, "Startet das Kapitel neu. Gesammelte Schätze und Gegenstände gehen dabei verloren."),
    el(
      "div",
      { class: "knopfreihe umbruch" },
      ...story.kapitel.map((k) =>
        el(
          "button",
          {
            class: "knopf",
            onclick: async () => {
              if (await frage(`Zu Kapitel ${k.nr} „${k.titel}“ springen?`, "Springen", "Abbrechen")) a.kapitel(story, k.nr);
            },
          },
          `${k.nr}. ${k.titel}`,
        ),
      ),
    ),
    stand
      ? el(
          "div",
          { class: "knopfreihe umbruch" },
          el(
            "button",
            {
              class: "knopf gefahr",
              onclick: async () => {
                if (await frage(`Spielstand von Teil ${story.teil} wirklich löschen? Das kann man nicht rückgängig machen.`, "Löschen", "Abbrechen")) {
                  a.loeschen(story);
                }
              },
            },
            "Spielstand löschen",
          ),
        )
      : null,
  );
}

/** Eltern-Menü: Einstellungen, dann je Abenteuer Fortschritt und Verwaltung. */
export function elternMenue(staende: AbenteuerStand[], e: Einstellungen, stimmeDa: boolean, a: ElternAktionen): HTMLElement {
  let aktuell = { ...e };
  const setze = (teil: Partial<Einstellungen>) => {
    aktuell = { ...aktuell, ...teil };
    a.einstellungen(aktuell);
  };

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

  return el(
    "div",
    { class: "overlay eltern" },
    el(
      "div",
      { class: "dialog breit" },
      el("div", { class: "dialog-kopf" }, el("h2", {}, "Eltern-Menü"), el("button", { class: "knopf", onclick: () => a.schliessen() }, "Schließen")),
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
      ...staende.map((x) => abschnitt(x, a)),
      el("div", { class: "knopfreihe" }, el("button", { class: "knopf", onclick: () => a.schliessen() }, "Schließen")),
    ),
  );
}
