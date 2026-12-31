# Third-Party Risk

**Domain:** 5.0 Security Program Management and Oversight (14%)
**Objective:** 5.3 Explain the assessment and management processes associated with third-party risk

**Third-party risk** is exposure created by depending on another organization, including its suppliers. A payroll provider can meet an uptime target while mishandling employee data. Ask about both service performance and control effectiveness.

## Before purchase: what answer does the buyer need?

- **Expression of interest (EOI):** “Who wants to participate and has the capacity?” Useful for a shortlist before detailed bids.
- **Request for information (RFI):** “What options exist?” A buyer still learning about payroll platforms asks how suppliers handle data location and retention.
- **Request for proposal (RFP):** “How would you meet these requirements?” Compare proposed solutions, implementation schedules, costs and safeguards.
- **Request for quote (RFQ):** “What will you charge for this defined purchase?” Compare prices for an already specified service and quantity.

These are decision cues, not a universal sequence. **Due diligence** means verifying suitability before committing: identify data and service dependencies, review the provider's evidence, capacity and subcontractors, and document gaps. If an evaluator owns shares in a bidder, disclose the **conflict of interest** and arrange impartial evaluation under the procurement policy. A good proposal does not resolve a biased selection process.

## Which document is missing?

### One relationship, multiple projects

The **master services agreement (MSA)** establishes reusable terms across engagements, such as confidentiality, liability, audit rights and termination. A **statement of work (SOW)** defines one assignment: migrate payroll by June, deliver reconciled records and obtain sign-off. A second project can have its own SOW under the same MSA.

A **non-disclosure agreement (NDA)** limits use or disclosure of protected information. A buyer may need one before sharing sample documents with bidders. An NDA does not define project acceptance or authorize access.

### A target versus a promise

A **service-level objective (SLO)** is the target, such as 99.9% monthly availability. A **service-level agreement (SLA)** records service commitments and consequences such as credits for missing the target. An internal SLO can exist without a customer agreement. The measured value is the indicator, not the target.

**Example:** a 30-day month has 43,200 minutes. With no excluded minutes, 99.9% permits 43.2 minutes of downtime. A 50-minute outage misses that target. Check the agreement's measurement window, exclusions and remedies before promising a credit.

### Cooperation between organizations

Use **memorandum of understanding (MOU)** for broad shared goals, such as two hospitals agreeing to cooperate during disruptions. Use **memorandum of agreement (MOA)** when the emphasis is specific responsibilities, such as which hospital supplies space and which supplies staff. Legal effect depends on the actual terms and applicable authority; the labels alone do not settle enforceability.

## During service and at exit

1. **Vendor registry:** maintain supplier, service, data handled, internal owner, criticality, dependencies, contract dates and review status. Prioritize the provider whose loss would halt payroll.
2. **Service-level monitoring:** compare actual performance with the agreed measure and escalate deviations. This answers a different question from compliance.
3. **Vendor assessment:** check the evidence against requirements. A compliance **attestation** makes a specified claim. Verify who issued it, the covered service, period, exclusions and exceptions. A clean report for another division is weak evidence.
4. **Right to audit:** negotiate what evidence or independent review the customer can require, frequency and remediation terms. For a penetration-testing assurance report, confirm authorization, scope and limitations. **Rules of engagement (ROE)** define permitted boundaries; a general audit clause is not blanket permission. See [assessment governance](penetration-testing.md).
5. **Exit:** agree on transition help, return or appropriate disposal of records and removal of access. Verify completion. An unusable export format or prohibitive exit fee creates **vendor lock-in**, even when cancellation is allowed.

## Constraints that change the decision

- **Staffing and resources:** reviewers need time and relevant expertise. If capacity is limited, prioritize critical suppliers and evaluate independent reports before duplicating work.
- **Environment and assurance mechanisms:** a shared service may limit direct reviews. Check whether independent evidence actually includes your service and raise uncovered requirements with the owner.
- **Geography, jurisdiction, law and regulation:** identify where data is handled and which obligations apply. Have the appropriate legal reviewers resolve conflicts before signing.
- **Finance and return on investment (ROI):** compare benefits with implementation, monitoring, disruption and transition costs. A low monthly fee can conceal an expensive exit.

## Exam traps

- An RFP can contain prices. Choose RFQ when the specification is fixed and the missing answer is price.
- The right to obtain evidence is not evidence that a control works.
- Outsourcing a service does not automatically outsource legal responsibility.

**Memory hook:** Market = RFI. Interest = EOI. Solution = RFP. Price = RFQ. Relationship = MSA. Assignment = SOW. Target = SLO. Promise = SLA.

Related: [Risk management](risk-management.md) · [Audit evidence](audits-and-assessments.md) · [Practice](../../practice-questions/d5-third-party-risk.md)

## Sources

- [CompTIA SY0-801 v2.0, §5.3: selection, agreements, monitoring and constraints](../../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [Messer 27, supply-chain dependencies](../../video-summaries/transcripts/27-supply-chain-threat-vectors-comptia-security-sy0-801-v8-2-3.txt)
- [NIST CSF 2.0, Appendix A, GV.SC-01–10](../../source-material/text/NIST.CSWP.29_CSF_2.0.txt) · [NIST SP 800-53r5, SA-9 and PS-6](../../source-material/d5/controls.txt)
- [Public procurement glossary excerpts: EOI, RFI, RFP, RFQ, SOW and memoranda](../../source-material/d5/procurement-glossary.txt) · [Georgia GTA, §§2.3.9, 2.6.5 and conflict-of-interest provisions](../../source-material/d5/procurement-manual.txt)
- [Google SRE, Service Level Objectives: indicators, objectives and agreements](../../source-material/d5/service-levels.txt)
- [Interagency third-party guidance, contract negotiation, ongoing monitoring and termination](../../source-material/d5/vendor-oversight.txt) · [NIST SP 800-115, §6 and Appendix B: consent and ROE](../../source-material/d5/assessment-authority.txt)
