# PROGRESS

## Now
- v0 site live at https://fde-network.vercel.app (2 Dec 2026). Repo github.com/vr24242/fde, Vercel project
  `fde-network` (Hobby, bom1), Neon Postgres `fde-network-db` (Singapore, free). Tables are created by
  `prisma db push` in the Vercel build (D-007). /admin uses ADMIN_PASSWORD set in Vercel.

## Next
1. Final name and domain; then set SITE_URL and CONTACT_EMAIL in Vercel.
2. First 10 engineer applications and 3 company requests, matched by hand in /admin.
3. Spec 01: shortlist email (person writes it; the site only formats it from the fit labels and notes).

## Blocked
- Final name and domain (D-001). Pricing for companies (D-003) before the first introduction.

## Done
- 2026-12-02 · v0 site: forms validated by shared Zod contracts, honeypot + rate limit, consent version stored,
  admin with status filters, fit labels and notes, role board with draft/open/closed. `pnpm check` green
  (23 tests), production build green, end-to-end browser run: company request → role created from it → opened →
  engineer applies from the role → approved with Strong fit.
