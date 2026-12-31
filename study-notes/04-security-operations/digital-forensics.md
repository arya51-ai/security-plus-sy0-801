# Digital Forensics

**Domain:** 4.0 Security Operations (27%)
**Objective:** 4.7 incident response investigation; 4.8 use data, artifacts, and sources to support a security investigation

**Digital forensics** is the disciplined collection, examination, analysis and reporting of digital evidence. It can reconstruct an incident or support legal proceedings. The central question is whether another reviewer can tell where an artifact came from, what changed and why the conclusion follows.

## Protect four different things

| Concept | Question | Useful evidence |
| --- | --- | --- |
| Preservation | Did the relevant information survive? | Protected original, metadata and a hold on routine deletion |
| Provenance | Where did this record originate? | Source device, custodian, export scope and acquisition time |
| File/log integrity | Has the recorded content changed since a trustworthy reference was made? | Matching digest against a protected reference for the same bytes |
| Chain of custody | Who controlled the item from collection onward? | Dated record of possession, secure storage and each transfer |

**E-discovery** identifies, preserves, collects, reviews and produces electronically stored information relevant to a legal matter. A **legal hold** suspends ordinary disposition for material in scope. Legal defines scope and release; a system owner should not resume scheduled deletion just because normal service returned.

## Choose the least misleading system image

| Artifact | Captures | Important limit |
| --- | --- | --- |
| Memory dump | Volatile RAM state at acquisition, potentially including running process information | Power loss can destroy the relevant state. A RAM capture is not a disk image. |
| Bit-level copy (bit-stream image) | Addressable contents of the source medium, including unallocated and slack space | A logical copy of selected files omits these areas. A disk image alone does not preserve live RAM. |
| Snapshot | A platform-defined point-in-time view of a VM or volume | Check the scope. Hyper-V standard checkpoints include VM memory; production checkpoints do not. |

**Volatility** describes how quickly information may disappear or change. RAM can vanish at shutdown, a device log buffer can roll over and a provider export may expire under its retention policy. Choose order from actual time-to-loss, relevance, authority and safety. There is no universal instruction to power off first or leave everything connected.

## Preserve a defensible record

1. **Confirm authority and scope.** Record the case, affected system, responsible person, reason and constraints. Escalate unclear authority to the incident lead and legal.
2. **Protect short-lived evidence.** Coordinate qualified collection with containment. Note time, time zone, known clock offset, source identifiers, tools and any unavoidable changes. Live collection may change state.
3. **Protect originals.** For supported offline media, a write blocker prevents writes during imaging. Restrict access to evidence storage. Examine a verified working copy instead of editing the original.
4. **Check integrity.** Record a digest such as SHA-256 for the acquired artifact in a protected record. Compare equivalent copies before analysis and after transfer. If they differ, preserve both, document the discrepancy and investigate before relying on the copy.
5. **Record custody and results.** Include evidence ID, who released and received it, time with zone, reason, location and acknowledgments. Document methods, observations, uncertainties and conclusions separately.

**Illustrative handoff:** `IR-82 / E03 | 14:20Z | analyst Lee → custodian Patel | sealed drive S17 | vault 2 | both acknowledged`. A later checkout needs a new entry; overwriting the previous custodian would lose history.

## Mini case: disputed payment approval

Legal requests preservation of messages, approval logs and workstation evidence. A mailbox is scheduled for deletion tonight. Preserve the scoped mailbox and relevant logs immediately under the hold. Coordinate any device collection through the authorized forensic team.

- **Human Resources (HR)** provides employment status, role and personnel process context under policy.
- **Accounts** can reconcile the payment ledger and approval records. The IAM team can separately establish account ownership and effective permissions at the time.
- **Legal** sets preservation and disclosure requirements and coordinates any production of records.

If the payment export matches its original digest but a handoff was never documented, content integrity has support while custody has a gap. Record and escalate the gap. Never invent a missing transfer or infer the employee's intent from an account name.

**Memory hook:** Preserve the original, verify the copy, document the journey.

## Exam traps

- Matching digests do not prove authorship, completeness, chronology or lawful collection.
- A write blocker prevents writes to the source. A digest detects a difference. A custody log records handling.
- A snapshot is not automatically a full forensic image or an independent backup.
- Closing an incident does not by itself release a legal hold.

Related: [Incident response](incident-response.md) · [Logging and investigations](logging-and-investigations.md) · [Hashing](../01-general-security-concepts/hashing.md)

## Sources

- [CompTIA SY0-801 v2.0, §§4.7–4.8](../../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [NIST SP 800-61r3, RS.AN-03, 06–08](../../source-material/text/NIST.SP.800-61r3_Incident_Response.txt)
- [NIST SP 800-86, PDF pp. 26–28, 38–39, volatile data](../../source-material/d4/nist-86.txt) · [NIST chain of custody, E1](../../source-material/d4/transfer.txt) · [CISA, volatile evidence E8](../../source-material/d4/ransom.txt)
- [Microsoft Hyper-V checkpoints, E1–2](../../source-material/d4/snapshot.txt) · [Purview eDiscovery and holds, E1–4](../../source-material/d4/ediscovery.txt) · [Messer 14, file hashes](../../video-summaries/transcripts/14-hashing-and-digital-signatures-comptia-security-sy0-801-v8-1-3.txt)
