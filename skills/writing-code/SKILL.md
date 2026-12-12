---
name: writing-code
description: Rules for code in any language, covering how it is shaped, sized, secured and tested. Data shapes before logic, the smallest change that solves the problem, the standard library before a new dependency, post-quantum cryptography from audited libraries, errors handled where they happen, limits on everything that comes from outside, speed that costs nothing by default, and concurrency only where the work calls for it. Use whenever writing, changing or reviewing code, such as implementing a feature, fixing a bug, refactoring, adding a dependency, or touching cryptography, error handling, performance or concurrency. The project's own conventions and a skill for the specific language win where they disagree.
---

# Writing code

Code here is mostly written and read by agents, and often nobody reviews it. So it has to be plain enough to check by reading and strict enough to fail loudly. These rules hold in any language. The project's conventions (its CLAUDE.md and the code already there) win over them, and so does a skill for the specific language, because the nearer source knows more. Name the conflict in the reply.

## Shape

- **Name the data before the logic.** Choose the types first and much of the code follows. Use a closed set of variants in place of boolean flags and magic strings, a distinct type in place of a bare number or string for an id, amount or unit, and make a bad state impossible to build instead of checking for it later.
- **Parse at the edge.** Turn outside data (requests, files, environment, user input) into those types where it enters, so everything inside can trust what it holds.
- **Make the smallest change that solves the problem.** No layers, options or abstractions nobody asked for, because each one is code someone has to read later.
- **Keep one way to do each thing.** When a new way replaces an old one, move every caller over and delete the old one in the same change. A compatibility shim is only worth it for an API other people depend on.
- **Match the code around you**: its naming, error handling and structure.

## Size and names

- **A function does one thing and its name says what.** Past about 100 lines it is usually doing several, so split it where a step has its own name, inputs and result. Never split just to meet the number: a helper called once that only moves lines makes the reader jump for nothing.
- **Return early** on the cases that end the function, so the main path isn't nested.
- **A file holds one subject.** An agent reads whole files, so a file that mixes subjects costs context on every task that touches it.
- **Give each concept one name** that a text search finds, and use that name everywhere.
- **Comment only the why the code can't show.** Nothing checks a comment, so it goes stale and misleads the next reader.

## Dependencies

- **Standard library first, then what the project already has.** Add a dependency only for something large or hard to get right: cryptography, parsers for real formats, time zones, Unicode, database drivers, protocols. If a few plain lines replace it, as with a package that only saves error or builder boilerplate, write the lines. Every dependency is code to build, audit and trust, and one more way in for a supply-chain attack.
- **Before adding one,** check that it is maintained and widely used, and look up its current version and API. What you remember of a library is often a version behind. Commit the lockfile.

## Security and cryptography

- **Never write a cryptographic primitive or protocol.** Use an audited library or the platform's own.
- **Post-quantum by default.** Traffic recorded today can be decrypted once a large quantum computer exists, so anything that has to stay secret needs it now.
  - Key agreement: hybrid ML-KEM-768 with X25519 (in TLS 1.3, the `X25519MLKEM768` group). The hybrid holds as long as either half holds. Never RSA or elliptic-curve Diffie-Hellman alone.
  - Signatures: ML-DSA, or SLH-DSA for keys that must last decades, such as firmware and root signing. Pair with Ed25519 where the format allows two.
  - Symmetric: AES-256-GCM or ChaCha20-Poly1305 with 256-bit keys, SHA-256 or wider, and Argon2id for passwords.
  - Store an algorithm identifier with every key, ciphertext and signature, so the algorithm can be replaced later.
  - Where a platform, protocol or library can't do post-quantum yet, use its strongest classical option and say so in the reply. A known gap can be closed. A silent one can't.
- **Keys, tokens and unguessable ids** come from the operating system's secure random generator.
- **Secrets never appear** in code, logs, error messages or the repository. Read them from the environment or a secret store.
- **Never build a query, command, path or markup by joining in outside input.** Use the parameterized API.

## Robustness

- **Handle an error where something can be done about it,** or pass it up with what was being attempted. Never swallow one, and never log one and carry on in a bad state.
- **Outside input must not crash the program.** No panic, uncaught exception or assertion on data that came from outside.
- **Put a limit on everything from outside:** a timeout on every network call, a maximum size on input, a cap and backoff on retries, a bound on queues and caches. Anything unbounded is an outage waiting for a large input.
- **Release what you acquire** (files, connections, locks) on every path, with the language's scoped cleanup.
- **Anything that can run twice must be safe to run twice:** retried requests, queue messages, migrations.

## Speed

- **Take the speed that is free:** the right data structure and algorithm for the size, nothing recomputed inside a loop, no copy or allocation where a reference does, one query for a list instead of one per item, and streaming large data instead of loading it whole.
- **Beyond that, measure first.** An optimization that costs clarity needs a benchmark that shows the gain.

## Concurrency

- **Use it when the work is independent and waits on I/O,** or when CPU-bound work has been measured as the bottleneck. Otherwise stay sequential, because concurrency bugs are the hardest to reproduce.
- **Pass messages or immutable data** before sharing mutable state. Where state is shared, give it one owner or one lock, and keep the locked section small.
- **Never hold a lock across I/O or a suspension point.**
- **Bound the parallelism,** and give every task an owner that waits for it, handles its error and can cancel it. Nothing is started and forgotten.

## Tests

- **Test what users can observe.** A test should fail when the behavior breaks and keep passing when only the internals change.
- **Write a test only where a plausible bug would fail it:** parsing, boundaries, error paths, concurrency, serialization, money, and every bug that gets fixed. Not accessors, not the library, not a mock.
- **Keep tests fast and deterministic:** no sleeps, real network, wall clock or state shared between tests. A slow or flaky suite stops being run.
