import {
  ladeEinstellungen,
  ladeSpielstand,
  loescheSpielstand,
  speichereEinstellungen,
  speichereSpielstand,
  type Ablage,
  type Einstellungen,
  type Spielstand,
} from "../engine/speicher";
import { introBeendet, merkeNachgefragt, neuesSpiel, springeZuKapitel, waehleAntwort } from "../engine/spiel";
import { woerter } from "../engine/text";
import { seiteVon, sichtbareWahlen } from "../engine/zustand";
import { story, TITELBILD } from "../story";
import type { Wahl } from "../story/types";
import { el, frage, mische, textKnoten } from "./dom";
import { elternMenue } from "./eltern";
import { ladeSilben } from "./silben";
import { urkunde } from "./urkunde";
import { sprich, vorlesenMoeglich } from "./vorlesen";

/** V18: Antworten erscheinen erst, wenn Zeit zum Lesen war. */
const WAHL_VERZOEGERUNG_MS = 2000;
const ELTERN_HALTEN_MS = 3000;
const SPEICHERN_ALLE_SEK = 15;

const SEITEN_IDS: ReadonlySet<string> = new Set(Object.keys(story.seiten));
const INTRO_WOERTER = story.intro.reduce((n, f) => n + f.text.reduce((m, a) => m + woerter(a).length, 0), 0);

/** Erstes Bild je Kapitel: Ersatz, wenn nach dem Laden die aktuelle Seite kein eigenes Bild hat. */
const KAPITEL_BILD = new Map<number, { bild: string; alt: string }>();
for (const s of Object.values(story.seiten)) {
  if (s.bild && !KAPITEL_BILD.has(s.kapitel)) KAPITEL_BILD.set(s.kapitel, { bild: s.bild, alt: s.bildAlt ?? "" });
}

export class App {
  private stand: Spielstand | null = null;
  private unlesbar = false;
  private e: Einstellungen;
  private silben: ((w: string) => string[]) | null = null;
  /** Seiten ohne eigenes Bild zeigen das zuletzt gesehene weiter. */
  private bild: { bild: string; alt: string } | null = null;
  private reihenfolge: Wahl[] = [];
  private hinweis: string | null = null;
  private falsch = new Set<Wahl>();
  private spielt = false;
  private wahlTimer: number | undefined;
  private neuZeichnen: () => void = () => this.zeigeStart();

