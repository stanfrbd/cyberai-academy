import {
  attempts,
  earned,
  empty,
  key,
  missed,
  parseState,
  reset,
  stats,
} from "./progress.ts";
import { duration, grade } from "./calc.ts";
import type { Catalog } from "./model.ts";
const all = <T extends HTMLElement = HTMLElement>(
  s: string,
  r: ParentNode = document,
) => Array.from(r.querySelectorAll<T>(s));
const one = <T extends HTMLElement = HTMLElement>(
  s: string,
  r: ParentNode = document,
) => r.querySelector<T>(s);
const root = document.documentElement,
  lang = root.lang,
  base = root.dataset.base!,
  home = base + "/" + lang + "/";
const t = (a: string, b: string) => (lang === "en" ? a : b);
function exportProgress() {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(
    new Blob([JSON.stringify(state)], { type: "application/json" }),
  );
  a.download = "cyberai-progress.json";
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 3000);
}

const warning = () => {
  one("#alert")!.textContent = t(
    "Browser storage unavailable or invalid. Changes are temporary. Export before leaving this page.",
    "Ce navigateur ne peut pas enregistrer votre progression. Pour la conserver, exportez-la avant de quitter la page.",
  );
  const button = document.createElement("button");
  button.type = "button";
  button.className = "btn compact";
  button.textContent = t("Export JSON", "Exporter en JSON");
  button.onclick = exportProgress;
  one("#alert")!.append(" ", button);
};
let state = empty(),
  locked = false;
try {
  const raw = localStorage.getItem(key);
  if (raw) state = parseState(raw);
} catch {
  locked = true;
  warning();
}
state.lang = lang;
const save = () => {
  root.dataset.mode = state.theme;
  if (locked) return;
  try {
    const raw = JSON.stringify(state);
    if (raw.length > 4_000_000) throw Error();
    localStorage.setItem(key, raw);
    one("#alert")!.textContent = "";
  } catch {
    warning();
  }
};
const menu = one(".menu")!,
  mobile = one("#mobile")!;
function toggleMenu(open: boolean) {
  menu.setAttribute("aria-expanded", String(open));
  mobile.hidden = !open;
}
menu.onclick = () => toggleMenu(Boolean(mobile.hidden));
const drop = one<HTMLDetailsElement>(".drop")!;
document.addEventListener("click", (ev) => {
  if (!drop.contains(ev.target as Node)) drop.open = false;
});
document.addEventListener("keydown", (ev) => {
  if (ev.key === "Escape") {
    if (!mobile.hidden) {
      toggleMenu(false);
      menu.focus();
    }
    if (drop.open) {
      drop.open = false;
      one("summary", drop)?.focus();
    }
  }
  if (
    ev.key === "/" &&
    !ev.metaKey &&
    !ev.ctrlKey &&
    !(ev.target instanceof HTMLInputElement)
  ) {
    ev.preventDefault();
    if (one("#search")) one("#search")!.focus();
    else location.href = home + "search/";
  }
});
one("[data-theme]")!.onclick = () => {
  state.theme = state.theme === "dark" ? "light" : "dark";
  save();
  theme();
};
function theme() {
  one("[data-theme]")!.setAttribute(
    "aria-pressed",
    String(state.theme === "dark"),
  );
}
theme();
for (const pre of all("pre")) {
  const b = document.createElement("button");
  const copy = t("Copy", "Copier");
  b.textContent = copy;
  b.className = "copy";
  b.onclick = async () => {
    try {
      await navigator.clipboard.writeText(pre.textContent);
      b.textContent = t("Copied", "Copié");
    } catch {
      b.textContent = t(
        "Select manually",
        "Sélectionnez le code pour le copier",
      );
    }
    setTimeout(() => (b.textContent = copy), 2000);
  };
  pre.before(b);
  pre.tabIndex = 0;
}
const filters = all<HTMLInputElement>("[data-filter]");
const fold = (s: string) =>
  s.toLowerCase().normalize("NFD").replace(/\p{M}/gu, "");
