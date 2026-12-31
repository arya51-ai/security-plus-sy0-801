# What survives when the front desk loses power?

It's your first shift at Pine Lake Motel. Maya, the desk clerk, has saved a housekeeping list on the laptop. It says **Room 12: two towels**. A guest asks for one more. Maya changes `2` to `3` on screen. Before she can save, the laptop loses power.

**Predict:** When she opens the list again, will it say two or three? Assume this little editor has no automatic save or recovery feature.

## Follow one keystroke

A computer takes in information, follows instructions and produces a result. The same basic idea works for a phone, a laptop or the tablet on the housekeeping cart. These are all **devices**. Here's what the laptop did:

```text
keyboard: 3  →  editor changes its working copy  →  screen: 3
                           |
                         Save
                           ↓
                  file on the drive
```

The screen showed the new number. The change never made the trip down the arrow. The saved list still says **two**.

Think of a desk with a filing drawer. You can pencil a correction onto a working sheet without replacing the copy in the drawer.

1. **Hardware** is the physical equipment. The keyboard takes input, the processor carries out instructions, and the screen shows output.
2. **Working memory**, often called RAM, holds what the computer is using right now. Ordinary RAM loses its contents without power. That's what *volatile* means here.
3. **Storage**, such as the laptop's drive, holds saved work even when power is off. This is *nonvolatile*. A drive can still break, so saving once doesn't give you a spare copy.

## Who does what when Maya opens the list?

**Software** is the programs and related data that make the equipment useful. Two kinds of software are working together:

- The **operating system (OS)**, such as Windows or macOS, manages resources like memory, files and access to devices. Think of the person who keeps the filing drawer organized and hands out the right keys.
- An **application** or **app** does a particular job for the user. The text editor lets Maya change the list. A web browser lets her use the motel's booking site.

The **data** is the information that matters: the room number and the towel count. A **file** is a named collection of stored data. In `Housekeeping/Friday.txt`, `Housekeeping` is the folder, `Friday.txt` is the file, and `.txt` is a clue that it contains plain text.

**Try it:** Maya quits the editor after saving `3`. Did she delete the file? No. Closing the program ends that running copy of the editor. The saved file can be opened again, even in a different text editor.

## One laptop, two shifts

Ben takes over at noon. Should he keep working under Maya's name because it's the same laptop?

An **account** is a system's record for a user, with a name and associated access. Signing in starts a **session**, a period when the system treats actions as coming from that account. The laptop is shared; the staff accounts are individual. Maya signs out and Ben signs in as himself. Otherwise the record for a change Ben makes could say `maya`.

The laptop and the booking site can each have their own accounts. Opening the laptop doesn't automatically tell you what Ben may do on the site.

## Check your prediction

This time the laptop works but the internet is down. Maya can still open `Friday.txt` because it's stored **locally**, on this laptop, and she has access to it. Can Ben on a different tablet see her change just because she clicked Save?

No. In this example, nothing sent the file anywhere else. That's the clue to carry forward: **where is the copy you're looking at?** On an exam, don't assume that saving, sharing and backing up are the same operation.

## Sources

- [RFC 4949, glossary entries](../../source-material/primer/rfc4949.txt): hardware, software, application program, data and login.
- [NIST SP 800-86, PDF pp. 26–27, 49 and 56](../../source-material/d4/nist-86.txt): volatile data, file systems, memory and open files.
- [Professor Messer, AAA transcript, opening explanation through accounting](../../video-summaries/transcripts/04-authentication-authorization-and-accounting-comptia-security-sy0-801-v8-1-1.txt): user identity, access and sessions.
- [Security+ V8 objectives, §§1.1 and 4.2](../../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt): identity concepts and hardware, software and data assets.

## Your turn

[Try four questions](../../practice-questions/start-01-computers-and-files.md) · Next: [How does the laptop find the booking site?](start-02-network-addresses.md)
