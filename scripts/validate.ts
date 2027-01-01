import { z } from "zod";
import { writeFileSync } from "node:fs";
import { schemas, moduleSchema, duration, sum } from "../src/model.ts";
import { data, sources, exercises, languages } from "./data.ts";
for (const [name, s] of Object.entries({ ...schemas, module: moduleSchema }))
  writeFileSync(
    "schemas/" + name + ".json",
    JSON.stringify(z.toJSONSchema(s), null, 2) + "\n",
  );
for (const lang of languages) {
  const { modules, lessons, core, quizzes } = data[lang];
  console.table(
    modules.map((m) => ({
      module: m.id,
      time: duration(m.minutes),
      optional: m.optional,
      words: sum(m.lessons.map((l) => l.body.split(/\s+/).length)),
      questions: m.quiz.length + sum(m.lessons.map((l) => l.checks.length)),
    })),
  );
  console.log(
    lang,
    lessons.length,
    "lessons,",
    Object.values(quizzes).flat().length,
    "questions,",
    exercises.length,
    "simulations,",
    sources.length,
    "references, core",
    duration(core),
  );
}
for (const lang of languages) {
  const required = data[lang].modules.filter((m) => !m.optional);
  const questions = required.flatMap((m) => [
    ...m.quiz,
    ...m.lessons.flatMap((l) => l.checks),
  ]);
  const words = [
    ...required.flatMap((m) => m.lessons.map((l) => l.body)),
    ...questions.flatMap((q) => [q.prompt, ...q.options, ...q.feedback]),
    ...exercises.flatMap((x) => [
      x.title[lang],
      x.description[lang],
      ...x.steps.map((s) => s[lang]),
      ...x.choices.map((o) => o[lang]),
      x.feedback?.[lang] ?? "",
    ]),
  ]
    .join(" ")
    .split(/\s+/).length;
  const read = Math.ceil(words / 140);
  console.log(
    lang,
    words,
    "text units including optional sections · reading at 140/min",
    read,
    "min · questions at 1 min each",
    questions.length,
    "min · active practice allowance",
    data[lang].core - read - questions.length,
    "min",
  );
}
