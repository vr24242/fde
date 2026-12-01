# DECISIONS

One line per decision the spec didn't make, with the reason.

- D-001 · 2026-12-01 · "FDE Network" is a working name. Rename in `src/lib/site.ts` once a name and domain clear.
- D-002 · 2026-12-01 · Fit labels (Strong / Good / Fair) are set by a person with a written reason, never by AI. Reason: the label is the product; trust depends on it.
- D-003 · 2026-12-01 · No public pricing. Company terms agreed in writing before any introduction; nothing charged before they meet someone. Needs Varun's decision on fee model before the first intro.
- D-004 · 2026-12-01 · Companies are never named on public role pages; a `companyLabel` stands in. Reason: protects companies hiring quietly.
- D-005 · 2026-12-01 · Engineer profiles private by default; `shareProfile` tick plus per-intro OK. Reason: engineers often apply while employed.
- D-006 · 2026-12-02 · No entrance animations on public pages. Reason: scroll-linked reveals left sections blank in some renders.
- D-007 · 2026-12-02 · Vercel runs `prisma db push` before each build, so tables follow the schema without anyone running commands. `db push` refuses data-losing changes (no `--accept-data-loss`), so a destructive change fails the build instead of dropping data. Database: Neon Postgres added through Vercel Storage (Mumbai).
