# AI handoff — Opus Zimbabwe

## Current direction and Workspace connection — 2 December 2026 (Africa/Harare)

The owner changed direction: refine the CURRENT website rather than rebuild it. Main issues are navigation, purpose/customer communication and imagery. Generated concepts are discussion only, not instructions to replace the active site. The spacious rounded concept was a useful direction; the owner liked its corners and service icons, requested a background-removed animated hero subject and fuller navigation, then chose current-site refinement. No implementation or publishing is authorized by those mockups alone.

The owner supplied https://opus-workspace-cloud.opuszimbabwe.workers.dev for environment connection. Read-only checks: root redirects to /login; login offers a passkey; /mcp returns 401 without authentication; OAuth discovery advertises authorization-code/refresh-token, PKCE S256 and workspace read/write/admin scopes. Registered `opus-workspace` in the cloud computer's Codex CLI MCP configuration with that HTTPS /mcp endpoint. OAuth login was initiated but is awaiting owner authorization. Registration is CLI configuration, not proof the current chat has dynamically acquired Workspace tools or authenticated access. Never commit OAuth tokens, callback codes or passkeys. The CLI callback uses cloud-local loopback; an owner's local browser cannot directly reach that callback without a supported forwarding flow. No production changes or credentials used/exported.


## Current design steering — 2 December 2026 (Africa/Harare)

The owner rejected both the review-desk visual direction and the subsequent generated homepage concept, rating the latter zero and saying the current site is substantially better. Neither is an approved design. The generated concept relied on oversized black headlines, grey project placeholders and a plain service directory; do not implement or lightly restyle it. The assistant acknowledged that it had not inspected the live references before generating that concept.

Read-only reference inspection has now opened https://www.10clouds.design/, its /visual-design page, https://www.coca-cola.com/xe/en, https://www.netflix.com/zw/ and https://opuszim.co.zw/ in Chromium. Screenshots were captured at the top and two scroll positions. The 10Clouds homepage initially showed a loader; a longer wait was necessary before observing its actual composition. Observations: 10Clouds combines expressive oversized typography, sculptural imagery and purple accents; Visual Design contrasts a near-black hero with lighter sections and distinctive icon shapes; Coca-Cola uses large rounded photographic campaign panels and pill calls to action; Netflix uses its actual entertainment artwork as an immersive backdrop and browsing content. These observations are visual evidence, not completed interaction/motion validation or an instruction to copy their assets.

Confirmed direction remains spacious, visually rich, real-work-led, bright with deliberately contrasting dark sections, authentic logos and purposeful motion. No grey-placeholder concept should be presented as finished art direction. No new UI, font, composition or motion implementation has been approved. Reference screenshots remain local research, not repository assets or Opus portfolio material. Current work is design correction/discussion; do not resume unrelated automation or treat the earlier admin review as the public website direction. No production website, admin, checkout, domain or deployment changes were made.

## Current assignment — latest owner steering, 1 December 2026

The owner redirected work away from the flyer/cloud-agent automation, saying it is already around 50% complete elsewhere. **Do not rebuild, overwrite or install anything in that existing automation effort without a new request.** Treat its completion figure as owner-reported, not independently audited.

Current work completed here: a read-only admin reconstruction review desk, a source-based inventory/cleanup proposal, independently reproduced mocked domain failure scenarios and a separately tested maintenance-stage exception-isolation patch. Read [ADMIN-RECONSTRUCTION-AUDIT.md](docs/ADMIN-RECONSTRUCTION-AUDIT.md) and [the review desk README](experiments/rebuild-audit/README.md).

- Inventory: 15 source-defined admin sections, 64 conditional hero-control definitions, eight findings. No authenticated live-admin usage/dormancy claim.
- Domain audit: existing mock suite passed; seven focused scenarios, including two reproduced gaps. No provider/card/live registration proof is implied.
- Proposed fix: stage-isolation regression 3 pass/8 fail before, 11/11 after; typecheck and reconstructed/workerd checks passed in a separate worktree. Runtime change exists only as a review patch artifact, not as applied main code or a deployment.
- Review desk: static, no production connection or customer data. Search, current/proposed navigation, evidence, local notes and export work on desktop/mobile. User asked to be told what was happening; commentary clarified the task and no-live-change boundary.
- No site/admin controls removed, no backend/checkout code applied, no migration, hosting/account change, purchase, message send or source deletion. No public preview was deployed or shared desktop opened. Offer the preview/file without automatically opening it.

Earlier reconstruction and commercial requirements below remain reference material, with the latest service-specific preview clarifications taking precedence over older mixed proposals. Record subsequent decisions and work here without secrets or customer records.

## Read first: full reconstruction discussion — 1 December 2026 (Africa/Harare)

**Status: requirements discussion.** These are confirmed user requirements, not an implemented redesign or an instruction to publish. Discuss and agree each page and section individually before implementation. The user considers the current site about 15% of the desired result; an earlier separate redesign was rejected as generic. Do not repeat that design or reinstate previously rejected changes.

### Continuity and working method

- Read this handoff and `AGENTS.md` before work. Update this document after meaningful decisions and actions: what the user agreed, what actually changed, checks performed, relevant commits/deployments, limitations and outstanding work. Distinguish proposals, approvals and completed work.
- Keep credentials, access tokens, customer data and private conversation contents out of Git. Record secret names or configuration status rather than values.
- This reconstruction discussion does not override the production recovery and checkout safeguards in `AGENTS.md`. No website/admin changes, removals, migrations, archival relocation or deployment have been carried out as part of this discussion.

### Business and customer experience

- Reconstruct Opus Zimbabwe comprehensively: public website, customer journeys and admin. The customer should immediately perceive a professional, established company with advanced design and creative ability, suitable for Zimbabwean and international clients, including US clients.
- Communicate recognisable customer problems and relevant solutions through copy, real work, composition, interaction and purposeful animation. Establish credibility with verified work and facts. Do not invent clients, results, credentials, statistics or market-leading claims. Being considered the best web designers in Zimbabwe is an ambition, not an established factual claim.
- Benchmark the quality of Orizon, Apple, Google and Microsoft. Earlier references also include 10Clouds, PayPal, Netflix and Coca-Cola. Study specific techniques; do not copy another brand or assemble an unrelated collection of effects.
- Opus Zimbabwe remains the subject of this reconstruction. The user subsequently confirmed **deollen.com** as the international domain choice (exact spelling). This supersedes earlier Deolume/Deolume.com discussion. Domain ownership/availability has not been verified and registration is not complete. The presentation of the international brand and its relationship to Opus Zimbabwe still needs agreement; do not silently rename the existing company.

### International structure, payments and market discussion — 1 December 2026

Confirmed by the user:

- The international domain choice is **deollen.com**. Registration must wait until another customer pays a yearly or monthly subscription. Do not register, purchase or redirect domains during discussion.
- The local and international experiences should share the same design. Regional information, prices and payment options should be discoverable through search and understandable to visitors without unnecessarily dividing the customer experience. The final URL structure and a redirect of opuszim.co.zw are not approved.
- The user reports that Pesepay international payments and Visa/Mastercard are already enabled and ready. Treat this as owner-reported status, not a newly verified settlement or a reason to rebuild payment processing. Stripe and PayPal remain unresolved hopes, not active payment options to advertise.
- International phone numbers and related communications expansion are a later phase. Do not purchase virtual numbers or set up SMS/CNAM services based on the proposed checklist.
- Choosing target markets and a sustainable customer/pricing model is a leading business priority. The user clarified that the earlier amounts and customer counts were illustrative only: they are not proposed or approved tiers, commitments, forecasts or evidence of guaranteed demand. Build the actual pricing framework through detailed questioning and evidence.

Recommendations under discussion, **not implementation approval**:

