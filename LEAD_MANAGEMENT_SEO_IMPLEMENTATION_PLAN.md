# Fabneon Lead Management, SEO, Local Search, and AI Visibility Plan

Status: **Ready for owner review — do not begin product implementation until the decisions and credentials in Phase 0 are resolved.**

Last reviewed: 2026-07-06  
Repository branch: `test`  
Website redesign baseline commit: `c9bb881`  
Primary domain: `https://fabneon.com`

This document is the authoritative implementation specification. It is written so that a new engineer or AI coding agent can continue without relying on prior conversation history.

## 1. Executive decision

Build two connected systems:

1. A secure lead-ingestion pipeline using the existing Fabneon project brief, a server-side endpoint, Cloudflare Turnstile, HubSpot CRM, and Resend.
2. A server-rendered/static-generated marketing site with dedicated service, location, work, and insight pages, plus verifiable organization data and search-engine integrations.

Do **not** build a custom CRM/admin panel in the first release. HubSpot is the admin interface and source of truth for contacts, deals, tasks, owners, notes, and pipeline stages.

As of 2026-07-06, HubSpot advertises a `$0/month` free plan with no credit card, up to two users, and a stated 1,000-contact limit. Packaging can change, so recheck before creating production automation: <https://www.hubspot.com/pricing/crm>.

The recommended default deployment is Nuxt 3 on Cloudflare Pages, with the lead endpoint running server-side through Nitro/Cloudflare. If Fabneon's current host cannot run server functions, keep the frontend on the existing host and deploy the lead API separately as a Cloudflare Worker.

## 2. Current state and constraints

- The repository is currently Vue 3 + Vite.
- The redesigned single-page experience is committed on `test` at `c9bb881`.
- The current contact form opens a `mailto:` URL. It does not persist, route, deduplicate, or track leads.
- `robots.txt`, `sitemap.xml`, and basic Organization/LocalBusiness JSON-LD exist, but the site has only one crawlable document and insufficient service/location content.
- The existing `fabneon_deploy.zip` deletion/change belongs to the owner and must not be restored, staged, or committed unless explicitly requested.
- Never commit production secrets or copy them into client-side JavaScript.

## 3. Goals and measurable outcomes

### Lead-management goals

- No valid inquiry is silently lost.
- Every valid inquiry creates or updates a HubSpot contact.
- Every qualified-looking inquiry creates a HubSpot deal in the correct stage.
- Fabneon receives an internal notification containing all project context and attribution data.
- The visitor receives a branded confirmation with a clear expectation for the next step.
- Spam is rejected before CRM or email APIs are called.
- Every submission records source, campaign, landing page, and consent status.

### Search goals

- All strategic pages are available as rendered HTML with unique URLs and metadata.
- Google Search Console and Bing Webmaster Tools can crawl and validate every intended page.
- Fabneon has one consistent machine-readable identity across the site and external profiles.
- Fabneon becomes eligible for relevant searches such as “software company in Rajshahi,” without keyword stuffing or doorway pages.
- Search and AI visibility is measured rather than guessed.

### Initial KPIs

- Lead form completion rate.
- Valid leads by source/medium/campaign.
- Lead-to-discovery and discovery-to-proposal conversion.
- Organic clicks and impressions for branded, service, and Rajshahi queries.
- Google Business Profile calls, website visits, and direction actions.
- Indexed strategic pages versus submitted pages.
- Bing AI/Copilot citations and a monthly manual AI-answer benchmark.

## 4. Non-goals

- No custom sales admin panel in the first release.
- No automated cold outreach.
- No automatic newsletter enrollment without explicit marketing consent.
- No fake reviews, generated client quotes, fabricated numbers, or unsupported “best company” claims.
- No bulk AI-generated location pages.
- No purchased backlinks or mass directory submissions.
- No promise of a particular Google rank or AI recommendation.

## 5. Phase 0 — owner decisions and credentials

Implementation may begin with local mocks, but production deployment is blocked until these are provided.

### Business identity

