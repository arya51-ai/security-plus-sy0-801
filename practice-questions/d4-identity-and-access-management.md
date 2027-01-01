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
**Not B:** Accounting records use and outcomes after access. This step happens before the first account exists.
**Not C:** Recertification reviews existing access. The office is still establishing who the applicant is.
**Not D:** Authorization decides permitted actions for an account. Proofing comes first, before that account is created.

## 2
A recipient of a promotion can both submit and approve the same invoice because an old group membership survived the transfer. Which response directly fixes the control failure?
- A. Shorten the scheduled login window
- B. Replace the employee's password with a passkey
- C. Require a second authentication factor
- D. Remove the incompatible permission grants

**Answer:** D
**Explanation:** The issue is accumulated permissions that violate separation of duties. Stronger authentication does not change those permissions.
**Not A:** A shorter login window limits when the person can sign in. It does not remove the leftover submit-and-approve rights.
**Not B:** A passkey strengthens authentication. The failure is accumulated permissions, which a new authenticator does not change.
**Not C:** A second factor proves the same person more strongly. It still leaves both invoice rights on that account.

## 3
An employer's identity provider sends XML assertions to a contracted payroll application for browser sign-in. Which protocol is most directly indicated?
- A. LDAP
- B. SAML
- C. SNMP
- D. OAuth 2.0 alone

**Answer:** B
**Explanation:** SAML supports assertion-based federated sign-in. LDAP provides directory access, while OAuth concerns delegated authorization.
**Not A:** LDAP looks up directory objects and can bind a client. It does not send XML assertions for browser federation.
**Not C:** SNMP reads device health and counters. Payroll browser sign-in is an identity federation flow, not device management.
**Not D:** OAuth 2.0 grants scoped access to a protected resource. XML assertions for sign-in point to SAML, not OAuth alone.

## 4
A scheduling application needs the user's permission to read calendar availability through an API. The requirement concerns permission, not signing the user into the application. Which framework fits?
- A. 802.1X
- B. SAML
- C. OAuth 2.0
- D. LDAP

**Answer:** C
**Explanation:** OAuth supports scoped delegated access to a protected resource. OpenID Connect adds an identity layer for client sign-in.
**Not A:** 802.1X controls network admission at a switch or access point. Calendar API permission is delegated authorization, not port access.
**Not B:** SAML carries identity assertions for federated sign-in. The requirement is permission to an API, not signing the user in.
**Not D:** LDAP queries a directory for users and groups. It does not grant an app scoped access to a calendar API.

## 5
A directory-backed application needs to retrieve employee group memberships and supports a directory bind. Which protocol fits?
- A. OAuth 2.0
- B. SAML
- C. OpenID Connect
- D. LDAP

**Answer:** D
**Explanation:** LDAP provides directory operations and a bind operation for exchanging authentication information. An assertion is not a directory query.
**Not A:** OAuth 2.0 delegates access to a protected API. Group membership lookup with a bind is a directory operation.
**Not B:** SAML sends identity assertions for sign-in. An assertion is not a query for employee groups.
**Not C:** OpenID Connect adds identity on top of OAuth for client sign-in. Retrieving groups from a directory uses LDAP.

## 6
An engineer is eligible for administration but must obtain approval for each 20-minute elevation. Which model best describes the activation requirement?
- A. Discretionary permission assignment
- B. Just-in-time access
- C. Time-based office hours
- D. Permanent role membership

**Answer:** B
**Explanation:** Just-in-time privilege is activated for a current need and then expires. A recurring schedule alone would not require approval for each use.
**Not A:** Discretionary access lets an owner grant rights. This elevation is approved for a short current need, then it expires.
**Not C:** Office hours allow access in a recurring window. They do not require approval for each 20-minute elevation.
**Not D:** Permanent role membership keeps administration always on. This model activates privilege only for the approved window.

## 7
A document owner wants to share a classified report with a colleague. The system denies sharing because centrally assigned labels forbid it, regardless of owner preference. Which model is decisive?
- A. Mandatory access control
- B. Time-based access control
- C. Discretionary access control
- D. Role-based access control alone

**Answer:** A
**Explanation:** Mandatory policy can prevent a resource owner from overriding centrally enforced restrictions. Owner choice is characteristic of discretionary access.
**Not B:** Time-based access allows or denies by a clock window. The denial here is a classification label, not the hour of day.
**Not C:** Discretionary access follows the owner's choice. The owner wanted to share, and the system still refused.
**Not D:** Role-based access follows job function. The decisive fact is a central label the owner cannot override.

## 8
A service must continue to run nightly when the employee who created it leaves. Which design best supports accountability and least privilege?
- A. Owned workload account with limited rights
- B. The organization's emergency recovery account
- C. A shared global administrator account
- D. A named employee account with permanent approval

**Answer:** A
**Explanation:** A service identity separates routine workload access from a person's employment and from emergency privileges. Ownership and scope still require review.
**Not B:** An emergency account is for break-glass recovery. Nightly work should not run with those exceptional privileges.
**Not C:** A shared global administrator account is broad and hard to attribute. The workload needs a limited, owned identity.
**Not D:** A named employee account fails when that person leaves. The nightly job needs a service identity that outlives the creator.

## 9
The normal identity provider is unavailable. Which arrangement enables authorized administrators to recover the tenant without relying on that same failed path?
- A. A scheduled extension of normal office hours
- B. An extra assignment on the unavailable provider
- C. A monitored emergency account with its own sign-in
- D. A dormant user depending on the normal provider

