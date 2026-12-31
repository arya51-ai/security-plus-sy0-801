# Practice: Alerting and Monitoring

[Study note](../study-notes/04-security-operations/alerting-and-monitoring.md) · [CompTIA §4.4](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [SNMP](../source-material/d4/snmp.txt) · [Syslog](../source-material/d4/syslog.txt) · [RFC 7011](../source-material/d4/flow.txt) · [NIST SCAP](../source-material/d4/scap.txt) · [NIST SP 800-94](../source-material/d4/nist-94.txt) · [NIST SP 800-92](../source-material/d4/nist-92.txt) · [Microsoft Sentinel](../source-material/d4/soar.txt)

## 1
A network operations team needs periodic switch-interface error counts and unsolicited link-state notifications in its management console. Which protocol best fits?
- A. SCAP
- B. Syslog
- C. NetFlow
- D. SNMP

**Answer:** D
**Explanation:** SNMP supports management queries and device notifications. Flow export describes traffic rather than polling interface management objects.

## 2
Appliances must forward event messages to a common collector. Which standard addresses message delivery rather than configuration checklists or traffic accounting?
- A. SCAP
- B. Syslog
- C. SNMP polling
- D. IPFIX

**Answer:** B
**Explanation:** Syslog conveys event notification messages to collectors. The collector can then send records to a platform for analysis.

## 3
Two products need to exchange machine-readable configuration benchmarks and assessment results. Which specification family fits?
- A. Syslog
- B. SNMP
- C. SCAP
- D. NetFlow

**Answer:** C
**Explanation:** SCAP standardizes security content for interoperable tools. A flow protocol does not describe configuration requirements.

## 4
A network analyst needs packet-level details from a switch without inserting an enforcement device into the traffic path. What should supply the analyzer?
- A. A mirrored switch port
- B. A flow summary dashboard
- C. An inline prevention policy
- D. An application error archive

**Answer:** A
**Explanation:** Port mirroring supplies packet copies for passive analysis. It does not make the analyzer an inline enforcement device.

## 5
An alert targets unapproved bulk transfers. A reviewed nightly backup generates it despite matching an authorized schedule, workload and destination. Which tuning choice best preserves coverage?
- A. Raise the global threshold above the backup size
- B. Stop collecting events from the backup subnet
- C. Disable all bulk-transfer alerts overnight
- D. Scope an exception to the verified workload, destination and window, then check results

**Answer:** D
**Explanation:** A narrow exception addresses the known false positive while retaining visibility elsewhere. Verify that relevant activity still produces alerts.

## 6
A dashboard shows no endpoint alerts after yesterday's collector migration. What should the team verify before claiming improvement?
- A. Whether expected sources are still delivering fresh events
- B. Whether old archives can be deleted
- C. Whether the reporting period can be shortened
- D. Whether a higher alert threshold would reduce noise

**Answer:** A
**Explanation:** Missing telemetry can mimic reduced activity. Source counts and event freshness help distinguish the two.

## 7
A badge denial and an application event are related only after their identities and timestamps are compared. Which SIEM activity produced that insight?
- A. Packet mirroring
- B. Correlation
- C. Configuration benchmarking
- D. Archiving

**Answer:** B
**Explanation:** Correlation connects records across sources. Aggregation or retention alone does not establish the relationship.

## 8
A confirmed policy violation occurred, the source logs arrived, and the detection rule emitted no alert. How should the outcome be classified?
- A. False positive
- B. True negative
- C. False negative
- D. True positive

**Answer:** C
**Explanation:** The target condition occurred but the detection did not fire. This is a missed event rather than a noisy alert.
