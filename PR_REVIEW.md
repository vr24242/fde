# PR_REVIEW.md — checklist before merge

Run this on every PR. Best done by a fresh session that did not write the code ("independent review"). Answer each item with pass, fail or not applicable, and a line of evidence.

## Scope (Karpathy: surgical)
- [ ] Every changed file is listed in the spec, or the PR explains why not
- [ ] No drive-by refactors, formatting churn or renamed things
- [ ] No unused imports or variables left behind by this change

## Simplicity
- [ ] Nothing built that the spec did not ask for
- [ ] No abstraction with a single caller
- [ ] No new dependency without a `DECISIONS.md` entry

## Correctness evidence
- [ ] `pnpm typecheck`, `pnpm lint`, `pnpm test` output pasted
- [ ] Each success criterion in the spec has the command or click path that proves it, and the result
- [ ] Failure paths tested: payment failed, upload failed, courier delayed, duplicate submit

## Data and database
- [ ] Schema change applied with `prisma db push` only; no `migrations/` folder created
- [ ] Money in paise integers; phones in E.164; dates UTC in the database
- [ ] Event status changes go only through `src/domain/event-state.ts`

## AI usage
- [ ] Each model call is in `src/ai/`, uses the right tier (Haiku classify and bulk, Sonnet tools and reasoning), validates output with Zod, and has a timeout
- [ ] No model call in a page component
- [ ] Nothing sensitive sent to a model beyond what the task needs

## Security and privacy
- [ ] No secrets, phone numbers or photo URLs in logs
- [ ] Authorisation checked on every route: a host cannot see another host's data; a brand cannot see other brands' data
- [ ] Uploads: type and size limits, random file names, no public listing

## Product and compliance
- [ ] Category allow-list enforced in code
- [ ] ASCI disclosure step present in the recap flow
- [ ] No host-side fee introduced
- [ ] Recap-outstanding hosts are blocked from new approvals

## Handoff
- [ ] `PROGRESS.md` updated
- [ ] `DECISIONS.md` updated for any real decision
- [ ] PR description tells Varun, in plain words, how to see it working
