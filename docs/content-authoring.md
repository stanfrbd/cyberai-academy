# Content authoring

Use UTF-8. All author data is under content/ except downloadable labs in public/labs/. No component syntax is accepted in lessons. The generated schemas/ directory is JSON Schema for editors and other importers. src/model.ts defines the shapes. scripts/data.ts checks relationships. Regenerate schemas with `npm run validate` when changing the model.

## Add a lesson

1. Search the module indexes and glossary in both languages for overlap. Choose the next unused mNN-lNN ID even when inserting earlier in the learning order.
2. Copy templates/lesson.md to both module directories using the lesson ID as filename. Copy templates/lesson.json into the lessons array in each index.json. Replace all example fields, including references. The template is a structural illustration. Provide at least two questions.
3. Give learners a measurable action, a worked defensive case, a task they can try, a misconception to correct, limitations, security controls and a takeaway. Use at least four second-level headings. The page supplies the title. Avoid raw HTML. Use fenced examples, readable tables and reserved synthetic names. For files under public/labs, use Markdown links beginning /labs/. Keep real data, credentials and executable learner input out.
4. Set required minutes including practice and inline questions. Core lessons take 10–30 minutes. Include each module quiz once. Keep the sum at or below 1,800 minutes. A prerequisite defaults to the preceding lesson or the module's prerequisite list. Levels 1–3 correspond to beginner, intermediate and advanced.
5. The objective identifier is the lesson ID plus -goal. A question links to the lesson that teaches it, inheriting objective, competency, level and relevant readings. IDs use mNN-lNN-qN for checks and mNN-qN for module items. Use at least five distinct module items. The optional cumulative set in each locale's final.json uses final-qNN. Include the evidence needed to answer a standalone question. correct contains unique zero-based indices. feedback has one explanation in option order. Use two answers for binary items and multiple correct indices for checkboxes.
6. Verify both locales, review references and record the actual review date in the source records. The curriculum lastReviewed value represents a complete edition review. Update it only after checking that edition.
7. Run `npm run validate`, `npm run dev` and `npm run check`. Inspect the route and submit a wrong answer. See CONTRIBUTING.md for browser checks and review.

## Other contributions

| Change | Files and checks |
| --- | --- |
| Module | Append metadata to curriculum.json. Copy an existing localized module directory twice and replace content and all IDs. Include title, description, objectives, lessons, quiz and glossary. Add a badge and include required modules in the complete path in curriculum order. Check prerequisite IDs and add relevant specialist paths. |
| Competency | Add a stable slug, title and description in both languages to competencies.json. Reference it from at least one curriculum module. Objectives, lessons, assessment questions and coverage follow those joins. |
| Quiz | Edit checks or quiz in the relevant index. Preserve IDs and review revision behavior in architecture.md. Quiz IDs equal the owning lesson or module ID. |
| Learning path | Add localized title and description and ordered unique module IDs in learning-paths.json. A custom path is stored separately in the browser. |
| Glossary | Add term, definition, aliases, related terms and a lesson ID to the module glossary. Use a distinct headword and include English search aliases when helpful. |
| Reference | Add a source record to content/sources/ and link it from the lesson sources. The shared extraSources mapping supports supplementary cross-cutting readings. Follow source-policy.md. |
| Correction | Verify the primary text, revise the explanation, solution and distractors in both languages. Include the exact supporting passage location and affected IDs in the PR. |
| Deprecation | Replace obsolete product details with dated context or remove the ID and all references in the same commit. Record the retirement and any recommended replacement in CHANGELOG.md. Never recycle learner IDs. |

## Interactive references

Use exercises.json to link one synthetic activity to a lesson. Each entry has a stable id, lesson, title, description, optional step labels, answer choices, a zero-based correct index and localized feedback. Calculator entries have empty choices, correct 0 and null feedback. Titles, descriptions, labels and feedback are {en,fr} objects. Inputs are bounded numbers or predefined choices. Use curriculum.expansions to collapse one numbered second-level section per lesson. A solution is required work. An optional section includes additional minutes excluded from core. Sections are numbered from 1.

| Supported ID | Inputs or operation |
| --- | --- |
| threshold | Inclusive score threshold over four fixed labels |
| tokens | Window, alert copies and output reserve for the displayed seven-piece toy split |
| sampling | Positive temperature and a random draw from two fixed logits |
| retrieve | Lexical, simulated semantic or summed score |
| retry | Attempt limit, fixed timeout then success |
| memory | Decimal billions, bits, extra and available GiB |
| cost | Calls, input and output lengths, rates per million |
| metrics | True positives, false positives and false negatives |
| schema, pipeline, chunks, tool, mcp, hardware, injection, grants, triage, hunt, evidence | Single decision over the supplied case with option-specific selection and a shared explanation |

Adding an ordinary lesson requires no route changes. A new interactive behavior requires an approved ID in src/model.ts, the input template in scripts/simulation.ts, local calculation in src/sim.ts if needed and a mobile test. Do not embed JavaScript in content.
