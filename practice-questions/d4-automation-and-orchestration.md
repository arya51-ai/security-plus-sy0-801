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

## 2
A workflow times out after submitting a ticket. Retrying the same event creates a second case. Which change most directly prevents recurrence?
- A. Schedule all case creation overnight
- B. Disable all retry logging
- C. Use a stable event identifier to update an existing case on retry
- D. Increase ticket priority after every retry

**Answer:** C
**Explanation:** An idempotent workflow checks whether the intended result already exists. A timeout does not prove that the first request failed.

## 3
A managed server's logging setting drifts from the declared standard. The controller restores it and verifies the effective value. Which use case is illustrated?
- A. Ticket enrichment
- B. Initial resource provisioning
- C. Predictive analysis
- D. Desired state management

**Answer:** D
**Explanation:** Reconciliation corrects a difference between actual and declared state. Initial provisioning creates the resource.

## 4
An isolation playbook must never automatically disconnect life-safety equipment. What is the strongest preventive guardrail?
- A. Review response duration each quarter
- B. Enforce target restrictions and route critical or unknown assets for human approval
- C. Increase the automation account's privileges to avoid errors
- D. Notify the service owner after isolation

**Answer:** B
**Explanation:** The guardrail prevents high-impact actions before execution. A later notification cannot prevent the disruption.

## 5
An analytics service learns each department's typical working hours and highlights current events that differ from those patterns. What is the main capability?
- A. Continuous deployment
- B. Manual ticket classification
- C. AI-augmented behavioral baselining
- D. Role provisioning

**Answer:** C
**Explanation:** A learned baseline supplies a reference for detecting deviations. A deviation requires context before it is treated as an incident.

## 6
A team wants to estimate next month's alert volume from two years of weekly case counts. Which capability best fits?
- A. Predictive analysis
- B. Chatbot retrieval of the current playbook
- C. Automatic provisioning of users
- D. Reconciliation of approved device settings

**Answer:** A
**Explanation:** Predictive analysis uses historical observations to estimate future outcomes. It does not by itself establish a present incident.

## 7
A release pipeline automatically builds and tests each change, but production deployment must await a designated reviewer. Which control should enforce the final requirement?
- A. A daily summary of completed releases
- B. A protected deployment approval gate
- C. An automatic retry after a failed test
- D. A branch activity dashboard

**Answer:** B
**Explanation:** A deployment gate blocks release until the required approval is recorded. Reporting after deployment cannot enforce prior authorization.

## 8
A workflow saves six minutes per case for 40 cases each week. Weekly oversight uses 90 minutes. What is the net weekly saving before other costs?
- A. 330 minutes
- B. 150 minutes
- C. 240 minutes
- D. 90 minutes

**Answer:** B
**Explanation:** Forty cases save 240 minutes gross. Subtracting 90 minutes of oversight leaves 150 minutes.

## 9
An assistant previously answered questions from a knowledge base. Now it chooses permitted tools, collects case context and proposes the next action. What changed most directly?
- A. It became a network management system
- B. It became a static benchmark
- C. It replaced the need for approval policy
- D. It gained agentic capabilities

**Answer:** D
**Explanation:** Agentic behavior includes selecting actions or tools to pursue a goal. Independent limits and approvals still apply.
