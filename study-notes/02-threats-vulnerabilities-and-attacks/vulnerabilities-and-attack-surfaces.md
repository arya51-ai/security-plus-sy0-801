# Vulnerabilities and Attack Surfaces

**Domain:** 2.0 Threats, Vulnerabilities, and Attacks (24%)
**Objective:** 2.4 Explain types of vulnerabilities and attack surfaces

An **attack surface** is the set of points where a system can be reached, affected or have information taken from it. A **vulnerability** is a weakness. A customer portal belongs to the surface even when it is correctly secured. Letting customers see one another's records is a weakness.

## Per-video notes

| Video | Notes | Summary | Practice |
| --- | --- | --- | --- |
| 34 System Vulnerabilities | [vulnerabilities/system-vulnerabilities.md](vulnerabilities/system-vulnerabilities.md) | [34-system-vulnerabilities.md](../../video-summaries/34-system-vulnerabilities.md) | [34-system-vulnerabilities.md](../../practice-questions/34-system-vulnerabilities.md) |
| 35 Race Conditions | [vulnerabilities/race-conditions.md](vulnerabilities/race-conditions.md) | [35-race-conditions.md](../../video-summaries/35-race-conditions.md) | [35-race-conditions.md](../../practice-questions/35-race-conditions.md) |
| 36 Malicious Updates | [vulnerabilities/malicious-updates.md](vulnerabilities/malicious-updates.md) | [36-malicious-updates.md](../../video-summaries/36-malicious-updates.md) | [36-malicious-updates.md](../../practice-questions/36-malicious-updates.md) |
| 37 Code Vulnerabilities | [vulnerabilities/code-vulnerabilities.md](vulnerabilities/code-vulnerabilities.md) | [37-code-vulnerabilities.md](../../video-summaries/37-code-vulnerabilities.md) | [37-code-vulnerabilities.md](../../practice-questions/37-code-vulnerabilities.md) |
| 38 Virtualization Vulnerabilities | [vulnerabilities/virtualization-vulnerabilities.md](vulnerabilities/virtualization-vulnerabilities.md) | [38-virtualization-vulnerabilities.md](../../video-summaries/38-virtualization-vulnerabilities.md) | [38-virtualization-vulnerabilities.md](../../practice-questions/38-virtualization-vulnerabilities.md) |
| 39 Zero-day Vulnerabilities | [vulnerabilities/zero-day-vulnerabilities.md](vulnerabilities/zero-day-vulnerabilities.md) | [39-zero-day-vulnerabilities.md](../../video-summaries/39-zero-day-vulnerabilities.md) | [39-zero-day-vulnerabilities.md](../../practice-questions/39-zero-day-vulnerabilities.md) |

## Combined summary (videos 34–39)

### System weaknesses

Unsupported software no longer receives vendor security updates, so a newly found flaw cannot be closed with a vendor patch. Unpatched systems have a fix available and did not install it. Microsoft Patch Tuesday is the second Tuesday of every month; patches should be tested, prioritized, and usually deployed automatically. One missed host can be enough.

Unmanaged devices hide OS and patch state. BYOD, IoT, third-party systems, and some legacy OS installs often cannot take a management agent. Obsolete systems are still running after the vendor is out of business and the software is no longer sold or supported. If an obsolete service must stay, isolate it and plan a migration.

TCP/UDP ports such as 22 (SSH) and 80/443 (web) exist so services can be reached. An open port by itself is not a vulnerability. It is a path. A service flaw or an unauthenticated misconfiguration on that port can expose the whole system.

Operating systems are a large attack surface because they contain millions of lines of code. After a vulnerability is announced, attackers look for hosts that are still susceptible. Test patches, plan for reboots, and keep backups.

### Race conditions

A **race condition** makes the outcome depend on timing between operations sharing a resource. In the **time-of-check to time-of-use (TOCTOU)** subtype, the condition established at the check (TOC) may be false by the time the system acts (TOU).

