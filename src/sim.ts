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
        "Vérifiez les valeurs saisies. Tous les champs doivent contenir un nombre dans les limites prévues.",
      );
    const [a, b, c, d, e] = inputs.map((el) => el.valueAsNumber);
    switch (sim.dataset.kind) {
      case "threshold": {
        const messages = [
          { id: 1, score: 0.9, phishing: true },
          { id: 2, score: 0.7, phishing: false },
          { id: 3, score: 0.6, phishing: true },
          { id: 4, score: 0.3, phishing: false },
        ];
        const reviews = messages.filter((m) => m.score >= a);
        const misses = messages.filter((m) => m.phishing && m.score < a);
        const falseAlarms = reviews.filter((m) => !m.phishing);
        const ids = (items: typeof messages) =>
          items.length
            ? (items.length === 1 ? "message " : "messages ") +
              items.map((m) => "n° " + m.id).join(", ")
            : "aucun message";
        return t(
          `Reviews ${reviews.length} · Missed ${misses.length} · False alarms ${falseAlarms.length}`,
          [
            "À examiner : " + ids(reviews),
            "Hameçonnage non détecté : " + ids(misses),
            "Fausse alerte : " + ids(falseAlarms),
          ].join("\n"),
        );
      }
      case "tokens": {
        const free = a - 8 - 7 * b - c;
        if (lang === "fr") {
          const amount = Math.abs(free);
          const units = amount === 1 ? "token" : "tokens";
          return (
            "Consignes + alertes + réponse prévue\n8 + 7 × " +
            num(b) +
            " + " +
            num(c) +
            " = " +
            num(a - free) +
            " tokens sur " +
            num(a) +
            ".\n" +
            (free < 0
              ? "Vous dépassez la limite de " + num(amount) + " " + units + "."
              : free === 0
                ? "La fenêtre est pleine."
                : "Il reste " + num(amount) + " " + units + ".")
          );
        }
        return (
          (free < 0 ? "Over budget by " : "Remaining tokens ") +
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
        if (lang === "fr")
          return (
            "Probabilité de choisir A : " +
            num(p * 100) +
            " %\nProbabilité de choisir B : " +
            num((1 - p) * 100) +
            " %\nRésultat du tirage : " +
            (Math.random() < p ? "A" : "B")
          );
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
            t(
              "Stop before reading.",
              "Aucun essai autorisé. L’agent s’arrête sans lire le relevé.",
            ),
            t(
              "Timeout → exhausted → human review.",
              "Le délai est dépassé au premier essai. Comme aucune autre tentative n’est autorisée, l’agent signale le problème à l’analyste.",
            ),
          ][a] ??
          t(
            "Timeout → backoff → valid result → stop. Spent 2.",
            "Après le premier échec, l’agent attend avant de réessayer. Il obtient le relevé au deuxième essai et s’arrête. Il a effectué deux tentatives au total.",
          )
        );
      case "memory": {
        const w = (a * 1e9 * b) / 8 / 2 ** 30;
        return (
          t("Weights", "Mémoire occupée par les poids") +
          " ≈ " +
          num(w) +
          t(" GiB", " Gio") +
          " · " +
          t("Total", "Total estimé") +
          " ≈ " +
          num(w + c) +
          t(" GiB", " Gio") +
          " · " +
          (w + c > d
            ? t(
                "Too large. Reduce size or context.",
                "La mémoire disponible est insuffisante. Essayez un modèle plus petit ou réduisez la longueur du contexte et recalculez la taille du cache.",
              )
            : t(
                "Candidate for measurement only.",
                "Le modèle semble tenir en mémoire. Pour le confirmer, mesurez la consommation maximale pendant une requête.",
              ))
        );
      }
      case "cost":
        if (lang === "fr") {
          const sent = (a * b * d) / 1e6,
            received = (a * c * e) / 1e6;
          return (
            "Coût des demandes : " +
            num(sent) +
            "\nCoût des réponses : " +
            num(received) +
            "\nCoût total pour " +
            num(a) +
            (a === 1 ? " appel : " : " appels : ") +
            num(sent + received)
          );
        }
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
        if (lang === "fr") {
          const part = (n: number, k: number) =>
            k
              ? num(n) + " / " + num(k) + " = " + num((100 * n) / k) + " %"
              : "calcul impossible (division par zéro)";
          return [
            "Précision : " + part(a, a + b),
            "Rappel : " + part(a, a + c),
            "Score F1 : " + part(2 * a, 2 * a + b + c),
          ].join("\n");
        }
        const ratio = (n: number, k: number) => (k ? num(n / k) : "undefined");
        return (
          "Precision" +
          " " +
          ratio(a, a + b) +
          " · " +
          "Recall" +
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
            "La recherche par mots-clés place A en tête. A contient le terme « A7 » (1 point). B ne contient aucun des termes exacts de la requête (0 point).",
          ),
          t(
            "B wins. B 0.9 vs A 0.2 by meaning.",
            "B arrive en tête avec un score de 0,9, contre 0,2 pour A. « Authentication refused » et « login denial » décrivent tous deux un refus de connexion.",
          ),
          t(
            "A 1.2 vs B 0.9. The exact ID flips the order. Inspect both.",
            "A obtient 1 + 0,2 = 1,2 et B obtient 0 + 0,9 = 0,9. Le terme exact « A7 » fait passer A devant B. Consultez les deux documents pour déterminer lequel répond à votre question.",
          ),
        ][sim.querySelector("select")!.selectedIndex];
      default: {
        const sel = inputs.find((el) => el.checked);
        return sel
          ? (sel.value === sim.dataset.key
              ? t("✓ Correct. ", "✓ Bonne réponse. ")
              : t("✗ Reconsider. ", "✗ Réponse incorrecte. ")) +
              sim.dataset.feedback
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
