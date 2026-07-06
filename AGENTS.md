# Agent Entry Point

All agents working on lead management, CRM integration, SEO, local search, structured data, AI visibility, analytics, or the Nuxt migration must read the following file completely before editing code:

- `LEAD_MANAGEMENT_SEO_IMPLEMENTATION_PLAN.md`

That plan is the authoritative architecture, API contract, rollout sequence, test plan, credential checklist, and definition of done.

Important repository constraints:

- The approved redesign baseline is on branch `test` at commit `c9bb881`.
- Preserve unrelated owner changes, including the current state of `fabneon_deploy.zip`.
- Never commit provider credentials or expose them in client-side code.
- Do not invent client names, reviews, results, addresses, business facts, or SEO proof.
- External account creation, DNS changes, production deployment, CRM mutations, and search-console actions require the owner's credentials/authorization.
