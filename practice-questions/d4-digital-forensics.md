# Practice: Digital Forensics

[Study note](../study-notes/04-security-operations/digital-forensics.md) · [CompTIA §4.7–4.8](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [NIST SP 800-86](../source-material/d4/nist-86.txt) · [Chain of custody](../source-material/d4/transfer.txt) · [Hyper-V checkpoints](../source-material/d4/snapshot.txt) · [eDiscovery](../source-material/d4/ediscovery.txt) · [CISA response guide](../source-material/d4/ransom.txt) · [NIST SP 800-61r3](../source-material/text/NIST.SP.800-61r3_Incident_Response.txt)

## 1
An authorized investigation needs a record of process state that would disappear when an isolated workstation is powered down. Which artifact is most relevant?
- A. A memory dump of that live state
- B. A disk image acquired after shutdown
- C. A daily network flow summary
- D. A logical copy of the documents folder

**Answer:** A
**Explanation:** RAM is volatile and can contain current process state. A storage image taken after shutdown cannot recreate all of that state.
**Not B:** A disk image after shutdown preserves storage. Process state in RAM is already gone once the workstation is powered down.
**Not C:** A daily flow summary counts conversations. It does not capture live process state on the workstation.
**Not D:** A logical copy of documents saves selected files. It does not record running process state in memory.

## 2
Counsel needs a copy of the entire addressable storage medium, including slack and unallocated space. Which acquisition product meets that scope?
- A. A selected file archive
- B. An endpoint event report
- C. A production VM checkpoint
- D. A bit-stream image

**Answer:** D
**Explanation:** A bit-stream image includes addressable storage beyond selected files. A logical archive does not capture all those areas.
**Not A:** A selected file archive copies chosen files only. Slack and unallocated space stay behind.
**Not B:** An endpoint event report lists activity. It is not a copy of the storage medium.
**Not C:** A production checkpoint is a platform snapshot of VM data. Counsel asked for the entire addressable medium, including slack.

## 3
An examiner needs to prevent modifications to supported offline source media during imaging. Which safeguard directly serves that purpose?
- A. A digital evidence transfer form
- B. A write blocker
- C. An automatic retention schedule
- D. A hash of the final report

**Answer:** B
**Explanation:** A write blocker prevents writes to the source during acquisition. Hashes can detect differences but do not prevent writes.
**Not A:** A transfer form records who handled the item. It does not stop writes to the source during imaging.
**Not C:** A retention schedule decides how long records are kept. It does not protect offline media from modification while imaging.
**Not D:** A report hash can later show the report changed. It does not prevent writes to the source media.

## 4
A verified copy matches the recorded original digest. Nobody documented who held the device overnight. Which issue remains unresolved?
- A. The digest comparison result
- B. Continuity of custody
- C. Matching file contents
- D. The choice of storage format

**Answer:** B
**Explanation:** A matching digest supports unchanged content relative to the reference. It does not document possession during an unexplained gap.
**Not A:** The copy already matches the original digest. Integrity of content is supported; the gap is who held the device.
**Not C:** Matching contents follow from the verified digest. The missing fact is overnight possession, not whether the files match.
**Not D:** Storage format is an acquisition choice. The unresolved issue is the undocumented overnight hold.

## 5
Counsel requests relevant messages for a dispute. Routine deletion is scheduled tonight. What should happen first within the approved scope?
- A. Wait for normal retention to expire
- B. Delete the originals once a summary is written
- C. Place the relevant records under a hold
- D. Complete a final report before suspending deletion

**Answer:** C
**Explanation:** A hold prevents routine disposition of scoped records. Review and production can follow without losing the source material.
**Not A:** Waiting for retention to expire lets tonight's deletion destroy the messages counsel needs.
**Not B:** A summary is not a substitute for the originals. Deleting them loses the source material.
**Not D:** A final report can wait. Preservation has to stop tonight's deletion first.

## 6
An administrator supplies only a Hyper-V production checkpoint and says it proves the VM's exact in-memory state. What is the best assessment?
- A. Every checkpoint includes RAM
- B. A matching disk digest establishes prior memory contents
- C. A checkpoint always includes the physical host's memory
- D. Production checkpoints do not include VM memory state

**Answer:** D
**Explanation:** Hyper-V production checkpoints preserve data-consistent state without VM memory. Standard checkpoints have different capture scope.
**Not A:** Hyper-V standard checkpoints can include VM memory. Production checkpoints do not, so not every checkpoint has RAM.
**Not B:** A disk digest checks stored bytes. It does not reconstruct what was in memory at an earlier time.
**Not C:** A VM checkpoint is about that virtual machine. It does not capture the physical host's memory.

## 7
An evidence export's digest differs from the protected reference after transfer. What should the analyst do?
- A. Use the copy because the filenames match
- B. Replace the reference with the received digest
- C. Preserve both records and investigate the mismatch
- D. Normalize the export and declare the new digest authoritative

**Answer:** C
**Explanation:** A mismatch requires documenting and resolving the discrepancy. The difference alone does not establish malicious alteration.
**Not A:** Matching filenames do not prove matching bytes. A digest mismatch means the copy cannot yet be trusted.
**Not B:** Replacing the reference hides the discrepancy. Keep the original digest and investigate why the copy differs.
**Not D:** Normalizing the export creates a new artifact. It does not make a mismatched copy authoritative.
