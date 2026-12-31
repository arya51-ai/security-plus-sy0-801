# Identity and Access Management

**Domain:** 4.0 Security Operations (27%)
**Objective:** 4.5 Apply concepts related to identity and access management

**Identity and access management (IAM)** links people and workloads to accounts and controls what those accounts may do. A valid login can still produce a correct access denial.

## Follow one person through the system

1. **Identity proofing:** Before enrollment, establish that the applicant is the person claimed using appropriate evidence. Identification at login, such as typing a username, merely claims an identity.
2. **Provisioning:** Create the account, bind approved authenticators and assign minimum permissions after business approval. Give access through maintained groups or roles where possible.
3. **Authentication:** Verify control of the bound authenticator. **Authorization** then determines permitted actions. **Accounting** records use and outcomes.
4. **Access review:** Have accountable owners recertify effective access after changes and on schedule. Include direct permissions, inherited access, group membership and temporary grants. Remove obsolete rights and incompatible duties.
5. **Deprovisioning:** At departure or contract end, disable access across connected and independent services, revoke remaining grants, reassign owned resources and retain required audit history. Check completion in downstream applications.

**Mini case:** A buyer becomes a payment approver. Adding the new role without removing the old one may let one person request and approve the same purchase. Remove incompatible grants, including any direct override. The business rule is **separation of duties**; granting only required rights is **least privilege**.

## Which account fits?

| Account | Purpose and control |
| --- | --- |
| User | Named day-to-day access, attributable to one person |
| Privileged, local | Elevated administration limited to a particular system |
| Privileged, global | Broad authority across a service or tenant; separate from routine work and tightly review |
| Service | Non-human identity for a workload; assign an owner and only necessary permissions |
| Third-party | Supplier or contractor access, with sponsor, bounded scope, review and end date |
| Emergency access | Break-glass access for exceptional failures. Protect independently of the failing path, monitor use and test readiness. |

## SSO is the experience; federation is the trust

**Single sign-on (SSO)** means one sign-in can serve several applications. **Federation** lets a relying party trust identity information from an identity provider (IdP) under an agreement. An application still decides authorization. SSO simplifies access, but a dependency on one provider makes outage planning important.

| Clue | Choose |
| --- | --- |
| Enterprise browser SSO using XML assertions from an IdP | Security Assertion Markup Language (SAML) |
| Directory lookup for users or groups; a bind can authenticate a directory client | Lightweight Directory Access Protocol (LDAP) |
| Grant an application limited access to a protected API | OAuth 2.0, a framework for delegated authorization |
| A client needs a standardized identity result on top of OAuth 2.0 | OpenID Connect (OIDC), using an ID token |

**Example:** Signing in to a payroll service through an employer's SAML IdP is federation. Authorizing a scheduling app to read calendar availability is a delegated permission. A directory storing employee groups can support both without being either protocol.

## Choose the access model by the deciding fact

| Model | Deciding fact | Scenario |
| --- | --- | --- |
| Role-based (RBAC) | Job function | All dispatchers can update deliveries |
| Rule-based | Explicit conditions | Deny access from unmanaged devices |
| Time-based | Permitted window | Only weekdays, 08:00–17:00 |
| Mandatory (MAC) | Centrally enforced labels and authorization | File owner cannot override classification restrictions |
| Discretionary (DAC) | Owner's discretion under system policy | Document owner grants a colleague read access |
| Just-in-time (JIT) | Activation for a current need, expiring afterward | An eligible operator requests 30 minutes of administration |

Models can coexist. **Administrative/business policy** might require a supervisor's approval for a shift change. A **logical/technical policy** checks the approved role and time at the access decision. Scheduled hours differ from on-demand elevation.

## MFA and recovery

**Multifactor authentication (MFA)** requires distinct factor types: something you **know** (password or PIN), **have** (an authenticator), or **are** (biometric). Count factors, not prompts or devices.

