# Defense in Depth

**Domain:** 1.0 General Security Concepts (16%)
**Objective:** 1.1
**Source video:** [Defense in Depth](https://www.youtube.com/watch?v=wBTMyD_lp_A)
**Video summary:** [video-summaries/02-defense-in-depth.md](../../video-summaries/02-defense-in-depth.md)

A thief copies a master key and walks past the front desk. The server room still needs a badge, the rack is locked, and the stolen drive is encrypted. One control failed and the data is still safe. That is **defense in depth**.

## Definition
Defense in depth means layering multiple security controls so that no single control has to stop every attack. If one control fails, another control can still block or contain the attacker.

## Why it matters
- An unpatched server can be shielded by a firewall until the patch is installed.
- Layering also limits blast radius: one compromised device should not give free movement across the organization.

## The layers
- **Physical:** locked doors, fences, locked racks, cameras. Physical access can expose hardware even when network access is restricted.
- **Technical:** firewalls, MFA, centralized authentication such as Active Directory, full-disk encryption so stolen hardware does not yield readable data.
- **Administrative / managerial:** building access policies, onboarding and offboarding procedures, backup-media handling rules.

## Typical baseline stack
- Firewall between the organization and the internet, plus internal firewalls
- Intrusion prevention system
- Screened subnet for public services
- VPN for authorized remote access
- MFA
- Password storage using a separate salt per password and a cost-adjustable password hashing scheme
- Access badges
- Antivirus / anti-malware
- Security guards

## Exam checklist
- No single control is enough.
- Defense in depth = layered controls.
- A compensating control such as a firewall can protect an unpatched system until remediation.

## Worked example: a public tracking portal

A shipping company needs customers to check deliveries, but only warehouse staff should see the internal inventory system.

1. Put the public tracking service on a **screened subnet**. Permit the public web traffic it needs, without opening the internal network to customers.
2. Use an **internal firewall** to restrict which services the portal can reach. Even if the perimeter admits the connection, the inventory system still has its own boundary.
3. Require staff to authenticate with MFA and authorize only the inventory actions their roles need. A valid staff login need not grant permission to change stock counts.
4. Review access logs. If a control fails, the records help determine which resources were affected.

**Second test:** if a locked rack is opened and a powered-off disk is removed, the door and camera cannot protect the contents. Disk encryption with separately protected keys still can.

## Exam traps

- Ask **what still works if the first control fails?** Two identical gateways that enforce the same mistaken rule can keep service available without correcting the access decision.
- Defense in depth describes the overall design. A temporary firewall restriction **compensates** for a delayed patch; the patch is still required.
- A camera can help detect an event. A locked door can prevent entry. Both belong in a layered design.

## Related notes

[Obfuscation and Cryptographic Tools](obfuscation-and-crypto-tools.md) · [Zero Trust and Least Privilege](zero-trust-and-least-privilege.md) · [Practice questions](../../practice-questions/d1-defense-in-depth.md)

## Sources

- [CompTIA SY0-801 v2.0, objective 1.1](../../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt)
- [Messer transcript 02: Defense in Depth](../../video-summaries/transcripts/02-defense-in-depth-comptia-security-sy0-801-v8-1-1.txt)
- [Messer transcript 07: Security Controls](../../video-summaries/transcripts/07-security-controls-comptia-security-sy0-801-v8-1-1.txt)
- [Messer transcript 04: Authentication, Authorization, and Accounting](../../video-summaries/transcripts/04-authentication-authorization-and-accounting-comptia-security-sy0-801-v8-1-1.txt)
- [NIST SP 800-207 §2.1, tenets 2–6](../../source-material/text/NIST.SP.800-207_Zero_Trust.txt)
- [NIST SP 800-111, storage encryption scopes](../../source-material/d1/nist-sp-800-111.txt)
- [NIST SP 800-63B-4 §3.1.1.2, password verifiers](../../source-material/d1/nist-800-63b-4.txt)
