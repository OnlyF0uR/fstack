---
name: writing-code
description: Rules for code in any language. Types before logic, the smallest change, the standard library before a new dependency, post-quantum cryptography from audited libraries, handled errors, limits on everything from outside, free speed by default, concurrency only where the work calls for it, and tests a real bug would fail. Use whenever writing, changing or reviewing code, such as implementing a feature, fixing a bug, refactoring, adding a dependency, or touching cryptography, error handling, performance or concurrency. The project's conventions and a skill for the specific language win where they disagree.
---

# Writing code

For any language. Agents write and read this code and often nobody reviews it, so it must be plain enough to check by reading and strict enough to fail loudly. The project's conventions and a skill for the specific language override this file. Name the conflict in the reply.

## Shape

- **Types before logic.** Closed sets of variants instead of flags and magic strings, distinct types for ids, amounts and units, and bad states that can't be built.
- **Parse at the edge.** Convert outside data into those types where it enters, so the code inside can trust it.
- **Smallest change that solves the problem.** No layer, option or abstraction nobody asked for.
- **One way to do each thing.** A replacement moves every caller and deletes the old way in the same change. Keep a shim only for an API other people depend on.
- **Match the surrounding code:** its naming, error handling and structure.

## Size and names

- **One job per function, named for that job.** Past about 100 lines, split at a step that has its own name, inputs and result. Never split only to meet the number.
- **Return early,** so the main path isn't nested.
- **One subject per file.** Agents read whole files, so a mixed file costs context on every task.
- **One searchable name per concept,** used everywhere.
- **Comment only the why the code can't show.** Nothing checks a comment, so it goes stale and misleads.

## Dependencies

- **Standard library first, then what the project already has.** Add a dependency only for something large or hard to get right: cryptography, parsers for real formats, time zones, Unicode, drivers, protocols. If a few plain lines replace it, write them. Each dependency is code to build, audit and trust.
- **Before adding one,** confirm it is maintained and widely used, look up its current version and API instead of trusting memory, and commit the lockfile.

## Security

- **Never write a cryptographic primitive or protocol.** Use an audited library or the platform's own.
- **Post-quantum by default,** because traffic recorded today can be decrypted later.
  - Key agreement: hybrid ML-KEM-768 with X25519. Never RSA or elliptic-curve Diffie-Hellman alone.
  - Signatures: ML-DSA, or SLH-DSA for keys that must last decades. Add Ed25519 where the format allows two.
  - Symmetric: AES-256-GCM or ChaCha20-Poly1305, SHA-256 or wider, Argon2id for passwords.
  - Store an algorithm id with every key, ciphertext and signature, so it can be replaced.
  - Where the platform or protocol can't do post-quantum yet, use its strongest option and say so in the reply.
- **Keys, tokens and unguessable ids** come from the operating system's secure random generator.
- **No secrets** in code, logs, error messages or the repository.
- **Never join outside input into a query, command, path or markup.** Use the parameterized API.

## Robustness

- **Handle an error where something can be done about it, or pass it up with context.** Never swallow it, and never log it and continue in a bad state.
- **Outside input never crashes the program.**
- **Limit everything from outside:** a timeout on network calls, a size cap on input, capped retries with backoff, bounded queues and caches.
- **Release what you acquire** on every path, with scoped cleanup.
- **Whatever can run twice is safe to run twice:** retries, queue messages, migrations.

## Speed

- **Take the speed that is free:** the right data structure and algorithm, nothing recomputed in a loop, no needless copy or allocation, one query instead of one per item, streaming for large data.
- **Beyond that, measure first.** An optimization that costs clarity needs a benchmark.

## Concurrency

- **Only for independent work that waits on I/O, or CPU work measured as the bottleneck.** Concurrency bugs are the hardest to reproduce.
- **Messages or immutable data before shared mutable state.** Shared state gets one owner or one lock, held briefly and never across I/O or a suspension point.
- **Bound the parallelism.** Every task has an owner that waits for it, handles its error and can cancel it.

## Tests

- **Test observable behavior.** A test fails when the behavior breaks and passes when only the internals change.
- **Only where a plausible bug would fail it:** parsing, boundaries, error paths, concurrency, serialization, money, and every fixed bug. Not accessors, libraries or mocks.
- **Fast and deterministic:** no sleeps, real network, wall clock or state shared between tests.
