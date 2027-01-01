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
