import { base, site, esc as e, icon as i, article } from "./html.ts";
import {
  curriculum,
  data,
  skills,
  paths,
  sources,
  badges,
  type Module,
  type Lesson,
} from "./data.ts";
import { duration, sum, type Q, type Lang } from "../src/model.ts";
import { simulation } from "./simulation.ts";
export const repo = "https://github.com/stanfrbd/cyberai-academy";
const pathIcons = [
  "Layers",
  "Radar",
  "Fingerprint",
  "ShieldCheck",
  "Workflow",
  "Cpu",
];
const moduleIcons = [
  "BrainCircuit",
  "Blocks",
  "MessageSquareText",
  "Library",
  "Cable",
  "Workflow",
  "Cpu",
  "ShieldCheck",
  "Radar",
  "Fingerprint",
  "ChartNoAxesCombined",
  "GraduationCap",
];
const join = (xs: string[]) => xs.join("");
export function pages(lang: Lang) {
  const t = (a: string, b: string) => (lang === "en" ? a : b);
  const { modules: ms, lessons: ls, quizzes, core } = data[lang];
  const home = base + "/" + lang + "/";
  const link = (route: string, label: string, cl = "") =>
    `<a href="${home + route}" class="${cl}">${label}</a>`;
  const button = (attrs: string, label: string, cl = "btn") =>
    `<button type="button" class="${cl}" ${attrs}>${label}</button>`;
  const mOf = (id: string) => ms.find((m) => m.id === id.slice(0, 3))!;
  const lOf = (id: string) => ls.find((l) => l.id === id)!;
  const learn = (id: string) =>
    "learn/" + id.slice(0, 3) + "/" + (id.length > 3 ? id + "/" : "");
  const named = (id: string) =>
    link(learn(id), e((id.length > 3 ? lOf(id) : mOf(id)).title));
  const levels = [
    t("All levels", "Tous niveaux"),
    t("Beginner", "Débutant"),
    t("Intermediate", "Intermédiaire"),
    t("Advanced", "Avancé"),
  ];
  const labels = {
    curriculum: t("Curriculum", "Programme"),
    paths: t("Learning paths", "Parcours"),
    dashboard: t("Dashboard", "Tableau de bord"),
    more: t("Resources", "Ressources"),
    quizzes: t("Quizzes", "Quiz"),
    revision: t("Revision", "Révisions"),
    skills: t("Competencies", "Compétences"),
    badges: t("Badges", "Badges"),
    glossary: t("Glossary", "Glossaire"),
    sources: t("Bibliography", "Bibliographie"),
    settings: t("Progress settings", "Gérer ma progression"),
    about: t("About", "À propos"),
    contribute: t("Contribute", "Contribuer"),
    search: t("Search", "Recherche"),
    custom: t("My learning plan", "Parcours personnalisé"),
    lab: t("Simulations", "Simulations"),
  };
  const L = (id: keyof typeof labels) => link(id + "/", labels[id]);
  const cap = t("Optional capstone", "Projet de fin de parcours (facultatif)");
  const start = t("Start learning", "Commencer");
  const titleOf = (ids: string[]) =>
    ids
      .map((id) => e(skills.find((s) => s.id === id)!.title[lang]))
      .join(" · ");
  const prereq = (arr: string[]) =>
    `<p class="meta">${t("Recommended first", "Pour bien démarrer")} · ${arr.map(named).join(", ") || t("Basic scripting and security concepts", "Connaître les bases des scripts et de la cybersécurité")}</p>`;
  const stamp = (name: string, n: number) =>
    `<span class="stamp color${n % 6}">${i(name, 25)}</span>`;
  const meter = (ids: string[], custom = false) =>
    `<div data-stats="${custom ? "custom" : ids.join(",")}"><progress aria-label="${t("Lessons completed", "Leçons terminées")}" value="0" max="1"></progress><small></small></div>`;
  const list = (arr: string[]) =>
    "<ul>" + join(arr.map((s) => "<li>" + e(s) + "</li>")) + "</ul>";
  const header = (title: string, desc = "", over = "") =>
    `<header class="intro">${over ? '<div class="over">' + over + "</div>" : ""}<h1>${title}</h1>${desc ? "<p>" + desc + "</p>" : ""}</header>`;
  const row = (route: string, name: string, label: string, mark = "") =>
    link(
      route,
      `${mark}<span class="grow">${name}${label ? "<small>" + label + "</small>" : ""}</span>${i("ChevronRight")}`,
      "row",
    );
  const learning = (l: Lesson) =>
    row(
      learn(l.id),
      e(l.title),
      duration(l.minutes),
      `<span data-done="${l.id}" class="number">${l.id.slice(-2)}</span>`,
    );
  const pathCards = (n = paths.length) =>
    `<div class="grid paths">${join(
      paths.slice(0, n).map((p, j) => {
        const selected = p.modules.map(mOf);
        return link(
          "paths/" + p.id + "/",
          `<div class="apart">${stamp(pathIcons[j % 6], j)}${i("ArrowUpRight", 21)}</div><h3>${e(p.title[lang])}</h3><p>${e(p.description[lang])}</p><div class="meta">${i("Layers", 16)}${selected.length} modules <b>·</b> ${i("Clock", 16)}${duration(sum(selected.map((m) => m.minutes)))}</div>${n === paths.length ? meter(p.modules) : ""}`,
          "card",
        );
      }),
    )}</div>`;
  const add = (m: Module) =>
    button(
      'data-add="' + m.id + '"',
      i("Plus") + t("Add to plan", "Ajouter à mon parcours"),
      "btn compact",
    );
  function moduleRow(m: Module, extra = false) {
    const n = ms.indexOf(m);
    return `<section class="mod" data-module="${m.id}" data-level="${m.level}" data-skill="${m.competencies.join(" ")}" data-time="${m.minutes}" data-path="${paths
      .filter((p) => p.modules.includes(m.id))
      .map((p) => p.id)
      .join(
        " ",
      )}">${stamp(moduleIcons[n] || "Book", n)}<div class="grow"><div class="over">${m.id === "m12" ? cap : (m.optional ? t("Optional · ", "Facultatif · ") : "") + "Module " + m.id.slice(-2)} · ${levels[m.level]} · ${duration(m.minutes)}</div><h2>${link(learn(m.id), e(m.title))}</h2><p>${e(m.description)}</p>${extra ? prereq(m.prerequisites) : ""}${meter([m.id])}</div><div class="actions">${add(m)}${link("quiz/" + m.id + "/", labels.quizzes + " " + i("ArrowRight", 16), "sub")}</div></section>`;
  }
  const controls = `<div class="tools">${L("dashboard")}${L("custom")}${L("skills")}${L("badges")}${L("revision")}${L("settings")}</div>`;
  const gridLinks = `<div class="tools">${L("curriculum")}${L("quizzes")}${L("lab")}${L("glossary")}${L("sources")}${link(learn("m12"), cap)}</div>`;
  const results = new Map<string, string>();
  function page(
    route: string,
    title: string,
    body: string,
    cl = "",
    description = "",
  ) {
    const switchTo = base + t("/fr/", "/en/") + route;
    const active = route.split("/")[0];
    const nav = [
      ["curriculum", labels.curriculum],
      ["paths", labels.paths],
      ["dashboard", labels.dashboard],
    ]
      .map(([k, v]) =>
        link(
          k + "/",
          v,
          active === k || (k === "curriculum" && active === "learn")
            ? "active"
            : "",
        ),
      )
      .join("");
    const more = `<details class="drop"><summary>${labels.more} ${i("ChevronDown", 15)}</summary><div>${gridLinks}${controls}${L("about")}${L("contribute")}</div></details>`;
    const brand = link(
      "",
      `<img src="${base}/mark.svg" width="32" height="36" alt="">CyberAI<span>Academy</span>`,
      "brand",
    );
    const desc = e(
      description ||
        title +
          " · " +
          t(
            "Free applied AI training for cybersecurity professionals.",
            "Formation gratuite en IA appliquée à la cybersécurité.",
          ),
    );
    const local = t(
      "Progress stays in this browser.",
      "Votre progression reste dans ce navigateur.",
    );
    const target = home + route;
    const asset = base + "/assets/";
    const doc = `<!doctype html><html lang="${lang}" data-base="${base}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="referrer" content="no-referrer"><meta http-equiv="Content-Security-Policy" content="default-src 'self'; object-src 'none'; base-uri 'none'; form-action 'none'; connect-src 'self'"><title>${e(title)} · CyberAI Academy</title><meta name="description" content="${desc}"><link rel="canonical" href="${site + target}"><link rel="alternate" hreflang="en" href="${site + base}/en/${route}"><link rel="alternate" hreflang="fr" href="${site + base}/fr/${route}"><link rel="icon" href="${base}/mark.svg"><script src="${asset}theme.js"></script><link rel="stylesheet" href="${asset}style.css"><script type="module" src="${asset}app.js"></script></head>
<body><a class="skip" href="#main">${t("Skip to content", "Aller au contenu")}</a>
<header class="bar"><div class="wrap">${brand}<nav aria-label="${t("Main", "Navigation principale")}">${nav}${more}</nav>
<div class="utility"><a href="${home}search/" aria-label="${labels.search}" class="find">${i("Search", 18)}<span>${labels.search}</span><kbd>/</kbd></a>
<a class="lang" href="${switchTo}" hreflang="${t("fr", "en")}" aria-label="${t("FR · Passer au français", "EN · Passer à l’anglais")}">${i("Globe", 17)}${t("FR", "EN")}</a>
${button('data-theme aria-label="' + t("Dark mode", "Mode sombre") + '"', i("Moon") + i("Sun"), "icon")}
<button type="button" class="menu icon" aria-label="Menu" aria-expanded="false" aria-controls="mobile">${i("Menu", 23)}</button></div></div>
<nav id="mobile" hidden>${nav}${gridLinks.replace(L("curriculum"), "")}${controls.replace(L("dashboard"), "")}${L("about")}${L("contribute")}</nav></header>
<div id="alert" role="alert" class="wrap"></div>
<main id="main" class="${cl || "wrap page"}">${body}</main>
<footer><div class="wrap"><div>${brand}<p>${t("Learn at your pace. Build real skills. Defend smarter.", "Apprenez à votre rythme. Exercez-vous sur des cas concrets. Protégez mieux vos systèmes.")}</p><small>MIT · ${local}</small></div><div>${L("curriculum")}${L("paths")}${L("lab")}${L("quizzes")}</div><div>${L("about")}${L("contribute")}${L("settings")}<a href="${repo}">GitHub ${i("ArrowUpRight", 15)}</a></div></div></footer>
</body></html>`;
    if (results.has(target)) throw Error(target);
    results.set(target, doc);
  }
  page(
    "",
    t(
      "Applied AI for Defensive Cybersecurity",
      "IA appliquée à la cybersécurité défensive",
    ),
    `<section class="hero"><div class="wrap"><div class="hero-copy">
<div class="eyebrow">${i("GraduationCap", 19)} ${t("Free & open-source academy", "Formation libre et gratuite")}</div>
<h1>${t("Applied AI for<br><em>Defensive Cybersecurity</em>", "L’IA appliquée à la<br><em>cybersécurité défensive</em>")}</h1>
<p>${t("Learn to build, evaluate and secure AI workflows for threat hunting, incident response and security operations.", "Apprenez à utiliser l’IA pour trier les alertes, rechercher des menaces et enquêter sur un incident. Vérifiez ses réponses et gardez le contrôle des décisions.")}</p>
<div class="flex ctas">${link(learn(ls[0].id), start + i("ArrowRight"), "btn primary resume")}${link("curriculum/", i("BookOpen") + t("Browse curriculum", "Voir le programme"), "btn")}</div>
<div class="facts">${i("Layers", 17)}${ms.length} modules <b>·</b> ${i("Clock", 17)}${duration(core)} ${t("core", "de cours et de pratique")} <b>·</b> ${i("Languages", 18)} ${t("English &amp; Français", "Français et anglais")}</div>
</div><img class="stack" src="${base}/stack.svg" alt="" width="640" height="500"></div></section>
<section class="wrap section"><div class="apart"><h2>${labels.paths}</h2>${link("paths/", t("View all paths", "Tous les parcours") + i("ArrowRight", 17), "sub")}</div>
<p>${t("Choose a path that fits your role, or build your own.", "Choisissez un parcours adapté à votre métier ou créez le vôtre.")}</p>${pathCards(3)}
<div class="band">${i("GraduationCap", 32)}<div class="grow"><strong>${cap}</strong><p>${e(mOf("m12").title)} · ${duration(mOf("m12").minutes)}</p></div>${link(learn("m12"), t("View project", "Voir le projet") + i("ArrowRight"), "btn")}</div></section>`,
    "home",
  );
  page(
    "paths/",
    labels.paths,
    header(
      labels.paths,
      t(
        "Start anywhere. Lessons count across every path.",
        "Commencez par la leçon de votre choix. Une fois terminée, elle est comptabilisée dans tous les parcours qui la proposent.",
      ),
    ) +
      link("custom/", i("ListPlus") + labels.custom, "btn primary") +
      pathCards(),
  );
  for (const p of paths) {
    const selected = p.modules.map(mOf);
    page(
      "paths/" + p.id + "/",
      p.title[lang],
      header(e(p.title[lang]), e(p.description[lang]), L("paths")) +
        `<p>${duration(sum(selected.map((m) => m.minutes)))} · ${titleOf([...new Set(selected.flatMap((m) => m.competencies))])}</p>${prereq(selected[0].prerequisites)}${meter(p.modules)}<div class="flex">${link(learn(selected[0].lessons[0].id), start + i("ArrowRight"), "btn primary")}${button('data-path-id="' + p.id + '"', t("Follow path", "Suivre ce parcours"))}</div>` +
        join(selected.map((m) => moduleRow(m))),
    );
  }
  const select = (key: string, name: string, opts: [string, string][]) =>
    `<select aria-label="${name}" data-filter="${key}"><option value="">${name}</option>${join(opts.map(([v, s]) => `<option value="${v}">${e(s)}</option>`))}</select>`;
  const noHits = `<p id="none" hidden role="status">${t("No matches. Try fewer filters.", "Aucun résultat. Essayez de retirer un filtre ou de modifier votre recherche.")}</p>`;
  const filter = `<input type="search" aria-label="${labels.search}" placeholder="${labels.search}…" data-filter="text">`;
  page(
    "curriculum/",
    labels.curriculum,
    header(
      labels.curriculum,
      t(
        "All modules are open. Time includes practice and assessment.",
        "Vous pouvez commencer par le module de votre choix. Le temps indiqué comprend les exercices et les quiz.",
      ),
    ) +
      gridLinks +
      `<div class="filters">${filter}${select(
        "skill",
        labels.skills,
        skills.map((s) => [s.id, s.title[lang]]),
      )}${select(
        "level",
        levels[0],
        levels.slice(1).map((s, j) => [String(j + 1), s]),
      )}${select(
        "time",
        t("Duration", "Durée"),
        [...new Set(ms.map((m) => m.minutes))]
          .sort((a, b) => a - b)
          .map((n) => [String(n), "≤ " + duration(n)]),
      )}${select(
        "path",
        t("Specialization", "Spécialité"),
        paths.slice(1).map((p) => [p.id, p.title[lang]]),
      )}</div>` +
      noHits +
      join(ms.map((m) => moduleRow(m, true))),
  );
  page(
    "custom/",
    labels.custom,
    header(
      labels.custom,
      t(
        "Add or remove modules at any time. Changes save automatically.",
        "Ajoutez les modules qui vous intéressent. Vous pouvez modifier votre sélection à tout moment. Ce navigateur l’enregistre automatiquement.",
      ),
    ) +
      meter([], true) +
      button(
        'data-path-id="custom"',
        t("Follow my plan", "Suivre ce parcours"),
      ) +
      join(ms.map((m) => moduleRow(m))),
  );
  const source = (id: string) => {
    const s = sources.find((s) => s.id === id)!;
    return `<li><a href="${e(s.url)}">${e(s.title)} ↗</a><small>${e(s.publisher)}${s.date ? " · " + e(s.date) : ""} · ${t("Reviewed", "Consulté le")} ${s.accessed}</small></li>`;
  };
  const capCheck = `<section class="panel"><h2>${t("Project self-assessment", "Faire le point sur mon projet")}</h2>${join(
    [
      [
        "scope",
        t(
          "I defined the scope, model and limits.",
          "J’ai précisé la tâche à réaliser, justifié le choix du modèle et décrit ses limites.",
        ),
      ],
      [
        "data",
        t(
          "My synthetic inputs produce traceable structured results.",
          "J’ai testé le format des réponses sur des données fictives et vérifié que chaque résultat renvoie à sa source.",
        ),
      ],
      [
        "controls",
        t(
          "I tested read-only constraints and human approval.",
          "J’ai vérifié que l’outil ne peut que lire les données autorisées et que les décisions sensibles exigent l’accord d’une personne habilitée.",
        ),
      ],
      [
        "evaluation",
        t(
          "I recorded errors, costs and residual risks.",
          "J’ai recensé les erreurs, estimé les coûts et décrit les risques qui subsistent.",
        ),
      ],
    ].map(
      ([id, l]) =>
        `<label class="choice"><input type="checkbox" data-cap="${id}">${l}</label>`,
    ),
  )}</section>`;
  function form(id: string, qs: Q[], instant = false) {
    const revision = id === "revision";
    return `<form data-quiz="${id}" class="quiz"><noscript>${t("Enable JavaScript for scoring.", "Activez JavaScript pour vérifier vos réponses.")}</noscript>
 ${join(
   qs.map(
     (
       q,
       n,
     ) => `<fieldset data-question="${q.id}" data-key="${q.correct.join(",")}" ${revision ? "hidden" : ""}>
 <legend><span class="over">${revision ? q.id : n + 1 + " / " + qs.length} · ${q.correct.length > 1 ? t("Select all that apply", "Cochez toutes les bonnes réponses") : t("Select one", "Choisissez une seule réponse")}</span>${e(q.prompt)}</legend>
 ${join(q.options.map((o, j) => `<label class="choice"><input type="${q.correct.length === 1 ? "radio" : "checkbox"}" name="${q.id}" value="${j}"><span>${e(o)}<small hidden>${q.correct.includes(j) ? "✓ " + t("Correct answer", "Bonne réponse") : "✗ " + t("Incorrect", "Réponse incorrecte")} · ${e(q.feedback[j])}</small></span></label>`))}
 <div class="apart">${instant ? button("data-evaluate", t("Check answer", "Vérifier ma réponse"), "btn compact") : ""}<span role="status"></span>${link(learn(q.lesson), i("BookOpen", 16) + t("Review lesson", "Relire la leçon"), "sub")}</div>
 </fieldset>`,
   ),
 )}
 <p class="result" tabindex="-1" role="status"></p><div class="flex"><button class="btn primary" type="submit" disabled>${instant ? t("Save results", "Enregistrer mes réponses") : t("Submit answers", "Valider les réponses")}</button>${button("data-retry hidden", t("Retry", "Réessayer"))}</div>
 ${revision ? "" : `<details><summary>${t("Attempt history", "Historique des tentatives")}</summary><div data-history="${id}"></div>${button('data-reset-quiz="' + id + '"', t("Reset results", "Effacer les résultats"))}</details>`}</form>`;
  }
  const quizLink = (id: string) =>
    link(
      "quiz/" + id + "/",
      i("ClipboardCheck") + t("Take quiz", "Passer le quiz"),
      "btn",
    );
  const simLinks: string[] = [];
  for (const m of ms) {
    const over =
      L("curriculum") +
      " / " +
      (m.id === "m12"
        ? cap
        : (m.optional ? t("Optional · ", "Facultatif · ") : "") +
          "Module " +
          m.id.slice(-2));
    page(
      learn(m.id),
      m.title,
      header(e(m.title), e(m.description), over) +
        `<div class="info">${duration(m.minutes)} · ${levels[m.level]} · ${titleOf(m.competencies)}</div>${prereq(m.prerequisites)}<div class="flex">${link(learn(m.lessons[0].id), start + i("ArrowRight"), "btn primary")}${add(m)}${quizLink(m.id)}</div><h2>${t("Learning objectives", "Objectifs pédagogiques")}</h2>${list(m.objectives)}${meter([m.id])}${join(m.lessons.map(learning))}${row("quiz/" + m.id + "/", t("Module assessment", "Évaluation du module"), curriculum.quizMinutes + " min · " + m.quiz.length + " questions", i("ClipboardCheck"))}${m.optional ? capCheck : ""}`,
      "wrap page narrow",
    );
    page(
      "quiz/" + m.id + "/",
      m.title,
      header(
        e(m.title),
        `${curriculum.quizMinutes} min · ${curriculum.threshold}${t("%", " %")} ${t("to pass · Practice only, no certification", "de bonnes réponses pour réussir · Quiz sans valeur de certification")}`,
        L("quizzes") + " / " + named(m.id),
      ) +
        form(m.id, m.quiz) +
        link("revision/", labels.revision + i("ArrowRight"), "sub"),
      "wrap page narrow",
    );
    for (const l of m.lessons) {
      const n = ls.indexOf(l),
        { headings, html } = article(
          l.body,
          curriculum.expansions[l.id]?.section,
        );
      const prev = ls[n - 1],
        next = ls[n + 1];
      const sim = simulation(l.id, lang);
      if (sim)
        simLinks.push(
          row(
            learn(l.id) + "#simulation",
            e(l.title),
            e(m.title),
            i("FlaskConical"),
          ),
        );
      const side = `<strong>${e(m.title)}</strong>${meter([m.id])}${join(m.lessons.map((x) => link(learn(x.id), x.id.slice(-2) + " · " + e(x.title), x.id === l.id ? "current" : "")))}${quizLink(m.id)}`;
      const check = t("Knowledge check", "Testez vos connaissances");
      const refs = t("References", "Références");
      const toc = `<strong>${t("On this page", "Dans cette leçon")}</strong>${join(headings.map((h, j) => `<a href="#s${j + 1}">${h}</a>`))}${sim ? '<a href="#simulation">Simulation</a>' : ""}<a href="#check">${check}</a><a href="#refs">${refs}</a>`;
      page(
        learn(l.id),
        l.title,
        `<div class="crumb">${over} / ${named(m.id)}</div>
 <div class="reader" data-reading="${l.id}"><aside>${side}</aside>
 <article><details class="mobile-index"><summary>${t("Module & contents", "Module et sommaire")}</summary>${side}${toc}</details>
 <div class="apart"><span class="meta">${i("Clock", 16)}${duration(l.minutes)} · ${levels[m.level]}</span>${button('data-bookmark="' + l.id + '"', i("Bookmark") + t("Bookmark", "Ajouter aux favoris"), "btn compact")}</div>
 <h1>${e(l.title)}</h1>
 <div class="callout"><strong>${t("Your objective", "Votre objectif")}</strong><p>${e(l.objective)}</p><small>${l.concepts.map(e).join(" · ")}</small></div>
 ${prereq(l.prerequisites)}<div class="prose">${html}</div>${sim}
 <h2 id="check">${check}</h2>${form(l.id, l.checks, true)}
 <details id="refs" open><summary>${refs}</summary><ul class="refs">${join(l.sources.map(source))}</ul></details>
 <div class="flex">${button('data-complete="' + l.id + '"', i("Check") + t("Mark complete", "Terminer la leçon"), "btn primary")}${quizLink(m.id)}</div>
 <nav class="apart steps">${prev ? link(learn(prev.id), "← " + t("Previous", "Leçon précédente")) : "<span></span>"}${next ? link(learn(next.id), (next.id === "m12-l01" ? cap : t("Next lesson", "Leçon suivante")) + " →") : named(m.id)}</nav>
 </article><aside>${toc}</aside></div>`,
        "wrap lesson",
        l.objective,
      );
      page(
        "quiz/" + l.id + "/",
        l.title,
        header(e(l.title), check, L("quizzes") + " / " + named(l.id)) +
          form(l.id, l.checks, true),
        "wrap page narrow",
      );
    }
  }
  page(
    "lab/",
    labels.lab,
    header(
      labels.lab,
      t(
        "Explore synthetic scenarios without a live model.",
        "Entraînez-vous à partir de données fictives. Chaque simulation se déroule dans votre navigateur, sans connexion à un modèle d’IA.",
      ),
    ) + join(simLinks),
  );
  const comprehensive = t(
    "Optional comprehensive assessment",
    "Quiz de fin de parcours (facultatif)",
  );
  page(
    "quiz/final/",
    comprehensive,
    header(
      comprehensive,
      t(
        "One decision per core module. Allow 15 minutes.",
        "Prévoyez 15 minutes pour répondre à une question sur chacun des 11 modules du tronc commun.",
      ),
      L("quizzes"),
    ) + form("final", quizzes.final),
    "wrap page narrow",
  );
  page(
    "quizzes/",
    labels.quizzes,
    header(
      labels.quizzes,
      t(
        "Try any assessment or review a lesson before answering.",
        "Choisissez le quiz d’un module ou entraînez-vous sur une leçon. Vous pouvez recommencer autant de fois que vous le souhaitez.",
      ),
    ) +
      link("revision/", labels.revision, "btn primary") +
      " " +
      link("quiz/final/", comprehensive, "btn") +
      join(
        ms.map(
          (m) =>
            `<section class="panel"><div class="apart"><h2>${e(m.title)}</h2>${quizLink(m.id)}</div><p data-score="${m.id}"></p><details><summary>${t("Lesson checks", "Quiz de chaque leçon")}</summary>${join(m.lessons.map((l) => row("quiz/" + l.id + "/", e(l.title), l.checks.length + " questions")))}</details></section>`,
        ),
      ),
  );
  page(
    "revision/",
    labels.revision,
    header(
      labels.revision,
      t(
        "Practice questions missed on your latest response. A correct retry clears the item. Original quiz scores stay in history.",
        "Retrouvez ici les questions auxquelles vous avez mal répondu. Dès que vous donnez la bonne réponse, la question disparaît de cette liste. Vos scores aux quiz restent inchangés.",
      ),
    ) +
      `<p id="empty">${t("Nothing to review yet.", "Vous n’avez aucune question à revoir pour le moment.")} ${L("quizzes")}</p>` +
      form("revision", Object.values(quizzes).flat()),
    "wrap page narrow",
  );
  const badgeCards = `<p>${t("Complete each lesson and score at least", "Pour obtenir le badge d’un module, terminez toutes ses leçons et obtenez au moins")} ${curriculum.threshold}${t("%", " %")} ${t("on the module quiz. The capstone also requires the project checklist. These are personal milestones.", "au quiz du module. Pour le projet de fin de parcours, remplissez également la grille d’autoévaluation. Ces badges vous permettent de suivre vos progrès.")}</p><div class="grid">${join(badges.map((b, j) => link(learn(b.module), stamp("Award", j) + "<h3>" + e(b.title[lang]) + '</h3><span data-badge="' + b.module + '"></span>', "card")))}</div>`;
  page("badges/", labels.badges, header(labels.badges) + controls + badgeCards);
  const skillRows = join(
    skills.map((s) => {
      const list = ms.filter((m) => m.competencies.includes(s.id));
      return `<section class="panel"><h2>${e(s.title[lang])}</h2><p>${e(s.description[lang])}</p>${meter(list.map((m) => m.id))}<p data-skill-score="${s.id}"></p><details><summary>${t("Related lessons", "Leçons associées")}</summary>${join(list.flatMap((m) => m.lessons.map(learning)))}</details></section>`;
    }),
  );
  page(
    "skills/",
    labels.skills,
    header(
      labels.skills,
      t(
        "Completion counts marked lessons. Checks and assessments show correct answers on the latest graded attempts. Unanswered questions are excluded.",
        "La barre de progression indique combien de leçons vous avez terminées. Les scores indiquent combien de bonnes réponses vous avez données à votre dernier essai pour chaque quiz. Les quiz que vous n’avez pas encore passés ne comptent pas.",
      ),
    ) +
      controls +
      skillRows,
  );
  page(
    "dashboard/",
    labels.dashboard,
    header(labels.dashboard) +
      controls +
      `<section class="panel"><div class="apart"><h2>${t("Core progress", "Progression dans le tronc commun")}</h2>${link(learn(ls[0].id), start + i("ArrowRight"), "btn primary resume")}</div>${meter(ms.filter((m) => !m.optional).map((m) => m.id))}</section>
<div class="two"><section class="panel"><h2>${t(labels.custom, "Parcours suivi")}</h2>${join([...paths, { id: "custom", title: { en: labels.custom, fr: labels.custom } }].map((p) => `<div data-current="${p.id}" hidden>${link(p.id === "custom" ? "custom/" : "paths/" + p.id + "/", e(p.title[lang]))}<div data-stats="active"><progress value="0" max="1" aria-label="${t(labels.custom, "Progression dans le parcours suivi")}"></progress><small></small></div></div>`))}${link("custom/", t(labels.custom, "Personnaliser mon parcours"))}</section><section class="panel"><h2>${t("Recommended next", "Activité conseillée")}</h2><div id="next"></div>${link("revision/", labels.revision + " <span data-missed></span>", "sub")}</section></div>
<div class="two"><section><h2>${t("Recently opened", "Dernières leçons consultées")}</h2><div data-list="recent"></div></section><section><h2>${t("Bookmarks", "Favoris")}</h2><div data-list="bookmarks"></div></section></div>
<h2>${labels.skills}</h2><div class="two">${skillRows}</div><h2>${labels.badges}</h2>${badgeCards}`,
  );
  const categories = {
    docs: t("Documentation", "Documentation"),
    paper: t("Research", "Publications scientifiques"),
    standard: t("Standards & guidance", "Normes et guides"),
    repo: t("Repositories", "Dépôts"),
    community: t("Community", "Communauté"),
    course: t("Courses", "Cours"),
  };
  page(
    "sources/",
    labels.sources,
    header(labels.sources) +
      gridLinks +
      `<div class="filters">${filter}${select("category", t("Category", "Catégorie"), Object.entries(categories))}</div>` +
      noHits +
      `<ul class="refs">${join(
        sources.map((s) =>
          source(s.id)
            .replace(
              "<li>",
              '<li data-module data-category="' + s.category + '">',
            )
            .replace(
              "</li>",
              `<small>${categories[s.category]} · ${join(ls.filter((l) => l.sources.includes(s.id)).map((l) => link(learn(l.id), l.id + " ")))}</small></li>`,
            ),
        ),
      )}</ul>`,
  );
  page(
    "glossary/",
    labels.glossary,
    header(labels.glossary) +
      gridLinks +
      filter +
      noHits +
      join(
        ms
          .flatMap((m) => m.glossary)
          .sort((a, b) => a.term.localeCompare(b.term, lang))
          .map(
            (g) =>
              `<section class="term" data-module id="term-${encodeURIComponent(g.term)}"><h2>${e(g.term)}</h2><small>${g.aliases.map(e).join(" · ")}</small><p>${e(g.definition)}</p>${named(g.lesson)}<small>${t("Related", "Voir aussi")} · ${g.related.map(e).join(", ")}</small></section>`,
          ),
      ),
  );
  page(
    "search/",
    labels.search,
    header(
      labels.search,
      t(
        "Search lessons, paths and terms in both languages.",
        "Recherchez des leçons, des parcours et des termes dans les deux langues.",
      ),
    ) +
      `<input type="search" id="search" aria-label="${labels.search}" placeholder="MCP, RAG, DFIR…"><p role="status" id="matches"></p><div id="results"></div>`,
  );
  page(
    "settings/",
    labels.settings,
    header(
      labels.settings,
      t(
        "Data stays in this browser, with no automatic sync. Import replaces all local records after confirmation. Use only your own progress files.",
        "Votre progression est enregistrée dans ce navigateur. Pour la retrouver sur un autre appareil, exportez-la dans un fichier JSON, puis importez ce fichier sur l’autre appareil. Après confirmation, les données du fichier remplaceront celles du navigateur. Utilisez uniquement vos propres fichiers.",
      ),
    ) +
      controls +
      `<div class="panel">${button('id="export"', t("Export JSON", "Exporter en JSON"), "btn primary")}<label>${t("Import JSON", "Importer un fichier JSON")}<input id="import" type="file" accept=".json,application/json"></label><p role="status" id="import-state"></p></div><h2>${t("Clear progress", "Réinitialiser ma progression")}</h2><p>${t("Remove lesson status, history and bookmarks. Reset a single quiz from its attempt history.", "La réinitialisation efface les leçons terminées, les scores et les favoris du module choisi. Pour effacer les résultats d’un seul quiz, ouvrez son historique.")}</p>${button('data-reset="all"', t("Reset all progress", "Tout réinitialiser"), "btn danger")}${join(ms.map((m) => `<div class="apart line">${e(m.title)}${button('data-reset="' + m.id + '"', t("Reset module", "Réinitialiser ce module"), "btn compact")}</div>`))}`,
    "wrap page narrow",
  );
  page(
    "about/",
    labels.about,
    header(
      labels.about + " · CyberAI Academy",
      t(
        "Free, open-source applied AI education for security professionals. No account, telemetry or paid AI required.",
        "CyberAI Academy propose une formation libre et gratuite aux professionnels de la cybersécurité qui souhaitent utiliser l’IA dans leur métier. Vous n’avez besoin ni d’un compte ni d’un abonnement à un service d’IA.",
      ),
    ) +
      `<p>${t("Assume basic scripting, systems, networks and logs. Start with any lesson. Use synthetic data only. Keep real investigations in approved systems. Progress is local and self-reported.", "Pour commencer, il suffit de savoir lire des journaux, comprendre un script simple et connaître les bases des systèmes et des réseaux. Aucune expérience en IA n’est nécessaire. Choisissez librement votre première leçon. Utilisez les données fictives des exercices et réservez vos enquêtes réelles aux outils autorisés par votre organisation. Le site enregistre votre progression dans votre navigateur et ne la transmet à aucun service de suivi.")}</p>${gridLinks}<p>MIT · <a href="${base}/notices.txt">${t("Third-party notices", "Licences tierces")}</a> · ${L("contribute")}</p>`,
    "wrap page narrow",
  );
  page(
    "contribute/",
    labels.contribute,
    header(labels.contribute) +
      `<p>${t("Fork the repository. Copy a lesson template, check the original sources and add a worked defensive case. Update both languages and explain every quiz option.", "Créez votre copie du dépôt sur GitHub (un fork). Partez d’un modèle de leçon et vérifiez les sources. Proposez un cas concret de cybersécurité avec sa solution commentée. Rédigez les versions française et anglaise et expliquez pourquoi chaque réponse du quiz est juste ou fausse.")}</p><p>${t("Run the checks and review the mobile preview before opening a pull request. Never submit real evidence or credentials.", "Exécutez les tests et relisez la leçon sur un écran de téléphone avant d’envoyer votre proposition. N’incluez jamais de données issues d’un incident réel, de mots de passe ou de clés d’accès.")}</p><pre>npm ci
npm run check
npm run dev</pre><a href="${repo}/blob/main/CONTRIBUTING.md" class="btn primary">GitHub ${i("ArrowUpRight")}</a>`,
    "wrap page narrow",
  );
  return results;
}
