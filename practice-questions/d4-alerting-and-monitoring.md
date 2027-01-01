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
**Not A:** SCAP exchanges security checklists and assessment results. Interface error counts and link traps are device management, not SCAP.
**Not B:** Syslog forwards event messages to a collector. Polling interface counters and receiving device notifications is SNMP.
**Not C:** NetFlow summarizes conversations, duration and volume. It does not poll switch-interface management objects.

## 2
Appliances must forward event messages to a common collector. Which standard addresses message delivery rather than configuration checklists or traffic accounting?
- A. SCAP
- B. Syslog
- C. SNMP polling
- D. IPFIX

**Answer:** B
**Explanation:** Syslog conveys event notification messages to collectors. The collector can then send records to a platform for analysis.
**Not A:** SCAP standardizes configuration checklists and results. The need here is forwarding event messages, not exchanging benchmarks.
**Not C:** SNMP polling reads management objects on a schedule. Appliances pushing event messages to a collector is syslog.
**Not D:** IPFIX exports traffic flow records. Event message delivery to a collector is syslog, not flow accounting.

## 3
Two products need to exchange machine-readable configuration benchmarks and assessment results. Which specification family fits?
- A. Syslog
- B. SNMP
- C. SCAP
- D. NetFlow

**Answer:** C
**Explanation:** SCAP standardizes security content for interoperable tools. A flow protocol does not describe configuration requirements.
**Not A:** Syslog carries event messages to a collector. It does not define machine-readable configuration benchmarks.
**Not B:** SNMP manages device status and notifications. Benchmark exchange between assessment tools is SCAP.
**Not D:** NetFlow summarizes traffic conversations. It does not describe configuration requirements or assessment results.

## 4
A network analyst needs packet-level details from a switch without inserting an enforcement device into the traffic path. What should supply the analyzer?
- A. A mirrored switch port
- B. A flow summary dashboard
- C. An inline prevention policy
- D. An application error archive

**Answer:** A
**Explanation:** Port mirroring supplies packet copies for passive analysis. It does not make the analyzer an inline enforcement device.
**Not B:** A flow dashboard shows conversation summaries. Packet-level details need a capture, not a flow total.
**Not C:** An inline prevention policy sits in the path and can drop traffic. The analyst asked for copies without inserting enforcement.
**Not D:** An application error archive stores service failures. It does not supply switch packet copies to an analyzer.

## 5
An alert targets unapproved bulk transfers. A reviewed nightly backup generates it despite matching an authorized schedule, workload and destination. Which tuning choice best preserves coverage?
- A. Raise the global threshold above the backup size
- B. Stop collecting events from the backup subnet
- C. Disable all bulk-transfer alerts overnight
- D. Scope a narrow exception, then check results

**Answer:** D
**Explanation:** A narrow exception addresses the known false positive while retaining visibility elsewhere. Verify that relevant activity still produces alerts.
**Not A:** Raising the global threshold can hide other unapproved transfers. The known backup needs a narrow exception, not a higher bar for everyone.
**Not B:** Stopping collection on that subnet blinds the team. Keep the events and except only the verified backup.
**Not C:** Turning off overnight alerts would miss real bulk theft. Limit the exception to the authorized workload, destination and window.

## 6
A dashboard shows no endpoint alerts after yesterday's collector migration. What should the team verify before claiming improvement?
- A. Whether sources still deliver fresh events
- B. Whether old archives can be deleted
- C. Whether the reporting period can be shortened
- D. Whether a higher threshold would reduce noise

**Answer:** A
**Explanation:** Missing telemetry can mimic reduced activity. Source counts and event freshness help distinguish the two.
**Not B:** Archive deletion is a retention choice. It does not explain a sudden drop in endpoint alerts after migration.
**Not C:** Shortening the reporting period can hide older alerts. First confirm that sources are still sending fresh events.
**Not D:** A higher threshold reduces noise on purpose. After a migration, silence may mean collection failed.

## 7
A badge denial and an application event are related only after their identities and timestamps are compared. Which SIEM activity produced that insight?
- A. Packet mirroring
- B. Correlation
- C. Configuration benchmarking
- D. Archiving

**Answer:** B
**Explanation:** Correlation connects records across sources. Aggregation or retention alone does not establish the relationship.
**Not A:** Packet mirroring copies switch traffic to an analyzer. Relating a badge denial to an application event is a SIEM join, not a packet copy.
**Not C:** Configuration benchmarking compares settings to a checklist. The insight came from matching identities and times across records.
**Not D:** Archiving retains records for later retrieval. Storage alone does not connect the badge event to the application event.

## 8
A confirmed policy violation occurred, the source logs arrived, and the detection rule emitted no alert. How should the outcome be classified?
- A. False positive
- B. True negative
- C. False negative
- D. True positive

**Answer:** C
**Explanation:** The target condition occurred but the detection did not fire. This is a missed event rather than a noisy alert.
**Not A:** A false positive is an alert when the target event did not occur. Here the violation happened and no alert fired.
**Not B:** A true negative means the event was absent and no alert fired. The violation was confirmed, so this is a miss.
**Not D:** A true positive is an alert when the target event occurred. The rule stayed silent, so detection failed.

## 9
A hosting provider will not allow software to be installed on its appliances, but it exposes a management interface. Which collection method fits?
- A. Agent-based
- B. Manual sampling only
- C. Agentless
- D. Port mirroring only

**Answer:** C
**Explanation:** Agentless collection uses existing interfaces. You may get less detail than an installed agent gives you.
**Not A:** Agent-based collection needs software on the host. The provider forbids installing that software.
**Not B:** Manual sampling is occasional human review. The management interface supports automated agentless collection.
**Not D:** Port mirroring copies switch traffic. The available path here is the appliance management interface.

## 10
Which protocol is built for checking the health and performance of switches and routers?
- A. SNMP
- B. SAML
- C. SFTP
- D. DKIM

**Answer:** A
**Explanation:** SNMP lets a management system read device status. Use version 3 for authentication and encryption.
**Not B:** SAML carries identity assertions for federated sign-in. Switch and router health checks use SNMP.
**Not C:** SFTP transfers files over SSH. It does not poll device status or receive interface notifications.
**Not D:** DKIM signs mail so receivers can verify the signing domain. Device health monitoring is SNMP.
