# Security+ Study

I built this to study for CompTIA Security+ SY0-801. It is an offline desktop app for Mac and Windows, with lessons, drills, flashcards, field cases, and a timed mock.

Download a build from the [latest release](https://github.com/arya51-ai/security-plus-sy0-801/releases/latest).

## Install

On a Mac, open the `.dmg` and drag Security+ Study into Applications. If macOS blocks the first launch, right-click the app and choose Open.

On Windows, run the installer or the portable `.exe`.

You can also clone the repo and open `canvas.html` in a browser.

## First session

Open the app and start the first lesson. You get two questions before the reading. Then a motel front desk loses power before a file is saved. Guess what happens, write the idea back in your own words, and try the questions. After each answer, mark whether you were sure or guessing.

If you already know the basics, take the diagnostic.

## Contents

The bank has 5 beginner lessons and 50 core topics covering all 27 objective groups. There are 515 practice questions with explanations, 150 flashcards, 12 field cases, and a 90-minute weighted mock.

Progress stays on the machine. A practice score is not a CompTIA score.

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

You need Node 22 or newer.

```bash
npm install --prefix desktop
npm --prefix desktop start
```

Mac: `npm --prefix desktop run dist:mac`

Windows: `npm --prefix desktop run dist:win`
