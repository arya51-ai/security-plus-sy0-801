# Operational Technology Threat Vectors

**Domain:** 2.0 Threats, Vulnerabilities, and Attacks (24%)  
**Objective:** 2.3 Describe threat vectors and sources

[Threat Vectors and Sources](../threat-vectors-and-sources.md) · [Video summary](../../../video-summaries/31-operational-technology-threat-vectors.md) · [Practice](../../../practice-questions/31-operational-technology-threat-vectors.md) · [Source video](https://www.youtube.com/watch?v=HwVvonoWEHY)

**Local sources:** [Transcript 31](../../../video-summaries/transcripts/31-operational-technology-threat-vectors-comptia-security-sy0-801-v8-2-3.txt) · [CompTIA 2.3](../../../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [NIST SP 800-82 Rev. 3](../../../source-material/d3/nist-ot.txt)

**Operational technology (OT)** monitors or controls physical equipment and processes. **Industrial control systems (ICS)** are one category of OT. Examples include production machinery, building systems and traffic controls.

## Safety and reliability

An outage can interrupt service, damage specialized equipment or endanger people. A traffic controller and a conference-room laptop therefore have different recovery priorities. Plan changes with operators who understand the physical consequences.

## Isolation and dependencies

Segment OT from office networks and limit connections to documented operational needs. A disconnected controller can still depend on [removable media](external-media-threat-vectors.md) during maintenance and on a [supplier](supply-chain-threat-vectors.md) before delivery.

## Maintenance example

Before updating a production controller, agree on a maintenance window, check vendor guidance, test the change and confirm that backups and a recovery plan are available. Use formal change control and verify safe operation after the update.

Restrict administrative access. Consider additional authentication such as MFA where compatible with safety and availability requirements.

## Exam traps

- OT is broader than ICS. Classify systems by what they monitor or control, not merely by the presence of a network connection.
- Isolation reduces some risks; it does not replace supplier oversight or a maintenance process.
