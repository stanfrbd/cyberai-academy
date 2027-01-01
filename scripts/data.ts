import fs from "node:fs";
import { createHash } from "node:crypto";
import assert from "node:assert/strict";
import {
  schemas,
  moduleSchema,
  sum,
  type Catalog,
  type Lang,
  type Q,
} from "../src/model.ts";
const json = (name: string) =>
  JSON.parse(fs.readFileSync("content/" + name + ".json", "utf8"));
const unique = (ids: string[]) =>
  assert.equal(
    ids.length,
    new Set(ids).size,
    "Duplicate ID in " + ids.join(" "),
  );
export const curriculum = schemas.curriculum.parse(json("curriculum"));
export const skills = schemas.competencies.parse(json("competencies"));
export const paths = schemas["learning-paths"].parse(json("learning-paths"));
export const badges = schemas.badges.parse(json("badges"));
export const sources = schemas.sources.parse(
  fs
    .readdirSync("content/sources")
    .filter((f) => f.endsWith(".json"))
    .flatMap((f) => json("sources/" + f.slice(0, -5))),
);
unique(sources.map((s) => s.url));
assert(
  curriculum.modules.find((m) => m.id === "m12")?.optional,
  "Capstone must remain optional",
);
for (const m of curriculum.modules) {
  unique(m.prerequisites);
  unique(m.competencies);
}
const ids = curriculum.modules.map((m) => m.id);
for (const rows of [curriculum.modules, skills, paths, badges, sources])
  unique(rows.map((r) => r.id));
for (const path of paths) {
  unique(path.modules);
  assert(path.id !== "custom", "Reserved custom path ID");
  assert(
    path.modules.every((id) => ids.includes(id)),
    path.id,
  );
}
assert.deepEqual(
  paths.find((p) => p.id === "complete")?.modules,
  curriculum.modules.filter((m) => !m.optional).map((m) => m.id),
);
assert.deepEqual(badges.map((b) => b.module).sort(), [...ids].sort());
for (const skill of skills)
  assert(curriculum.modules.some((m) => m.competencies.includes(skill.id)));
