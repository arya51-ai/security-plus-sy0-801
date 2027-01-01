# Authentication, Authorization, and Accounting

**Domain:** 1.0 General Security Concepts (16%)
**Objective:** 1.1
**Source video:** [Authentication, Authorization, and Accounting](https://www.youtube.com/watch?v=MwEY32PWy0c)
**Video summary:** [video-summaries/04-aaa.md](../../video-summaries/04-aaa.md)

A hotel clerk signs in, opens a booking and tries to issue a refund. Three questions follow. Is this really the clerk? May a clerk issue refunds? What gets written down? Those are **authentication**, **authorization** and **accounting**.

## Identification comes first
Identification is the claim of identity, usually a username. Authentication is proving that claim.

## The three A's
- **Authentication:** prove you are who you say you are. Often a password or another factor.
- **Authorization:** after identity is proven, grant the access that person should have. Finance staff and marketing staff should see different files.
- **Accounting:** record logon, resource use, and logoff so activity can be reconstructed later.

## AAA server flow
A virtual private network (VPN) concentrator can delegate authentication to a central AAA server. The server checks the required evidence and returns a decision. The concentrator enforces the permitted access; applications can impose their own authorization checks.

## Device trust with certificates
Passwords stored on endpoints can be stolen. Organizations often install a CA-signed device certificate on a trusted laptop. VPN login can require username/password **and** that certificate. A different device without the cert is not trusted.

The laptop certificate identifies the device and its public key. In certificate-based TLS authentication, the verifier validates the certificate path to a trusted root and checks a signature from the device proving control of the corresponding private key. The certificate itself can be public; its presence alone does not prove possession of the private key or current device health.

## Authorization models
Assigning every resource to every user does not scale. Put users in a group such as Shipping and Receiving, attach the permissions to the group, and change the group once when access changes. That also simplifies audits.

## Worked example: a missing shipping permission

Maya enters her username, completes MFA on a company laptop, connects to the VPN and opens the shipping dashboard. She can track a parcel but cannot print its label.

1. The username **identifies** the account. Successful MFA **authenticates** Maya. A device check separately authenticates her laptop.
2. The application allows tracking and denies printing. Compare her group membership and the group's label-printing permission with her approved duties. This is an **authorization** decision, even if the denial is correct.
3. The activity record shows the account, time, requested action and result. That is **accounting**. If no record exists, changing her permissions will not fill the audit gap.

## Exam traps

- A username states a claim. It does not prove it. Identification precedes the three A's.
- A successful login does not imply permission for every action. Resetting a working authentication factor does not grant a missing role.
- Accounting concerns activity records, not the Finance department. A shared account can leave an activity trail without identifying the individual behind each action.

## Related notes

[Encryption](encryption.md) · [Public Key Infrastructure](public-key-infrastructure.md) · [Practice questions](../../practice-questions/d1-authentication-authorization-accounting.md)

## Sources

- [CompTIA SY0-801 v2.0, objective 1.1](../../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt)
- [Messer transcript 04: Authentication, Authorization, and Accounting](../../video-summaries/transcripts/04-authentication-authorization-and-accounting-comptia-security-sy0-801-v8-1-1.txt)
- [NIST SP 800-63-4, Authentication](../../source-material/text/NIST.SP.800-63-4_Digital_Identity.txt)
- [RFC 5280 §§3.2–3.3, 4.2.1.3 and 6, paths, revocation and key usage](../../source-material/d1/rfc5280.txt)
- [RFC 8446 §§2, 4.4.2–4.4.3, TLS 1.3 handshake and certificate proof](../../source-material/d1/rfc8446.txt)
- [NIST SP 800-207 §2.1, tenets 2–6](../../source-material/text/NIST.SP.800-207_Zero_Trust.txt)
