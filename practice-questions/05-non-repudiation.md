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
**Not B:** A matching digest supports integrity of the file. It does not by itself prove the vendor's identity.
**Not C:** Confidentiality would hide the ISO contents. A checksum comparison does not encrypt the file.
**Not D:** A hash match does not mean the ISO is encrypted. Hashing and encryption are different operations.

## 2
Who must keep the signing key secret?
- A. Anyone verifying the signature
- B. The sender
- C. The public key server
- D. The recipient only

**Answer:** B
**Explanation:** The sender signs with the private key. Verifiers use the matching public key.
**Not A:** Verifiers use the public key. They do not need to keep the signing key secret.
**Not C:** A public key server distributes public keys. The private signing key stays with the sender.
**Not D:** The recipient verifies with the public key. The sender must protect the private signing key.
