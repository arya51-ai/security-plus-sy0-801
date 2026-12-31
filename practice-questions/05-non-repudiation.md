# Practice: Non-repudiation

See the fuller set in [01-1-non-repudiation.md](01-1-non-repudiation.md).

## 1
An ISO’s SHA-256 digest matches a trusted checksum for that release. Which property does that comparison support?
- A. Integrity of the file
- B. The vendor's identity by itself
- C. Confidentiality of the ISO
- D. That the file is encrypted

**Answer:** A
**Explanation:** A match against a trusted reference supports integrity. The digest alone cannot identify the publisher.

## 2
Who must keep the signing key secret?
- A. Anyone verifying the signature
- B. The sender
- C. The public key server
- D. The recipient only

**Answer:** B
**Explanation:** The sender signs with the private key. Verifiers use the matching public key.
