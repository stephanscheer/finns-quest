import { registerSW } from "virtual:pwa-register";
import type { Ablage } from "./engine/speicher";
import "./style.css";
import { App } from "./ui/app";
import { initVorlesen } from "./ui/vorlesen";

/** Kinder-Browser (z. B. Amazon Kids mit "Cookies" aus) sperren localStorage: dann ohne Speichern spielen statt leerer Seite. */
function oeffneAblage(): Ablage | null {
  try {
    const s = window.localStorage;
    s.setItem("finns-quest.probe", "1");
    s.removeItem("finns-quest.probe");
    return s;
  } catch {
    return null;
  }
}

registerSW({ immediate: true });
initVorlesen();
const ablage = oeffneAblage();
const fluechtig = new Map<string, string>();
void new App(
  document.getElementById("app")!,
  ablage ?? {
    getItem: (k) => fluechtig.get(k) ?? null,
    setItem: (k, v) => void fluechtig.set(k, v),
    removeItem: (k) => void fluechtig.delete(k),
  },
  ablage !== null,
).start();
