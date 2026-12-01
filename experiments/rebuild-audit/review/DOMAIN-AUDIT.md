> Reproduction note: this original report records the first isolated audit. A portable, hash-pinned reproduction harness is now included in `review/harness/`; run it from the repository using the review desk README. Original scratch paths below describe the evidence location at audit time.

# Domain registration mock audit

Date: 1 December 2026. Runtime source tested from repository commit `4b5da79a54da5b953200e9730af7e18949886465` (subsequent parent work described as documentation-only). Source was read from `/workspace/opus-redesign-handoff`; no source was modified, committed or pushed by this agent.

**No real payment, customer message, registration, supplier/card request, production status/reconcile call or migration was performed.** All provider fetches in the tests were replaced with fake transports. SQLite was in-memory. Compilation/test files are isolated under this report's directory, not the repository or `/tmp/opus-payments-test`.

## Executed checks

1. Bundled the existing payment create/status/webhook/config, domain orders/catalogue/check, domain library and operations modules with the existing esbuild installation and dependencies. Output: `compiled/` here.
2. Ran `test-domains-isolated.cjs`, copied from `scripts/test-domains.cjs` with only its hard-coded compiled-root path changed. **PASS.** Log: `baseline-test.log`.
3. Ran `test-domains-additional.cjs`, the same suite plus five narrow probes. **All assertions passed; a recovery boundary was reproduced.** Details: `additional-test.log`, `probe-results.json`.
4. Bundled `workers/care-scheduler.ts` and `functions/api/maintenance/tick.ts`, then ran `test-scheduler-isolated.cjs`. **PASS.** Details: `scheduler-results.json`.

Commands to rerun (cwd `/workspace/opus-redesign-handoff`):

```sh
node /workspace/scratch/opus-autonomy-research/domain-audit/test-domains-isolated.cjs
node /workspace/scratch/opus-autonomy-research/domain-audit/test-domains-additional.cjs
node /workspace/scratch/opus-autonomy-research/domain-audit/test-scheduler-isolated.cjs
```

These tests target already bundled files. Rebundle if the runtime source changes. Compiler dependency root is `/workspace/opuszimbabwe/node_modules`; compiler executable is its `.bin/esbuild`. See the CI entry list in `.github/workflows/ci.yml:69` for the repository pattern, but use this audit's own output root.

## What passed

Existing suite: retail pricing without leaking wholesale costs; legal registrant versus receipt contact separation; required ownership/terms fields; correct order capability; fixed USD amount; rejection of tampered amount/currency; no purchase for unpaid/pending orders; exact one-year registration payload with `auto_renew:false`; once-only supplier submission during repeated/concurrent polls; no blind resubmission after a timeout; supplier price-change hold; prevention of duplicate-domain payment initiation; background reconciliation completing an existing paid order without a browser; fresh provider amount mismatch preventing purchase despite stale stored success.

Additional probes:

- Fresh `SUCCESS` with currency changed to ZiG: payment becomes `VERIFICATION_FAILED`, no supplier submission.
- Domain unavailable after customer payment: customer payment remains paid, order becomes `PRICE_CHANGED`, no supplier submission.
- Wrong callback key: HTTP 401. An authenticated callback claiming success while the independent gateway check remains pending: no purchase, stored state remains pending.
- Synthetic supplier billing refusal: see recovery finding below.
- Reversal after fake completed registration: payment/order become `REVERSED` and no additional purchase occurs. This does not cancel/refund the supplier registration; separate operational follow-up is required.

## Finding 1 — paid order can remain UNCONFIRMED indefinitely after supplier billing refusal

**Reproduced, conditional operational gap.** A synthetic Cloudflare registration POST returned HTTP 402 with `success:false` and a billing-declined message. Subsequent reads for that domain's registration/status returned 404 (no job/registration record).

Observed: customer payment stayed successful; order became `UNCONFIRMED`; one supplier submission was attempted; three subsequent status passes produced six provider-not-found checks and no new supplier submission. The state stayed `UNCONFIRMED`.

