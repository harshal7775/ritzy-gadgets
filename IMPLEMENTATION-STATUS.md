# Ritzy Gadgets implementation review

## Scope and evidence

Status is **Work in progress**. Reviewed all 29 pages of Richa Ma'am's Growth and Operations Implementation Brief and the existing storefront source. Public preview checked at https://ritzy-gadgets.vercel.app/ before editing. The brief is dated 26 December 2026 and proposes a phased Q1 2027 launch. Its dates, staffing, suppliers, budgets, brand access and delivery examples are proposals requiring confirmation.

Implementation continues in the existing repository on branch **implementation-brief**. The production main branch is separate. Platform migration, payments and supplier operations require the architecture/access gate in brief pages 3 and 8. These frontend phases can be reviewed without deciding the final commerce platform.

### Verified baseline before changes

- 12 HTML pages, shared navigation/footer, original product photography, seven department links and responsive hero/gallery.
- 287 unique catalog records with 287 local primary photographs. This does not establish the active/variable SKU count or verify the management figure of 600+.
- 244 records contained historical prices and 48 had imported specifications. No current merchant approval, supplier offers or stock freshness data were present.
- Shop includes category filtering, text search, sorting and loading batches of 24.
- Product detail includes an imported description/specification where available, original source link, related products and quantity selection.
- Browser shopping bag supports quantities, removal and enquiry drafting.
- Personalized and prebooking forms prepare email/WhatsApp drafts. A customer must complete sending.
- Optional Node/SQLite server records enquiries locally with references and duplicate-token handling. This is not the production commerce backend.
- On the Vercel preview, business.html and /api/status returned 404. The live site cannot be assumed to save enquiries, route orders or notify a recipient.
- Exclusive, prebooking, deals, About, contact, help and journal pages exist. Contact includes source Instagram and YouTube links. Policies/account links point to the old store.
- GitHub main is connected to Vercel. Source history supports code rollback. Database restoration and migrated orders remain untested.

## Website development priorities

P0 means launch dependency. P1 means build after the relevant data/access is approved. P2 means subsequent expansion. Suggested owners are roles for management to name, not assigned individuals.

