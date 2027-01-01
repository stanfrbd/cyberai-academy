import fs from "node:fs";
import assert from "node:assert/strict";
import { base } from "./html.ts";
const files = fs
  .readdirSync("dist", { recursive: true, encoding: "utf8" })
  .filter((f) => f.endsWith(".html"));
let count = 0;
const ids = new Map<string, Set<string>>();
for (const f of files) {
  const body = fs.readFileSync("dist/" + f, "utf8");
  const matches = Array.from(body.matchAll(/\sid="([^"]+)"/g), (m) => m[1]);
  ids.set(f, new Set(matches));
  assert.equal(ids.get(f)!.size, matches.length, "duplicate DOM id " + f);
}
for (const f of files) {
  const body = fs.readFileSync("dist/" + f, "utf8");
  for (const match of body.matchAll(/\s(?:href|src)="([^"]+)"/g)) {
    const path = match[1];
    if (path.startsWith("https://")) continue;
    const url = new URL(path, "https://local" + base + "/" + f);
    assert(url.pathname.startsWith(base + "/"), path);
    const target =
      url.pathname.slice(base.length + 1) +
      (url.pathname.endsWith("/") ? "index.html" : "");
    assert(fs.existsSync("dist/" + target), f + " → " + path);
    if (url.hash)
      assert(ids.get(target)?.has(url.hash.slice(1)), f + " → " + path);
    count++;
  }
}
console.log(files.length, "pages,", count, "internal links and assets checked");
