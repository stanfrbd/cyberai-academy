# Decisions
Use shared language-independent IDs and local-only state. Treat capstone separately from core.

## Rendering
Use Node 24 native TypeScript and a small static generator. The site has one shared layout and finite data-driven routes. Compared Astro (MIT) with direct rendering. Avoided an extra build pipeline and component syntax. Markdown-it with HTML disabled, highlight.js, Zod and esbuild keep validation and rendering separate. MiniSearch supplies local full-text indexing, loaded only on search. Inter and Lucide ship locally with licenses. Use native HTML forms for transparent quiz grading instead of an LMS or embedded service. Playwright and axe run in development only.

## Scope and learning design

- Twelve modules use eleven independent competency categories. Core units include a short assessment and an applied transfer workshop. The optional capstone integrates risk and evaluation using a paper-first read-only broker. A cumulative recall assessment remains optional.
- Schedule 24 h 56 min of core work based on active tasks, with a separate 150-minute capstone. Avoid adding filler to reach a nominal target. Validate the estimates with learners in both languages before treating them as observed durations.
- Keep topic-specific source notes in a.md, b.md and c.md. Deduplicate identical URLs in the final bibliography. Preserve coverage through source IDs. Common stable metadata such as level, objective ID, prerequisites and review date is inherited or derived.
- Use standard native inputs and submit-time module feedback. Do not gate material on scores. Derive awards from saved attempts and completion. Store no free-form learner responses or sensitive case data.
- Use pull request review for publication because substantial generated material requires human review. Keep main as the deployment branch. The integration can push commits but could not activate Pages.

## Pages branch deployment

The owner enabled main /docs and authorized direct merge after an independent agent review of PR #1. Publish the exact HTML, assets, export, notices and .nojekyll from the validated build. Keep the existing guides and project records. The Academy CI job checks for stale output. GitHub's built-in branch publisher is the sole deployment mechanism. This avoids competing releases and removes write and OIDC permissions from the project workflow.

## French editorial review

Use professional French as used in France and address learners as *vous*. Lead with a realistic task, make missing evidence explicit and explain the consequences of each option. Keep code, units and technical claims aligned with English. Preserve the progression keys for purely editorial changes. The French threshold simulator identifies the affected messages by number, using the same sample and decisions as the English counts. See [translation guidance](../translation-guide.md). Editorial review requires checking the rendered course and the questions in isolation, including revision mode.
