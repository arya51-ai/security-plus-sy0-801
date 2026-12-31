# Practice: Code Vulnerabilities

[Study note](../study-notes/02-threats-vulnerabilities-and-attacks/vulnerabilities/code-vulnerabilities.md) · [CompTIA objectives](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [Transcript 37 (truncated mid-sentence)](../video-summaries/transcripts/37-code-vulnerabilities-comptia-security-sy0-801-v8-2-4.txt) · [OWASP secrets management](../source-material/d2/owasp-secrets.txt)

## 1
A product stores a reusable API token as a constant in its source code. Which issue should the team record?
- A. Hardcoded secret
- B. Unsafe exception handling
- C. Unpatched hypervisor
- D. Incorrect session timeout

**Answer:** A
**Explanation:** The code itself contains sensitive access material. Compiling it does not create a separate secret-management system.

## 2
A team moves application code into a private repository but leaves confidential connection data embedded. What should change?
- A. Treat repository privacy as complete protection
- B. Rely on compilation as the storage control
- C. Move the secret to managed storage and limit access
- D. Rename the constant without changing storage

**Answer:** C
**Explanation:** Repository visibility and secret management solve different problems. Managed storage supports access control and rotation.

## 3
A provider reports exposure of sensitive access material used by a customer application. Which response directly addresses its continued validity?
- A. Remove a reference from the latest documentation
- B. Rename the affected application's project
- C. Change the wording of application errors
- D. Coordinate revocation or rotation with the responsible owner

**Answer:** D
**Explanation:** The issuer or responsible service must retire the exposed material. Editing a document does not invalidate it.

## 4
A payment device displays detailed software names and version numbers to customers after a failure. What is the main concern?
- A. The version display proves the device is compromised
- B. Unsafe exception handling exposes internal details
- C. The screen confirms a failed code signature
- D. The failure establishes a race condition

**Answer:** B
**Explanation:** Technical diagnostics may disclose unnecessary information. The visible details alone do not establish a particular underlying defect.

## 5
Which message best balances usefulness and confidentiality on a failed payment device?
- A. Payment unavailable. Please contact staff.
- B. Unexpected exception followed by a full diagnostic trace
- C. Payment complete, even though processing stopped
- D. A list of installed packages with no recovery advice

**Answer:** A
**Explanation:** A customer needs an accurate status and a safe next step. Detailed diagnostics belong in an authorized support channel.
