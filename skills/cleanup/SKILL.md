---
name: cleanup
description: Cleans up an existing codebase, or one path in it, so the code explains itself, without changing what it does or how fast it runs. Deletes dead code and dependencies, uses the standard library over hand-written logic, removes comments the code already says or that have gone stale, and cuts tests no plausible bug would fail. Reports lines, dependencies and test time before and after. Use for /cleanup, "clean up this codebase" or "clean up this module". Not for reviewing the current diff, which is /simplify.
disable-model-invocation: true
---

# Cleanup

An agent learns a codebase by reading it. Every line costs attention and every comment is taken as true. Aim for less to read and nothing that misleads, with the same behavior at the same speed. The measure is reading effort, not line count.

## What stays fixed

- **Behavior:** outputs, errors, the public API and data formats. The project's checks pass before and after.
- **Speed and memory.** No added copy, allocation, lock or indirection to save lines. Benchmark a hot path before and after, or leave it.
- **Bugs found on the way** get their own commit with a test, or go in the report.
- **Untouched:** generated code, vendored code and formatting.

## Code

In this order, because the earlier steps remove what the later ones would polish.

1. **Delete what nothing uses:** functions, types, flags, options, shims, dependencies, stale docs. A text search misses generated code, serialization and other programs that read the same data, so say what you checked.
2. **Use what exists:** the standard library or a helper already in the codebase, in place of hand-written logic.
3. **Remove layers used once:** forwarding wrappers, interfaces with one implementation, options with one value.
4. **Condense** only when the shorter form reads as easily on the first pass.

Every change must fit the idioms of the codebase. Shorter but foreign isn't cleaner.

## Dependencies

Drop a dependency that a few plain lines replace, such as one that only saves boilerplate, even if the project's own line count rises. Keep what is hard to get right: cryptography, parsers for real formats, time zones, Unicode.

## Comments

- **Rename or retype first,** then delete the comment that explained the name or the value.
- **Delete** restatements of the code, history, section markers and commented-out code.
- **Keep** the why the code can't show: safety notes, invariants no type holds, the spec or bug behind a workaround, and public API docs beyond the signature.
- **A comment that contradicts the code** is stale or marks a bug. Find out which.

## Tests

A test stays only if a plausible bug would fail it.

- **Delete** tests of the language, a library or a mock, of trivial accessors, and of internals.
- **Merge** overlapping tests into one table-driven test.
- **Keep** regression tests, and tests of parsing, boundaries, concurrency, serialization and money.
- **Prove a deletion that isn't an obvious duplicate:** break the covered code and run the suite. Another test fails: delete. Only this one fails: keep. Nothing fails: delete, and report the uncovered code.
- **For speed, measure first.** The time is usually in a few tests: sleeps, real network or disk, repeated setup.

## Running it

1. **Baseline** on a clean tree: the checks, lines of code, dependency count, test count and test time. The scope is the path the user named, else the repository.
2. **One kind of change per commit,** in the order above, with the checks green before each.
3. **Stop** when a pass finds nothing worth a commit.
4. **Report** the numbers before and after, the check output, each proven test deletion, the bugs found, and what you left alone and why.