  constructor(
    private readonly root: HTMLElement,
    private readonly ablage: Ablage,
  ) {
    this.e = ladeEinstellungen(ablage);
    const geladen = ladeSpielstand(ablage, SEITEN_IDS);
    if (geladen.status === "ok") this.stand = geladen.stand;
    this.unlesbar = geladen.status === "unlesbar";
    document.documentElement.dataset.schrift = this.e.schriftGroesse;
    setInterval(() => this.tick(), 1000);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) this.speichere();
    });
  }

  async start(): Promise<void> {
    if (this.e.silbenFarben) this.silben = await ladeSilben();
    this.zeigeStart();
  }

  // ── Speichern & Zeit ───────────────────────────────────────────────

  private speichere(): void {
    if (this.stand) speichereSpielstand(this.ablage, this.stand);
  }

  private tick(): void {
    if (!this.spielt || !this.stand || document.hidden) return;
    this.stand = { ...this.stand, spielzeitSek: this.stand.spielzeitSek + 1 };
    if (this.stand.spielzeitSek % SPEICHERN_ALLE_SEK === 0) this.speichere();
  }

  // ── Bausteine ──────────────────────────────────────────────────────

  private text(t: string, tippbar = true): DocumentFragment {
    return textKnoten(t, { silben: this.silben, tippbar: tippbar && this.e.wortVorlesen });
  }

  private absaetze(texte: string[]): HTMLElement {
    const div = el("div", { class: "text" }, ...texte.map((a) => el("p", {}, this.text(a))));
    div.addEventListener("click", (ev) => this.wortGetippt(ev));
    return div;
  }

  private wortGetippt(ev: Event): void {
    const span = (ev.target as HTMLElement).closest<HTMLElement>(".tippbar");
    const wort = span?.dataset.wort;
    if (!span || !wort || !this.e.wortVorlesen || !vorlesenMoeglich()) return;
    sprich(wort);
    span.classList.remove("gesprochen");
    void span.offsetWidth; // Animation neu starten
    span.classList.add("gesprochen");
    if (this.stand) {
      this.stand = merkeNachgefragt(this.stand, wort);
      this.speichere();
    }
  }

  private bildFigur(): HTMLElement | null {
    if (!this.bild) return null;
    const src = `img/${this.bild.bild}.webp`;
    const fig = el("figure", { class: "bild" });
    // Ganzes Bild zeigen (contain); dahinter dieselbe Datei unscharf als Füllung.
    // V15: fehlt die Datei, verschwindet das Bild und der Text bleibt nutzbar.
    fig.append(
      el("img", { class: "hinter", src, alt: "", "aria-hidden": "true" }),
      el("img", { class: "vorne", src, alt: this.bild.alt, onerror: () => fig.classList.add("fehlt") }),
    );
    return fig;
  }

  private zahnrad(): HTMLElement {
    let timer: number | undefined;
    const knopf = el(
      "button",
      { class: "zahnrad", "aria-label": "Eltern-Menü: 3 Sekunden gedrückt halten" },
      el("span", { class: "ring" }),
      "⚙",
    );
    const los = () => {
      clearTimeout(timer);
      knopf.classList.remove("haelt");
    };
    knopf.addEventListener("pointerdown", () => {
      knopf.classList.add("haelt");
      timer = window.setTimeout(() => {
        los();
        this.oeffneEltern();
      }, ELTERN_HALTEN_MS);
    });
    for (const ev of ["pointerup", "pointerleave", "pointercancel"]) knopf.addEventListener(ev, los);
    knopf.addEventListener("contextmenu", (ev) => ev.preventDefault());
    return knopf;
  }

  private leiste(kapitel: number): HTMLElement {
    const z = this.stand!.zustand;
    const k = story.kapitel.find((x) => x.nr === kapitel);
    return el(
      "header",
      { class: "leiste" },
      el(
        "div",
        { class: "buchstaben", "aria-label": "Gefundene Buchstaben" },
        ...story.zauberwort.map((b) =>
          el("span", { class: z.buchstaben.includes(b.id) ? "slot voll" : "slot", "data-id": b.id }, z.buchstaben.includes(b.id) ? b.zeichen : ""),
        ),
      ),
      el("div", { class: "kapitelname" }, k ? `Kapitel ${k.nr}: ${k.titel}` : ""),
      el("button", { class: "knopf klein", onclick: () => this.zeigeRucksack() }, "Rucksack"),
      this.zahnrad(),
    );
  }

  private wahlenBlock(knoepfe: HTMLElement[]): HTMLElement {
    const block = el("div", { class: "wahlen wartet" }, ...knoepfe);
    clearTimeout(this.wahlTimer);
    this.wahlTimer = window.setTimeout(() => block.classList.remove("wartet"), WAHL_VERZOEGERUNG_MS);
    return block;
  }

  private ansicht(kapitel: number | null, tafelInhalt: (HTMLElement | null)[]): void {
    const fig = this.bildFigur();
    const tafel = el("section", { class: "tafel" }, ...tafelInhalt);
    this.root.replaceChildren(
      el(
        "div",
        { class: fig ? "seite" : "seite ohne-bild" },
        kapitel !== null ? this.leiste(kapitel) : null,
        el("main", { class: "inhalt" }, fig, tafel),
      ),
    );
  }

  // ── Bildschirme ────────────────────────────────────────────────────

  private zeigeStart(): void {
    this.spielt = false;
    this.neuZeichnen = () => this.zeigeStart();
    const knoepfe: HTMLElement[] = [];
    if (this.unlesbar) {
      knoepfe.push(el("p", { class: "warnung" }, "Spielstand unlesbar. Starte ein neues Spiel."));
    }
    if (this.stand && !this.stand.beendet) {
      knoepfe.push(el("button", { class: "knopf gross", onclick: () => this.weiterspielen() }, "Weiterspielen"));
    }
    if (this.stand?.beendet) {
      knoepfe.push(el("button", { class: "knopf gross", onclick: () => this.zeigeUrkunde() }, "Urkunde ansehen"));
    }
    knoepfe.push(el("button", { class: "knopf gross", onclick: () => void this.neuesSpiel() }, "Neues Spiel"));
    this.root.replaceChildren(
      el(
        "div",
        { class: "start" },
        el("img", { class: "start-bild", src: `img/${TITELBILD}.webp`, alt: "", onerror: (ev: Event) => (ev.target as HTMLElement).remove() }),
        el(
          "div",
          { class: "start-inhalt" },
          el("h1", {}, story.titel),
          el("p", { class: "untertitel" }, "Das Land der verlorenen Buchstaben"),
          el("div", { class: "start-knoepfe" }, ...knoepfe),
        ),
        el("div", { class: "ecke" }, this.zahnrad()),
        el("a", { class: "eltern-link", href: "eltern.html" }, "Für Eltern: Anleitung"),
      ),
    );
  }

  private async neuesSpiel(): Promise<void> {
    if (this.stand && !(await frage("Wirklich neu anfangen? Der alte Spielstand wird gelöscht.", "Ja, neu anfangen", "Nein"))) {
      return;
    }
    this.stand = neuesSpiel(story);
    this.unlesbar = false;
    this.bild = null;
    this.speichere();
    this.zeigeIntro(0);
  }

  private weiterspielen(): void {
    if (!this.stand!.introFertig) this.zeigeIntro(0);
    else this.zeigeSeite(true);
  }

  private zeigeIntro(i: number): void {
    this.spielt = true;
    this.neuZeichnen = () => this.zeigeIntro(i);
    const folie = story.intro[i]!;
    this.bild = { bild: folie.bild, alt: folie.bildAlt };
    const letzte = i === story.intro.length - 1;
    const knopf = el(
      "button",
      {
        class: "wahl",
        onclick: () => {
          if (!letzte) return this.zeigeIntro(i + 1);
          this.stand = introBeendet(this.stand!, INTRO_WOERTER);
          this.speichere();
          this.zeigeSeite(true);
        },
      },
      this.text(letzte ? "Los geht's!" : "Weiter", false),
    );
    this.ansicht(null, [this.absaetze(folie.text), this.wahlenBlock([knopf])]);
  }

  private zeigeSeite(neu: boolean): void {
    this.spielt = true;
    this.neuZeichnen = () => this.zeigeSeite(false);
    const st = this.stand!;
    const seite = seiteVon(story, st.zustand.seite);
    if (neu) {
      const sichtbar = sichtbareWahlen(seite, st.zustand);
      this.reihenfolge = this.e.zufallsReihenfolge ? mische(sichtbar) : sichtbar; // V11
      this.hinweis = null;
      this.falsch.clear();
    }
    if (seite.bild) this.bild = { bild: seite.bild, alt: seite.bildAlt ?? "" };
    else this.bild ??= KAPITEL_BILD.get(seite.kapitel) ?? null;

    const kapitelStart = story.kapitel.find((k) => k.start === seite.id);
    const hinweis = el("div", { class: "hinweis", role: "status" });
    if (this.hinweis) hinweis.append(this.text(this.hinweis));
    hinweis.addEventListener("click", (ev) => this.wortGetippt(ev));

    const knoepfe = seite.ende
      ? [el("button", { class: "wahl", onclick: () => this.zeigeUrkunde() }, this.text("Zur Urkunde", false))]
      : this.reihenfolge.map((w) => {
          const b = el("button", { class: "wahl" }, this.text(w.text, false));
          b.disabled = this.falsch.has(w);
          b.addEventListener("click", () => this.waehle(w, b, hinweis));
          return b;
        });

    this.ansicht(seite.kapitel, [
      kapitelStart ? el("div", { class: "kapitel-banner" }, `Kapitel ${kapitelStart.nr}`, el("strong", {}, kapitelStart.titel)) : null,
      this.absaetze(seite.text),
      hinweis,
      this.wahlenBlock(knoepfe),
    ]);
  }

  private waehle(w: Wahl, knopf: HTMLButtonElement, hinweisBox: HTMLElement): void {
    const vorher = this.stand!.zustand.buchstaben;
    const r = waehleAntwort(story, this.stand!, w);
    if (r.hinweis !== undefined) {
      this.hinweis = r.hinweis;
      this.falsch.add(w);
      knopf.disabled = true;
      hinweisBox.replaceChildren(this.text(r.hinweis));
      hinweisBox.classList.remove("neu");
      void hinweisBox.offsetWidth;
      hinweisBox.classList.add("neu");
      return;
    }
    this.stand = r.stand;
    this.speichere(); // V12
    this.zeigeSeite(true);
    const neu = story.zauberwort.filter((b) => r.stand.zustand.buchstaben.includes(b.id) && !vorher.includes(b.id));
    for (const b of neu) this.feiere(b.id, b.zeichen);
  }

  private feiere(id: string, zeichen: string): void {
    this.root.querySelector(`.slot[data-id="${id}"]`)?.classList.add("neu");
    const toast = el("div", { class: "toast" }, `Du hast ein ${zeichen} gefunden!`);
    document.body.append(toast);
    setTimeout(() => toast.remove(), 3500);
  }

  private zeigeRucksack(): void {
    const z = this.stand!.zustand;
    const dinge = story.gegenstaende.filter((g) => z.inventar.includes(g.id));
    const overlay: HTMLDivElement = el(
      "div",
      { class: "overlay", onclick: (ev: Event) => ev.target === overlay && overlay.remove() },
      el(
        "div",
        { class: "dialog" },
        el("h2", {}, "Dein Rucksack"),
        dinge.length ? el("ul", { class: "rucksack-liste" }, ...dinge.map((g) => el("li", {}, g.name))) : el("p", {}, "Der Rucksack ist leer."),
        el("p", {}, `Goldene Buchstaben: ${z.buchstaben.length} von ${story.zauberwort.length}`),
        el("div", { class: "knopfreihe" }, el("button", { class: "knopf", onclick: () => overlay.remove() }, "Zumachen")),
      ),
    );
    document.body.append(overlay);
  }

  private zeigeUrkunde(): void {
    this.spielt = false;
    this.neuZeichnen = () => this.zeigeUrkunde();
    this.root.replaceChildren(urkunde(this.stand!, this.e.name, () => this.zeigeStart()));
  }

  private oeffneEltern(): void {
    const menue = elternMenue(this.stand, this.e, vorlesenMoeglich(), {
      einstellungen: async (neu) => {
        this.e = neu;
        speichereEinstellungen(this.ablage, neu);
        document.documentElement.dataset.schrift = neu.schriftGroesse;
        this.silben = neu.silbenFarben ? await ladeSilben() : null;
        this.neuZeichnen();
      },
      kapitel: (nr) => {
        this.stand = springeZuKapitel(story, this.stand ?? neuesSpiel(story), nr);
        this.bild = null;
        this.speichere();
        menue.remove();
        this.zeigeSeite(true);
      },
      loeschen: () => {
        loescheSpielstand(this.ablage);
        this.stand = null;
        this.unlesbar = false;
        menue.remove();
        this.zeigeStart();
      },
      schliessen: () => menue.remove(),
    });
    document.body.append(menue);
  }
}
