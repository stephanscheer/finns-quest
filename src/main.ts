import { registerSW } from "virtual:pwa-register";
import "./style.css";
import { App } from "./ui/app";
import { initVorlesen } from "./ui/vorlesen";

registerSW({ immediate: true });
initVorlesen();
void new App(document.getElementById("app")!, localStorage).start();
