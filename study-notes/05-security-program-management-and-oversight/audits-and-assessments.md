# Audits and Assessments

**Domain:** 5.0 Security Program Management and Oversight (14%)
**Objective:** 5.5 Explain concepts associated with audit and assessment activities

An **assessment** evaluates a condition or control against expectations. An **audit** is a structured examination of evidence against defined criteria, with findings reported to the appropriate audience. To judge a result, ask who performed the work, what criteria applied, what period it covered and what evidence supports it.

## Mandate versus scope

The **audit charter** sets the internal audit function's purpose, authority, responsibilities and reporting relationship. The **audit committee** provides oversight, reviews plans and receives significant findings. The business still owns its controls and corrective actions. Auditors assessing their own operational work face an independence problem.

An **engagement plan** narrows the mandate to a specific objective, process, location, time period, exclusions and criteria. **Frequency** follows applicable obligations and risk. An annual audit plan does not mean every process must be audited exactly once per year. A major change or persistent finding can justify an earlier review.

## Identify the engagement

- **Self-assessment:** the process owner checks its own controls. Useful for readiness, but it lacks independent assurance.
- **Internal compliance audit:** an internal team checks adherence to obligations. It can be independent of the business unit it reviews.
- **External assessment or examination:** an outside party evaluates the defined subject. Look for the mandate: a supervisory authority examining a regulated institution signals a **regulatory examination**; a customer requiring an impartial outside opinion signals an **independent third-party audit**. Being external alone does not resolve conflicts of interest.
- **Gap analysis:** compare today's state with a required or desired state and identify missing outcomes. Example: a target requires reviews in 12 branches, but only 9 have evidence. The gap is 3 branches.
- **Benchmarking:** compare a measure against an established reference, baseline or peer group. A 75% completion rate may exceed a peer median of 70% while still missing a 100% obligation.

## Choose criteria before gathering evidence

A **framework** organizes outcomes; a **standard** specifies requirements or criteria. Check applicability before judging conformity. An **industry-based** requirement might cover card processing. An **international** standard might supply common criteria across countries. A **region-specific** requirement might cover operations in one jurisdiction. Multiple requirements can apply to the same process.

Threat references can organize the context of a review without supplying its pass/fail criteria:

- **MITRE ATT&CK:** a knowledge base of behaviors observed in the real world. Cue: common vocabulary for classifying reported behavior.
- **Cyber Kill Chain:** a seven-stage model. Cue: a report organized by phases over time.
- **Diamond Model of Intrusion Analysis:** represents an event through relationships among adversary, capability, infrastructure and victim. Cue: four connected features.

## What does the evidence actually show?

Management's **assertion** is “Every leaver's building access was removed on time.”

1. A **questionnaire or survey** gathers comparable responses from branch managers. It shows what they say happens.
2. An **interview** lets a reviewer clarify how branches handle exceptional departures. A detailed answer is still a statement.
3. **Sampling** examines a subset of the relevant population. Select from the full leavers list for the period, including different branches, and compare departure dates with dated revocation records. Sampling only completed tickets risks missing people for whom no ticket exists.
4. Reconcile contradictions. If three sampled departures lack evidence, report what was observed, the sample size and its limits. Missing proof does not automatically establish the exact failure rate across the entire workforce.

**Functional testing** asks whether a control performs its required function, such as whether an expired badge is denied in an approved control check. **Behavioral testing** focuses on observed responses, such as whether reception follows the visitor escalation procedure during an authorized exercise. Identify whether the question asks about system output or actual conduct.

## Close the finding

Record the criterion, observed condition, evidence, impact and recommended change. Management assigns an owner and date. Follow up with evidence that the change works and report unresolved risk. A promise to fix something is a response, not proof of closure.

## Exam traps

- Charter = continuing authority. Scope = boundaries of one review.
- A survey of every manager still measures reported practice, not every underlying event.
- A favorable benchmark cannot override a contractual requirement.
- A regulatory examination and a customer-commissioned audit can both be external.

**Memory hook:** Who asked? What rule? Which records? What changed?

Related: [Assessment authorization and reporting](penetration-testing.md) · [Compliance](compliance.md) · [Practice](../../practice-questions/d5-audits-and-assessments.md)

## Sources

- [CompTIA SY0-801 v2.0, §5.5: data gathering, scoping, engagements and testing](../../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt)
- [IIA Model Internal Audit Charter, Authority, Independence and Responsibilities](../../source-material/d5/audit-charter.txt) · [PCAOB AS 1105, inquiry, sampling and conflicting evidence](../../source-material/d5/audit-evidence.txt)
- [NIST SP 800-53r5, CA-2, CA-2(1), CA-5](../../source-material/d5/controls.txt) · [NIST CSF 2.0, §3: Profiles, gap analysis and Tiers](../../source-material/text/NIST.CSWP.29_CSF_2.0.txt) · [Interagency guidance, audit reports](../../source-material/d5/vendor-oversight.txt)
- [MITRE ATT&CK, overview](../../source-material/frameworks/mitre-attack-enterprise-overview.txt) · [Lockheed Martin, seven-stage model](../../source-material/d5/kill-chain.txt) · [Diamond Model, abstract](../../source-material/d5/diamond.txt)
- [NIST SP 800-50r1, §2.4: behavior and measures](../../source-material/d5/learning.txt)
