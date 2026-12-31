# Security Controls

**Domain:** 1.0 General Security Concepts (16%)
**Objective:** 1.1
**Source video:** [Security Controls](https://www.youtube.com/watch?v=yrE0fEEChu4)
**Video summary:** [video-summaries/07-security-controls.md](../../video-summaries/07-security-controls.md)

A security control is a safeguard that reduces risk. Classify it twice: **category** tells you what implements it; **type** tells you the job it does in this situation.

## Categories
- **Technical / logical:** implemented by systems. OS permissions, firewalls, content filters, antivirus.
- **Managerial / administrative:** policies, guidelines, SOPs.
- **Operational:** implemented by people. Security guard.
- **Physical / environmental:** fences, locks, badge readers, guard shack.

## Types, with the video's examples

| Type | Meaning | Technical | Managerial | Operational | Physical |
| --- | --- | --- | --- | --- | --- |
| Preventive | Block access | Firewall rule | Onboarding policy | Guard shack ID check | Door lock |
| Deterring | Discourage the attempt | Login splash warning | Demotion policy | Reception desk | Warning sign |
| Corrective | Recover after the event | Restore from backup | Incident reporting policy | Call law enforcement | Fire extinguisher |
| Detective | Notice the event | System logs | Weekly login-report review | Patrol and check doors | Motion detector |
| Compensating | Alternate control when the primary one is not enough | Firewall block until a patch can be applied | Separation of duties | Multiple guards on duty | Power generator |
| Directive | Steer people toward required behavior | Sensitive-file folder rules | Compliance policies | Security policy training | Authorized personnel only sign |

## Reading the grid
- A control can fit more than one box.
- The chart is examples, not a complete inventory.
- Deterring does not block access; it makes the attacker think twice.
- Compensating is used when the preferred control is missing or delayed.

## Worked example: the records room

A written policy instructs visitors to sign in. A guard checks each ID and refuses entry without approval. A sensor alerts the desk if a door remains open. After accidental data loss, IT restores the records from backup.

- The policy is **managerial and directive**: it specifies required behavior.
- The guard's check is **operational and preventive**: a person enforces the rule. The door lock is **physical and preventive**.
- The sensor is **physical and detective**: the alert reports an event without closing the door.
- Restoring records is **technical and corrective**: it reverses the damage.

Now change the facts. If the badge reader is out of service and the guard temporarily replaces it, the check also has a **compensating** role. The category stays operational.

## Exam traps

- Read the verb. “Report to reception” directs behavior; “violators face prosecution” deters. Neither sign physically blocks entry.
- A requirement to review reports is managerial. A person performing the review is operational. Software generating an alert is technical.
- A control is compensating because it fills a gap. A second guard or separation of duties is not automatically compensating without that context.

## Related notes

[Defense in Depth](defense-in-depth.md) · [Change Management](change-management.md) · [Practice questions](../../practice-questions/d1-security-controls.md)

## Sources

- [CompTIA SY0-801 v2.0, objective 1.1](../../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt)
- [Messer transcript 07: Security Controls](../../video-summaries/transcripts/07-security-controls-comptia-security-sy0-801-v8-1-1.txt)
- [Messer transcript 02: Defense in Depth](../../video-summaries/transcripts/02-defense-in-depth-comptia-security-sy0-801-v8-1-1.txt)
- [NIST FIPS 200, Configuration Management](../../source-material/text/NIST.FIPS.200.txt)
