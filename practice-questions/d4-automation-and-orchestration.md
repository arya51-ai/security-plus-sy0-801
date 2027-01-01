# Practice: Automation and Orchestration

[Study note](../study-notes/04-security-operations/automation-and-orchestration.md) · [CompTIA §4.6](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [Microsoft Sentinel](../source-material/d4/soar.txt) · [Idempotence](../source-material/d4/idem.txt) · [Ansible desired state](../source-material/d4/config.txt) · [Deployment approvals](../source-material/d4/approvals.txt) · [AI agents](../source-material/d4/agent.txt) · [Predictive analytics](../source-material/d4/predict.txt) · [Behavior analytics](../source-material/d4/ueba.txt) · [AWS delivery and deployment](../source-material/d4/cd.txt)

## 1
An alert automatically triggers an inventory lookup, a ticket update, an approval request and an endpoint action across different products. What best describes the overall workflow?
- A. Orchestration
- B. Single-system scripting
- C. Log normalization
- D. Configuration benchmarking

**Answer:** A
**Explanation:** Orchestration coordinates tasks and decisions across systems. A single script or connector is only one possible part of the workflow.
**Not B:** A script automates a task on one system. This workflow hands work across inventory, tickets, approval and the endpoint.
**Not C:** Log normalization aligns field names and times. The workflow is coordinating actions, not reshaping log records.
**Not D:** Configuration benchmarking compares settings to a checklist. The alert is driving a multi-product response, not a benchmark run.

## 2
A workflow times out after submitting a ticket. Retrying the same event creates a second case. Which change most directly prevents recurrence?
- A. Schedule all case creation overnight
- B. Disable all retry logging
- C. Update the existing case on retry
- D. Increase ticket priority after every retry

**Answer:** C
**Explanation:** An idempotent workflow checks whether the intended result already exists. A timeout does not prove that the first request failed.
**Not A:** Moving creation overnight does not stop a retry from opening a second case. The workflow still needs a stable event key.
**Not B:** Hiding retry logs makes duplicates harder to see. The fix is to update the existing case, not to stop recording retries.
**Not D:** Raising priority on each retry treats the symptom. The second case should never have been created.

## 3
A managed server's logging setting drifts from the declared standard. The controller restores it and verifies the effective value. Which use case is illustrated?
- A. Ticket enrichment
- B. Initial resource provisioning
- C. Predictive analysis
- D. Desired state management

**Answer:** D
**Explanation:** Reconciliation corrects a difference between actual and declared state. Initial provisioning creates the resource.
**Not A:** Ticket enrichment adds context to a case. The controller is restoring a drifted logging setting, not filling a ticket.
**Not B:** Initial provisioning creates the server. This server already exists; the controller is correcting drift.
**Not C:** Predictive analysis estimates future outcomes from history. Restoring a declared setting is reconciliation, not a forecast.

## 4
An isolation playbook must never automatically disconnect life-safety equipment. What is the strongest preventive guardrail?
- A. Review response duration each quarter
- B. Restrict targets and require human approval
- C. Increase the automation account's privileges to avoid errors
- D. Notify the service owner after isolation

**Answer:** B
**Explanation:** The guardrail prevents high-impact actions before execution. A later notification cannot prevent the disruption.
**Not A:** A quarterly duration review happens after actions run. It cannot stop an automatic disconnect of life-safety gear.
**Not C:** Broader privileges make a mistaken isolation easier, not safer. Critical targets need tighter limits, not more rights.
**Not D:** Notice after isolation cannot undo a treatment interruption. Approval must happen before the disconnect.

## 5
An analytics service learns each department's typical working hours and highlights current events that differ from those patterns. What is the main capability?
- A. Continuous deployment
- B. Manual classification of open tickets
- C. AI-augmented behavioral baselining
- D. Role provisioning

**Answer:** C
**Explanation:** A learned baseline supplies a reference for detecting deviations. A deviation requires context before it is treated as an incident.
**Not A:** Continuous deployment releases changes that pass checks. Learning working hours is behavior analysis, not a release pipeline.
**Not B:** Manual classification is a person sorting tickets. The service is learning patterns and flagging deviations on its own.
**Not D:** Role provisioning assigns approved access. The service is comparing activity to learned hours, not creating accounts.

## 6
A team wants to estimate next month's alert volume from two years of weekly case counts. Which capability best fits?
- A. Predictive analysis
- B. Chatbot retrieval of the current playbook
- C. Automatic provisioning of users
- D. Reconciliation of approved device settings

**Answer:** A
**Explanation:** Predictive analysis uses historical observations to estimate future outcomes. It does not by itself establish a present incident.
**Not B:** A chatbot retrieves an approved playbook. It does not estimate next month's volume from two years of counts.
**Not C:** User provisioning creates accounts after an approved hire. That does not forecast alert volume.
**Not D:** Reconciliation restores declared device settings. The team wants a future estimate, not a configuration fix.

## 7
A release pipeline automatically builds and tests each change, but production deployment must await a designated reviewer. Which control should enforce the final requirement?
- A. A daily summary of completed releases
- B. A protected deployment approval gate
- C. An automatic retry after a failed test
- D. A branch activity dashboard

**Answer:** B
**Explanation:** A deployment gate blocks release until the required approval is recorded. Reporting after deployment cannot enforce prior authorization.
**Not A:** A daily summary reports releases after they happen. It cannot hold production until a reviewer approves.
**Not C:** A retry reruns a failed test. It does not wait for the designated reviewer before production.
**Not D:** A branch dashboard shows activity. Visibility is not a gate that blocks deployment.

## 8
A workflow saves six minutes per case for 40 cases each week. Weekly oversight uses 90 minutes. What is the net weekly saving before other costs?
- A. 330 minutes
- B. 150 minutes
- C. 240 minutes
- D. 90 minutes

**Answer:** B
**Explanation:** Forty cases save 240 minutes gross. Subtracting 90 minutes of oversight leaves 150 minutes.
**Not A:** 330 minutes adds the 90 minutes of oversight to the 240 minutes saved. Oversight is a cost, so it is subtracted.
**Not C:** 240 minutes is the gross saving from 40 cases. Net saving still subtracts the 90 minutes of weekly oversight.
**Not D:** 90 minutes is the oversight time alone. Net saving is 240 minutes saved minus that oversight.

## 9
An assistant previously answered questions from a knowledge base. Now it chooses permitted tools, collects case context and proposes the next action. What changed most directly?
- A. It became a network management system
- B. It became a static benchmark
- C. It replaced the need for approval policy
- D. It gained agentic capabilities

**Answer:** D
**Explanation:** Agentic behavior includes selecting actions or tools to pursue a goal. Independent limits and approvals still apply.
**Not A:** A network management system polls device health. Choosing tools to assemble case context is agentic assistance, not NMS.
**Not B:** A static benchmark is a fixed checklist of settings. The assistant now selects tools and proposes actions.
**Not C:** Agentic tools still need independent limits and approvals. Choosing a next step does not replace policy.

## 10
What is the clearest sign that automated account creation has improved efficiency?
- A. Staff say the tool looks modern
- B. The script has more lines of code
- C. Accounts take 2 minutes, down from 25
- D. More people have administrator rights

**Answer:** C
**Explanation:** Measure time saved per task against a baseline.
**Not A:** A modern look is not a measured outcome. Efficiency is shown by time saved against the old baseline.
**Not B:** More lines of code do not prove faster work. The useful measure is minutes per account.
**Not D:** Extra administrator rights are a privilege problem. Efficiency is less time per account, not broader access.

## 11
A tool learns normal sign-in hours for each user and flags sharp departures. What is this?
- A. Anomaly detection
- B. Version control
- C. Input validation
- D. Key stretching

**Answer:** A
**Explanation:** Anomaly detection compares activity to a baseline. A new shift pattern can cause a false positive.
**Not B:** Version control tracks changes to files or code. Flagging odd sign-in hours is behavior analysis, not source history.
**Not C:** Input validation checks data a program accepts. This tool compares sign-in times to a learned baseline.
**Not D:** Key stretching slows password guessing by hashing repeatedly. It does not learn a user's normal hours.
