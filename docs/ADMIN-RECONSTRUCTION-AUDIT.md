# Admin reconstruction — source audit and review desk

1 December 2026 (Africa/Harare). This is a review proposal, not a production replacement. The owner redirected work away from the flyer/cloud-agent automation because that work is already being handled elsewhere (about 50% complete by the owner's report).

## Concrete deliverables

- [Interactive review desk source](../experiments/rebuild-audit/README.md): navigation comparison, searchable source inventory, findings, domain test evidence and local review-note export.
- [Data and source references](../experiments/rebuild-audit/data.json).
- [Machine-extracted inventory](../experiments/rebuild-audit/inventory.json).
- [Domain audit](../experiments/rebuild-audit/review/DOMAIN-AUDIT.md) and [portable reproduction harness](../experiments/rebuild-audit/review/harness/run-audit.py).
- [Maintenance-stage fix review](../experiments/rebuild-audit/review/MAINTENANCE-FIX.md) and [proposed patch](../experiments/rebuild-audit/review/maintenance-stage-isolation.patch).

The desk makes no production API requests. It uses static evidence and browser-local notes. No customer records, contacts, order capabilities, credentials or private media are included.

## Source inventory

The source defines **15 admin sections**, **64 labelled hero-control definitions** (including conditional definitions, not 64 fields visible at once) and **15 direct saveSettings call sites**. These figures were extracted using TypeScript AST traversal rather than counted from a screenshot.

The source under review is pinned to `4b5da79`; later work up to this audit added documentation only. The legacy root frontend can differ from the preserved active bundles. There was no authenticated live-admin walkthrough or usage analytics review, so **dormancy and actual live visibility are not proven**. Do not delete controls from these counts alone.

## Eight findings

| Priority | Finding | Recommendation / boundary |
| --- | --- | --- |
| P2 | Hero has substantial geometry/typography/motion configuration | Move low-level design tuning out of routine operations in the proposed rebuild; retain approved copy/media access and preserve legacy values. |
| P1 | Generic service price_range input is exposed for website/domain tabs although those public layouts render other pricing structures | Make controls conditional to their actual rendering role. Keep summaries/notes that still render. This is not permission to change prices. |
| P1 | Editorial domain-price rows and registrar cost-plus quotes are separate sources | Establish ownership; retain local/manual registration distinctions. No measured price discrepancy is claimed. |
| P1 | Payment logo visibility is separate from provider capability in the trust-strip component | Connect claims to a verified offering, with official assets. No specific current logo is declared incorrect without live comparison. |
| P2 | Two care sections have overlapping names but distinct functions | Consolidate navigation while retaining monitoring, incidents, orders, verified billing and report delivery. Do not delete either underlying function blindly. |
| P2 | home_sections has more than one save boundary | Clarify editing ownership and inspect merge/revision behaviour. No lost update has been reproduced. |
| P2 | Service media placements are intentionally independent | Preserve data separation; simplify editor presentation. Do not merge every image field. |
| P1 | “Dormant” needs actual usage/dependency evidence | Review nominees and the private preservation/migration plan before removal. |

Proposed navigation: **Work, Customers, Finance, Website, System**. These are five organisational areas, not a claim that every task disappears or that a new customer store exists. The Customers area is a proposal requiring an actual workflow/data design.

## Domain verification result

One existing isolated regression suite passed. Seven focused scenarios produced four passes, one pass with an operational boundary and two reproduced gaps. All provider fetches were replaced with fakes; SQLite was in memory.

1. Synthetic supplier HTTP402 followed by missing registration/status records leaves a paid order UNCONFIRMED without a defined funding-resolution path. The no-blind-repurchase guard remains effective. This is not proof that live Cloudflare/Omari uses the exact synthetic response contract.
2. An earlier care/maintenance stage exception can prevent domain reconciliation in a shared tick. Source wiring for scheduled recovery exists and passed mocked dispatch/reconciliation checks; live invocation success and matching configuration remain unverified.

A minimal **review-only** patch isolates each maintenance stage, keeps original order and auth, returns fixed failed-stage labels with HTTP503 on partial failure and preserves the healthy response. It does not change purchase verification, duplicate guards, supplier retries, refunds, top-ups or renewals.

Evidence: focused regression fails on baseline (3 pass / 8 fail) and passes proposed code (11/11); required typecheck and reconstructed route/workerd checks pass in an isolated worktree. Patch application check passes against the unmodified main runtime. The patch is stored here for review but is **not applied to main source or deployed**. Exception isolation does not solve hangs or total tick time-budget exhaustion.

## Review desk verification

Browser checks passed at **320, 390, 768 and 1440 pixels**, covering all four views, 15/5 navigation comparison, search, 64-control inventory, local-note persistence, HTML-escaping of notes, exported JSON semantics and downloadable patch. No external requests are made to operate the desk. A self-contained export embeds its data/assets/review artifacts for local opening.

Review notes explicitly state that they do not apply a production change or grant implementation authority. All active site assets, backend functions, Workers, database schema, account settings and customer agreements remain untouched.

## Next review boundary

Evaluate concrete findings and the proposed patch separately. An accepted backend change must follow `AGENTS.md`, the preserved checkout/backend lock and the reviewed release process; this document is not deployment authorization. The supplier-funding resolution path needs actual provider semantics and commercial resolution rules before implementation. No paid test or new domain registration is authorised by this audit.