- [ ] Confirm the public brand: `Fabneon`, `Fabneon Technologies`, or another registered form.
- [ ] Provide the legal name if different from the public brand.
- [ ] Confirm the canonical domain and whether `www` redirects to the apex domain.
- [ ] Confirm the real street address, locality, region, postal code, and whether customers can visit it.
- [ ] Confirm whether Fabneon travels to customer locations. This determines Google Business Profile eligibility.
- [ ] Confirm the official phone, email, operating hours, founding year, and service area.
- [ ] Provide official LinkedIn and any other maintained company profiles.

### Platform access

- [ ] Confirm current hosting and DNS providers.
- [ ] Create a HubSpot free account and invite up to two initial operators.
- [ ] Provide the HubSpot portal/account ID.
- [ ] Create a HubSpot private app and provide its server-side token securely.
- [ ] Create a Resend account and verify a sending subdomain.
- [ ] Create Cloudflare Turnstile production and test widgets.
- [ ] Provide Google Search Console access or verification method.
- [ ] Provide Bing Webmaster Tools access.
- [ ] Confirm whether a Google Business Profile already exists.
- [ ] Choose analytics: GA4 or a privacy-focused alternative such as Plausible.

### Content evidence

- [ ] Identify at least three projects that may be published as case studies.
- [ ] Obtain permission for client names, logos, quotes, screenshots, and measurable results.
- [ ] Provide biographies for named article authors/reviewers.
- [ ] Provide real office/team photographs for the location and About pages.

## 6. Target architecture

```text
Visitor
  |
  +--> Nuxt-rendered marketing pages
  |       +--> Service, location, case-study and insight routes
  |       +--> Page metadata and structured data
  |
  +--> Project brief form
          |
          +--> POST /api/leads
                  |
                  +--> Validate schema, size, origin and honeypot
                  +--> Validate Turnstile token server-side
                  +--> Normalize attribution and personal data
                  +--> Upsert HubSpot contact
                  +--> Create/update HubSpot deal
                  +--> Notify Fabneon through Resend
                  +--> Confirm receipt to visitor through Resend
                  +--> Emit privacy-safe analytics event
```

### Technology choices

- Framework: Nuxt 3 with TypeScript and `ssr: true`.
- Rendering: prerender stable marketing pages; server-render or regenerate dynamic content as required.
- Deployment default: Cloudflare Pages/Nitro.
- Validation: Zod or equivalent server-side schema validation.
- CRM: HubSpot Contacts and Deals APIs.
- Transactional email: Resend.
- Bot protection: Cloudflare Turnstile with mandatory Siteverify validation.
- Images: Nuxt Image with WebP/AVIF and responsive sizes.
- Content: typed repository content initially; Nuxt Content only when regular publishing starts.
- Observability: platform logs plus Sentry or an equivalent error monitor before production launch.

## 7. Lead-management implementation

### 7.1 Form fields

Required:

- `name`
- `email`
- `projectType`
- `message`
- `turnstileToken`
- `clientRequestId` (UUID generated once per submission attempt)

Optional:

- `phone`
- `company`
- `website`
- `budgetRange`
- `timeline`
- `marketingConsent`

Automatically collected:

- `landingPage`
- `referrer`
- `utmSource`
- `utmMedium`
- `utmCampaign`
- `utmTerm`
- `utmContent`
- first-party session identifier
- submission timestamp generated by the server

Do not store raw IP addresses in HubSpot. Use IP only transiently for abuse controls. If a retained identifier is required, store a salted one-way hash and document the retention period.

### 7.2 API contract

Endpoint: `POST /api/leads`  
Content type: `application/json`  
Maximum request body: 20 KB  
CORS: same-origin only in production

Example request:

```json
{
  "name": "Jane Smith",
  "email": "jane@example.com",
  "phone": "+880...",
  "company": "Example Ltd",
  "website": "https://example.com",
  "projectType": "ERP or operational system",
  "budgetRange": "To be discussed",
  "timeline": "Within 3 months",
  "message": "We need to replace several spreadsheets...",
  "marketingConsent": false,
  "turnstileToken": "token",
  "clientRequestId": "uuid",
  "landingPage": "/services/erp-development",
  "referrer": "https://www.google.com/",
  "utmSource": "google",
  "utmMedium": "organic",
  "utmCampaign": null,
  "utmTerm": null,
  "utmContent": null
}
```

