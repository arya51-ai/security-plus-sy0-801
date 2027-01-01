# Practice: CIA Triad

- [Study note](../study-notes/01-general-security-concepts/cia-triad.md)
- [CompTIA SY0-801 v2.0, objective 1.1](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt)
- [Messer transcript 03: The CIA Triad](../video-summaries/transcripts/03-the-cia-triad-comptia-security-sy0-801-v8-1-1.txt)
- [Messer transcript 05: Non-repudiation](../video-summaries/transcripts/05-non-repudiation-comptia-security-sy0-801-v8-1-1.txt)
- [NIST FIPS 199, Security Objectives](../source-material/text/NIST.FIPS.199.txt)
- [NIST FIPS 186-5, Digital Signature Standard, abstract](../source-material/d1/nist-fips-186-5.txt)
- [Ubuntu, authenticating an ISO checksum list](../source-material/d1/ubuntu-image-verification.txt)

## 1
A database migration preserves every record and finishes on time. A reporting role now shows employees the salaries of unrelated teams. Which security objective was directly lost?
- A. Availability
- B. Integrity
- C. Confidentiality
- D. Non-repudiation

**Answer:** C
**Explanation:** The failure is disclosure to unauthorized readers. Correct records and timely access do not prevent a confidentiality loss.
**Not A:** Availability is timely, usable access. The migration finished on time and the records were still there to read.
**Not B:** Integrity is protection from improper change. Every record was preserved; the failure was who could see the salaries.
**Not D:** Non-repudiation is evidence a party cannot deny an action. This scenario is about who could view salary data.

## 2
A warehouse imports a price file twice. The service stays online, access rules still work, but existing prices are overwritten with stale values. What should the response prioritize?
- A. Restore and reconcile the approved prices
- B. Encrypt the storage volume that holds the price file
- C. Add a second reporting server for faster queries
- D. Require stronger authentication for viewing prices

**Answer:** A
**Explanation:** The stored values were improperly modified, making this an integrity problem. Additional capacity would only serve the wrong prices more reliably.
**Not B:** Volume encryption protects stored data from disclosure. The prices were overwritten, so the problem is incorrect values.
**Not C:** A second reporting server adds capacity. It would serve the stale prices more reliably without restoring approved values.
**Not D:** Stronger authentication controls who can view prices. The stored prices themselves were changed, which login strength does not repair.

## 3
A hospital system responds to health checks, but authorized staff must wait 40 minutes for charts needed within five minutes. Which measure best tests the failed CIA objective?
- A. Percentage of charts whose digests match a trusted copy
- B. Count of chart views by people without authorization
- C. Percentage of chart entries that carry a valid signature
- D. Percentage of requests completed within five minutes

**Answer:** D
**Explanation:** Availability includes timely, usable access. An endpoint responding to a health check does not establish that clinicians can use it in time.
**Not A:** Matching digests check that chart contents were not altered. The charts were intact; staff could not get them in time.
**Not B:** Unapproved views would indicate a confidentiality failure. The complaint is delay, not unauthorized reading.
**Not C:** Signed entries support integrity and origin. A valid signature does not show that clinicians received charts within five minutes.

## 4
A file service must remain usable during a single disk failure. Which acceptance test best demonstrates that requirement?
- A. Verify the spare drive is listed in the hardware inventory
- B. Read and save a document during a simulated disk outage
- C. Compare the backup digest with its trusted manifest
- D. Confirm that the recovery key is held by a custodian

**Answer:** B
**Explanation:** Fault tolerance is demonstrated by continued operation during failure. A spare drive is evidence of redundancy, not proof of uninterrupted service.
**Not A:** A spare drive in inventory shows redundancy exists. It does not prove the file service stays usable while a disk is down.
**Not C:** A matching backup digest checks integrity of a stored copy. The requirement is continued use during a disk failure.
**Not D:** Holding a recovery key supports later restoration. The test asked for is live operation during the outage.
