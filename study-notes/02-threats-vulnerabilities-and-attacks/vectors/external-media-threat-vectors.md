# External Media Threat Vectors

**Domain:** 2.0 Threats, Vulnerabilities, and Attacks (24%)  
**Objective:** 2.3 Describe threat vectors and sources

[Threat Vectors and Sources](../threat-vectors-and-sources.md) · [Video summary](../../../video-summaries/28-external-media-threat-vectors.md) · [Practice](../../../practice-questions/28-external-media-threat-vectors.md) · [Source video](https://www.youtube.com/watch?v=YA4Fad6eCzs)

**Local sources:** [Transcript 28](../../../video-summaries/transcripts/28-external-media-threat-vectors-comptia-security-sy0-801-v8-2-3.txt) · [CompTIA 2.3](../../../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt)

**External media** is storage connected to a device for local data transfer. Examples include USB flash drives, external hard drives and SSDs, SD or microSD cards and phones used as storage.

## Why the network view is incomplete

An **air gap** separates systems from network connections to other environments. It does not govern media brought into a room. A local file transfer may leave no corresponding internet upload, so a network report alone cannot settle a data-loss investigation.

A USB connector does not specify a device's function. A peripheral might register as an input device rather than storage. Apply device policy to the functions the organization permits and report unexpected behavior.

## Controls and example

**Data loss prevention (DLP)** on a workstation can enforce rules about copying data to or from removable drives. Distinguish permission to read an approved drive from permission to export sensitive records.

The instructor describes a 2008 Department of Defense worm incident and the subsequent restriction of flash media. The lesson connects a temporary ban with later endpoint controls and revised policy.

## Exam traps

- A firewall protects a network boundary, while endpoint device controls govern local peripherals.
- An isolated [industrial system](operational-technology-threat-vectors.md) still needs a removable-media policy.
