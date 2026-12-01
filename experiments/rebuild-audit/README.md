# Opus rebuild review desk

A standalone, read-only review artifact for the website/admin reconstruction. This is not the replacement admin, a deployed website or a production integration. It contains source references, non-customer test evidence and local review notes.

## What works

- Explore 15 source-defined admin sections and five proposed work areas.
- Search the map, inspect 64 labelled hero-control definitions and follow pinned source links.
- Review eight evidence-backed findings with explicit limitations.
- Inspect the domain mock audit: one existing suite passed; seven focused scenarios, including two reproduced gaps.
- Download a separately tested maintenance-stage isolation patch. It is an artifact, not an applied backend change.
- Save review notes locally and export JSON. Exports explicitly state that no implementation authority or production change is implied.

No production API, database, account, customer record or payment provider is connected. Browser storage can contain the user's own notes; export them if the browser clears local storage.

## Run locally

From this directory:

```sh
python3 -m http.server 3310 --bind 127.0.0.1
```

Open this on the same computer only when requested. For Cloud previews, use the configured platform preview/forwarding rather than giving another device a Cloud localhost URL. No public deployment is included.

A self-contained offline file can be exported:

```sh
python3 build-single-file.py /path/to/opus-rebuild-review.html
```

It embeds assets, source-audit data and downloadable review artifacts; no external requests are needed to operate it. GitHub evidence links are opened only when clicked.

## Reproduce source inventory

`extract-inventory.cjs` parses TSX using the repository's TypeScript dependency without executing the admin code. It records declared navigation, labelled hero controls and save calls. Conditional fields are counted as definitions, not simultaneously visible controls or proven-unused features.

```sh
OPUS_DEPENDENCY_ROOT=/path/to/repo node extract-inventory.cjs
python3 build-data.py
```

The default fallback dependency location reflects the existing Codex workspace. For a normal checkout with dependencies in the repository root, no override is required. Runtime-source snapshot is recorded in `inventory.json` and the reports. If auditing a different revision, update the snapshot and re-evaluate the findings; do not present the old evidence as current.

## Checks

`check-ui.cjs` uses a separately available Playwright and Chromium. Set `PLAYWRIGHT_CORE_PATH`, `CHROMIUM_PATH`, `AUDIT_BASE_URL` and `AUDIT_OUTPUT` as appropriate. It verifies all four views at 320/390/768/1440 pixels, navigation/search, the 15/5/64 inventory, local-note persistence/markup escaping, export semantics, patch access and zero external requests.

The runtime patch and test evidence are under `review/`. Read `MAINTENANCE-FIX.md` before applying anything. The patch passes typecheck, reconstructed backend checks and 11 focused regressions in a separate worktree. It isolates exceptions, not stage hangs or total tick wall time. It does not introduce supplier purchase retries, refunds or top-ups and is not deployed.

## Scope of inference

The active frontend is preserved under the repository's recovery process. The root admin source may differ from the currently deployed protected shell. No authenticated live-admin walkthrough or usage analytics were available. Accordingly, this is a source-backed proposal and a financial-logic simulation report, not proof that every listed UI control appears live or is dormant.

The proposed Customers area is an organisational idea, not a new customer store. Related monitoring and customer-billing functions are deliberately kept distinct. No tables, settings, Workers, current frontend assets or financial guards were removed.

## Reproduce the financial/state-machine audit

```sh
python3 review/harness/run-audit.py
```

This checks pinned runtime-source hashes, bundles into a unique temporary directory and runs the baseline domain suite, focused financial probes and scheduler probe with fake providers and in-memory SQLite. It does not install dependencies, run migrations against an external database, invoke live reconciliation or contact a supplier. If dependencies are elsewhere, set `OPUS_DEPENDENCY_ROOT` to their `node_modules` directory for this Python harness. Evidence paths are printed on completion. The known-gap probes deliberately reproduce baseline behaviour; they are not CI regressions intended for the patched handler.

Read the original audit report for precise observations. The separately proposed stage-isolation patch contains its own regression test: that test fails before the fix and passes after it. The proposed runtime change is not applied to the main repository; only a patch artifact is stored here.
