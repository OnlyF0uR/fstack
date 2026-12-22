# fstack

A personal Claude Code plugin marketplace for working fast without code review. Two ideas carry it: the agent proves its own work before it says done, and the code is written so the next reader needs nothing but the code.

| Skill | Plugin | What it does |
|-------|--------|--------------|
| [four-mode](./skills/four-mode) | `fstack` | How to work: critical judgment, check output before "done", bugs fixed where they start, risky changes proven safe, and when to use subagents. Starts when you ask for four-mode. |
| [writing-code](./skills/writing-code) | `fstack` | How code should look, in any language: types first, the smallest change, few dependencies, post-quantum cryptography, handled errors, and tests a real bug would fail. Loads on its own when code is written. |
| [council](./skills/council) | `fstack-extras` | Up to five specialist subagents score an app, game, design or codebase from 1 to 7, Claude fixes what they find, and the affected specialists score it again. Starts when you type its command. |
| [cleanup](./skills/cleanup) | `fstack-extras` | Sweeps an existing codebase so the code explains itself: less code, fewer dependencies, comments and tests, at the same behavior and speed. |
| [reconsider](./skills/reconsider) | `fstack-extras` | Goes through an existing project again when a more capable model is out: replaces the design choices it can now clearly beat, proves each against the old version, and keeps the project's purpose, features and compatibility. |
| [web-design](./skills/web-design) | `fstack-extras` | Designs and builds sites, stores and panels. Asks a short brief, shows five clearly different directions in one file, builds the one you pick and checks it with screenshots. |
| [sharpen](./skills/sharpen) | `fstack-extras` | Rewrites a rough prompt into the one an expert in that field would have written, with where to start, which methods to use and what proves the result. Returns the prompt without doing the task. |
| [reframe](./skills/reframe) | `fstack-extras` | Teaches the expert words for what you are building: the terms that change what gets built, each with a checked source, what other fields solved it, what you left out, and your description restated in those terms. |

## Use

Say "use four-mode" or type `/fstack:four-mode` at the start of a session. writing-code loads on its own. Ask for a site, store or panel to get web-design. Type `/fstack-extras:council` for a scored review and `/fstack-extras:cleanup` to sweep a codebase. When a better model comes out, type `/fstack-extras:reconsider` in an older project to have its design choices improved. Before a large or vague task, type `/fstack-extras:sharpen` and your prompt to get a deeper one back, or `/fstack-extras:reframe` and a description to learn what the field calls it.

## Install

```text
/plugin marketplace add OnlyF0uR/fstack
/plugin install fstack@fstack
/plugin install fstack-extras@fstack
```

`fstack-extras` is optional. The plugins have no `version`, so installs track the latest commit. Update with `claude plugin marketplace update fstack && claude plugin update fstack@fstack`. To use one skill alone, copy its folder into `~/.claude/skills/`.

## Maintaining

[CLAUDE.md](./CLAUDE.md) says how to add a skill and which rules the skills follow. `node scripts/check.mjs` and `claude plugin validate .` must pass before a commit. CI and the Stop hook run the first.

## Credits

The ideas behind fstack come from [pstack](https://github.com/cursor/plugins/tree/main/pstack) by Lauren Tan, especially its rule that a change is done only with evidence. The text here is written from scratch for Claude Code and for a workflow without review.