Responses:

- `201`: accepted and stored/routed.
- `400`: invalid or oversized input.
- `403`: Turnstile/honeypot failure.
- `409`: duplicate `clientRequestId` already processed; return the original success state.
- `429`: rate limited.
- `502`: all delivery destinations failed; visitor may retry safely.

Never return HubSpot, Resend, stack trace, or token details to the browser.

### 7.3 Validation and abuse prevention

- Trim and normalize all strings.
- Validate email shape, but do not block uncommon valid domains.
- Enforce sensible maximum lengths for every field.
- Reject URLs/scripts in fields where they are not expected.
- Escape user content in HTML email templates.
- Add an invisible honeypot field; reject when populated.
- Validate Turnstile through Siteverify on the server. Tokens expire and are single-use: <https://developers.cloudflare.com/turnstile/get-started/server-side-validation/>.
- Apply platform-level rate limits by IP/session when available.
- Use `clientRequestId` and provider idempotency keys to prevent duplicates.
- Do not log full messages or email addresses in routine production logs.

### 7.4 HubSpot model

Contact mapping:

- `email` -> email
- parsed first/last name -> `firstname`, `lastname`
- `phone` -> phone
- `company` -> company
- `lifecyclestage` -> lead
- custom properties:
  - `fab_project_type`
  - `fab_budget_range`
  - `fab_timeline`
  - `fab_project_message`
  - `fab_landing_page`
  - `fab_referrer`
  - `fab_utm_source`
  - `fab_utm_medium`
  - `fab_utm_campaign`
  - `fab_marketing_consent`
  - `fab_first_inquiry_at`

Behavior:

1. Search by normalized email.
2. Update the existing contact or create a new one.
3. Do not overwrite useful existing values with empty submission fields.
4. Create a deal unless an open deal for the same contact and project type already exists.
5. Associate the deal with the contact and company when available.
6. Store the message as a note or restricted custom field according to HubSpot limits.

Initial pipeline stages:

1. New inquiry
2. Contacted
3. Qualified
4. Discovery scheduled
5. Proposal sent
6. Negotiation
7. Won
8. Lost
9. Nurture

Recommended initial lead owner: one explicit HubSpot user configured through an environment variable. Avoid silent round-robin ownership until Fabneon has more than two operators.

### 7.5 Reliability rules

- Call HubSpot and internal notification email as independent destinations using `Promise.allSettled`.
- Return success when the lead is preserved in HubSpot or delivered to Fabneon's internal inbox.
- Return a retryable error only if every preservation/delivery destination fails.
- Visitor confirmation is best-effort and must not determine whether the lead is accepted.
- Record provider request IDs, not personal message bodies, for diagnostics.
- Add an alert for repeated CRM/email failures.
- A future scale phase may add Cloudflare Queues/D1 for durable retries, but this is not required for the first low-volume launch.

### 7.6 Emails

Internal notification:

- From: `Fabneon Leads <leads@notify.fabneon.com>` or another verified subdomain.
- To: `business@fabneon.com`.
- Reply-To: visitor's validated email.
- Include contact details, project fields, landing page, attribution, and HubSpot record link when available.

Visitor confirmation:

- Thank the visitor by first name.
- Repeat a short summary of what Fabneon received.
- State a realistic response window approved by the owner.
- Provide direct email/phone and an optional scheduling link.
- Do not contain marketing content unless marketing consent was given.

Configure SPF, DKIM, and DMARC. Resend recommends verifying a sending domain/subdomain: <https://resend.com/docs/dashboard/domains/introduction>.

### 7.7 Form UX

