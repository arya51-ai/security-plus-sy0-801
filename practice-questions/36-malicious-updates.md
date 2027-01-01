# Practice: Malicious Updates

[Study note](../study-notes/02-threats-vulnerabilities-and-attacks/vulnerabilities/malicious-updates.md) · [CompTIA objectives](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [Transcript 36](../video-summaries/transcripts/36-malicious-updates-comptia-security-sy0-801-v8-2-4.txt) · [NIST SP 800-40 Rev. 4](../source-material/d4/nist-40r4.txt)

## 1
An unfamiliar website offers an urgent update. What should a technician do first?
- A. Trust the patch if its name matches the installed product
- B. Use the site's urgency rating as approval
- C. Accept the download after checking only its size
- D. Confirm it through the publisher or an approved updater

**Answer:** D
**Explanation:** A familiar product name is not evidence of origin. Start with a trusted distribution channel.
**Not A:** Attackers reuse real product names on fake patches. A matching name does not prove the file came from the publisher.
**Not B:** A website can label any file as urgent. Urgency on an unfamiliar site is not approval to install.
**Not C:** File size is easy to match or fake. Size alone does not show the update is genuine.

## 2
The expected digital signature on an update fails validation. What should the technician do?
- A. Treat it as a routine compatibility warning
- B. Stop installation and investigate the failure
- C. Proceed if the release date is recent
- D. Wait until the next restart and assume the issue is resolved

**Answer:** B
**Explanation:** The package has not passed the expected authenticity and integrity check. A failed check requires resolution before installation.
**Not A:** A failed signature is not a compatibility note. It means the package did not pass the expected authenticity check.
**Not C:** A recent date does not repair a failed signature. The technician still must stop and investigate.
**Not D:** A restart does not validate a bad signature. The failure has to be resolved before installation.

## 3
What does the SolarWinds Orion example demonstrate about a valid signature?
- A. A signed release can still contain harmful code
- B. Signing proves the original build was safe
- C. Signing eliminates the need for deployment testing
- D. Signing confirms compatibility with every customer environment

**Answer:** A
**Explanation:** A signature can support origin and integrity since signing. It cannot establish that the original build was harmless.
**Not B:** A signature shows the package matches what was signed. It does not prove the original build was free of harmful code.
**Not C:** Signed software can still break a customer environment. Testing is still needed before wide deployment.
**Not D:** A signature is not a compatibility test. Customers still have to check that the release works in their environment.

## 4
Which preparation best supports recovery if a trusted update disrupts service?
- A. A longer maintenance announcement
- B. An updated list of vendor support contacts alone
- C. A known-good backup and a tested recovery path
- D. A second copy of the same installer

**Answer:** C
**Explanation:** A backup and recovery procedure support restoration. Authentic software can still cause operational problems.
**Not A:** A longer notice warns users about downtime. It does not restore service if the update breaks the system.
**Not B:** Vendor contacts help you ask for help. Recovery still needs a known-good backup and a tested restore path.
**Not D:** Another copy of the same installer cannot undo a bad result. Recovery needs the prior known-good state.

## 5
An approved release installed without an error. What should the administrator do next?
- A. Close the change based only on the saved download record
- B. Delete the backup as proof of confidence
- C. Assume that every dependent service is healthy
- D. Verify the deployed version and monitor service behavior

**Answer:** D
**Explanation:** Installer success does not establish application health. Verification and monitoring address these separate questions.
**Not A:** A download record only shows the file was obtained. The admin still needs to confirm the installed version and service health.
**Not B:** Deleting the backup removes the recovery path. Installer success is not a reason to discard it.
**Not C:** Dependent services can fail even when the installer reports success. Health still has to be checked.
