# Practice: Incident Response

[Study note](../study-notes/04-security-operations/incident-response.md) · [CompTIA §4.7](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [CISA response guide](../source-material/d4/ransom.txt) · [UK NCSC guidance](../source-material/d4/resp.txt) · [Endpoint isolation](../source-material/d4/quarantine.txt) · [eDiscovery](../source-material/d4/ediscovery.txt) · [NIST SP 800-61r3](../source-material/text/NIST.SP.800-61r3_Incident_Response.txt)

## 1
Managers discuss a fictional service outage and decide who would authorize a shutdown. No systems are changed and no restoration is attempted. What activity is this?
- A. Post-incident reporting
- B. Tabletop exercise
- C. Live containment
- D. Technical recovery test

**Answer:** B
**Explanation:** A tabletop rehearses decisions through discussion. It does not prove that a technical restore works.

## 2
A vendor advisory describes a problem in a product the organization may use. No local incident indicators have been reported. What is the most appropriate first response?
- A. Declare all installations compromised
- B. Notify every customer of confirmed data loss
- C. Validate applicability against inventory and review relevant local evidence
- D. Rebuild every device before checking applicability

**Answer:** C
**Explanation:** An external advisory is an input to identification and triage. Local impact needs evidence before conclusions or broad action.

## 3
Several ordinary workstations are confirmed to be actively damaging shared files. The approved plan permits network isolation. What action best limits further harm immediately?
- A. Conduct a lessons-learned meeting
- B. Restore the file share while the affected devices remain connected
- C. Isolate affected devices and coordinate evidence preservation
- D. Complete the root cause report

**Answer:** C
**Explanation:** Containment limits ongoing damage. Preserve evidence in parallel where feasible without postponing urgent protection.

## 4
A suspected device supports a live patient-care process and isolation could interrupt treatment. Which decision best applies the incident plan?
- A. Disconnect immediately using the ordinary laptop rule
- B. Wait for the final incident report before responding
- C. Return the device to normal service because isolation is risky
- D. Coordinate safe containment with the clinical owner and response lead

**Answer:** D
**Explanation:** Safety and business consequences affect the choice of containment. Escalation enables a controlled response without ignoring the incident.

## 5
After limiting spread, responders rebuild affected systems from trusted images and correct the configuration that caused the incident. What is the main objective of this work?
- A. Eradication
- B. Executive notification
- C. Post-incident reporting
- D. Identification

**Answer:** A
**Explanation:** Eliminating the cause and remaining effects is eradication. Returning validated services to operation is recovery.

## 6
A clean environment is ready, but the backup selected for recovery predates the first alert by only a few hours. What should happen before it is used?
- A. Assume any copy older than the first alert is safe
- B. Close the response case because replacement infrastructure exists
- C. Restore it directly to all production services
- D. Validate its integrity and check for incident-related contamination

**Answer:** D
**Explanation:** The first alert may occur after the incident began. Verify restoration assets before use and validate restored services afterward.

## 7
A responder receives an extortion demand while the recovery team is evaluating backups. What should the responder do?
- A. Preserve the demand and refer decisions to authorized leadership and counsel
- B. Publish the demand in the customer status page
- C. Promise payment to gain time
- D. Suspend recovery until the sender replies

**Answer:** A
**Explanation:** Negotiation decisions belong to authorized roles. Recovery and reporting should continue under the incident plan.

## 8
A cross-border incident may trigger a regulator deadline before the cause is fully known. Which action is most appropriate?
- A. Engage legal to determine the trigger, recipients and applicable reporting clocks now
- B. Wait until the final root cause is confirmed
- C. Apply the same fixed deadline to every country and sector
- D. Assume a police report satisfies every reporting duty

**Answer:** A
**Explanation:** Notification obligations depend on the applicable rules and facts. Reporting may be required before the investigation is complete.

## 9
A recovery exercise after an incident reveals that an outdated dependency map delayed restoration. Which follow-up most clearly supports continuous improvement?
- A. Archive the map with the incident number only
- B. Assign an owner and deadline to update the map and demonstrate a timed restore
- C. Increase the event severity without changing procedures
- D. Require staff to acknowledge the outage email

**Answer:** B
**Explanation:** An assigned, testable corrective action addresses the documented cause of delay. A report alone does not establish improvement.
