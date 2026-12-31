# Network Threat Vectors

**Domain:** 2.0 Threats, Vulnerabilities, and Attacks (24%)  
**Objective:** 2.3 Describe threat vectors and sources

[Threat Vectors and Sources](../threat-vectors-and-sources.md) · [Video summary](../../../video-summaries/24-network-threat-vectors.md) · [Practice](../../../practice-questions/24-network-threat-vectors.md) · [Source video](https://www.youtube.com/watch?v=5LdDHYU7oh4)

**Local sources:** [Transcript 24](../../../video-summaries/transcripts/24-network-threat-vectors-comptia-security-sy0-801-v8-2-3.txt) · [CompTIA 2.3](../../../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [NIST SP 800-63-4, session keys](../../../source-material/text/NIST.SP.800-63-4_Digital_Identity.txt) · [OWASP secrets management](../../../source-material/d2/owasp-secrets.txt)

**Network infrastructure** includes switches, routers and load balancers. Their operating systems, management interfaces and configuration affect every service that relies on them.

## Infrastructure and configuration

Replace or disable factory-default administrative access before production. Limit administrative rights to the tasks that require them. Unapproved changes can affect traffic confidentiality, routing or service availability.

**Example:** A firewall change permits a business application but also grants access to an unrelated network segment. Compare the result with the approved scope and correct the rule. The problem is configuration, not necessarily faulty software.

## Virtualized devices

Maintain the hypervisor, guest operating systems, container platform and software inside containers. Updating one layer does not update the others. A [VM escape](../vulnerabilities/virtualization-vulnerabilities.md) is a failure of guest isolation.

## Secrets, keys and sessions

The lesson's administrative checkout example describes a **vault** that centralizes sensitive access material. Limit and audit access. The impact of a vault incident depends on the systems and permissions it covers.

A **session key** is cryptographic material used to protect a communication session. Protect it from disclosure. NIST distinguishes protected channels from application state: the lesson's example of returning to a signed-in website is better understood as a [session token](browser-threat-vectors.md).

## Exam traps

- An application remembering a user and a network channel protecting data are different functions.
- Do not infer that every system is affected just because a central service is involved.
