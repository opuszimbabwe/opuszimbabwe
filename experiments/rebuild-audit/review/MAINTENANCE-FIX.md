> Publication note: the patch and report are stored as review artifacts only. The proposed runtime change remains unapplied to the main source and undeployed. Statements below about the isolated worktree refer to the time the patch was prepared.

# Review-only patch: maintenance stage failure isolation

Prepared 1 December 2026. **Not committed, pushed, applied to the shared checkout or deployed.** No live requests, messages, charges, purchases or migrations were performed.

## Patch and isolated source

- Full patch (runtime change plus focused regression): `maintenance-stage-isolation.patch`
- Runtime-only patch: `runtime-only.patch`
- Regression copy: `test-maintenance-stage-isolation.cjs`
- Worktree: `/workspace/opus-maintenance-recovery-fix`
- Branch: `fix/maintenance-stage-isolation-review`
- Base: `4b5da79a54da5b953200e9730af7e18949886465`

Only proposed repo changes:

1. `functions/api/maintenance/tick.ts`
2. `scripts/test-maintenance-stage-isolation.cjs`

The full patch passes `git apply --check` against the shared unmodified runtime checkout. It has **not** been applied there.

## Problem and resulting behaviour

Previously one outer try/catch enclosed seven maintenance stages. Any exception stopped the remaining stages: care failure could prevent pending-domain reconciliation; simply moving reconciliation first would reverse the coupling.

The patch keeps the original stage order and invokes each stage once, under its own small exception boundary. A failure in care/monitoring does not suppress reconciliation; a reconciliation failure does not suppress document work, WhatsApp dispatch or audit pruning. Failure in any other stage is similarly isolated.

Authentication is byte-for-byte unchanged and still precedes all work. The healthy response remains `{care,documents}` with HTTP 200 and `cache-control:no-store`. Partial failure stays HTTP 503 and now includes fixed `failed_stages` labels plus available care/document outcomes; it never includes raw exception details. A failed care/document outcome is null.

No change to any stage's internal quotas, limits, retries, purchase locking/idempotency, payment verification, refunds, provider calls, SQL or job selector was made. The existing domain selector remains capped at two rows per tick. No supplier billing retry or automatic refund is introduced. Supplier-funding UNCONFIRMED recovery remains a separate unresolved design issue.

## Focused proof

The new test bundles the actual handler and actual auth/hash/JSON helpers, replacing only the seven directly imported operational stage boundaries with instrumented fakes. All external fetches are forbidden. It checks auth, one invocation per stage in original order, success-schema compatibility, partial-failure status and labels, sensitive-error omission and both directions of failure isolation.

Commands (cwd isolated worktree):

```sh
node scripts/test-maintenance-stage-isolation.cjs --source /workspace/scratch/opus-autonomy-research/domain-audit/fix/tick-unpatched.ts
node scripts/test-maintenance-stage-isolation.cjs
```

Results:

- **Unpatched source: exit 1, 3 passed / 8 failed.** Auth and healthy tick pass; the seven independent-failure scenarios and multi-failure scenario fail.
- **Patched source: exit 0, 11 passed / 0 failed.**

Evidence files: `regression-before.json`, `regression-after.json`.

This is a handler-orchestration regression, not a live provider/card test. The separate earlier domain state-machine audit passed its existing suite and synthetic financial guards; this patch leaves those financial functions unchanged.

## Required repository checks

- `npm run typecheck` — **PASS, exit 0**. Log: `typecheck.log`.
- `npm run test:reconstructed` — **PASS, exit 0**. Log: `reconstructed.log`.
  - Compiled all 16 reconstructed handlers and complete Pages router.
  - Reconstructed provider-mocked regression suite passed.
  - Local workerd/D1/R2 runtime suite passed with external network disabled.
- `git diff --check` — **PASS**.
- `git -C /workspace/opus-redesign-handoff apply --check maintenance-stage-isolation.patch` — **PASS**, no application performed.

For isolation, only the hard-coded `/tmp/opus-reconstructed-*` output paths in the isolated worktree's three existing reconstructed-test scripts were temporarily redirected beneath this scratch directory during the npm command. They were restored byte-for-byte in a finally block. Those scripts are not part of the patch. Dependency access uses a local symlink to the pre-existing `/workspace/opuszimbabwe/node_modules`; no packages were installed or updated.

## Limits and review considerations

- This isolates **exceptions**, not hangs or overall wall-clock exhaustion. Stages remain sequential and retain their existing timeouts. A dedicated reconciliation queue/worker or tick time budget is a future design question.
- Unlike the previous short-circuit behaviour, later independent stages can run even after an earlier stage fails. That is the intended behaviour and should be reviewed against operational policy. Their own authentication/state/financial checks and bounded limits remain unchanged.
- The scheduler still sees HTTP 503 for partial failure. No cron/Worker config, secret, deployment metadata or account setting was changed. Live trigger activation and actual successful invocations remain unverified.
- If accepted for production later, follow AGENTS.md's backend/checkout-lock review and release process. This patch/report does not authorize a deployment or lock refresh.
