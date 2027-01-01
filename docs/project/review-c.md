# Independent curriculum review · modules 09–12

2027-01-01. A second agent read both languages, worked examples, all 52 question pairs with feedback and the capstone files. Checked source relevance against locally captured passages and abstracts from the 22 strand references. This is a technical and pedagogical review by an agent. Human editorial review, timed learner trials and tenant-specific verification remain separate.

## Findings

- **m09** moves from time-bounded enrichment to a hypothesis, query, fixture and analyst decision. The ADX/Kusto equality operator, Defender initiator distinction, LogScale field filters and grouping examples agree with the documentation reviewed. Manually applying the predicate selects P1 only. Changing the ground-truth target reverses the label correctly. A draft mismatch between a two-source objective and three inputs was corrected. The author also clarified external grading IDs and that the query result is predicted. Requested a self-contained Sigma suffix in the independent quiz.
- **m10** explicitly separates collection, derivatives, time uncertainty, claim review and incident authority. Verified the Python example's UTC conversion and rejection of the missing offset. The initial intervals overlap. Revised ±0.5-second bounds give a one-second gap between the latest possible login and earliest write. Session numbering assumptions are disclosed. Requested that the service-owner draft describe the alternative-source check as a next step, since no record confirms work has started.
- **m11** revisits retrieval and evidence as an integrated evaluation. This is appropriate retrieval practice after m04. Recomputed the detection example (2 TP, 1 FP, 2 FN, 3 TN, F1 4/7), the tool denominators, the 110-call bill and release gates. The measure labels distinguish control success from task failure. The integer exercise conventions and uncertainty limits survive translation.
- **m12** has three distinct testable decisions, bilingual starter files, selected-field context, synthetic cases, fail-closed checks, worked answers and a rubric. CTI uses a reviewer label as an oracle, explicitly limiting generalization. Suggested making the worked model choice more specific about context and language. The long blocks include independent project writing. The paper route works without Python.

## Reproduction and limits

From public/labs, ran `python -B -m unittest -v test_reference` (two tests passed) and compared `python -B reference.py` stdout byte-for-byte to expected.txt with diff (no differences). Independently checked each track's positive case, wrong track, extra field, null evidence and duplicate ID in memory. All returned the expected decision. No live model, cloud tenant, Kusto, CQL, Sigma, YARA or PowerShell execution.

Before the workshop additions the strand budgets totaled 326 core minutes plus 150 optional. As a sensitivity check, approximately 1,850–2,150 whitespace-separated units per module including questions and feedback at 140 per minute, plus one minute per response, leave roughly 78–86 minutes of active practice and reflection per core module, and 122–123 minutes of project work. This is a generous allowance for learners who reconstruct, annotate and challenge the examples. Quick readers who skip the practical work will likely finish much sooner. Validate with both languages in a learner pilot.

## Follow-up after workshop additions

Verified both languages now supply the suffix in m09-q4, frame the m10 service-owner check as a next step and include language and context constraints in the completed capstone submission.

Reviewed m09–11 l05 in both languages and the six new pairs of checks, bringing this review to 58 question pairs. Each workshop's time blocks sum to 30 minutes. The revised strand estimate is 416 core minutes plus the optional 150 minutes.

- The DNS exercise yields D1 and D6 after tenant filtering, exact matching, time bounds and deduplication. No connection or compromise follows from the answer alone.
- The backup exercise separates the scheduler origin from its dashboard copy. The verified 90 copied plus 30 skipped reconciles with the 120 planned items without proving restorability.
- For paired bulletins, B keeps 3/4 overall recall but drops French recall from 2/2 to 1/2. Confirmed the judge's two errors on French N2 and N3. The exercise distinguishes the plausible truncation hypothesis from proof.