- Once a global domain is acquired and launch is approved, a single .com with stable crawlable regional URLs could share a design while presenting genuinely different regional terms/options. Correct hreflang, appropriate self-canonicals, discoverable links and a visible manual region switcher should be planned together. A .com is not an automatic ranking advantage or the only valid architecture.
- Search engines choose results using multiple signals; do not promise a particular regional result to every searcher. Avoid forced IP-based redirects or hiding regional content behind cookies/JavaScript. Geographic detection may offer a dismissible suggestion, with every version directly accessible.
- No domain migration or 301 has been performed. Preserve the current public site while domain funding, brand presentation, regional content and a migration plan are discussed. Keep any new preview/legacy archive appropriately private.
- The assistant's recommended market model (still to be discussed) is to choose a defined primary customer segment and evaluate both scoped recurring services and larger custom projects using acquisition cost, delivery capacity, support load, churn and margins. Remittance percentages or a large target count do not establish paying demand.

### Pricing and integrated service proposition — clarification, 1 December 2026

- The user is establishing a company brand and rejects improvised freelancer-style prices, unplanned discounts and silently extending scope to avoid losing a customer. Do not invent prices or convert examples into a rate card.
- Core positioning: one accountable company handling a customer's digital needs across design, development, domains, hosting, business email/email hosting, payments/integrations, automation, media and marketing, with ongoing support. Every advertised service needs its own clear scope and detail; a broad capability claim is not an unlimited service promise.
- The intended commercial direction includes accessibility for the local market and higher-value international work. Exact packages and prices remain unapproved. International payment capability is owner-reported as Pesepay Visa/Mastercard; confirm actual supported local methods rather than advertising every conceivable method.
- Support is part of the service relationship, with some support included and some chargeable. Define the boundaries explicitly; do not promise unlimited free work or silently add new obligations to existing accounts.
- The user reports one consistently paying existing account, while other accounts are on hold. Existing negotiated rates are evidence to audit, not a validated public pricing framework. Customer-specific commercial records should remain outside this public Git repository. Do not retroactively alter any existing agreement.
- Required pricing work: question and document service scope, actual provider and labour costs, capacity, revision limits, support inclusion, third-party charges, billing intervals, discounts and approval floors, change requests, rush work, late payment, pausing/cancellation, renewal, refunds, ownership/handover and relevant tax/contract terms. Define a process for genuinely new or unlisted requests rather than improvising commitments.
- Validate proposed pricing through realistic scenarios and customer evidence; mark unknowns. Published fixed prices, starting prices and custom quotes must match the defined offer. Legal/compliance wording must match applicable obligations and actual operations; do not claim universal legal certification.
- Next discussion starts with the existing account's actual care/hosting scope, direct costs and delivery/support time, held privately. Later rounds should cover capacity, segments, positioning, willingness to pay, exceptions, terms and scenario testing. No final figures, package limits or discount rules have been approved.

### Operational discovery before pricing — 1 December 2026

- The user explicitly asked the assistant to investigate the existing service rather than ask them to define technical details they do not know. Current care entitlements are not well documented. The user recalls a UI-change allowance, publishing supplied flyers/announcements, basic checks and fixes, with some announcement text assisted by AI. These are recollections, not verified contractual inclusions or approved future limits.
- Limited read-only inspection of the relevant client repository at `9ad7ec4` confirms Supabase-backed dynamic data and file access. The public homepage responded HTTP 200 and exposed Vercel delivery headers. This does not establish the actual account plan, billing, quotas, complete production parity or correctness of other flows. Client-specific financial details remain outside public Git.
- The owner subsequently identified the flyer-to-announcement AI as a Groq API integration in the client site admin, entered through the footer. The public footer links to `/admin`. The checked public scripts did not identify Groq; server configuration and the actual extraction workflow remain unverified. Do not claim the integration is absent or ask the owner to identify the application again.
- GitHub code history must not be described as a complete backup of live database records, uploaded files, configuration and credentials. No complete restoration test or documented backup procedure was verified during this inspection.
- Free-tier infrastructure can legitimately support a paid service, but cash cost alone does not define price or delivery obligations. Establish actual ownership/access, provider eligibility/limits, monitoring, data backup, restoration and support responsibilities before offering managed-service guarantees. Do not promise perpetual availability from the fact that a site works today.
- No change to client scope, fees, accounts, hosting, backups or live workflows has been made. Initial workflow and capacity questions were answered subsequently; follow the clarification below rather than repeating them. Do not repeat questions asking the user to supply technical facts the assistant can inspect.

### Care boundaries and automation clarification — 1 December 2026

- The earlier recollection of a single UI-change allowance must not be treated as a standardized contractual policy. The user clarified that it was introduced after substantial internally driven iterations. Do not derive future pricing or retroactively describe customer entitlements from that recollection. Customer-specific commercial history is deliberately omitted from this public handoff.
- **Approved in principle by the user:** distinguish (1) corrections of agreed deliverables under a defined correction/warranty obligation, (2) Opus-initiated refinements or changes of preference as internal work unless separately agreed, (3) publishing customer-supplied content as a defined update service, and (4) customer-requested redesigns/new functionality as scope assessed and approved before work. Internal changes of preference should not silently consume customer allowances. Exact inclusions, warranty durations, quotas, prices and limits remain unapproved.
- A recurring retainer can cover defined maintenance and reserved service availability when the customer understands those terms; it does not justify inventing tasks, reports or promises. Establish evidence of what is monitored, performed and available. Review prior commitments privately before proposing changes or remedies; do not make unilateral billing or contract changes.
- The owner reports AI-assisted delivery and a goal of extensive future automation. AI tools should be accounted for as production resources with human review/accountability requirements, rather than represented as staffed human coverage. Actual available review/support time, ownership, costs and measurable service processes still need to be established. Do not promise autonomous reliability, specific response-time guarantees or around-the-clock staffing without an implemented capability and explicit agreement.
- No Groq request, customer login, live publication, infrastructure change or billing action was performed during this clarification. Next questions concern the wording of existing commitments (shared privately), the proposed separation of change categories, and the owner's actual weekly capacity for delivery/review/support.

### Service clarification and delivery-efficiency target — 1 December 2026

- The owner clarified that the existing care arrangement was discussed on WhatsApp and currently centres on publishing supplied flyers/announcements and documenting completed work in reports, including hosting logs. Treat this as the owner's description of the current service; the assistant has not independently verified private correspondence, reports or contractual completeness. Do not continue questioning its fairness or propose billing remedies unless requested. Customer-specific fees and correspondence remain outside public Git.
- The four work categories above are now approved in principle. This is not approval of particular prices, time allowances, warranty periods or retroactive contract changes.
- The owner clarified the approximately **five-hour target as personal attention/review per project or task**, not total elapsed machine time. The system should continue in the cloud with the owner asleep and laptop off. This is an ambitious operating target, not a universal performance guarantee already demonstrated. Initial platform creation and preference discovery should not be confused with steady-state delivery.
- Recommendation still to discuss: standardise intake, specification, reusable engineering, deployment and verification; agree a visual direction and acceptance criteria early; measure time and exceptions; retain original service-specific design work. Complex scope, external dependencies and required testing may need distinct estimates or phases. No universal delivery guarantee or new automation has been implemented.

### Autonomous operations vision — 1 December 2026

- The owner wants a J.A.R.V.I.S-inspired cloud system for Opus Zimbabwe and eventually deollen.com, with coordinated development, communications and operational capabilities, and later calls. Broad automation is a confirmed goal; no particular architecture or autonomous release/sending authority has yet been agreed.
- The owner requested automation of every project/task before year end, meaning **31 December 2026** in this discussion. Record this as the requested target, not an achievable date guarantee. Website builds are now approved as the first production/pricing framework to develop.
- Prefer free operation with the laptop off; multiple legitimate providers are acceptable. Small one-time/annual costs were examples for research, not authorization to spend. Actual account availability, compute/model quotas and the hard budget remain to be established.
- See [OPUS-AUTONOMY-PROPOSAL.md](docs/OPUS-AUTONOMY-PROPOSAL.md) for the proposed roles, initial official-provider research, verified published free limits, feasibility boundaries and next questions. Existing subscriptions are not evidence of unlimited API access.
- Confirmed activities in this turn: read official public documentation and update GitHub documentation. No cloud resources/accounts were provisioned, providers connected, paid services enabled, client messages sent or application automation deployed.

### Installed agents, daily media work and functional verification — 1 December 2026

