# Practice: Vulnerabilities and Attack Surfaces
Sources: [Vulnerabilities and Attack Surfaces](../study-notes/02-threats-vulnerabilities-and-attacks/vulnerabilities-and-attack-surfaces.md) · [CompTIA 2.4](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [CWE-362](../source-material/d2/mitre-362.txt) · [Microsoft Shadow IT](../source-material/d2/ms-shadow.txt) · [AWS S3](../source-material/d2/aws-s3.txt) · [OWASP Secrets](../source-material/d2/owasp-secrets.txt) · [NIST Controls](../source-material/d2/nist-controls.txt) · [RFC 9325](../source-material/d2/rfc-tls.txt)

## 1
Two travelers receive confirmed tickets for the last seat. Both availability checks preceded either reservation. Which change most directly addresses the failure?
- A. Check availability earlier in the booking flow
- B. Make the availability check and reservation atomic
- C. Verify the software publisher before deployment
- D. Increase the number of booking servers

**Answer:** B
**Explanation:** The checked state changed before use. Making the decision and reservation inseparable protects shared state from a timing race.

## 2
A supported, patched department laptop runs an unapproved hosted transcription service for meeting notes. Which risk does the service adoption illustrate most specifically?
- A. Obsolete hardware
- B. A rogue wireless access point
- C. An unpatched endpoint
- D. Shadow IT

**Answer:** D
**Explanation:** The missing control is organizational review of a work service. The laptop itself is approved and current.

## 3
An approved cloud account stores invoices encrypted at rest. A policy review confirms that anyone on the internet can read the invoice objects. Which action directly closes the exposure?
- A. Block public access to private objects and restrict reader permissions
- B. Increase the frequency of storage backups
- C. Replace the file encryption keys on a schedule
- D. Require administrators to use managed laptops

**Answer:** A
**Explanation:** The storage service authorizes the wrong audience. Encryption at rest does not replace reader authorization.

## 4
A retired integration still has an active credential with a documented owner and no remaining business need. Which finding is most specific?
- A. Unsupported product
- B. Unmanaged mobile device
- C. Stale credential
- D. Unsafe exception handling

**Answer:** C
**Explanation:** The credential outlived its purpose despite having a known owner. Revoke obsolete access under the credential lifecycle policy.

## 5
A vendor confirms a harmful component entered its approved build before release. Customers verified the signature successfully. Which conclusion best fits?
- A. The customers necessarily skipped signature validation
- B. The signing process verified the safety of every component
- C. An authentic vendor update may still contain harmful code
- D. An invalid certificate must have caused the incident

**Answer:** C
**Explanation:** Signature verification is evidence about origin and integrity, not a review of the signed software's behavior. The build itself was affected.

## 6
A fully supported service must use encrypted transport. Its approved settings still permit negotiation of TLS 1.0. What is the most direct corrective action?
- A. Replace the service because it is obsolete
- B. Enforce the current minimum transport security baseline
- C. Renew its certificate under the same transport policy
- D. Enable storage encryption for service logs

**Answer:** B
**Explanation:** The weakness is acceptance of a deprecated protocol even on a supported product. Current TLS guidance prohibits negotiation of that version.
