import type { Zustand } from "./zustand";

/** Spielstand-Schlüssel stehen je Abenteuer in `Story.speicher`. */
export const EINSTELLUNGEN_KEY = "finns-quest.settings.v1";

export type Spielstand = {
  v: 1;
  zustand: Zustand;
  introFertig: boolean;
  besucht: string[];
  gelesenWoerter: number;
  spielzeitSek: number;
  /** Wörter, die Finn sich vorlesen ließ → Anzahl */
  nachgefragt: Record<string, number>;
  /** Gelöste Rechenaufgaben: Seiten-id → Fehlversuche bis zur Lösung. Fehlt in alten Spielständen. */
  rechnen?: Record<string, number>;
  /** ISO-Datum, gesetzt sobald ein Ende erreicht ist */
  beendet?: string;
};

export type Einstellungen = {
  schriftGroesse: "normal" | "gross" | "riesig";
  silbenFarben: boolean;
  wortVorlesen: boolean;
  zufallsReihenfolge: boolean;
  name: string;
};

export const STANDARD_EINSTELLUNGEN: Einstellungen = {
  schriftGroesse: "normal",
  silbenFarben: false,
  wortVorlesen: true,
  zufallsReihenfolge: true,
  name: "Finn",
};

/** Minimal-Ausschnitt von Storage → in Tests ersetzbar. */
export type Ablage = Pick<Storage, "getItem" | "setItem" | "removeItem">;

export type Laden = { status: "leer" } | { status: "ok"; stand: Spielstand } | { status: "unlesbar" };

function istTextListe(x: unknown): x is string[] {
  return Array.isArray(x) && x.every((s) => typeof s === "string");
}

function istSpielstand(x: unknown): x is Spielstand {
  if (typeof x !== "object" || x === null) return false;
  const s = x as Record<string, unknown>;
  const z = s.zustand as Record<string, unknown> | undefined;
  return (
    s.v === 1 &&
    typeof z === "object" && z !== null &&
    typeof z.seite === "string" &&
    istTextListe(z.flags) && istTextListe(z.inventar) && istTextListe(z.buchstaben) &&
    typeof s.introFertig === "boolean" &&
    istTextListe(s.besucht) &&
    typeof s.gelesenWoerter === "number" &&
    typeof s.spielzeitSek === "number" &&
    typeof s.nachgefragt === "object" && s.nachgefragt !== null &&
    (s.rechnen === undefined || (typeof s.rechnen === "object" && s.rechnen !== null))
  );
}

/** V13: unbekannte Version oder kaputtes JSON → "unlesbar", nie Absturz. */
export function ladeSpielstand(ablage: Ablage, schluessel: string, seitenIds: ReadonlySet<string>): Laden {
  const roh = ablage.getItem(schluessel);
  if (roh === null) return { status: "leer" };
  try {
    const x: unknown = JSON.parse(roh);
    if (!istSpielstand(x) || !seitenIds.has(x.zustand.seite)) return { status: "unlesbar" };
    return { status: "ok", stand: x };
  } catch {
    return { status: "unlesbar" };
  }
}

export function speichereSpielstand(ablage: Ablage, schluessel: string, stand: Spielstand): void {
  ablage.setItem(schluessel, JSON.stringify(stand));
}

export function loescheSpielstand(ablage: Ablage, schluessel: string): void {
  ablage.removeItem(schluessel);
}

export function ladeEinstellungen(ablage: Ablage): Einstellungen {
  try {
    const x = JSON.parse(ablage.getItem(EINSTELLUNGEN_KEY) ?? "{}") as Partial<Einstellungen>;
    return { ...STANDARD_EINSTELLUNGEN, ...(typeof x === "object" && x !== null ? x : {}) };
  } catch {
    return { ...STANDARD_EINSTELLUNGEN };
  }
}

export function speichereEinstellungen(ablage: Ablage, e: Einstellungen): void {
  ablage.setItem(EINSTELLUNGEN_KEY, JSON.stringify(e));
}