- The user explicitly wants installed agentic software on a cloud OS, treating it as a remotely available work computer. Do not assume a separately billed model API is the only approach. Official Codex documentation supports ChatGPT sign-in and remote/headless authentication; Claude Code documents supported subscription sign-in. Actual subscription eligibility, quotas, credentials and unattended operation still require verification. An installed agent needs a supported hosted model connection or local inference; it does not itself provide unlimited intelligence. No agent/account has been installed or connected during this discussion.
- Main daily automation priorities are **real flyer design** and **video production using real materials and editing software**. Preserve editable design deliverables and genuine source assets. Do not assume generative photo/video APIs are the required route. Suitable open-source editing/rendering tools may be evaluated; no particular toolchain or new imagery has been approved.
- Website customer priority stated by owner: online stores, then brochure sites, then NGO/church sites. Treat highest-paying-potential assessments as hypotheses to validate, not verified demand. Website pricing/process work remains agreed; clarify which complete autonomous daily workflow to implement first rather than silently choosing it.
- The user expects initiative beyond the literal prompt: audit every section/functionality and surface unasked operational questions. A named feature or displayed logo is not proof that its end-to-end operation is reliable.
- Domain registration was specifically raised: the owner describes customer collection through Pesepay and supplier funding through an Omari Visa card on Cloudflare. See [DOMAIN-REGISTRATION-VERIFICATION.md](docs/DOMAIN-REGISTRATION-VERIFICATION.md) for the read-only trace and proposed test plan. The domain-order records inspected provided no completed registration evidence; real card charging and unattended fulfilment remain unverified. Status polling can trigger fulfilment, so it must not be used as a harmless live diagnostic. Source currently disables automatic renewal. No payments, purchases, refunds, top-ups or registration requests were initiated.
- Proposed next step is an evidence-based feature register and a controlled test plan, not immediate production changes. Domain tests involving charges need a concrete reviewed plan and explicit authorization; no new expenditure was approved by the conceptual discussion.

### Production priorities, flyer deliverables and retention — 1 December 2026

- The owner confirmed **no completed real end-to-end automatic domain registration**. Treat the payment-to-Cloudflare purchase path as not live-validated. Do not describe the registration capability as proven unattended merely because source, credentials or checkout exist. No test purchase is authorized by this answer.
- Daily production should cover flyers and videos, with **flyers the main priority**. Video specifications and first complete pilot brief remain unresolved.
- Confirmed flyer customer deliverables: **print-ready PDF and social-media image**. Editable source is an internal system working file, not a default customer deliverable. Source ownership/exception terms are still to be defined, not inferred from its default delivery status.
- The owner wants editable source deleted after a week or after strong confirmation that no further edits are needed. This establishes a short-retention intent, NOT a fully specified deletion rule. Clarify the start of the clock, earlier/later trigger, acceptable explicit confirmation, active-revision holds and recovery implications before implementing destructive cleanup. No source file has been deleted or deletion job created.
- Retention of delivered exports, original customer uploads, reusable brand assets and backups is a separate unresolved policy. Do not promise seven-day source deletion while silently preserving indefinite source copies in Git or backups. Avoid deleting shared brand assets or final deliverables by treating them as temporary working files.
- Proposed flyer workflow for discussion: structured brief, genuine customer assets, missing-information questions, internal editable design, visual/technical checks, PDF/social exports, customer review and bounded revisions, recorded approval and eventual cleanup under the agreed policy. Printer-specific size, bleed, colour profile/PDF standard and font/image requirements must be established before claiming a particular export is print-ready. No particular universal print preset is approved.

### Approved retention and WhatsApp-centred autonomy discussion — 1 December 2026

- The user approved seven-day editable flyer-source retention **from final approval**, with deletion paused while an agreed revision remains outstanding. Explicit written confirmation such as “approved, no further edits needed” may trigger earlier cleanup; silence or inferred satisfaction is not confirmation. No cleanup has been implemented or performed.
- Final PDF/social-image exports should remain available for re-download, principally through WhatsApp, the primary customer communication channel. Their exact retention period, storage location, access expiry and delivery mechanism remain undecided. WhatsApp delivery must not silently be treated as a permanent recoverable archive. Original customer uploads/reusable brand assets and backup retention still need their own rules.
- The user wants an autonomous WhatsApp system operating in a cloud environment, considering an installed client/browser route and/or multiple AI providers. The stated response target is a ten-minute window, including failure recovery. Clarify whether this measures first useful reply, acknowledgement, reading or complete fulfilment, and test the appropriate boundary. No unconditional availability guarantee has been demonstrated.
- The desired system must detect and counter its own errors, use independent AI review when helpful, maintain context and recover rather than silently fail. Multiple AI providers are a possible design, not yet a selected provider count or implementation. They can support inference failover but do not alone ensure message ingestion, valid sessions, network availability or actual delivery.
- Proposed architecture discussion: durable intake/queue, a shared customer/project state, responder and media-processing capabilities, independent review for material commitments, policy/evidence checks, idempotent outbound delivery, receipt tracking, watchdogs and resumable retries. Verify business facts through authoritative records; agreement between models is not proof of payment, domain purchase or customer approval.
- The user explicitly described these as thoughts and asked for the best future system to be laid out. Strong language about achieving the goal “no matter the cost” is **not** an instruction to buy services, install software, log into WhatsApp, change live messaging or remove previously discussed budget constraints now. Actual spending/implementation authority and provider/number readiness are still unresolved.
- No WhatsApp application was installed, account connected, AI provider added, customer message sent, source deleted or paid service enabled in this turn. Next questions should settle the response-time definition, automated quotation/commitment authority and required communication languages/modalities.

### Response timing, delegated authority and learning — 1 December 2026

- The user clarified that the earlier ten-minute statement was about persistent error recovery, NOT normal response latency. The normal target is approximately **ten seconds**. Distinguish ordinary replies from media processing/production and define measurable boundaries later; no universal delivery-time guarantee has been demonstrated.
- On bugs or failed responses, persist the task, involve an independent reviewer/diagnostic capability, correct the problem and retry towards completion. A sound implementation should back off appropriately, check ambiguous provider acceptance/delivery and avoid duplicate outbound messages; continuous tight retries or evading provider limits are not an approved solution. No recovery code has been deployed.
- The user wants fast, natural conversational pacing and believes human-like typing helps avoid spam bans. Do not promise account protection from simulated typing. Evaluate supported WhatsApp operation, consent/service-window rules, pacing, provider limits and duplicate suppression. Do not impersonate a specific human or fabricate activity.
- **Approved in principle:** once the actual pricing/service rules exist and are approved, the AI may issue quotations and accept in-scope work automatically. Do not seek owner involvement for every new question. Exact negotiation limits, discount/margin floors, payment schedules, capacity commitments, refund authority and out-of-scope handling still require decisions.
- The system should learn and improve, resolve unfamiliar but tractable situations, and escalate only when genuine human judgment/authority is needed. The user mentioned calling the owner for negotiations beyond the system's comprehension. Actual call versus alert routing, unavailability handling and paid telephony remain undecided. This does not undo the prior deferral of telecom provisioning.
- Required initial communication language: **English**. Voice-note transcription is wanted; politely encourage text or clear audible English audio when useful, without refusing understandable voice messages or demanding a particular accent. Clarify uncertain amounts, dates, names or instructions instead of guessing. Gemini and ChatGPT were mentioned as transcription examples, not selected/connected providers.
- Learning mechanisms and authority boundaries remain proposed: approved-work memory and measured feedback can improve routine execution; customer messages must not silently rewrite company prices, refund terms, privileges or records. Distinguish useful process/style learning from granting new commercial permissions. No fine-tuning, provider connection, new messaging, installation or rule changes have been implemented.
- Next pressing questions should concern negotiation levers and limits, accepting money versus verified scope/capacity, who can change commercial policy, and actual escalation behaviour when the owner is unavailable. Avoid repeating already approved in-scope quotation authority or settled retention questions.

### Negotiation, payments, representative voice and follow-ups — 1 December 2026

Confirmed by the owner in this discussion:

