# Opus autonomous operations — proposal and research

Status: discussion/proposal, 1 December 2026 (Africa/Harare). No infrastructure provisioned, no new accounts created, no paid services enabled, no messages sent and no application automation deployed by this work.

## Confirmed owner vision

- A J.A.R.V.I.S-inspired operational system for Opus Zimbabwe and eventually the international deollen.com brand, rather than a collection of manual chats.
- The five-hour goal refers to the owner's personal attention/review per project or task, not five hours of elapsed machine work. The system should continue while the owner sleeps and the laptop is off. A universal five-hour bound is an objective to validate, not a public guarantee already demonstrated.
- Broad automation of development, communications, administration and service delivery wherever technically feasible. Future areas include calls. Coordination with the owner remains possible for matters needing input.
- The owner wants all projects/tasks automated by the end of 2026: **31 December 2026** is the requested target, not a verified achievable delivery promise. Establish a measured end-to-end website-build pilot first, then assess what is realistically ready by that date.
- Website builds are approved as the first production-and-pricing framework to develop. Current page-by-page reconstruction discussions and approval requirements still apply; this does not authorize rebuilding or publishing the live site now.
- Prefer zero ongoing cost and a cloud-hosted system; multiple legitimate providers are acceptable. Low one-time/annual costs may be considered only after research and an actual budget decision. Earlier dollar figures were examples, not payment authorization. No domain purchase or telecom expansion is implied.

## Subsequent clarification: installed agents and immediate production priorities

The owner explicitly wants cloud-installed agents operating on a full OS and prefers supported subscription authentication where possible. This is an available route to investigate, rather than requiring every intelligence call to use a separately billed API key. Codex supports ChatGPT sign-in and remote/headless login; Claude Code supports eligible subscription sign-in. Confirm actual plan limits and operational compatibility. Local models are another possible route, with compute and quality constraints. No setup has been performed.

Official authentication references:
- https://developers.openai.com/codex/auth/
- https://code.claude.com/docs/en/authentication

Daily production priorities are real flyer design and video production using real assets/editing software, with flyers the main priority. Confirmed customer flyer deliverables are a print-ready PDF and social-media image. Editable source is internal and intended for short retention; its one-week/explicit-confirmation deletion trigger is not yet fully defined. Do not implement cleanup until the start time, revision hold and retained copies/backups are agreed. Evaluate a cloud desktop and supported installed agents plus suitable tools such as Inkscape/GIMP, FFmpeg, Blender or a video editor; source-asset availability, editable output formats, licensing, hardware and quality criteria remain to be discussed. This list is exploratory, not an approved or installed toolchain. Website customer priority is online stores, brochure sites, then NGO/church sites.

Every business feature needs functional verification beyond its appearance. See [domain registration findings](DOMAIN-REGISTRATION-VERIFICATION.md) for the first concrete example, including separate customer/supplier payments, possible purchase side effects during polling and unresolved live billing/renewal behaviour.

## Proposed system

```mermaid
flowchart TD
  A[Customer brief and agreed business rules] --> B[Coordinator and durable job state]
  B --> C[Development and design workers]
  B --> D[Customer communications workers]
  C --> E[Independent verification and visual checks]
  E --> F[Private preview and delivery evidence]
  F --> G[Release under agreed authority]
  G --> H[Monitoring and ongoing support]
  D --> B
  H --> B
  E --> I[Exceptions needing clarification]
  I --> B
```

One durable project record should contain the approved scope, brand/design decisions, customer instructions, decisions, changed files, tests, previews, costs, messages and job state. Do not make independent chat histories the source of truth.

Proposed responsibilities:

- Coordinator: scope, dependencies, dispatch, retries, budgets, progress and exception routing.
- Development/design: specification, implementation, original brand-grounded compositions, builds and fixes. Separate customer workspaces and branches.
- Verification: functional tests, visual checks, responsiveness, accessibility, broken links and comparison with agreed acceptance criteria. Successful tests cannot prove subjective design preference; use approved examples and record human feedback.
- Customer communications: WhatsApp/email intake, context, truthful progress and support. Future calls require separate research. Sending and commitments must follow owner-defined authority, identity, consent/window requirements and customer context.
- Operations: deployments, rollback, monitoring, database/file backups, restoration checks and support records.

