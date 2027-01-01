# Security+ Study

I built this to study for CompTIA Security+ SY0-801. It is an offline desktop app for Mac and Windows, with illustrated lessons, drills, flashcards, hands-on exam tasks, field cases, and a timed mock.

Download a build from the [latest release](https://github.com/arya51-ai/security-plus-sy0-801/releases/latest).

## Install

On a Mac, choose the `arm64.dmg` for Apple silicon or the other `.dmg` for Intel. Drag Security+ Study into Applications. The builds are unsigned.

On Windows, run the installer or the portable `.exe`.

You can also clone the repo and open `canvas.html` in a browser. It opens in dark mode, and the sun icon switches to light. The interface uses shadcn for the plain parts and Liquid Glass for the controls you press.

## First session

Open the app and start the first lesson. You get two questions before the reading. Then a motel front desk loses power before a file is saved. Guess what happens, write the idea back in your own words, and try the questions. Halfway through each lesson there is one quick question. When you get something right, say whether you knew it or guessed.

If you already know the basics, take the diagnostic. Open **Practice → Recall practice** to work on what you missed without answer choices. The desktop shortcut is `Cmd+5` on Mac or `Ctrl+5` on Windows.

## What to practice tomorrow

1. Start with **Review due**. The app mixes topics and schedules each item separately. On a new flashcard, *Again* brings it back in three minutes. *Good* brings it back in a day. Each rating shows the next interval.
2. Explain a flashcard before revealing the answer. Pick *Again* if you missed an important point. *Hard* means you got it right with effort. When the card returns, the same idea comes up in a different situation.
3. Try **What changed?** For example, a library can lose ten minutes of records and has ten minutes to reopen. Which limit is RPO and which is RTO? Type both answers, then check which clue mattered.
4. Try **Acronym sprint**. Read a definition and type the abbreviation. To practice the other direction, choose **Explain an acronym**.

### Is recall improving?

**Recall after 24 hours** compares your first answer with the latest scheduled retest of the same item after at least a day away. It separates checked answers from self-ratings. Quick retries help you practice but don't raise that percentage. Open a topic to see individual attempts and what is due next.

**Recall speed** compares median times on the same correct answers, separately for acronyms and pairs. It includes reading and typing. Interrupted attempts and immediate retries don't count. Speed earns no points.

## Contents

The bank has 5 beginner lessons and 50 core topics covering all 27 objective groups. It includes 567 questions, 165 flashcards with two prompts each, 55 two-case comparisons, 106 acronyms, 12 exam tasks, 12 field cases and a 90-minute weighted mock. Each multiple-choice question explains the right answer and every wrong option.

## How it knows what you need

Each topic uses your latest answer to each question. A right answer counts 1, a correct guess counts half, and a miss counts 0. A missed flashcard or comparison counts against the topic at half the weight of a question until you recall it on a delayed retest. A first success alone doesn't raise the rating.

After three distinct questions, a topic below 70% is weak, 70% to below 85% is getting there, and 85% or higher is strong.

Exam readiness combines those ratings, weighted like the exam. Endless practice uses them to pick your next question: open mistakes first, then weak topics, then new questions from lessons you have read.

My study targets are every core lesson read, 80% readiness, every exam task finished, and 80% on two timed mocks. These aren't CompTIA requirements.

Progress stays in the local app or browser profile. Upgrading in place keeps existing reviews and due dates. The new comparisons start with your first recorded answers. A practice score is not a CompTIA score.

## Exam weights

- General Security Concepts, 16%
- Threats, Vulnerabilities, and Attacks, 24%
- Security Architecture, 19%
- Security Operations, 27%
- Security Program Management and Oversight, 14%

## Notes

This is an independent study aid. CompTIA does not endorse it. The questions are original, and they are not live exam items.

Official objectives are on the [CompTIA Security+ V8](https://www.comptia.org/en-us/certifications/security/v8/) page. The passing score is 750 on a 100 to 900 scale.

See [Sources](SOURCES.md) for the public references.

## Build from source

Use Node 22.13 or newer. The public repository has everything needed to build the course.

```bash
npm ci --prefix tools
npm ci --prefix app
npm --prefix tools run build
npm ci --prefix desktop
npm --prefix desktop start
```

Mac: `npm --prefix desktop run dist:mac`

Windows: `npm --prefix desktop run dist:win`

See [app development and tests](app/README.md) for the offline browser checks and scheduling tests.
