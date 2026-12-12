---
name: cleanup
description: Cleans up an existing codebase, or one path in it, so the code explains itself to the next reader, human or model, without changing what it does or how fast it runs. Deletes dead code, flags and dependencies, replaces hand-written logic with the standard library, removes comments the code already says or that have gone stale, and cuts tests that no plausible bug would fail. Reports lines, dependencies and test time before and after. Use for /cleanup, "clean up this codebase" or "clean up this module". Not for reviewing the current diff, which is /simplify.
disable-model-invocation: true
---

# Cleanup

An agent learns a codebase by reading it. Every line costs attention, and it takes every comment as true. So the goal is less to read and nothing that misleads: the same behavior at the same speed from less code. The measure is reading effort, not line count, so a shorter version only wins when it's as clear on the first pass.

## What stays fixed

- **Behavior.** Outputs, errors, the public API and data formats on disk and on the wire don't change. The project's checks pass before and after, and that is the proof.
- **Speed and memory.** Never add a clone, an allocation, a lock or dynamic dispatch to save lines. On a hot path, benchmark before and after or leave the code alone.
- **Bugs found on the way** get their own commit with a test, or go in the report. Mixed into a cleanup commit, nobody can tell the fix from the refactor.
- **Out of scope:** generated and vendored code, and formatting, which the formatter owns.

## Less code

Work in this order, because the earlier steps remove code the later ones would otherwise polish.

1. **Delete what nothing uses:** functions, types, flags, config options, feature gates, compatibility shims, dependencies, stale docs. A text search misses macros, serialization and other programs that read the same data, so say what you checked.
2. **Use what exists.** Replace hand-written logic with the standard library function or the helper already in the codebase that does the same thing.
3. **Remove layers used once:** a wrapper that only forwards, a trait with one implementation, an option that always has the same value.
4. **Condense what's left** only when the shorter form reads as easily. An iterator chain in place of a loop that builds a vector is a win. A nested one-liner the reader has to unpack is not.

Every change has to fit its surroundings: the idioms, error handling and structure the rest of the codebase uses. Shorter but foreign is not cleaner.

## Dependencies

A dependency is code someone has to read, build and trust, so it counts. Drop one when a few plain lines replace it, even if the project's own line count goes up. In Rust that covers thiserror and anyhow: a hand-written error enum with `Display`, `Error` and `From` impls replaces both. Keep a dependency that does something hard to get right, such as cryptography, parsing a real format, time zones or Unicode, because hand-written versions of those are where bugs come from.

## Names and comments

Nothing checks a comment, so it goes stale, and a stale comment sends the next agent the wrong way. A comment has to earn its place.

- **Rename or retype first.** If a comment explains what a name means or what a value may hold, put that in the name or the type and delete the comment.
- **Give each concept one name** that a text search finds. Avoid names assembled from strings or macros where a plain definition works.
- **Delete** comments that restate the code, describe history ("added for X", "used to be Y"), mark sections, or hold commented-out code. Git already has the history.
- **Keep** the why the code can't show: a `SAFETY:` note, an invariant no type holds, a link to the spec or bug behind a workaround, and public API docs trimmed to what the signature doesn't say.
- **A comment that contradicts the code** is a stale comment or a bug. Find out which before deleting it.

## Tests

A test stays only if a plausible bug would make it fail. The rest slow every run and every later change.

- **Delete** tests of the language, a library or a mock, tests of trivial accessors and constructors, and tests that assert internals and break on every refactor.
- **Merge** overlapping tests into one table-driven test. Many near-copies with different inputs are one test with a table.
- **Keep** regression tests for real bugs, and tests on parsing, boundaries, concurrency, serialization and money.
- **Prove a deletion** that isn't an obvious duplicate: break the code the test covers and run the suite. If another test fails, delete it. If only it fails, keep it. If nothing fails, it tested nothing: delete it and list the uncovered code in the report.
- **For speed, measure first.** List the slowest tests from the runner's timing output. The time is usually in a few of them: sleeps, real network or disk, and expensive setup repeated per test.

## Running it

1. **Baseline.** The scope is the path the user named, or the whole repository. Start from a clean tree. Run the project's checks and record lines of code (`tokei` or `cloc`, else `git ls-files | xargs wc -l`), the dependency count, the test count and the test time.
2. **One kind of change per commit,** in the order above: dead code, dependencies, simplification, comments, tests. Run the checks after each and commit only on green, so a bad change is one revert.
3. **Stop** when a pass finds nothing worth a commit.
4. **Report** the baseline numbers next to the final ones, the check output, each deleted test that needed the proof and what it showed, the bugs found, and what you left alone and why.