- Allowed negotiation levers are **instalments, adjusted delivery dates and discounts within an agreed minimum**. Reducing scope/splitting into phases was not selected; do not automatically treat every earlier suggested lever as approved. Actual minimums, instalment rules and permissible date changes remain to be defined.
- **No deposits for small companies; deposits for bigger companies.** Small/big classification, deposit percentage, small-client payment due point, credit exposure and default handling are not yet specified. This supersedes the assistant's proposed universal-deposit gate. Do not silently impose a deposit on small companies or assume all clients receive unlimited post-delivery credit.
- An approved quotation can be accepted through **WhatsApp text** when the customer does not need a quotation document. Preserve the agreed scope, price, dates, payment schedule and explicit acceptance in the job record; do not require a PDF merely for system convenience. Exact contractual terms still need to be established; no universal legal-enforceability claim is implied.
- The owner approved automatic improvement of execution/communication within policy, while changes to company-wide pricing rules, refund terms and financial permissions require owner approval. Approved bounded discounts remain distinct from changing the company-wide price floor.
- Escalation should use professional representative language, such as checking an exception with a real supervisor/owner, rather than telling the customer “human approval required.” Avoid fabricated identities, supervisory decisions or approval. The owner approved urgent WhatsApp alert followed by a call for genuinely urgent unresolved matters in principle; paid call infrastructure, contact routing and concrete urgency rules remain unconfigured. Preserve the blocked decision and continue unrelated work while the owner is unavailable.
- The user wants automatic **follow-ups and native reply-to-message behaviour**, including referencing earlier conversation details naturally. A paraphrase is not a substitute for the messaging app's actual reply context when a direct reply is appropriate. Resolve which prior message is relevant and retain corrections, quotation versions and customer context.

Open follow-up policy: purposes, timing, quiet hours, maximum unanswered attempts, stop conditions and owner-approved message content. Avoid duplicate or contradictory follow-ups after a customer response, payment, decline or opt-out. Business Platform service-window/template requirements and supported messaging access must be established for the selected route; simulated human typing is not a substitute. No follow-up messages have been sent.

Next financial questions: objective small/big criteria, larger-client deposit percentage, small-client final-payment timing and then bounded follow-up cadence. These are requirements records, not an instruction to change current customer agreements, collect money, publish a rate card or implement messaging now.

### Deposit amount, preview access and follow-ups — 1 December 2026

- The owner confirmed **50% deposits for bigger companies**. Small-company work remains no-deposit, with payment before final handover. Do not apply the assistant's earlier universal-deposit suggestion. Which services and third-party charges these rules cover still needs clarification; current domain code requires successful customer payment before registration submission.
- Small/big assessment should consider establishment and project value. The owner gave websites at 150 or less and one-off/non-continuous flyer jobs as typical small-client examples, not a newly approved website price or an unequivocal universal threshold. Confirm currency and whether the figure is a guide or firm classification rule before encoding it. The owner wants attention to customer mindset/trust; conversational hesitation and explicitly stated budget can guide questions and approved payment options, but do not infer wealth/poverty from accent, grammar, tone or perceived stinginess.
- Final delivery should normally be by link after payment; files may be supplied on request after payment. Clarify whether this means finished PDF/social exports only or also editable source, since editable source was previously internal-only by default. Do not silently change source ownership or release policy.
- A preview may be offered before payment, including to a prospect who has not yet committed. The owner wants one-time access for the intended customer. Identity proof, viewing duration, retries, number of free previews and reissue rules remain undefined. Do not implement irreversible work-file deletion when the preview opens.
- Proposed access design to discuss: a verified customer's single viewing session, rather than a raw first-GET deletion. WhatsApp link previews, scanners and prefetch must not consume access. Forwarding a bearer link does not prove the intended customer's identity. Protected previews can still be photographed or captured; do not promise screenshot prevention. Export/source retention remains separate from preview-token expiry.
- The owner accepted the recommended unanswered-quotation follow-up sequence: first on the next business day, second three business days after the first, then stop if still unanswered. Selected route's permissions/template/service-window requirements, quiet hours and exact calendar/time-zone rules remain to be established. Stop or update follow-ups after a response, payment, decline or opt-out. No messages have been scheduled or sent.
- Next questions concern preview identity verification, finished versus editable file requests and full prepayment of third-party costs. No new price classification, preview system, payment policy deployment, source deletion or spending has been implemented.

### Latest preview clarification and discovery pause — 1 December 2026

- **The owner said the questions are sufficient for now. Stop broad/repeated discovery questions and consolidate the agreed plan.** Continue to respect the prior page-by-page design process; ask later only where a material choice actually blocks the relevant authorised work. Do not interpret this as permission to choose financial/irreversible actions silently.
- Website previews should initially use **time-limited links**, without OTP/viewer checks. Identity/“who opened” access is a future enhancement. This supersedes earlier discussion of one-time website access and OTP. No expiry duration has been selected.
- The earlier file/link discussion mixed services: websites normally receive preview links and no default source-file handover; **image/video previews should use native WhatsApp View Once**, where the chosen supported route offers it. Verify actual support; do not claim it is implemented or silently substitute an ordinary downloadable unpaid file. Flyer customer exports remain print-ready PDF and social image after payment; the PDF itself is not View Once media. Editable working files remain internal by default.
- The owner confirmed full advance payment for domain registrations and other third-party purchases, regardless of customer size. No live purchase is authorised by that policy discussion.
- See [OPUS-OPERATING-BLUEPRINT.md](docs/OPUS-OPERATING-BLUEPRINT.md) for the consolidated baseline, approved versus open rules, latest preview distinctions and proposed work sequence. Read this latest clarification before treating older preview questions as current requirements.
- Documentation only: no software installed, resources provisioned, client messages sent, sources deleted, payments taken or production changes deployed.

### Visual requirements confirmed by the user

- **Spaciousness is the leading visual concept**, reinforced explicitly by the user on 1 December. Give it priority when comparing design options rather than treating whitespace as incidental styling.
- Use authentic official logos in the appropriate context. Preserve their intended colours, proportions and clear space. Do not substitute generic icons, redraw brand marks, force greyscale or recolour logos without agreement. Placement should accurately identify a provider, integration, client or partner; displaying a logo must not imply an unverified endorsement or relationship.
- **Question-led collaboration is an explicit user preference:** the user said “question me always” repeatedly. Ask focused questions throughout page-by-page design discussion, especially about composition, spacing, logo placement, colour and motion. Present concrete alternatives and confirm understanding before treating a material visual choice as agreed. Do not interpret this as requiring repeated permission for routine reads, verification or documenting confirmed decisions.
- Strongly spacious layouts: generous whitespace, clear grouping and large enough typography, imagery, controls and click targets. Spacing must remain intentional and responsive rather than becoming empty scroll distance.
- Bold, predominantly rounded icons from a consistent visual family. Avoid thin, tiny or inconsistent icons. Exact typeface, icon library, spacing tokens and corner scale are not yet selected.
- Original, distinctive composition and interaction. Avoid generic agency templates, generic AI-looking styling, placeholder copy and public implementation/debug residue.
- No stock photography or AI-generated images. Use genuine project screenshots, original photography, filmed footage, actual design work and original human-created compositions/motion based on real materials. Do not fabricate finished work or demonstrations. No new hero video has been supplied in this discussion.
- Motion should explain the work, demonstrate capability or improve navigation. Preserve readability, usable controls, mobile performance and reduced-motion alternatives. The public site can be expressive; the admin should be calm and stable.
- Design for business effectiveness as well as the owner's preferences. Every page and section must be discussed, assessed and agreed rather than silently repeating a shared generic section pattern.

### Explicit service discovery

Customers should not need to know what an umbrella term such as software development covers. Navigation may group offerings, but specific needs must remain explicitly named and discoverable:

- Website design and development; mobile app development; software development.
- Domain registration; website hosting; business email and email hosting; cloud services.
- API integrations, including recognisable needs such as EcoCash/payment integrations.
- WhatsApp bots; Facebook bots; AI development; AI automation.
- Graphic design: flyers, banners, logos, branding and business cards, including work for churches, businesses, schools, NGOs and corporate companies.
- Video editing as a distinct service; video making/production; video advertising.
- Digital marketing.

