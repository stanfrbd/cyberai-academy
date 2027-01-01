import { test } from "node:test";
import assert from "node:assert/strict";
import { catalog, data } from "../scripts/data.ts";
import {
  empty,
  earned,
  missed,
  parseState,
  stats,
  reset,
  attempts,
} from "../src/progress.ts";
import { grade, duration } from "../src/calc.ts";
import { article } from "../scripts/html.ts";
const c = catalog("en"),
  m = c.modules[0],
  q = c.quizzes[m.id];
const record = {
  quiz: m.id,
  score: 80,
  missed: [q.ids[0]],
  responses: { [q.ids[0]]: [0] },
  time: 1,
  version: q.version,
};
test("exact set grading", () => {
  assert(grade([2, 0], [0, 2]));
  assert(!grade([0], [0, 2]));
  assert(!grade([0, 2, 1], [0, 2]));
});
test("content progress is independent from assessments and shared between paths", () => {
  const s = empty();
  const before = stats(s, c, [m.id]);
  const affected = c.paths.filter((p) => p.modules.includes(m.id));
  assert(affected.length > 1);
  s.done = m.lessons.map((l) => l.id);
  for (const p of affected)
    assert.equal(stats(s, c, p.modules).done, m.lessons.length);
  assert.equal(stats(s, c, [m.id]).minutes, c.quizMinutes);
  assert.equal(before.minutes, data.en.modules[0].minutes);
  assert(!earned(s, c, m.id));
  s.attempts.push(record);
  assert(earned(s, c, m.id));
  assert.equal(stats(s, c, [m.id]).minutes, 0);
  assert.equal(duration(90), "1 h 30 min");
});
test("reset scope, revisions, retired IDs and quiz updates", () => {
  const s = empty();
  s.done = ["retired", m.lessons[0].id, "m02-l01"];
  s.attempts.push(record);
  assert(missed(s, c).has(q.ids[0]));
  s.attempts.push({
    ...record,
    quiz: "review-" + m.id,
    score: 100,
    missed: [],
  });
  assert.equal(missed(s, c).size, 0);
  assert.equal(attempts(s, c, m.id).length, 1);
  assert.deepEqual(reset(s, c, m.id).done, ["retired", "m02-l01"]);
  assert.equal(reset(s, c, m.id).attempts.length, 0);
  assert.deepEqual(reset(s, c, "all"), empty());
  const newer = structuredClone(c);
  newer.quizzes[m.id].version = "new";
  assert.equal(attempts(s, newer, m.id).length, 0);
});
test("migrations, JSON roundtrip and hostile inputs", () => {
  assert.deepEqual(parseState('{"version":0,"completed":["m01-l01"]}').done, [
    "m01-l01",
  ]);
  const s = { ...empty(), attempts: [record] };
  assert.deepEqual(parseState(JSON.stringify(s)), s);
  for (const raw of [
    "null",
    "{",
    JSON.stringify({ ...s, version: 4 }),
    JSON.stringify({ ...s, custom: ["<script>"] }),
    JSON.stringify({ ...s, attempts: [{ ...record, score: 111 }] }),
  ])
    assert.throws(() => parseState(raw));
});
test("language-neutral versions and bounded workload", () => {
  assert.deepEqual(c.quizzes, catalog("fr").quizzes);
  assert(data.en.core <= 1800);
  assert.equal(stats(empty(), c, c.paths[0].modules).minutes, data.en.core);
});
test("Markdown rejects raw HTML and executable links", () => {
  const html = article("<img onerror=alert(1)> [x](javascript:alert(1))").html;
  assert(!html.includes("<img"));
  assert(!html.includes("href="));
});