**Example:** Two customers both see the last seat as available. Both receive confirmations because the reservation system accepted two earlier checks. The defensive design goal is an atomic reservation: the availability decision and assignment must succeed or fail together. A faster server alone cannot guarantee that.

### Malicious updates

Updating is still required, and the update channel is its own risk. Back up before any patch. Install from the manufacturer, confirm the genuine site, and do not trust third-party patch files. Leave digital-signature checks enabled. In-app updates are relatively trustworthy. SolarWinds Orion (December 2020) showed that attackers who insert code before compile can still ship a signed update through the vendor channel. Test patches, monitor after install, and keep backups.

### Code vulnerabilities

**Hardcoded secrets** bind sensitive credentials to software distribution. Even a private repository may have a wider audience than the service should trust. Use managed secret storage, grant only necessary access, and revoke or replace exposed credentials.

Error messages should give the user a next step without dumping internals. Default exception output can reveal application names, libraries, and versions. Poorly handled exceptions can sometimes lead to attacker-controlled code execution.

### Virtualization

Virtual machines still need OS patches and anti-malware. The hypervisor also needs patches; unpatched hypervisor flaws named in the lesson include local privilege escalation, command injection, and information disclosure.

**VM escape** means a guest's isolation boundary has failed, potentially affecting the host. Treat this as a platform incident, not just a guest problem.

**Resource reuse** can expose residual information across guests when shared resources are not properly isolated. Shared hardware alone is normal. The security issue is unauthorized visibility across boundaries.

### Zero-days

A **zero-day attack** involves a previously unknown vulnerability. A vendor patch may not be available at first. Temporary isolation or limiting access can still reduce exposure. Once a fix exists, a host missing it is **unpatched**, even if the incident began as a zero-day.

## Identity and communication surfaces

| Surface | What the clue means | Protective decision |
| --- | --- | --- |
| Cryptographic vulnerabilities | An application still permits deprecated transport security. “Encrypted” alone does not establish a current configuration. | Apply a supported secure baseline. RFC 9325 prohibits TLS 1.0 and 1.1 negotiation. |
| Unmanaged/stale credentials | Unmanaged means nobody tracks ownership or lifecycle. Stale means access remains after the need ends, such as an old contractor account. | Assign an owner, review need, revoke obsolete access and replace exposed secrets. |
| Identity provider (IdP) | A service asserts identity to relying applications. Errors in shared identity policy may affect many apps. | Protect administrative roles and require strong authentication. Each relying service still enforces its own permissions. |
| Wireless and low-powered communications | A nearby Bluetooth sensor or NFC reader communicates over radio. Limited range and low power do not establish trust. | Authorize devices and protect data in transit. Include small peripherals in inventory. |
| Mobile devices | A phone may carry enterprise data and remain signed in outside the office. Personal ownership can complicate enforcement. | Apply managed update and access policies, with session expiration and reauthentication. |

## Ownership and configuration

- **Rogue device:** an unauthorized component, such as a personal access point attached to the office network. Compare with approved inventory and isolate unauthorized equipment under policy.
- **Shadow IT:** technology adopted for work outside normal approval or oversight. A department's unsanctioned file-sharing subscription qualifies even if every laptop is corporate. Review what data moved and move the workflow to an approved service.
- **Misconfiguration:** a supported, fully patched product can have unsafe settings, such as a reader group with write permissions. Compare effective permissions with the intended baseline and correct the policy.
- **Large language models (LLMs):** interfaces include prompts, retrieved documents, outputs and connected services. A support bot allowed to approve refunds has more impact than one limited to drafting replies. Restrict its permissions and require independent approval for sensitive actions.

## Public does not always mean accidental

**Public repositories** make source and committed content broadly visible. Open-source library code may be intentionally public. A private configuration file included in that release is a disclosure. Restrict what gets published and treat any exposed secret as compromised; changing repository visibility cannot recall existing copies.