- A **hard token** is physical, such as a security key or dedicated code generator. A **soft token** is software, such as an authenticator app. The form alone does not establish phishing resistance.
- A **one-time password (OTP)** is valid for one successful use. A password plus an authenticator-generated OTP can combine knowledge and possession. A manually entered OTP is not phishing-resistant.
- A **biometric** can activate a physical authenticator. Under NIST digital identity guidance, a biometric alone is not a standalone authenticator.
- A **backup code** is a pre-issued recovery value, typically single-use. Protect it separately and follow approved recovery procedures when a device is lost.
- **Passwordless** means the service does not require a memorized account password for that sign-in. A **passkey** is a site-bound public-key credential. A local PIN or biometric can unlock its use without becoming the site's password. Depending on verification, one authenticator can supply two factors.

## Password policy: distinguish settings from guidance

When the question names **NIST SP 800-63B-4**, use its verifier requirements. A particular employer may have different legacy settings.

| Setting | What to remember |
| --- | --- |
| Length | Minimum **15** characters for single-factor passwords. If used only within MFA, a shorter minimum is allowed but never below **8**. Systems should allow at least **64** as a maximum supported length. |
| Complexity | Do not impose forced mixtures of character classes. Compare new or changed passwords against a blocklist of common, expected or compromised values. |
| Reuse | Use unique passwords across services. Allow password managers and autofill; managers can generate and store distinct values. |
| Age and expiration | Age measures time since change. Minimum age limits how soon another change is allowed; maximum age drives expiration. NIST rejects routine periodic changes and requires change on evidence of compromise. |
| Compromised credential monitoring | Route credible exposure notices to the account owner and response process. A blocklist at enrollment is not continuous monitoring. |

**Account auditing** checks actual state and use, such as dormant privileged grants or unexplained role changes. A **policy report** compares enforced settings and exceptions with the approved standard. A report stating “MFA required” is not evidence that every eligible account was enrolled or challenged.

**Memory hook:** Proof the person, authenticate the return, authorize the action, account for the result.

## Exam traps

- Password plus PIN is two knowledge checks. Passwordless does not necessarily mean single-factor.
- LDAP is not an assertion format. OAuth authorization alone does not establish the user's identity for the client.
- An old job role left behind is privilege accumulation. Stronger authentication does not remove it.
- JIT expires an activated privilege. An emergency account exists for continuity, not routine elevation.
- The NIST 8-character exception is conditional on MFA, not a universal recommendation.

Related: [AAA](../01-general-security-concepts/authentication-authorization-accounting.md) · [Identity architecture](../03-security-architecture/identity-management.md) · [Automation](automation-and-orchestration.md)

## Sources

- [CompTIA SY0-801 v2.0, §4.5](../../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [Messer 04, AAA and groups](../../video-summaries/transcripts/04-authentication-authorization-and-accounting-comptia-security-sy0-801-v8-1-1.txt)
- [NIST SP 800-63-4, §§2.2–2.4](../../source-material/text/NIST.SP.800-63-4_Digital_Identity.txt) · [SP 800-63B-4, §§3.1.1–3.1.2, OTP and recovery; E4–17](../../source-material/d4/auth.txt) · [FIDO Alliance, E2, E8–9](../../source-material/d4/passkeys.txt)
- [CSF 2.0, PR.AA-01–05](../../source-material/text/NIST.CSWP.29_CSF_2.0.txt) · [SP 800-53r5, AC-2, AC-3, AC-6](../../source-material/d4/nist-53r5.txt)
- [Microsoft Entra SSO, federation](../../source-material/d4/sso.txt) · [RFC 4511, LDAP bind](../../source-material/d4/ldap.txt) · [OpenID Connect Core, §1](../../source-material/d4/openid.txt)
- [Entra PIM, time-bound activation](../../source-material/d4/roles.txt) · [Access reviews, rights and guests](../../source-material/d4/permissions.txt) · [Emergency access, E2–6](../../source-material/d4/emergency.txt)
- [Microsoft SAML, E2–4](../../source-material/d4/ssoproto.txt) · [Windows password age, E3](../../source-material/d4/age.txt) · [Microsoft Entra, exposure signal E1](../../source-material/d4/secret-policy.txt)