**Answer:** C
**Explanation:** Break-glass access exists for exceptional loss of normal administration. Sharing the failed dependency would defeat its purpose.
**Not A:** Longer office hours still use the normal sign-in path. If that provider is down, the extra hours do not help.
**Not B:** Another assignment on the failed provider still depends on the outage. Recovery needs an independent path.
**Not D:** A dormant user on the same provider cannot sign in during the outage. Break-glass access must not share that failure.

## 10
A policy requires two distinct factor categories. Which proposal meets it as described?
- A. Two different passwords entered on separate screens
- B. A memorized password and a second memorized PIN
- C. A password and a hardware token OTP
- D. A PIN and a memorized passphrase

**Answer:** C
**Explanation:** The password provides knowledge and the hardware authenticator demonstrates possession. Two memorized values repeat the same factor category.
**Not A:** Two passwords are both something you know. Separate screens do not create a second factor category.
**Not B:** A password and a PIN are both memorized knowledge. MFA needs distinct categories, such as know and have.
**Not D:** A PIN and a passphrase are both knowledge. The policy requires two different factor types.

## 11
A user approves a website sign-in by locally unlocking a site-bound public-key credential with a fingerprint. Which description is accurate?
- A. The password manager submits a generated site password
- B. A passkey is used for passwordless authentication
- C. The fingerprint is sent as the site's password
- D. A saved backup code is being consumed

**Answer:** B
**Explanation:** A passkey can use local biometric verification to authorize a cryptographic sign-in. The local biometric is not a password submitted to the site.
**Not A:** A password manager fills a stored password. A site-bound public-key credential is a passkey, not a generated password.
**Not C:** The fingerprint unlocks the credential on the device. It is not sent to the site as a password.
**Not D:** A backup code is a one-time recovery secret. This sign-in uses a local unlock of a public-key credential.

## 12
A compliance review applies NIST SP 800-63B-4 to an application where the password is the only factor. Which proposed minimum meets the requirement?
- A. Twelve characters with reuse restrictions
- B. Eight characters with forced character classes
- C. Fifteen characters with blocklist checks
- D. Ten characters with monthly changes

**Answer:** C
**Explanation:** Single-factor passwords require at least 15 characters under this guidance. The lower minimum applies only to passwords used exclusively within MFA.
**Not A:** Twelve characters is below the single-factor minimum of 15. Reuse limits do not replace that length rule.
**Not B:** Eight characters is the MFA-only floor, and forced classes are not allowed. A sole password needs 15 characters and blocklist checks.
**Not D:** Ten characters is still short of 15, and routine monthly changes are rejected. Compromise, not the calendar, should force a change.

## 13
A service following NIST SP 800-63B-4 has no evidence of compromise. Which revision best addresses predictable password changes and reuse?
- A. Allow password managers, screen values, change on compromise
- B. Require a different punctuation mark every month
- C. Accept common passwords if users promise never to reuse them
- D. Force changes every 60 days and prohibit autofill

**Answer:** A
**Explanation:** The guidance permits password managers and rejects routine periodic changes and forced composition rules. It requires screening and a change when compromise is evident.
**Not B:** Forced monthly punctuation is a composition rule the guidance rejects. Screen new values instead of rotating punctuation.
**Not C:** Common passwords must be blocked, not accepted on a promise. Users also need unique values across services.
**Not D:** Periodic forced changes and blocking autofill contradict the guidance. Managers and autofill should be allowed.

## 14
An access reviewer finds that a departed contractor's corporate login is disabled but an independent supplier portal still grants access. What is the best next step?
- A. Increase the supplier account's minimum password age
- B. Replace the corporate sign-in protocol
- C. Treat central disablement as completed offboarding
- D. Remove the downstream grant and verify services

**Answer:** D
**Explanation:** Offboarding must cover independent systems and grants as well as the primary identity. Verification closes the downstream gap.
**Not A:** Password age does not remove a departed contractor's portal access. The leftover grant must be withdrawn.
**Not B:** Changing the corporate sign-in protocol leaves the independent portal untouched. Offboarding has to cover that service.
**Not C:** Disabling the central login is incomplete. The supplier portal still grants access and must be closed.

## 15
Applications need to look up users and groups in a central directory. Which protocol is made for that?
- A. SNMP
- B. LDAP
- C. IPFIX
- D. SCAP

**Answer:** B
**Explanation:** LDAP queries and updates directory services. Protect it with TLS.
**Not A:** SNMP reads device health and counters. Directory lookups for users and groups use LDAP.
**Not C:** IPFIX exports traffic flow records. It does not query a central directory of users and groups.
**Not D:** SCAP exchanges security checklists and results. It is not a directory access protocol.

## 16
A cleaner has domain administrator rights because of a group added years ago. Which idea was ignored?
- A. Key escrow
- B. Federation
- C. Password complexity
- D. Least privilege

**Answer:** D
**Explanation:** Permissions should match the job and be reviewed. Inherited group access is easy to miss.
**Not A:** Key escrow stores recovery copies of keys. The issue is leftover administrator rights, not key recovery.
**Not B:** Federation lets one identity provider serve other applications. The cleaner has excess local rights, not a federation gap.
**Not C:** Password complexity is about secret strength. Domain administrator rights on a cleaner account are an authorization problem.
