# Incident Response

**Domain:** 4.0 Security Operations (27%)
**Objective:** 4.7 Summarize concepts associated with incident response activities

**Incident response (IR)** coordinates decisions when an event threatens operations, information or security policy. The immediate questions are: Is anyone at risk? Is harm ongoing? Who can authorize action? Which evidence or reporting deadlines cannot wait?

## Recognize the activity, not just its position

| Activity | Decision or result |
| --- | --- |
| Preparation | People, authority, tools and procedures are ready |
| Identification | Validate the event, apply declaration criteria, classify and prioritize |
| Investigation | Establish what happened, when, to whom and with what confidence |
| Containment | Limit current impact and prevent expansion |
| Eradication | Remove the cause and remaining effects on affected systems |
| Recovery | Return trustworthy services to normal operation and monitor them |
| Post-incident | Explain causes, record decisions and verify improvements |

CompTIA names these activities. NIST SP 800-61r3 organizes response around CSF 2.0 **Detect, Respond and Recover**, with **Govern, Identify and Protect** supporting preparation. Improvement applies throughout. In particular, the CSF Identify function is broader than recognizing a live incident. Investigation, reporting and containment may overlap.

## Prepare people and authority

- **Training** teaches responsibilities. **Testing** confirms a capability works, such as restoring a backup or reaching the on-call lead.
- A **tabletop exercise** discusses decisions in a scenario. A **simulation** rehearses actions in a controlled environment. Neither a discussion nor a written plan proves a production restore will work.
- A **playbook** gives situation-specific steps, approval points, contacts and fallback actions. Define roles before disruption: incident lead coordinates; analysts validate and preserve; service owners assess impact and recovery; legal and communications manage required notices and approved messaging.

## Identify and investigate

**Detection** can start with an alert, user report or advisory. An **internal advisory** might describe a cluster of unexpected application errors. An **external advisory** may come from a vendor or public agency. **Threat hunting** is proactive review of existing defensive evidence for indications of a compromise that normal alerting may have missed.

Validate the source and time, compare independent records, identify affected services and estimate safety, data and business impact. Escalate high-impact or expanding incidents under the plan. Maintain a timeline separating confirmed facts, hypotheses, actions and unknowns.

**Digital forensics** supports reconstruction from preserved evidence. **Preservation** protects records and metadata against change or loss. **Chain of custody** tracks handling and transfers. **E-discovery** covers relevant electronic records for legal matters. Involve appropriate personnel before destructive changes; preserve short-lived records in parallel with urgent protection when possible.

## Decide what must happen first

**Case:** Several finance laptops are actively losing access to shared documents. The approved playbook permits endpoint isolation.

1. **Contain:** Quarantine affected devices or isolate the impacted segment under the plan. Coordinate with service owners if a control could disrupt safety-critical work. Preserve volatile and short-retention evidence where feasible without delaying urgent protection.
2. **Scope:** Compare endpoint, server and identity records for related activity. Reassess containment if another department is affected. An isolated laptop alone does not prove the file service is safe.
3. **Eradicate:** Remove affected components or rebuild from a trusted source and correct the underlying condition across affected assets. Confirm remediation before normal reconnection.
4. **Recover:** Check restoration assets for integrity and affected state **before** use. Restore critical dependencies first, validate restored data and business functions, monitor for recurrence and obtain acceptance against recovery criteria.
5. **Close:** Document the decision that normal operations have resumed. Assign follow-up work with owners and due dates.

If the original signal were only an advisory with no local evidence, applicability and triage would come first. If a device supported life safety, involve the safety lead and use the approved safe containment procedure.

## Communication, negotiation and external reporting

Start coordination when the plan requires it, not only after recovery. Track who was told, when, what was confirmed and when the next update is due.

- **Stakeholders:** Brief leadership and affected owners on impact, decisions needed and uncertainty. Share only necessary information.
- **Customers:** Use approved communications describing confirmed impact and protective actions. Avoid unsupported claims about data loss.
- **Law enforcement:** Coordinate referrals and evidence sharing through authorized contacts. A referral does not automatically satisfy a separate regulator notice.
- **Mandatory reporting:** Have legal or compliance identify the applicable jurisdiction, sector, contract, triggering event, recipient and deadline. There is no universal clock for every incident.
- **Negotiation:** If an extortion demand arrives, preserve the communication and refer it to designated leadership, counsel and authorized specialists. A frontline analyst should not make commitments. Continue containment, reporting and recovery independently.

## Learn from the incident

**Root cause analysis** asks why the incident and its impact were possible. **Lessons learned** ask what to change in detection, coordination and recovery. **Post-incident reporting (PIR)** records scope, timeline, impact, evidence, decisions, residual risk and corrective actions.

Example: “Restore took four hours” is an observation. “The dependency map omitted the identity service” explains a delay. “Service owner updates the map and demonstrates a timed restore next month” is a verifiable improvement.

**Memory hook:** Contain the spread, eradicate the cause, recover the service. Communicate throughout.

## Exam traps

- An alert prompts triage. Active, confirmed harm can justify immediate authorized containment before complete attribution.
- Quarantine is not eradication. A successful restore is not proof the original cause is resolved.
- Preserving evidence matters, but do not let routine collection delay urgent safety actions.
- Testing a backup before use and validating restored services afterward are different checks.

Related: [Digital forensics](digital-forensics.md) · [Log interpretation](logging-and-investigations.md) · [Resilience and recovery](../03-security-architecture/resilience-and-recovery.md)

## Sources

- [CompTIA SY0-801 v2.0, §4.7](../../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [NIST CSF 2.0, ID.IM, DE.AE, RS, RC](../../source-material/text/NIST.CSWP.29_CSF_2.0.txt)
- [NIST SP 800-61r3, §§2–3, ID.IM-02, RS.MA, RS.AN, RS.CO, RS.MI, RC.RP](../../source-material/text/NIST.SP.800-61r3_Incident_Response.txt)
- [CISA #StopRansomware, E2–5 and E8](../../source-material/d4/ransom.txt) · [Microsoft Defender, device isolation](../../source-material/d4/quarantine.txt) · [Purview eDiscovery, E1–4](../../source-material/d4/ediscovery.txt)
- [UK NCSC, ransomware response decisions E3–6](../../source-material/d4/resp.txt)
