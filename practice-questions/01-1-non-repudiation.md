# Practice: Non-repudiation (SY0-801 1.1)

Source video: [Non-repudiation](https://www.youtube.com/watch?v=CYaG_clGRgU)
Notes: [Non-Repudiation & Digital Signatures](../study-notes/01-general-security-concepts/non-repudiation-and-digital-signatures.md)

## 1
A security analyst needs evidence that a named employee signed a specific contract and that the signed content has not changed. The employee has sole control of a verified signing key. Which control supplies that evidence?
- A. SHA-256 hash of the file
- B. Full-disk encryption on the employee's laptop
- C. Digital signature created with the employee's private key
- D. TLS encryption of the file transfer

**Answer:** C
**Explanation:** A valid signature checked with the employee’s authenticated public key supplies evidence of origin and integrity that another party can verify. A digest alone does not identify the signer.

## 2
Alice emails Bob a plaintext offer letter and attaches a digital signature. What did Alice's system do to create that signature?
- A. Encrypted the entire email with Bob's public key
- B. Encrypted the entire email with Alice's private key
- C. Used a digital signature algorithm on the email with Alice’s private signing key
- D. Hashed the email, then encrypted the hash with Bob's public key

**Answer:** C
**Explanation:** Alice signs with her private signing key. Encrypting a message for Bob would serve confidentiality, not identify Alice as the signer.

## 3
Bob receives Alice's signed email. Which key does Bob use to verify the signature?
- A. Bob's private key
- B. Bob's public key
- C. Alice's private key
- D. Alice's public key

**Answer:** D
**Explanation:** Verify using Alice’s authenticated public key. Her private signing key stays protected.

## 4
Two copies of a firmware image produce different SHA-256 hashes. What can you conclude?
- A. The images were created by different people
- B. At least one image was encrypted
- C. The images are not identical
- D. The hashing algorithm failed

**Answer:** C
**Explanation:** Identical input bytes always yield the same SHA-256 digest. A mismatch establishes a difference but does not explain why it occurred.

## 5
Why is a hash of a file not enough for non-repudiation?
- A. Hashes can be reversed to recover the original file
- B. Hashes change even when the file is unchanged
- C. Anyone can compute the digest, so it does not identify a particular signer
- D. Hashing requires the sender's private key

**Answer:** C
**Explanation:** A trusted digest comparison supports integrity. It does not by itself bind the content to an individual.

## 6
A manager says, "We digitally signed the email, so nobody except the recipient can read it." What is wrong with that statement?
- A. Digital signatures use symmetric keys, so both parties can read the mail
- B. A signature supports origin and integrity but does not by itself make the message confidential
- C. Digital signatures only work on encrypted messages
- D. Only the sender's public key can create a signature

**Answer:** B
**Explanation:** The lesson’s signed offer is readable. Keeping the contents private requires encryption.

## 7
A client cannot verify a signed email with the public key currently selected for the sender. What can the recipient conclude?
- A. The sender used the wrong public key to sign
- B. Authenticity has not been established for this combination of content, signature and key
- C. The receiver must re-sign the message with their private key
- D. Hashing cannot be used with digital signatures

**Answer:** B
**Explanation:** Different content, a damaged signature or the wrong verification key can all cause failure. The result does not by itself establish the cause.

## 8
Which everyday action is the closest analog to cryptographic non-repudiation?
- A. Locking a filing cabinet
- B. Making a photocopy of a memo
- C. Signing a contract in front of witnesses
- D. Shredding expired documents

**Answer:** C
**Explanation:** A witnessed signature offers evidence about the signer and the document. A photocopy alone does not establish origin.

## 9
An organization wants employees to send signed email, but the built-in mail client cannot create digital signatures. Which option matches the capability described in the lesson?
- A. Enable a host firewall
- B. Use PGP or GPG
- C. Rotate the Wi-Fi password
- D. Store the mail on an air-gapped PC

**Answer:** B
**Explanation:** If the mail client lacks signature support, PGP or GPG can add signing and verification. The other options do not create digital signatures.

## 10
Bob has the original message and its detached signature. Which sequence lets him rely on the signature as evidence that Alice signed this message?
- A. Authenticate Alice’s verification key, verify the signature over the message, then evaluate the result
- B. Compute a fresh digest, compare it with a second local calculation, then accept Alice’s identity
- C. Authenticate Bob’s public key, verify the signature with that key, then accept the sender address
- D. Confirm that the signature is present, accept the offer, then verify the signed content later

**Answer:** A
**Explanation:** The verification key must be reliably tied to Alice and the signature must validate over the actual message before Bob relies on it. Repeating a local hash calculation cannot identify a signer.
