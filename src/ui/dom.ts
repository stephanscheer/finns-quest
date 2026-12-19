import { zerlege } from "../engine/text";

type Kind = Node | string | null | undefined | false;

/** Element bauen: el("button", { class: "wahl", onclick }, "Text") */
export function el<K extends keyof HTMLElementTagNameMap>(
  tag: K,
  attrs: Record<string, string | boolean | ((e: Event) => void)> = {},
  ...kinder: Kind[]
): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (typeof v === "function") e.addEventListener(k.replace(/^on/, ""), v);
    else if (v === true) e.setAttribute(k, "");
    else if (v !== false) e.setAttribute(k, v);
  }
  for (const k of kinder) if (k) e.append(k);
  return e;
}

export type TextOptionen = {
  /** Silbenzerlegung; null = keine Silbenfarben */
  silben: ((wort: string) => string[]) | null;
  /** Wörter antippbar (data-wort) */
  tippbar: boolean;
};

/** Text als Wort-Spans; mit Silbenfarben abwechselnd .s1/.s2 je Wort. */
export function textKnoten(text: string, opt: TextOptionen): DocumentFragment {
  const f = document.createDocumentFragment();
  zerlege(text).forEach((stueck, i) => {
    if (i % 2 === 0) {
      if (stueck) f.append(stueck);
      return;
    }
    const span = el("span", { class: opt.tippbar ? "wort tippbar" : "wort" });
    if (opt.tippbar) span.dataset.wort = stueck;
    if (opt.silben) {
      opt.silben(stueck).forEach((s, j) => span.append(el("span", { class: j % 2 === 0 ? "s1" : "s2" }, s)));
    } else {
      span.textContent = stueck;
    }
    f.append(span);
  });
  return f;
}

/** Eigenes Bestätigungsfenster (window.confirm wirkt auf Tablets fremd). */
export function frage(text: string, ja: string, nein: string): Promise<boolean> {
  const { promise, resolve } = Promise.withResolvers<boolean>();
  const schliesse = (wert: boolean) => {
    hinter.remove();
    resolve(wert);
  };
  const hinter = el(
    "div",
    { class: "overlay" },
    el(
      "div",
      { class: "dialog" },
      el("p", {}, text),
      el(
        "div",
        { class: "knopfreihe" },
        el("button", { class: "knopf", onclick: () => schliesse(false) }, nein),
        el("button", { class: "knopf gefahr", onclick: () => schliesse(true) }, ja),
      ),
    ),
  );
  document.body.append(hinter);
  return promise;
}

export function mische<T>(liste: T[]): T[] {
  const a = [...liste];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j]!, a[i]!];
  }
  return a;
}

export function dauer(sek: number): string {
  const h = Math.floor(sek / 3600);
  const m = Math.floor((sek % 3600) / 60);
  return h > 0 ? `${h} Std. ${m} Min.` : `${m} Min.`;
}
