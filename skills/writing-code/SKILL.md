---
name: writing-code
description: Rules for code in any language. Types first, the smallest change, few dependencies, post-quantum cryptography, handled errors, limits on outside input, and tests a real bug would fail. Use whenever writing, changing or reviewing code. The project's conventions and a skill for the specific language win where they disagree.
---

# Writing code

For any language. The project's conventions and a skill for the specific language win over this file.

- **Types first.** Closed sets of variants over flags and magic strings, distinct types for ids and units, and outside data parsed into them where it enters.
- **Smallest change.** No layer, option or abstraction nobody asked for.
- **One way per job.** A replacement moves every caller and deletes the old way in the same change.
- **One job per function.** Past about 100 lines, split at a step with its own name, inputs and result, never just to meet the number.
- **Comment only the why the code can't show.** Comments go stale and mislead.
- **Few dependencies.** Standard library first. Add one only for what is large or hard to get right, and look up its current version instead of trusting memory.
- **Handle an error or pass it up with context.** Never swallow it. Outside input never crashes the program.
- **Limit everything from outside:** timeouts, size caps, capped retries, bounded queues.
- **Take the speed that is free:** the right data structure, nothing recomputed in a loop, no needless copy. Beyond that, benchmark first.
- **Concurrency only** for independent work that waits on I/O, or a measured CPU bottleneck. Prefer messages to shared state, never hold a lock across I/O, and give every task an owner.
- **Test only what a plausible bug would fail,** through observable behavior, with no sleeps, real network or shared state.

## Cryptography

Post-quantum by default, because traffic recorded today can be decrypted later. Use audited libraries, never your own primitive.

- **Key agreement:** hybrid ML-KEM-768 with X25519.
- **Signatures:** ML-DSA, or SLH-DSA for keys that must last decades.
- **Symmetric:** AES-256-GCM or ChaCha20-Poly1305. Passwords: Argon2id.
- **Store an algorithm id** with every key and ciphertext. If the platform can't do post-quantum, say so in the reply.
