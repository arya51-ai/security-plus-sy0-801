# Practice: Public Key Infrastructure

- [Study note](../study-notes/01-general-security-concepts/public-key-infrastructure.md)
- [CompTIA SY0-801 v2.0, objective 1.3](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt)
- [Messer transcript 10: Public Key Infrastructure](../video-summaries/transcripts/10-public-key-infrastructure-comptia-security-sy0-801-v8-1-3.txt)
- [Messer transcript 11: Certificates](../video-summaries/transcripts/11-certificates-comptia-security-sy0-801-v8-1-3.txt)
- [Messer transcript 05: Non-repudiation](../video-summaries/transcripts/05-non-repudiation-comptia-security-sy0-801-v8-1-1.txt)
- [RFC 5280 §§3.2–3.3, 4.2.1.3 and 6, paths, revocation and key usage](../source-material/d1/rfc5280.txt)
- [RFC 2986 §3, PKCS #10 certification requests](../source-material/d1/rfc2986.txt)
- [NIST FIPS 186-5, Digital Signature Standard, abstract](../source-material/d1/nist-fips-186-5.txt)

## 1
An employee leaves after encrypting archive files using a dedicated encryption key pair. Which previously established arrangement supports recovery without giving anyone her personal signing capability?
- A. A directory containing her public verification certificate
- B. A newly issued signing certificate for her replacement
- C. An archived list of revoked employee certificates
- D. A controlled escrow copy of the matching decryption key

**Answer:** D
**Explanation:** Escrow preserves the decryption capability needed for the existing files. A separate signing key need not be recoverable by other employees.
**Not A:** A public verification certificate lets others check her signatures. It cannot decrypt files locked to her encryption key pair.
**Not B:** A replacement's new signing certificate creates a different identity. It does not recover files encrypted to the departed employee's key.
**Not C:** A revocation list says which certificates should no longer be trusted. It does not supply the decryption key for existing archives.

## 2
A department receives a supplier’s public encryption key by email for the first time. What should it establish before using that key to protect confidential designs?
- A. A trusted binding between the key and the intended supplier
- B. The length of the email that carried the public key
- C. Whether the public key is stored in an encrypted attachment
- D. Whether the sender also provided an unsigned digest of that key

**Answer:** A
**Explanation:** Public keys can circulate openly, but the recipient must establish whose key will protect the data. A validated certificate can supply that binding.
**Not B:** Email length says nothing about who owns the key. The department needs to know the key belongs to the intended supplier.
**Not C:** Encrypting the attachment hides the public key in transit. Public keys are meant to be shared; the issue is authentic identity binding.
**Not D:** An unsigned digest can show the key bytes did not change in that message. It does not prove the key belongs to the supplier.

## 3
A directory lists two valid certificates for one employee. One permits digital signatures only and the other permits encryption of a content key. Which key should a sender use to protect a new content key for that employee?
- A. The employee's public key used only to verify signatures
- B. The issuing CA's public key used to sign certificates
- C. The public key whose certificate allows key encipherment
- D. The sender's own public key used for receiving encryption

**Answer:** C
**Explanation:** Identity alone is not enough; the certificate must permit the intended operation. The recipient’s corresponding decryption key recovers the protected content key.
**Not A:** A verification key checks signatures. The signature-only certificate does not permit encrypting a content key for this employee.
**Not B:** The CA public key verifies certificates the CA issued. It is not the employee's encryption key for a new content key.
**Not D:** Encrypting to the sender's own public key would let the sender recover the content key. The employee could not decrypt it.

## 4
A device’s private authentication key may no longer be under its owner’s control. A new key and certificate have been issued, but the old certificate has months left. Which action addresses continued reliance on the old binding?
- A. Publish another copy of the new public certificate
- B. Request revocation of the old certificate
- C. Escrow the replacement decryption key
- D. Reinstall the unchanged root certificate

**Answer:** B
**Explanation:** Issuing a new certificate does not invalidate a previous one. Revocation communicates that the old binding should no longer be relied upon.
**Not A:** Publishing the new certificate helps others find the replacement. Relying parties can still accept the old certificate until it is revoked.
**Not C:** Escrow stores a decryption key for recovery. This incident is about an authentication key that may be compromised, not lost archives.
**Not D:** Reinstalling the same root does not change trust in the old device certificate. The old binding remains valid until revoked or expired.
