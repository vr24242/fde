# SPEC NN — <feature name>

Copy this file to `specs/NN-name.md`. Fill it before any code. Varun approves in chat. Keep it to one page.

## Goal
One sentence: what can a person do after this ships that they could not before?

## Who and why
- User: host / brand / Bring Along admin
- Business reason: which metric in `WORKPLAN.md` does this move?

## Assumptions (Karpathy rule 1)
- A1:
- A2:
(If one is shaky, put it as a question to Varun instead.)

## Out of scope
- What this spec deliberately does not do.

## User flow
1.
2.
3.

## Data
- New or changed Prisma models and fields (applied with `db push`, never `migrate dev`)
- Zod contracts added in `src/contracts/`
- Event states touched in `src/domain/event-state.ts`

## Success criteria (Karpathy rule 4)
Each line must be checkable by running something.
- [ ] Criterion 1 -> verify: `command or click path`
- [ ] Criterion 2 -> verify:
- [ ] Criterion 3 -> verify:

## Edge cases that can really happen
- e.g. photo upload fails on a weak network
- e.g. host cancels after product is shipped

## Compliance and trust check
- [ ] Category allow-list respected
- [ ] ASCI disclosure step present where relevant
- [ ] No personal data collected beyond need
- [ ] Money handled only through the payment provider

## Manual vs automated
- What stays manual for now, and in which admin screen?

## Files likely touched
List them. If the PR touches others, explain why.

## Rollback
How to undo this if it misbehaves.
