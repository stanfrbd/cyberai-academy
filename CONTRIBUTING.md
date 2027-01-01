# Contributing to CyberAI Academy

1. Fork and clone the repository. Create a focused branch from main. Read the neighboring lessons and [authoring guide](docs/content-authoring.md) to avoid duplicates.
2. Install Node 24 and run `npm ci`. Copy the relevant template from templates/ or edit an existing paired file. Use Markdown and JSON. No generator or AI tool is needed for writing.
3. Inspect the sources behind each technical claim. Add records and note contradictions or limitations using the [source policy](docs/source-policy.md).
4. Write the exercise, solution and quiz feedback. Check the [French translation](docs/translation-guide.md) against the English source.
5. Run `npm run validate` and review the time totals. Run `npm run dev` and open both languages on a narrow screen. Try a wrong answer and switch languages.
6. Run `npm run check` and the browser suite described in README. Include any generated schema changes. Run `npm run pages` and include the generated docs/ snapshot changes in your commit. Keep dist/ out of commits.
7. Submit a pull request with learning impact, source links, verification and limitations. Use focused commits such as `content: distinguish observation and attribution`. Obtain human editorial review for significant AI-assisted material before publication.

By contributing you agree to license original contributions under MIT. Do not copy third-party course text, illustrations, private incidents or restricted materials. Report security issues through SECURITY.md.