- Replace the current `mailto:` submit behavior with an asynchronous API request.
- Keep entered values on recoverable failure.
- Provide submitting, success, validation-error, rate-limit, and service-error states.
- Move focus to the status heading after success/error.
- Preserve labels and inline field errors for screen readers.
- Do not show an intrusive CAPTCHA unless Turnstile requires interaction.
- Fire `lead_submit_success` only after a `201`/idempotent success response.

## 8. Environment variables

Document these in `.env.example`; never commit actual values.

```dotenv
NUXT_PUBLIC_SITE_URL=https://fabneon.com
NUXT_PUBLIC_TURNSTILE_SITE_KEY=
TURNSTILE_SECRET_KEY=

HUBSPOT_ACCESS_TOKEN=
HUBSPOT_PORTAL_ID=
HUBSPOT_PIPELINE_ID=
HUBSPOT_NEW_INQUIRY_STAGE_ID=
HUBSPOT_DEFAULT_OWNER_ID=

RESEND_API_KEY=
LEAD_FROM_EMAIL=Fabneon Leads <leads@notify.fabneon.com>
LEAD_NOTIFICATION_EMAIL=business@fabneon.com
LEAD_REPLY_PHONE=+8801569149839
SCHEDULING_URL=

NUXT_PUBLIC_ANALYTICS_PROVIDER=
NUXT_PUBLIC_GA_MEASUREMENT_ID=
SENTRY_DSN=
```

Provide Cloudflare test keys for automated/local tests, not production keys.

## 9. SEO site architecture

### 9.1 Required route map

```text
/
/software-company-rajshahi
/services
/services/custom-software-development
/services/erp-development
/services/web-application-development
/services/ui-ux-product-design
/industries/education
/industries/retail
/work
/work/[approved-case-study]
/about
/contact
/insights
/insights/[article]
/privacy
/terms
```

Only create industry routes when Fabneon can demonstrate relevant experience. Do not publish empty or speculative pages.

### 9.2 Keyword and intent ownership

| Page | Primary intent | Supporting topics |
| --- | --- | --- |
| Home | Custom software company in Bangladesh | ERP, product design, operational software |
| Rajshahi page | Software company in Rajshahi | Local team, address, service area, office, local proof |
| Custom software | Custom software development | Business systems, integrations, modernization |
| ERP development | ERP development company | ERP modules, implementation, migration, workflows |
| Web applications | Web application development | Portals, dashboards, SaaS, APIs |
| Product design | UI/UX and product design | Discovery, prototyping, design systems |
| Case study | Problem-specific proof | Industry, approach, implementation, result |
| Insights | Informational expertise | First-hand engineering/product lessons |

Each intent has one canonical owner page. Avoid multiple pages competing for “software company in Rajshahi.”

### 9.3 Content requirements

Every service page should contain:

- A direct statement of the customer problem and outcome.
- Who the service is for and when it is not a fit.
- Deliverables and working process.
- Relevant approved work examples.
- Technical and operational considerations based on real experience.
- Author/reviewer identity.
- Location and contact context where natural.
- Internal links to adjacent services and case studies.
- A project CTA tailored to the page.

The Rajshahi page should contain:

- Real address/service-area facts.
- Office/team photographs.
- How Fabneon works with Rajshahi and remote clients.
- Real local partnerships, memberships, events, or clients when approved.
- Embedded map only if the office is eligible and public.
- Consistent name, address, phone, hours, and website.

Case studies must use this structure:

1. Client and context.
2. Problem before Fabneon.
3. Constraints.
4. What Fabneon designed/built.
5. Implementation details.
6. Verifiable result.
7. Approved client quote.
8. Related services and CTA.

Google recommends original, useful, people-first content rather than pages primarily created to manipulate rankings: <https://developers.google.com/search/docs/fundamentals/creating-helpful-content>.

### 9.4 Metadata rules

- One descriptive `<title>` per route, normally under approximately 60 characters without mechanically truncating useful names.
- One useful meta description per route, written for click intent rather than keyword density.
- Exactly one canonical URL per indexable page.
- Open Graph and Twitter metadata, including a dedicated 1200×630 social image.
- Descriptive H1; logical H2/H3 hierarchy.
- Human-readable lowercase slugs.
- No indexable parameter/filter duplicates.
- Redirect old/changed URLs permanently and preserve inbound equity.

