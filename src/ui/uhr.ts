import type { Uhr } from "../story/types";

const NS = "http://www.w3.org/2000/svg";

function svg<K extends keyof SVGElementTagNameMap>(tag: K, attrs: Record<string, string | number>): SVGElementTagNameMap[K] {
  const e = document.createElementNS(NS, tag);
  for (const [k, v] of Object.entries(attrs)) e.setAttribute(k, String(v));
  return e;
}

/** Zeiger als Linie vom Mittelpunkt; Winkel in Grad, 0 = 12 Uhr, im Uhrzeigersinn. */
function zeiger(winkel: number, laenge: number, breite: number, klasse: string): SVGLineElement {
  const rad = (winkel * Math.PI) / 180;
  return svg("line", {
    class: klasse,
    x1: 0,
    y1: 0,
    x2: (Math.sin(rad) * laenge).toFixed(2),
    y2: (-Math.cos(rad) * laenge).toFixed(2),
    "stroke-width": breite,
    "stroke-linecap": "round",
  });
}

/** Analoge Uhr mit allen 12 Zahlen: großer Zeiger = Minuten, kleiner Zeiger = Stunde. */
export function uhrBild(uhr: Uhr): SVGSVGElement {
  const bild = svg("svg", { class: "uhr", viewBox: "-110 -110 220 220", role: "img" });
  const zeit = uhr.minute === 0 ? `${uhr.stunde} Uhr` : `${uhr.stunde} Uhr ${uhr.minute}`;
  bild.setAttribute("aria-label", `Eine Uhr. Sie zeigt ${zeit}.`);
  bild.append(svg("circle", { class: "uhr-rand", r: 104 }), svg("circle", { class: "uhr-blatt", r: 96 }));
  for (let m = 0; m < 60; m++) {
    const rad = (m * 6 * Math.PI) / 180;
    const innen = m % 5 === 0 ? 84 : 89;
    bild.append(
      svg("line", {
        class: m % 5 === 0 ? "uhr-strich gross" : "uhr-strich",
        x1: (Math.sin(rad) * innen).toFixed(2),
        y1: (-Math.cos(rad) * innen).toFixed(2),
        x2: (Math.sin(rad) * 93).toFixed(2),
        y2: (-Math.cos(rad) * 93).toFixed(2),
      }),
    );
  }
  bild.append(
    zeiger(((uhr.stunde % 12) + uhr.minute / 60) * 30, 48, 9, "uhr-stunde"),
    zeiger(uhr.minute * 6, 78, 5, "uhr-minute"),
    svg("circle", { class: "uhr-mitte", r: 7 }),
  );
  // Zahlen nach den Zeigern: mit hellem Rand bleiben sie lesbar, auch wo ein Zeiger darunter liegt.
  for (let h = 1; h <= 12; h++) {
    const rad = (h * 30 * Math.PI) / 180;
    const zahl = svg("text", { class: "uhr-zahl", x: (Math.sin(rad) * 68).toFixed(2), y: (-Math.cos(rad) * 68).toFixed(2) });
    zahl.textContent = String(h);
    bild.append(zahl);
  }
  return bild;
}
