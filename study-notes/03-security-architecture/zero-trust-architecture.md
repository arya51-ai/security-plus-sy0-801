# Zero Trust Architecture

**Domain:** 3.0 Security Architecture (19%)
**Objective:** 3.2 Manage the security architecture to best protect the infrastructure

**Zero Trust architecture (ZTA)** makes access decisions for a specific resource using current evidence. An office network address, a company laptop or a successful login does not by itself authorize access to every application. The useful question is **who, on which device, may do what, to which resource, under what conditions?**

## Separate four kinds of evidence

| Evidence | Question answered | Example |
| --- | --- | --- |
| User authentication | How confident are we that this is the claimed user? | The identity provider verifies the employee with multifactor authentication (MFA). |
| Device inventory | Which device is this, and who manages it? | Its device identity matches a registered laptop assigned to the employee. |
| Device health or posture | Does it currently meet the security baseline? | Current patch and protection status meet policy; the last report is recent enough to use. |
| Application access control | Is this subject allowed this particular operation? | A reviewer can read submitted expenses but cannot change payment instructions. |

**Device management** supplies two distinct inputs: inventory is a record, while health is a current assessment. A known laptop can be unhealthy, and a fully updated personal laptop can still be ineligible because the organization cannot verify or manage it. **Unknown** does not prove a device is unsafe, but it also cannot satisfy a requirement for verified health.

## Follow one request through the architecture

An auditor requests a read-only view of last quarter's invoices.

1. A **policy enforcement point (PEP)**, such as an application gateway, receives the request. It controls the connection to the resource.
2. The **policy engine (PE)** evaluates identity, device information, the requested action, resource sensitivity and relevant conditions. It makes and logs the grant, denial or revocation decision.
3. The **policy administrator (PA)** acts on that decision. It instructs the enforcement point to establish or close the authorized path.
4. The PEP permits and monitors the approved connection or blocks it. The application enforces invoice-level permissions. Permission to see invoices does not imply permission to approve payment.
5. If the device falls out of compliance, policy can call for re-evaluation, more evidence, restricted access or termination.

Memory cue: **engine decides, administrator directs, enforcement point enforces**. The engine and administrator together form the logical policy decision point. These are roles; a product may combine several.

The **control plane** carries access requests, policy decisions and instructions. The **data plane** carries the actual invoice data on the authorized path. An invoice upload is not a policy decision.

## Worked policy: compare similar requests

A support portal requires MFA for all users. Only managed, compliant devices may view customer records. Only supervisors can approve refunds.

- **Technician, compliant laptop, successful MFA:** allow authorized customer views. Deny refund approval because the role lacks that right. Repeating MFA cannot supply a missing permission.
- **Supervisor, registered laptop, stale health report:** obtain current posture evidence before allowing protected operations. The device inventory entry alone is insufficient.
- **Supervisor, compliant laptop, successful MFA:** allow the approved action within scope. A separate payroll app still requires its own decision.
- **Automated reporting service:** use a workload identity and limit it to its approved read operation. There is no human at a keyboard to answer a routine MFA prompt.

## Put it into operation

Inventory identities, devices, applications and dependencies before enforcing a rule. Map the normal workflow, decide what evidence the resource requires and place enforcement where it can control access. Test both a permitted action and a forbidden one. Log which condition caused a denial so support can distinguish stale device information from a missing entitlement.

Continuous evaluation does not require constant pop-ups. A policy can use fresh device and session signals without asking the user to authenticate on every click. Plan for unavailable identity or policy services too: a protected application should not silently grant broader access when evidence disappears.

## Exam traps

- A VPN protects a connection. It does not confer application rights.
- Segmentation can limit reachable resources but does not verify user identity or device health.
- Successful authentication and failed authorization are compatible outcomes.
- Choose the PE for a decision, the PA for directing a change and the PEP for stopping traffic.

Related: [Zero Trust fundamentals](../01-general-security-concepts/zero-trust-and-least-privilege.md) · [Identity management](identity-management.md) · [Failure modes](infrastructure-protection.md) · [Practice](../../practice-questions/d3-zero-trust-architecture.md)

## Sources

- [CompTIA SY0-801 objectives](../../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt), §3.2, Zero Trust architecture.
- [NIST SP 800-207](../../source-material/text/NIST.SP.800-207_Zero_Trust.txt), §§2.1, 3, 3.2–3.4, 7.3, tenets, logical components, deployment, decision inputs and migration.
- [CSF 2.0](../../source-material/text/NIST.CSWP.29_CSF_2.0.txt), ID.AM-01–03 and PR.AA-01–05; [NIST SP 800-53r5](../../source-material/d3/nist-controls.txt), AC-6 and SC-7(18).
- [Messer Zero Trust transcript](../../video-summaries/transcripts/06-zero-trust-comptia-security-sy0-801-v8-1-1.txt), adaptive identity and help desk permissions; [NIST SP 800-204](../../source-material/d3/nist-microservices.txt), §2.7.2.
