type Trenner = (wort: string) => string;

const VOKAL = "aeiouäöüyAEIOUÄÖÜY";
const DOPPELLAUT = /^(au|ei|eu|ie|äu|ai)/i;
/** Konsonanten, die wie ein Laut zählen (sch, ch, ck, ph, qu) oder ein einzelner Konsonant. */
const EIN_KONSONANT = /^(sch|ch|ck|ph|qu|[^aeiouäöüy])/i;

/**
 * Zerlegt ein Wort in Sprechsilben. Basis ist die Silbentrennung (Liang-Muster);
 * die lässt einzelne Vokale am Wortanfang stehen („Aben|teu|er“), Sprechsilben trennen sie ab („A|ben|teu|er“).
 */
export function silben(wort: string, trenne: Trenner): string[] {
  const teile = trenne(wort).split("|");
  const erstes = teile[0]!;
  if (erstes.length >= 3 && VOKAL.includes(erstes[0]!) && !DOPPELLAUT.test(erstes)) {
    const rest = erstes.slice(1);
    const k = EIN_KONSONANT.exec(rest)?.[0];
    if (k && rest.length > k.length && VOKAL.includes(rest[k.length]!)) {
      return [erstes[0]!, rest, ...teile.slice(1)];
    }
  }
  return teile;
}

let geladen: ((wort: string) => string[]) | null = null;

/** Lädt die deutschen Trennmuster (≈ 700 KB) erst, wenn Silbenfarben eingeschaltet sind. */
export async function ladeSilben(): Promise<(wort: string) => string[]> {
  if (geladen) return geladen;
  // Dynamisch, damit die großen Trennmuster nur bei eingeschalteten Silbenfarben geladen werden.
  const { hyphenateSync } = (await import("hyphen/de")).default;
  const trenne: Trenner = (w) => hyphenateSync(w, { hyphenChar: "|", minWordLength: 3 });
  geladen = (w) => silben(w, trenne);
  return geladen;
}
