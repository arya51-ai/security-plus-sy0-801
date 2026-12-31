# Race Conditions

**Domain:** 2.0 Threats, Vulnerabilities, and Attacks (24%)  
**Objective:** 2.4 Explain types of vulnerabilities and attack surfaces

[Vulnerabilities and Attack Surfaces](../vulnerabilities-and-attack-surfaces.md) · [Video summary](../../../video-summaries/35-race-conditions.md) · [Practice](../../../practice-questions/35-race-conditions.md) · [Source video](https://www.youtube.com/watch?v=RPTUj7PVCQA)

**Local sources:** [Transcript 35](../../../video-summaries/transcripts/35-race-conditions-comptia-security-sy0-801-v8-2-4.txt) · [CompTIA 2.4](../../../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [CWE-362, atomicity](../../../source-material/d2/mitre-362.txt)

A **race condition** occurs when the correctness of an operation depends on the timing of concurrent work on shared state. Concurrency itself is normal. The error is an outcome that violates a required rule.

## Time of check to time of use (TOCTOU)

**Time of check (TOC)** is when a program checks a condition. **Time of use (TOU)** is when it acts on the result. A TOCTOU race occurs when an intervening change invalidates that result and the program still relies on it.

**Example:** Two customers see one concert seat as available. Only one should receive confirmation. If the system confirms both reservations because the availability check is stale, it has failed to enforce that rule.

## Integrity and recovery

In the lesson's bank example, two accounts start at $100 each. The illustrated faulty result is $50 and $200. Their combined balance rose to $250 even though transfers should preserve the original $200. That is an integrity failure, not a normal result of simultaneous transfers.

CWE-362 describes **atomicity**: protect the critical operation so conflicting work cannot interleave. Treat checking and reserving a seat as one protected decision.

The instructor also uses the Spirit rover's repeated restarts to illustrate recovery. The team used a safe mode to repair the file system. Repeated restarts alone do not establish a race condition.

## Exam traps

- TOCTOU is one kind of race. Look for an outdated check rather than assuming every concurrent operation is defective.
- A recovery action restores service. A [software update](malicious-updates.md) may be needed to correct the underlying defect.
