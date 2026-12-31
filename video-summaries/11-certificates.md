# Certificates

- **Video:** [Certificates - CompTIA Security+ SY0-801 V8 - 1.3](https://www.youtube.com/watch?v=95NEPMw5ghc)
- **Channel:** Professor Messer
- **Duration:** 17:25
- **Domain / objective:** 1.0 General Security Concepts / 1.3
- **Tied notes:** [Certificates](../study-notes/01-general-security-concepts/certificates.md)
- **Practice:** [practice-questions/11-certificates.md](../practice-questions/11-certificates.md)

## Key points

- A certificate binds a public key to identifiers under an issuer’s signature. Clients check the trust path, validity, usage, identity and applicable revocation policy; the TLS endpoint proves control of the matching private key.
- A **certificate authority (CA)** can be in-house or a commercial third party. PGP/GPG uses a **web of trust** among individuals instead of a CA.
- Certificates follow **X.509**. Typical fields: serial, version, signature algorithm, issuer, subject, validity period and public key. Modern TLS hostname checks use **Subject Alternative Name (SAN)** DNS entries, not the Common Name.
- **CSR:** the applicant signs a request containing its public key and identifying information. The private key remains protected. The CA validates the request, often using DNS to check domain control, and issues a signed certificate.
- Revoke a certificate if the private key may be compromised. Replacement does not automatically revoke the old certificate. A **CRL distribution point** can locate a signed list of revoked certificates.
- **Heartbleed (2014)** risked exposing private keys on affected systems and prompted widespread replacement and revocation.
- **OCSP stapling** puts a status response signed by the CA or an authorized responder into the TLS handshake. The client verifies the response and its freshness.
- An internal CA issues **CA-signed** leaves, trusted where clients accept the chain. A **self-signed** certificate verifies with its own public key, as is common for roots. Public sites typically use publicly trusted third-party CAs.
- **Root of trust** examples: the CA, an **HSM**, a phone **security enclave**.
- A wildcard DNS SAN such as `*.example.com` matches one leftmost label. Several exact names can also share a SAN extension.

## Exam traps

- The private key never goes to the CA with the CSR.
- CRL vs OCSP: CRL is a downloaded list; OCSP stapling is handshake status.
- A private CA is not normally trusted by public clients by default.
- A matching Common Name cannot rescue an incorrect DNS SAN.
- Web of trust is PGP/GPG. CA trust is the X.509 model.
