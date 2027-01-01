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
**Not A:** Post-incident reporting explains a real event after it ends. This session is a rehearsal with no incident to close.
**Not C:** Live containment limits harm on real systems. No systems were changed, so this is discussion only.
**Not D:** A recovery test restores or fails over real services. Managers only talked through who would authorize a shutdown.

## 2
A vendor advisory describes a problem in a product the organization may use. No local incident indicators have been reported. What is the most appropriate first response?
- A. Declare all installations compromised
- B. Notify every customer of confirmed data loss
- C. Check inventory and local evidence
- D. Rebuild every device before checking applicability

**Answer:** C
**Explanation:** An external advisory is an input to identification and triage. Local impact needs evidence before conclusions or broad action.
**Not A:** An advisory is not proof of compromise. Confirm the product is in use and look for local indicators first.
**Not B:** Customer notice of confirmed data loss needs evidence. No local indicators have been reported yet.
**Not D:** Rebuilding every device skips triage. First check whether the product is installed and whether local evidence exists.

## 3
Several ordinary workstations are confirmed to be actively damaging shared files. The approved plan permits network isolation. What action best limits further harm immediately?
- A. Conduct a lessons-learned meeting
- B. Restore the file share while the affected devices remain connected
- C. Isolate affected devices and preserve evidence
- D. Complete the root cause report

**Answer:** C
**Explanation:** Containment limits ongoing damage. Preserve evidence in parallel where feasible without postponing urgent protection.
**Not A:** Lessons learned happen after the incident. Files are still being damaged, so containment comes first.
**Not B:** Restoring the share while infected devices stay connected lets the damage continue. Isolate first.
**Not D:** A root cause report explains the event later. It does not stop the workstations that are still harming files.

## 4
A suspected device supports a live patient-care process and isolation could interrupt treatment. Which decision best applies the incident plan?
- A. Disconnect immediately using the ordinary laptop rule
- B. Wait for the final incident report before responding
- C. Return the device to normal service because isolation is risky
- D. Coordinate safe containment with clinical owners

**Answer:** D
**Explanation:** Safety and business consequences affect the choice of containment. Escalation enables a controlled response without ignoring the incident.
**Not A:** The ordinary laptop rule can interrupt treatment. Safety-critical devices need a coordinated containment choice.
**Not B:** Waiting for the final report leaves the incident unhandled. Respond now, with the clinical owner involved.
**Not C:** Isolation risk is not a reason to ignore a suspected device. Coordinate a safe containment path instead.

## 5
After limiting spread, responders rebuild affected systems from trusted images and correct the configuration that caused the incident. What is the main objective of this work?
- A. Eradication
- B. Executive notification
- C. Post-incident reporting
- D. Identification

**Answer:** A
**Explanation:** Eliminating the cause and remaining effects is eradication. Returning validated services to operation is recovery.
**Not B:** Executive notification tells leaders what happened. Rebuilding from trusted images is removing the cause, not briefing them.
**Not C:** Post-incident reporting records lessons after recovery. This work is still removing the cause and remaining effects.
**Not D:** Identification validates and classifies the event. Spread is already limited, so this step is past identification.

## 6
A clean environment is ready, but the backup selected for recovery predates the first alert by only a few hours. What should happen before it is used?
- A. Assume any copy older than the first alert is safe
- B. Close the response case because replacement infrastructure exists
- C. Restore it directly to all production services
- D. Validate integrity and check for contamination

**Answer:** D
**Explanation:** The first alert may occur after the incident began. Verify restoration assets before use and validate restored services afterward.
**Not A:** The first alert may lag the start of the incident. A slightly older copy can still be contaminated.
**Not B:** Replacement infrastructure does not close the case. The backup still needs integrity and contamination checks.
**Not C:** Restoring straight to production skips verification. Check the backup before it is used.

## 7
A responder receives an extortion demand while the recovery team is evaluating backups. What should the responder do?
- A. Preserve the demand and refer it to leadership
- B. Publish the demand in the customer status page
- C. Promise payment to gain time
- D. Suspend recovery until the sender replies

**Answer:** A
**Explanation:** Negotiation decisions belong to authorized roles. Recovery and reporting should continue under the incident plan.
**Not B:** A customer status page is for approved impact updates. Publishing an extortion demand is not the responder's call.
**Not C:** A frontline responder must not promise payment. Negotiation belongs to authorized leadership and counsel.
**Not D:** Recovery should continue under the plan. Waiting for the sender stalls restoration without authority to negotiate.

## 8
A cross-border incident may trigger a regulator deadline before the cause is fully known. Which action is most appropriate?
- A. Engage legal on triggers, recipients and clocks
- B. Wait until the final root cause is confirmed
- C. Apply the same fixed deadline to every country and sector
- D. Assume a police report satisfies every reporting duty

**Answer:** A
**Explanation:** Notification obligations depend on the applicable rules and facts. Reporting may be required before the investigation is complete.
**Not B:** Some reporting clocks start before root cause is known. Waiting for the final cause can miss a legal deadline.
**Not C:** Deadlines depend on jurisdiction, sector and facts. There is no single clock for every country.
**Not D:** A police report does not automatically satisfy a separate regulator notice. Legal must map each duty.

## 9
A recovery exercise after an incident reveals that an outdated dependency map delayed restoration. Which follow-up most clearly supports continuous improvement?
- A. Archive the map with the incident number only
- B. Assign an owner to update the map and retest
- C. Increase the event severity without changing procedures
- D. Require staff to acknowledge the outage email

**Answer:** B
**Explanation:** An assigned, testable corrective action addresses the documented cause of delay. A report alone does not establish improvement.
**Not A:** Archiving the old map records the incident. It does not fix the missing dependencies that delayed restore.
**Not C:** Raising severity without a procedure change leaves the same delay in place. Improvement needs a testable action.
**Not D:** An email acknowledgment shows people saw the notice. It does not update the map or prove a faster restore.

## 10
No alert has fired, but an analyst searches old logs for signs of a technique described in a new advisory. What is this activity?
- A. Eradication
- B. Threat hunting
- C. Negotiation
- D. E-discovery

**Answer:** B
**Explanation:** Threat hunting is proactive. It looks for compromise that normal alerts may have missed.
**Not A:** Eradication removes the cause after compromise is found. This search is looking for signs, not removing them.
**Not C:** Negotiation handles an extortion demand with authorized leadership. Searching logs is not a payment discussion.
**Not D:** E-discovery preserves and produces records for a legal matter. This activity is a proactive hunt for missed compromise.
