# Independent review of modules 05–08 • 2027-01-01

Reviewed the systems strand from a different authoring context. Read 16 lesson pairs, checked the prompts and answer mappings of 52 questions in both languages and sampled option explanations. The sequence moves from constrained calls through execution control and capacity to a cross-cutting threat model. The same read-only theme tests different decisions in each module. No contradictory key found. Some binary checks and obviously overbroad permissions make the quizzes useful for recall rather than certification.

## Issues addressed

- The first skill described an unspecified count but its answer inferred login failures. Requested an explicit failed login count. Verified the author corrected the input contract and exercise in both languages.
- Requested day/night key context in the standalone handler check and French edits for timeouts, role names and conditional claims about local inference. Author reports applied.
- The 2025 and 2026 OWASP editions number risks differently. The lesson specifies the edition. Preserve the date when revising. The Qwen parameter discrepancy is documented and should be rechecked whenever tags change.

## Independent source and arithmetic checks

Reopened MCP specification, transport, authorization, Python SDK guide and PyPI release. The dated transport uses request metadata, stdio and Streamable HTTP. PyPI 2.4.1 lists Python 3.11+ and the cli extra. The SDK guide shows MCPServer, decorator, mcp dev and npx. Agent Skills marks allowed-tools experimental. LangGraph workflow and retry guides, AWS request identifiers and GitHub Copilot documentation support the contrasting workflow patterns.

Reopened both Qwen model cards, Ollama model listing, FAQ, generate and compatibility guides, llama.cpp server README and Strata repository. Qwen3 0.6B versus Ollama 752M is visible in publisher metadata. Local compatibility examples use localhost and an ignored client key. Confirmed the Ollama local-only variable. Recalculated 8B at 4 bits as 3.725 GiB before overhead, example cache as 0.5 GiB per sequence, illustrative pricing as 6 versus 10.50. Confirmed the OWASP 2026 headings and the ATLAS IDs in the December collection. No installation, runtime integration, benchmark or legal compliance validation was performed.

## Time

The metadata totals 433 minutes including four module assessments, excluding the two optional local labs of 20 and 25 minutes. Approximately 6,000 English and 6,400 French whitespace-separated items including code precede optional sections or appear in other required lessons. A planning check at 100 items per minute plus 15 minutes per worked exercise, two minutes per lesson question and the four 10-minute assessments gives about 408 minutes in French, leaving about 25 minutes for additional interaction and navigation. These are assumptions, not timed learner observations. Pilot testing should measure independent design work and the difference between novice and experienced readers.

## Workshop addendum

Reviewed four additional EN/FR workshops and eight question pairs with feedback. This brings the reviewed systems strand to 20 lessons, 60 questions and 553 required minutes including the original assessments. Each workshop allocates 30 minutes including five for self-review and checks.

- m05-l05 separates a completed backup from a successful restore test. Requested copy status in the example result fields, so the assistant can substantiate both parts of the answer.
- m06-l05 leaves three credits and two seconds after retry, insufficient for a four-second draft. Requested the policy version be stated in the brief, since the solution records v2.
- m07-l05 yields 6.01 and 8.34 GiB for three sequences, 0.20 and 0.30 per accepted case. Neither candidate meets both requirements. The language and capacity trade-off is clear.
- m08-l05 separates a confirmed input violation from an unknown downstream disclosure. The exercise requires positive and negative tests of model input and logs, with named owners.

These workshops repeat themes such as recovery and language-specific performance with different deliverables. m05 designs a read-only interface and m10 preserves a correction trail. m07 compares memory and cost while m11 diagnoses a hidden language regression.

Workshop follow-up. Verified the author added the copy status and named policy v2 in both languages.

## Optional comprehensive assessment

Read both versions of the 11 questions, alternatives and explanations against their lesson references. A separate data check confirmed one matching lesson per required module in order, stable IDs, equal answer keys and equal option and feedback counts. The intended decisions align with the teaching examples. For instance, adding false positives while holding eight true positives and two misses fixed leaves recall at 8/10 and reduces precision.

The initial binary format makes a short recall exercise with limited diagnostic depth. Recommended adding several scenario choices, clarifying the French timeout and HTML safety wording, and making the shared source error conditional in English. A repeated log entry need not be wrong to lack independent corroboration. Keep the assessment optional and interpret it alongside evidence of practical work.
