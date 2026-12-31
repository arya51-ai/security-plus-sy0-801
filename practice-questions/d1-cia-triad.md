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

## 2
A warehouse imports a price file twice. The service stays online, access rules still work, but existing prices are overwritten with stale values. What should the response prioritize?
- A. Restore and reconcile the approved prices
- B. Encrypt the storage volume again
- C. Add a second reporting server
- D. Require stronger authentication for viewing prices

**Answer:** A
**Explanation:** The stored values were improperly modified, making this an integrity problem. Additional capacity would only serve the wrong prices more reliably.

## 3
A hospital system responds to health checks, but authorized staff must wait 40 minutes for charts needed within five minutes. Which measure best tests the failed CIA objective?
- A. Percentage of charts with matching digests
- B. Number of unapproved chart views
- C. Percentage of signed chart entries
- D. Percentage of requests completed within five minutes

**Answer:** D
**Explanation:** Availability includes timely, usable access. An endpoint responding to a health check does not establish that clinicians can use it in time.

## 4
A file service must remain usable during a single disk failure. Which acceptance test best demonstrates that requirement?
- A. Verify the spare drive appears in inventory
- B. Read and save a document during a simulated disk outage
- C. Compare the backup digest with its trusted manifest
- D. Confirm that the recovery key is held by a custodian

**Answer:** B
**Explanation:** Fault tolerance is demonstrated by continued operation during failure. A spare drive is evidence of redundancy, not proof of uninterrupted service.
