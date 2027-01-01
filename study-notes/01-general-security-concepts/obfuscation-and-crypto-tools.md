# Obfuscation and Cryptographic Tools

**Domain:** 1.0 General Security Concepts (16%)
**Objective:** 1.3 Explain the importance of using appropriate cryptographic solutions
**Source video:** [Obfuscation - CompTIA Security+ SY0-801 V8 - 1.3](https://www.youtube.com/watch?v=OZsjwZTAjUM)
**Video summary:** [video-summaries/15-obfuscation.md](../../video-summaries/15-obfuscation.md)

Hiding something is not the same as locking it. A message tucked inside a photo is hidden, but anyone who finds it can read it. This lesson separates **hiding** data from **protecting** it, then covers the tools that keep keys safe.

## Obfuscation

**Obfuscation** takes something that would normally be easy to understand and makes it much harder to recognize. Security work often does the reverse of everyday IT work: instead of simplifying a complex system, it hides a simple fact.

Encryption aims to protect the content from readers without the decryption key. Obfuscation makes the data harder to recognize. A reader who understands the representation may still interpret it.

Examples:

- Store payment information on a system without storing the actual credit card numbers.
- Hide data inside an image so a casual viewer does not see it.

## Steganography

**Steganography** hides information inside another type of media. The word comes from the Greek for **concealed writing**.

Relying on concealment alone is **security through obscurity**. The goal is to conceal the presence of a message. Whether someone can read a discovered message is a separate question: its contents could also be encrypted.

Terms:

- **Plaintext:** the data you can easily read
- **Cover text:** the document or image used to hide that data

Common hiding places:

- Image files
- Network packets
- Audio files
- Video files
- Almost any other media
- Some laser-printed pages: small **yellow dots** can encode information identifying the printer.

## Code obfuscation

Programmers can write the same logic in plain form or in a form that is hard to follow.

Video example: a plain PHP statement and a much less readable function both print `Hello World`. The observable behavior is the same even though understanding the second version takes more effort.

Anyone who reverse-engineers the function can see that it only prints one line of text. Code obfuscation does **not** provide confidentiality. It makes the code hard for a human to understand while the program still runs.

## When obfuscation is used versus encryption or hashing

| Technique | What it does | Recoverable? |
| --- | --- | --- |
| Encryption | Turns plaintext into ciphertext | Yes, with the key |
| Hashing | One-way fingerprint of data | Original data cannot be rebuilt from the hash |
| Obfuscation | Makes data, media, or code harder to recognize | The meaning may be recoverable; exact original formatting need not be |

Use encryption for confidentiality, a trusted digest comparison for integrity, and a dedicated salted, cost-adjustable hashing scheme for password verification. Obscuring a representation cannot substitute for those controls.

## Choose the right cryptographic tool

- **Trusted platform module (TPM):** a device-local component that can generate and protect keys. Think of a laptop with a built-in hardware trust foundation.
- **Hardware security module (HSM):** a device designed to safeguard cryptographic keys and perform operations with them. Think of a central certificate authority's signing service.
- **BitLocker or FileVault:** protect stored volume contents. **EFS** targets individual Windows files or folders.
- **PGP or GPG:** can encrypt a file for its recipient or sign it for public verification. Select the feature that provides the required property.

## Worked example: a medical image

A clinic receives an image with a concealed, readable case number. The clinic wants to limit who can read the case number, verify who approved the image and protect the laptop where it is stored.

1. The image is the **carrier**. Concealment explains why the number is hard to notice. It does not restrict who can read it once found.
2. Encrypt the file for authorized recipients. To verify the approval, check a signature that covers the complete image, including the case data, using the approver's authenticated public key.
3. Protect the laptop volume at rest. Volume encryption does not automatically follow a copy emailed to someone else.

## Exam traps

- Obfuscation hides meaning. Encryption aims to make data unreadable without a key.
- Steganography = concealed writing; security through obscurity.
- In the lesson's example, the hidden message is plaintext. Cover text is the carrier. A concealed message could also be ciphertext.
- Yellow dots on laser printouts can identify the printer.
- Obfuscated code can run the same as clear code and still leak the logic to reverse engineering.
- An HSM protects keys and performs operations. A CA decides which identities to certify. An HSM can support a CA without replacing it.

## Related notes

[Encryption](encryption.md) · [Hashing](hashing.md) · [Practice questions](../../practice-questions/d1-obfuscation-and-crypto-tools.md)

## Sources

- [CompTIA SY0-801 v2.0, objective 1.3](../../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt)
- [Messer transcript 15: Obfuscation](../../video-summaries/transcripts/15-obfuscation-comptia-security-sy0-801-v8-1-3.txt)
- [Messer transcript 11: Certificates](../../video-summaries/transcripts/11-certificates-comptia-security-sy0-801-v8-1-3.txt)
- [Messer transcript 12: Encrypting Data](../../video-summaries/transcripts/12-encrypting-data-comptia-security-sy0-801-v8-1-3.txt)
- [Messer transcript 05: Non-repudiation](../../video-summaries/transcripts/05-non-repudiation-comptia-security-sy0-801-v8-1-1.txt)
- [NIST glossary, trusted platform module](../../source-material/d1/nist-tpm.txt)
- [AWS CloudHSM User Guide, HSM definition](../../source-material/d1/aws-cloudhsm.txt)
- [NIST SP 800-111, storage encryption scopes](../../source-material/d1/nist-sp-800-111.txt)
- [NIST SP 800-63B-4 §3.1.1.2, password verifiers](../../source-material/d1/nist-800-63b-4.txt)
