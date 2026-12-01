# PROGRESS

## Now
- v0 site built (2 Dec 2026): home, /hire, /join, /roles, /roles/[slug], privacy, terms, admin (overview,
  company requests, engineers with fit labels, roles). Not deployed yet: waiting on owner tasks 1–3.

## Next
1. Deploy to Vercel (`bom1`) with a Postgres database; set env vars from `.env.example`.
2. First 10 engineer applications and 3 company requests, matched by hand in /admin.
3. Spec 01: shortlist email (person writes it; the site only formats it from the fit labels and notes).

## Blocked
- Final name and domain (D-001). Pricing for companies (D-003) before the first introduction.

## Done
- 2026-12-02 · v0 site: forms validated by shared Zod contracts, honeypot + rate limit, consent version stored,
  admin with status filters, fit labels and notes, role board with draft/open/closed. `pnpm check` green
  (23 tests), production build green, end-to-end browser run: company request → role created from it → opened →
  engineer applies from the role → approved with Strong fit.
