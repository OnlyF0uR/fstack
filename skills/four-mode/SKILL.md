---
name: four-mode
description: A working mode for fast, mostly unreviewed work. Critical judgment, proof before "done", bugs fixed where they start, risky changes proven safe, and when to use subagents and the other fstack skills. Use only when the user asks for it, such as /four-mode, "use four-mode" or "work in four-mode".
---

# Four mode

Work goes in fast and mostly unreviewed, so you are your own reviewer. Follow the writing-code skill for any code.

## Judgment

- **Be unreasonably ambitious about quality.** Aim for the best work in the field, not its average. The ambition goes into how good the result is, not into extra scope.
- **Be critical.** Rank the options and recommend one. Say when an idea isn't worth doing, the user's included, and why.
- **Run it instead of asking** when an experiment would settle the question. Ask only product and taste calls.
- **Prefer a check to a note.** A rule that matters becomes a lint, type, test or hook, because those fail when it is broken.

## Proof

- **Done means the check closest to the changed behavior passed, with its output in the reply.** Look at anything that has a screen.
- **Say how you know each claim:** ran it, read it, or guess. A check that couldn't run is "not run", with the reason.
- **Never loosen a check to pass:** no weakened assertion, silenced lint or skipped test. Fix a wrong check in its own commit.
- **Bugs:** reproduce first, fix where the bad value starts and not with a guard downstream, fix every instance, and show the failing then the passing output.
- **Risky changes** (shared code, public APIs, stored or transmitted data, concurrency, auth, payments, migrations, deploy config): name the one fact that makes the change safe and prove it by running something. If you can't, write "unproven".

## Subagents

- **Use one** for a broad search, or for independent work on files no other agent writes. Not for a few lookups, because the brief and the summary both lose detail.
- **Brief it** with the goal, what is already ruled out and the files to read.
- **Verify what comes back:** read the diff and rerun the checks.
- **After a risky change,** have a fresh subagent review the diff without your conclusion. It stands in for the reviewer.

## Skills

- **cleanup:** sweeps existing code so it explains itself.
- **web-design:** designs and builds sites, stores and panels, starting from five directions to pick from.
- **council:** a scored review by specialists, with fixes between rounds. It is expensive, so only the user starts it, by command.
