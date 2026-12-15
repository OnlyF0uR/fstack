---
name: sharpen
description: Rewrites a rough prompt into the one an expert in that field would have written, and returns it without doing the task. The rewrite says where the work starts, which methods to use and what proves the result. Use for /sharpen followed by the prompt.
disable-model-invocation: true
---

# Sharpen

The text after the command is a rough prompt. Return a better prompt for the same task and stop there, because the user wants to read and edit it before anything runs.

1. **Read what the prompt is about,** the code, files or data, so the rewrite names real paths, tools and checks.
2. **Find what an expert in this field would do that the prompt didn't ask for:**
   - the raw material they would start from, such as the code, the data or the logs, and not a summary of it
   - the methods and tools they would use
   - the evidence, beyond the author's word, that would show the result is right
3. **Rewrite the prompt to ask for that.**
   - Keep the user's goal and scope. Add depth, not features.
   - A choice an experiment can settle gets settled by running it, with a recommendation from the result. Product and taste choices stay questions for the user.

Reply with the prompt in one code block, then at most three lines on what you added, so the user can cut what they don't want. Return a prompt that is already precise unchanged and say so, because padding it only slows the task.
