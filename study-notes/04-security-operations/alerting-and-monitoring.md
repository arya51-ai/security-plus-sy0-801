# Alerting and Monitoring

**Domain:** 4.0 Security Operations (27%)
**Objective:** 4.4 Explain security alerting and monitoring concepts and tools

**Monitoring** observes resources over time. An **event** is an occurrence; an **alert** directs attention to events meeting a condition. An **incident** is declared when the evidence meets the organization's incident criteria. Ten alerts can describe one incident.

## Pick the right signal

| Resource | Useful evidence | Decision |
| --- | --- | --- |
| Systems | Endpoint security status, software state, disk utilization, sign-in events | Is the host protected and healthy? |
| Applications | Error rates, response times, authorization denials, transaction traces | Did the service reject requests or fail to process them? |
| Infrastructure | Interface state, device notifications, traffic flows, cloud platform changes | Is the network path working and behaving as expected? |

A **benchmark** states recommended settings; an approved configuration **baseline** defines what this organization expects. A **behavioral baseline** instead describes normal activity. A payroll export can be normal on payday while the server's configuration is still noncompliant.

**Agent-based** collection uses software on the monitored host, often providing detailed local events but requiring deployment and upkeep. **Agentless** collection relies on existing management interfaces, provider records or snapshots. It avoids installing another collector there; availability, permissions and collection intervals still matter.

## Recognize the protocol

| Clue | Best match |
| --- | --- |
| Router sends summaries of conversations, duration and volume | NetFlow. A flow describes related packets, not their full contents. |
| Management station reads interface counters or receives a device notification | Simple Network Management Protocol (SNMP). A network management system (NMS) monitors device health, status and performance. |
| Devices forward timestamped event messages to a collector | Syslog. A transport for event messages is distinct from the platform analyzing them. |
| Tools exchange standardized machine-readable security checklists and results | Security Content Automation Protocol (SCAP), a suite of interoperable specifications. |

**Port mirroring** (often called SPAN) sends a copy of selected switch traffic to an observation port. A **packet analyzer** interprets captured packets and protocol fields. The mirror does not enforce a deny rule, and a busy or incompletely configured mirror can miss traffic. Encrypted payloads may remain unreadable.

## From collection to action

1. **Log aggregation:** Collect and normalize records from multiple sources. A security information and event management (**SIEM**) platform can correlate them by time, identity or asset. Track collection health separately.
2. **Scanning and sensor results:** Antivirus reports malicious software; DLP reports sensitive-data policy events; vulnerability scanners supply assessments of reported weaknesses. Treat these as distinct signals, not equivalent evidence of compromise.
3. **Alerting:** Route an automated alert with severity, affected asset, evidence and responsible team. A threshold watches a count or value; correlation combines related facts. Orchestration can enrich the alert, create a case and request approval for higher-impact actions.
4. **Archiving:** Retain protected records under policy even after they leave the searchable working set. Check that authorized staff can retrieve them.
5. **Reporting:** Dashboards present current state and trends. Scheduled reports summarize a defined period, such as high-priority events and response times. Keep links to underlying records for review.

## Alert tuning: make noise measurable

| Reality | Alert generated | No alert |
| --- | --- | --- |
| Target event occurred | True positive | False negative |
| Target event absent | False positive | True negative |

**Case:** A data transfer rule pages the team every night. The target is *unapproved* bulk transfer. Records confirm a scheduled, approved backup. Scope any exception to the verified workload, destination and window. Keep the raw events, review exceptions and confirm that known policy violations still generate alerts. If the rule instead targets *all* bulk transfers, the original alert was accurate but may not merit a page.

**Second case:** Alerts fall to zero after a collector upgrade. Check last-event times and expected source counts before concluding risk fell. A silent source can produce a reassuring but misleading dashboard.

**Memory hook:** SNMP measures devices, syslog carries events, NetFlow summarizes conversations, SCAP standardizes checks.

## Exam traps

- Aggregation puts records together. Correlation connects them. Orchestration coordinates actions.
- A dashboard is a view, not the original evidence or an archive.
- Tuning for fewer alerts alone can increase missed events. Check false negatives as well as false positives.
- Choose the NMS for interface utilization and the SIEM for a badge event correlated with an application login.

Related: [Logging and investigations](logging-and-investigations.md) · [Automation](automation-and-orchestration.md) · [Mitigating controls](mitigating-controls.md)

## Sources

- [CompTIA SY0-801 v2.0, §4.4](../../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [NIST SP 800-61r3, DE.CM, DE.AE-02–08](../../source-material/text/NIST.SP.800-61r3_Incident_Response.txt)
- [NIST SP 800-137, benchmarks and dashboards](../../source-material/d4/nist-137.txt) · [Microsoft security baselines, overview](../../source-material/d4/baseline.txt) · [Agentless collection, overview](../../source-material/d4/sensors.txt) · [Behavior profiles, E1–3](../../source-material/d4/ueba.txt)
- [RFC 3411, SNMP management](../../source-material/d4/snmp.txt) · [RFC 5424, syslog E1–4](../../source-material/d4/syslog.txt) · [RFC 7011, NetFlow and IPFIX](../../source-material/d4/flow.txt) · [NIST SCAP, overview](../../source-material/d4/scap.txt)
- [NIST SP 800-94, sensor placement PDF pp. 38–40](../../source-material/d4/nist-94.txt) · [Wireshark, packet analysis E1–3](../../source-material/d4/capture.txt) · [NIST SP 800-92, processing and retention](../../source-material/d4/nist-92.txt)
- [Microsoft Sentinel, E3–4: playbooks](../../source-material/d4/soar.txt) · [Purview, sensitive data policy](../../source-material/d4/dlp.txt)