Teach the owner’s preferences initially through versioned runbooks, approved/rejected examples, structured project briefs, explicit business rules and retrieval of relevant decisions. Fine-tuning is not a substitute for access, tools, tests or current project state and is not a prerequisite for the first pilot. It can be evaluated later using appropriate, consented data and measurable benefit.

## Cloud roles and verified limits

These are official published limits checked on 1 December 2026, not confirmed allocations for the owner's accounts. Plan details can change. Provider terms and actual account limits must be verified before use.

| Component | Candidate and role | Verified constraints |
| --- | --- | --- |
| Coordinator/API | Existing Cloudflare account, Workers | Free Workers: 100,000 requests/day and 10 ms CPU per invocation. This is not a general-purpose Linux build server. |
| Durable workflow | Cloudflare Workflows | Available on Free; published allowances include 3,000 steps/day, 1 GB-month state storage, and request allowance shared with Workers. CPU restrictions still apply. |
| AI inference | Groq API | Free limits are model- and organization-specific across requests and tokens. 429 responses require appropriate backoff. No unlimited continuous generation is established. |
| Additional AI option | Cloudflare Workers AI | 10,000 neurons/day free; some models require paid billing. Units are not equivalent to a guaranteed number of coding jobs. |
| Shell/build runner | Oracle Always Free VM, if obtainable and appropriate | Always Free CPU instances exist; regional capacity can be unavailable and idle instances may be reclaimed. Actual account/provisioning availability is unknown. Not a guaranteed free GPU or permanent server. |
| Repository verification | GitHub Actions | Suitable for supported bounded builds/tests with account-specific usage/storage limits. GitHub-hosted jobs have a six-hour maximum. Do not use as an unrestricted always-on hosting substitute. |
| Browser checks | Cloudflare Browser Run, or a separately available runner | Cloudflare free browser time: ten minutes/day. This is too small to assume extensive continuous browser review. A VM/CI runner must be separately evaluated for additional supported testing. |
| Email | Existing provider integration, with Resend as a candidate | Resend publishes a Free daily sending cap of 100. Receiving, inbox features, domains, quotas and current account support require separate checks. This does not connect the owner’s Zoho mailbox automatically. |

Sources:

- https://developers.cloudflare.com/workers/platform/limits/
- https://developers.cloudflare.com/workflows/reference/pricing/
- https://developers.cloudflare.com/workers-ai/platform/pricing/
- https://console.groq.com/docs/rate-limits
- https://docs.oracle.com/en-us/iaas/Content/FreeTier/freetier_topic-Always_Free_Resources.htm
- https://docs.github.com/en/actions/reference/limits
- https://developers.cloudflare.com/browser-rendering/platform/pricing/
- https://resend.com/pricing

Existing ChatGPT/Claude subscriptions must not be budgeted as unlimited API capacity. API billing and consumer/coding subscription capabilities differ; verify the actual product's supported automation, authentication and limits. No subscription was purchased or connected.

## Feasibility boundary

A low-volume free prototype is plausible using existing eligible free allowances, a durable coordinator and available execution resources. There is no verified zero-cost combination that guarantees unrestricted premium-model reasoning, unlimited browser work, all services, production availability and exact preferred results with no exceptions. Additional providers require explicit routing, compatibility, state and error handling; adding accounts does not by itself create a coherent system.

When a budget or quota is reached, the proposed zero-cost mode should retain job state and pause/reschedule rather than silently incur fees. The owner still needs to choose the actual spending ceiling. Tasks requiring clarification should preserve context and identify the smallest concrete decision needed.

Before expanding, measure the pilot: personal review minutes, completed scope, revisions, pass/fail checks, defects, rework, elapsed time, provider consumption and actual cost. Preparing the initial brand/process library and building the automation platform itself are distinct from the later steady-state per-project target.

## Next decisions

1. Is an eligible existing always-on cloud server/Oracle account available, or are we starting from new accounts?
2. Should the initial prototype have a strict $0 spending ceiling and pause at exhausted allowances?
3. Which website type should be the first complete pilot: business brochure site, NGO/church announcement site, or online store?

No source-model choice, cloud topology, account entitlement, paid budget, autonomous sending/release policy, completion date guarantee or exact five-hour service promise has been approved by this proposal.

## Subsequent decisions: WhatsApp and retention

