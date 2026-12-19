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

export type Seite = {
  id: string;
  kapitel: number;
  /** Dateiname ohne Endung in public/img/ */
  bild?: string;
  bildAlt?: string;
  text: string[];
  beimBetreten?: Effekt[];
  wahl: Wahl[];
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
  titel: string;
  start: string;
  intro: Folie[];
  kapitel: Kapitel[];
  /** Buchstaben-ids in Reihenfolge des Zauberworts, z.B. ["F","R","E1",…] */
  zauberwort: { id: string; zeichen: string }[];
  gegenstaende: Gegenstand[];
  seiten: Record<string, Seite>;
};
