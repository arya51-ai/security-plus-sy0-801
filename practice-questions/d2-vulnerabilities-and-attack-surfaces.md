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
**Not A:** Checking earlier still leaves a gap before the seat is reserved. The second traveler can still pass a stale availability check.
**Not C:** Publisher verification checks who shipped the software. It does not stop two bookings from using the same stale seat count.
**Not D:** More servers can increase concurrent checks. Speed alone does not make the check and reservation one protected step.

## 2
A supported, patched department laptop runs an unapproved hosted transcription service for meeting notes. Which risk does the service adoption illustrate most specifically?
- A. Obsolete hardware
- B. A rogue wireless access point
- C. An unpatched endpoint
- D. Shadow IT

**Answer:** D
**Explanation:** The missing control is organizational review of a work service. The laptop itself is approved and current.
**Not A:** Obsolete hardware is equipment kept after support ended. This laptop is supported and patched.
**Not B:** A rogue access point is an unauthorized wireless device on the network. The finding is an unapproved hosted service.
**Not C:** An unpatched endpoint is missing an available fix. This laptop is patched.

## 3
An approved cloud account stores invoices encrypted at rest. A policy review confirms that anyone on the internet can read the invoice objects. Which action directly closes the exposure?
- A. Block public access and restrict reader permissions
- B. Increase the frequency of storage backups
- C. Replace the file encryption keys on a schedule
- D. Require administrators to use managed laptops

**Answer:** A
**Explanation:** The storage service authorizes the wrong audience. Encryption at rest does not replace reader authorization.
**Not B:** More frequent backups help recovery after loss. They do not stop the public from reading the live invoice objects.
**Not C:** Key rotation protects stored ciphertext if keys leak. Public read access still lets anyone retrieve the objects.
**Not D:** Managed laptops control administrator devices. They do not change who the bucket allows to read invoices.

## 4
A retired integration still has an active credential with a documented owner and no remaining business need. Which finding is most specific?
- A. Unsupported product
- B. Unmanaged mobile device
- C. Stale credential
- D. Unsafe exception handling

**Answer:** C
**Explanation:** The credential outlived its purpose despite having a known owner. Revoke obsolete access under the credential lifecycle policy.
**Not A:** An unsupported product no longer receives vendor security updates. This finding is leftover access, not product support.
**Not B:** An unmanaged mobile device lacks inventory and policy control. This finding is a leftover integration credential.
**Not D:** Unsafe exception handling leaks internals or mishandles errors. The credential is still active after the need ended.

## 5
A vendor confirms a harmful component entered its approved build before release. Customers verified the signature successfully. Which conclusion best fits?
- A. The customers necessarily skipped signature validation
- B. The signing process verified the safety of every component
- C. An authentic vendor update may still contain harmful code
- D. An invalid certificate must have caused the incident

**Answer:** C
**Explanation:** Signature verification is evidence about origin and integrity, not a review of the signed software's behavior. The build itself was affected.
**Not A:** Customers verified the signature successfully. A valid signature does not mean they skipped the check.
**Not B:** Signing proves origin and that the file was not altered after signing. It does not review whether the build is safe.
**Not D:** The signatures verified. An invalid certificate is not what the evidence shows.

## 6
A fully supported service must use encrypted transport. Its approved settings still permit negotiation of TLS 1.0. What is the most direct corrective action?
- A. Replace the service because it is obsolete
- B. Enforce the current minimum transport security baseline
- C. Renew its certificate under the same transport policy
- D. Enable storage encryption for service logs

**Answer:** B
**Explanation:** The weakness is acceptance of a deprecated protocol even on a supported product. Current TLS guidance prohibits negotiation of that version.
**Not A:** The service is fully supported. The flaw is allowing TLS 1.0, not an obsolete product.
**Not C:** A new certificate under the same policy still allows TLS 1.0. The minimum protocol version must change.
**Not D:** Encrypting logs at rest protects stored files. It does not stop weak TLS on the wire.

## 7
A storage bucket full of guest records is readable by anyone because a default setting was never changed. Which vulnerability is this?
- A. Zero-day
- B. Race condition
- C. Misconfiguration
- D. Hardcoded secret

**Answer:** C
**Explanation:** The product works as designed. The exposure comes from how it was set up.
**Not A:** A zero-day is a previously unknown flaw with no vendor patch yet. This bucket used a default that was never changed.
**Not B:** A race condition depends on timing between operations on shared state. Public read access here is a leftover default setting.
**Not D:** A hardcoded secret is a credential stored in software. The exposure is public read permission, not an embedded password.
