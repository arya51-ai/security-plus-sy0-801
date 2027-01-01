# Practice: Non-repudiation (SY0-801 1.1)

Source video: [Non-repudiation](https://www.youtube.com/watch?v=CYaG_clGRgU)
Notes: [Non-Repudiation & Digital Signatures](../study-notes/01-general-security-concepts/non-repudiation-and-digital-signatures.md)

## 1
A security analyst needs evidence that a named employee signed a specific contract and that the signed content has not changed. The employee has sole control of a verified signing key. Which control supplies that evidence?
- A. SHA-256 hash of the contract file
- B. Full-disk encryption of the laptop
- C. Digital signature with the private key
- D. TLS encryption while the file is being sent

**Answer:** C
**Explanation:** A valid signature checked with the employee’s authenticated public key supplies evidence of origin and integrity that another party can verify. A digest alone does not identify the signer.
**Not A:** A SHA-256 digest can show whether the file changed. Anyone can compute it, so it does not prove which employee signed.
**Not B:** Full-disk encryption protects stored data if the laptop is stolen. It does not record who signed a contract.
**Not D:** TLS encrypts the transfer path. It does not bind the contract content to the employee's signing key.

## 2
Alice emails Bob a plaintext offer letter and attaches a digital signature. What did Alice's system do to create that signature?
- A. Encrypted the whole email with Bob's public key
- B. Encrypted the whole email with Alice's private key
- C. Signed the email with Alice's private signing key
- D. Hashed the email and encrypted it with Bob's key

**Answer:** C
**Explanation:** Alice signs with her private signing key. Encrypting a message for Bob would serve confidentiality, not identify Alice as the signer.
**Not A:** Encrypting with Bob's public key would hide the offer from others. Signing identifies Alice; it does not encrypt for Bob.
**Not B:** Encrypting the whole email with a private key is not how a signature is created. A signature algorithm uses her private signing key.
**Not D:** Encrypting a hash with Bob's public key would be a confidentiality step for Bob. Alice signs with her own private signing key.

## 3
Bob receives Alice's signed email. Which key does Bob use to verify the signature?
- A. Bob's private key
- B. Bob's public key
- C. Alice's private key
- D. Alice's public key

**Answer:** D
**Explanation:** Verify using Alice’s authenticated public key. Her private signing key stays protected.
**Not A:** Bob's private key decrypts mail sent to Bob. It is not used to check Alice's signature.
**Not B:** Bob's public key is for others to encrypt mail to Bob. Verification uses the sender's public key.
**Not C:** Alice's private key stays with Alice and creates the signature. Bob never needs it to verify.

## 4
Two copies of a firmware image produce different SHA-256 hashes. What can you conclude?
- A. The images were created by different people
- B. At least one image was encrypted
- C. The images are not identical
- D. The hashing algorithm failed

**Answer:** C
**Explanation:** Identical input bytes always yield the same SHA-256 digest. A mismatch establishes a difference but does not explain why it occurred.
**Not A:** Different hashes show the files differ. They do not identify who created either firmware image.
**Not B:** Encryption would change the bytes, but a hash mismatch does not prove encryption happened. It only shows the files differ.
**Not D:** SHA-256 is working as designed when different inputs produce different hashes. The algorithm did not fail.

## 5
Why is a hash of a file not enough for non-repudiation?
- A. A hash can be reversed to recover the original file
- B. Hashes change even when the file itself is unchanged
- C. Anyone can compute the digest, so it names no signer
- D. Hashing requires the sender's private key to run

**Answer:** C
**Explanation:** A trusted digest comparison supports integrity. It does not by itself bind the content to an individual.
**Not A:** A cryptographic hash is one-way. You cannot reverse SHA-256 to rebuild the file, and that is not why hashing fails non-repudiation.
**Not B:** The same file always yields the same digest. Hashing fails non-repudiation because anyone can compute it, not because it drifts.
**Not D:** Hashing needs no private key. Anyone can hash a file, which is why a digest does not identify a signer.

## 6
A manager says, "We digitally signed the email, so nobody except the recipient can read it." What is wrong with that statement?
- A. Signatures use a shared key, so both parties can read the mail
- B. A signature shows origin and integrity, not confidentiality
- C. Digital signatures work only on already encrypted messages
- D. Only the sender's public key can create a digital signature

**Answer:** B
**Explanation:** The signed offer is still readable. Keeping the contents private requires encryption.
**Not A:** Digital signatures use a private signing key and a matching public key. They are not a shared key that lets both parties read the mail.
**Not C:** The signed offer is still readable. A signature can cover plaintext; encryption is a separate step.
**Not D:** The sender creates a signature with the private key. The public key is used to verify, not to sign.

## 7
A client cannot verify a signed email with the public key currently selected for the sender. What can the recipient conclude?
- A. The sender used the wrong public key when signing
- B. Authenticity is not shown for this content, signature, and key
- C. The receiver must re-sign the message with their own private key
- D. Hashing cannot be combined with a digital signature

**Answer:** B
**Explanation:** Different content, a damaged signature or the wrong verification key can all cause failure. The result does not by itself establish the cause.
**Not A:** Signers use a private key, not a public key. A failed check does not prove the sender picked the wrong public key.
**Not C:** The receiver verifies; they do not re-sign to make Alice's signature valid. Failure means do not rely on the message yet.
**Not D:** Signature schemes use hashing as part of signing. A failed verify does not mean hashing cannot be used.

## 8
Which everyday action is the closest analog to cryptographic non-repudiation?
- A. Locking a filing cabinet that holds the papers
- B. Making a photocopy of a memo for the file
- C. Signing a contract in front of witnesses
- D. Shredding documents after they have expired

**Answer:** C
**Explanation:** A witnessed signature offers evidence about the signer and the document. A photocopy alone does not establish origin.
**Not A:** A locked cabinet protects confidentiality of papers. It does not create evidence of who signed a document.
**Not B:** A photocopy copies text. It does not show who authored or agreed to the memo.
**Not D:** Shredding destroys records. Non-repudiation keeps evidence that a named person signed.

## 9
An organization wants employees to send signed email, but the built-in mail client cannot create digital signatures. Which option adds that capability?
- A. Enable a host firewall
- B. Use PGP or GPG
- C. Rotate the Wi-Fi password
- D. Store the mail on an air-gapped PC

**Answer:** B
**Explanation:** If the mail client lacks signature support, PGP or GPG can add signing and verification. The other options do not create digital signatures.
**Not A:** A host firewall filters network traffic. It does not add digital signatures to email.
**Not C:** Rotating a Wi-Fi password protects wireless access. It does not sign or verify messages.
**Not D:** An air-gapped PC is isolated from networks. Isolation does not create a digital signature.

## 10
Bob has the original message and its detached signature. Which sequence lets him rely on the signature as evidence that Alice signed this message?
- A. Authenticate Alice's verification key, then verify the signature
- B. Compute a fresh digest, compare it locally, then accept Alice's identity
- C. Authenticate Bob's public key, verify with that key, then accept the sender
- D. Confirm the signature is present, accept the offer, then verify later

**Answer:** A
**Explanation:** The verification key must be reliably tied to Alice and the signature must validate over the actual message before Bob relies on it. Repeating a local hash calculation cannot identify a signer.
**Not B:** Repeating a local hash only checks your own calculation. It cannot prove Alice signed the message.
**Not C:** Bob's public key is not Alice's verification key. Checking with Bob's key cannot show that Alice signed.
**Not D:** A signature sitting on a message is not evidence until it is verified. Accepting first skips the check that binds Alice to this content.
