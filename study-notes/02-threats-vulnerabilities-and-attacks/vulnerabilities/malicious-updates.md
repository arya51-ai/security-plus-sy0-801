# Malicious Updates

**Domain:** 2.0 Threats, Vulnerabilities, and Attacks (24%)  
**Objective:** 2.4 Explain types of vulnerabilities and attack surfaces

[Vulnerabilities and Attack Surfaces](../vulnerabilities-and-attack-surfaces.md) · [Video summary](../../../video-summaries/36-malicious-updates.md) · [Practice](../../../practice-questions/36-malicious-updates.md) · [Source video](https://www.youtube.com/watch?v=ZYmw4LZEnNg)

**Local sources:** [Transcript 36](../../../video-summaries/transcripts/36-malicious-updates-comptia-security-sy0-801-v8-2-4.txt) · [CompTIA 2.4](../../../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [NIST SP 800-40 Rev. 4](../../../source-material/d4/nist-40r4.txt)

A **malicious update** is a harmful package presented or distributed as a software update. Defenders must consider both the source of an update and the behavior of the installed release.

## Before installation

1. Confirm the update through the publisher's genuine site, built-in updater or approved distribution channel. An unsolicited download labeled “critical patch” is not enough.
2. Verify the expected publisher and digital signature. Stop and investigate a failed check.
3. Test compatibility and make sure a known-good backup and recovery path exist before broad deployment.

## Example: SolarWinds Orion

The lesson discusses the incident disclosed in December 2020. Customers received a signed release that contained unwanted code. A valid signature can support publisher authentication and integrity since signing, but it cannot certify that the original build was harmless.

## After installation

Verify that the intended version is installed. Monitor service health and unexpected behavior. A failed update may require recovery even when the publisher is legitimate.

## Exam traps

- An in-app updater reduces reliance on unfamiliar download sites. It does not eliminate [supplier risk](../vectors/supply-chain-threat-vectors.md).
- Signature verification, testing and backups address different failures. None substitutes for the others.
