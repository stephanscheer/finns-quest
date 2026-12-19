let stimme: SpeechSynthesisVoice | null = null;

function waehleStimme(): void {
  const deutsch = speechSynthesis.getVoices().filter((v) => v.lang.toLowerCase().startsWith("de"));
  stimme = deutsch.find((v) => v.localService) ?? deutsch[0] ?? null;
}

/** Sucht eine deutsche Stimme; Android liefert die Liste oft erst nach `voiceschanged`. */
export function initVorlesen(): void {
  if (!("speechSynthesis" in window)) return;
  waehleStimme();
  speechSynthesis.addEventListener("voiceschanged", waehleStimme);
}

export function vorlesenMoeglich(): boolean {
  return stimme !== null;
}

/** V16: liest genau ein Wort vor. */
export function sprich(wort: string): void {
  if (!stimme) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(wort);
  u.voice = stimme;
  u.lang = stimme.lang;
  u.rate = 0.8;
  speechSynthesis.speak(u);
}
