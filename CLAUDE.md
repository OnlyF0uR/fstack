# fstack: working in this repo

fstack is a Claude Code plugin marketplace for one person's way of working. The `fstack` plugin holds four-mode (how to work) and writing-code (what code should look like, in any language). The `fstack-extras` plugin holds council, cleanup, reconsider, web-design, sharpen and reframe. A skill never copies rules from another skill, because a copy drifts from its original.

## Layout

```
skills/<skill-name>/
  SKILL.md          # frontmatter (name, description, disable-model-invocation) + instructions
  references/       # optional: long material, linked from SKILL.md
  scripts/          # optional: tools the skill runs, which cost no context
.claude-plugin/marketplace.json  # every plugin, each listing its own skills
scripts/check.mjs   # validates skills, plugins and the README table
.claude/settings.json  # Stop hook that runs the check before Claude finishes a turn here
```

## Where a new skill goes

A skill should load where it's needed and nowhere else.

| The skill is about | Where it goes |
|---|---|
| One project | That project's `.claude/skills/<name>/`, committed with the code |
| Work done across projects | Here |
| A domain that already has its own skill repository | That repository |
| An experiment that may not last | `~/.claude/skills/<name>/` until it has been used a few times |

## Adding a skill

1. **Pick the plugin.** `fstack` takes only what every session needs, because it's installed everywhere and its descriptions cost every session. Everything else goes in `fstack-extras`.
2. **Create `skills/<name>/SKILL.md`.** The `name` equals the folder (kebab-case, at most 64 characters), and the `description` is at most 1024 characters with no angle brackets.
3. **Decide how it starts.** A skill the model should pick up on its own needs a description that lists the phrases the user types, and that description goes into every session. A skill the user only ever types as a command gets `disable-model-invocation: true`, so it never fires by surprise and costs no context until typed. Compare a new description with those of the other installed skills, because overlapping descriptions make the wrong skill fire.
4. **Add `"./skills/<name>"` to that plugin's `skills` list** in `.claude-plugin/marketplace.json`. Never leave a plugin with an empty `skills` list. Claude Code then loads every folder in `skills/`, so that plugin would install the core skills a second time.
5. **Add a row to the README table**, with the plugin in the second column.
6. **Run `node scripts/check.mjs`.** It fails on a skill that no plugin lists, a skill in two plugins, an empty plugin, a README row with the wrong plugin, and a file under a skill's `references/` that SKILL.md's links don't reach. The Stop hook runs the same check before Claude finishes a turn in this repo, so a skill can't be left half added.

## Rules

- **Work on `main`.** There are no long-lived branches. Commit small changes that pass the checks and push.
- **Run the checks before every commit.** `node scripts/check.mjs` (CI and the Stop hook run it too) and `claude plugin validate .`. A skill with broken frontmatter fails silently: it just never shows up.
- **No `plugin.json`.** The plugins are defined in `marketplace.json`, because one repository holds several plugins and each lists its own skills. A root `plugin.json` conflicts with those lists and the plugins fail to load. The check script fails if one appears.
- **No version on the plugin entries.** Installs track the latest commit, which suits a repo that changes often.
- **Self-contained skills.** A skill folder may be installed or uploaded on its own, so it never links to files outside itself. The check script enforces this.
- **Keep every skill short.** A skill's text loads into each session that uses it, so every line costs context. Write a rule in few words with its reason, cut anything the model would do anyway, and add no mode or option nobody uses. writing-code loads whenever code is written, so it stays under about 30 lines. four-mode holds only how to work. Rules about one language or domain belong in that skill, and rules about one project belong in that project.
- **No language-specific examples in a general skill.** An example in one language steers the model toward that language. Name the concept instead. Per-language recipes go in `references/`, which loads only when needed.
- **Explain why, briefly.** Give the reason with each rule instead of a bare MUST. The model applies a reason to cases the rule never names.
- **Write in your own words.** pstack inspired this repo and is credited in the README. Don't paste its text, because copied text brings its license and notice requirements with it.