for (const inp of filters)
  inp.oninput = () => {
    let n = 0;
    for (const el of all("[data-module]")) {
      el.hidden = !filters.every((f) => {
        const k = f.dataset.filter!,
          v = f.value;
        if (!v) return true;
        if (k === "text") return fold(el.textContent).includes(fold(v));
        if (k === "time") return Number(el.dataset.time) <= Number(v);
        return el.dataset[k]?.split(" ").includes(v);
      });
      if (!el.hidden) n++;
    }
    one("#none")!.hidden = n > 0;
  };
function anchor(title: string, route: string) {
  const a = document.createElement("a");
  a.textContent = title;
  a.href = route;
  a.className = "row";
  return a;
}
const search = one<HTMLInputElement>("#search");
if (search) {
  search.focus();
  const [{ default: MiniSearch }, docs] = await Promise.all([
    import("minisearch"),
    fetch(base + "/search.json").then((r) => r.json()),
  ]);
  const engine = new MiniSearch({
    fields: ["title", "text"],
    storeFields: ["title", "lang"],
    processTerm: fold,
  });
  engine.addAll(docs);
  search.oninput = () => {
    const q = search.value.trim();
    const matches = q
      ? engine.search(q, {
          prefix: true,
          combineWith: "AND",
          boost: { title: 4 },
          boostDocument: (_, __, fields) => (fields?.lang === lang ? 2 : 1),
        })
      : [];
    one("#matches")!.textContent = q
      ? matches.length +
        t(" results", matches.length === 1 ? " résultat" : " résultats")
      : "";
    one("#results")!.replaceChildren(
      ...matches.map((m) =>
        anchor(m.lang.toUpperCase() + " · " + m.title, m.id),
      ),
    );
  };
  search.dispatchEvent(new Event("input"));
}
if (one("#simulation")) void import("./sim.ts").then((s) => s.init(lang));
async function loadCatalog(): Promise<Catalog> {
  try {
    const response = await fetch(home + "catalog.json");
    if (!response.ok) throw Error("catalog unavailable");
    return await response.json();
  } catch (error) {
    one("#alert")!.append(
      t(
        " Unable to load the curriculum. Reload to enable progress tracking and quiz scoring.",
        " Impossible de charger le programme. Actualisez la page pour enregistrer vos progrès et corriger les quiz.",
      ),
    );
    throw error;
  }
}
const c = await loadCatalog();
const lessons = c.modules.flatMap((m) => m.lessons);
const reading = one("[data-reading]")?.dataset.reading;
if (reading)
  state.recent = [reading, ...state.recent.filter((x) => x !== reading)].slice(
    0,
    6,
  );
save();
function lessonLink(id: string) {
  return anchor(
    lessons.find((l) => l.id === id)!.title,
    home + "learn/" + id.slice(0, 3) + "/" + id + "/",
  );
}
function toggle(arr: string[], id: string) {
  if (arr.includes(id)) arr.splice(arr.indexOf(id), 1);
  else arr.push(id);
}
const ask = () =>
  confirm(
    t(
      "Clear these saved results? This cannot be undone.",
      "Voulez-vous vraiment effacer ces résultats ? Cette action est irréversible.",
    ),
  );
