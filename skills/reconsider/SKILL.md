---
name: reconsider
description: Goes through an existing project again with a more capable model and replaces the design choices it can now clearly beat, in code or anything else the project is made of. Finds the decision under each workaround, proves every change against the old version, and keeps the project's purpose, features and compatibility. Use for /reconsider, optionally followed by a path or an area. Not for removing dead code at the same design, which is /cleanup.
disable-model-invocation: true
---

# Reconsider

Whoever built this had less to work with: an earlier model, older tools or less time. Go through it again and replace the choices you can now clearly beat. It stays the same project, better at what it already does. The scope is the path or area the user named, else everything the project is made of, not only its code.

## What stays fixed

- **Purpose, features and character.** Someone who uses it today recognizes it tomorrow.
- **Compatibility:** public APIs, stored data, file formats, configuration. Existing users and data keep working with no manual step.
- **Choices that hold up.** Different isn't better, and "keep it" is a full answer.

Better results from an existing feature are the point, so they aren't a break. A new feature is, and so is different output that another program reads. An improvement that needs a break goes in the report as a proposal.

## Find

1. **Run it and read it** before judging any of it. The weakest choices are often in how the parts fit, which no single file shows. When it's too big to read whole, map the parts and how they connect, then take one part at a time through the steps below, starting with the one that holds the others back. Finish a part before the next, so stopping early still leaves a better project.
2. **Sketch it fresh,** as a comparison and not a rebuild. From what each main part has to do, note how you would build it today. Starting from the existing design and asking what to improve only finds polish.
3. **Where the two differ, find out why** in the history, docs and comments. A real constraint keeps the old choice. Test a recorded limit such as "not possible" or "too slow" again, because it may have been the author's limit and not the problem's. If it was, correct the note.
4. **Trace workarounds to their cause.** Several near each other usually come from one wrong decision. Replace that decision and they disappear.
5. **Rank** by how much better the project gets, against the risk. A few deep changes beat many small ones. Post the ranked list with the choices you keep, then start without waiting.

## Change

- **Name the gain first** and capture the old version without it: the failing input, the view or the benchmark you will use again afterwards. If the new version isn't clearly better there, revert it.
- **Go in steps that each work,** one decision per commit. A rewrite beside the old version loses behavior nobody wrote down.
- **Finish each one.** Remove the old way, its workarounds and its docs, because two designs side by side are worse than either.
- **Stop** when the next item wouldn't be clearly better.

## Report

For each change: the old choice, the new one and the before and after. Then what you kept and why, the parts you didn't get to, and the proposals that need the user's decision.
