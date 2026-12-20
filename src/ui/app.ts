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
import { gibZahlEin, introBeendet, merkeNachgefragt, neuesSpiel, springeZuKapitel, waehleAntwort } from "../engine/spiel";
import { woerter } from "../engine/text";
import { seiteVon, sichtbareWahlen } from "../engine/zustand";
import { abenteuer } from "../story";
import type { Seite, Story, Wahl } from "../story/types";
import { el, frage, mische, textKnoten } from "./dom";
import { elternMenue } from "./eltern";
import { ladeSilben } from "./silben";
import { uhrBild } from "./uhr";
import { urkunde } from "./urkunde";
import { sprich, vorlesenMoeglich } from "./vorlesen";
import { ziffernblock } from "./ziffern";

/** V18: Antworten erscheinen erst, wenn Zeit zum Lesen war. */
const WAHL_VERZOEGERUNG_MS = 2000;
const ELTERN_HALTEN_MS = 3000;
const SPEICHERN_ALLE_SEK = 15;

function introWoerter(story: Story): number {
  return story.intro.reduce((n, f) => n + f.text.reduce((m, a) => m + woerter(a).length, 0), 0);
}

/** Erstes Bild des Kapitels: Ersatz, wenn nach dem Laden die aktuelle Seite kein eigenes Bild hat. */
function kapitelBild(story: Story, kapitel: number): { bild: string; alt: string } | null {
  const s = Object.values(story.seiten).find((x) => x.kapitel === kapitel && x.bild);
  return s ? { bild: s.bild!, alt: s.bildAlt ?? "" } : null;
}

export class App {
  private story: Story = abenteuer[0]!;
  private readonly staende = new Map<string, Spielstand | null>();
  private readonly unlesbar = new Set<string>();
  private e: Einstellungen;
  private silben: ((w: string) => string[]) | null = null;
  /** Seiten ohne eigenes Bild zeigen das zuletzt gesehene weiter. */
  private bild: { bild: string; alt: string } | null = null;
  private reihenfolge: Wahl[] = [];
  private hinweis: string | null = null;
  private falsch = new Set<Wahl>();
  /** Falsche Eingaben auf der aktuellen Rechen-Seite. */
  private fehlversuche = 0;
  private spielt = false;
  private wahlTimer: number | undefined;
  private neuZeichnen: () => void = () => this.zeigeStart();