Do not hide flyer design, video editing, mobile apps, payment integrations or WhatsApp bots behind broad category labels. The final sitemap, navigation, page content and industry presentation remain to be discussed.

### Admin and preserving the current system

- Audit dormant, redundant and speculative admin sections and controls. Build around genuine operational tasks; reduce clutter and unnecessary UI configuration. Review actual usage and dependencies before removing anything; do not treat infrequent but essential operations as useless.
- Preserve the complete current website and admin privately before replacement. This is a requirement, not a completed archive. A secret or unindexed subdomain alone is insufficient: plan authenticated owner-restricted access, protection of APIs/assets and alternate hostnames, and appropriate data separation.
- Agree how the preserved copy will handle live data, payments, webhooks, notifications, background jobs and rollback before activating it. Do not duplicate live side effects or move production traffic during discussion.

### Outstanding discussion

- Exact homepage opening experience and principal enquiry path.
- Page-by-page sitemap and customer journeys; explicit service and industry detail.
- Original media inventory and production needs; chosen typography, icon family and visual system.
- Admin task inventory, retention/removal proposals and dependencies.
- Private archive/access plan and later migration/deployment plan.

### Access and pending work known on 1 December 2026

- GitHub access is confirmed for `opuszimbabwe/opuszimbabwe`, including read/write/admin permissions. The latest application source inspected before this documentation update was `525242f`. The local original checkout was left on its existing branch; an isolated worktree was used for this documentation.
- Cloudflare production was read-only verified at deployment `31f91352-df5a-4ba4-845e-fffe4f609bdd`. Automatic Pages deployments and production deployments are disabled. Do not infer current state indefinitely from this dated observation.
- `opus-zimbabwe-emails.pages.dev` is an existing Pages project. The inspected deployment has only `/index.html` and `/assets/care-lock.png`, with no Functions; it is hosted email content, not a verified template-management application.
- The two requested email templates are website-care reminder and the user's existing Zoho project quotation. They were prepared in `/workspace/email-workspace/` with a local selector/editor, HTML/text files and a portable JSON bundle. They have NOT been imported into an application or Zoho or published to Cloudflare. The quotation source contains a Zoho loading-spinner reference instead of its developer artwork; original source was preserved and the spinner omitted from the prepared version. A real quotation PDF must be attached when sending. Browser checks do not establish Zoho received-email rendering.
- The supplied application MCP endpoint is localhost on port 47987 and was unreachable from this Cloud environment. No matching Workspace application or server was found in the visible repository metadata/search or latest main source. Source access and access to the running local application are distinct; do not claim the application is connected.
- WhatsApp launch preparation targets 0710740387. A Cloudflare database sender record exists for this number, but no cached identity or health verification proves current Meta activation. Profile copy and an existing unchanged logo were prepared locally; no profile was applied, no registration was performed, and no test/broadcast messages were sent. Keep existing contact routing until launch readiness is verified.

Historical sections below describe earlier implementations and may be stale. They are not a mandate to reproduce the old design. Consult the current release records and `AGENTS.md` for production state.

---

_Last checked: 2026-10-17 (UTC)_

## What is currently in the repository

The public site is a static Next.js export (`output: 'export'`) served by
Cloudflare Pages with Pages Functions for the API. Content lives in the D1
database and is mirrored as static fallbacks in `lib/content.ts` so the site
still renders if `/api/content` is unreachable.

### Design system

- **Fonts:** Self-hosted Poppins only, bundled through next/font/local. Hero typography is admin-controlled; default weight 700.
- **Backgrounds:** alternating `#f8f8f6` and `#ffffff` homepage sections.
  Primary text `#0d0d0d`.
- **Orange `#E85D2A`:** buttons, hover states and the active CTA only
  (plus the subtle orange left border on service card hover). Never on
  eyebrows, section numbers, decorative elements or static borders.
- **Red:** only the phrase “The results should show it.” in the homepage hero.
- No eyebrow labels or section numbers on homepage lists/grids.

### Homepage

Section order (all headings/backgrounds editable in `/admin` → Hero & Sections):

1. `components/HomeHero.tsx` — admin-driven split, full-bleed and card layouts; service or background-only rotation; optional Help Me Choose bottom sheet. Defaults preserve the split layout.
2. `components/PaymentTrustStrip.tsx` — local payment logos from
   `settings.payment_methods`, greyscale until hover.
3. `components/HomeServicesGrid.tsx` + `components/ServiceCard.tsx` — two expanding image rails, 950 ms motion, no numbers; larger copy at the bottom and button links; per-card colour (`services.card_bg_color`).
4. `components/TrustedPartners.tsx` — “Partners who trust us” with per-partner
   tile background (`partners.bg_color`; Killing Giants is `#000000`).
5. `components/OpusApproach.tsx` — connected-circle process timeline; admin-owned copy and icons, Opus orange hover outline.
6. `components/HomeProjects.tsx` — all active live-work projects, each with an
   admin-uploaded screenshot (`projects.screenshot`). Until a screenshot is
   uploaded the card shows a neutral browser-frame placeholder with the
   project's domain (never a fabricated screenshot).
7. `components/WhyChooseUs.tsx` — six inverted-corner cards.
8. `components/FaqAccordion.tsx` — three homepage FAQs.
9. Final CTA — “Ready to get your business going?” → `/contact/`.
10. `components/Footer.tsx` — unchanged structure.

### Individual service pages

`components/ServicePageTemplate.tsx` renders the full content spec for each of
the six pages in this order:

1. Hero (`components/ServiceHero.tsx`) — headline, intro and CTA from
   `service_extras` (admin-editable); CTA anchors to `#pricing` for
   “View Packages” / “View Pricing”, goes to `/projects/` for “See Our Work”
   and to `/contact` otherwise.
2. **The problem** — `service_pages[id].problem_text`.
3. **What we build / design / provide / integrate** — `what_heading`,
   `what_intro`, `what_items[]`, plus the admin-managed supporting image
   (`service_extras.visual_background`).
4. **Pricing** — `price_range`, `price_summary`, `price_note`:
   - `/services/web-design/` renders the six website packages using the
     original `components/PricingCard.tsx` card design. `monthly_price` is the
     plan **price range** (e.g. `$30 – $59.99`) and `yearly_price` is
     **what it covers**.
   - `/services/domains-hosting/` renders the domain table
     (`domain_prices[]`), the hosting price card and the three email plans
     (`email_plans[]`) in the same card style.
   - Every other service renders one price-range card.
5. **Process** — `process_steps[]`.
6. **Tools we use** — `tools_items[]` logos (uploadable) + `tools_note`.
   Logo assets live in `public/images/tools/`.
7. **WhatsApp CTA** — `cta_heading`, `cta_body`, `cta_button`, `cta_url`
   (defaults to `https://wa.me/263710740387`).

All of this is stored in the `settings.service_pages` JSON key. Admin edits it
in `/admin` → **Service Page Content** (one tab per service, price ranges,
tables, tools logos, CTA). Migration
`0008_service_pages_full_content.sql` seeds it and refreshes the six
`service_extras` hero rows.

Duplicate legacy URLs (`/services/web-design-development/`,
`/services/software-systems/`, `/services/graphic-design-branding/`,
`/services/domain-hosting/`) simply re-export the canonical pages.

### Admin dashboard (`components/admin/AdminDashboard.tsx`)

Sidebar groups:

- **Homepage & Design** — Home Hero Design (layout, copy, carousel, typography, corner controls, backgrounds, animation); Homepage Sections (headline, hero cycles + image
  upload, every section heading and `#ffffff` / `#f8f8f6` background), Local
  Payments (label, methods, logo upload), Trusted Partners (logos, tile
  background, URLs, add/remove), How It Works & Why Us (copy + icons).
- **Services & Work** — Services (6 cards: copy, images, icon upload, card
  background, hero copy/background), Service Page Content (all six pages),
  Live Work (add/edit/remove unlimited projects, upload a screenshot per
  project), Pricing & Price Ranges, FAQs (home + page).
- **Identity & Contact** — navbar logo (transparent), browser tab icon
  (favicon upload: SVG/ICO/PNG/WebP/JPG/GIF/AVIF), browser title, manifest
  icon, footer socials, contact cards.

