import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs";
import { catalog, exercises } from "../scripts/data.ts";
const c = catalog("en");
const visit = async (p: Page, path: string) => {
  await p.goto(path);
  await p.waitForFunction(() =>
    document.documentElement.hasAttribute("data-ready"),
  );
};
async function answer(p: Page, failFirst = false) {
  const fields = await p.locator("fieldset:visible").all();
  expect(fields.length).toBeGreaterThan(0);
  for (const [idx, f] of fields.entries()) {
    const keys = (await f.getAttribute("data-key"))!.split(",").map(Number);
    for (const j of failFirst && idx === 0
      ? [(keys[0] + 1) % (await f.locator("input").count())]
      : keys)
      await f.locator("input").nth(j).check();
  }
  await p.locator("[type=submit]").click();
}
test("language and path sharing, history, review, badge and JSON restore", async ({
  page: p,
}) => {
  await visit(p, "./");
  await p.locator(".lang").click();
  await expect(p.locator("html")).toHaveAttribute("lang", "fr");
  await visit(p, "en/custom/");
  await p.locator("[data-add=m01]").click();
  await p.locator("[data-path-id]").click();
  await p.locator("[data-module=m01] h2 a").click();
  await p.locator(".primary").click();
  await p.locator("[data-bookmark]").click();
  await p.locator("[data-complete]").click();
  await p.locator(".lang").click();
  await expect(p.locator("[data-bookmark]")).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await p.reload();
  await expect(p.locator("[data-complete]")).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await visit(p, "en/paths/");
  for (const id of ["complete", "soc"])
    await expect(
      p.locator('.paths a[href$="/' + id + '/"] progress'),
    ).toHaveJSProperty("value", 1);
  await visit(p, "en/quiz/m01/");
  await answer(p, true);
  await expect(p.locator(".result")).toContainText("80%");
  await p.reload();
  await expect(p.locator("[data-history]")).toContainText("Best 80%");
  await visit(p, "fr/skills/");
  await expect(p.locator("[data-skill-score=foundations]")).toContainText(
    "4/5",
  );
  await visit(p, "en/revision/");
  await expect(p.locator("fieldset:visible")).toHaveCount(1);
  await answer(p);
  await p.reload();
  await expect(p.locator("#empty")).toBeVisible();
  for (const l of c.modules[0].lessons.slice(1)) {
    await visit(p, "en/learn/m01/" + l.id + "/");
    await p.locator("[data-complete]").click();
  }
  await visit(p, "en/badges/");
  await expect(p.locator("[data-badge=m01]")).toContainText("Earned");
  await visit(p, "en/settings/");
  const download = p.waitForEvent("download");
  await p.locator("#export").click();
  const file = await (await download).path();
  p.on("dialog", (d) => d.accept());
  await p.locator("[data-reset=all]").click();
  await visit(p, "en/dashboard/");
  await expect(p.locator("[data-list=bookmarks] a")).toHaveCount(0);
  await visit(p, "en/settings/");
  await p.locator("#import").setInputFiles({
    name: "bad.json",
    mimeType: "application/json",
    buffer: Buffer.from("{}"),
  });
  await expect(p.locator("#import-state")).toContainText("Invalid");
  await p.locator("#import").setInputFiles(file);
  await expect(p.locator("#import-state")).toContainText("imported");
  await visit(p, "en/dashboard/");
  await expect(p.locator("[data-list=bookmarks] a")).toHaveCount(1);
  await expect(p.locator("[data-current=custom]")).toBeVisible();
  await expect(p.locator("[data-badge=m01]")).toContainText("Earned");
});
test("mobile menu, keyboard, search and inline check", async ({ page: p }) => {
  await p.setViewportSize({ width: 360, height: 800 });
  await visit(p, "fr/");
  await p.keyboard.press("Tab");
  await expect(p.locator(".skip")).toBeFocused();
  await p.locator(".menu").click();
  await expect(p.locator("#mobile")).toBeVisible();
  await p.keyboard.press("Escape");
  await expect(p.locator(".menu")).toBeFocused();
  await p.locator(".find").click();
  await p.locator("#search").fill("MCP");
  await expect(p.locator("#results a").first()).toContainText("FR");
  await visit(p, "en/learn/m07/m07-l02/");
  await expect(p.locator("output")).toContainText("GiB");
  await p.locator(".sim input").first().fill("45");
  await expect(p.locator("output")).toContainText("Too large");
  await p.locator("fieldset input").first().check();
  await p.locator("[data-evaluate]").first().click();
  await expect(p.locator("fieldset small").first()).toBeVisible();
  await answer(p);
  await expect(p.locator(".result")).toContainText("100%");
});
test("all interactive cases and calculators", async ({ page: p }) => {
  for (const x of exercises) {
    await visit(p, "en/learn/" + x.lesson.slice(0, 3) + "/" + x.lesson + "/");
    if (x.choices.length) {
      await p.locator(".sim input").nth(x.correct).check();
      await expect(p.locator("output")).toContainText("✓");
    } else await expect(p.locator("output")).not.toBeEmpty();
  }
});
test("corrupt and unavailable storage still allow study", async ({
  page: p,
}) => {
  await p.addInitScript(() => {
    localStorage.setItem("cyberai-academy:v1", "{");
  });
  await visit(p, "en/learn/m04/m04-l01/");
  await expect(p.locator("#alert")).not.toBeEmpty();
  await p.locator("[data-complete]").click();
  await expect(p.locator("[data-complete]")).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await p.addInitScript(() => {
    Object.defineProperty(window, "localStorage", {
      get() {
        throw Error("disabled");
      },
    });
  });
  await visit(p, "fr/");
  await expect(p.locator("#alert")).not.toBeEmpty();
});
test("visual regression samples and overflow", async ({ page: p }) => {
  const samples = {
    home: "en/",
    dashboard: "en/dashboard/",
    curriculum: "en/curriculum/",
    lesson: "en/learn/m01/m01-l01/",
    quiz: "en/quiz/m02/",
    simulation: "fr/learn/m07/m07-l02/",
    french: "fr/",
    settings: "fr/settings/",
    capstone: "fr/learn/m12/m12-l01/",
  };
  const shot = async (name: string) => {
    if (process.env.CAPTURE) {
      fs.mkdirSync("docs/screenshots", { recursive: true });
      await p.screenshot({ path: "docs/screenshots/" + name + ".png" });
    }
  };
  for (const width of [360, 390, 768, 1024, 1440]) {
    await p.setViewportSize({ width, height: width < 500 ? 844 : 960 });
    for (const [name, path] of Object.entries(samples)) {
      await visit(p, path);
      await p.evaluate(() => document.fonts.ready);
      expect(
        await p.evaluate(() => document.documentElement.scrollWidth),
        name + " at " + width,
      ).toBeLessThanOrEqual(width);
      if (name === "simulation")
        await p.locator("#simulation").evaluate((e) => e.scrollIntoView());
      if (width === 1440) await shot(name);
      if (width === 390 && ["home", "simulation"].includes(name))
        await shot("mobile-" + name);
      if (width === 390 && name === "home") {
        await p.locator(".menu").click();
        await shot("navigation");
      }
    }
  }
  await visit(p, "en/");
  await p.locator("[data-theme]").click();
  await p.reload();
  await expect(p.locator("html")).toHaveAttribute("data-mode", "dark");
  await shot("dark");
});
test("axe WCAG checks on representative views", async ({ page: p }) => {
  const issues: string[] = [];
  for (const route of [
    "en/",
    "en/dashboard/",
    "fr/curriculum/",
    "en/learn/m01/m01-l01/",
    "fr/learn/m07/m07-l02/",
    "en/quiz/m01/",
    "en/settings/",
    "fr/",
  ]) {
    await visit(p, route);
    if (route === "fr/") await p.locator("[data-theme]").click();
    const { violations } = await new AxeBuilder({ page: p })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    for (const v of violations)
      issues.push(
        [
          route,
          v.id,
          v.nodes.length,
          v.nodes[0].target,
          v.nodes[0].failureSummary,
        ].join(" "),
      );
  }
  expect(issues).toEqual([]);
});
test("filters, collapsed solutions, capstone checklist and scoped resets", async ({
  page: p,
}) => {
  await visit(p, "en/curriculum/");
  await p.locator("[data-filter=skill]").selectOption("tools");
  await expect(p.locator(".mod:visible")).toHaveCount(1);
  await p.locator("[data-filter=text]").fill("unrelatedword");
  await expect(p.locator("#none")).toBeVisible();
  await visit(p, "fr/learn/m06/m06-l05/");
  await expect(p.locator("details.expand")).not.toHaveAttribute("open");
  await p.locator("details.expand summary").click();
  await expect(p.locator("details.expand")).toHaveAttribute("open", "");
  await visit(p, "fr/learn/m12/");
  for (const box of await p.locator("[data-cap]").all()) await box.check();
  for (const l of c.modules.find((m) => m.id === "m12")!.lessons) {
    await visit(p, "fr/learn/m12/" + l.id + "/");
    await p.locator("[data-complete]").click();
  }
  await visit(p, "en/quiz/m12/");
  await answer(p);
  await visit(p, "en/badges/");
  await expect(p.locator("[data-badge=m12]")).toContainText("Earned");
  p.on("dialog", (d) => d.accept());
  await visit(p, "en/quiz/m12/");
  await p.locator("form summary").click();
  await p.locator("[data-reset-quiz]").click();
  await expect(p.locator("[data-history]")).toContainText("No current");
  await visit(p, "en/settings/");
  await p.locator("[data-reset=m12]").click();
  await visit(p, "en/learn/m12/");
  await expect(p.locator("[data-cap]:checked")).toHaveCount(0);
  await visit(p, "en/quiz/final/");
  await answer(p);
  await expect(p.locator(".result")).toContainText("100%");
});
test("first load uses local resources and stays inside the transfer budget", async ({
  page: p,
}) => {
  const requests: string[] = [];
  p.on("request", (req) => requests.push(new URL(req.url()).hostname));
  await visit(p, "en/");
  await p.evaluate(() => document.fonts.ready);
  const metrics = await p.evaluate(() => ({
    bytes: performance
      .getEntriesByType("resource")
      .concat(performance.getEntriesByType("navigation"))
      .reduce((n, r) => n + (r as PerformanceResourceTiming).transferSize, 0),
    dom: Math.round(
      (
        performance.getEntriesByType(
          "navigation",
        )[0] as PerformanceNavigationTiming
      ).domContentLoadedEventEnd,
    ),
    fcp: Math.round(
      performance.getEntriesByName("first-contentful-paint")[0]?.startTime,
    ),
  }));
  console.log("Local Chromium homepage sample", metrics);
  expect(requests.every((host) => host === "127.0.0.1")).toBeTruthy();
  expect(metrics.bytes).toBeLessThan(250000);
});
test("quota failure shows a warning and permits export", async ({
  page: p,
}) => {
  await p.addInitScript(() => {
    Storage.prototype.setItem = () => {
      throw new DOMException("Full", "QuotaExceededError");
    };
  });
  await visit(p, "en/settings/");
  await expect(p.locator("#alert")).toContainText("temporary");
  const download = p.waitForEvent("download");
  await p.locator("#export").click();
  expect((await download).suggestedFilename()).toMatch(/json$/);
});
test("a missing catalog cannot send quiz answers to Pages", async ({
  page: p,
}) => {
  await p.route("**/catalog.json", (route) => route.fulfill({ status: 503 }));
  await p.goto("en/quiz/m01/");
  await expect(p.locator("#alert")).toContainText("Unable to load");
  await expect(p.locator("[type=submit]")).toBeDisabled();
  await p.locator("fieldset input").first().check();
  await expect(
    p.locator('meta[http-equiv="Content-Security-Policy"]'),
  ).toHaveAttribute("content", /form-action 'none'/);
});
test("temporary progress can be exported on the lesson itself", async ({
  page: p,
}) => {
  await p.addInitScript(() => {
    Storage.prototype.setItem = () => {
      throw new DOMException("Full", "QuotaExceededError");
    };
  });
  await visit(p, "en/learn/m01/m01-l01/");
  await p.locator("[data-complete]").click();
  const download = p.waitForEvent("download");
  await p.locator("#alert button").click();
  const file = await (await download).path();
  expect(JSON.parse(fs.readFileSync(file, "utf8")).done).toContain("m01-l01");
});
test("French practice distinguishes message IDs, shows why an answer fails and keeps results across languages", async ({
  page: p,
}) => {
  await p.setViewportSize({ width: 360, height: 800 });
  await visit(p, "fr/learn/m01/m01-l04/");
  const result = p.locator("#simulation output");
  await expect(result).toContainText(
    /Hameçonnage non détecté\s*:\s*message n°\s*3/,
  );
  await p.locator("#simulation input").fill("0.6");
  await expect(result).toContainText(
    /Hameçonnage non détecté\s*:\s*aucun message/,
  );
  await expect(result).toContainText(/Fausse alerte\s*:\s*message n°\s*2/);
  await visit(p, "fr/learn/m03/m03-l02/");
  await p.locator("#simulation input").nth(1).check();
  await expect(result).toContainText("Réponse incorrecte");
  await expect(result).toContainText("Z9");
  await p.locator("#simulation input").nth(2).check();
  await expect(result).toContainText("Bonne réponse");
  await visit(p, "fr/learn/m04/m04-l02/");
  const method = p.locator("#simulation select");
  for (const [index, score] of ["1 point", "0,9", "1,2"].entries()) {
    await method.selectOption({ index });
    await expect(result).toContainText(score);
    expect(
      await p.evaluate(() => document.documentElement.scrollWidth),
    ).toBeLessThanOrEqual(360);
  }
  await visit(p, "fr/quiz/final/");
  await answer(p);
  await expect(p.locator(".result")).toContainText(/100\s*%.*Réussi/);
  await p.locator(".lang").click();
  await expect(p.locator("[data-history]")).toContainText("100%");
});