| Priority | Requirement / brief pages | Existing status | Required change / dependency | Suggested owner |
| --- | --- | --- | --- | --- |
| P0 | Platform decision, staging, restore, pp. 3, 8, 27 | Static preview and optional local server | Audit WooCommerce/plugins, API, hosting and backups. Compare retaining Woo, hosted commerce and headless options. Choose using migration risk, cost, integrations, SEO and launch time. | Tech + founder |
| P0 | 600+ SKU reconciliation, p. 9 | 287 source catalog records | Backend export including SKU IDs, variants, inactive/draft stock, duplicates and order references. Select 60-100 approved launch SKUs. Source filenames/slugs are not master SKU IDs. | Product + ops |
| P0 | Confirmed commercial data, pp. 5-6, 9, 13 | Snapshot prices/specifications without approval | Hold unconfirmed data pending. Approve exact model, region, compatibility, tax/MRP, brand rights, images, manuals, warranty, return policy and regulatory evidence by SKU. | Product + compliance |
| P0 | Product/offer master, pp. 5, 8-9 | One product array, no supplier offers | Separate product taxonomy from division and supplier offers. Store supplier SKU, revision, stock timestamp/TTL, fulfilment, cost/currency, landed price, pincode serviceability, ETA, warranty and approval evidence. | Tech + sourcing |
| P0 | Payment and checkout, pp. 6-7 | Enquiry bag only | Commerce API, tax/invoice configuration, payment sandbox, serviceability, explicit terms/consent and secure payment reconciliation. Hold stale/uncertain offers quote-only. | Tech + finance |
| P0 | Split fulfilment and routing, pp. 5-8 | Absent | Parent order plus supplier line tasks; independent fees and ETA; stock expiry, offer revision, supplier PO acknowledgement and exception handling. | Tech + ops |
| P0 | Reliable integrations, pp. 7-8 | Local enquiry token dedupe only | Durable queue, verified webhooks, replay protection, idempotent PO/payment actions, backoff, dead-letter handling and reconciliation. | Tech |
| P0 | Policies and seller model, pp. 6, 13, 18, 24 | Old store policy links and historical Mumbai address | Approve seller/invoice entity, actual correspondence address, grievance owner, import/duty responsibility, warranty, cancellation/refunds, privacy/retention. No unverified office/stock claims. | Founder + specialists |
| P0 | Production support/contact delivery, pp. 6, 17-18 | Draft links, business number unconfigured | Confirm WhatsApp recipient/provider, mailbox owner and CRM. Check real receipt and human escalation before launch. | Support + tech |
| P0 | Release QA, pp. 27-28 | Layout/smoke checks, no transaction tests | Test 12 acceptance paths below, backups, SEO, accessibility, mobile devices and rollback with tech/ops/compliance/founder sign-off. | Tech + ops |
| P1 | Divisions/navigation, p. 4 | Existing category navigation | Shop category menu, Discover, Elite, Exclusives, New Launches, Business & Bulk, Support. Labels and assignments require review. Initial frontend implemented in Phase 2. | Tech + founder |
| P1 | Discover collection, pp. 4-5 | Absent | Route-specific approved products, domestic/import labels; price, ETA, category, availability and warranty filters. No unqualified ready-stock/delivery badges. | Tech + sourcing |
| P1 | Elite collection, pp. 4, 12 | Absent | Premium collection with verified brands/models, quote/demo and brand filters. Brand partnership claims require written evidence. | Tech + brand owner |
| P1 | Exclusives/New Launches, pp. 4-5, 14 | Old Exclusive and AR/VR enquiry pages | Approved Originals/limited drops, stock ledger, launch content and durable waitlist with consent. Initial request-draft pages are not a registered waitlist. | Product + tech |
| P1 | Use-case merchandising/search, p. 4 | Seven departments; basic name/category search | Approved mapping for Productivity & AI, Gaming & PC, Home/Living, Wellness/Beauty, Wearables, Travel/Mobility, Creator Tech and Accessories. Model numbers, synonyms and typo handling; no guessed membership. | Product + tech |
| P1 | Product education/compare, pp. 6, 12 | Imported specs and generic journal links | Exact variant comparisons, approved FAQs, demos/manuals, in-box contents, OS/region/app/subscription limits and setup guides. | Content + tech |
| P1 | Business & Bulk, p. 23 | Absent | Structured RFQ and consent, CRM pipeline, ownership, quote/sample/demo handling, bundle approval and catalog download. Draft form implemented; CRM/download/template pending. | B2B + tech |
| P1 | Tracking/accounts/returns, pp. 6-8 | Links to old account; support email | Authenticated account, per-item shipment dashboard, courier events, changing ETA, refund/RMA status, human ticket queue and historical orders. | Tech + ops |
| P1 | CMS and vendor/ops portal, pp. 8-9 | Source edits only | Managed preview/publishing and bulk catalog audit; least-privilege supplier PO/AWB/RMA/settlement screens, role controls and audit trail. | Tech + ops |
| P1 | Analytics/catalog feeds, pp. 8, 19-20 | No configured measurement found | Confirm IDs and consent configuration. Events and attribution for views, enquiries, checkout and paid sales. Publish only approved eligible stock/prices to feeds. | Tech + growth |
| P1 | SEO migration, pp. 4, 9 | Legacy source URLs retained as references | Export URLs, canonical map, 301 redirects, structured data only for confirmed facts, sitemap, index controls and search monitoring. | Tech + SEO |
| P1 | AI/CRM/telephony, pp. 17-18 | Absent | Real catalog/order retrieval, disclosure, English/Hindi scripts, consent, opt-out, interruption handling, restricted actions, permitted recording/retention, audit and human handoff. Controlled pilot before activation. | Support + tech |
| P2 | Regional pages/reporting, p. 24 | Historical Mumbai contact only | Verified service reach and city forms/campaign destinations for Mumbai, Delhi, Pune and Bangalore. Facilities/address approval required. | B2B + ops |
| P2 | Inventory scaling, pp. 9, 14, 27 | No live sync | Supplier feeds/manual review queue with TTL and fail-closed states, stock ledger for Originals, reorder/ageing/QC/serial controls and batch publishing toward the verified full catalog. | Tech + ops |
| P2 | Operating dashboard, pp. 25-28 | Absent | Orders, delivered net sales/contribution, AOV, conversion, returns, source/city, supplier fill rate/ETA misses, B2B and AI outcomes reconciled against source systems. | Finance + growth + tech |