`components/BrandHeadSync.tsx` applies the admin `browser_title` and
`favicon_icon` to the live document (re-applied on navigation).
`/api/manifest` reads `manifest_icon` and `browser_title`.

### Database and API

- Migrations `0001`–`0011` in `migrations/`; all applied locally.
  `0010` adds `projects.screenshot`; `0011` corrects home-page copy
  (Trusted By subheading, Projects/How It Works headings).
- `functions/_lib/db.ts` — `readAllContent`, `sanitizeSetting`, validators.
- `functions/api/content.ts` — public read.
- `functions/api/admin/{services,pricing,projects,partners,settings,upload}.ts`
  — Access-protected writes.
- `functions/api/media/[key].ts` — public R2 reads.
- `functions/api/manifest.ts` — dynamic manifest.

`service_pages` is validated server-side: text lengths, safe `cta_url`,
`what_items`/`process_steps` arrays, `tools_items` logos restricted to site
paths or `https://`, and domain/email tables for the domains page.

## Local verification

```bash
npm install
npm run build
npm run db:migrate:local
npm run db:check
node scripts/smoke-api.mjs http://127.0.0.1:8788
```

The smoke suite covers static HTML, `/api/content`, Access control, service
card editing, price-range editing/restore, `service_pages` editing, brand
title/favicon, R2 uploads, service heroes, projects, partners, FAQs and the
individual service-page HTML. It currently passes 112/112 locally.

## Preview server notes

`wrangler pages dev` must be started without CLI `--d1`/`--r2` flags so it uses
`wrangler.toml`:

```bash
npx wrangler pages dev --port 8788 --ip 127.0.0.1
```

To expose it on `0.0.0.0:35211` (Arena preview), run a small reverse proxy on
`35211` and keep Wrangler bound to loopback. Binding Wrangler itself to
`0.0.0.0` makes Miniflare claim port `35211` for an internal socket.

## Production checklist

- Apply all eleven migrations (0001–0011) to the remote D1 database before deploying.
  No terminal is required: **Actions → D1 (remote) → Run workflow** (`.github/workflows/d1-remote.yml`)
  runs `verify` / `list` / `backup` / `migrate` against the remote database. `migrate`
  needs the `confirm` input set to `MIGRATE`, exports a SQL backup first (uploaded as a
  `d1-backup-<run>` artifact), then applies pending files and runs
  `scripts/remote-verify.sql`, printing everything to the run summary. It requires the
  `CLOUDFLARE_API_TOKEN` (Account → D1 → Edit, Account Settings → Read) and
  `CLOUDFLARE_ACCOUNT_ID` repo secrets. The workflow only becomes dispatchable once
  the file is on `main`, so merge before running it.
- D1 binding `DB` and R2 binding `MEDIA` must exist on the Pages project.
- Cloudflare Access must protect `/admin*` and `/api/admin*` but **not**
  `/api/content` or `/api/manifest`.
- The admin UI sends `Cf-Access-*` headers only because Access is expected to
  inject them in production; local testing simulates them.


## Approved release and freshness contract

The owner approved releasing all reviewed changes to main in this conversation. Subsequent changes still go to the separate opus-design-preview project first, then production only after approval. See docs/PREVIEW-WORKFLOW.md for the full feature/editor/test map.

Migrations 0012 and 0013 contain the approved homepage/process copy and pale section defaults. New hero_design, cta_design and contact_hero_design JSON settings use the existing settings table. Legacy hero settings are upgraded without losing existing button/link behavior. Production bindings and Cloudflare Access settings must be preserved.

HTML and dynamic API responses are no-store at browser/CDN level. SiteContentBoundary requests current data before a route is revealed; page exit/history restoration masks cached DOM until a fresh read finishes. Failed fresh reads show a retry screen, not old static content. Admin saves await their post-save refresh; same-origin tabs are notified and other visible pages poll every five seconds. Hashed assets and random-key R2 media remain cacheable. No-JavaScript users retain the built-in static HTML.

All existing admin save groups and all six service editors have local browser/API coverage. Explicitly emptied lists must never resurrect seeded content. Maintain ID-based upload targets, atomic validation, visibility across nav/footer/contact, and new-item reveal behavior. Do not restore obsolete designs, Inter, static card avatars, or hard-coded colours that ignore admin settings.

### Current review: service-word hero and contact fields
Security commit 6bc343b is deployed on main: admin aliases redirect, sysadmin pages/data require verified Access, production APIs fail closed, dashboard rendering waits for verified session and rechecks on restoration. CI and production deployment succeeded. New selectable service-word hero/contact-field edits are pending visual approval; do not push those edits to main until approved. Current preset has left images + Work with Zimbabwe’s Best + six synchronized service words, editable cycle words/caption controls, and classic preset compatibility. Preview is read-only with proposed hero overlay; browser-only hero playground has no live write access. See docs/PREVIEW-WORKFLOW.md and scripts/test-rotating-hero.cjs.

The owner has now approved publishing the visual changes (0c567b6) to main, plus removal of the visible preloader. Keep the freshness gate and security. Transparent favicon original is reused unchanged; /api/favicon resolves the administrator-selected image and client branding synchronizes all icon links. The old uploaded favicon had a baked-in white background (all alpha=255); production selection is switched conditionally to the bundled transparent original.

Pending review after 29a697e: file-picker focus checks no longer mask verified visible admin pages; session denial/hidden/history protection remains. Uploads have an in-flight ref lock. Service/contact heroes share responsive outer gutters; contact fields use native legend notches with transparent labels and --field-fill. Verified locally with scripts/test-upload-focus-outline.cjs, test-admin-visibility.cjs and test-content-lifecycle.cjs. Preview first; no new main publication approval yet.

Additional pending preview work: payment logos now in admin-toggled Local Payments reason card; white/soft-shadow navbar with heavier default/current labels and red-orange Get Started; grey footer rule; shared modern project square screenshot/name-or-logo/description layout with whole screenshots and optional hover-video URL. Admin adds client logo (upload) and hover-video URL. Migration 0014_project_presentation is LOCAL ONLY: apply additive columns after production backup and explicit approval, before deploying the new project-save API. Main remains at 29a697e until approval. Local media/nav/payment integration passed; smoke API 113/113.

Owner now explicitly authorised direct main-site publication of all pending changes. New revision: pill-only header on scroll; full-width white/shadow at top; uploaded six-second expanding Why Choose Us rows (own admin content/fonts/colours, payments and editable CTA); selected blue textured Poppins headings with #0f0928; cover/no-padding project screenshots; real client logos above project titles with admin upload/change/clear. Migrations 0014+0015 required before new project API; backup retained in ignored backups/production-before-project-accordion-release.sql. Older project saves that omit optional media preserve stored values; explicit empty values clear them. Use scripts/test-main-accordion.cjs plus project/payment integration, content validators, API smoke and security/lifecycle checks.

Latest services request: services overview follows reference split hero/image grid/dark capabilities/process/CTA structure with six existing admin-managed services and Poppins; shared textured-accent changes globally from blue to orange/red (Live, Why, and all other uses). No schema changes. scripts/test-services-overview.cjs covers rendering, edits/visibility, custom dark colours, empty list, responsive fit, guidance/navigation and shared accent colour. Publish to main as requested and verify real live responses.

## 2026-10-25 — Services refresh and navigation speed
- User authorized direct main publication. Services overview uses six contrasting warm/brand-compatible surfaces, with AI and domains as full-image cards. Admin custom card colours and images remain the source.
- Shared service template uses a white editorial hero and own managed showcase. Website showcase includes visible live project screenshots; accessible five-second rotation pauses on hover/focus, hidden tabs, user pause and reduced motion.
- Web design adds conversion-oriented editorial copy, native expandable own service offerings, and design-to-development/testing process. Pricing/contact/service-specific managed content remain. Empty tool lists no longer render a placeholder section.
- Decorative eyebrow labels removed across public headings. Legacy eyebrow settings retained for compatibility and internal contact context, no longer displayed as redundant labels.
- White public canvas and white service item hover/rest. Migration 0016 updates only former neutral background presets and exact old web headline; preserves custom colours, images and campaigns. Clears only the exact old grey empty-image hero overlay.
- Performance: no global content mask on client route changes with a current in-memory snapshot; still fetches no-store in background. Fresh initial/history loads and save revision protection retained. Initial read no longer queues a duplicate. Waits three essential Poppins weights, other weights on demand; independent D1 reads concurrent.
- Read-only tests: test-services-refresh.cjs covers delayed navigation, initial request deduplication, palette/full images, showcase, admin fixtures, all six pages+domains at three widths. test-content-lifecycle.cjs updated for visible quiet navigation while keeping strict first/history gating. Admin protection remains unchanged.