**Public object storage** exposes stored objects, such as reports, photos or backups, under the storage service's effective access rules. Public product photos may be intended. Payroll exports in a publicly readable bucket are not. Separate publication from private storage and apply public-access blocks to private data. Encryption at rest does not correct an access policy that authorizes the wrong readers.

**Decision example:** A team uses an unapproved cloud service, stores backups in a publicly readable bucket and leaves the former project owner's account active. These are three different findings: shadow IT, storage misconfiguration and stale access. Closing the account alone leaves the backups exposed.

## Exam traps

- Unsupported, unpatched, unmanaged, and obsolete are different conditions.
- An open port is a path, not automatically a vulnerability.
- TOCTOU is a type of race, not a synonym for every timing bug.
- Signed, in-app, manufacturer updates can still be malicious if the vendor build was compromised.
- Hardcoded secrets and verbose error dumps are code flaws, not network flaws.
- Patch the guest OS and the hypervisor; VM escape and resource reuse are different attacks.
- An unknown flaw and an ignored vendor fix are different problems.

**Memory cue:** Reachable = surface. Unsafe = weakness. Unapproved = rogue or shadow. No longer needed = stale.

Related: [Application attacks](application-attacks.md) · [AI risks](ai-threats-and-vulnerabilities.md) · [Credential indicators](credential-attacks.md) · [Practice](../../practice-questions/d2-vulnerabilities-and-attack-surfaces.md)

## Sources

- [CompTIA objectives](../../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) — 2.4, both columns. [NIST glossary](../../source-material/d2/nist-glossary-context.txt) — attack surface and zero-day attack.
- [34 Systems](../../video-summaries/transcripts/34-system-vulnerabilities-comptia-security-sy0-801-v8-2-4.txt) — lifecycle and services; [35 Races](../../video-summaries/transcripts/35-race-conditions-comptia-security-sy0-801-v8-2-4.txt) — booking example; [CWE-362](../../source-material/d2/mitre-362.txt) — atomicity.
- [36 Updates](../../video-summaries/transcripts/36-malicious-updates-comptia-security-sy0-801-v8-2-4.txt) — vendor channel and SolarWinds; [37 Code](../../video-summaries/transcripts/37-code-vulnerabilities-comptia-security-sy0-801-v8-2-4.txt) — secrets and errors only; transcript ends mid-sentence.
- [38 Virtualization](../../video-summaries/transcripts/38-virtualization-vulnerabilities-comptia-security-sy0-801-v8-2-4.txt) — guest isolation and resource reuse; [39 Zero-days](../../video-summaries/transcripts/39-zero-day-vulnerabilities-comptia-security-sy0-801-v8-2-4.txt) — vendor patch timing.
- [CSF 2.0](../../source-material/text/NIST.CSWP.29_CSF_2.0.txt) — ID.AM-01/02, PR.AA-01/05, PR.DS-02, PR.PS-01/02; [NIST controls](../../source-material/d2/nist-controls.txt) — PDF pp. 46–49, 136; [OWASP secrets](../../source-material/d2/owasp-secrets.txt) — lifecycle and revocation.
- [NIST digital identity](../../source-material/text/NIST.SP.800-63-4_Digital_Identity.txt) — roles and federation; [NIST authentication](../../source-material/d2/nist-ident.txt) — session timeouts and mobile management; [33 Signals](../../video-summaries/transcripts/33-signal-threat-vectors-comptia-security-sy0-801-v8-2-3.txt) — Bluetooth and NFC; [RFC 9325](../../source-material/d2/rfc-tls.txt) — TLS version negotiation.
- [Microsoft](../../source-material/d2/ms-shadow.txt) — unsanctioned apps; [OWASP LLM01](../../source-material/d2/owasp-ai.txt) — controls 4–6; [GitHub](../../source-material/d2/github-repo.txt) — public visibility and forks; [Amazon S3](../../source-material/d2/aws-s3.txt) — Block Public Access settings.
