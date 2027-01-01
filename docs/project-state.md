# Security+ Study 1.1.0

## Done

- Every lesson has three flashcards, each with a second prompt for the same concept. The 55 comparisons ask for two answers before showing the difference between the cases.
- The review queue schedules misses, interleaves topics and uses mistakes and guesses from quizzes to choose new cards. The 106 acronyms can be practiced in either direction.
- Recall practice compares first attempts with delayed retests. It reports self-ratings separately from checked answers and compares response times only for correct, uninterrupted attempts on the same items.
- The offline React app includes 55 lesson drawings, explanations for all 567 questions and their wrong options, 12 field cases, 12 exam tasks and a timed mock with three hands-on tasks.
- The public build uses the checked-in study material. Desktop releases use the same `canvas.html` that runs in a browser.

## Verification

The [test commands](../app/README.md#checks) cover scheduling, content, upgrading older saves, restarting a round, a simulated two-day retest, mobile layouts and offline study. A simulated retest checks the calculations. It does not measure a learner's improvement.

The [release workflow](../.github/workflows/release.yml) checks the packed course and tag version before building Mac and Windows downloads.
