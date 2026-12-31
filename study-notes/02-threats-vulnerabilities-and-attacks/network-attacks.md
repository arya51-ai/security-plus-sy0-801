# Network Attacks

**Domain:** 2.0 Threats, Vulnerabilities, and Attacks (24%)
**Objective:** 2.5 Analyze indicators of malicious activity

A **network attack** can affect availability, the identity of a communicating party, confidentiality in transit or the integrity of information exchanged. Look for evidence about *what changed*, not just a report that the network is slow.

## Availability and unexpected devices

**Distributed denial of service (DDoS)** is a deliberate disruption involving many hosts. Monitoring might show resource exhaustion, numerous traffic sources and customers timing out. A flash sale can cause the same symptoms. Compare traffic with expected demand, service health and provider findings before deciding there was malicious activity.

When the internet connection itself is saturated, filtering inside the overloaded site comes too late to free that link. An edge or provider mitigation service can absorb or filter traffic earlier. Extra application capacity addresses a different bottleneck.

**Rogue** means unauthorized. A personal wireless access point operating on a company network can be rogue even if the employee meant to improve reception. Check authorization and inventory, then follow the isolation policy. An unfamiliar name by itself is weak evidence.

## Identity, observation and integrity

| Term | What the evidence establishes | Defensive priority |
| --- | --- | --- |
| Sniffing | Traffic is being observed. Passive observation does not require alteration. Authorized monitoring also observes traffic. | Protect data in transit and limit who can access monitoring data. |
| Spoofing | A claimed source or identity is false. | Authenticate peers rather than trusting a displayed name or address. |
| On-path | An unauthorized intermediary sits between communicating parties and can observe or alter the exchange. | Use authenticated protected channels, verify endpoint identity and investigate unexpected intermediaries. |
| Protocol downgrade | Communication is pushed to weaker protection than intended even though stronger protection should be available. | Enforce an approved minimum and reject obsolete fallback. Review negotiated versions against policy. |

An old client that only supports an obsolete protocol is a **legacy configuration** problem. An unexpected drop from the established secure version warrants investigation. A version number alone cannot establish malicious interference.

## Domain Name System (DNS)

DNS maps names to records such as IP addresses. A **recursive resolver** looks up records on behalf of clients. It keeps a **cache** of responses to answer later questions efficiently.

- **DNS attack** is the broad category. Availability, authenticity or correctness of name resolution can be affected.
- **Cache poisoning** is more specific: false data has been accepted into a cache and is being returned to clients. One wrong answer can also be an ordinary administrative error.
- **DNSSEC validation** checks the authenticity and integrity of signed DNS data. Validation can reject altered answers when the trust chain is in place. It does not hide the query or certify that the website is harmless.

## Example: one name, two offices

Only one office resolves the benefits portal to an unexpected address. A legitimate change might still be propagating. The DNS team confirms the authoritative records are unchanged and that the affected resolver stored a forged answer. That last fact points to **cache poisoning**. A report that the portal was unreachable, without the forged record, would not distinguish bad resolution from service overload.

## Exam traps

- **Rogue** concerns permission. **Spoofing** concerns a false identity. A device can be both.
- A false sender does not prove an intermediary was on the path. An authorized proxy is not automatically malicious.
- Encryption protects content; peer authentication addresses who is at the other end.
- Many sources support the “distributed” part of DDoS. High demand alone does not establish denial-of-service intent.

**Memory cue:** Crowd = availability. Impostor = identity. Listener = observation. Intermediary = position. False remembered answer = cache.

Related: [Network vectors](vectors/network-threat-vectors.md) · [Indicators](indicators-of-compromise.md) · [Attack surfaces](vulnerabilities-and-attack-surfaces.md) · [Practice](../../practice-questions/d2-network-attacks.md)

## Sources

- [CompTIA objectives](../../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) — 2.5, network attacks.
- [NIST glossary](../../source-material/d2/nist-glossary-network.txt) — distributed denial of service, spoofing and man-in-the-middle; [RFC 4732](../../source-material/d2/rfc-dos.txt) — flash crowds and overload; [AWS](../../source-material/d2/aws-ddos.txt) — edge mitigation capacity.
- [NIST SP 800-153](../../source-material/d2/nist-wlan.txt) — PDF pp. 16–17, passive observation and rogue WLANs; [NIST controls](../../source-material/d2/nist-controls.txt) — PDF p. 136, unauthorized components.
- [Signal vectors](../../video-summaries/transcripts/33-signal-threat-vectors-comptia-security-sy0-801-v8-2-3.txt) — confidentiality in transit; [NIST identity](../../source-material/text/NIST.SP.800-63-4_Digital_Identity.txt) — glossary, authenticated protected channel; [RFC 9325](../../source-material/d2/rfc-tls.txt) — TLS negotiation and fallback.
- [ICANN](../../source-material/d2/icann-dns.txt) — recursive resolver caching and DNSSEC validation.
