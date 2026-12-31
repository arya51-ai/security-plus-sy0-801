# Credential Attacks

**Domain:** 2.0 Threats, Vulnerabilities, and Attacks (24%)
**Objective:** 2.5 Analyze indicators of malicious activity

**Credential attacks** threaten confidence in who is signing in. Interpret the identity provider's records in stages: account identification, authentication, additional factors, session creation and access to resources. Success at one stage does not prove success at the next.

## Read the sign-in report

| Term | Recognition evidence | Defensive response |
| --- | --- | --- |
| Password spraying | A related cluster of password failures spans many identities, with relatively few failures per identity. | Review aggregate authentication trends across the organization and require strong MFA. |
| Brute force | Repeated attempts to guess authentication information. A dense cluster of failures focused on one account is a common exam clue. | Use login throttling, appropriate lockout rules and monitored recovery. |
| User enumeration | The service discloses whether a named account exists to an unauthenticated person. | Return consistent, generic public responses for login, reset and registration. Retain detailed reasons only in protected logs. |
| Replay | A verifier treats old authentication evidence as a fresh proof of identity. | Require replay-resistant authentication with a unique, fresh challenge and reject duplicate proofs. |
| Multifactor authentication (MFA) bypass | Access was granted without satisfying the required additional-factor policy. | Enforce assurance across sign-in, recovery and enrollment. Review exceptions and protect changes to factors. |

Spraying is a **pattern within guessing attacks**. Breadth across many accounts is the more specific clue. A service outage, expired business integration or policy rollout can also create correlated failures. Check for a known change before drawing conclusions.

## What did the control actually do?

- **Throttling** limits repeated attempts. **Lockout** restricts the account after a policy threshold. A lockout notification proves enforcement, not successful access.
- **Phishing-resistant MFA**, such as appropriately configured FIDO2/WebAuthn with user verification, ties authentication to the legitimate service. Recovery must preserve the required level of assurance.
- **Replay resistance** addresses freshness. A nonce is a challenge value meant for one use. More complex passwords do not establish that a previously issued proof is current.
- **Authorization** governs what an authenticated identity may do. A permitted user reaching administrator-only records may indicate an application authorization failure rather than an authentication failure.

## Example: an alert that sounds worse than the evidence

A provider confirms that password validation succeeded for one account during a widespread sign-in alert. The MFA record shows a denial. The application has no corresponding session or resource access event.

The password requires a compromise response under policy. The denial supports successful enforcement of the next control. Do not report confirmed application access from password validation alone. Preserve the identity and application records, check the affected account through an established contact route and follow the response process.

Now change one fact: the provider issued a new session even though the policy required a second factor and the audit confirms there was no satisfied factor or approved exception. That is evidence of a possible MFA enforcement failure. A missing prompt by itself is weaker evidence because an existing session may still be valid.

## Exam traps

- Many affected identities suggest breadth; many failures for one identity suggest concentration. Neither pattern proves intent by itself.
- Enumeration is disclosure of account existence, not proof of a successful sign-in.
- A repeated username is not replay. Look for repeated **authentication evidence** that should have been single-use.
- An unexpected MFA request, one denied challenge and confirmed access without the required factor are different findings.

**Memory cue:** Breadth, repetition, existence, freshness, factor enforcement.

Related: [Indicators](indicators-of-compromise.md) · [Application attacks](application-attacks.md) · [AAA](../01-general-security-concepts/authentication-authorization-accounting.md) · [Practice](../../practice-questions/d2-credential-attacks.md)

## Sources

- [CompTIA objectives](../../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) — 2.5, credential attacks.
- [Microsoft Entra](../../source-material/d2/ms-risk.txt) — password spray detection versus resource access; [Microsoft incident guidance](../../source-material/d2/ms-spray.txt) — failed sign-in records; [OWASP logging](../../source-material/d2/owasp-log.txt) — authentication successes and failures.
- [OWASP authentication](../../source-material/d2/owasp-auth.txt) — generic responses and compromised credentials; [OWASP lockout](../../source-material/d2/owasp-lockout.txt) — throttling and failed-login counters; [OWASP MFA](../../source-material/d2/owasp-mfa.txt) — verified passkeys and fallback policy.
- [NIST SP 800-63-4](../../source-material/text/NIST.SP.800-63-4_Digital_Identity.txt) — glossary, nonce, replay resistance, AAL and session; [NIST SP 800-63B](../../source-material/d2/nist-ident.txt) — reauthentication timeouts.
- [OWASP authorization](../../source-material/d2/owasp-authorization.txt) — permission checks; [NIST SP 800-61 Rev. 3](../../source-material/text/NIST.SP.800-61r3_Incident_Response.txt) — DE.AE-03, RS.AN.
