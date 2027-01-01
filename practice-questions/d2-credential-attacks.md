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
**Not A:** Replay reuses old authentication evidence as if it were fresh. This report shows password failures across many accounts.
**Not C:** User enumeration discloses whether a named account exists. The clue here is failed passwords on many identities.
**Not D:** Privilege escalation is gaining rights beyond those granted. Failed sign-ins do not show extra permissions.

## 2
A single employee account shows concentrated repeated failed authentication attempts. Analysts have no evidence of reused authentication messages or activity across other identities. Which pattern fits best?
- A. Password spraying
- B. MFA bypass
- C. Focused brute force
- D. Session hijacking

**Answer:** C
**Explanation:** Concentration on one identity is consistent with focused guessing. The failures do not establish that an authenticated session existed.
**Not A:** Password spraying spreads a few guesses across many accounts. This cluster is concentrated on one employee.
**Not B:** MFA bypass means access was granted without the required extra factor. These records show failed attempts, not a completed login.
**Not D:** Session hijacking takes over an existing authenticated session. Repeated failures do not show a stolen session.

## 3
A privacy review finds that unauthenticated visitors can learn whether named employees have accounts through recovery responses. Which fix most directly addresses the finding?
- A. Return generic recovery replies; log the details
- B. Shorten authenticated session timeouts
- C. Require a longer password at the next sign-in
- D. Reduce the lifetime of application access tokens

**Answer:** A
**Explanation:** The risk is user enumeration through account-existence disclosure. Generic public responses address the leak while protected records retain diagnostic detail.
**Not B:** Shorter sessions limit how long a login lasts. They do not stop recovery pages from revealing that an account exists.
**Not C:** A longer password does not hide whether a named employee has an account. Public replies must stay generic.
**Not D:** Token lifetime limits how long access lasts after login. The leak is in unauthenticated recovery responses.

## 4
An audit concludes a verifier could not distinguish prior authentication evidence from a new proof. Which property needs improvement?
- A. Password length
- B. Account lockout duration
- C. Role separation
- D. Replay resistance

**Answer:** D
**Explanation:** Replay resistance establishes freshness, often with a unique challenge. Increasing password length does not make an old proof new.
**Not A:** Longer passwords make guessing harder. They do not prove that a presented proof is fresh.
**Not B:** Lockout duration limits repeated failures. The audit is about old evidence being accepted as new.
**Not C:** Role separation splits duties among people. The missing property is freshness of authentication evidence.

## 5
An incident report shows a successful password check followed by a denied second factor and no application session. What is the most accurate conclusion?
- A. Access to protected records is already confirmed
- B. The denial proves the password itself was wrong
- C. The MFA policy was necessarily bypassed here
- D. Password may be compromised; access is not shown

**Answer:** D
**Explanation:** Password validation and completed authentication are different stages. Investigate the exposed credential without claiming access the records do not show.
**Not A:** A passed password check is not a finished login. The second factor was denied and no session was created.
**Not B:** The password check succeeded. The denial was of the second factor, not of the password.
**Not C:** MFA bypass would mean access without the required factor. Here the second factor was denied.

## 6
A service requires strong MFA. An audit confirms that its recovery flow issued a new authenticated session without equivalent assurance or an approved exception. Which corrective action is most direct?
- A. Increase the storage period for sign-in records
- B. Enforce the same MFA on recovery and sign-in
- C. Issue an email notification after each recovery
- D. Require stronger passwords for normal sign-in

**Answer:** B
**Explanation:** The policy gap is inconsistent enforcement of the required factors. Additional logging alone would document but not close the gap.
**Not A:** Longer log retention helps later review. It does not stop recovery from issuing a weaker session.
**Not C:** An email after recovery tells someone it happened. It does not require the same MFA assurance.
**Not D:** Stronger passwords at normal sign-in leave the recovery path weak. Recovery must meet the same assurance.
