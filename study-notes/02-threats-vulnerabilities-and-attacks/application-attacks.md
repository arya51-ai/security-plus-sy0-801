# Application Attacks

**Domain:** 2.0 Threats, Vulnerabilities, and Attacks (24%)
**Objective:** 2.5 Analyze indicators of malicious activity

**Application attacks** involve software accepting data, requests or permissions it should reject. In a scenario, identify the failed rule. A crash, an error page or an incorrect balance is a symptom, not a diagnosis.

## Data, memory and files

| Category | Failed rule | Example finding | Protective control |
| --- | --- | --- | --- |
| Injection | Input intended as data must not become instructions. | A database review confirms a customer-provided value changed the meaning of a query. | Use parameterized queries for SQL values and limit the application's database permissions. |
| Buffer overflow | A program must not write beyond the memory allocated to a buffer. | A crash report confirms an image decoder wrote past its allocated output space. | Use memory-safe components, enforce bounds and apply the vendor fix. |
| Directory traversal | A file operation must remain inside its authorized directory. | An export feature returned a file outside the designated report folder. | Restrict allowable files, resolve the canonical path and enforce the allowed directory boundary. |

A **canonical path** is the resolved, normalized location. The decision must concern where the file actually resolves. A permitted filename extension alone cannot prove the location is authorized.

## Requests and authority

**Replay** is acceptance of a previously valid message as if it were fresh. For a one-time business approval, the system must bind approval to the intended transaction and reject reuse. Repeated network delivery can be accidental; duplicate effects alone do not establish malicious intent.

**Forgery** involves a false representation of origin or intent. In **cross-site request forgery (CSRF)** a browser that is already signed in sends a request the user did not intend. The server may know *who* is signed in without knowing whether the user intended that change. Use the framework's CSRF defenses and validate protections server-side on state-changing requests.

**Privilege escalation** means gaining capabilities beyond those granted. A standard employee issuing administrator-only approvals is a vertical permissions failure. Reading another employee's private record at the same role level is a horizontal authorization failure. Check permission for the specific action and object on every request. Hiding a button is not access control.

## Example: three disputed reimbursements

1. The **same authorization** is accepted twice despite a one-use rule. Investigate replay protection and duplicate handling.
2. A **new, unintended request** came from the signed-in employee's browser in a confirmed cross-site incident. Review CSRF protection.
3. The **requester lacked approval rights** but the server allowed the action. Review authorization, not password complexity.

If two approvers simultaneously saw the same unused balance and both transactions succeeded, consider a **race condition** instead. The clue is concurrent use of stale state, not reuse of the same authorization message.

## Exam traps

- Invalid input is not automatically injection. Look for evidence the application treated data as instructions.
- A crash does not prove an overflow. The decisive finding is a memory boundary violation.
- Directory traversal concerns location. An ordinary record returned to the wrong user suggests object authorization instead.
- A valid login does not guarantee fresh requests, deliberate actions or permission to perform them.

**Memory cue:** Meaning, memory, location, freshness, intent, permission. Which rule failed?

Related: [Attack surfaces](vulnerabilities-and-attack-surfaces.md) · [Credential indicators](credential-attacks.md) · [AAA](../01-general-security-concepts/authentication-authorization-accounting.md) · [Practice](../../practice-questions/d2-application-attacks.md)

## Sources

- [CompTIA objectives](../../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) — 2.5, application attacks.
- [OWASP SQL injection prevention](../../source-material/d2/owasp-injection.txt) — parameterized queries and least privilege; [MITRE CWE-120](../../source-material/d2/mitre-120.txt) — buffer copy and safer components; [MITRE CWE-22](../../source-material/d2/mitre-22.txt) — directory restriction, allowlists and canonicalization.
- [NIST glossary](../../source-material/d2/nist-glossary-context.txt) — replay attack and buffer overflow; [NIST SP 800-63-4](../../source-material/text/NIST.SP.800-63-4_Digital_Identity.txt) — glossary, nonce and replay resistance; [CWE-362](../../source-material/d2/mitre-362.txt) — atomicity.
- [OWASP CSRF prevention](../../source-material/d2/owasp-csrf.txt) — definition and framework defenses; [OWASP authorization](../../source-material/d2/owasp-authorization.txt) — horizontal and vertical least privilege, per-request enforcement.
