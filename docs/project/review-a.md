# Independent curriculum review · modules 01–04

2027-01-01. A second agent read the 16 lessons, glossary definitions, worked examples and 52 questions with distractors and explanations in each language. A separate data check confirmed answer indices, option counts and lesson association parity, JSON code block syntax and linkage of all 47 strand references. This was an agent review. Human review and timed pilots remain outstanding.

## Findings and changes

- **m01** begins with a genuine choice between deterministic and statistical methods. Recomputed the four activations, both biases, and the two threshold scenarios. The first cutoff reviews A and B, missing C and E. The second reviews A through D and misses E. The initial explanation inferred a layout shortcut without mentioning any layout features. The amended version now explicitly assumes an expanded model. The English m01-q4 answer now keeps each near-duplicate campaign group in one partition, resolving ambiguous wording.
- **m02** separates model training and generation, and appropriately distinguishes unsupported claims from stylistic quality. Recomputed 350 and 1,070 available tokens, the 0.85 top-p pool and the 5.2-second example. Lower temperature does not certify truth. The hands-on token estimates are identified as hypothetical. Keep provider-specific caching assumptions under review.
- **m03** goes from uncertain requests to schemas, deliberate evidence selection and constrained queries. Confirmed the contract rejects omitted fields and extra properties. The R17 case explicitly defines the unusual value “denied”. The 650-token evidence set fits the 700-token budget. Manually applied both predicates to inspect expected row membership, without executing any query.
- **m04** develops retrieval beyond terminology, including traceability, revocation and human arbitration. Confirmed fusion scores of 1/3, 1/3 and 1/2 and the relevance denominators. Requested that the restricted X9 example explicitly distinguish reviewer visibility from the analyst view. Verified the edit in both languages. Also recommended describing the m04-l04-q2 evidence gap as lack of support. An unknown event does not establish its opposite.
- Translation retains the numerical exercises, conditionals, permissions and answer ordering. The French technical vocabulary is readable. Reuse of the contact example in m04 after m03 is productive because the second exercise isolates retrieval from generation failure.

## Source checks

Checked the relevance of cited titles against lessons. Independently fetched a sample of originals and checked specific content. Google nodes, thresholds and scikit-learn leakage align with m01. The Hugging Face architecture guide, DPO paper abstract and prompt-caching guide support m02. OpenAI role ordering, the Lost in the Middle abstract and Microsoft Learn's Kusto case-sensitive operator pages support m03. Azure's reciprocal rank fusion formula supports m04. Two rendered pages (a-ragsec, a-search) returned 403 during this pass. Confirmed chunk access controls and cosine retrieval followed by reranking from the corresponding official source files on GitHub in OWASP/CheatSheetSeries and huggingface/sentence-transformers. Review did not re-fetch every citation or run a model.

## Time check

The strand budgets 367 minutes for lessons and checks plus 40 minutes for four quizzes. A sensitivity calculation using 140 whitespace-delimited units per minute for Markdown, options and explanations plus one minute to answer each item leaves the following practice time per module, approximately.

| Module | Planned total | Practice allowance EN | Practice allowance FR |
| --- | ---: | ---: | ---: |
| 01 | 90 | 62 | 60 |
| 02 | 104 | 75 | 73 |
| 03 | 105 | 76 | 75 |
| 04 | 108 | 78 | 76 |

This is a generous budget for reconstructing examples, working through alternatives, simulations and review. Reading straight through takes much less time. Observe learners solving the exercises independently in both languages before treating these estimates as typical durations.

## Follow-up after workshop integration

Read the four additional bilingual workshops and eight paired checks. The first 16 lessons and assessments above are unchanged in duration. The final strand has 20 lessons, 60 questions and 527 minutes including four timed 30-minute workshops. The independent review found the following.

- **m01-l05** gives a cost of 10 for B and C, versus 4 for D and A, with a tie at 4 under equal penalties. This prioritization problem complements the later m05 restore-receipt lookup, where the deliverable is an authorization contract.
- **m02-l05** leaves 808 and 48 tokens for T and C after the extra packet. Completion takes 5 and 7.5 seconds respectively. The unsupported timestamp also fails independent of latency.
- **m03-l05** keeps provisional dates distinct from conflicts and excludes the unverified instruction. Checked that both language versions preserve the four status codes.
- **m04-l05** makes the inclusive start and exclusive end explicit. Both failed retrievals score 0.5 for precision and recall while only one crosses the permission boundary. Confirmed the earlier m04-l04-q2 feedback correction in English.

Verified the additional standalone context in English and French in checks m01-l05-q1, m02-l05-q2 and m04-l05-q1 so a learner opening the quiz separately can recover the relevant assumptions.
