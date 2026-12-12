---
name: correct
description: Makes a mistake that agents keep repeating in a project hard or impossible to repeat. Finds the mistake class from the session and the git history, then fixes it at the strongest level that works. The levels, in order, are the design, types, a lint or script check whose error names the fix, a test, a Claude Code hook, and only last a written rule. Proves each new check fails on the real mistake and keeps a rule table in the project's CLAUDE.md. Use for /correct, "you keep doing X", "stop making this mistake" or "make sure agents never do Y again".
disable-model-invocation: true
---

# Correct

The user keeps correcting agents in this project for the same mistake. Change the project so the next agent can't make it.

The next agent sees only the files it opens, copies the nearest example and takes the shortest path that passes. A written rule doesn't stop it, because nothing fails when the rule is skipped. A private module, a type or a failing check does. So fix each mistake at the strongest level that works.

A mistake that comes from a skill's advice goes to `/fstack:reflect` instead.

## 1. Name the mistake

If the user named it, that is the evidence. Otherwise collect it from:

- corrections in this session,
- reverts and quick follow-up fixes in the history (`git log --oneline -i --grep=revert -50`),
- rules in the project's CLAUDE.md that keep getting broken,
- earlier sessions in `~/.claude/projects/<slug>/`, where the slug is the project path with each `/` and `.` replaced by `-`. Read this project's folder only, because the others hold private chats.

Group what you find into classes. A class counts once it has happened twice. Write each as: agents do X, they should do Y, seen at these commits or moments.

## 2. Fix it at the strongest level that works

Stop at the first level that can stop the mistake, and say why the levels above it can't. [references/enforcement.md](references/enforcement.md) has tested examples for levels 3 and 5.

1. **Design: the wrong thing can't be reached.** Make internals private. Give each job one supported way, and delete the old ways and the dead examples an agent would copy. Generate lists that are kept in sync by hand from one source.
2. **Types: the wrong state can't be written.** Distinct types for ids and units, closed sets of variants instead of flags, constructors that validate, and the compiler's strict options.
3. **A check whose error names the fix.** A lint rule with a message, or a short script that prints the file and what to use instead, run the same way locally and in CI. The message matters most: the agent reads it and fixes the code without another round. If the pattern is already common, fail only on new occurrences, with an allowlist that shrinks over time.
4. **A test that fails when the behavior breaks.** Also fix or delete tests that pass with the behavior broken.
5. **A Claude Code hook,** for mistakes in what the agent does and not in the code: the wrong command, an edit to generated files, a skipped step. A `PreToolUse` hook in `.claude/settings.json` reads the tool call as JSON on stdin, and exit code 2 blocks it and sends stderr to the agent. A `Stop` hook that exits with 2 sends the agent back to work. Hooks run on every matching call, so keep them fast.
6. **A written rule in the project's CLAUDE.md,** only for judgment calls nothing above can check.

## 3. Prove the check works

A check you never saw fail is a guess. For each new check:

1. Bring back the real mistake as a scratch change.
2. Run the check. It must fail with a message that names the fix.
3. Undo the scratch change and confirm the check passes.

Put both outputs in the reply. Add the check to CI when the project has CI. Allow an exception only on the line that needs it, with a reason the next reader can judge.

## 4. Commit and record

Make one commit per class, named after the class and the level.

Keep a table in the project's CLAUDE.md that pairs each rule with what enforces it:

```markdown
## Rules and what enforces them

| Rule | Enforced by |
|---|---|
| Read the time through the injected clock | lint rule (path to its config) |
| Never edit files under `src/generated/` | PreToolUse hook (.claude/hooks/no-generated.sh) |
| One query per page, not one per row | written rule only |
```

When a "written rule only" row gets corrected again, move it up a level in the same change. Remove a row once the design makes the mistake impossible.

## Reply

For each class: the evidence, the level you picked and why the higher levels don't work, the check's failing and passing output, and the commit.