  constructor(
    private readonly root: HTMLElement,
    private readonly ablage: Ablage,
    /** false: Browser erlaubt keinen Speicher → Hinweis auf der Startseite. */
    private readonly speichertDauerhaft = true,
  ) {
    this.e = ladeEinstellungen(ablage);
    for (const s of abenteuer) {
      const geladen = ladeSpielstand(ablage, s.speicher, new Set(Object.keys(s.seiten)));
      this.staende.set(s.id, geladen.status === "ok" ? geladen.stand : null);
      if (geladen.status === "unlesbar") this.unlesbar.add(s.id);
    }
    document.documentElement.dataset.schrift = this.e.schriftGroesse;
    setInterval(() => this.tick(), 1000);
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) this.speichere();
    });
    // Android-Zurück (Geste/Taste) führt aus dem Spiel zur Startseite, statt die App zu schließen.
    window.addEventListener("popstate", () => this.zeigeStart());
  }

  async start(): Promise<void> {
    if (this.e.silbenFarben) this.silben = await ladeSilben();
    // Nach Neuladen mitten im Spiel liegt noch der Spiel-Eintrag in der History; die App beginnt aber auf der Startseite.
    if (history.state?.imSpiel) history.replaceState(null, "");
    this.zeigeStart();
  }

  /** Genau ein History-Eintrag fürs Spiel, damit Zurück einmal zur Startseite führt. */
  private imSpiel(): void {
    if (!history.state?.imSpiel) history.pushState({ imSpiel: true }, "");
  }

  private zurStart(): void {
    if (history.state?.imSpiel) history.back(); // → popstate → zeigeStart
    else this.zeigeStart();
  }

  /** Spielstand des gerade gewählten Abenteuers. */
  private get stand(): Spielstand | null {
    return this.staende.get(this.story.id) ?? null;
  }

  private set stand(st: Spielstand | null) {
    this.staende.set(this.story.id, st);
  }

  // ── Speichern & Zeit ───────────────────────────────────────────────

  private speichere(): void {
    if (this.stand) speichereSpielstand(this.ablage, this.story.speicher, this.stand);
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

  private bildFigur(seite: Seite | null): HTMLElement | null {
    if (seite?.uhr) return el("figure", { class: "bild uhr-bild" }, uhrBild(seite.uhr));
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

  /** kapitel null = Intro: Leiste mit Abenteuertitel, damit Zahnrad und Rucksack von Anfang an da sind. */
  private leiste(kapitel: number | null): HTMLElement {
    const z = this.stand!.zustand;
    const k = kapitel === null ? undefined : this.story.kapitel.find((x) => x.nr === kapitel);
    return el(
      "header",
      { class: "leiste" },
      el("button", { class: "knopf klein heim", onclick: () => this.zurStart() }, "Start"),
      el(
        "div",
        { class: "buchstaben", "aria-label": this.story.sammlung },
        ...this.story.zauberwort.map((b) =>
          el("span", { class: z.buchstaben.includes(b.id) ? "slot voll" : "slot", "data-id": b.id }, z.buchstaben.includes(b.id) ? b.zeichen : ""),
        ),
      ),
      el("div", { class: "kapitelname" }, k ? `Kapitel ${k.nr}: ${k.titel}` : this.story.titel),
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

  private ansicht(seite: Seite | null, tafelInhalt: (HTMLElement | null)[]): void {
    const fig = this.bildFigur(seite);
    const tafel = el("section", { class: "tafel" }, ...tafelInhalt);
    // Pfeil "unten geht es weiter", solange Text oder Antworten unter dem Rand liegen.
    // Rechnen: Ziffernblock steht fest, nur der Aufgabentext scrollt (siehe .rechnen in style.css).
    const scroller = (seite?.eingabe && tafel.querySelector<HTMLElement>(":scope > .text")) || tafel;
    const mehr = () => scroller.classList.toggle("mehr", scroller.scrollTop + scroller.clientHeight < scroller.scrollHeight - 2);
    scroller.addEventListener("scroll", mehr, { passive: true });
    const beobachter = new ResizeObserver(mehr);
    for (const e of [tafel, scroller, ...tafel.children, ...scroller.children]) beobachter.observe(e);
    this.root.replaceChildren(
      el(
        "div",
        { class: `seite${fig ? "" : " ohne-bild"}${seite?.eingabe ? " rechnen" : ""}` },
        this.leiste(seite?.kapitel ?? null),
        el("main", { class: "inhalt" }, fig, tafel),
      ),
    );
  }

  private zeigeHinweis(box: HTMLElement, text: string): void {
    this.hinweis = text;
    box.replaceChildren(this.text(text));
    box.classList.remove("neu");
    void box.offsetWidth;
    box.classList.add("neu");
  }

  // ── Bildschirme ────────────────────────────────────────────────────

  private zeigeStart(): void {
    this.speichere();
    clearTimeout(this.wahlTimer);
    for (const o of document.querySelectorAll(".overlay")) o.remove();
    this.spielt = false;
    this.neuZeichnen = () => this.zeigeStart();
    this.root.replaceChildren(
      el(
        "div",
        { class: "start" },
        el(
          "div",
          { class: "start-inhalt" },
          el("h1", {}, "Finns Quest"),
          this.speichertDauerhaft
            ? null
            : el(
                "p",
                { class: "warnung" },
                "Dieser Browser erlaubt kein Speichern. Der Spielstand geht beim Schließen verloren. Eltern: Website-Daten bzw. Cookies erlauben.",
              ),
          el("div", { class: "abenteuer" }, ...abenteuer.map((s) => this.abenteuerKarte(s))),
          el("a", { class: "eltern-link", href: "eltern.html" }, "Für Eltern: Anleitung"),
        ),
        el("div", { class: "ecke" }, this.zahnrad()),
      ),
    );
  }

  private abenteuerKarte(s: Story): HTMLElement {
    const st = this.staende.get(s.id) ?? null;
    const status = st?.beendet
      ? "Geschafft!"
      : st
        ? `Kapitel ${s.seiten[st.zustand.seite]?.kapitel ?? 1}`
        : "Noch nicht gespielt";
    const knoepfe: HTMLElement[] = [];
    if (this.unlesbar.has(s.id)) knoepfe.push(el("p", { class: "warnung" }, "Spielstand unlesbar. Starte ein neues Spiel."));
    if (st && !st.beendet) knoepfe.push(el("button", { class: "knopf gross", onclick: () => this.weiterspielen(s) }, "Weiterspielen"));
    if (st?.beendet) knoepfe.push(el("button", { class: "knopf gross", onclick: () => this.zeigeUrkunde(s) }, "Urkunde ansehen"));
    knoepfe.push(el("button", { class: st ? "knopf" : "knopf gross", onclick: () => void this.neuesSpiel(s) }, "Neues Spiel"));
    return el(
      "article",
      { class: "karte" },
      el("img", { class: "karte-bild", src: `img/${s.titelbild}.webp`, alt: "", onerror: (ev: Event) => (ev.target as HTMLElement).remove() }),
      el(
        "div",
        { class: "karte-text" },
        el("p", { class: "karte-teil" }, `Teil ${s.teil}`),
        el("h2", {}, s.titel),
        el("p", { class: "karte-status" }, status),
        el("div", { class: "karte-knoepfe" }, ...knoepfe),
      ),
    );
  }

  private async neuesSpiel(s: Story): Promise<void> {
    if (this.staende.get(s.id) && !(await frage("Wirklich neu anfangen? Der alte Spielstand wird gelöscht.", "Ja, neu anfangen", "Nein"))) {
      return;
    }
    this.story = s;
    this.stand = neuesSpiel(s);
    this.unlesbar.delete(s.id);
    this.bild = null;
    this.speichere();
    this.zeigeIntro(0);
  }

  private weiterspielen(s: Story): void {
    this.story = s;
    this.bild = null;
    if (!this.stand!.introFertig) this.zeigeIntro(0);
    else this.zeigeSeite(true);
  }

  private zeigeIntro(i: number): void {
    this.imSpiel();
    this.spielt = true;
    this.neuZeichnen = () => this.zeigeIntro(i);
    const folie = this.story.intro[i]!;
    this.bild = { bild: folie.bild, alt: folie.bildAlt };
    const letzte = i === this.story.intro.length - 1;
    const knopf = el(
      "button",
      {
        class: "wahl",
        onclick: () => {
          if (!letzte) return this.zeigeIntro(i + 1);
          this.stand = introBeendet(this.stand!, introWoerter(this.story));
          this.speichere();
          this.zeigeSeite(true);
        },
      },
      this.text(letzte ? "Los geht's!" : "Weiter", false),
    );
    this.ansicht(null, [this.absaetze(folie.text), this.wahlenBlock([knopf])]);
  }

  private zeigeSeite(neu: boolean): void {
    this.imSpiel();
    this.spielt = true;
    this.neuZeichnen = () => this.zeigeSeite(false);
    const st = this.stand!;
    const seite = seiteVon(this.story, st.zustand.seite);
    if (neu) {
      const sichtbar = sichtbareWahlen(seite, st.zustand);
      this.reihenfolge = this.e.zufallsReihenfolge ? mische(sichtbar) : sichtbar; // V11
      this.hinweis = null;
      this.falsch.clear();
      this.fehlversuche = 0;
    }
    if (seite.bild) this.bild = { bild: seite.bild, alt: seite.bildAlt ?? "" };
    else this.bild ??= kapitelBild(this.story, seite.kapitel);

    const kapitelStart = this.story.kapitel.find((k) => k.start === seite.id);
    const hinweis = el("div", { class: "hinweis", role: "status" });
    if (this.hinweis) hinweis.append(this.text(this.hinweis));
    hinweis.addEventListener("click", (ev) => this.wortGetippt(ev));

    let antworten: HTMLElement[];
    if (seite.ende) {
      antworten = [el("button", { class: "wahl", onclick: () => this.zeigeUrkunde(this.story) }, this.text("Zur Urkunde", false))];
    } else if (seite.eingabe) {
      antworten = [ziffernblock(seite.eingabe.einheit, (wert) => this.gibEin(wert, hinweis))];
    } else {
      antworten = this.reihenfolge.map((w) => {
        const b = el("button", { class: "wahl" }, this.text(w.text, false));
        b.disabled = this.falsch.has(w);
        b.addEventListener("click", () => this.waehle(w, b, hinweis));
        return b;
      });
    }

    this.ansicht(seite, [
      kapitelStart ? el("div", { class: "kapitel-banner" }, `Kapitel ${kapitelStart.nr}`, el("strong", {}, kapitelStart.titel)) : null,
      this.absaetze(seite.text),
      hinweis,
      this.wahlenBlock(antworten),
    ]);
  }

  private waehle(w: Wahl, knopf: HTMLButtonElement, hinweisBox: HTMLElement): void {
    const r = waehleAntwort(this.story, this.stand!, w);
    if (r.hinweis !== undefined) {
      this.falsch.add(w);
      knopf.disabled = true;
      this.zeigeHinweis(hinweisBox, r.hinweis);
      return;
    }
    this.weiterNach(r.stand);
  }

  /** Ziffernblock: true = falsch (Anzeige leeren). */
  private gibEin(wert: number, hinweisBox: HTMLElement): boolean {
    const r = gibZahlEin(this.story, this.stand!, wert, this.fehlversuche);
    if (r.hilfe !== undefined) {
      this.fehlversuche++;
      this.zeigeHinweis(hinweisBox, r.hilfe);
      return true;
    }
    this.toast(`${wert} ist richtig!`); // ein Fund danach ersetzt diese Meldung
    this.weiterNach(r.stand);
    return false;
  }

  private weiterNach(neu: Spielstand): void {
    const vorher = this.stand!.zustand.buchstaben;
    this.stand = neu;
    this.speichere(); // V12
    this.zeigeSeite(true);
    for (const b of this.story.zauberwort) {
      if (!neu.zustand.buchstaben.includes(b.id) || vorher.includes(b.id)) continue;
      this.root.querySelector(`.slot[data-id="${b.id}"]`)?.classList.add("neu");
      this.toast(this.story.fund(b.zeichen));
    }
  }

  private toast(text: string): void {
    document.querySelector(".toast")?.remove();
    const toast = el("div", { class: "toast" }, text);
    document.body.append(toast);
    setTimeout(() => toast.remove(), 3500);
  }

  private zeigeRucksack(): void {
    const z = this.stand!.zustand;
    const dinge = this.story.gegenstaende.filter((g) => z.inventar.includes(g.id));
    const overlay: HTMLDivElement = el(
      "div",
      { class: "overlay", onclick: (ev: Event) => ev.target === overlay && overlay.remove() },
      el(
        "div",
        { class: "dialog" },
        el("h2", {}, "Dein Rucksack"),
        dinge.length ? el("ul", { class: "rucksack-liste" }, ...dinge.map((g) => el("li", {}, g.name))) : el("p", {}, "Der Rucksack ist leer."),
        el("p", {}, `${this.story.sammlung}: ${z.buchstaben.length} von ${this.story.zauberwort.length}`),
        el("div", { class: "knopfreihe" }, el("button", { class: "knopf", onclick: () => overlay.remove() }, "Zumachen")),
      ),
    );
    document.body.append(overlay);
  }

  private zeigeUrkunde(s: Story): void {
    this.imSpiel();
    this.story = s;
    this.spielt = false;
    this.neuZeichnen = () => this.zeigeUrkunde(s);
    this.root.replaceChildren(
      urkunde(s, this.stand!, this.e.name, () => this.zurStart()),
      el("div", { class: "ecke nicht-drucken" }, this.zahnrad()),
    );
  }

  private oeffneEltern(): void {
    const menue = elternMenue(
      abenteuer.map((s) => ({ story: s, stand: this.staende.get(s.id) ?? null })),
      this.e,
      vorlesenMoeglich(),
      {
        einstellungen: async (neu) => {
          this.e = neu;
          speichereEinstellungen(this.ablage, neu);
          document.documentElement.dataset.schrift = neu.schriftGroesse;
          this.silben = neu.silbenFarben ? await ladeSilben() : null;
          this.neuZeichnen();
        },
        kapitel: (s, nr) => {
          this.story = s;
          this.stand = springeZuKapitel(s, this.stand ?? neuesSpiel(s), nr);
          this.unlesbar.delete(s.id);
          this.bild = null;
          this.speichere();
          menue.remove();
          this.zeigeSeite(true);
        },
        loeschen: (s) => {
          loescheSpielstand(this.ablage, s.speicher);
          this.staende.set(s.id, null);
          this.unlesbar.delete(s.id);
          menue.remove();
          this.zurStart();
        },
        schliessen: () => menue.remove(),
      },
    );
    document.body.append(menue);
  }
}
