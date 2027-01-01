import * as icons from "lucide";
import MarkdownIt from "markdown-it";
import hljs from "highlight.js";
export const base = (process.env.BASE_PATH ?? "/cyberai-academy").replace(
  /\/+$/,
  "",
);
if (!/^(\/[a-zA-Z0-9_-]+)*$/.test(base)) throw Error("BASE_PATH");
export const site = process.env.SITE_URL || "https://stanfrbd.github.io";
export const esc = (text: unknown) =>
  String(text)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
export const icon = (name: string, size = 19) => {
  const nodes = (
    icons as unknown as Record<string, [string, Record<string, string>][]>
  )[name];
  if (!nodes) throw Error("Unknown icon " + name);
  return `<svg width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${nodes
    .map(
      ([tag, attr]) =>
        `<${tag} ${Object.entries(attr)
          .map(([k, v]) => k + '="' + esc(v) + '"')
          .join(" ")}/>`,
    )
    .join("")}</svg>`;
};
const md = new MarkdownIt({
  html: false,
  highlight: (s, lang) =>
    lang && hljs.getLanguage(lang)
      ? hljs.highlight(s, { language: lang }).value
      : esc(s),
});
md.validateLink = (url) => /^(https:\/\/|\/labs\/|#)/.test(url);
md.renderer.rules.table_open = () => '<div class="scroll" tabindex="0"><table>';
md.renderer.rules.table_close = () => "</table></div>";
export function article(body: string, collapsed?: number) {
  const headings: string[] = [];
  const html = md
    .render(body)
    .replaceAll('href="/labs/', 'href="' + base + "/labs/")
    .replace(/<h2>(.*?)<\/h2>/g, (_, s) => {
      headings.push(s);
      return '<h2 id="s' + headings.length + '">' + s + "</h2>";
    });
  if (!collapsed) return { headings, html };
  const parts = html.split(/(?=<h2 id="s[0-9]+">)/);
  const n = parts.findIndex((block) =>
    block.startsWith('<h2 id="s' + collapsed + '">'),
  );
  if (n < 0) throw Error("Missing section " + collapsed);
  parts[n] =
    parts[n].replace(
      /^<h2 id="(s[0-9]+)">(.*?)<\/h2>/,
      '<details class="expand" id="$1"><summary>$2</summary>',
    ) + "</details>";
  return { headings, html: parts.join("") };
}
