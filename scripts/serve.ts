import { createServer } from "node:http";
import { readFile } from "node:fs/promises";
import { resolve, extname } from "node:path";
import { base } from "./html.ts";
const mime: Record<string, string> = {
  ".html": "text/html",
  ".css": "text/css",
  ".js": "text/javascript",
  ".json": "application/json",
  ".svg": "image/svg+xml",
  ".woff2": "font/woff2",
};
const port = Number(process.env.PORT ?? 4321);
createServer(async (req, res) => {
  try {
    const url = new URL(req.url!, "http://localhost");
    if (url.pathname === base) {
      res.writeHead(302, { Location: base + "/" });
      res.end();
      return;
    }
    if (!url.pathname.startsWith(base + "/")) throw Error();
    const path = resolve(
      "dist",
      decodeURIComponent(url.pathname.slice(base.length + 1)) +
        (url.pathname.endsWith("/") ? "index.html" : ""),
    );
    if (!path.startsWith(resolve("dist") + "/")) throw Error();
    const buf = await readFile(path);
    res.writeHead(200, {
      "Content-Type": (mime[extname(path)] ?? "text/plain") + "; charset=utf-8",
      "X-Content-Type-Options": "nosniff",
      "Content-Security-Policy": "frame-ancestors 'none'",
    });
    res.end(buf);
  } catch {
    res.writeHead(404);
    res.end("404");
  }
}).listen(port, "127.0.0.1", () =>
  console.log("http://127.0.0.1:" + port + base + "/"),
);