function refresh() {
  const path =
    c.paths.find((p) => p.id === state.path) ??
    (state.path === "custom"
      ? { id: "custom", modules: state.custom }
      : c.paths[0]);
  const selected = path.modules.flatMap((id) =>
    c.modules.filter((m) => m.id === id),
  );
  const next = selected
    .flatMap((m) => m.lessons)
    .find((l) => !state.done.includes(l.id));
  const live = (id: string) => lessons.some((l) => l.id === id);
  const recent = state.recent.filter(live);
  const resume =
    recent.find((id) => !state.done.includes(id)) || next?.id || recent[0];
  for (const a of all<HTMLAnchorElement>(".resume")) {
    if (resume) a.href = lessonLink(resume).href;
    if (recent.length || state.done.length)
      a.textContent = t("Continue learning →", "Reprendre →");
  }
  for (const el of all("[data-current]"))
    el.hidden = el.dataset.current !== path.id;
  const rec = one("#next");
  if (rec) {
    const quiz = selected.find(
      (m) => !attempts(state, c, m.id).some((a) => a.score >= c.threshold),
    );
    rec.replaceChildren(
      next
        ? lessonLink(next.id)
        : quiz
          ? anchor("Quiz · " + quiz.id, home + "quiz/" + quiz.id + "/")
          : anchor(t("Choose a path", "Choisir un parcours"), home + "paths/"),
    );
  }
  for (const el of all("[data-list]")) {
    const ids =
      el.dataset.list === "recent" ? recent : state.bookmarks.filter(live);
    el.replaceChildren(...ids.map(lessonLink));
    if (!ids.length)
      el.textContent = t(
        "Open a lesson or bookmark it to find it here.",
        "Ouvrez une leçon ou ajoutez-la aux favoris pour la retrouver ici.",
      );
  }
  for (const el of all("[data-stats]")) {
    const spec = el.dataset.stats!,
      ids =
        spec === "custom"
          ? state.custom
          : spec === "active"
            ? path.modules
            : spec.split(",");
    const s = stats(state, c, ids);
    const bar = one<HTMLProgressElement>("progress", el)!;
    bar.max = s.total || 1;
    bar.value = s.done;
    one("small", el)!.textContent = s.total
      ? s.done +
        "/" +
        s.total +
        t(
          " lessons complete · " + s.left + " left",
          " leçons terminées" +
            (s.left
              ? " · " + s.left + (s.left > 1 ? " restantes" : " restante")
              : ""),
        ) +
        (s.minutes
          ? " · " + duration(s.minutes) + t("", " de travail estimé")
          : " ✓")
      : t(
          "Select a module to begin.",
          "Sélectionnez un module pour commencer.",
        );
  }
  for (const el of all("[data-done]"))
    if (state.done.includes(el.dataset.done!)) el.textContent = "✓";
  for (const el of all("[data-badge]"))
    el.textContent = earned(state, c, el.dataset.badge!)
      ? t("✓ Earned", "✓ Obtenu")
      : t("In progress", "À obtenir");
  for (const el of all("[data-missed]"))
    el.textContent = "(" + missed(state, c).size + ")";
  for (const el of all("[data-skill-score]")) {
    const ms = c.modules.filter((m) =>
      m.competencies.includes(el.dataset.skillScore!),
    );
    const result = (ids: string[]) => {
      let count = 0,
        right = 0;
      for (const id of ids) {
        const a = attempts(state, c, id).at(-1);
        if (a) {
          count += c.quizzes[id].ids.length;
          right += c.quizzes[id].ids.length - a.missed.length;
        }
      }
      return count ? right + "/" + count : t("Unassessed", "Aucun résultat");
    };
    el.textContent =
      t("Checks", "Quiz des leçons") +
      " · " +
      result(ms.flatMap((m) => m.lessons.map((l) => l.id))) +
      t("  |  Assessments", "  |  Quiz des modules") +
      " · " +
      result(ms.map((m) => m.id));
  }
  for (const el of all("[data-history],[data-score]")) {
    const id = (el.dataset.history || el.dataset.score)!;
    const current = attempts(state, c, id);
    el.textContent = current.length
      ? t("Best", "Meilleur score") +
        " " +
        Math.max(...current.map((a) => a.score)) +
        t("% · ", " % · ") +
        t("Last", "Dernier score") +
        " " +
        current.at(-1)!.score +
        t("%", " %")
      : t(
          "No current attempts",
          "Vous n’avez pas encore passé cette version du quiz.",
        );
    if (el.dataset.history)
      for (const a of state.attempts.filter((a) => a.quiz === id).reverse()) {
        const p = document.createElement("p");
        p.textContent =
          new Date(a.time).toLocaleString(lang) +
          " · " +
          a.score +
          "% " +
          (current.includes(a)
            ? ""
            : t("(previous version)", "(ancienne version)")) +
          (a.missed.length
            ? t(" · Review ", " · Revoir ") + a.missed.join(", ")
            : "");
        el.append(p);
      }
  }
  for (const b of all("[data-path-id]")) {
    const on = path.id === b.dataset.pathId;
    b.setAttribute("aria-pressed", String(on));
    if (on) b.textContent = t("✓ Following", "✓ Parcours sélectionné");
    b.onclick = () => {
      state.path = b.dataset.pathId!;
      save();
      refresh();
    };
  }
  for (const b of all("[data-add],[data-bookmark],[data-complete]")) {
    const { add, bookmark, complete } = b.dataset;
    const id = (add || bookmark || complete)!;
    const list = add ? state.custom : bookmark ? state.bookmarks : state.done;
    const on = list.includes(id);
    b.setAttribute("aria-pressed", String(on));
    if (!b.dataset.original) b.dataset.original = b.textContent;
    if (on)
      b.textContent = add
        ? t("✓ Remove from plan", "Retirer de mon parcours")
        : bookmark
          ? t("✓ Bookmarked", "✓ Dans mes favoris")
          : t("✓ Completed", "✓ Leçon terminée");
    else if (!b.children.length) b.textContent = b.dataset.original!;
    b.onclick = () => {
      toggle(list, id);
      save();
      refresh();
    };
  }
}
refresh();
for (const b of all<HTMLInputElement>("[data-cap]")) {
  b.checked = state.capstone.includes(b.dataset.cap!);
  b.onchange = () => {
    toggle(state.capstone, b.dataset.cap!);
    save();
    refresh();
  };
}
for (const b of all("[data-reset],[data-reset-quiz]"))
  b.onclick = () => {
    if (!ask()) return;
    if (b.dataset.resetQuiz)
      state.attempts = state.attempts.filter(
        (a) => a.quiz.replace(/^review-/, "") !== b.dataset.resetQuiz,
      );
    else state = reset(state, c, b.dataset.reset!);
    if (b.dataset.reset === "all") locked = false;
    save();
    refresh();
  };
