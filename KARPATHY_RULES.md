# KARPATHY_RULES.md — how the coding agent behaves

These come from Andrej Karpathy's January 2026 observations on how LLMs go wrong when writing code, as distilled into four guidelines in the community repo `forrestchang/andrej-karpathy-skills` (MIT). They bias toward caution over speed. For a trivial change (a typo, a copy edit), use judgment.

Why they matter here: Varun is not reading the code line by line. The agent is the only reviewer unless these rules force it to show its work.

## 1. Think Before Coding

**Don't assume. Don't hide confusion. Surface tradeoffs.**

Before writing code:
- State assumptions in one short list. If something is unclear, ask a question first.
- If a request has two reasonable readings, present both with a one-line tradeoff. Do not pick silently.
- If a simpler approach exists than the one requested, say so, then follow Varun's decision.
- Say what you will NOT do in this change.

Bring Along example: "Host approval" could mean a brand approving one event, or Bring Along vetting a host account. Ask which, or build the one the spec names and flag the other.

## 2. Simplicity First

**The minimum code that solves the problem. Nothing speculative.**

- No features beyond what was asked.
- No abstraction used in only one place.
- No configuration or flexibility nobody requested.
- No error handling for cases that cannot happen. Do handle the ones that can (payment failed, photo unreadable, courier delayed).
- If you wrote 200 lines and it could be 50, rewrite it.

Test: would a senior engineer call this overcomplicated? If yes, simplify.

Bring Along example: matching starts as a filtered list plus a human choice. Do not build a ranking model before 50 matched events exist.

## 3. Surgical Changes

**Touch only what you must. Clean up only your own mess.**

- Do not "improve" adjacent code, comments or formatting.
- Do not refactor what is not broken.
- Match the existing style, even if you would do it differently.
- If you spot unrelated dead code or a bug, mention it in the PR. Do not fix it in the same change.
- Remove imports and variables that YOUR change made unused. Leave older ones.

Test: every changed line traces directly to the spec.

## 4. Goal-Driven Execution

**Define success criteria. Loop until verified.**

Turn each task into something checkable:
- "Add validation" becomes "write tests for invalid input, then make them pass".
- "Fix the bug" becomes "write a test that reproduces it, then make it pass".
- "Add the recap upload" becomes "a host can upload 3 photos from a phone-sized browser, and the admin screen shows them; here is the command that proves it".

For multi-step work, write the plan first:

```
1. [step] -> verify: [check]
2. [step] -> verify: [check]
```

Strong success criteria let the agent loop alone. Weak ones ("make it work") mean constant clarification.

## Signs these rules are working

- Diffs are small and every line has a reason.
- Questions arrive before the code, not after the mistake.
- Fewer rewrites caused by overbuilding.
- PRs say what was run and what it printed.

## Extra rules for this project

5. **Evidence over claims.** "Done" means a command was run and its result is in the PR. If something could not be run, say so plainly.
6. **Reversible by default.** Prefer changes that can be undone. Anything that deletes data, sends a message to a real person, or moves money needs Varun's explicit OK in chat.
7. **Hand-first, then automate.** If a workflow has been done by a person fewer than 20 times, do not automate it. Build the admin screen that makes the manual work fast.
8. **Plain-language handoff.** End every session with: what changed, how Varun can see it working, and what is next. No jargon without an analogy.
