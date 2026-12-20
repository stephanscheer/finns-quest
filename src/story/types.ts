export type Effekt =
  | { setze: string }
  | { loesche: string }
  | { nimm: string }
  | { gib: string }
  | { buchstabe: string };

export type Bedingung =
  | { flag: string }
  | { hat: string }
  | { buchstabe: string }
  | { nicht: Bedingung }
  | { alle: Bedingung[] };

export type Wahl = {
  text: string;
  /** Seiten-id; fehlt → Spieler bleibt auf der Seite und sieht `hinweis`. */
  ziel?: string;
  hinweis?: string;
  /** Nicht erfüllt → Wahl ausgeblendet. */
  wenn?: Bedingung;
  effekte?: Effekt[];
};

/** Zahl eintippen statt Antwort wählen (Mathe-Rätsel). */
export type Eingabe = {
  /** Ganze Zahl 0–999 (Ziffernblock hat 3 Stellen). */
  loesung: number;
  /** Wird hinter dem Eingabefeld angezeigt, z.B. "Euro". */
  einheit?: string;
  ziel: string;
  /** Hilfe nach dem 1., 2., … Fehlversuch; danach bleibt die letzte. V29: die letzte nennt die Lösung. */
  hilfen: string[];
  effekte?: Effekt[];
};

/** Analoge Uhr, die statt des Bildes gezeigt wird. */
export type Uhr = { stunde: number; minute: 0 | 15 | 30 | 45 };

export type Seite = {
  id: string;
  kapitel: number;
  /** Dateiname ohne Endung in public/img/ */
  bild?: string;
  bildAlt?: string;
  uhr?: Uhr;
  text: string[];
  beimBetreten?: Effekt[];
  /** [] ⇔ `ende` oder `eingabe` gesetzt (V5) */
  wahl: Wahl[];
  eingabe?: Eingabe;
  ende?: "gut" | "super";
};

export type Folie = {
  bild: string;
  bildAlt: string;
  text: string[];
};

export type Kapitel = {
  nr: number;
  titel: string;
  start: string;
};

export type Gegenstand = {
  id: string;
  name: string;
};

export type Story = {
  /** Kurz-id, z.B. "teil1" */
  id: string;
  /** Nummer auf der Startseite: "Teil 1" */
  teil: number;
  titel: string;
  /** Bild der Abenteuer-Karte auf der Startseite */
  titelbild: string;
  /** localStorage-Schlüssel des Spielstands; V30: nie ändern, sonst ist der Spielstand weg */
  speicher: string;
  urkunde: {
    /** Satz nach dem Namen: "hat … gerettet." */
    text: string;
    /** Zusatzzeile, wenn alles aus `zauberwort` gefunden wurde */
    orden: string;
    unterschrift: string;
  };
  /** Name der Sammel-Leiste, z.B. "Goldene Buchstaben" */
  sammlung: string;
  /** Meldung beim Fund, z.B. (z) => `Du hast ein ${z} gefunden!` */
  fund: (zeichen: string) => string;
  start: string;
  intro: Folie[];
  kapitel: Kapitel[];
  /** Buchstaben-ids in Reihenfolge des Zauberworts, z.B. ["F","R","E1",…] */
  zauberwort: { id: string; zeichen: string }[];
  gegenstaende: Gegenstand[];
  seiten: Record<string, Seite>;
};
