# Code Vulnerabilities

- **Video:** [Code Vulnerabilities - CompTIA Security+ SY0-801 V8 - 2.4](https://www.youtube.com/watch?v=5nzEH57xMbM)
- **Channel:** Professor Messer
- **Domain / objective:** 2.0 Threats, Vulnerabilities, and Attacks / 2.4
- **Tied notes:**
  - [Code Vulnerabilities](../study-notes/02-threats-vulnerabilities-and-attacks/vulnerabilities/code-vulnerabilities.md)
  - [Vulnerabilities and Attack Surfaces](../study-notes/02-threats-vulnerabilities-and-attacks/vulnerabilities-and-attack-surfaces.md)
- **Practice:** [Code vulnerability questions](../practice-questions/37-code-vulnerabilities.md)

**Caption gap:** [Transcript 37](transcripts/37-code-vulnerabilities-comptia-security-sy0-801-v8-2-4.txt) stops mid-sentence. This summary covers the available material only. For the defensive guidance, use the [sourced lesson](../study-notes/02-threats-vulnerabilities-and-attacks/vulnerabilities/code-vulnerabilities.md).

## What the video covers

Programmers have to make code work and keep it secure. Code is often written quickly, so security can become secondary. Developers are not trying to create vulnerabilities, but a complex application can have conflicting code that produces one. QA should test for these issues, and not every vulnerability will be found in QA. Eventually someone identifies the flaw, and the developer has to fix the codebase.

Applications need secrets: an API key to call another service, a database password to read and write data. The developer has to use those secrets without exposing them. Some developers embed secrets in the code. Someone reading the source, or even the compiled code, can pull the secret out. Examples: hardcoded passwords, database connection parameters, API authentication tokens, and encryption keys stored in plaintext in the code.

A 2025 GitGuardian study of 2024 scans found **23 million** new hardcoded secrets in GitHub repositories, in both public and private repos. If those applications were compiled and deployed, an attacker could derive the secrets from the compiled code.

In 2024, a breach at the U.S. Department of the Treasury used a leaked API key from a **third-party cybersecurity service**, not from Treasury itself. The key opened documents that normally require the correct key.

Exception handling is the other focus. Error messages need enough detail for the user without revealing how the application works internally. Failures include dropped network connections, hung servers, and temporarily unavailable databases. Those cases have to be handled in code so the displayed message is known. A poorly handled exception can sometimes cause code to execute; an attacker who can use that path could run their own code as part of the exception. Best practice: do not show default application error messages; show a less informational message that tells the user what to do next.

Examples: a refrigerator browser showing a certificate error for a Home Depot guest network, which a consumer should not have to interpret; a credit-card signature terminal that failed to boot and displayed the application name, libraries, Linux/Unix-style package list, and version numbers. Knowing that a listed component such as OpenSSL 1.0.6 has a vulnerability could let an attacker go after data on the device. (The transcript names that version as shown on the failed terminal.)

## Exam traps

- Hardcoded secrets can be recovered from source or compiled code.
- Secrets include passwords, DB connection data, API tokens, and plaintext encryption keys.
- GitGuardian: 23 million new hardcoded secrets in 2024 GitHub scans, public and private.
- Treasury 2024: leaked third-party API key, not a Treasury-issued key.
- Default exception dumps leak internals; poorly handled exceptions can lead to code execution.
- User-facing errors should say what to do next, not dump stack and version details.
