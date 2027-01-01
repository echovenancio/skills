---
name: requirements-integrity
description: Preserve scope when planning or implementing multi-part features, migrations, cross-system changes, or an accepted proposal. Turn commitments into observable acceptance criteria and catch shortcuts before implementation. Skip routine edits with obvious outcomes.
---

# Requirements Integrity

## Recover the agreement

Read the request, subsequent corrections and any proposal the user adopted. Carry forward earlier commitments unless superseded. Distinguish requirements from examples, implementation ideas and your own assumptions. Resolve ambiguity from available evidence first. Ask only when a material decision needs the user, and continue unaffected work.

## Decide what would count as success

For each material commitment, identify who uses it, under what conditions, the observable result, and how to check it. Keep a compact working list. Use a written matrix when it helps coordination or the user asks for one. Avoid adding project files solely for this process.

If the user specifies a mechanism, source of information, or architectural boundary, check that separately from the output. Identify the simplest incorrect implementation that could pass a convincing demonstration. Pick evidence that would distinguish it from the requested behavior.

For example, an offline editor can show a saved document from memory. If the request includes durable offline storage and eventual sync, reopen it in a fresh process while offline, then reconnect and verify the edit from another authorized client. Do not infer a particular conflict policy unless specified.

## Keep scope intact during execution

- Inspect the actual entry point, dependencies and legacy assumptions before reusing them. Track which paths share the changed behavior and which bypass it.
- Keep acceptance criteria anchored to the request when architecture or tests change. If the user changes a requirement, update affected checks and preserve unrelated commitments.
- If a shortcut only supports a subset, treat the remaining cases as open. Continue authorized work. Make consequential tradeoffs explicit instead of silently redefining success.
- At handoff, match each material claim to evidence from the delivered version. Flag missing coverage, unmet conditions and assumptions that affect use. Keep the summary proportional to the task.

For planning-only requests, stop at the plan and its proposed checks. This process grants no additional permission to implement or publish changes.
