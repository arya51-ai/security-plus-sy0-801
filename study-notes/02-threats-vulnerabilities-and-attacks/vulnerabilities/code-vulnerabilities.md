# Code Vulnerabilities

**Domain:** 2.0 Threats, Vulnerabilities, and Attacks (24%)  
**Objective:** 2.4 Explain types of vulnerabilities and attack surfaces

[Vulnerabilities and Attack Surfaces](../vulnerabilities-and-attack-surfaces.md) · [Video summary](../../../video-summaries/37-code-vulnerabilities.md) · [Practice](../../../practice-questions/37-code-vulnerabilities.md) · [Source video](https://www.youtube.com/watch?v=5nzEH57xMbM)

**Local sources:** [Transcript 37](../../../video-summaries/transcripts/37-code-vulnerabilities-comptia-security-sy0-801-v8-2-4.txt) · [CompTIA 2.4](../../../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [OWASP secrets management](../../../source-material/d2/owasp-secrets.txt)

**Source limitation:** Transcript 37 is truncated mid-sentence after “I'm”. The examples below use only the available portion. The storage and rotation guidance comes from OWASP.

## Hardcoded secrets

A **hardcoded secret** is sensitive access material embedded in application code. Examples include passwords, API tokens, confidential database connection details and encryption keys. Compilation and repository privacy do not substitute for secure storage.

OWASP recommends managing secrets separately, limiting access, auditing use and supporting rotation. If a secret is exposed, arrange revocation or rotation through the responsible owner. Removing the text from the latest source version is not a revocation.

**Example:** The instructor discusses a Treasury incident involving a third-party service. Include providers in reviews of who manages sensitive access. The example does not establish that a particular secret was hardcoded.

## Unsafe exception handling

An **exception** is a condition that interrupts normal processing. **Unsafe exception handling** can reveal internal details or leave the application in an inappropriate state.

The lesson describes a refrigerator displaying a certificate error and a payment device showing software components and versions. A customer needs a safe next step, such as “Payment unavailable. Please contact staff.” Reserve diagnostic details for authorized support.

## Exam traps

- A generic error limits disclosure but does not repair the underlying fault.
- Distinguish the location of a secret from what an error displays. A [provider dependency](../vectors/supply-chain-threat-vectors.md) can matter in either case.
