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
- A. Volume encryption with the recovery key kept apart
- B. A second camera covering the same exit door
- C. An encrypted VPN tunnel for staff working remotely
- D. A stricter visitor sign-in and escort policy

**Answer:** A
**Explanation:** Volume encryption continues to protect stored files after a physical boundary fails. The VPN protects data in transit.
**Not B:** Another camera can help detect a removal. Once the laptop is gone, the camera cannot keep the files on its drive unreadable.
**Not C:** A VPN encrypts traffic while staff work remotely. The laptop was powered off and carried out, so the files were at rest.
**Not D:** A visitor policy can reduce unauthorized entry. After the laptop left the building, that policy no longer protects the stored files.

## 2
Customers must reach a public tracking portal without gaining direct network access to the warehouse. Which arrangement most directly preserves this separation?
- A. Two redundant public gateways with identical internal routes
- B. A public portal on the warehouse subnet with additional audit logs
- C. A screened subnet with restricted connections to internal services
- D. A second internet provider serving the existing flat network

**Answer:** C
**Explanation:** A screened subnet separates public services from the internal network. Internal restrictions still apply after traffic reaches the portal.
**Not A:** Redundant gateways can keep a service available. Identical internal routes still let public traffic follow the same path into the warehouse.
**Not B:** Extra logs can record activity after the fact. Placing the portal on the warehouse subnet still gives customers a path onto that internal network.
**Not D:** A second internet provider adds an alternate path to the internet. A flat network still leaves the warehouse reachable from the public side.

## 3
A company already requires MFA for its VPN. A review finds that anyone admitted to the VPN can edit every department’s records. Which layer addresses the remaining risk?
- A. Require another MFA prompt at the start of the VPN session
- B. Enforce role-based permissions in each records application
- C. Retain VPN connection logs for a longer audit period
- D. Add a second VPN gateway for failover

**Answer:** B
**Explanation:** MFA establishes identity at the boundary. Resource-specific authorization limits what authenticated users can do afterward.
**Not A:** Another MFA prompt still only proves identity at the VPN. It does not limit which department records an admitted user can edit.
**Not C:** Longer log retention helps reconstruct later what happened. It does not stop an admitted user from editing every department's records.
**Not D:** A second VPN gateway can keep remote access available. Failover does not add authorization inside the records applications.

## 4
A team deploys two gateways for failover, both using the same access policy. An incorrect permission in that policy admits more users than intended. Which addition can still enforce the intended restriction?
- A. Synchronize the two gateways more often
- B. Add another gateway with the same configuration
- C. Increase capacity on the standby gateway
- D. Apply separate application-level access checks

**Answer:** D
**Explanation:** Redundant gateways repeat the same policy decision. A separately enforced application rule can still reject an unauthorized action.
**Not A:** Faster synchronization copies the same policy to both gateways. The mistaken permission would still be applied in both places.
**Not B:** Another gateway with the same configuration repeats the same access decision. It cannot correct a permission that is already wrong.
**Not C:** More standby capacity helps the service stay available. It does not change which users the shared policy admits.
