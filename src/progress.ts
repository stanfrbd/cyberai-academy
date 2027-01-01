import { sum } from "./calc.ts";
import type { Catalog } from "./model.ts";
export const key = "cyberai-academy:v1";
type Attempt = {
  quiz: string;
  version: string;
  time: number;
  score: number;
  missed: string[];
  responses: Record<string, number[]>;
};
export function empty() {
  return {
    version: 1,
    lang: "en",
    theme: "light",
    path: "complete",
    done: [] as string[],
    bookmarks: [] as string[],
    recent: [] as string[],
    custom: [] as string[],
    capstone: [] as string[],
    attempts: [] as Attempt[],
  };
}
export type State = ReturnType<typeof empty>;
export function parseState(raw: string): State {
  if (raw.length > 4_000_000) throw Error("size");
  const obj = JSON.parse(raw);
  if (obj?.version === 0 && Array.isArray(obj.completed))
    return parseState(JSON.stringify({ ...empty(), done: obj.completed }));
  const valid = (id: unknown) =>
    typeof id === "string" && /^[a-z0-9][a-z0-9-]{0,80}$/.test(id);
  const ids = (v: unknown) =>
    Array.isArray(v) && v.every(valid) && new Set(v).size === v.length;
  if (
    obj?.version !== 1 ||
    !["en", "fr"].includes(obj.lang) ||
    !["light", "dark"].includes(obj.theme) ||
    !valid(obj.path) ||
    !Array.isArray(obj.attempts)
  )
    throw Error("schema");
  const out = empty();
  for (const k of [
    "done",
    "bookmarks",
    "custom",
    "recent",
    "capstone",
  ] as const) {
    if (!ids(obj[k])) throw Error("list");
    out[k] = obj[k];
  }
  for (const a of obj.attempts) {
    if (
      !valid(a.quiz) ||
      !valid(a.version) ||
      !Number.isInteger(a.score) ||
      a.score < 0 ||
      a.score > 100 ||
      !Number.isSafeInteger(a.time) ||
      a.time < 0 ||
      a.time > 8640000000000000 ||
      !ids(a.missed) ||
      !a.responses ||
      typeof a.responses !== "object" ||
      Array.isArray(a.responses)
    )
      throw Error("attempt");
    for (const [id, arr] of Object.entries(a.responses))
      if (
        !valid(id) ||
        !Array.isArray(arr) ||
        arr.some((v) => !Number.isInteger(v) || v < 0 || v > 99)
      )
        throw Error("response");
    const { quiz, version, time, score, missed, responses } = a;
    out.attempts.push({ quiz, version, time, score, missed, responses });
  }
  return { ...out, lang: obj.lang, theme: obj.theme, path: obj.path };
}
export function attempts(s: State, c: Catalog, id: string) {
  return s.attempts.filter(
    (a) => a.quiz === id && a.version === c.quizzes[id]?.version,
  );
}
export function stats(s: State, c: Catalog, ids: string[]) {
  const modules = c.modules.filter((m) => ids.includes(m.id));
  const lessons = modules.flatMap((m) => m.lessons);
  const remaining = lessons.filter((l) => !s.done.includes(l.id));
  return {
    total: lessons.length,
    done: lessons.length - remaining.length,
    left: remaining.length,
    minutes:
      sum(remaining.map((l) => l.minutes)) +
      modules.filter((m) => !attempts(s, c, m.id).length).length *
        c.quizMinutes,
  };
}
export function earned(s: State, c: Catalog, id: string) {
  return (
    stats(s, c, [id]).total > 0 &&
    stats(s, c, [id]).left === 0 &&
    attempts(s, c, id).some((a) => a.score >= c.threshold) &&
    (id !== "m12" ||
      ["scope", "data", "controls", "evaluation"].every((k) =>
        s.capstone.includes(k),
      ))
  );
}
export function missed(s: State, c: Catalog) {
  const weak = new Set<string>();
  for (const a of s.attempts) {
    const quiz = c.quizzes[a.quiz.replace(/^review-/, "")];
    if (quiz?.version !== a.version) continue;
    for (const id of quiz.ids)
      if (Object.hasOwn(a.responses, id)) {
        if (a.missed.includes(id)) weak.add(id);
        else weak.delete(id);
      }
  }
  return weak;
}
export function reset(s: State, c: Catalog, id: string) {
  if (id === "all") return { ...empty(), lang: s.lang, theme: s.theme };
  const lessons =
    c.modules.find((m) => m.id === id)?.lessons.map((l) => l.id) ?? [];
  const remove = [id, ...lessons];
  return {
    ...s,
    done: s.done.filter((x) => !remove.includes(x)),
    recent: s.recent.filter((x) => !remove.includes(x)),
    bookmarks: s.bookmarks.filter((x) => !remove.includes(x)),
    capstone: id === "m12" ? [] : s.capstone,
    attempts: s.attempts.filter(
      (a) => !remove.includes(a.quiz.replace(/^review-/, "")),
    ),
  };
}
