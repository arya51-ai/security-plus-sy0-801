# Hashing and Digital Signatures

- **Video:** [Hashing and Digital Signatures - CompTIA Security+ SY0-801 V8 - 1.3](https://www.youtube.com/watch?v=x_yGRSG3q4A)
- **Channel:** Professor Messer
- **Duration:** 16:28
- **Domain / objective:** 1.0 General Security Concepts / 1.3
- **Tied notes:**
  - [Hashing](../study-notes/01-general-security-concepts/hashing.md)
  - [Non-Repudiation & Digital Signatures](../study-notes/01-general-security-concepts/non-repudiation-and-digital-signatures.md)
- **Practice:** [practice-questions/14-hashing-and-digital-signatures.md](../practice-questions/14-hashing-and-digital-signatures.md)

## Key points

- A hash / message digest / fingerprint is a short fixed-length stand-in for data. You cannot rebuild the original from the hash.
- Uses: password storage, file integrity, digital signatures.
- SHA-256 is 256 bits = 64 hex characters. A one-character change typically produces a very different digest.
- A **collision** means different inputs produce the same digest. Digests are not guaranteed unique.
- Authenticate the publisher’s checksum list and compare the local digest to the exact release entry.
- Use a cost-adjustable password hashing scheme. The verifier uses the stored salt and cost to check a submitted password.
- **Salting** gives each stored password a distinct input so identical passwords normally yield different stored values. Salts can be stored with the verifier.
- MD5: Rivest, April 1992, 128-bit. SHA-1: 160-bit. SHA-2 includes SHA-256 and SHA-512.
- Digital signature: sign the message with the sender’s private key. Verify with the sender’s authenticated public key. This supports integrity, origin authentication and non-repudiation. The example leaves the message readable.

## Exam traps

- Hashing is one-way. Encryption is reversible with the key.
- A matching trusted digest supports integrity, not authorship.
- Sign with the private key. Verify with the public key.
- Signing and verification are distinct operations from encryption and decryption.
- Avoid MD5 and SHA-1 for new signatures.
- Salt distinguishes password records. The cost factor controls work per check.