### Release acceptance cases from the brief

1. Stocked order.
2. Domestic supplier order.
3. Approved international order with its confirmed delivery/landed terms.
4. Mixed cart with split fees and ETA.
5. Quote-only offer.
6. Stale stock prevents payment.
7. Supplier rejection.
8. Price change and customer approval.
9. Payment failure and duplicate webhook.
10. Split tracking.
11. Full and partial refund.
12. Return/RMA.

These cases remain pending backend and approved pilot offers. Frontend form checks do not establish transaction readiness.

## Social media, content and campaign work

These tasks belong to the content/growth workstreams. Website integration is separately identified.

| Priority | Work / brief pages | Current evidence | Owner and dependency |
| --- | --- | --- | --- |
| P0 | Inventory and recover company-owned Instagram, Facebook/Meta, YouTube, WhatsApp, Google and LinkedIn accounts, p. 19 | Links only; ownership/access unverified | Content manager; company email/recovery and role access |
| P0 | Brand guide, image/video permissions and claim approvals, pp. 6, 14, 20 | Original store images reused; permission ledger absent | Creative/product owner; exact SKU and rights evidence |
| P0 | Approve first-wave products, commercials and launch date before publishing creatives, pp. 9, 20 | No approved launch subset | Product + founder |
| P1 | Prepare 10-15 launch videos/education assets, demos, unboxing, comparisons, FAQs and English/Hindi guides, pp. 20, 28 | Existing external YouTube links only | Content manager; samples, real hardware/app assets and product sign-off |
| P1 | Proposed cadence of 4-6 Reels/Shorts, 2 education posts, useful Stories, long demo/guide, launch email/opted-in WhatsApp and B2B post, p. 20 | No calendar | Content owner; approval and availability |
| P1 | Meta portfolio/catalog/domain, Instagram tags where eligible, YouTube exact product links, Google Merchant Center and LinkedIn B2B, p. 19 | No connected catalogs | Content/growth setup; tech connects feeds/events after access and verified data |
| P1 | Separate Discover, Elite, Exclusives and B2B campaigns, p. 20 | No campaigns audited | Growth owner; approved creative, exact landing pages, delivery disclosures and consent |
| P1 | Ad budgets, caps, attribution and contribution targets, pp. 25-26 | No approved spend | Founder + finance; proposed INR 60k-100k pilot is not spending authorization |
| P1 | B2B city outreach and opt-in follow-up, pp. 23-24 | No approved lists/CRM | B2B sales; lawful contact basis, qualified leads and named follow-up owner |
| P2 | Optimize CAC/ROAS/ACOS and margin, pause unavailable offers, pp. 20, 25, 28 | No source reporting integrations | Growth + finance with measured results |

## Supplier, marketplace and business operations

- Pages 10-11 list domestic and specialist supplier leads. Obtain written single-unit fulfilment, costs, data feeds, packaging/invoice, stock freshness, pincode SLA, support, returns and sample-test evidence.
- Pages 12-16 cover premium brands, direct imports, Originals, connected mobility and healthcare. Partnership applications, sample purchases, importer responsibilities, brand content/warranty rights and specialist approvals require an accountable sourcing/compliance owner.
- Pages 21-22 require seller onboarding and agency comparison for Amazon/Flipkart and selective JioMart/quick-commerce/ONDC channels. Account ownership, seller-of-record rules, permitted assortment, SLAs, fees and agency access remain to be approved.
- Pages 23-24 require B2B pipeline ownership, quote templates, margin/credit approval, invoice/PO handling and actual regional coverage.
- Pages 25-28 require named owners, due dates, pilot budgets, launch sign-off and a shared weekly dashboard. INR 40k/day is a business target, not a website feature or guaranteed outcome.
- No supplier outreach, account application, purchase, campaign or budget commitment has been made in this phase. Directory and regulatory claims in the brief have not been independently authenticated.

## Clarifications, product details and access

