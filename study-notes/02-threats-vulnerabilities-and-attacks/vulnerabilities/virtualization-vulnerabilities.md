# Virtualization Vulnerabilities

**Domain:** 2.0 Threats, Vulnerabilities, and Attacks (24%)  
**Objective:** 2.4 Explain types of vulnerabilities and attack surfaces

[Vulnerabilities and Attack Surfaces](../vulnerabilities-and-attack-surfaces.md) · [Video summary](../../../video-summaries/38-virtualization-vulnerabilities.md) · [Practice](../../../practice-questions/38-virtualization-vulnerabilities.md) · [Source video](https://www.youtube.com/watch?v=Ar3zTLbNj3c)

**Local sources:** [Transcript 38](../../../video-summaries/transcripts/38-virtualization-vulnerabilities-comptia-security-sy0-801-v8-2-4.txt) · [CompTIA 2.4](../../../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [NIST SP 800-40 Rev. 4](../../../source-material/d4/nist-40r4.txt)

A **hypervisor** manages virtual machines (VMs) and mediates their access to shared hardware. Each **guest** runs its own operating system. Both layers require maintenance.

## Patch scope

A fully updated guest does not establish that the host is current. Hypervisor flaws can affect permissions or expose information. The instructor's ESXi example illustrates why a platform update may be necessary even when the guest systems are healthy.

## Isolation failures

- **VM escape:** the expected boundary around a guest fails and activity extends beyond that guest into the hosting environment. Review the affected host and assess other guests; do not assume all were affected.
- **Resource reuse:** a reassigned resource exposes information belonging to a previous user or guest. This can occur without control of the host.

## Memory example

The lesson assigns 2 GB each to three guests on a host with 4 GB of physical memory. This is **overcommitment**: 6 GB assigned against 4 GB installed. It is not evidence of disclosure. The platform must keep each guest's data private when managing physical memory.

## Exam traps

- Residual data in a reassigned resource points to reuse. Evidence that the guest boundary failed points to escape.
- Apply relevant vendor fixes at the affected layer and verify them. [Network virtualization](../vectors/network-threat-vectors.md) adds more software to maintain.
