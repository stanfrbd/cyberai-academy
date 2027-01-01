import { z } from "zod";
const text = z.string().trim().min(1),
  slug = text.regex(/^[a-z0-9-]+$/),
  mid = text.regex(/^m\d{2}$/),
  lid = text.regex(/^m\d{2}-l\d{2}$/);
const both = z.strictObject({ en: text, fr: text });
const list = <T extends z.ZodType>(t: T) => z.array(t).min(1);
const minutes = z.int().positive();
const question = z.strictObject({
  id: slug,
  prompt: text,
  options: z.array(text).min(2),
  correct: list(z.int().nonnegative()),
  feedback: list(text),
  lesson: lid,
});
export const moduleSchema = z.strictObject({
  id: mid,
  title: text,
  description: text,
  objectives: list(text),
  lessons: list(
    z.strictObject({
      id: lid,
      title: text,
      minutes,
      objective: text,
      concepts: list(text),
      sources: list(slug),
      checks: z.array(question).min(2),
    }),
  ),
  quiz: z.array(question).min(5),
  glossary: list(
    z.strictObject({
      term: text,
      definition: text,
      lesson: lid,
      aliases: z.array(text),
      related: z.array(text),
    }),
  ),
});
export const schemas = {
  final: list(question),
  exercises: list(
    z.strictObject({
      id: z.enum([
        "threshold",
        "tokens",
        "sampling",
        "schema",
        "pipeline",
        "retrieve",
        "chunks",
        "tool",
        "mcp",
        "retry",
        "memory",
        "hardware",
        "injection",
        "grants",
        "triage",
        "hunt",
        "evidence",
        "metrics",
        "cost",
      ]),
      lesson: lid,
      title: both,
      description: both,
      steps: z.array(both),
      choices: z.array(both),
      correct: z.int().nonnegative(),
      feedback: both.nullable(),
    }),
  ),
  curriculum: z.strictObject({
    lastReviewed: z.iso.date(),
    threshold: minutes.max(100),
    quizMinutes: minutes,
    expansions: z.record(
      lid,
      z.discriminatedUnion("kind", [
        z.strictObject({
          section: minutes,
          kind: z.literal("optional"),
          minutes,
        }),
        z.strictObject({ section: minutes, kind: z.literal("solution") }),
      ]),
    ),
    extraSources: z.record(lid, list(slug)),
    modules: list(
      z.strictObject({
        id: mid,
        level: minutes.max(3),
        optional: z.boolean(),
        competencies: list(slug),
        prerequisites: z.array(mid),
      }),
    ),
  }),
  competencies: list(
    z.strictObject({ id: slug, title: both, description: both }),
  ),
  "learning-paths": list(
    z.strictObject({
      id: slug,
      title: both,
      description: both,
      modules: list(mid),
    }),
  ),
  badges: list(z.strictObject({ id: slug, title: both, module: mid })),
  sources: list(
    z.strictObject({
      id: slug,
      title: text,
      url: z.url({ protocol: /^https?$/ }),
      publisher: text,
      category: z.enum([
        "course",
        "docs",
        "paper",
        "standard",
        "community",
        "repo",
      ]),
      date: text.nullable(),
      accessed: z.iso.date(),
      license: text.nullable(),
    }),
  ),
};
export type Lang = "en" | "fr";
export type Q = z.infer<typeof question>;
export type Catalog = {
  threshold: number;
  quizMinutes: number;
  modules: {
    id: string;
    optional: boolean;
    competencies: string[];
    lessons: { id: string; minutes: number; title: string }[];
  }[];
  paths: { id: string; modules: string[] }[];
  quizzes: Record<string, { ids: string[]; version: string }>;
  badges: { id: string; module: string }[];
};
export { sum, duration, grade } from "./calc.ts";
