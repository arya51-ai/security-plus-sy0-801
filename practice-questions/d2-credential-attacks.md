# Practice: Credential Attacks
Sources: [Credential Attacks](../study-notes/02-threats-vulnerabilities-and-attacks/credential-attacks.md) · [CompTIA 2.5](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [Microsoft Risk](../source-material/d2/ms-risk.txt) · [OWASP Auth](../source-material/d2/owasp-auth.txt) · [OWASP Lockout](../source-material/d2/owasp-lockout.txt) · [OWASP MFA](../source-material/d2/owasp-mfa.txt) · [OWASP Log](../source-material/d2/owasp-log.txt) · [NIST Glossary Context](../source-material/d2/nist-glossary-context.txt)

## 1
An identity report links small clusters of password failures across many unrelated accounts. No planned identity change explains the pattern. Which category should the analyst consider first?
- A. Replay
- B. Password spraying
- C. User enumeration
- D. Privilege escalation

**Answer:** B
**Explanation:** The breadth across identities makes spraying the more specific hypothesis. Failures alone do not prove successful access.

## 2
A single employee account shows concentrated repeated failed authentication attempts. Analysts have no evidence of reused authentication messages or activity across other identities. Which pattern fits best?
- A. Password spraying
- B. MFA bypass
- C. Focused brute force
- D. Session hijacking

**Answer:** C
**Explanation:** Concentration on one identity is consistent with focused guessing. The failures do not establish that an authenticated session existed.

## 3
A privacy review finds that unauthenticated visitors can learn whether named employees have accounts through recovery responses. Which fix most directly addresses the finding?
- A. Make public recovery responses consistent and keep details in protected logs
- B. Shorten authenticated session timeouts
- C. Require a longer password at the next sign-in
- D. Reduce the lifetime of application access tokens

**Answer:** A
**Explanation:** The risk is user enumeration through account-existence disclosure. Generic public responses address the leak while protected records retain diagnostic detail.

## 4
An audit concludes a verifier could not distinguish prior authentication evidence from a new proof. Which property needs improvement?
- A. Password length
- B. Account lockout duration
- C. Role separation
- D. Replay resistance

**Answer:** D
**Explanation:** Replay resistance establishes freshness, often with a unique challenge. Increasing password length does not make an old proof new.

## 5
An incident report shows a successful password check followed by a denied second factor and no application session. What is the most accurate conclusion?
- A. Access to protected records is confirmed
- B. The denial shows the password was incorrect
- C. The MFA policy was necessarily bypassed
- D. The password may be compromised, but application access is not established

**Answer:** D
**Explanation:** Password validation and completed authentication are different stages. Investigate the exposed credential without claiming access the records do not show.

## 6
A service requires strong MFA. An audit confirms that its recovery flow issued a new authenticated session without equivalent assurance or an approved exception. Which corrective action is most direct?
- A. Increase the storage period for sign-in records
- B. Enforce the required assurance across recovery and sign-in
- C. Issue an email notification after each recovery
- D. Require stronger passwords for normal sign-in

**Answer:** B
**Explanation:** The policy gap is inconsistent enforcement of the required factors. Additional logging alone would document but not close the gap.
