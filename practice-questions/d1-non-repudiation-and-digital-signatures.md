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
- A. Keep a second stored copy of every signed contract on file
- B. Give each manager a personal signing key bound to that name
- C. Encrypt each contract so only the department mailbox can read it
- D. Create a second digest of the signed contract

**Answer:** B
**Explanation:** The shared key supports attribution to a group, not a specific manager. Individually controlled and identified keys provide stronger evidence of personal approval.
**Not A:** A second copy preserves the signed file. It still cannot show which of the three managers used the shared department key.
**Not C:** Encryption for the mailbox protects confidentiality. It does not identify which manager approved the contract.
**Not D:** Another digest of the same contract still checks integrity. It adds no evidence about which manager held the signing key.

## 2
A buyer verifies a signed cover letter. The price list arrived as a separate attachment outside the signed content. What can the buyer rely on from this signature alone?
- A. The buyer received the attachment the signer intended to send
- B. The attachment has not changed since approval
- C. The prices were approved by whoever signed the cover letter
- D. The letter verified; the separate attachment did not

**Answer:** D
**Explanation:** Verification covers only the signed content. A signature over the attachment or a signed list of its digest would bind the prices to the approval.
**Not A:** The signature covers the letter, not the separate attachment. Receiving a file does not prove it is the one the signer meant to send.
**Not B:** Integrity of the prices would require the attachment to be inside the signed content. This signature cannot show the list is unchanged.
**Not C:** Approval of the prices is not in the signed letter. The buyer cannot treat the unsigned attachment as approved by that signature.

## 3
A director wants an offer that only the candidate can read and that a third party could later verify as signed by the director. Which combination fits?
- A. Sign with the director's key and encrypt the offer for the candidate
- B. Sign with the candidate’s private key and encrypt the offer for the director
- C. Encrypt for the candidate and attach an unsigned message digest
- D. Sign with the director’s private key and send the readable offer

**Answer:** A
**Explanation:** The director’s signature supplies evidence of origin and integrity. Encryption for the candidate supplies confidentiality.
**Not B:** The candidate would be the signer, and the director would be the reader. The director wanted to sign, and only the candidate should read.
**Not C:** Encryption hides the offer, but an unsigned digest does not prove the director signed it. Anyone can compute a digest.
**Not D:** The director's signature supports later verification. A readable offer can be seen by others, so confidentiality is missing.

## 4
A document verifies with a public key attached to the same email, but the recipient has never verified who owns that key. What is missing before attributing it to the claimed signer?
- A. A second calculation of the document digest
- B. Encryption of the received document for local storage
- C. Independent validation linking the public key to the signer
- D. A fresh signature by the recipient on the received document

**Answer:** C
**Explanation:** A successful signature check relates content to a key. Attributing it to a particular person also requires a reliable identity binding.
**Not A:** Recalculating the digest still uses the unverified key's signature result. The missing step is whose key this is.
**Not B:** Local encryption protects a stored copy. It does not establish that the attached public key belongs to the claimed signer.
**Not D:** The recipient signing the document proves the recipient's action. It does not bind the original public key to the claimed signer.