The owner approved internal flyer-source deletion seven days after final approval, with outstanding agreed revisions holding deletion and explicit written closure allowing earlier cleanup. Final PDF/social exports remain re-downloadable, mainly through WhatsApp; their storage/access/retention rules are still to be designed. No cleanup job is implemented.

WhatsApp is the primary channel. Evaluate supported cloud-client and Business Platform routes against the same measurable intake, voice/image handling, response and delivery checks. The owner requests a ten-minute response window and self-correction/cross-checking. Define the timing boundary before calling that target tested. Multi-provider AI inference is one candidate for resilience, not a substitute for durable message capture, sessions, network connectivity, task state and provider delivery confirmation.

The latest conversation remains architectural discussion, not authority to connect an account, install applications, send messages, purchase subscriptions or begin implementation. Required next decisions: first useful response versus completed work; permitted automated quotes/commitments under future approved pricing; communication languages and voice-note scope. Two AI opinions agreeing do not replace actual business evidence or passing acceptance checks.

## Clarification: response time, recovery and delegated quotations

The normal response target is approximately **ten seconds**. The previous ten-minute description referred to resilient recovery after failures. Persistent recovery must preserve task state, diagnose faults, apply appropriate backoff and reconcile uncertain sends before retrying; it must not become a duplicate-message loop or an attempt to bypass provider limits. Natural typing does not guarantee account safety.

The owner approved automatic quotations and acceptance of work **within future approved pricing/service rules**. Prices, discount/margin floors, commitment limits and exception permissions are not yet set. English and voice-note transcription are initial requirements. Politely encourage text/clear audio while accommodating intelligible voice notes and asking about uncertain critical details.

The desired learning system should improve from approved work, feedback and test evidence, with rare owner escalation. Independent reviewers should check evidence and business rules. Company-rule change permissions, actual phone-call versus alert escalation, and what happens while the owner is unavailable remain open. No such functionality has been installed or implemented.

## Subsequent commercial and conversation decisions

Approved negotiation levers: instalments, adjusted delivery dates and discounts within a yet-to-be-agreed minimum. Small companies should not pay deposits; bigger companies should. Classification, percentages and payment due dates remain unresolved. The assistant's earlier universal-deposit proposal is not approved. WhatsApp text may carry quotation and explicit acceptance when a PDF quotation is not wanted; retain the agreed scope, price, dates and payment terms.

The owner approved execution/style learning within rules, with company-wide financial-rule changes needing owner approval. Use natural professional representative language for genuine supervisor escalation without inventing a person, approval or identity. Urgent WhatsApp alerts followed by appropriate future calls are approved in principle, not provisioned.

Automatic follow-ups and native message replies/references are desired. Cadence, purpose, quiet hours, stopping rules and service-window/template handling need agreement. Do not treat a delayed send as proof of non-delivery or send duplicate follow-ups after customer activity. No WhatsApp sending or live commercial changes were performed.

## Subsequent decisions: deposit percentage and one-time preview intent

Larger-company deposits are 50%; small-company jobs should be paid before final handover without a deposit. Typical low-value websites/one-off flyer requests inform classification, but exact eligibility and third-party-cost exclusions remain open. Final links are the default delivery, with files on request after payment; clarify whether editable source is included.

The owner wants a pre-payment preview with one-time access by the intended customer. Do not equate this with deleting the underlying artwork or consuming a token on the first HTTP request. Design identity/session checks and exclude WhatsApp preview/scanner activity; screenshot prevention cannot be guaranteed. Preview expiry and seven-day source cleanup are separate policies.

The accepted quotation follow-up cadence is next business day, then three business days after the first follow-up, then stop without a response. Quiet hours, service-window/template handling and actual account readiness remain unresolved. Customer tone may inform a clarifying question about trust/budget, not an invented wealth classification. Nothing was implemented or sent.

## Latest clarification and consolidated baseline

Read [OPUS-OPERATING-BLUEPRINT.md](OPUS-OPERATING-BLUEPRINT.md) before implementing earlier preview suggestions. Website previews are initially time-based without identity/OTP checks; viewer-specific access is future work. Images/videos should use native WhatsApp View Once previews where supported. Final paid exports and internal editable sources are distinct. Third-party purchases require full prepayment. The owner asked to stop broad discovery questions now and consolidate the plan; no implementation or spending has begun.
