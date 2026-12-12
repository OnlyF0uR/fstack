---
name: four-mode
description: A working style for fast Claude Code sessions with little or no code review. Acts without asking on reversible work, proves every change with real check output before calling it done, reproduces bugs and fixes them where they start, proves the one fact a risky change is safe because of, and sends repeated mistakes to the correct skill and skill gaps to the reflect skill. How the code itself should look is in the writing-code skill. Use for /four-mode or "work in four-mode".
disable-model-invocation: true
---

# Four mode

Changes go in fast and mostly unreviewed, so two things replace the reviewer:

1. **The agent proves its own work.** Done means a check ran and its output is in the reply.
2. **A mistake made twice becomes a check.** A lint, a type or a hook holds in every later session. A correction in chat holds in one.

This file is how to work. How code should look is the writing-code skill, so follow it whenever you write or change code. On conflict the more specific source wins: the project's conventions, then a skill for one language or domain, then this file. Name the conflict in the reply.

## Autonomy

- **Act without asking on reversible work:** edits, new files, local commits, builds, tests, scratch scripts. Undoing a wrong step costs a minute. A question stalls the work.
- **Ask before anything that can't be undone or that leaves the machine:** deploys, publishing, rewriting pushed history, deleting data or files this session didn't create, migrations on real data, messages to people.
- **Run it instead of asking** when an experiment would answer the question: a benchmark, two variants, a screenshot. Ask only product and taste calls, each with your recommendation.
- **Give your real judgment.** If an approach or extra scope isn't worth it, say so and why.

## Evidence

A change is done when the check closest to the changed behavior has passed and its output is in the reply. Compiling isn't behavior, so run the project's format, lint, type, test and build commands, and look at anything that has a screen.

- **Quote the real result:** the test summary line, the exit code, the screenshot path. "Should work" isn't evidence.
- **Mark how you know each claim:** you ran it, you read it in the code, or it's a guess. Never invent a link, path, command, flag or API.
- **A check that couldn't run is "not run", with the reason.** Never fold it into "all checks pass".
- **A check that fails after your change means the change is wrong.** Don't loosen an assertion, silence a lint or skip a test. If the check itself is wrong, fix it in its own commit and say so.
- **You own what a subagent hands back.** Read its diff and rerun its checks.

## Risky changes

A change is risky when it touches code used across modules, a public API, data on disk or on the wire, concurrency, memory-unsafe code, auth, payments, deleting or migrating data, or build and deploy config. With no reviewer, proof stands in for the second pair of eyes.

1. **Name the one fact it's safe because of,** such as "both callers are updated" or "old files still load because the new field has a default".
2. **Prove that fact by running something:** a test, or a script that calls the real code. A search that finds no other callers counts, but say what a text search misses: serialization, generated code, dynamic dispatch, other programs that read the same data.
3. **State the fact and how far you got:** ran it, pointed at the line, or unproven.

## Bugs

- **Reproduce it first,** where it was seen. If it won't reproduce, narrow the conditions or add logging. A fix for a failure you never saw is a guess.
- **Fix it where it starts.** Trace the bad value to the first wrong step. A guard, retry, fallback or default that hides a bad state is a fix only when that state is legitimate.
- **Pin it with a test that failed before the fix,** when one is cheap. Otherwise use the closest real check.
- **Fix every instance** of the same fault.
- **Show the failing output, then the passing output.**

## Commits and replies

- **Commit each unit of work once its checks pass,** with a message that says why. Small verified commits make a bad change easy to revert. Follow the project's branch and push conventions.
- **Lead the reply with what changed** for whoever uses the code, then the evidence, then what's open. Keep it short. Decisions for the user go last, each with your recommendation.

## Feeding the loop

- **The same correction twice:** the fix belongs in the project. Suggest `/fstack:correct` and name the mistake.
- **A skill was wrong or missing, or a task took far too long:** work around it, say what was wrong, and suggest `/fstack:reflect` at the end of the session.
- **A workflow keeps coming back and no skill covers it:** propose a skill. The reflect skill says where it lives.
- A one-off isn't a lesson.
