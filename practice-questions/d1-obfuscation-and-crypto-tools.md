# Practice: Obfuscation and Cryptographic Tools

- [Study note](../study-notes/01-general-security-concepts/obfuscation-and-crypto-tools.md)
- [CompTIA SY0-801 v2.0, objective 1.3](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt)
- [Messer transcript 15: Obfuscation](../video-summaries/transcripts/15-obfuscation-comptia-security-sy0-801-v8-1-3.txt)
- [Messer transcript 11: Certificates](../video-summaries/transcripts/11-certificates-comptia-security-sy0-801-v8-1-3.txt)
- [Messer transcript 12: Encrypting Data](../video-summaries/transcripts/12-encrypting-data-comptia-security-sy0-801-v8-1-3.txt)
- [Messer transcript 05: Non-repudiation](../video-summaries/transcripts/05-non-repudiation-comptia-security-sy0-801-v8-1-1.txt)
- [NIST glossary, trusted platform module](../source-material/d1/nist-tpm.txt)
- [AWS CloudHSM User Guide, HSM definition](../source-material/d1/aws-cloudhsm.txt)
- [NIST SP 800-111, storage encryption scopes](../source-material/d1/nist-sp-800-111.txt)
- [NIST SP 800-63B-4 §3.1.1.2, password verifiers](../source-material/d1/nist-800-63b-4.txt)

## 1
A museum embeds a collection identifier in an image so visitors do not notice it. A curator now requires confidentiality even if the identifier is discovered. Which change satisfies the new goal?
- A. Move the identifier to a different carrier image
- B. Reduce the visibility of the embedded marking
- C. Encrypt the identifier for authorized readers
- D. Add a public digest of the image

**Answer:** C
**Explanation:** Concealment addresses whether the message is noticed. Encryption protects its contents even after discovery.

## 2
A laptop specification calls for a built-in device component that can generate and protect cryptographic keys. Which tool most directly fits?
- A. Trusted platform module
- B. Certificate revocation list
- C. Central certificate authority
- D. File encryption application

**Answer:** A
**Explanation:** A TPM can provide local hardware-backed key generation and protection. An issuing authority handles certificate bindings rather than acting as the laptop’s built-in component.

## 3
A certificate authority needs a dedicated device to safeguard its signing key and perform signing operations. Which component best fits that role?
- A. An OCSP responder
- B. A certificate trust store
- C. A key escrow agreement
- D. A hardware security module

**Answer:** D
**Explanation:** An HSM can protect keys and perform cryptographic operations. A status responder and a trust store serve different certificate validation functions.

## 4
A vendor makes a program difficult to read while preserving its output. A reviewer also needs verifiable evidence that the delivered program came from the vendor unchanged. What should the reviewer require?
- A. A second pass of code obfuscation
- B. A release signature verified with the vendor’s authenticated public key
- C. A hidden product name inside an image resource
- D. An unsigned digest calculated only after receipt

**Answer:** B
**Explanation:** Obfuscation changes readability without authenticating the publisher. Verification of a signature over the release supplies evidence of origin and integrity.