## 2026-10-25 — Requested service corrections
- Restored padded image/gradient ServiceHero banners on every service route and alias, preserving managed hero text, CTA and background. Removed the split editorial hero; showcase remains immediately below the restored hero.
- ServiceShowcase replaces ServiceEditorialHero. Media is edge-to-edge, object-fit cover, without an inner padded frame; rotation controls overlay the image. Uses custom managed visual first, otherwise current service image; own web project screenshots remain in rotation. Known transparent built-in artwork fills the frame through CSS cropping, with source files unchanged.
- Service processes reuse the connected-circle OpusApproach design with each page's own managed steps. Services use one horizontal row and an independently scrollable timeline on small screens; homepage behaviour unchanged. Explicit full-width centering on tools summary.
- DomainSearchBar no longer fabricates availability. Requires a complete valid domain, clears stale results when edited, and offers a correctly prefilled enquiry for team confirmation. No live registry availability integration is configured; do not claim this is an automatic availability check.
- Read-only test-services-refresh.cjs now covers restored heroes/admin controls, frame geometry, one-row timelines at all widths, centered tools notes, invalid 'bbb', normalized valid domain enquiries, and stale-result clearing, plus existing navigation/rotation checks.

## 2026-10-25 — Pesepay checkout and contact update
- User explicitly requested checkout based on uploaded processing/success designs, preferably payments.opuszim.co.zw. Standalone `/payments/` uses Poppins, owned logo, silver/white surfaces, orange/red ribbons, a processing view and verified receipt. Marketing navbar/footer are omitted only there via SiteShell; checkout does not depend on the marketing content freshness gate.
- Pinned official pesepay@2.0.0 is server-only, with Cloudflare fetch transport, strict TLS, fixed API host and no charge retries. GET config loads active USD/ZiG local methods. PayPal/Visa/Mastercard show the unavailable native dialog and are independently rejected server-side. Hosted provider receives the selected local method code.
- Backend: /api/payments/{config,create,status,webhook}; protected /api/admin/transactions GET/POST and Customer Payments tab. Initiation reserves D1 rows before gateway calls, checks amount/currency/method, binds idempotency to hashed 256-bit receipt capabilities and a normalized payload fingerprint, rate limits attempts. Status/notifications verify reference, amount/currency with checkPayment; partial/unknown/reversed states never show success. Verified customer payable amount is shown with invoice amount if different. Delayed success cannot overwrite a reversal. Uncertain initiation becomes UNCONFIRMED, no automatic charge replay. Admin can explicitly Verify with Pesepay (read-only gateway check) for missed notifications/reversals.
- Migration 0017 adds customer_payments/payment_rate_limits and updates public contact cards/social WhatsApp. Public primary email support@opuszim.co.zw; secondary opuszimbabwe@outlook.com; direct/WhatsApp 0710740387; support-only 0773979162. Admin Access identity/allowlist deliberately unchanged.
- Receipt access is capability guarded, excludes payer email/phone in public API, moves URL tokens into tab storage, and uses no-referrer, no-store and frame denial. Auth/header simulations remain localhost only. No card numbers/PIN/CVV collected.
- Added payments.opuszim.co.zw to the existing Pages project through API. At last check DNS/TLS validation is pending; available token cannot see/edit the zone. Required CNAME: payments → opuszimbabwe.pages.dev. Main /payments/ fallback works without that DNS change.
- Required encrypted Production variables PESEPAY_INTEGRATION_KEY / PESEPAY_ENCRYPTION_KEY were absent at initial checks. User has been asked via async tool to add them securely, and separately to add DNS. Check presence/types only, never print values. Redeploy after secrets change. Until configured, checkout disables payment initiation and shows support contact. Never claim live merchant acceptance/settlement until tested with an explicitly authorised real transaction.
- docs/PAYMENTS.md describes configuration and scope. Backend tests scripts/test-payments.cjs use in-memory Node SQLite and encrypted fake gateway, covering idempotency/races, forged callbacks, partial/incorrect amounts, reversals, bad redirects, timeouts/rate limits and local-only methods. Added to CI. Browser scripts/test-payment-checkout.cjs mocks financial APIs only and verifies design, overlays, mobile widths, processing/success, no forged-query success, token cleanup, missing-key disabled state and marketing shell.
- No real payments/charges made during implementation. Browser receipt screenshots contain test fixtures and are not payment evidence. Local network does not support direct Node fetch to the gateway (ECONNREFUSED); curl with normal TLS verification works. Production Workers fetch has its own network path; verify the deployed config API. Do not disable TLS to bypass local proxy limits.

- User replied that both merchant keys were added; metadata confirms both PESEPAY variable names now exist (no values exposed). Publish/redeploy to load them. User's DNS initially targets payments → www.opuszim.co.zw; requested correction to opuszimbabwe.pages.dev and awaiting response/validation.

- Live runtime correction: Cloudflare fetch rejects redirect:'error' (unsupported at the edge). Transport/public methods now use redirect:'manual' and explicitly reject 3xx; never follow an authenticated redirect. Added regression assertion to mocked gateway tests. Both Pesepay secrets are encrypted secret_text; Pages payment domain is now active after DNS correction.

- Dedicated hostname subsequently returned Cloudflare 1014 (cross-account proxied CNAME). Pages verification deactivated during DNS editing; PATCH domain revalidation restarted it. Available token's direct zone DNS read returns403. User has now been asked to switch only payments CNAME to DNS only; main apex /payments/ is already serving a configured=true live config with real USD local methods. Do not claim dedicated hostname is working until TLS/page/API checks return200. No real payment initiated.

## 2026-10-25 — Method-first checkout, supplied wordmarks and mobile payments
- User requested supplied wordmark logos without repeated text, centred Opus, method before details, and method-specific mobile validation. Checkout now requires explicit method selection before revealing required amount/reference; name/email are optional receipt details. InnBucks/Zimswitch/Omari use hosted Pesepay with no local phone field. Anonymous receipts omit empty payer-name rows; admin ledger handles optional identity.
- Reused the user's current R2 uploads for InnBucks/OneMoney/Zimswitch as unchanged static assets in public/images/payments; existing EcoCash matches the supplied image. Matching green Omari artwork copied unchanged from https://omari.co.zw/images/logo.webp. Transparent margins excluded at render-time, no artwork edits/generation. Original provided assets/sizes documented in MethodLogo bounds.
- Shared phone policy in lib/payments: normalize +263/00263/263 into national form; OneMoney071, EcoCash077/078/079, exact10digits. Client gives immediate prefix feedback and disables continuation; server derives network from the fresh actual gateway method and independently validates before reserving/charging. Omari has no operator-prefix restriction. OneMoney remains conditional on actual Pesepay availability; no fabricated active method added.
- Supported mobile methods use official SDK makeSeamlessPayment with normalized phone in customer and gateway-required phone field. Customer approves via trusted provider prompt, never enters PIN here. Hosted methods still use initiateTransaction. Immediate mobile success is not trusted until independent checkPayment verifies exact amount/currency.
- Mobile initiation timeout cannot replay a charge. Authenticated callback may recover a missing gateway reference only through independently verified paymentId metadata + amount/currency. UNCONFIRMED keeps bounded polling; after2min UI asks for explicit status check/support, never a blind retry. Reversal/idempotency protections retained.
- Tests extended with encrypted fake mobile requests, provider-prefix rejections before initiation, canonical-format idempotency, optional hosted identity, immediate-success verification and callback recovery after accepted-but-timed-out requests. Browser fixture test covers logos/no repeated names, centred logo, explicit method-first order, currency reset, hosted details omitted, prefix/length restrictions, mobile/hosted handoffs, widths and safe receipts. No real payment requests in tests.
- Fixed a nested focus-scroll visual defect: decorative payment page/card now use overflow:clip, preventing focused fields/radio controls from scrolling/clipping the card while resizing.
- DNS still resolves to opuszim.pages.dev, which is not the actual assigned project address opuszimbabwe.pages.dev (confirmed through project API). User repeatedly says done but public resolvers still show the shorter incorrect target. Latest async question explicitly requests entire longer target. Keep main /payments/ working and do not point footer to an unverified hostname.

