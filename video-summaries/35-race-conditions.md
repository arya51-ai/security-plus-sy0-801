# Race Conditions

- **Video:** [Race Conditions - CompTIA Security+ SY0-801 V8 - 2.4](https://www.youtube.com/watch?v=RPTUj7PVCQA)
- **Channel:** Professor Messer
- **Domain / objective:** 2.0 Threats, Vulnerabilities, and Attacks / 2.4
- **Tied notes:**
  - [Race Conditions](../study-notes/02-threats-vulnerabilities-and-attacks/vulnerabilities/race-conditions.md)
  - [Vulnerabilities and Attack Surfaces](../study-notes/02-threats-vulnerabilities-and-attacks/vulnerabilities-and-attack-surfaces.md)
- **Practice:** [Race condition questions](../practice-questions/35-race-conditions.md)

## What the video covers

Modern operating systems run many processes at once. Related or independent, those processes see information that can change quickly. A value that was true at one moment may be different a moment later.

Everyday races: two people withdraw from the same bank account at two ATMs at the same time; two people click the same concert seat at the same time.

The technical name used here is a **time-of-check to time-of-use (TOCTOU)** attack. A check is performed, then an action uses the check result. By the time the action runs, the original information may have changed.

Worked bank example: deposits post immediately; withdrawals do not. Two users each try to move $50 from account A to account B. Both start by seeing A = $100 and B = $100. User 1 deposits $50 to B (B = $150). User 2 deposits $50 to B (B = $200). User 1 withdraws $50 from A. Withdrawals are not posted immediately, so when user 2 withdraws $50 from A, A still appears to hold $100. The result is A = $50 and B = $200. Only $200 was in play at the start. The stale withdrawal check created an extra $50.

**Mars Rover Spirit (2004):** the rover was built to reboot automatically when it hit a problem. A file-system issue caused a reboot, which hit the same file-system problem again, producing a boot loop. Controllers recognized a race condition, put the rover in safe mode, fixed the file system, and then rebooted normally.

**CVE-2026-33825:** a Windows race condition let a normal user escalate to system access. The flaw involved file locks and path redirects. A patch resolved it and prevented the race from occurring again.

## Exam traps

- TOCTOU is the exam name for this race: check, then use, after the checked value may have changed.
- Concurrent use of shared state (balance, seat, file) is the setup.
- The bank example depends on deposits posting immediately and withdrawals not posting immediately.
- Race conditions are not only financial; they caused a rover boot loop and a Windows privilege escalation.
- The Windows example ended in a patch, not a workaround.
