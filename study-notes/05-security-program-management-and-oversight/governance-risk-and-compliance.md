# Governance, Risk, and Compliance Artifacts

**Domain:** 5.0 Security Program Management and Oversight (14%)
**Objective:** 5.1 Explain the importance of governance, risk, and compliance artifacts

A clinic says, “Protect patient records.” An auditor asks which devices must use encryption. A technician asks how to prepare a replacement laptop. Those are three different needs: a **policy**, a **standard** and a **procedure**.

## Who decides what?

**Governance** sets direction, assigns authority and reviews results. **Risk management** weighs what could go wrong against business objectives and chooses a response. **Compliance** checks whether applicable legal, regulatory, contractual and internal requirements are met. An artifact is a document or record that makes one of those decisions or activities visible.

For example, management assigns the clinic director responsibility for patient data. The director identifies loss of mobile devices as a risk. A compliance reviewer compares a sample of device records with the adopted encryption standard. A written standard alone cannot show that the devices met it.

## Match the artifact to the decision

- **Policy:** management's required outcome, who it covers and who is accountable. “Only approved devices may store restricted records.” See [the ten policy families](policies.md).
- **Standard:** a mandatory, verifiable requirement implementing policy. A password standard sets required properties, a physical security standard specifies restricted areas and entry requirements, and an encryption standard identifies approved protection for stored or transmitted data.
- **Baseline:** an approved starting configuration or minimum set of controls against which changes and deviations can be checked. A laptop baseline might include the encryption standard and an automatic lock setting. Revisit it through change control when requirements change.
- **Procedure:** instructions for performing work consistently. A **standard operating procedure (SOP)** describes a recurring process such as onboarding, including approvals and records. A **runbook** focuses on a particular operational task or event, such as restoring the appointment service and checking that bookings are available. They can overlap.
- **Plan:** a coordinated response to a situation. It identifies responsibilities, dependencies, priorities and when to act. One plan can refer to several runbooks.

## When the question asks for guidance

A **guideline** recommends a way to meet an obligation. Ask what the reader needs:

- **Benchmark:** a comparison point. How do our settings compare with a published recommendation?
- **Advisory:** a notice about a particular issue and recommended action. Which change deserves attention now?
- **Implementation guide:** practical advice for applying a requirement to a product or environment. How could we meet the standard here?
- **Reference architecture:** a reusable design showing components and relationships. How should the parts fit together across multiple clinics?

A benchmark can inform a baseline. If management formally adopts selected recommendations as required settings, those settings become mandatory locally. A **Request for Comments (RFC)** is a publication in a series that includes Internet standards and informational documents. Check its status and the organization's adopted requirements before treating it as binding.

## Continuity or recovery?

**Business continuity planning (BCP)** keeps essential business functions operating during disruption. **Disaster recovery planning (DRP)** addresses recovery of IT systems and infrastructure after serious disruption. A [business impact analysis](risk-management.md) identifies which services matter most, their dependencies and how damage grows with time.

During a flood, staff take appointments by phone using an approved paper log. That is continuity. Restoring the scheduling platform at an alternate site is disaster recovery. The two efforts can run simultaneously. The plan assigns responsibility for reconciling the paper log after restoration so the clinic does not lose appointments.

## Exam traps

- “Must” can signal either policy or standard. A broad obligation points to policy; a measurable specification points to a standard.
- “Standard” in SOP does not turn instructions into a technical standard.
- A supplier advisory recommends a response. It does not approve a production change.
- A recovered server does not prove that staff can deliver the business service.

**Memory hook:** Policy sets the rule. Standards set the bar. Procedures give the steps. Plans coordinate people. Guidelines offer advice.

Related: [Change management](../01-general-security-concepts/change-management.md) · [Compliance](compliance.md) · [Practice](../../practice-questions/d5-governance-risk-and-compliance.md)

## Sources

- [CompTIA SY0-801 v2.0, §5.1: artifact types and examples](../../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt)
- [NIST CSF 2.0, §§3–4 and Appendix A: GV.RM, GV.RR, GV.PO, GV.OV](../../source-material/text/NIST.CSWP.29_CSF_2.0.txt)
- [Colorado OIT glossary: policy, standard, procedure, guideline](../../source-material/d5/policy-examples.txt) · [NIST SP 800-53r5, CM-2: baseline](../../source-material/d5/controls.txt)
- [RFC 1796, status and introduction](../../source-material/d5/rfc.txt) · [Messer 08, change approval example](../../video-summaries/transcripts/08-change-management-comptia-security-sy0-801-v8-1-2.txt)
- [NIST SP 800-61r3, §2: policies, procedures and playbooks](../../source-material/text/NIST.SP.800-61r3_Incident_Response.txt) · [NIST SP 800-34r1, §§2.2.1, 2.2.6 and 3.2: BCP, DRP, BIA](../../source-material/d5/continuity.txt)
