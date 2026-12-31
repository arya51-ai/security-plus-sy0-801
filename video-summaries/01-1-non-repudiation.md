# Non-repudiation

- **Video:** [Non-repudiation - CompTIA Security+ SY0-801 V8 - 1.1](https://www.youtube.com/watch?v=CYaG_clGRgU)
- **Channel:** Professor Messer
- **Duration:** 10:51
- **Domain / objective:** 1.0 General Security Concepts / 1.1
- **Tied notes:**
  - [Non-Repudiation & Digital Signatures](../study-notes/01-general-security-concepts/non-repudiation-and-digital-signatures.md)
  - [Hashing](../study-notes/01-general-security-concepts/hashing.md)
- **Practice:** [Non-repudiation questions](../practice-questions/01-1-non-repudiation.md)

## What the video covers

Non-repudiation provides evidence of origin and integrity if a signer later disputes a message. A witnessed handwritten signature is the everyday analogy. Digital evidence depends on reliable key ownership and custody.

Two proofs make non-repudiation:

1. **Proof of integrity** — the received data matches what was sent.
2. **Proof of origin** — the data really came from that sender.

A **hash** (message digest or fingerprint) represents data in a compact form. A small change typically changes the hash. A match against a trusted digest supports integrity, but an unkeyed hash cannot identify an author.

The sender signs the message with their **private signing key**. The receiver verifies the signature against that message with the sender’s authenticated **public key**. The video’s encrypted-hash analogy is not a general signing or verification algorithm.

The video's Alice → Bob example sends the email in plaintext. The signature is attached; the message itself is not encrypted. Encryption can be added separately for confidentiality. Mail clients often hide this behind a "digitally sign" checkbox. Tools such as PGP or GPG can add the same capability.

## Exam traps

- A digest comparison requires a trustworthy reference.
- Signatures support non-repudiation when the signing key can be reliably attributed.
- Sign with the sender's **private** key. Verify with the sender's **public** key.
- A digital signature is not the same thing as encrypting the message for secrecy.
