---
name: reframe
description: Teaches the expert words for what the user is building. Lists the terms that would most change what gets built, each with a plain meaning and a checked source, shows which other fields solved the same problem, names what the description left out, and restates the description in those terms. Use for /reframe followed by a description.
disable-model-invocation: true
---

# Reframe

The text after the command describes something in everyday words. Teach the user what the field calls it, because a prompt with the right term gets the known solution instead of an invented one. Build nothing.

1. **Read their files and code** as well as their words, so every term points at something they have.
2. **Pick the problem.** When the description fits more than one known problem, name up to three, each with its term and the sign that tells it apart. Go on with the likeliest and say why.
3. **Terms.** Up to six, ordered by how much each changes what gets built, in at most three lines each: the term, its meaning in one plain sentence, the part of their description it names, and a link to a primary source that uses it that way, such as a project, a paper or official documentation.
4. **Other fields.** One or two that solved the same shape of problem under other names, with what carries over and where the comparison stops.
5. **Gaps.** What they didn't mention and will have to decide.
6. **Restate their description** in the new terms, in a code block they can send as a prompt. Keep its scope and add no tasks, because they asked for the words and not for a plan.

Open every link and confirm it uses the term that way. Drop a link you couldn't confirm and mark that term unchecked, because a wrong source teaches a wrong word with authority.