export const languages = ["en", "fr"] as const;
function load(lang: Lang) {
  const dir = "content/" + lang + "/modules";
  assert.deepEqual(fs.readdirSync(dir).sort(), [...ids].sort(), dir);
  const modules = curriculum.modules.map((spec) => {
    const file = dir + "/" + spec.id;
    const m = moduleSchema.parse(json(lang + "/modules/" + spec.id + "/index"));
    assert.equal(m.id, spec.id);
    assert(spec.prerequisites.every((p) => ids.includes(p) && p !== m.id));
    assert(spec.competencies.every((c) => skills.some((s) => s.id === c)));
    const lids = m.lessons.map((l) => l.id);
    unique(lids);
    if (!spec.optional)
      assert(
        m.lessons.every((l) => l.minutes >= 10 && l.minutes <= 30),
        m.id,
      );
    unique(m.glossary.map((t) => t.term));
    assert.deepEqual(
      fs
        .readdirSync(file)
        .filter((f) => f.endsWith(".md"))
        .sort(),
      lids.map((i) => i + ".md").sort(),
    );
    function check(q: Q, owner: string) {
      assert(
        q.id.startsWith(owner + "-q") &&
          lids.includes(q.lesson) &&
          (owner === m.id || owner === q.lesson),
        q.id,
      );
      unique(q.options);
      unique(q.correct.map(String));
      assert(
        q.correct.every((i) => i < q.options.length) &&
          q.correct.length < q.options.length &&
          q.options.length === q.feedback.length,
        q.id,
      );
      return {
        ...q,
        objective: q.lesson + "-goal",
        competencies: spec.competencies,
        difficulty: spec.level,
      };
    }
    for (const term of m.glossary)
      assert(lids.includes(term.lesson), term.term);
    const lessons = m.lessons.map((l, i) => {
      assert(l.id.startsWith(m.id + "-"));
      const body = fs.readFileSync(file + "/" + l.id + ".md", "utf8").trim();
      assert(
        body.length > 700 && (body.match(/^## .+/gm)?.length ?? 0) >= 4,
        l.id + " missing lesson sections",
      );
      const refs = [...l.sources, ...(curriculum.extraSources[l.id] ?? [])];
      for (const id of refs)
        assert(
          sources.some((s) => s.id === id),
          l.id + " unknown source " + id,
        );
      return {
        ...l,
        body,
        sources: refs,
        objectiveId: l.id + "-goal",
        lastReviewed: curriculum.lastReviewed,
        prerequisites: i ? [lids[i - 1]] : spec.prerequisites,
        competencies: spec.competencies,
        difficulty: spec.level,
        checks: l.checks.map((q) => check(q, l.id)),
      };
    });
    return {
      ...spec,
      ...m,
      minutes: sum(lessons.map((l) => l.minutes)) + curriculum.quizMinutes,
      lessons,
      quiz: m.quiz.map((q) => check(q, m.id)),
    };
  });
  const lessons = modules.flatMap((m) => m.lessons);
  const final = schemas.final.parse(json(lang + "/final"));
  for (const q of final) {
    assert(
      q.id.startsWith("final-q") && lessons.some((l) => l.id === q.lesson),
    );
    unique(q.options);
    unique(q.correct.map(String));
    assert(
      q.correct.every((i) => i < q.options.length) &&
        q.correct.length < q.options.length &&
        q.options.length === q.feedback.length,
      q.id,
    );
  }
  const quizzes: Record<string, Q[]> = {
    final: final.map((q) => {
      const l = lessons.find((l) => l.id === q.lesson)!;
      return {
        ...q,
        objective: l.objectiveId,
        competencies: l.competencies,
        difficulty: l.difficulty,
      };
    }),
  };
  for (const m of modules) {
    quizzes[m.id] = m.quiz;
    for (const l of m.lessons) quizzes[l.id] = l.checks;
  }
  unique(
    Object.values(quizzes)
      .flat()
      .map((q) => q.id),
  );
  for (const [id, expansion] of Object.entries(curriculum.expansions)) {
    const l = lessons.find((x) => x.id === id);
    assert(l, id);
    const sections = [...l.body.matchAll(/^## (.+)/gm)];
    const heading = sections[expansion.section - 1]?.[1];
    assert(heading, id + " missing expandable section");
    if (expansion.kind === "optional")
      assert(
        (lang === "fr" ? /\bfacultati(?:f|ve)s?\b/i : /\boptional\b/i).test(
          heading,
        ),
        heading,
      );
  }
  for (const id of Object.keys(curriculum.extraSources))
    assert(lessons.some((l) => l.id === id));
  const core = sum(modules.filter((m) => !m.optional).map((m) => m.minutes));
  assert(core <= 1800, "Core exceeds 30h");
  return { modules, lessons, quizzes, core };
}
export const data = { en: load("en"), fr: load("fr") };
const structure = (lang: Lang) =>
  data[lang].modules.map((m) => [
    m.id,
    m.objectives.length,
    m.lessons.map((l) => [l.id, l.minutes, [...l.sources].sort()]),
    m.glossary.map((t) => t.lesson).sort(),
  ]);
assert.deepEqual(structure("en"), structure("fr"));
const keys = (lang: Lang) =>
  Object.values(data[lang].quizzes)
    .flat()
    .map((q) => [q.id, q.lesson, q.options.length, q.correct]);
assert.deepEqual(keys("en"), keys("fr"));
export function catalog(lang: Lang): Catalog {
  const { threshold, quizMinutes } = curriculum;
  return {
    threshold,
    quizMinutes,
    modules: data[lang].modules.map(
      ({ id, optional, competencies, lessons }) => ({
        id,
        optional,
        competencies,
        lessons: lessons.map(({ id, title, minutes }) => ({
          id,
          title,
          minutes,
        })),
      }),
    ),
    badges: badges.map(({ id, module }) => ({ id, module })),
    paths: paths.map(({ id, modules }) => ({ id, modules })),
    quizzes: Object.fromEntries(
      Object.entries(data.en.quizzes).map(([id, qs]) => [
        id,
        {
          ids: qs.map((q) => q.id),
          version: createHash("sha256")
            .update(
              JSON.stringify(
                qs.map((q) => [q.id, q.correct, q.options, q.prompt]),
              ),
            )
            .digest("hex")
            .slice(0, 12),
        },
      ]),
    ),
  };
}
export type Module = (typeof data.en.modules)[number];
export type Lesson = Module["lessons"][number];
export const exercises = schemas.exercises.parse(json("exercises"));
unique(exercises.map((x) => x.id));
unique(exercises.map((x) => x.lesson));
for (const x of exercises) {
  assert(data.en.lessons.some((l) => l.id === x.lesson));
  if (
    [
      "threshold",
      "tokens",
      "sampling",
      "retrieve",
      "retry",
      "memory",
      "cost",
      "metrics",
    ].includes(x.id)
  )
    assert(!x.choices.length && !x.feedback && x.correct === 0);
  else
    assert(
      x.choices.length >= 2 && x.feedback && x.correct < x.choices.length,
      x.id,
    );
}
