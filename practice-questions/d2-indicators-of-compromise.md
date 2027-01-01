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
**Not B:** A hash match shows the gateway saw the same file content. It does not prove the recipient opened or ran the sample.
**Not C:** A matching digest identifies the file, not who sent it. The sender's account could still be honest or already abused.
**Not D:** A rebuild is a recovery choice after compromise is confirmed. A quarantined hash match alone does not require wiping the workstation.

## 2
A travel alert places an employee in two countries within four minutes. The employee used an approved remote access service. What should the analyst compare first?
- A. The employee's last password change and password age
- B. The employee's assigned office and manager's location
- C. The total number of travel alerts across the enterprise
- D. The devices, event times and gateway addresses used

**Answer:** D
**Explanation:** Reported geography can reflect a gateway rather than a person's physical location. Correlating devices and network context helps test that explanation.
**Not A:** Password age can hint at credential hygiene. It does not explain two reported countries four minutes apart.
**Not B:** Office and manager locations describe where people usually work. They do not test whether a gateway produced the travel alert.
**Not C:** An enterprise count of travel alerts shows volume. It does not explain this employee's two reported locations.

## 3
A server stops producing local audit records during maintenance. The central collector still has earlier events. What is the best next step before alleging log manipulation?
- A. Declare intentional deletion because the local records stopped
- B. Treat all earlier events as fabricated because logging paused
- C. Compare collection health, maintenance and independent records
- D. Discard the collector's copy because local records are missing

**Answer:** C
**Explanation:** Missing records can result from operational failure or unauthorized changes. Independent records and known work help distinguish them.
**Not A:** Stopped local logs can come from maintenance, storage, or a collector fault. Intentional deletion needs more evidence than a gap.
**Not B:** Earlier collector events are a separate copy of what was already received. A later pause does not make those earlier records fake.
**Not D:** The collector copy is independent evidence. Discarding it removes the record you need to compare with the local gap.

## 4
An application permits a phone and laptop to remain signed in at the same time. Both belong to the same employee. Which observation most increases concern about account compromise?
- A. The two sessions overlap during the employee's lunch break
- B. An unknown device approved a change the user denies
- C. Both known devices use an approved office network today
- D. The laptop signed in earlier in the day than the phone

**Answer:** B
**Explanation:** Concurrent sessions are expected under this policy. An unrecognized device and a disputed sensitive action provide additional evidence.
**Not A:** Overlapping phone and laptop sessions are allowed by this policy. Lunchtime overlap alone does not show a stolen account.
**Not C:** Approved office networks are expected for known devices. That fact does not add evidence of compromise.
**Not D:** One device signing in before the other is ordinary. Order of sign-in does not identify an unauthorized session.

## 5
A batch system reports high CPU use during its normal nightly processing window. Which evidence best helps determine whether the load is anomalous?
- A. The daily average CPU utilization across all servers
- B. The peak memory use of other batch servers
- C. Historical load and approved jobs for that host and time
- D. The current number of interactive users across the network

**Answer:** C
**Explanation:** Resource use needs a workload baseline. Scheduled batch processing can explain a spike without malicious activity.
**Not A:** A fleet-wide daily average hides this host's normal night window. Compare the same host and hour, not every server.
**Not B:** Memory peaks on other batch servers describe different machines. They do not baseline this host's CPU at night.
**Not D:** Interactive user counts do not explain a nightly batch window. Scheduled jobs can raise CPU with few people signed in.

## 6
An application records an event at 14:03, but the collector receives it at 14:11 after a connection outage. What should the analyst do when reconstructing the timeline?
- A. Keep both times and account for clock and forwarding delay
- B. Replace the source time with the receipt time for every event
- C. Treat the eight-minute gap as proof of tampering
- D. Count the forwarded record as a separate user action

**Answer:** A
**Explanation:** Occurrence and collection are separate events in the logging pipeline. Preserve both timestamps and reconcile delays before ordering activity.
**Not B:** Receipt time is when the collector got the record. Replacing source time with it hides when the event actually occurred.
**Not C:** A forwarding delay after an outage can explain eight minutes. The gap is not proof that someone altered the log.
**Not D:** One user action can produce one source event and one later receipt. Counting both as actions doubles the same work.

## 7
A file server that idles overnight has run at 98% CPU since 1 a.m. with no scheduled job. Which indicator is this?
- A. Impossible travel between reported sites
- B. Unauthorized log manipulation on the host
- C. Concurrent overlapping user sessions
- D. Excessive resource consumption

**Answer:** D
**Explanation:** Unusual CPU use for that host and hour is an indicator. Confirm the process before you call it malware.
**Not A:** Impossible travel is two locations too far apart for the elapsed time. This alert is about overnight CPU, not sign-in geography.
**Not B:** Log manipulation is alteration or deletion of audit records. This alert is overnight CPU load, not missing logs.
**Not C:** Concurrent sessions are overlapping sign-ins on an account. No session evidence is given; the clue is resource use.

## 8
One account signs in from Toronto at 09:00 and from Tokyo at 09:40. What should an analyst check first?
- A. Whether a VPN or gateway explains the location
- B. Whether the user has changed departments
- C. Whether the password meets the length rule
- D. Whether the laptop needs a battery replacement

**Answer:** A
**Explanation:** Impossible travel is a strong lead, but shared gateways and VPNs can produce the same pattern.
**Not B:** A department change does not move a sign-in from Toronto to Tokyo in 40 minutes. Check the network path first.
**Not C:** Password length is a policy check. It does not explain two distant sign-in locations in a short window.
**Not D:** Battery health is a hardware issue. It has no bearing on reported sign-in geography.
