import fs from "node:fs";
import { dirname } from "node:path";
import { build } from "esbuild";
import { base, site } from "./html.ts";
import { pages } from "./pages.ts";
import {
  languages,
  data,
  catalog,
  sources,
  skills,
  paths,
  badges,
  exercises,
  curriculum,
} from "./data.ts";
import { key } from "../src/progress.ts";
const write = (name: string, text: string) => {
  fs.mkdirSync(dirname("dist/" + name), { recursive: true });
  fs.writeFileSync("dist/" + name, text);
};
fs.rmSync("dist", { recursive: true, force: true });
fs.cpSync("public", "dist", { recursive: true });
fs.copyFileSync("LICENSE", "dist/LICENSE.txt");
const docs: { id: string; title: string; text: string; lang: string }[] = [];
const urls: string[] = [];
for (const lang of languages) {
  const home = base + "/" + lang + "/";
  const add = (route: string, title: string, text: string) =>
    docs.push({ id: home + route, title, text, lang });
  const { modules } = data[lang];
  const counterpart = data[lang === "en" ? "fr" : "en"].modules;
  for (const m of modules) {
    const route = "learn/" + m.id + "/";
    add(route, m.title, [m.description, ...m.objectives].join(" "));
    for (const l of m.lessons) {
      const other = counterpart
        .find((o) => o.id === m.id)!
        .lessons.find((x) => x.id === l.id)!;
      add(
        route + l.id + "/",
        l.title,
        [l.objective, ...l.concepts, ...other.concepts, l.body].join(" "),
      );
    }
    for (const g of m.glossary)
      add(
        "glossary/#term-" + encodeURIComponent(g.term),
        g.term,
        [...g.aliases, g.definition, ...g.related].join(" "),
      );
  }
  for (const p of paths)
    add("paths/" + p.id + "/", p.title[lang], p.description[lang]);
  for (const [route, doc] of pages(lang)) {
    urls.push(site + route);
    write(route.slice(base.length + 1) + "index.html", doc);
  }
  write(lang + "/catalog.json", JSON.stringify(catalog(lang)));
}
write(
  "index.html",
  `<!doctype html><html lang="en"><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>CyberAI Academy</title><script src="./assets/start.js"></script><h1>CyberAI Academy</h1><a href="./en/">English</a> · <a href="./fr/" lang="fr">Français</a></html>`,
);
write(
  "assets/start.js",
  `let lang="en";try{if(JSON.parse(localStorage.getItem("${key}"))?.lang==="fr")lang="fr"}catch{}location.replace("./"+lang+"/")`,
);
write(
  "assets/theme.js",
  `try{if(JSON.parse(localStorage.getItem("${key}"))?.theme==="dark")document.documentElement.dataset.mode="dark"}catch{}`,
);
write("search.json", JSON.stringify(docs));
write(
  "curriculum.json",
  JSON.stringify(
    {
      format: 1,
      final: { en: data.en.quizzes.final, fr: data.fr.quizzes.final },
      curriculum,
      skills,
      paths,
      badges,
      exercises,
      sources,
      en: data.en.modules,
      fr: data.fr.modules,
    },
    null,
    2,
  ),
);
write(
  "sitemap.xml",
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
    urls.map((u) => "<url><loc>" + u + "</loc></url>").join("") +
    "</urlset>",
);
write(".nojekyll", "");
write(
  "notices.txt",
  [
    "lucide/LICENSE",
    "@fontsource-variable/inter/LICENSE",
    "minisearch/LICENSE.txt",
    "highlight.js/LICENSE",
    "markdown-it/LICENSE",
  ]
    .map(
      (path) => path + "\n" + fs.readFileSync("node_modules/" + path, "utf8"),
    )
    .join("\n\n"),
);
fs.copyFileSync(
  "node_modules/@fontsource-variable/inter/files/inter-latin-wght-normal.woff2",
  "dist/assets/inter.woff2",
);
await build({
  entryPoints: ["src/app.ts", "src/style.css"],
  outdir: "dist/assets",
  bundle: true,
  splitting: true,
  format: "esm",
  target: "es2022",
  minify: true,
  external: ["./inter.woff2"],
  legalComments: "eof",
});
console.log(urls.length, "localized pages,", docs.length, "search records");
