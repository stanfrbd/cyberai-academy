export function init(lang: string) {
  const t = (a: string, b: string) => (lang === "en" ? a : b);
  const sim = document.querySelector<HTMLElement>("#simulation")!;
  const out = sim.querySelector("output")!;
  const inputs = Array.from(sim.querySelectorAll("input"));
  const num = (n: number) =>
    n.toLocaleString(lang, { maximumFractionDigits: 4 });
  function update() {
    if (inputs.some((el) => !el.validity.valid))
      return t(
        "Use values within the indicated limits.",
        "Respectez les limites indiquées.",
      );
    const [a, b, c, d, e] = inputs.map((el) => el.valueAsNumber);
    switch (sim.dataset.kind) {
      case "threshold": {
        const hits = [0.9, 0.7, 0.6, 0.3].map((x) => x >= a);
        return (
          t("Reviews", "À examiner") +
          " " +
          hits.filter(Boolean).length +
          " · " +
          t("Missed", "Manqués") +
          " " +
          [hits[0], hits[2]].filter((x) => !x).length +
          " · " +
          t("False alarms", "Fausses alertes") +
          " " +
          [hits[1], hits[3]].filter(Boolean).length
        );
      }
      case "tokens": {
        const free = a - 8 - 7 * b - c;
        return (
          (free < 0
            ? t("Over budget by ", "Dépassement de ")
            : t("Remaining tokens ", "Jetons disponibles ")) +
          Math.abs(free) +
          " · 8 + 7 × " +
          b +
          " + " +
          c +
          " = " +
          (a - free)
        );
      }
      case "sampling": {
        const p = 1 / (1 + Math.exp(-1 / a));
        return (
          "P(A) = " +
          num(p * 100) +
          "% · P(B) = " +
          num((1 - p) * 100) +
          "% → " +
          (Math.random() < p ? "A" : "B")
        );
      }
      case "retry":
        return (
          [
            t("Stop before reading.", "Arrêt avant lecture."),
            t(
              "Timeout → exhausted → human review.",
              "Expiration → budget épuisé → revue humaine.",
            ),
          ][a] ??
          t(
            "Timeout → backoff → valid result → stop. Spent 2.",
            "Expiration → attente → résultat valide → arrêt. Coût de 2.",
          )
        );
      case "memory": {
        const w = (a * 1e9 * b) / 8 / 2 ** 30;
        return (
          t("Weights", "Poids") +
          " ≈ " +
          num(w) +
          t(" GiB", " Gio") +
          " · " +
          t("Total", "Total") +
          " ≈ " +
          num(w + c) +
          t(" GiB", " Gio") +
          " · " +
          (w + c > d
            ? t(
                "Too large. Reduce size or context.",
                "Trop grand. Réduisez la taille ou le contexte.",
              )
            : t(
                "Candidate for measurement only.",
                "À confirmer par une mesure.",
              ))
        );
      }
      case "cost":
        return (
          "Total = " +
          a +
          " × (" +
          b +
          " × " +
          num(d) +
          " + " +
          c +
          " × " +
          num(e) +
          ") / 1 000 000 = " +
          num((a * (b * d + c * e)) / 1e6)
        );
      case "metrics": {
        const ratio = (n: number, k: number) =>
          k ? num(n / k) : t("undefined", "indéfini");
        return (
          t("Precision", "Précision") +
          " " +
          ratio(a, a + b) +
          " · " +
          t("Recall", "Rappel") +
          " " +
          ratio(a, a + c) +
          " · F1 " +
          ratio(2 * a, 2 * a + b + c)
        );
      }
      case "retrieve":
        return [
          t(
            "A wins. One shared term vs none.",
            "A arrive en tête. Un terme commun contre zéro.",
          ),
          t(
            "B wins. B 0.9 vs A 0.2 by meaning.",
            "B arrive en tête par le sens. B 0,9 contre A 0,2.",
          ),
          t(
            "A 1.2 vs B 0.9. The exact ID flips the order. Inspect both.",
            "A 1,2 contre B 0,9. L’identifiant inverse l’ordre. Vérifiez les deux.",
          ),
        ][sim.querySelector("select")!.selectedIndex];
      default: {
        const sel = inputs.find((el) => el.checked);
        return sel
          ? (sel.value === sim.dataset.key
              ? t("✓ Correct. ", "✓ Exact. ")
              : t("✗ Reconsider. ", "✗ À revoir. ")) + sim.dataset.feedback
          : "";
      }
    }
  }
  sim.oninput = () => {
    out.value = update();
  };
  const draw = sim.querySelector("button");
  if (draw)
    draw.onclick = () => {
      out.value = update();
    };
  out.value = update();
}
