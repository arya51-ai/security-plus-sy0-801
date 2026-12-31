# System Vulnerabilities

**Domain:** 2.0 Threats, Vulnerabilities, and Attacks (24%)  
**Objective:** 2.4 Explain types of vulnerabilities and attack surfaces

[Vulnerabilities and Attack Surfaces](../vulnerabilities-and-attack-surfaces.md) · [Video summary](../../../video-summaries/34-system-vulnerabilities.md) · [Practice](../../../practice-questions/34-system-vulnerabilities.md) · [Source video](https://www.youtube.com/watch?v=y49Sx8SFFFc)

**Local sources:** [Transcript 34](../../../video-summaries/transcripts/34-system-vulnerabilities-comptia-security-sy0-801-v8-2-4.txt) · [CompTIA 2.4](../../../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [NIST SP 800-40 Rev. 4](../../../source-material/d4/nist-40r4.txt)

A **vulnerability** is a weakness in a system, operating system, application or configuration. Choose the description that fits the evidence; one device can fall into several categories.

## Four system states

- **Unsupported:** the vendor no longer provides normal security fixes for that version. Check support terms and plan migration.
- **Unpatched:** an applicable fix exists but has not been installed. Microsoft's regular Patch Tuesday falls on the second Tuesday of the month; urgent updates can follow a different schedule.
- **Unmanaged:** the organization lacks effective oversight of configuration or maintenance. BYOD, sensors, vendor appliances and legacy systems may require alternative oversight if the standard management agent is unavailable.
- **Obsolete:** the technology is outdated or superseded. A forgotten server from a defunct supplier is one example, but the vendor need not have closed. Limit access pending replacement if continued use is necessary.

## Ports and services

A **port** is a numbered transport endpoint; a **service** is the software providing a function. Web services commonly use 80 or 443 and SSH commonly uses 22. An authorized service is not automatically a weakness. Consider its purpose, access policy, configuration and maintenance.

## Operating system maintenance

Test compatibility with important applications, plan for restarts, protect data with backups and verify the installed update. A system current on Monday may need another fix after Tuesday's release.

## Exam traps

- A missing management agent does not establish missing patches. Ask what evidence the owner can provide.
- Distinguish an available fix awaiting installation from a [newly disclosed issue without a patch](zero-day-vulnerabilities.md).
