# CyberAI Academy delivery and validation

2027-01-01 · [Repository](https://github.com/stanfrbd/cyberai-academy) · [Review PR #1](https://github.com/stanfrbd/cyberai-academy/pull/1)

**Release status** — Implemented on feat/academy and tested locally. GitHub accepted the initial project plan on main. The integration returned HTTP 403, “Resource not accessible by integration”, when asked to activate Pages with the workflow source. There is no verified public deployment. The PR is the editorial handoff.

## Learning experience

| Inventory | Verified in the content build |
| --- | --- |
| Languages | English and French. 59/59 lessons, 189/189 questions and 89/89 glossary entries in each, with shared localized exercise definitions |
| Modules | 11 core plus a four-stage optional capstone. 55 required lessons and 4 optional lessons |
| Learning paths | Six curated paths covering the full course, SOC, DFIR, AI security, agent engineering and local AI, plus an editable personal plan |
| Competencies and badges | 11 independent competency categories, 12 module badges |
| Assessments | 59 lesson checks (118 questions), 12 module quizzes (60 questions), one optional cumulative quiz (11 questions). 72 sets and 189 distinct items including 37 multi-select |
| Practice | 11 timed transfer workshops and 19 interactive browser simulations in addition to embedded worked exercises. Three capstone tracks, a local replay, two optional local model/tool labs |
| Evidence | 123 distinct inspected URLs in the bibliography. The course survey, inaccessible candidates, source scope and exceptions are in [research](RESEARCH.md) and its linked records |
| Output | 330 localized static pages plus the entry point, 332 local search records and a bilingual JSON curriculum export |

The sequence moves from learning mechanisms and LLM inference through context, retrieval, MCP, skills, controlled agents, hardware and security to operations, investigations and evaluation. Optional capstone learners can choose threat hunting, incident investigation or CTI enrichment. They can work on paper or inspect and replay the supplied read-only synthetic reference.

### Time budget

| Module | Minutes including practice and module quiz |
| --- | ---: |
| 01 · AI and ML | 120 |
| 02 · LLM inference | 134 |
| 03 · Prompt and context design | 135 |
| 04 · Retrieval | 138 |
| 05 · Tools, MCP and skills | 140 |
| 06 · Agent workflows | 135 |
| 07 · Local models | 138 |
| 08 · Security and governance | 140 |
| 09 · SOC, CTI and hunting | 142 |
| 10 · Response and forensics | 136 |
| 11 · Evaluation | 138 |
| **Core** | **1,496 (24 h 56 min)** |
| 12 · Optional capstone | 150 |
| Optional MCP and Qwen labs | 20 + 25 |
| Optional capstone replay | 10 |
| Optional cumulative assessment | 15 |

All scheduled activities total 28 h 36 min. Extra practice, open-ended extensions, installation delays and repeat attempts vary. Required study uses no installations.

The estimate is a planning budget. Timed learner trials have not been conducted. The workshop blocks total 330 minutes. The 11 core quizzes allow 110 minutes. The other 44 lessons budget 1,056 minutes including their checks and any simulations. A separate sensitivity calculation counts whitespace-separated text units across core Markdown, question text, all alternatives and feedback and simulation copy, conservatively including optional subsections. At an assumed 140 units/min and one additional minute per required response, 31,170 English units and 33,945 French units leave 1,108 and 1,088 minutes respectively for problem solving, tool practice and review. Reading straight through is much faster. Pilot both languages before treating these budgets as typical learner times.

## Engineering and QA

The implementation uses direct static generation with Node 24 and TypeScript, Zod-validated JSON and portable Markdown. This choice keeps lesson authoring independent of a frontend. MiniSearch, markdown-it, highlight.js, Lucide, local Inter and native controls cover the required interactions without a runtime service. The default prefix is /cyberai-academy/. Original work is MIT licensed. Third-party notices ship with the site.

| Check | Result and boundary |
| --- | --- |
| npm run check | Formatting, strict TypeScript, schema/parity, duration, six Node tests, production build and 23,343 internal link and asset occurrences passed |
| Alternate host | A domain-root build and link validation also passed with BASE_PATH=/ |
| npm run e2e | Nine Chromium tests passed against the repository subpath. Covered language changes, bookmarks, related paths, completion, history, badges, missed-item practice, import/export, invalid JSON, resets, storage failures, search, filters, keyboard behavior, optional assessment and all 19 simulations |
| Mobile and desktop | Nine routes checked at 360, 390, 768, 1024 and 1440 px. No document overflow detected in those samples |
| Accessibility | First axe run detected a language switch accessible-name mismatch. Corrected and reran eight views with WCAG A/AA tags through 2.2. Zero violations reported in those views. Tab to skip link, Escape and focus return tested. No formal compliance or screen reader certification |
| Performance | A local Chromium sample transferred 116,378 bytes for the homepage, DOMContentLoaded at 200 ms and first contentful paint at 296 ms. No remote resource request observed. These numbers reflect a local server, not field performance |
| Capstone | Two Python unit tests passed. Standard output of the offline replay matched expected.txt. No live vendor queries, external model execution or optional MCP/Qwen installation tested |
| Dependencies | Lockfile committed. npm audit --omit=optional reported zero known vulnerabilities at inspection. No guarantee of absence of vulnerabilities |
| CI | [Initial PR verification](https://github.com/stanfrbd/cyberai-academy/actions/runs/53195748404) passed. The deployment job skipped PR code as designed. Check the latest PR run for subsequent revisions |

### Inspection and corrections

Inspected rendered English and French pages and mobile captures. Fixed artwork touching the headline, removed repeated mobile navigation, separated build validation from the browser bundle and added expandable solutions. Independent agents checked the other authors’ materials, translations, key mappings and calculations. Corrections covered provenance, uncertain evidence, scope, standalone questions, a policy version and a field-name mismatch. Three cumulative items were changed from binary recall to applied decisions. See [review A](review-a.md), [review B](review-b.md) and [review C](review-c.md). Human editorial approval remains outstanding.

[Home](../screenshots/home.png) · [Mobile](../screenshots/mobile-home.png) · [Navigation](../screenshots/navigation.png) · [Dashboard](../screenshots/dashboard.png) · [Explorer](../screenshots/curriculum.png) · [Lesson](../screenshots/lesson.png) · [Quiz](../screenshots/quiz.png) · [Simulation](../screenshots/mobile-simulation.png) · [French](../screenshots/french.png) · [Dark](../screenshots/dark.png)

### Release tasks and limitations

1. A human maintainer should review the original AI-assisted material and translations, especially fast-changing specifications and local lab versions. Check the PR verification job.
2. An authorized owner must enable GitHub Actions under [Pages settings](https://github.com/stanfrbd/cyberai-academy/settings/pages). After editorial sign-off merge the PR into main. Follow [release verification](../maintenance.md) and record the actual URL and tested SHA here.
3. Pilot timing and usability with analysts in both languages and test assistive technologies, Safari and Firefox. Review product-specific links quarterly. The scheduled report checks availability only and has not run on main.
4. For ordinary edits use paired Markdown and JSON, inspect sources, run validation, preview locally and submit a PR. See [contribution workflow](../../CONTRIBUTING.md) and [scoring](../architecture.md).

Scores are practice indicators. No identity verification or automatic cross-device sync is provided. Local data can be edited or lost if storage is cleared. Export progress before changing browsers. The tool, retrieval, sampling and cost exercises use illustrative assumptions. No production authorization or operational safety is implied.