Suggested title patterns:

- Home: `Fabneon | Custom Software, ERP & Product Design`
- Location: `Software Company in Rajshahi | Fabneon`
- Service: `[Service] in Bangladesh | Fabneon`
- Case study: `[Outcome or System] Case Study | Fabneon`

### 9.5 Structured data

Use JSON-LD generated per route.

Homepage:

- `Organization`
- `WebSite`
- `WebPage`

Location page, only if eligible and factually complete:

- `LocalBusiness` plus Organization fields.

Service pages:

- `Service`
- `BreadcrumbList`
- `WebPage`

Case studies:

- `Article` or `CreativeWork` as appropriate.
- `BreadcrumbList`
- Organization as publisher.

Insight articles:

- `Article`
- real `Person` author/reviewer.
- publication and meaningful modification dates.

Rules:

- Use one canonical `@id` for Fabneon across every graph.
- Use `name: Fabneon` and `alternateName: Fabneon Technologies` only after the owner confirms both.
- Include real address, phone, logo, email, founding date, and `sameAs` profiles.
- Never add self-serving `AggregateRating` or reviews that are not eligible and independently represented.
- Validate using Google's Rich Results Test and Schema.org validator.
- Organization markup assists entity disambiguation but does not guarantee rankings: <https://developers.google.com/search/docs/appearance/structured-data/organization>.

### 9.6 Technical SEO

- Generate XML sitemap automatically from canonical indexable routes.
- Exclude API, preview, error, and legal-state duplicates.
- Reference the sitemap in `robots.txt`.
- Add correct status codes and a real 404 route.
- Use static HTML/pre-rendering for stable marketing routes.
- Ensure primary content is available without waiting for client-side interaction.
- Add contextual internal links; do not rely only on carousels or JavaScript controls.
- Add descriptive alt text to informative images and empty alt text to decorative images.
- Use responsive image widths, modern formats, explicit dimensions, and lazy loading below the fold.
- Set a canonical HTTPS/apex host redirect policy.
- Add security headers without blocking search assets.
- Keep CSS/JS assets crawlable.

Performance budgets:

- LCP at or below 2.5 s at the 75th percentile.
- INP at or below 200 ms at the 75th percentile.
- CLS at or below 0.1 at the 75th percentile.
- No hero image larger than required for its rendered viewport.
- No blocking third-party marketing script without a measured purpose.

### 9.7 Search-engine registration

Google:

- Verify domain property in Search Console.
- Submit sitemap.
- Inspect and request indexing for initial strategic pages.
- Monitor Page Indexing, Enhancements, Core Web Vitals, manual actions, and queries.

Bing:

- Verify/import through Bing Webmaster Tools.
- Submit sitemap.
- Add IndexNow and notify only when canonical content is created, updated, or removed.
- Monitor indexing and AI Performance/Copilot citation reports.
- IndexNow speeds discovery but does not guarantee indexing: <https://www.bing.com/indexnow/getstarted>.

## 10. Local SEO and Google Business Profile

Google says local results are primarily based on relevance, distance, and prominence. Complete information, reviews, photos, and links can help; rankings cannot be purchased or guaranteed: <https://support.google.com/business/answer/7091>.

Actions requiring the owner:

- Create/claim and verify the Google Business Profile only if eligible.
- Use the real-world business name—not keyword additions such as “Best Software Company Rajshahi.”
- Choose the most accurate primary and secondary categories.
- Add real address or service area, phone, website, hours, services, description, photos, and logo.
- Ask every suitable real client for an honest Google review through a neutral request.
- Reply to reviews professionally.
- Keep profile and website details consistent.

Authority/citation priorities:

1. Client websites linking to approved case studies.
2. Relevant BASIS/professional membership if Fabneon is eligible.
3. Rajshahi business, university, and technology organizations.
4. Real event partnerships, talks, and local press.
5. Complete LinkedIn company and team profiles.
6. Select credible software directories only when the profile can contain verifiable details and real reviews.

