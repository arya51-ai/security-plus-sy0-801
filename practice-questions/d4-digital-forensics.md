# Practice: Digital Forensics

[Study note](../study-notes/04-security-operations/digital-forensics.md) · [CompTIA §4.7–4.8](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [NIST SP 800-86](../source-material/d4/nist-86.txt) · [Chain of custody](../source-material/d4/transfer.txt) · [Hyper-V checkpoints](../source-material/d4/snapshot.txt) · [eDiscovery](../source-material/d4/ediscovery.txt) · [CISA response guide](../source-material/d4/ransom.txt) · [NIST SP 800-61r3](../source-material/text/NIST.SP.800-61r3_Incident_Response.txt)

## 1
An authorized investigation needs a record of process state that would disappear when an isolated workstation is powered down. Which artifact is most relevant?
- A. A memory dump while the relevant state is present
- B. A disk image acquired after shutdown
- C. A daily network flow summary
- D. A logical copy of the documents folder

**Answer:** A
**Explanation:** RAM is volatile and can contain current process state. A storage image taken after shutdown cannot recreate all of that state.

## 2
Counsel needs a copy of the entire addressable storage medium, including slack and unallocated space. Which acquisition product meets that scope?
- A. A selected file archive
- B. An endpoint event report
- C. A production VM checkpoint
- D. A bit-stream image

**Answer:** D
**Explanation:** A bit-stream image includes addressable storage beyond selected files. A logical archive does not capture all those areas.

## 3
An examiner needs to prevent modifications to supported offline source media during imaging. Which safeguard directly serves that purpose?
- A. A digital evidence transfer form
- B. A write blocker
- C. An automatic retention schedule
- D. A hash of the final report

**Answer:** B
**Explanation:** A write blocker prevents writes to the source during acquisition. Hashes can detect differences but do not prevent writes.

## 4
A verified copy matches the recorded original digest. Nobody documented who held the device overnight. Which issue remains unresolved?
- A. The digest comparison result
- B. Continuity of custody
- C. Matching file contents
- D. The choice of storage format

**Answer:** B
**Explanation:** A matching digest supports unchanged content relative to the reference. It does not document possession during an unexplained gap.

## 5
Counsel requests relevant messages for a dispute. Routine deletion is scheduled tonight. What should happen first within the approved scope?
- A. Wait for normal retention to expire
- B. Delete the originals once a summary is written
- C. Place the relevant records under a preservation hold
- D. Complete a final report before suspending deletion

**Answer:** C
**Explanation:** A hold prevents routine disposition of scoped records. Review and production can follow without losing the source material.

## 6
An administrator supplies only a Hyper-V production checkpoint and says it proves the VM's exact in-memory state. What is the best assessment?
- A. Every checkpoint includes RAM
- B. A matching disk digest establishes prior memory contents
- C. A checkpoint always includes the physical host's memory
- D. Production checkpoints do not include VM memory state

**Answer:** D
**Explanation:** Hyper-V production checkpoints preserve data-consistent state without VM memory. Standard checkpoints have different capture scope.

## 7
An evidence export's digest differs from the protected reference after transfer. What should the analyst do?
- A. Use the copy because the filenames match
- B. Replace the reference with the received digest
- C. Preserve both records and investigate the mismatch before relying on the copy
- D. Normalize the export and declare the new digest authoritative

**Answer:** C
**Explanation:** A mismatch requires documenting and resolving the discrepancy. The difference alone does not establish malicious alteration.
