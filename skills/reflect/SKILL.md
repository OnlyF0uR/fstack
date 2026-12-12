---
name: reflect
description: Reviews the current Claude Code session for lessons that should change a skill and sends each one to the skill that owns it. How to work goes to four-mode, how code should look goes to writing-code, and anything about one language, domain or tool goes to the skill that covers it. Shows the proposed edits for one approval, then applies them in each skill's source repository, runs that repository's checks and commits. Also says where a new skill should live. Use for /reflect, "reflect on this session", "capture what we learned" or "update the skills from this session".
disable-model-invocation: true
---

# Reflect

Turn what went wrong, or unexpectedly right, in this session into skill edits, so the next session starts corrected. A skill edit changes every later session that loads the skill, so propose first and apply only what the user approves.

A mistake that belongs to one project goes to `/fstack:correct` instead. The fix there is a lint, a type or a test, not skill text.

## 1. Gather the session

Work from the conversation. If it was compacted, or the user means an earlier session, read the transcript at `~/.claude/projects/<slug>/<session-id>.jsonl`. The slug is the working directory with each `/` and `.` replaced by `-`, and the newest file is the current session. Read only this project's folder, because the others hold private chats.

Pull out the user's own messages first:

```bash
jq -r 'select(.type == "user") | .message.content
  | if type == "string" then . else (map(select(.type == "text") | .text) | join("\n")) end
  | select(length > 0 and (startswith("<system-reminder>") | not))' TRANSCRIPT.jsonl
```

Then read around the turns that matter. Give a long transcript to a subagent that returns the candidate lessons with short quotes.

## 2. Find the lessons

Look for:

- **Corrections.** The user said no, undid a change or redirected the work.
- **Bad guidance.** A skill was wrong, outdated or missing a step.
- **Detours.** The agent retried a failing approach, or worked out a recipe it has needed before.
- **Unwritten wins.** A command, an order of steps or a check that worked and that no skill mentions.

Then drop:

- **One-offs.** A lesson has to change a decision in a future session.
- **Rules that existed and were ignored.** More text rarely fixes that. Find what buried, blurred or contradicted the rule and fix that.
- **Anything a check can enforce.** That's the correct skill's job.

## 3. Send each lesson to its owner

| The lesson is about | It goes to |
|---|---|
| This project only | Not reflect. The project's CLAUDE.md, or the correct skill. |
| How to work, in any project | The four-mode skill |
| How code should look, in any language | The writing-code skill |
| One language, domain or tool | The skill that covers it |
| A skill that should have triggered and didn't | That skill's `description` |
| A workflow that keeps coming back and no skill covers | A new skill. This is rare: propose it, but don't write it in this pass. |

- **Fix a skill at its source,** never with an override in another skill. An override leaves the source wrong for every other session.
- **Edit the source repository, not the installed copy.** `~/.claude/plugins/` is a cache that the next update overwrites. Use a local clone of the skill's repository. If there is none, clone it into a scratch directory. If that fails, write the change as a patch file and say where it is.
- **Read that repository's CLAUDE.md first** and follow it.
- **Update the copies.** Some skills copy rules from another file and name it in a `Source:` line. After editing a file, search for `Source:` lines that name it and update those copies in the same session.

### Where a new skill goes

A skill should load where it's needed and nowhere else.

| The skill is about | Where it goes |
|---|---|
| One project: its app, its data, its conventions | That project's `.claude/skills/<name>/`, committed with the code |
| Work done across projects | OnlyF0uR/fstack. The `fstack` plugin takes only what every session needs. Everything else goes in `fstack-extras`. |
| A domain that already has its own skill repository | That repository |
| An experiment that may not last | `~/.claude/skills/<name>/` until it has been used a few times, then one of the rows above |

Follow the target repository's CLAUDE.md for the steps.

## 4. Propose

For each lesson, draft the smallest edit that would change the decision:

- the repository and the file,
- the text before and after,
- the evidence, as a short quote or the moment in the session,
- what a future session would do differently.

Prefer fixing or deleting a wrong line to adding one. Every line of a skill costs context in each session that loads it, so write each rule in few words with its reason. Keep a rule language-neutral unless the skill is about one language, because an example in one language steers the model toward it.

Show all the proposals in one numbered message. Then ask once which to apply and whether to push. Wait for the answer, because one session can mislead and a bad edit spreads to every later session.

## 5. Apply

For each approved edit:

1. Make the edit in the source checkout.
2. Run the repository's checks, as its CLAUDE.md gives them. For OnlyF0uR/fstack that is `node scripts/check.mjs`.
3. Commit on the checkout's current branch, with a message that names the skill and the lesson.
4. Push if the user approved it. Otherwise list the commits that aren't pushed.

## 6. Reply

- **Applied.** The repository, the file and one line per edit, with its commit.
- **Sent elsewhere.** Lessons that went to the correct skill or to a project's CLAUDE.md.
- **Dropped.** One line each, with the reason.
