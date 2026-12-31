# Zero-day Vulnerabilities

**Domain:** 2.0 Threats, Vulnerabilities, and Attacks (24%)  
**Objective:** 2.4 Explain types of vulnerabilities and attack surfaces

[Vulnerabilities and Attack Surfaces](../vulnerabilities-and-attack-surfaces.md) · [Video summary](../../../video-summaries/39-zero-day-vulnerabilities.md) · [Practice](../../../practice-questions/39-zero-day-vulnerabilities.md) · [Source video](https://www.youtube.com/watch?v=PL8598HiNXY)

**Local sources:** [Transcript 39](../../../video-summaries/transcripts/39-zero-day-vulnerabilities-comptia-security-sy0-801-v8-2-4.txt) · [CompTIA 2.4](../../../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [NIST SP 800-40 Rev. 4](../../../source-material/d4/nist-40r4.txt) · [CISA KEV](../../../source-material/d4/kev.txt)

A **zero-day vulnerability** is a newly recognized weakness for which defenders have had no advance opportunity to apply a vendor fix. A **zero-day attack** involves actual use of the flaw before a corrective patch is available. An advisory alone does not establish that use.

## Distinguish three events

- **Disclosure:** information becomes available. A CVE identifier can help track the issue; it does not indicate patch status.
- **Evidence of use:** reports of exploitation in real environments raise urgency. The CISA Known Exploited Vulnerabilities catalog is one prioritization input.
- **Patch release:** a corrective update becomes available. Deployment and verification are separate tasks.

## Example: the gap before a patch

The instructor discusses examples affecting SQL Server, Windows and the Linux kernel. The useful comparison is timing: when did defenders know, when was real-world impact reported, and when could affected systems receive a fix?

If the supplier recommends a temporary configuration change before a patch exists, assess and apply it where appropriate. Track affected assets, evaluate the update when released and verify deployment. Revisit temporary controls afterward.

## Exam traps

- The lesson describes an incident with no mitigation. That is not a requirement: temporary controls may reduce exposure before a fix exists.
- A [system missing an available update](system-vulnerabilities.md) is unpatched. That fact alone does not make the issue a zero-day.
