# Indicators of Compromise

**Domain:** 2.0 Threats, Vulnerabilities, and Attacks (24%)
**Objective:** 2.5 Analyze indicators of malicious activity

An **indicator of compromise (IoC)** is an observable clue suggesting a possible security incident. An **event** is something recorded, an **alert** draws attention to evidence, and an **incident** is declared when the evidence meets the organization's criteria. A single alert can be a false positive.

## Match the clue to its limits

| Indicator | What it can tell you | What it cannot establish alone |
| --- | --- | --- |
| Hash | A file digest can match a particular known malicious sample. | Whether it ran, who put it there or whether the host is compromised. |
| IP address | A network endpoint appeared in connection records at a particular time. | Which person acted. Several services or users may share an address. |
| Domain | A name appeared in a message, a DNS lookup or a web request. | A lookup alone does not prove a successful connection or download. |
| Plaintext strings | Readable text such as a distinctive message, filename or domain appears in an artifact. | A common word could occur in ordinary software. Context matters. |

**Decision:** For the question “Which file matches the known sample?” prefer the file hash. For “Which endpoint communicated with it?” use connection records. For “Was the file executed?” use process evidence.

## Host and timeline evidence

- **Malicious processes:** running activity tied to harmful behavior. Compare the process, launching application, user and time against expected work. A familiar name is insufficient to classify activity.
- **File system artifacts:** new, deleted or changed files, directories and metadata. Compare changes with release records and scheduled jobs. A legitimate update can affect many files.
- **Timestamp:** a recorded event time. Align time zones, clock offsets and collection delays. Event time can differ from the time the log reached a central system.
- **Log manipulation:** unauthorized alteration, deletion or interruption of logging. Compare protected central records with local ones and look for collection failures, storage limits and scheduled maintenance before assuming intent.
- **Excessive resource consumption:** unusual CPU, memory, disk or network use. Compare with the normal workload for that host and hour. A backup can resemble a suspicious spike.

## Identity evidence

**Account lockout** means a rule has restricted authentication, often following repeated failures. It shows a control acted, not that a sign-in succeeded. A device still using outdated credentials is a possible benign explanation.

**Impossible travel** means reported locations are too far apart for the elapsed time. IP location may reflect a corporate gateway rather than the user. Check approved network paths, device identity and whether both events were successful interactive sign-ins.

**Concurrent sessions** overlap in time. They can be expected on a phone and laptop. An unfamiliar device, an unexpected location and a sensitive action the user denies change the assessment. Overlap does not require geographic separation.

## Worked example: three alerts, two explanations

At 09:00 a user signs in from a managed laptop. At 09:05 a provider reports another country. At 09:06 the same account approves an unusual permissions change.

1. Confirm event times and associate sign-ins with the correct devices. A known corporate gateway may explain the geographic jump.
2. Check the application's authorization and change records. A gateway explanation does not explain an unapproved change.
3. If the user denies the action and no approval exists, preserve the correlated records and escalate according to incident criteria. State what is known separately from what remains uncertain.

## Exam traps

- A blocked malicious download and successful execution are different events.
- A missing local record is more concerning when an independent copy exists, but retention or forwarding differences still matter.
- Multiple alerts from the same original log are not independent confirmation.
- A precise file match answers a narrow question. It does not replace a timeline or establish attribution.

**Memory cue:** What was observed? When? What ordinary event could explain it? What independent evidence agrees?

Related: [Credential attacks](credential-attacks.md) · [Malware](malware.md) · [Logging and investigations](../04-security-operations/logging-and-investigations.md) · [Practice](../../practice-questions/d2-indicators-of-compromise.md)

## Sources

- [CompTIA objectives](../../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) — 2.5, indicators of compromise.
- [NIST glossary](../../source-material/d2/nist-glossary-context.txt) — indicator of compromise; [RFC 9424](../../source-material/d2/rfc-ioc.txt) — domains, file hashes, addresses and artifacts.
- [NIST SP 800-61 Rev. 3](../../source-material/text/NIST.SP.800-61r3_Incident_Response.txt) — DE.CM-01/03/09, DE.AE-02/03/08 and RS.AN, monitoring, correlation and declaration.
- [OWASP logging](../../source-material/d2/owasp-log.txt) — event time, interaction identifiers and failures; [NIST controls](../../source-material/d2/nist-controls.txt) — PDF p. 101, audit record protection.
- [Microsoft travel alerts](../../source-material/d2/ms-travel.txt) — corporate IPs and impossible travel; [OWASP concurrency](../../source-material/d2/owasp-concurrency.txt) — simultaneous logons; [OWASP lockout](../../source-material/d2/owasp-lockout.txt) — failed-login counters.
