import fs from "node:fs";
import path from "node:path";
import { base, site } from "./html.ts";

if (base !== "/cyberai-academy" || site !== "https://stanfrbd.github.io") {
  throw Error("Use the repository Pages settings for this snapshot.");
}
const update = process.argv.includes("--write");
// The other docs/ paths contain hand-maintained project records.
const directories = ["assets", "en", "fr", "labs"];
const files = [
  ".nojekyll",
  "LICENSE.txt",
  "curriculum.json",
  "index.html",
  "mark.svg",
  "notices.txt",
  "search.json",
  "sitemap.xml",
  "stack.svg",
];
const expected = new Set([...directories, ...files]);
for (const entry of fs.readdirSync("dist"))
  if (!expected.delete(entry)) throw Error("Review new publish path " + entry);
if (expected.size) throw Error("Incomplete build: " + [...expected].join(", "));

function inventory(root: string) {
  const output = new Set(files);
  for (const dir of directories) {
    const folder = path.join(root, dir);
    if (!fs.existsSync(folder)) continue;
    if (!fs.lstatSync(folder).isDirectory())
      throw Error("Expected directory " + folder);
    for (const entry of fs.readdirSync(folder, {
      recursive: true,
      withFileTypes: true,
    })) {
      if (entry.isDirectory()) continue;
      if (!entry.isFile()) throw Error("Unexpected entry " + entry.name);
      output.add(path.relative(root, path.join(entry.parentPath, entry.name)));
    }
  }
  return output;
}
const previous = inventory("docs");
const built = inventory("dist");
let changed = 0;
for (const name of built) {
  previous.delete(name);
  const target = path.join("docs", name);
  const bytes = fs.readFileSync(path.join("dist", name));
  if (fs.existsSync(target)) {
    if (!fs.lstatSync(target).isFile()) throw Error("Expected file " + target);
    if (fs.readFileSync(target).equals(bytes)) continue;
  }
  changed++;
  if (update) {
    fs.mkdirSync(path.dirname(target), { recursive: true });
    fs.writeFileSync(target, bytes);
  }
}
for (const name of previous) {
  changed++;
  if (update) fs.unlinkSync(path.join("docs", name));
}
if (changed && !update)
  throw Error(
    changed +
      " stale Pages files. Run npm run pages and commit docs/ with the source changes.",
  );
console.log(built.size + " Pages files, " + changed + " changes");
