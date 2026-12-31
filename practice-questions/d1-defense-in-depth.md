# Practice: Defense in Depth

- [Study note](../study-notes/01-general-security-concepts/defense-in-depth.md)
- [CompTIA SY0-801 v2.0, objective 1.1](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt)
- [Messer transcript 02: Defense in Depth](../video-summaries/transcripts/02-defense-in-depth-comptia-security-sy0-801-v8-1-1.txt)
- [Messer transcript 07: Security Controls](../video-summaries/transcripts/07-security-controls-comptia-security-sy0-801-v8-1-1.txt)
- [Messer transcript 04: Authentication, Authorization, and Accounting](../video-summaries/transcripts/04-authentication-authorization-and-accounting-comptia-security-sy0-801-v8-1-1.txt)
- [NIST SP 800-207 §2.1, tenets 2–6](../source-material/text/NIST.SP.800-207_Zero_Trust.txt)
- [NIST SP 800-111, storage encryption scopes](../source-material/d1/nist-sp-800-111.txt)
- [NIST SP 800-63B-4 §3.1.1.2, password verifiers](../source-material/d1/nist-800-63b-4.txt)

## 1
A warehouse has badge readers and cameras. A powered-off laptop is nevertheless removed from the building. Which added layer would best protect the files on its internal drive?
- A. Volume encryption with the recovery key kept separately
- B. A second camera at the exit
- C. An encrypted VPN connection for remote work
- D. A stricter visitor sign-in policy

**Answer:** A
**Explanation:** Volume encryption continues to protect stored files after a physical boundary fails. The VPN protects data in transit.

## 2
Customers must reach a public tracking portal without gaining direct network access to the warehouse. Which arrangement most directly preserves this separation?
- A. Two redundant public gateways with identical internal routes
- B. A public portal on the warehouse subnet with additional audit logs
- C. A screened subnet with restricted connections to internal services
- D. A second internet provider serving the existing flat network

**Answer:** C
**Explanation:** A screened subnet separates public services from the internal network. Internal restrictions still apply after traffic reaches the portal.

## 3
A company already requires MFA for its VPN. A review finds that anyone admitted to the VPN can edit every department’s records. Which layer addresses the remaining risk?
- A. Require another authentication prompt at VPN connection
- B. Enforce role-based permissions in each records application
- C. Retain VPN connection logs for a longer period
- D. Add a second VPN gateway for failover

**Answer:** B
**Explanation:** MFA establishes identity at the boundary. Resource-specific authorization limits what authenticated users can do afterward.

## 4
A team deploys two gateways for failover, both using the same access policy. An incorrect permission in that policy admits more users than intended. Which addition can still enforce the intended restriction?
- A. Synchronize the gateways more often
- B. Add another gateway with the same configuration
- C. Increase capacity on the standby gateway
- D. Apply independent application-level access checks

**Answer:** D
**Explanation:** Redundant gateways repeat the same policy decision. A separately enforced application rule can still reject an unauthorized action.
