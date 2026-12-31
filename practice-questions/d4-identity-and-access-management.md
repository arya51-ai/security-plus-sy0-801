# Practice: Identity and Access Management

[Study note](../study-notes/04-security-operations/identity-and-access-management.md) · [CompTIA §4.5](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [NIST SP 800-63B-4](../source-material/d4/auth.txt) · [FIDO passkeys](../source-material/d4/passkeys.txt) · [Privileged access](../source-material/d4/roles.txt) · [Access reviews](../source-material/d4/permissions.txt) · [Emergency access](../source-material/d4/emergency.txt) · [OpenID Connect](../source-material/d4/openid.txt) · [SAML](../source-material/d4/ssoproto.txt) · [LDAP](../source-material/d4/ldap.txt) · [NIST SP 800-53r5](../source-material/d4/nist-53r5.txt) · [NIST SP 800-63-4](../source-material/text/NIST.SP.800-63-4_Digital_Identity.txt)

## 1
A benefits office verifies an applicant against accepted evidence before creating the first account. Which IAM activity is taking place?
- A. Identity proofing
- B. Accounting
- C. Access recertification
- D. Authorization

**Answer:** A
**Explanation:** Proofing establishes the claimed identity at enrollment. Authentication later verifies control of a bound authenticator.

## 2
A recipient of a promotion can both submit and approve the same invoice because an old group membership survived the transfer. Which response directly fixes the control failure?
- A. Shorten the scheduled login window
- B. Replace the employee's password with a passkey
- C. Require a second authentication factor
- D. Review effective permissions and remove incompatible grants

**Answer:** D
**Explanation:** The issue is accumulated permissions that violate separation of duties. Stronger authentication does not change those permissions.

## 3
An employer's identity provider sends XML assertions to a contracted payroll application for browser sign-in. Which protocol is most directly indicated?
- A. LDAP
- B. SAML
- C. SNMP
- D. OAuth 2.0 alone

**Answer:** B
**Explanation:** SAML supports assertion-based federated sign-in. LDAP provides directory access, while OAuth concerns delegated authorization.

## 4
A scheduling application needs the user's permission to read calendar availability through an API. The requirement concerns permission, not signing the user into the application. Which framework fits?
- A. 802.1X
- B. SAML
- C. OAuth 2.0
- D. LDAP

**Answer:** C
**Explanation:** OAuth supports scoped delegated access to a protected resource. OpenID Connect adds an identity layer for client sign-in.

## 5
A directory-backed application needs to retrieve employee group memberships and supports a directory bind. Which protocol fits?
- A. OAuth 2.0
- B. SAML
- C. OpenID Connect
- D. LDAP

**Answer:** D
**Explanation:** LDAP provides directory operations and a bind operation for exchanging authentication information. An assertion is not a directory query.

## 6
An engineer is eligible for administration but must obtain approval for each 20-minute elevation. Which model best describes the activation requirement?
- A. Discretionary permission assignment
- B. Just-in-time access
- C. Time-based office hours
- D. Permanent role membership

**Answer:** B
**Explanation:** Just-in-time privilege is activated for a current need and then expires. A recurring schedule alone would not require approval for each use.

## 7
A document owner wants to share a classified report with a colleague. The system denies sharing because centrally assigned labels forbid it, regardless of owner preference. Which model is decisive?
- A. Mandatory access control
- B. Time-based access control
- C. Discretionary access control
- D. Role-based access control alone

**Answer:** A
**Explanation:** Mandatory policy can prevent a resource owner from overriding centrally enforced restrictions. Owner choice is characteristic of discretionary access.

## 8
A service must continue to run nightly when the employee who created it leaves. Which design best supports accountability and least privilege?
- A. A dedicated workload account with an owner and limited permissions
- B. The organization's emergency recovery account
- C. A shared global administrator account
- D. A named employee account with permanent approval

**Answer:** A
**Explanation:** A service identity separates routine workload access from a person's employment and from emergency privileges. Ownership and scope still require review.

## 9
The normal identity provider is unavailable. Which arrangement enables authorized administrators to recover the tenant without relying on that same failed path?
- A. A scheduled extension of normal office hours
- B. An additional application assignment on the unavailable provider
- C. A monitored emergency access account with an independent sign-in path
- D. A dormant user depending on the normal provider

**Answer:** C
**Explanation:** Break-glass access exists for exceptional loss of normal administration. Sharing the failed dependency would defeat its purpose.

## 10
A policy requires two distinct factor categories. Which proposal meets it as described?
- A. Two different passwords entered on separate screens
- B. A memorized password and a second memorized PIN
- C. A password and an OTP from an enrolled hardware token
- D. A PIN and a memorized passphrase

**Answer:** C
**Explanation:** The password provides knowledge and the hardware authenticator demonstrates possession. Two memorized values repeat the same factor category.

## 11
A user approves a website sign-in by locally unlocking a site-bound public-key credential with a fingerprint. Which description is accurate?
- A. The password manager submits a generated site password
- B. A passkey is being used for passwordless authentication
- C. The fingerprint is sent as the site's password
- D. A saved backup code is being consumed

**Answer:** B
**Explanation:** A passkey can use local biometric verification to authorize a cryptographic sign-in. The local biometric is not a password submitted to the site.

## 12
A compliance review applies NIST SP 800-63B-4 to an application where the password is the only factor. Which proposed minimum meets the requirement?
- A. Twelve characters with reuse restrictions
- B. Eight characters with forced character classes
- C. Fifteen characters with checks against disallowed values
- D. Ten characters with monthly changes

**Answer:** C
**Explanation:** Single-factor passwords require at least 15 characters under this guidance. The lower minimum applies only to passwords used exclusively within MFA.

## 13
A service following NIST SP 800-63B-4 has no evidence of compromise. Which revision best addresses predictable password changes and reuse?
- A. Allow password managers, screen new values and require changes on compromise
- B. Require a different punctuation mark every month
- C. Accept common passwords if users promise not to reuse them
- D. Force changes every 60 days and prohibit autofill

**Answer:** A
**Explanation:** The guidance permits password managers and rejects routine periodic changes and forced composition rules. It requires screening and a change when compromise is evident.

## 14
An access reviewer finds that a departed contractor's corporate login is disabled but an independent supplier portal still grants access. What is the best next step?
- A. Increase the supplier account's minimum password age
- B. Replace the corporate sign-in protocol
- C. Record successful offboarding because the central login is disabled
- D. Remove the downstream grant and verify deprovisioning across services

**Answer:** D
**Explanation:** Offboarding must cover independent systems and grants as well as the primary identity. Verification closes the downstream gap.
