# Public Key Infrastructure

**Domain:** 1.0 General Security Concepts (16%)
**Objective:** 1.3
**Source video:** [Public Key Infrastructure](https://www.youtube.com/watch?v=2byIgTsN4xw)
**Video summary:** [video-summaries/10-pki.md](../../video-summaries/10-pki.md)

Your browser has never met your bank's server, yet it decides to trust it in a fraction of a second. **Public key infrastructure (PKI)** is the system that makes that possible: key pairs, certificates and the authorities that vouch for them.

## What PKI is
PKI is the full system of processes, procedures, hardware, software, and people used to create, distribute, store, manage, revoke, and protect digital certificates. A certificate authority (CA) signs a binding between a public key and an identity. Clients validate a path to a configured trust anchor, often a root CA. An issuing CA may be an intermediate rather than the root.

## Follow a key through its lifecycle

1. **Enroll:** generate a key pair for the intended purpose. The applicant signs a certificate signing request (CSR) containing the public key. The CA checks the request and the claimed identity.
2. **Issue and distribute:** the CA signs a certificate. Share the certificate and any necessary intermediate certificates. Keep the subject's private key protected.
3. **Use:** verify the path, identity, dates, permitted key usage and applicable revocation status. A key intended for verifying signatures is not automatically suitable for encrypting messages.
4. **Replace or revoke:** plan renewal before expiration. If control of a private key is in doubt, replace the key pair and request revocation of the affected certificate. Renewal alone does not invalidate an old certificate.

## Symmetric encryption
- Same key encrypts and decrypts. Also called a shared secret.
- Efficient for bulk data.
- Participants need a secure way to establish the secret. If everyone uses the same key, replacing it affects the whole group.

## Asymmetric encryption
- Two mathematically related keys: private (keep secret) and public (share freely).
- To send confidential data to Alice, encrypt with **Alice's authenticated public encryption key**. The matching private key decrypts it.
- Plaintext + public key = ciphertext. Ciphertext + private key = plaintext.
- Key generation depends on the scheme. The algorithm defines key roles; changing labels does not reverse them.
- Tools mentioned: PGP / GPG.

## Key escrow
A trusted custodian holds decryption keys so the organization can recover data if a key is lost or an employee leaves. The tradeoff is that the custodian can potentially access protected data. Define who can authorize recovery and protect the escrowed material.

## Worked example: a departing employee

An engineer encrypted design files for her own account and separately signed approval records. The company must recover the designs and preserve confidence that only the engineer signed approvals.

- **Recover the designs:** use the approved escrow process for the matching decryption key. Neither the old public certificate nor a newly generated key pair decrypts the existing files.
- **Verify the approvals:** use the engineer's authenticated public verification key and the original signed records. Verification needs no copy of her private signing key.
- **Preserve attribution:** keep the signing function separate from data recovery. Giving other people use of the same personal signing key would weaken the evidence identifying the signer.

## Exam traps

- The CA signs a certificate. The subject signs its own messages. Those are different keys and different statements.
- Escrow addresses recoverability. Revocation addresses future reliance on a certificate. Neither operation performs the other's job.
- Anyone can obtain a public key. Verify whose key it is before using it to protect a confidential message.

## Related notes

[Certificates](certificates.md) · [Non-Repudiation & Digital Signatures](non-repudiation-and-digital-signatures.md) · [Practice questions](../../practice-questions/d1-public-key-infrastructure.md)

## Sources

- [CompTIA SY0-801 v2.0, objective 1.3](../../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt)
- [Messer transcript 10: Public Key Infrastructure](../../video-summaries/transcripts/10-public-key-infrastructure-comptia-security-sy0-801-v8-1-3.txt)
- [Messer transcript 11: Certificates](../../video-summaries/transcripts/11-certificates-comptia-security-sy0-801-v8-1-3.txt)
- [Messer transcript 05: Non-repudiation](../../video-summaries/transcripts/05-non-repudiation-comptia-security-sy0-801-v8-1-1.txt)
- [RFC 5280 §§3.2–3.3, 4.2.1.3 and 6, paths, revocation and key usage](../../source-material/d1/rfc5280.txt)
- [RFC 2986 §3, PKCS #10 certification requests](../../source-material/d1/rfc2986.txt)
- [NIST FIPS 186-5, Digital Signature Standard, abstract](../../source-material/d1/nist-fips-186-5.txt)
