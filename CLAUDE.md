# CLAUDE.md — FDE Network

Read this file, then `PROGRESS.md` and `DECISIONS.md`, before coding.

## What it is
A curated network of forward-deployed engineers (FDEs) for funded startups, modelled on Rightfit: engineers are
vetted on **proof of work** (things they shipped for real customers), companies get a **shortlist with a fit label
and a written reason** for each engineer. Engineers are free; companies pay per engagement (terms agreed before any
introduction, never shown publicly yet). "FDE Network" is a working name (D-001).

## Who you work with
Varun is an ops-heavy, non-technical founder. Explain in plain language with analogies, and always say what to
click or run to check it works. Every PR starts with a click-through list (≤ 20 minutes).

## Stack (decided — do not suggest alternatives)
Next.js 16 App Router (cacheComponents) + React 19 + Tailwind 4 · TypeScript strict · Zod 4 for every boundary ·
Postgres via Prisma 7 (`@prisma/adapter-pg`, client in `src/generated/prisma`) · Vitest · Vercel `bom1` · Resend
for alert emails. Models if AI is ever added: **Haiku = classify/bulk, Sonnet = tools/reasoning.**

## Hard rules
- **Prisma: `pnpm db:push` (`prisma db push`) only. NEVER `prisma migrate dev`, never a `migrations/` folder.**
- Concierge first: matching, fit labels and shortlists are done by a person in `/admin`. **AI never sets a fit
  label, a status or anything a company or engineer sees without a person approving it.** No automation for a step
  until it has been done by hand 20 times.
- Honest claims only: no invented numbers, logos, testimonials or placements. Example figures are labelled as examples.
- Companies are never named publicly; roles show a `companyLabel` only.
- Engineer profiles are private unless `shareProfile` is true, and no intro goes out without the engineer's OK.
- Consent is stored with `CONSENT_VERSION`; bump it whenever `/privacy` changes.
- Every form uses one Zod schema in `src/contracts/`, shared by the browser and the API. Never log personal data.
- Admin is behind HTTP Basic auth twice: `src/proxy.ts` and `requireAdmin()` in every admin read and action.

## Method
One spec (`SPEC_TEMPLATE.md` → `specs/NN-name.md`) → Varun's OK → one branch → one PR. Before a PR:
`pnpm check && pnpm build`. Review your diff with `PR_REVIEW.md`. Rules in `KARPATHY_RULES.md`.
Update `PROGRESS.md` and `DECISIONS.md` at the end of every session.

## Commands
`pnpm dev` · `pnpm build` · `pnpm check` (typecheck + lint + tests) · `pnpm test` · `pnpm db:push`
