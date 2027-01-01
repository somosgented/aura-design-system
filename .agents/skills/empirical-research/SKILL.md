---
name: empirical-research
description: >-
  Required protocol for checking ambiguous requests, features, or changes against
  design-principles and project-goals before building in Aura Design System. Use
  when it is unclear whether something should be built, where it belongs, or how
  it will be measured.
---

# Empirical research

Before building, read [design-principles](../design-principles/SKILL.md) and [project-goals](../project-goals/SKILL.md). Always apply this protocol when a request is ambiguous, adds an API or component, or affects tokens, the registry, or the Free/Pro boundary. A straightforward fix with a clear source can follow the existing skill's procedure.

## Procedure

1. Separate the user's problem from the solution proposed in the request.
2. Write a falsifiable hypothesis. Before investigating, define which observation would refute it.
3. Start with primary sources: code and `DESIGN.md` at a specific SHA, recorded project decisions, and real consumers. The wiki and summaries only provide orientation.
4. If reading is not enough and the project maintainer has allowed experimental work, build a minimal, disposable local prototype. Do not integrate or deploy it.
5. Deliver the four fields and end with **Decision**: build, discard, or escalate.

## Fixed output

- **Hypothesis:** if we do X, user Y gets Z. Observation W refutes it.
- **Affected principle or goal:** specific principles and goals from `design-principles` and `project-goals`, and whether the request supports or contradicts them.
- **Experiment that would refute it:** files, SHAs, decisions, or consumers to read, or the minimal disposable prototype, with the refutation criterion.
- **Observed result:** concrete evidence (paths, SHAs, commands, output), kept separate from inferences. If unmeasured, write **[TO MEASURE]** and how it will be measured.

Decision: build | discard | escalate

## Decide or escalate

**Decide by default** when the change is reversible, respects both skills, and the evidence does not refute the hypothesis:
- Reuse or extend an existing component before creating a new one.
- Prefer additive changes, the default Aura preset, and the current priority phase.
- If the hypothesis is refuted, discard or reframe the request; do not build to justify it.

**Stop and escalate to the project maintainer**, with the four fields and a recommendation, when:
- The request directly conflicts with a principle, or two applicable principles lead to opposite answers.
- The tradeoff is hard to reverse: a breaking change, a change to default tokens, publication of Pro content or private provenance, licensing, pricing, or user data.
- Justifying the work requires an unknown baseline that cannot be measured with a local experiment.
- The request requires weakening verification or using a gate exception.

This decision only authorizes preparing the change. Merges and deploys still require the project maintainer's direct approval.
