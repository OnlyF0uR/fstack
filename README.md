# fstack

A personal Claude Code plugin marketplace for working fast without code review. Two ideas carry it: the agent proves its own work before it says done, and a mistake made twice becomes a check.

| Skill | Plugin | What it does |
|-------|--------|--------------|
| [four-mode](./skills/four-mode) | `fstack` | How to work. Acts without asking on reversible work, counts a change as done only with check output in the reply, reproduces bugs and fixes them where they start, and proves the one fact a risky change is safe because of. |
| [writing-code](./skills/writing-code) | `fstack` | How code should look, in any language: types before logic, the smallest change, few dependencies, post-quantum cryptography, handled errors, limits on outside input, and tests a real bug would fail. Loads on its own when code is written. |
| [reflect](./skills/reflect) | `fstack` | Turns a session's lessons into edits to the skill that owns each one, after one approval. Also says where a new skill should live. |
| [correct](./skills/correct) | `fstack` | Turns a mistake agents keep repeating in a project into a check: the design, types, a lint, a test, a hook, and a written rule only last. |
| [council](./skills/council) | `fstack-extras` | Specialist subagents score an app, game, design or codebase from 1 to 7, Claude fixes what they find, and fresh specialists score it again. Starts when you ask for the council. |
| [cleanup](./skills/cleanup) | `fstack-extras` | Sweeps an existing codebase so the code explains itself: less code, fewer dependencies, comments and tests, at the same behavior and speed. |

## Use

1. Start a session with `/fstack:four-mode`. writing-code loads on its own.
2. When you correct the agent twice for the same thing, run `/fstack:correct`.
3. When a skill was wrong or a session dragged, run `/fstack:reflect` at the end.

four-mode, reflect, correct and cleanup run only when you type them.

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

The ideas behind fstack come from [pstack](https://github.com/cursor/plugins/tree/main/pstack) by Lauren Tan, especially its reflect and correct skills and its rule that a change is done only with evidence. The text here is written from scratch for Claude Code and for a workflow without review.
