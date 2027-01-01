import { sources } from "./data.ts";
import { setTimeout as wait } from "node:timers/promises";
const queue = Array.from(new Set(sources.map((s) => s.url)));
console.log("# External reference review\n");
async function inspect(url: string) {
  for (let attempt = 0; attempt < 3; attempt++) {
    let delay = 2000 * 2 ** attempt;
    try {
      const r = await fetch(url, {
        headers: { "User-Agent": "CyberAI Academy link checker" },
        signal: AbortSignal.timeout(15000),
      });
      await r.body?.cancel();
      if (r.ok) return r.redirected ? "Check redirect" : "OK";
      if (![408, 429, 500, 502, 503, 504].includes(r.status) || attempt === 2)
        return "Review HTTP " + r.status;
      const retry = r.headers.get("retry-after");
      if (retry) {
        const secs = Number(retry) || (Date.parse(retry) - Date.now()) / 1000;
        if (secs > 60) return "Retry later (rate limit)";
        if (secs > 0) delay = secs * 1000;
      }
    } catch {
      if (attempt === 2) return "Network error";
    }
    await wait(delay);
  }
  return "Review";
}
async function worker() {
  while (queue.length) {
    const url = queue.shift()!;
    const status = await inspect(url);
    console.log("- " + status + " · " + url);
    await wait(600);
  }
}
await Promise.all([worker(), worker()]);
