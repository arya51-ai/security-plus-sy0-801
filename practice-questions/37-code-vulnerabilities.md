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
**Not B:** Unsafe exception handling is about errors that leak details or leave a bad state. A token stored in source is a hardcoded secret.
**Not C:** An unpatched hypervisor is a virtualization maintenance gap. The issue here is the API token embedded in application code.
**Not D:** Session timeout controls how long a login lasts. A reusable token in source code is a secret-storage problem.

## 2
A team moves application code into a private repository but leaves confidential connection data embedded. What should change?
- A. Treat private repository access as complete protection
- B. Rely on compilation as the storage control
- C. Move the secret to managed storage and limit access
- D. Rename the constant without changing storage

**Answer:** C
**Explanation:** Repository visibility and secret management solve different problems. Managed storage supports access control and rotation.
**Not A:** A private repository still exposes the secret to anyone who can read the code. Privacy is not a secret store.
**Not B:** Compiling code does not remove a secret or put it under access control. The value can still be recovered from the product.
**Not D:** Renaming the constant leaves the confidential data in the code. Storage and access still have to change.

## 3
A provider reports exposure of sensitive access material used by a customer application. Which response directly addresses its continued validity?
- A. Remove a reference from the latest documentation
- B. Rename the affected application's project
- C. Change the wording of application errors
- D. Revoke or rotate it with the responsible owner

**Answer:** D
**Explanation:** The issuer or responsible service must retire the exposed material. Editing a document does not invalidate it.
**Not A:** Removing a documentation reference does not disable the exposed secret. The credential can still work until it is revoked or rotated.
**Not B:** A new project name does not change the exposed token or password. Validity is controlled by the issuer, not the label.
**Not C:** Softer error text limits disclosure going forward. It does not retire access material that was already exposed.

## 4
A payment device displays detailed software names and version numbers to customers after a failure. What is the main concern?
- A. The version display proves the device is compromised
- B. Unsafe exception handling exposes internal details
- C. The screen confirms a failed code signature
- D. The failure establishes a race condition

**Answer:** B
**Explanation:** Technical diagnostics may disclose unnecessary information. The visible details alone do not establish a particular underlying defect.
**Not A:** Showing versions after a failure is an information leak. It does not by itself prove the device was compromised.
**Not C:** A version screen is not a signature check. Failed signing would be a separate authenticity problem.
**Not D:** A race condition is a timing bug on shared state. Displaying versions after an error does not establish that defect.

## 5
Which message best balances usefulness and confidentiality on a failed payment device?
- A. Payment unavailable. Please contact staff.
- B. Unexpected exception followed by a full diagnostic trace
- C. Payment complete, even though processing stopped
- D. A list of installed packages with no recovery advice

**Answer:** A
**Explanation:** A customer needs an accurate status and a safe next step. Detailed diagnostics belong in an authorized support channel.
**Not B:** A full diagnostic trace can reveal internal software details. Customers need a safe next step, not a stack dump.
**Not C:** Saying payment completed when processing stopped is false. The customer needs an accurate status.
**Not D:** A package list leaks internals and gives no recovery advice. Staff contact is the useful next step.
