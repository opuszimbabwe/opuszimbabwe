# Domain registration — verification findings and proposed test plan

Read-only audit, 1 December 2026. No customer payment, purchase, provider billing change, domain lookup/order creation, reconciliation endpoint or registration request was initiated by this audit.

## Evidence and limits

The owner subsequently confirmed that no real customer checkout has completed the full automatic registration flow. This is now explicitly an unvalidated integration, not just missing database evidence. No purchase authorization follows from that clarification.

- The current Cloudflare Pages deployment metadata matches the recorded release `31f91352-df5a-4ba4-845e-fffe4f609bdd`, created 25 November 2026.
- Repository code links customer payment reconciliation to domain fulfilment. Relevant files: `functions/_lib/payments.ts`, `functions/_lib/domains.ts`, `functions/api/payments/webhook.ts`, `functions/api/payments/status.ts`, `functions/api/domains/orders.ts` and `functions/api/admin/domains.ts`.
- Existing registrar and gateway mocked regression scripts were identified in `scripts/test-domains.cjs` and `scripts/test-domain-checkout.cjs`; they were not executed during this read-only trace. Their existence is not evidence of actual card settlement or live registration.
- A read-only aggregate of the production domain-order table provided no completed registration evidence. Individual orders, customer identities, domain names, prices, payment references and contacts are not copied into this document.
- The owner reports that Cloudflare is funded by an Omari Visa card. The stored card, its available funds, off-session charge capability, issuer authentication and actual supplier settlement have not been verified. Presence of registrar credentials is not proof of entitlement, successful registration or a chargeable payment method.

## Implemented path visible in source

1. Check availability and supplier quote. Create an order with registrant information and accepted terms. The quote expires after 15 minutes.
2. Link the order to a customer payment and mark `PAYMENT_PENDING`.
3. An authenticated Pesepay callback initiates independent provider reconciliation. Payment status/order polling and an authenticated admin action can also invoke reconciliation. **Do not use those live GET/status routes as harmless read-only diagnostics: they may trigger purchase fulfilment.**
4. Domain fulfilment proceeds only for a successful USD payment matching the expected amount. It checks availability, supplier cost and registration schema again.
5. The code atomically claims the purchase step, marks `REGISTERING` and POSTs to Cloudflare's `/accounts/{account}/registrar/registrations` API using the configured registrar credentials.
6. Cloudflare handles its own supplier billing. There is no code in the inspected path that transfers Pesepay proceeds to the Omari card or replenishes that card. Customer collection and supplier funding are separate processes.
7. The code checks registration state. Ambiguous outcomes become `UNCONFIRMED`; it should check before any new purchase attempt. Price/eligibility changes have separate states.
8. Registration payloads currently specify one year and **auto_renew:false**. Do not advertise autonomous renewal as completed functionality.

This is a source trace, not an independently proven live purchase. Final confirmation must establish production-code parity, registrar entitlement, card billing, registry completion and correct customer delivery.

## Proposed verification sequence

1. Run isolated mocked tests against the relevant source, preserving current checkout guards. Cover exact amount/currency and transaction identity, unsuccessful payments, forged/repeated callbacks, concurrent polling, price changes, unavailable names, registrar rejection, timeouts and ambiguous outcomes. Prove no duplicate purchases.
2. Use legitimate non-purchasing provider/account checks to verify the intended registrar account and token permissions, eligible TLDs and required contacts. Inspect masked billing readiness through an authorized account route where available. Do not export keys or card data.
3. Prepare a concrete controlled end-to-end purchase plan: approved domain, exact maximum customer and supplier charges, legal registrant, test payer, sufficient supplier funds, provider fees, renewal setting and disposition of the domain. Registration can be irreversible; an availability check alone does not verify purchase. Respect the separate condition that deollen.com registration waits for another paying subscription customer.
4. Only with the necessary explicit transaction authorization, perform the bounded purchase. Record verified Pesepay success, the linked order, a single supplier submission, actual Cloudflare billing/card evidence, registry state, DNS/management access and correct customer communication.
5. Test recovery and exception handling with mocks or an agreed safe provider mode rather than deliberately charging real customers repeatedly. Define paid-but-not-registered resolution, refunds/manual escalation, chargebacks, funding depletion, card expiry and renewal/reminders. No automatic Visa top-up or refund implementation is established by this source trace.

The next automation design should include a feature verification register separating advertised capability, implementation, mocked checks, live proof, unattended-operation proof, ownership and exception handling. This is proposed; no new policy, spend authority or deployment is implied.

Official registrar API reference: https://developers.cloudflare.com/api/resources/registrar/subresources/registrations/methods/create/
