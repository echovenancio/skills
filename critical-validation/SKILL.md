---
name: critical-validation
description: Challenge completion claims and verify substantive implementations before handoff, during acceptance audits, or when investigating misleading tests and demos. Supports corrective self-review and read-only independent review, including blind reviews.
---

# Critical Validation

## Establish the review boundary

Choose the mode from the user's request.

- **Self-review** during authorized implementation. Investigate failures, fix in-scope defects, rerun the failing check and relevant regression tests. Reassess the delivered version after changes.
- **Independent review** for audits and review-only requests. Preserve the artifact. Use read-only checks or authorized disposable copies. Report findings without repairing the product. If you implemented it or received prior conclusions, disclose that limitation.

For a blind review, use only the designated brief, artifact and allowed resources. Do not open the originating conversation, other threads, earlier reviews, private answer keys or withheld cases. Disclose prior exposure or accidental access. If necessary evidence falls outside the boundary, mark the claim unverified. Never claim a fresh context you do not have.

## Try to disprove the claim

Identify the version, user-facing path and most consequential claim. Derive expected behavior from the brief, an independent reference or an invariant. Predict a specific way the claim could be false while current tests still pass. Choose checks that discriminate between those possibilities.

- Trace inputs through the actual workflow to the observable consequence. Compare test and shipped configurations, mocks, fallback paths, cached values and special cases.
- Change a relevant input and predict the effect. Change an irrelevant one and check what should remain stable. Try boundaries, failures and reordered inputs where appropriate.
- Check constraints on how results are produced. For instance, verify a report recomputes from changed source data, even when its example totals already match.
- When safe and authorized, confirm a check fails on a known-bad baseline or a controlled defect in an isolated copy. Keep deliberate defects out of shared files and live systems.
- Inspect changed expectations and skipped tests for independent justification. A test that passes both correct and faulty implementations cannot distinguish them.
- For frequency or reliability claims, choose the sample and metric before examining results. Include failures, exclusions and the denominator. Selected successes establish possibility only.

Use checks proportionate to risk. State which checks actually ran. If external effects, missing access or tooling prevent a check, seek a safe alternative and identify the remaining gap.

## Reach a verdict

In an independent review, form an initial assessment from the request and artifact before comparing with the author's claims where allowed. Look for evidence against both the author's position and the reported suspicion.

Classify material requirements as **met**, **partial**, **violated** or **unverified**. Separate observed defects from missing evidence. For significant findings, include impact, a reproducible case or precise location, expected and observed results, and any remaining uncertainty. Identify legitimate approximations by their effect on the agreed requirements. Avoid inferring intent from mistakes.

Lead with the decision the evidence supports. Keep ordinary self-review brief. A passing test count or an attractive demonstration alone cannot justify broader claims.
