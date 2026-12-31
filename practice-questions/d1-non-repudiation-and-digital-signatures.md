# Practice: Non-Repudiation & Digital Signatures

- [Study note](../study-notes/01-general-security-concepts/non-repudiation-and-digital-signatures.md)
- [CompTIA SY0-801 v2.0, objective 1.1 and 1.3](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt)
- [Messer transcript 05: Non-repudiation](../video-summaries/transcripts/05-non-repudiation-comptia-security-sy0-801-v8-1-1.txt)
- [Messer transcript 14: Hashing and Digital Signatures](../video-summaries/transcripts/14-hashing-and-digital-signatures-comptia-security-sy0-801-v8-1-3.txt)
- [Messer transcript 10: Public Key Infrastructure](../video-summaries/transcripts/10-public-key-infrastructure-comptia-security-sy0-801-v8-1-3.txt)
- [NIST FIPS 186-5, Digital Signature Standard, abstract](../source-material/d1/nist-fips-186-5.txt)
- [RFC 5280 §§3.2–3.3, 4.2.1.3 and 6, paths, revocation and key usage](../source-material/d1/rfc5280.txt)
- [RFC 8446 §§2, 4.4.2–4.4.3, TLS 1.3 handshake and certificate proof](../source-material/d1/rfc8446.txt)
- [Ubuntu, authenticating an ISO checksum list](../source-material/d1/ubuntu-image-verification.txt)

## 1
Three managers use one department signing key. A contract’s signature verifies, but the managers disagree about who approved it. Which change best improves future individual attribution?
- A. Store a second copy of every signed contract
- B. Assign individually controlled signing keys bound to named managers
- C. Encrypt each contract for the department mailbox
- D. Create a second digest of the signed contract

**Answer:** B
**Explanation:** The shared key supports attribution to a group, not a specific manager. Individually controlled and identified keys provide stronger evidence of personal approval.

## 2
A buyer verifies a signed cover letter. The price list arrived as a separate attachment outside the signed content. What can the buyer rely on from this signature alone?
- A. The buyer received the correct attachment
- B. The attachment has not changed since approval
- C. The prices were approved by the letter’s signer
- D. The signed letter verified; the attachment remains unverified

**Answer:** D
**Explanation:** Verification covers only the signed content. A signature over the attachment or a signed list of its digest would bind the prices to the approval.

## 3
A director wants an offer that only the candidate can read and that a third party could later verify as signed by the director. Which combination fits?
- A. Sign with the director’s private signing key and encrypt for the candidate
- B. Sign with the candidate’s private key and encrypt for the director
- C. Encrypt for the candidate and attach an unsigned message digest
- D. Sign with the director’s private key and send the readable offer

**Answer:** A
**Explanation:** The director’s signature supplies evidence of origin and integrity. Encryption for the candidate supplies confidentiality.

## 4
A document verifies with a public key attached to the same email, but the recipient has never verified who owns that key. What is missing before attributing it to the claimed signer?
- A. A second calculation of the document digest
- B. Encryption of the received document for local storage
- C. Independent validation linking the public key to the signer
- D. A fresh signature by the recipient on the received document

**Answer:** C
**Explanation:** A successful signature check relates content to a key. Attributing it to a particular person also requires a reliable identity binding.
