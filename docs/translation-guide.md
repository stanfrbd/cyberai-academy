# Translation workflow

English is the canonical source. Commit English and French together. Use natural professional French, including *vous*, standard French spacing and familiar cybersecurity terms. Introduce the French meaning of less familiar English terms. Keep code, event IDs, JSON fields, CLI options and example timestamps intact. Use French decimal commas in prose but preserve valid code syntax.

1. Copy the file to the matching content/fr path. Preserve the order and IDs of lessons, questions, options and answers. Translate each explanation in the same position.
2. Keep the exercise solvable. Recompute examples, check units, align evidence references and retain qualifications such as *simulated*, *draft* and *optional*. Keep the same expansion section numbers.
3. Translate glossary terms and add English aliases. Shared files hold en and fr side by side. Interface text is selected with a two-argument locale helper in scripts/pages.ts, scripts/simulation.ts, src/app.ts and src/sim.ts. Provide accessible names and errors in both languages.
4. Run `npm run translations`. Compare the French route on mobile with its English counterpart. Check that the language switch preserves location and progress.
5. Ask a bilingual reviewer to check meaning, nuance, answer uniqueness and reference relevance. Automatic validation checks structure and keys. It cannot certify linguistic or semantic equivalence.

When retiring a concept, change both locales and document migration or archival behavior for stable IDs.
