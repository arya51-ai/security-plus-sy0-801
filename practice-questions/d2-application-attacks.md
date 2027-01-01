# Practice: Application Attacks
Sources: [Application Attacks](../study-notes/02-threats-vulnerabilities-and-attacks/application-attacks.md) · [CompTIA 2.5](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [CWE-120](../source-material/d2/mitre-120.txt) · [CWE-22](../source-material/d2/mitre-22.txt) · [OWASP Injection](../source-material/d2/owasp-injection.txt) · [OWASP CSRF](../source-material/d2/owasp-csrf.txt) · [OWASP Authorization](../source-material/d2/owasp-authorization.txt) · [NIST Glossary Context](../source-material/d2/nist-glossary-context.txt)

## 1
A database incident review confirms that a customer-supplied value changed the intended meaning of a query. Which control best addresses the underlying failure?
- A. Require shorter session lifetimes
- B. Normalize file paths before opening reports
- C. Enable memory bounds checks in the image decoder
- D. Use parameterized database queries for supplied values

**Answer:** D
**Explanation:** The application treated data as instructions. Parameterized queries keep supplied values separate from SQL structure.
**Not A:** Shorter sessions limit how long a login stays valid. They do not stop a supplied value from changing a query.
**Not B:** Path normalization keeps file access inside an allowed folder. This failure was a query whose meaning changed.
**Not C:** Bounds checks stop writes past allocated memory. The confirmed failure was SQL meaning, not a buffer.

## 2
A document reader crashes. A vendor confirms that decoded content was written beyond the allocated destination memory. Which finding is most specific?
- A. Directory traversal
- B. Request forgery
- C. Buffer overflow
- D. Privilege escalation

**Answer:** C
**Explanation:** Writing past allocated memory establishes a buffer boundary violation. The crash alone would not be sufficient evidence.
**Not A:** Directory traversal returns a file outside the allowed folder. The vendor found a write past allocated memory.
**Not B:** Request forgery is a false or unintended request. This finding is a memory boundary violation in the reader.
**Not D:** Privilege escalation is gaining rights beyond those granted. The crash came from writing past a buffer.

## 3
An employee authorized to submit expenses is also able to perform supervisor-only approvals. Which change best addresses the issue?
- A. Reauthenticate each employee before an approval
- B. Check approval permission on every server request
- C. Hide approval controls on the employee dashboard
- D. Shorten the lifetime of the browser session

**Answer:** B
**Explanation:** The employee has a valid identity but lacks approval rights. Server-side checks must enforce the required permission independently of the interface.
**Not A:** Reauthentication proves who the employee is. It does not grant or deny the supervisor approval right.
**Not C:** Hiding a button is not access control. The server must still refuse an approval the employee is not allowed to make.
**Not D:** A shorter session ends the login sooner. It does not stop an authorized employee from approving expenses.

## 4
A signed-in user's browser submitted an unwanted account change during a confirmed cross-site incident. Which protection best addresses this risk?
- A. Use CSRF protection on state-changing requests
- B. Parameterize the application's database values
- C. Encrypt stored account details at rest
- D. Patch a memory allocation bug in the file viewer

**Answer:** A
**Explanation:** The defining issue is a forged browser request under an existing authenticated context. CSRF defenses help distinguish intended requests from cross-site ones.
**Not B:** Parameterized queries stop supplied values from changing SQL. This incident was an unwanted browser request.
**Not C:** Encrypting stored details protects data at rest. It does not stop a signed-in browser from sending a forged change.
**Not D:** A memory bug in a file viewer is a different failure. The confirmed issue is a cross-site request.

## 5
A reporting service returns a file from outside the directory reserved for exports. Which corrective action best matches the confirmed boundary failure?
- A. Restrict each user to one active reporting session
- B. Require an extra factor at sign-in
- C. Canonicalize the path and enforce the export directory
- D. Restrict downloads to files with approved extensions

**Answer:** C
**Explanation:** Directory traversal concerns the final file location. Canonicalization and boundary enforcement address location rather than identity or file type.
**Not A:** One session per user limits concurrent logins. It does not keep file access inside the export folder.
**Not B:** An extra sign-in factor proves identity more strongly. The failure was returning a file from the wrong directory.
**Not D:** An approved extension does not prove the file sits in the export folder. Location must be checked after the path is resolved.

## 6
A payment system accepted the same one-time authorization message a second time, long after the first payment completed. Which failure best fits?
- A. Replay protection failure
- B. Time-of-check race
- C. Cross-site request forgery
- D. Buffer overflow

**Answer:** A
**Explanation:** The same previously valid approval was accepted again despite its one-use rule. There is no overlapping check and update to suggest a race.
**Not B:** A time-of-check race uses stale shared state during overlapping work. This was reuse of the same message later.
**Not C:** Cross-site request forgery is an unintended request from a signed-in browser. This case is reuse of one authorization.
**Not D:** A buffer overflow writes past allocated memory. Accepting a used authorization again is a freshness failure.