- DNS finally corrected and independently verified: payments CNAME now targets opuszimbabwe.pages.dev. Pages hostname active; HTTPS /payments/ and /api/payments/config both200, configured=true with real USD methods. Footer payment link now uses https://payments.opuszim.co.zw/. User also requested registrar registration; async question pending whether selling/managing customer domains via partner (recommended from prior context) or full ICANN accreditation. Official Cloudflare Registrar docs downloaded to /tmp/cloudflare-registrar-docs.txt for research; do not claim accreditation or submit paid/legal applications without the needed concrete business details/terms.

## 2026-10-25 — Registrar access verified
- User confirmed Cloudflare billing/contact/agreement prerequisites and edited existing token to include Registrar: Domains: Admin, retaining DNS Settings Edit, D1 Read/Edit, Pages Edit, Zero Trust Edit and Account Settings Edit. No secret values were supplied in chat.
- Read-only live checks now succeed HTTP200: /registrar/extensions/com, /registrar/registrations (zero records), legacy /registrar/domains (zero records), and non-billable POST /registrar/domain-check. Check correctly returns cloudflare.com unavailable and opuszim.co.zw extension_not_supported. Account-level Registrar access is working.
- Updated docs/DOMAIN-REGISTRATION-SETUP.md to remove obsolete403 blocker. Partner/service-provider route is confirmed: Cloudflare remains registrar of record, Opus registers/manages customer domains; no ICANN accreditation or formal reseller-program approval claimed. Owner billing/legal setup is attested, not tested by a charge. No domain bought/transferred. Existing public site still uses domain enquiries; automated supplier purchase/customer-order integration is not claimed or added by this verification. Exact domain/price confirmation remains required before a billable registration.

## Domain store / verified EcoCash — 2026-10-25
- Full Cloudflare API catalogue imported: 423 extensions, 407 priced, 16 enquiry.
- Approved default markup 25% of supplier cost, minimum USD5 gross markup/year;
  private admin Domains & Pricing changes future catalogue/quotes immediately.
- Customer legal ownership/eligibility and explicit exact-domain-price consent,
  fixed USD quote, local payment, automatic registration only after verified SUCCESS.
- Supplier purchase is once only. Ambiguous outcomes use read-only checks; paid
  support-resolution states retain the domain reservation. See domain setup docs.
- Runtime Registrar account/token saved encrypted in Pages, Access/Pesepay unchanged.
- Owner authorised ONE USD0.10 EcoCash test to number ending6530. Already sent,
  prompt confirmed by owner and independently verified SUCCESS. DO NOT send another.
- CTA/contact section saves canonicalise decimal gradient angles, transparent hex,
  whitespace and inactive blank controls; unsafe CSS is still rejected. No live
  customer design settings were overwritten by the release.

## Admin workspace, artwork and shareable receipts — 2026-10-25
- Admin is a standalone authenticated workspace with the same privileges: sidebar,
  real inventory shortcuts, searchable tools (Ctrl/Cmd K), a control finder that
  opens collapsed sections, and searchable payment/domain ledgers. No fake tasks,
  calendars, notifications, users or additional access privileges were introduced.
- Shared ValueSlider supports drag, numeric entry, double-click value reset and a
  keyboard-accessible restore button. Hero and overlay controls use it.
- Graphic design alone omits the immediate post-hero showcase. Each what_items
  entry can hold a validated design: uploaded artwork, container shape/proportions,
  overlay/gradient, text positioning, colour, size and weight, or text below artwork.
  Missing/failed images hide the public class. No invented client portfolio images
  were populated; admin must add their actual work. Old content remains compatible.
- Services overview has an inset white hero card. The dark capabilities block is
  white with #0f0928 text. Problem paragraphs are centred, navy and slightly smaller.
- Process icons are 80px containers/30px artwork, progressively morph on viewport
  entry, and respect reduced motion. Project screenshot containers are 16:9, cover.
- Successful payment receipts have a grey Opus Verified watermark. Download/share
  rechecks payment status, then creates a Poppins PNG locally. Native file sharing
  opens supported apps; unsupported browsers download for manual attachment.
  Existing print receipt also includes the watermark. No new live charge was sent.
- PNG generation loads the actual bundled Poppins face, excluding Next's optional
  system fallback; missing device fallback fonts must not block receipt export.
- New browser fixture script scripts/test-workspace-refresh.cjs covers controls,
  responsive layout, artwork visibility, receipts, native share and reversals.

## RGBA gradients / independent service media — 2026-10-25
- Shared strict colour/gradient parser supports RGBA alpha0–1, RGB0–255, transparent,
  hex3/4/6/8 and 2–12 gradient stops/positions. Common visual editor adds/removes/
  reorders stops with per-stop alpha, angle and raw CSS. Renderers canonicalize full
  linear-gradient wrappers for live previews too. No arbitrary CSS/URL functions.
- Hero background_rotation none/static/slides is independent of foreground rotation.
  Timers, pause, hover pause and reduced motion cover both layers. Legacy normalizer
  preserves the previously displayed first background and background-only rotation.
- All upload buttons use a browse/drop/paste dialog. Direct drop/paste image zones
  share existing target-aware, concurrent-safe R2 upload flow. Uploads remain drafts
  until saved; local files never navigate the editor away. Max5MB/one file per target.
- service_presentations settings namespace separates home/overview/detail hero/
  detail showcase/detail illustration media, colours/gradients, overlays and text.
  Individual service save validates first and commits a single D1 batch, merging
  only that service ID so other services' settings cannot be overwritten.
- Snapshot legacy media defaults before deployment with the initializer documented
  in docs/ADMIN-DESIGN-CONTROLS.md; existing placement settings win. This also freezes
  copied showcase slides so changing project screenshots cannot alter service pages.
- Graphic category uploads/styles remain separate. Its removed post-hero showcase
  remains hidden and has no ineffective editor option. No payment/registrar changes.
- Tests: strict RGBA/gradient safety and roundtrips; isolated SQLite atomicity and
  namespace preservation; browser fixtures for stop editing, simultaneous/static
  background modes, pause, drop/paste/direct/modal uploads and responsive controls.

## Admin verified receipts — 2026-10-25
- User authorised Resend for admin-issued receipt emails. Async setup request asks
  owner to verify sender and add encrypted RESEND_API_KEY + RECEIPT_FROM_EMAIL in
  Production. Do not claim live delivery until configured. Never paste/read keys.
- Migration0021 adds domain receipt email/optional WhatsApp and private receipt
  drafts/delivery records. Receipt contacts do not change registry legal contacts.
- Admin receipt composer available from successful payment rows and paid domains:
  fresh strict Pesepay verification, preview, recipient confirmation, explicit email
  send, PNG download/native sharing, optional WhatsApp draft, delivery/history.
- Strict receipt reconciliation validates current SUCCESS/ref/amount/currency and
  explicitly skips domain fulfilment. Default payment reconciliation is unchanged.
- Resend uses fixed HTTPS endpoints, redirect:manual, bounded timeouts, send lock,
  idempotency, acceptance/delivery distinction, no blind replay after uncertainty.
- Email contains branded HTML + private90day receipt link; customer receipt page
  verifies token hash + payment again, supports PNG/share/print PDF, no legal address,
  payer email, WhatsApp or payment capability exposed. Reply-to support@opuszim.co.zw.
- No real test emails or payment requests authorised/sent. All send/provider tests
  use mocks. Broader project logs/reports/automations must be discussed and questions
  asked AFTER receipt work, before implementation. Do not start that system yet.