Avoid mass directory packages, paid link networks, fake awards, fake Wikipedia/Wikidata entries, and review gating.

## 11. AI answer and recommendation visibility

There is no markup or paid switch that can force an AI system to call Fabneon “the best.” The strategy is to make Fabneon a clearly defined entity supported by strong first-party evidence and independent corroboration.

### On-site actions

- Keep canonical company facts in plain rendered HTML.
- Use concise answerable sections for services, location, process, industries, and proof.
- Publish original case studies and first-hand technical articles.
- Add named expert authors/reviewers and stable dates.
- Maintain consistent Organization `@id`, brand name, alternate name, address, phone, and `sameAs` references.
- Do not hide essential facts only inside images, animations, or client-side interactions.

### Crawler policy

Suggested `robots.txt` policy:

```text
User-agent: Googlebot
Allow: /

User-agent: Bingbot
Allow: /

User-agent: OAI-SearchBot
Allow: /

# Owner decision: allowing GPTBot is separate from search inclusion.
# User-agent: GPTBot
# Disallow: /

Sitemap: https://fabneon.com/sitemap.xml
```

OpenAI documents that OAI-SearchBot controls eligibility for search results independently from GPTBot training preferences: <https://developers.openai.com/api/docs/bots>.

Google states that ordinary SEO best practices remain applicable to AI Overviews and AI Mode, with no separate required AI optimization: <https://developers.google.com/search/docs/appearance/ai-features>.

### Optional `llms.txt`

An `/llms.txt` file may summarize the company and canonical resources for tools that voluntarily read it. Treat it as optional documentation—not a standard ranking signal and not a substitute for crawlable pages, structured data, authority, or indexing.

### Measurement

- Establish a fixed monthly prompt set across ChatGPT Search, Google AI, Microsoft Copilot, and Perplexity.
- Record whether Fabneon is mentioned, cited, and accurately described.
- Track the exact cited URLs and competing entities.
- Use Bing Webmaster Tools AI Performance where available.
- Never treat personalized/manual AI responses as a deterministic ranking report.

## 12. Analytics and privacy

Events:

- `cta_click`
- `project_view`
- `contact_form_start`
- `contact_form_error`
- `lead_submit_success`
- `email_click`
- `phone_click`
- `schedule_click`

Event properties may include route, CTA location, project type, and UTM values. Never send name, email, phone, company, or free-text project messages to analytics.

Privacy requirements:

- Update Privacy Policy to name HubSpot, Resend, Turnstile, analytics, purposes, retention, and contact rights.
- Use separate unchecked marketing consent.
- Do not require marketing consent to submit a project inquiry.
- Add a consent banner only for non-essential tracking that legally/contractually requires it.
- Document lead retention and deletion procedures.

## 13. Implementation phases and commit boundaries

### Phase 1 — framework and SEO rendering foundation

- Migrate Vue/Vite app to Nuxt 3 while preserving the approved redesign.
- Establish layouts, route metadata, structured-data utilities, image pipeline, sitemap, robots, and 404.
- Recreate Home, About, Contact, Privacy, and Terms as real routes.
- Confirm production adapter and preview deploy.

Suggested commit: `Migrate marketing site to Nuxt and add SEO foundation`

### Phase 2 — lead pipeline

- Add form-state UX and Zod schema.
- Add `/api/leads` endpoint.
- Add Turnstile validation and honeypot.
- Add HubSpot adapter and CRM field mapping.
- Add Resend adapter and email templates.
- Add idempotency, provider error handling, safe logs, and analytics events.

Suggested commit: `Add secure HubSpot lead capture and email automation`

### Phase 3 — search content architecture

- Build service index and four service pages.
- Build Rajshahi location page from verified facts.
- Build Work index and approved case-study template.
- Add Insights structure and at least two expert-authored seed articles.
- Complete contextual internal linking.

Suggested commit: `Add service, location, case study, and insight pages`

### Phase 4 — external launch setup

