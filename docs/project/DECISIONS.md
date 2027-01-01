# Decisions
Use shared language-independent IDs and local-only state. Treat capstone separately from core.

## Rendering
Use Node 24 native TypeScript and a small static generator. The site has one shared layout and finite data-driven routes. Compared Astro (MIT) with direct rendering. Avoided an extra build pipeline and component syntax. Markdown-it with HTML disabled, highlight.js, Zod and esbuild keep validation and rendering separate. MiniSearch supplies local full-text indexing, loaded only on search. Inter and Lucide ship locally with licenses. Use native HTML forms for transparent quiz grading instead of an LMS or embedded service. Playwright and axe run in development only.