const exp = one("#export"),
  imp = one<HTMLInputElement>("#import");
if (exp && imp) {
  exp.onclick = exportProgress;
  imp.onchange = async () => {
    const file = imp.files?.[0];
    if (!file) return;
    const msg = one("#import-state")!;
    try {
      if (file.size > 4000000) throw Error();
      const parsed = parseState(await file.text());
      for (const a of parsed.attempts) {
        const quiz = c.quizzes[a.quiz.replace(/^review-/, "")];
        if (!quiz || a.version !== quiz.version) continue;
        const keys = Object.keys(a.responses);
        if (
          !keys.length ||
          keys.some((id) => !quiz.ids.includes(id)) ||
          a.missed.some((id) => !keys.includes(id)) ||
          (!a.quiz.startsWith("review-") && keys.length !== quiz.ids.length) ||
          a.score !==
            Math.floor((100 * (keys.length - a.missed.length)) / keys.length)
        )
          throw Error("inconsistent attempt");
      }
      if (
        confirm(
          t(
            "Replace all local progress with this file?",
            "Remplacer votre progression dans ce navigateur par celle du fichier ?",
          ),
        )
      ) {
        state = parsed;
        locked = false;
        save();
        theme();
        refresh();
        msg.textContent = t("Progress imported.", "Progression importée.");
      }
    } catch {
      msg.textContent = t(
        "Invalid progress file. Nothing changed.",
        "Le fichier est invalide. Votre progression reste inchangée.",
      );
    }
    imp.value = "";
  };
}
for (const form of all<HTMLFormElement>("form[data-quiz]")) {
  const id = form.dataset.quiz!,
    revision = id === "revision";
  const fields = all<HTMLFieldSetElement>("fieldset", form);
  const result = one(".result", form)!,
    submit = one<HTMLButtonElement>("[type=submit]", form)!,
    retry = one("[data-retry]", form)!;
  function resetForm() {
    form.reset();
    result.textContent = "";
    submit.hidden = false;
    retry.hidden = true;
    const weak = missed(state, c);
    for (const f of fields) {
      f.hidden = revision && !weak.has(f.dataset.question!);
      f.disabled = false;
      one("[role=status]", f)!.textContent = "";
      for (const s of all("small", f)) s.hidden = true;
    }
    if (revision) {
      form.hidden = fields.every((f) => f.hidden);
      one("#empty")!.hidden = !form.hidden;
    }
  }
  resetForm();
  retry.onclick = () => {
    resetForm();
    form.scrollIntoView();
  };
  function answers(f: HTMLElement) {
    return all<HTMLInputElement>("input:checked", f).map((input) =>
      Number(input.value),
    );
  }
  function evaluate(f: HTMLFieldSetElement) {
    const ok = grade(answers(f), f.dataset.key!.split(",").map(Number));
    one("[role=status]", f)!.textContent = ok
      ? t("✓ Correct", "✓ Bonne réponse")
      : t(
          "✗ Review the explanation",
          "✗ Réponse incorrecte. Consultez le corrigé.",
        );
    for (const s of all("small", f)) s.hidden = false;
    return ok;
  }
  for (const b of all("[data-evaluate]", form))
    b.onclick = () => {
      const field = b.closest("fieldset")!;
      if (!answers(field).length) {
        one("[role=status]", field)!.textContent = t(
          "Select an answer",
          "Choisissez une réponse",
        );
        return;
      }
      evaluate(field);
    };
  for (const field of fields)
    field.onchange = () => {
      if (!one("small", field)?.hidden) evaluate(field);
    };
  form.onsubmit = (ev) => {
    ev.preventDefault();
    const shown = fields.filter((f) => !f.hidden);
    const missing = shown.find((f) => !answers(f).length);
    if (missing) {
      one("[role=status]", missing)!.textContent = t(
        "Select an answer",
        "Choisissez une réponse",
      );
      one("input", missing)!.focus();
      return;
    }
    const wrong: string[] = [],
      responses: Record<string, number[]> = {};
    for (const f of shown) {
      const q = f.dataset.question!;
      responses[q] = answers(f);
      if (!evaluate(f)) wrong.push(q);
      f.disabled = true;
    }
    const score = Math.floor(
      (100 * (shown.length - wrong.length)) / shown.length,
    );
    if (revision) {
      for (const [quiz, meta] of Object.entries(c.quizzes)) {
        const ids = meta.ids.filter((q) => q in responses);
        if (ids.length)
          state.attempts.push({
            quiz: "review-" + quiz,
            version: meta.version,
            time: Date.now(),
            score: Math.floor(
              (100 * ids.filter((q) => !wrong.includes(q)).length) / ids.length,
            ),
            missed: wrong.filter((q) => ids.includes(q)),
            responses: Object.fromEntries(ids.map((q) => [q, responses[q]])),
          });
      }
    } else
      state.attempts.push({
        quiz: id,
        version: c.quizzes[id].version,
        time: Date.now(),
        score,
        missed: wrong,
        responses,
      });
    save();
    refresh();
    result.textContent =
      score +
      t("% · ", " % · ") +
      (shown.length - wrong.length) +
      "/" +
      shown.length +
      (id.length === 3 || id === "final"
        ? score >= c.threshold
          ? t(" · Passed", " · Réussi")
          : t(" · Try again", " · Vous pouvez réessayer")
        : "") +
      (wrong.length
        ? t(
            " · See explanations above",
            " · Consultez les explications sous chaque réponse.",
          )
        : "");
    result.focus();
    submit.hidden = true;
    retry.hidden = false;
  };
  submit.disabled = false;
}
window.addEventListener("pageshow", (event) => {
  if (event.persisted) location.reload();
});
window.addEventListener("storage", (event) => {
  if (event.key !== key || !event.newValue || locked) return;
  try {
    state = parseState(event.newValue);
    state.lang = lang;
    root.dataset.mode = state.theme;
    theme();
    refresh();
  } catch {
    warning();
  }
});
root.setAttribute("data-ready", "");