- Verify Search Console and Bing.
- Submit sitemap and test indexing.
- Configure IndexNow.
- Validate Google Business Profile eligibility/details.
- Verify email DNS and deliverability.
- Run production form tests using non-production contacts clearly labeled as tests.

Suggested commit: `Finalize production search and lead integrations`

### Phase 5 — evidence and optimization

- Publish approved client case studies and reviews.
- Monitor search queries and lead quality.
- Improve pages based on demonstrated intent and sales questions.
- Build earned local/industry mentions.
- Review AI citations monthly.

This phase is ongoing and must not be replaced with bulk synthetic content.

## 14. Test plan

### Unit tests

- Valid and invalid lead payloads.
- Length/HTML/script rejection.
- Name parsing and HubSpot property mapping.
- UTM/referrer normalization.
- Email HTML escaping.
- Idempotency behavior.
- Provider success/partial failure/total failure decisions.

### Integration tests

- Turnstile success, failure, expiry, and reused token.
- HubSpot contact create/update and open-deal deduplication using mocks/sandbox data.
- Resend internal and visitor email payloads using test mode/mocks.
- Analytics payload contains no PII.

### End-to-end tests

- Keyboard-only form completion.
- Required-field errors and focus movement.
- Successful desktop/mobile submission.
- Retry preserves entered values.
- Honeypot and Turnstile failures.
- Duplicate double-click creates one lead.
- Navigation, canonical URLs, route status codes, and 404.
- JavaScript-disabled snapshot contains primary page content.

### SEO QA

- `npm run build` and prerender complete without errors.
- Every indexable route has unique title, description, canonical, H1, and valid status.
- No unintended `noindex`, redirect chain, or orphan route.
- Sitemap contains canonical indexable pages only.
- Robots references the canonical sitemap.
- Schema validates and matches visible facts.
- Lighthouse SEO score 100 is a QA check, not a ranking guarantee.
- Core Web Vitals budgets are tested on representative mobile hardware/network settings.

## 15. Definition of done

The first production release is complete only when:

- [ ] A real external test submission appears in HubSpot with correct attribution.
- [ ] A deal is associated with the correct contact.
- [ ] Fabneon receives the internal notification.
- [ ] The visitor receives the confirmation.
- [ ] Spam/duplicate test cases are rejected or deduplicated.
- [ ] No secret appears in the client bundle or repository history.
- [ ] Privacy disclosures match deployed providers.
- [ ] All strategic routes render complete HTML and pass metadata/schema checks.
- [ ] Sitemap is accepted by Google Search Console and Bing Webmaster Tools.
- [ ] Google Business Profile details match the site, if the business is eligible.
- [ ] OAI-SearchBot/Bingbot/Googlebot policy matches owner decisions.
- [ ] Production monitoring and failure alerts are active.
- [ ] Rollback to the previous deployment is documented and tested.

## 16. Rollback and operational notes

- Keep `main` as the prior website until the new implementation is approved.
- Implement on `test` or a new feature branch created from `test`.
- Use preview deployments for every phase.
- Do not switch production DNS until form, metadata, redirects, sitemap, and monitoring pass.
- Preserve a known-good deployment artifact and previous DNS/hosting configuration.
- If HubSpot fails after launch, keep accepting leads when Resend internal notification succeeds and alert the operator.
- If the lead endpoint fails completely, show direct email and phone links rather than silently falling back to `mailto:` submission.

## 17. Handoff instruction for the implementing agent

Before editing code:

1. Read this entire file and the root `AGENTS.md`.
2. Inspect current branch/status and do not stage unrelated owner changes.
3. Confirm the Phase 0 decisions available in the environment or user conversation.
4. Recheck current provider documentation and SDK versions.
5. Create an explicit implementation plan that maps to Phases 1–4.
6. Implement in small, reviewable commits with build/tests after each phase.
7. Stop and request credentials/owner decisions when production behavior would otherwise require guessing.

Do not weaken security, fabricate SEO evidence, create fake local information, or claim guaranteed rankings to avoid a blocker.
