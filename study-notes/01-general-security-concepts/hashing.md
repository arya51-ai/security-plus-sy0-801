# Hashing

**Domain:** 1.0 General Security Concepts (16%)
**Objective:** 1.3 Explain the importance of using appropriate cryptographic solutions
**Source videos:** [Non-repudiation](https://www.youtube.com/watch?v=CYaG_clGRgU) · [Hashing and Digital Signatures](https://www.youtube.com/watch?v=x_yGRSG3q4A)

**Video summaries:** [Non-repudiation](../../video-summaries/01-1-non-repudiation.md) · [Hashing and Digital Signatures](../../video-summaries/14-hashing-and-digital-signatures.md)

You download an installer and want to know if it is exactly the file the publisher released. Reading every byte yourself is impossible. A **hash** turns the whole file into one short fingerprint you can compare.

## What a hash tells you

A cryptographic hash produces a **message digest** or **fingerprint**. Think of a fingerprint on file: it gives you something to compare without giving you a photograph of the person. A digest is not an encrypted copy that you decrypt later.

- With a fixed-output algorithm such as SHA-256, a sentence and a disk image produce digests of the same length. The same input bytes and algorithm always give the same result.
- `My name is Professor Messer.` and `My name is Professor Messer!` give very different SHA-256 digests. Small edits typically change the digest.
- A **collision** means two different inputs have the same digest. A digest is not guaranteed to be unique. Different digests under the same algorithm establish that the inputs differ.

## Recognizing algorithms

**SHA** means Secure Hash Algorithm. SHA-256 belongs to SHA-2. Its 256 bits take **64 hexadecimal characters** because each hex character encodes four bits. That is the digest length, not the size of the original file or an encryption key.

| Name | Digest | Exam distinction |
| --- | --- | --- |
| MD5 | 128 bits | Legacy algorithm published by Ronald Rivest in 1992. Do not select it for new signature or trusted file checks. |
| SHA-1 | 160 bits | Legacy choice; avoid for new signatures. |
| SHA-2 | Includes 256 and 512 bits | SHA-256 is the file verification example. Match the algorithm in the trusted manifest. |

## Worked example: verify an Ubuntu image

1. Download the ISO for the intended release and architecture. Find its **exact filename** in `SHA256SUMS`.
2. Authenticate the checksum file. In Ubuntu's process, verify `SHA256SUMS.gpg` using Ubuntu's trusted image-signing key. This ties the **list** to the publisher.
3. Use a hashing tool to calculate SHA-256 over the downloaded ISO. Compare the full digest with the authenticated entry. This ties the **local file** to the list.
4. A match supports accepting the file as the published image. On a mismatch, stop and check the release, architecture and download. A mismatch alone cannot identify the cause.

If an unverified mirror supplies both the ISO and an unsigned digest, a match shows consistency with that mirror's claim. It does not establish that Ubuntu published those bytes.

## Password hashing: salt and cost do different jobs

A password verifier needs to check a submitted password without storing a recoverable copy. It uses a dedicated password hashing scheme, not a single fast file digest.

- **Salt:** a distinct random value for each stored password. Two accounts using the same password should have different stored values. The salt can be stored alongside the result; it is not a decryption key.
- **Cost factor:** sets the work required for each evaluation. Choose a deliberately costly setting that the service can sustain and record it with the algorithm and version. Review it as systems change.
- **Verification:** the service uses the stored salt and parameters with the submitted password, then compares the result with the stored verifier. A match satisfies the password check; other required factors still apply.

**Worked example:** two test accounts use the same password. Their stored values differ because each received its own salt. A review still finds that the application uses a single fast SHA-256 digest. Keep distinct salts and move to an appropriate cost-adjustable password hashing scheme. Different stored values alone did not establish an adequate work factor.

## Hashing, signing and encryption

- **Hash:** compare with a trusted digest to check integrity. Anyone can compute an unkeyed digest.
- **Sign:** Alice signs the exact offer with her private key. Bob verifies it with Alice's authenticated public key. This adds evidence of origin and supports non-repudiation without hiding the offer.
- **Encrypt:** protect confidentiality when the recipient must recover the original message using the right key.

## Exam traps

- A signed checksum file authenticates the list. You still have to check the local download against the right entry.
- A match does not establish that the software is safe or the content is true.
- Salt separates stored password values. Cost makes each check more expensive. Neither replaces the other.
- Signing is not generic private-key encryption. Verification need not return a decrypted hash.

## Related notes

[Non-Repudiation & Digital Signatures](non-repudiation-and-digital-signatures.md) · [Encryption](encryption.md) · [Practice questions](../../practice-questions/d1-hashing.md)

## Sources

- [CompTIA SY0-801 v2.0, objective 1.1 and 1.3](../../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt)
- [Messer transcript 14: Hashing and Digital Signatures](../../video-summaries/transcripts/14-hashing-and-digital-signatures-comptia-security-sy0-801-v8-1-3.txt)
- [Messer transcript 05: Non-repudiation](../../video-summaries/transcripts/05-non-repudiation-comptia-security-sy0-801-v8-1-1.txt)
- [Ubuntu, authenticating an ISO checksum list](../../source-material/d1/ubuntu-image-verification.txt)
- [NIST SP 800-63B-4 §3.1.1.2, password verifiers](../../source-material/d1/nist-800-63b-4.txt)
- [NIST FIPS 186-5, Digital Signature Standard, abstract](../../source-material/d1/nist-fips-186-5.txt)