Source:

- `functions/_lib/domains.ts:162` claims `REGISTERING` before POST.
- `functions/_lib/domains.ts:166` collapses registration POST failures into `UNCONFIRMED` and a generic confirmation message.
- `functions/_lib/domains.ts:167` only checks status thereafter; it does not resubmit.
- `confirmRegistration()` turns unavailable/not-found status into `UNCONFIRMED` again.

The no-blind-repurchase property is valuable and must be preserved. However, the current path has no distinct confirmed supplier-funding failure, no demonstrated resolved-card retry action after absence is independently established, and no automatic refund/financial-resolution mechanism. A user can have paid without a domain and remain in a generic pending state.

This probe does **not** establish that live Cloudflare uses this exact HTTP/body combination for Omari failure. Live API error contract and billing behaviour still need verification. It proves the source's behaviour for a well-defined rejected-purchase/no-record situation.

Suggested next design work: retain safe purchase-attempt evidence/provider error classification; distinguish definitive rejection from uncertain acceptance only when justified by the real provider contract; provide an authenticated explicit resolution path that verifies supplier absence before retrying; define funding replenishment, customer communication and refund/manual-resolution rules. Do not simply retry purchase POSTs automatically.

## Finding 2 — background recovery is wired, but live execution is not established

Source includes a minute cron in `wrangler.care.toml`. `workers/care-scheduler.ts` posts to the protected `/api/maintenance/tick`. The mock schedule test verified one POST, no redirects and the correct dummy bearer key. The tick calls `reconcileOrders()`; its selector includes pending/paid/registering/unconfirmed domain orders and processes at most two payments per pass. The existing domain suite demonstrates this operation can register a paid order without browser polling.

Therefore **browser closure is not inherently a source-code blocker**. However, no live Cloudflare trigger configuration, matching production secrets, actual invocation history or successful current tick was verified by this agent. Do not claim unattended live recovery is working from the cron file or mocked function alone.

## Finding 3 — unrelated prior tick-stage failure prevents domain recovery

**Conditional coupling reproduced.** The maintenance tick runs payment notifications, site care and client monitoring before domain reconciliation under a single outer try/catch. An isolated fixture returned no care-project configuration while the DB interface remained available. The authenticated tick returned HTTP 503 and never reached the domain reconciliation query.

This proves a failure in an earlier maintenance subsystem can prevent domain recovery during that invocation. It does **not** establish that the live care project is missing or that the live scheduler is currently failing.

Suggested next design work: isolate failure domains or give domain fulfilment its own queue/tick/worker; record per-stage outcome and alert/retry appropriately. Preserve authentication and purchase guards. Do not replace the cron configuration blindly.

## Other verified source boundaries

- Renewal is explicitly disabled in the tested purchase payload. No automatic renewal promise is supported by these tests.
- Customer collection and supplier funding are separate. No code in this path automatically tops up the owner’s Omari card from Pesepay proceeds.
- Status/order GETs can invoke fulfilment. They are not safe read-only live diagnostic calls.
- A local reversal state does not reverse a registrar purchase or resolve ownership/refund obligations.
- A green mock suite proves guarded state transitions under synthetic responses, not live token entitlement, merchant settlement, available card funds, off-session payment support, registrar/registry success or actual domain ownership.

## High-value next read-only checks for the main agent

- Live scheduler trigger registration and recent invocation success, using metadata only.
- Matching secret **presence/configuration** without exporting values; actual successful authenticated tick cannot be assumed.
- Actual registrar/API entitlement and documented purchase-error/status semantics.
- Review domain-specific exception visibility and explicit resolution controls in the admin. Do not invoke reconcile/status actions during a read-only UI inventory.

No browser suite was run: `scripts/test-domain-checkout.cjs` requires a separately served UI fixture and was not necessary for the backend/state-machine probes above.
