# Systems strand • 2027-01-01

Inspected the primary sources listed in content/sources/b.json as reference material. Edition years identify named editions, model dates come from Hub lastModified, Strata date is repository push activity. Unknown dates or licensing left null. No third-party lessons, code or images imported. Module and competency joins follow lesson source IDs.

- M05. MCP 2026-07-28 resolves from latest at access, stateless per request. Current transport pages define stdio and Streamable HTTP. Older standalone SSE support in SDK documentation describes compatibility. SDK v2 API and PyPI release checked separately. Skills frontmatter and directory conventions checked against agentskills.io. Experimental allowed-tools metadata is unsuitable for enforcement.
- M06. LangGraph docs distinguish dynamic actions from fixed sequencing, checkpoint scope from shared memory, timeout from retry. AWS illustrates caller-scoped request identifiers. Product repositories and GitHub Docs verify examples without assuming a common permission model.
- M07. Hub cards show different architectures. Ollama lists 752M for its packaged qwen3:0.6b while the Qwen card reports 0.6B. Packaging and counting conventions are not assumed equivalent. Compare artifact metadata directly. Niko1221/Strata identified via repository, README and API (active, MIT), no performance claim endorsed. LM Studio SDK license describes the SDK only. NVIDIA guide used for general limits, not current GPU benchmarks.
- M08. The OWASP archive defaults to 2025. Consulted the 2026 list separately, so category numbers must retain edition years. ATLAS web shell lacked usable text. Checked MITRE's authoritative YAML repository, dist/v6/ATLAS-2026.12.yaml (AML.T0051, AML.T0099), and LICENSE. Reviewed GDPR text for principles, not legal advice.
- Access gaps. HTTP 403 for Anthropic engineering and Claude Code security pages, LM Studio compatibility docs, Qwen ReadTheDocs quickstart, vLLM compatibility page, NIST sites and json-schema.org. Original Gemini sandbox link, guessed vLLM and LangGraph raw pages and SDK /clients/ returned 404. Used accessible official repos, SDK and model cards instead. Standalone documentation does not verify installed runtime behavior.

Research milestones and author validation follow.

M05 authored in EN/FR. Optional lab syntax and SDK reference checked separately from runtime execution.
M06 authored in EN/FR with synthetic budget, retry and parser exercises.
M07 authored and hardware calculations checked. No measured inference performance claimed. Runtime labs remain optional and unexecuted.
M08 authored in EN/FR. OWASP rendered cheat sheet pages returned 403. Reviewed raw OWASP sources and CC BY-SA 4.0 repository notice instead. EU texts reviewed for security, minimization and training principles.

Author checks passed for 16 lessons per language, 52 questions per language, option and feedback lengths, answer bounds, all 50 references used, Python and shell syntax, and JSON code blocks. The combined 393 lesson minutes include worked exercises and checks. Four 10-minute assessments bring the strand to 433 minutes. Optional lab estimates add 45 minutes. These are design budgets, with no learner pilot or runtime installation verification.

Peer review tightened shift and failure semantics, standalone question context and French wording. Added a quick weight conversion before the selection simulation. The consolidated bibliography now reuses a-injection for m08.

## Integrated workshops

Added m05–m08-l05 in both languages as four 30-minute transfer exercises covering restore-test authorization, bounded bulletin generation, a bilingual hardware decision and customer isolation. Each includes preparation, independent work, a comparison and time for self-review and checks. The final strand comprises 20 lessons and 60 questions per language, 513 lesson minutes plus 40 assessment minutes, with 45 optional local minutes separate. Verified the five timed blocks per workshop total 30 minutes, parsed JSON snippets, recomputed the two weight and cache tables, and loaded the shared validated data module. Independent review caught the missing copy field and policy version in the initial fixtures. Both are now explicit in English and French.
