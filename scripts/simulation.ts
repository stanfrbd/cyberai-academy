import { exercises } from "./data.ts";
import { esc as e } from "./html.ts";
import type { Lang } from "../src/model.ts";
export function simulation(id: string, lang: Lang) {
  const t = (a: string, b: string) => (lang === "en" ? a : b);
  const x = exercises.find((x) => x.lesson === id);
  if (!x) return "";
  function input(
    en: string,
    fr: string,
    value: number,
    max = 1000000,
    step = 1,
    min = 0,
  ) {
    return `<label>${t(en, fr)}<input type="number" min="${min}" max="${max}" step="${step}" value="${value}" required></label>`;
  }
  const controls = () => {
    switch (x.id) {
      case "threshold":
        return input("Threshold", "Seuil", 0.7, 1, 0.1);
      case "tokens":
        return (
          '<div class="tokens">' +
          ["ID", ":", "A", "7", "login", "-", "denied"]
            .map((s) => "<span>" + s + "</span>")
            .join("") +
          "</div>" +
          input("Window", "Fenêtre", 64) +
          input("Alert copies", "Copies de l’alerte", 5) +
          input("Output reserve", "Réserve de sortie", 16)
        );
      case "sampling":
        return (
          input("Temperature", "Température", 1, 5, 0.1, 0.1) +
          '<button type="button" class="btn">' +
          t("Draw again", "Nouveau tirage") +
          "</button>"
        );
      case "retry":
        return input("Attempt budget", "Nombre maximal d’essais", 1, 5);
      case "memory":
        return (
          input("Parameters (B)", "Paramètres (milliards)", 7, 2000, 0.1, 0.1) +
          input("Bits per weight", "Bits par poids", 4, 32, 1, 1) +
          input("Additional GiB", "Gio supplémentaires", 2, 1000, 0.1) +
          input("Available GiB", "Gio disponibles", 8, 5000)
        );
      case "cost":
        return (
          input("Calls", "Appels", 1000) +
          input("Input tokens per call", "Jetons en entrée par appel", 2000) +
          input("Output tokens per call", "Jetons en sortie par appel", 500) +
          input("Input rate", "Tarif en entrée", 1, 1000, 0.01) +
          input("Output rate", "Tarif en sortie", 4, 1000, 0.01)
        );
      case "metrics":
        return (
          input("True positives", "Vrais positifs", 8) +
          input("False positives", "Faux positifs", 2) +
          input("False negatives", "Faux négatifs", 4)
        );
      case "retrieve":
        return (
          "<label>" +
          t("Method", "Méthode") +
          "<select><option>" +
          t("Keyword", "Lexicale") +
          "</option><option>" +
          t("Semantic", "Sémantique") +
          "</option><option>" +
          t("Hybrid", "Hybride") +
          "</option></select></label>"
        );
      default:
        return x.choices
          .map(
            (o, j) =>
              `<label class="choice"><input type="radio" name="decision" value="${j}">${e(o[lang])}</label>`,
          )
          .join("");
    }
  };
  return `<section class="sim" id="simulation" data-kind="${x.id}" data-key="${x.correct}" data-feedback="${e(x.feedback?.[lang] ?? "")}"><div class="over">Simulation · ${t("Synthetic data", "Données fictives")}</div><h2>${e(x.title[lang])}</h2><p>${e(x.description[lang])}</p>${x.steps.length ? '<div class="flow">' + x.steps.map((s) => "<span>" + e(s[lang]) + "</span>").join(" → ") + "</div>" : ""}${controls()}<output aria-live="polite"></output></section>`;
}
