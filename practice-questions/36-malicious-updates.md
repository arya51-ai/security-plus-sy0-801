# Practice: Malicious Updates

[Study note](../study-notes/02-threats-vulnerabilities-and-attacks/vulnerabilities/malicious-updates.md) · [CompTIA objectives](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [Transcript 36](../video-summaries/transcripts/36-malicious-updates-comptia-security-sy0-801-v8-2-4.txt) · [NIST SP 800-40 Rev. 4](../source-material/d4/nist-40r4.txt)

## 1
An unfamiliar website offers an urgent update. What should a technician do first?
- A. Trust the patch if its name matches the installed product
- B. Use the site's urgency rating as approval
- C. Accept the download after checking only its size
- D. Confirm the release through the genuine publisher or an approved update service

**Answer:** D
**Explanation:** A familiar product name is not evidence of origin. Start with a trusted distribution channel.

## 2
The expected digital signature on an update fails validation. What should the technician do?
- A. Treat it as a routine compatibility warning
- B. Stop installation and investigate the failure
- C. Proceed if the release date is recent
- D. Wait until the next restart and assume the issue is resolved

**Answer:** B
**Explanation:** The package has not passed the expected authenticity and integrity check. A failed check requires resolution before installation.

## 3
What does the SolarWinds Orion example demonstrate about a valid signature?
- A. A signed release can still contain harmful code
- B. Signing proves the original build was safe
- C. Signing eliminates the need for deployment testing
- D. Signing confirms compatibility with every customer environment

**Answer:** A
**Explanation:** A signature can support origin and integrity since signing. It cannot establish that the original build was harmless.

## 4
Which preparation best supports recovery if a trusted update disrupts service?
- A. A longer maintenance announcement
- B. An updated list of vendor contacts alone
- C. A known-good backup and a tested recovery path
- D. A second copy of the same installer

**Answer:** C
**Explanation:** A backup and recovery procedure support restoration. Authentic software can still cause operational problems.

## 5
An approved release installed without an error. What should the administrator do next?
- A. Close the change based only on the download record
- B. Delete the backup as proof of confidence
- C. Assume that every dependent service is healthy
- D. Verify the deployed version and monitor service behavior

**Answer:** D
**Explanation:** Installer success does not establish application health. Verification and monitoring address these separate questions.
