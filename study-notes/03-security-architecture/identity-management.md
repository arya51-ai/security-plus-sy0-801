# Identity Management in Architecture

**Domain:** 3.0 Security Architecture (19%)
**Objective:** 3.2 Manage the security architecture to best protect the infrastructure

An identity design has two separate jobs: **identify the person or workload** and **limit what that identity can do**. Automatic password management solves a different problem from excessive access.

## Least privilege access accounts: pick the right identity

| Account | Appropriate use | Boundary to protect |
| --- | --- | --- |
| Named standard user | Routine work by one employee | Give the employee only the data and actions required by the current job. |
| Privileged account or temporary elevated role | Specific administrative duties | Keep everyday activity separate. Limit the systems, actions and duration of elevation. |
| Service account | A process that operates without a person signing in for each job | Assign a business or technical owner, define where it runs and restrict its resource access. |
| Group Managed Service Account (gMSA) | A compatible Windows service on one or more authorized domain hosts | Let Windows manage the password. Independently control eligible hosts and service permissions. |

**Least privilege** means the minimum access needed to accomplish the assigned task. Define a subject, resource, permitted action and duration. “Finance staff need database access” is too broad. “Invoice reviewers can read assigned invoices while working in the review role” is enforceable.

**Separation of duties** addresses a different problem. A person who creates a supplier must not also authorize its first payment under a two-person rule. Each individual permission might be legitimate in isolation. The prohibited combination is what matters.

## Group Managed Service Accounts (gMSAs)

A gMSA is an Active Directory (AD) domain identity for services. A domain controller manages the password, and authorized hosts obtain the managed credential through the platform. Windows handles password changes, so service administrators need not coordinate manual password updates across a server farm.

The word **group** can be misleading. It does not mean a shared human login or a general-purpose permissions group. Ask two questions:

1. **Which hosts may use this identity?** Limit eligibility to the computers running the approved service. A security group of designated computer accounts can express that boundary.
2. **What may the identity access?** Grant only the resources and actions required by the service. Review direct permissions and group memberships. Password rotation does not remove inherited rights.

## Worked scenario: four reporting servers

Four load-balanced Windows hosts run the same supported report service. Every manual password change risks leaving one instance out of sync. The service reads approved sales views and writes completed reports to an output area.

Use one gMSA for that service on the four designated hosts. Grant read access to the views and the required write access to the output destination. Exclude unrelated hosts and administrative groups. Check that each instance can publish a report and that it has no permission to edit sales records.

When one host is retired, remove its eligibility. If a new payroll service starts, assess its separate access needs. Reusing the sales identity would give unlike workloads a combined set of permissions and make their activity harder to distinguish.

## Privilege creep: solve the transfer, not the password

**Privilege creep** is the gradual accumulation of rights beyond current need. It often appears when access is added for a new job without removing permissions from the last one.

**Example:** A purchasing clerk moves into accounts payable. The new role permits payment approval. Old group membership still permits supplier creation. The employee now has both sides of a transaction that policy requires two people to perform.

1. Compare effective permissions with the new job, including direct grants and group-derived access.
2. Have the responsible owner validate required rights. Remove obsolete grants and conflicting combinations.
3. If transition work is essential, document a narrow, expiring exception that still respects separation of duties.
4. Verify allowed work succeeds and obsolete actions are denied. Repeat reviews periodically, at transfers and on departure.

Memory cue: **join, move, leave**. Provision the role, replace obsolete access when moving, and revoke access on exit. Expiration keeps a short assignment from becoming permanent.

## Exam traps

- “The password changes automatically but the service can edit payroll” is an authorization problem.
- MFA verifies a person more strongly. It does not remove stale group membership.
- A gMSA can serve one host as well as a farm. Confirm the workload supports it.
- A role change can create both privilege creep and a separation-of-duties violation. Identify whether the question asks for the cause or the conflicting capability.

Related: [Zero Trust architecture](zero-trust-architecture.md) · [Secure access](secure-communication-and-access.md) · [Identity and access operations](../04-security-operations/identity-and-access-management.md) · [Practice](../../practice-questions/d3-identity-management.md)

## Sources

- [CompTIA SY0-801 objectives](../../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt), §3.2, Identity management.
- [Microsoft Entra: Secure gMSAs](../../source-material/d3/gmsa-entra.txt), Benefits, Using gMSAs and Assess gMSA security posture; [Microsoft Windows Server: Manage gMSAs](../../source-material/d3/gmsa-hosts.txt), The domain controller manages, and the host retrieves and Prerequisites.
- [NIST SP 800-53r5](../../source-material/d3/nist-controls.txt), AC-2, AC-5, AC-6(2) and (7), PS-5; [CSF 2.0](../../source-material/text/NIST.CSWP.29_CSF_2.0.txt), PR.AA-01, 03 and 05.
- [Messer Zero Trust transcript](../../video-summaries/transcripts/06-zero-trust-comptia-security-sy0-801-v8-1-1.txt), temporary elevation and automatic revocation; [NIST SP 800-207](../../source-material/text/NIST.SP.800-207_Zero_Trust.txt), §§2.1 and 7.3, non-person entities.