| Needed input / decision | Why needed | Requested from |
| --- | --- | --- |
| Confirm Q1 2027 timeline and replace earlier December-release assumptions | Launch schedule and priorities | Richa/founder |
| Approve proposed division names and initial 60-100 SKU list | Frontend collection membership, content and pilots | Founder/product owner |
| WooCommerce/admin staging, hosting logs, plugin list, backup and restore evidence, scoped API access | Platform comparison and safe integration | Site administrator |
| Full product/variant/order export, canonical URL map, reviews/customers under lawful access | Reconcile 287 records versus 600+ SKU report; preserve IDs/history/SEO | Commerce administrator |
| Exact models/variants, brand/GTIN/MPN, compatibility, approved specs, in-box contents, manuals and image/demo rights | PDP, filters, comparison, product education | Product/sourcing lead |
| Approved price incl. tax, MRP/discount evidence, currency/cost, quote expiry, HSN/GST | Price display, payment and invoice | Finance/product owner |
| Supplier contracts, active offers, TTL/feed, serviceability, import route, all-in costs, warranty/returns and approved ETA per destination | Delivery badges, availability and split checkout | Sourcing/ops |
| Legal seller, actual address, grievance contact and approved customer/privacy policies | Customer disclosures and support | Founder/legal specialists |
| Gateway sandbox and approved merchant integration, courier/tracking APIs, order and invoice system | Transaction phases and release tests | Finance/ops/admin |
| CRM choice/access, B2B mailbox owner, routing rules, lead retention and response process | Durable RFQ capture, notifications, quotes and support | B2B/support |
| Verified WhatsApp number/provider, opt-in templates, telephony/AI account, languages and human owner | Direct personalized enquiries and consent-aware customer service | Support/founder |
| GA4/GTM, Meta/Google catalogs and managed account roles | Measurement and feeds | Growth/admin |
| Named owner/due date for every workstream and spending approval boundaries | Phased execution and sign-off | Founder |

Use scoped invitations or managed credentials. Product specifications, confirmed prices and pre-order delivery details stay pending until their owners approve them. Do not infer 3-7 or 30-40 day promises from the brief's examples.

## Implementation phases and verification

### Phase 1 completed locally

- All 287 confirmed-price fields are pending. Historical prices remain in catalogPrice for audit.
- Imported specifications/descriptions remain in importedSpecs/importedDescription; confirmed specs are empty pending approval.
- Added a pending commercial record per product without assigning a supplier, division, warranty or delivery promise.
- Listing/detail/home/bag labels show pending commercial details. Historical deal prices/discount claims removed.
- Prebooking copy is an update enquiry with specifications, price and delivery pending.
- Existing legacy Exclusive cards also carry pending specifications/prices/availability/warranty.
- Verified 287 unique IDs, all primary image paths, preservation of imported data, no numeric price claims on Home/Deals and JavaScript syntax.
- Blockers for live offers remain the approved product master and supplier terms.

### Phase 2 completed locally

- Proposed seven-entry navigation with Shop dropdown for existing departments and deals.
- Discover, Elite and Exclusives information pages. No invented brand partnership, in-stock or supplier assignment.
- Home division links and Business & Bulk entry point.
- Existing prebooking URL retained as New Launches; support page adds a human support path.
- Structured B2B request includes company, contact, email, optional phone/GSTIN, product requirements, quantity, customization, cities/pincode, requested deadline, budget, quote/sample/demo and consent.
- Request review/edit/copy and prefilled email draft. The user completes sending; no CRM success or received-request claim.
- Browser functional checks passed for required fields/consent, draft editing, safe text handling, email draft, product search, pending terms and enquiry-bag entry.
- All 16 pages passed horizontal-overflow checks at 320, 390 and 768px. Desktop division and bulk-page renders inspected. Physical iPhone/Safari testing and full accessibility/performance audit are still pending.
- CRM, structured backend capture, notification and approved catalog PDF remain pending.

### Next phase, dependency gated

1. Audit WooCommerce and backup/restore, produce platform decision with cost/risk comparison.
2. Reconcile full SKU export and approve initial product/offer set with source rights and commercial fields.
3. Connect CMS/commerce read APIs on staging. Add approved use cases, synonyms, compare and verified filters.
4. Connect RFQ to approved CRM and support/WhatsApp channels with error handling and actual receipt test.
5. Implement sandbox checkout, split fulfilment, supplier queues, tracking/RMA and analytics.
6. Pilot the 12 cases, verify privacy/access/rollback and obtain release sign-off before production migration.

The review branch is a frontend milestone. Source/data changes are reviewable while operational launch requirements remain open.
