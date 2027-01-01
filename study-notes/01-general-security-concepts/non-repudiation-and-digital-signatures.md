# Non-Repudiation & Digital Signatures

**Domain:** 1.0 General Security Concepts (16%)
**Objective:** 1.1 Explain security concepts and controls
**Source video:** [Non-repudiation - SY0-801 V8 - 1.1](https://www.youtube.com/watch?v=CYaG_clGRgU)
**Video summary:** [video-summaries/01-1-non-repudiation.md](../../video-summaries/01-1-non-repudiation.md)

A manager approves a large payment by email, then says, "I never sent that." **Non-repudiation** means you hold evidence strong enough to settle the argument. A **digital signature** is how you usually get it.

## Five-line memory aid

- **Sign:** the sender uses a private signing key and the message.
- **Verify:** the recipient uses the message, signature and sender's authenticated public key.
- **Integrity:** the signed content checks out.
- **Origin:** the signature ties that content to the corresponding signing key.
- **Non-repudiation:** with reliable identity binding and key custody, a third party can evaluate that evidence later.

The “encrypt the hash” shortcut is a mnemonic, not a general description of signing. A signature scheme specifies how it uses hashing. Verification returns a valid or invalid result; it need not decrypt anything or recover a digest. Public and private keys are not interchangeable.

## Non-repudiation

A witnessed signature on a paper contract gives someone evidence if the signer later disputes it. A digital signature plays a similar role online. The recipient can show the exact signed content and its signature to another verifier. That verifier needs to establish whose key it is and whether it was under the claimed signer's control.

**Limits:** a valid signature is evidence about a key and the signed data. If several employees share one signing key, it cannot distinguish them. It does not prove the recipient read the message, that every statement was true, or that the sender was authorized to make an offer.

## Hashing for integrity

A **hash**, **message digest** or **fingerprint** represents data in a compact form. With the same algorithm, identical bytes always give the same digest. Changing one character in an 8.1 MB encyclopedia produces a different digest.

A mismatch signals a difference. A match against a **trusted** reference supports integrity. Anyone can calculate a digest, so receiving a file and its hash together does not independently establish an author.

## Worked example: Alice signs “You're hired, Bob”

1. Alice selects the final offer, including salary and start date. Her mail client uses her private signing key to sign that content. The signature algorithm handles the hashing.
2. She sends the readable offer and its signature. Bob can read the offer even before he checks the signature.
3. Bob's client checks that the verification key belongs to Alice, for example by validating her signing certificate. A public key sent in an email is not trustworthy merely because it is public.
4. The client verifies the signature over the received offer with Alice's public key. A valid result supports both origin and integrity. A changed salary in the signed text would cause verification to fail.
5. If verification fails, Bob does not rely on the offer yet. A wrong key, a damaged signature or different content could explain the result. Failure does not say which occurred.

Mail clients may provide a signing checkbox and a verification indicator. Tools such as PGP or GPG also support signing and verification.

## When the salary must stay private

Signing and encryption solve different problems. Alice signs as **Alice**. To keep the offer confidential, she also encrypts it for **Bob**, using his authenticated public encryption key in a public-key mail system. Bob uses his private decryption key to recover the content and Alice's public verification key to check the signature.

## Exam traps

- **Sender signs, recipient decrypts.** To verify Alice, Bob never needs Alice's private key.
- A trusted checksum can show a file matches a release. A signature adds independently verifiable evidence of the signing key.
- A signature covers the bytes actually signed. If a cover note was signed but the attachment was excluded, the signature cannot vouch for the attachment.
- Readable signed mail is expected. Confidentiality requires a separate control.

## Related notes

[Hashing](hashing.md) · [Certificates](certificates.md) · [Practice questions](../../practice-questions/d1-non-repudiation-and-digital-signatures.md)

## Sources

- [Hashing and Digital Signatures - SY0-801 V8 - 1.3](https://www.youtube.com/watch?v=x_yGRSG3q4A) · [video-summaries/14-hashing-and-digital-signatures.md](../../video-summaries/14-hashing-and-digital-signatures.md)
- [CompTIA SY0-801 v2.0, objective 1.1 and 1.3](../../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt)
- [Messer transcript 05: Non-repudiation](../../video-summaries/transcripts/05-non-repudiation-comptia-security-sy0-801-v8-1-1.txt)
- [Messer transcript 14: Hashing and Digital Signatures](../../video-summaries/transcripts/14-hashing-and-digital-signatures-comptia-security-sy0-801-v8-1-3.txt)
- [Messer transcript 10: Public Key Infrastructure](../../video-summaries/transcripts/10-public-key-infrastructure-comptia-security-sy0-801-v8-1-3.txt)
- [NIST FIPS 186-5, Digital Signature Standard, abstract](../../source-material/d1/nist-fips-186-5.txt)
- [RFC 5280 §§3.2–3.3, 4.2.1.3 and 6, paths, revocation and key usage](../../source-material/d1/rfc5280.txt)
- [RFC 8446 §§2, 4.4.2–4.4.3, TLS 1.3 handshake and certificate proof](../../source-material/d1/rfc8446.txt)
- [Ubuntu, authenticating an ISO checksum list](../../source-material/d1/ubuntu-image-verification.txt)
