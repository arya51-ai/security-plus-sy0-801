# Practice: Indicators of Compromise
Sources: [Indicators of Compromise](../study-notes/02-threats-vulnerabilities-and-attacks/indicators-of-compromise.md) · [CompTIA 2.5](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [RFC 9424](../source-material/d2/rfc-ioc.txt) · [OWASP Log](../source-material/d2/owasp-log.txt) · [Microsoft Travel](../source-material/d2/ms-travel.txt) · [OWASP Concurrency](../source-material/d2/owasp-concurrency.txt) · [NIST Controls](../source-material/d2/nist-controls.txt)

## 1
A mail gateway quarantines a file whose digest matches a confirmed malicious sample. What does this evidence most directly support?
- A. The gateway encountered a matching file
- B. The recipient executed the sample
- C. The sender's account was compromised
- D. The workstation needs a complete rebuild

**Answer:** A
**Explanation:** The digest match identifies file content with high specificity. It does not prove delivery to the workstation or execution.

## 2
A travel alert places an employee in two countries within four minutes. The employee used an approved remote access service. What should the analyst compare first?
- A. The employee's last password change and password age
- B. The employee's assigned office and manager's location
- C. The total number of travel alerts across the enterprise
- D. The sign-in devices, event times and corporate gateway addresses

**Answer:** D
**Explanation:** Reported geography can reflect a gateway rather than a person's physical location. Correlating devices and network context helps test that explanation.

## 3
A server stops producing local audit records during maintenance. The central collector still has earlier events. What is the best next step before alleging log manipulation?
- A. Declare intentional deletion because records stopped
- B. Treat all earlier events as fabricated
- C. Compare collection health, storage, maintenance and independent records
- D. Discard the collector's copy because local records are missing

**Answer:** C
**Explanation:** Missing records can result from operational failure or unauthorized changes. Independent records and known work help distinguish them.

## 4
An application permits a phone and laptop to remain signed in at the same time. Both belong to the same employee. Which observation most increases concern about account compromise?
- A. The two sessions overlap during lunch
- B. An unfamiliar third device approves a change the employee denies
- C. Both known devices use an approved office network
- D. The laptop was authenticated earlier than the phone

**Answer:** B
**Explanation:** Concurrent sessions are expected under this policy. An unrecognized device and a disputed sensitive action provide additional evidence.

## 5
A batch system reports high CPU use during its normal nightly processing window. Which evidence best helps determine whether the load is anomalous?
- A. The daily average CPU utilization across all servers
- B. The peak memory use of other batch servers
- C. Historical load and approved jobs for that host and time
- D. The current number of interactive users across the network

**Answer:** C
**Explanation:** Resource use needs a workload baseline. Scheduled batch processing can explain a spike without malicious activity.

## 6
An application records an event at 14:03, but the collector receives it at 14:11 after a connection outage. What should the analyst do when reconstructing the timeline?
- A. Retain both times and account for clock offsets and forwarding delay
- B. Replace the source time with receipt time for every event
- C. Treat the eight-minute gap as proof of tampering
- D. Count the forwarded record as a separate user action

**Answer:** A
**Explanation:** Occurrence and collection are separate events in the logging pipeline. Preserve both timestamps and reconcile delays before ordering activity.
