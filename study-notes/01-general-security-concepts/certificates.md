# Certificates

**Domain:** 1.0 General Security Concepts (16%)
**Objective:** 1.3 Explain the importance of using appropriate cryptographic solutions
**Source video:** [Certificates - CompTIA Security+ SY0-801 V8 - 1.3](https://www.youtube.com/watch?v=95NEPMw5ghc)
**Video summary:** [video-summaries/11-certificates.md](../../video-summaries/11-certificates.md)

Anyone can create a key pair and claim to be your bank. A **certificate** ties a public key to a name, and a trusted authority signs that link. Most exam questions here ask which check failed: the name, the date, the chain or the revocation status.

## What a certificate establishes

An **X.509 certificate** binds a public key to a subject or service identifier under an issuer's signature. A certificate authority (CA) issues certificates after the appropriate checks. The issuer can be a private organization or a publicly trusted third party.

A browser's connection details can show the version, serial number, issuer, subject, validity dates, public key, signature algorithm and extensions. For a TLS website, check all of the following:

1. **Path:** does the server's end-entity (leaf) certificate chain through the necessary intermediates to a root the client trusts?
2. **Time and purpose:** is the certificate within its validity period and permitted for this use?
3. **Name:** does a DNS entry in the **Subject Alternative Name (SAN)** extension match the requested hostname? Modern TLS service identification does not fall back to the subject Common Name (CN).
4. **Status:** apply the client's revocation policy. A favorable status does not excuse a wrong name or expired certificate.
5. **Private-key control:** in a certificate-authenticated TLS 1.3 handshake, the endpoint signs the handshake transcript in `CertificateVerify`. Sending a copy of a certificate alone is insufficient.

These checks establish the authenticated endpoint for a name. They do not assess whether the website's content is honest or safe.

## Certificate signing request (CSR)

The service owner generates a key pair in a protected location. A PKCS #10 **CSR** contains identifying information, the public key and optional attributes such as requested extensions. The requester signs it with the corresponding private key. The private key stays with the owner; it is not inside the CSR.

For a public website, the CA may ask for a DNS or website change to validate domain control. Once satisfied, the CA issues and signs a **certificate**, which the owner installs with the necessary intermediate certificates. Signing the request proves control of a key, not control of the domain.

## Root of trust, internal CA and third-party CA

- A **root of trust** is the starting point the verifier already trusts. A client trusts a root because of a policy or trust-store decision, not because the root signed itself. An HSM or a phone's security enclave can serve as a hardware trust foundation in other contexts.
- A **self-signed** certificate verifies with its own public key and identifies its own issuer. Root CA certificates commonly take this form. A self-signed service certificate needs an explicit trust arrangement.
- A **private CA** can issue many leaf certificates for laptops and services. The issuer uses its CA key, not the leaf's key. Those leaves are **CA-signed**, even when the same organization operates both systems. Windows Certificate Services and OpenCA are examples from the lesson.
- A **public third-party CA** provides a path to roots widely distributed in browser or OS trust stores. This is useful for public clients an organization does not manage. For private PKI, the organization can distribute its own trust anchor to managed devices.
- The server normally supplies required intermediates; clients need not install every intermediate as a trusted root. PGP/GPG can instead use a **web of trust** based on certifications by individuals.

## Revocation, CRLs and OCSP

Expiration is scheduled. **Revocation** withdraws a certificate before expiration, for example after suspected private-key exposure. Issuing a replacement does not automatically revoke an earlier certificate. The Heartbleed example from 2014 illustrates how potential exposure can require many keys and certificates to be replaced.

- **Certificate revocation list (CRL):** a signed list identifies revoked certificates by serial number within its scope. An X.509 CRL distribution point can identify where to retrieve it. Large lists take time to distribute.
- **Online Certificate Status Protocol (OCSP):** a client can request status for a specific certificate. A signed response can say `good`, `revoked` or `unknown`. Unknown is not an affirmative good response.
- **OCSP stapling:** the server obtains a signed status response from the CA or an authorized responder and includes it in the TLS handshake. The client checks the response's signature, applicability and freshness without needing a separate responder query for that status. Client behavior varies.

## Worked example: three hostnames, one wildcard

The only DNS SAN is `*.birdfeeder.live`. The chain is trusted, the dates are valid and status is good. Under normal TLS wildcard matching, the wildcard occupies the entire leftmost label and matches exactly one label.

- `www.birdfeeder.live`, `dev.birdfeeder.live` and `test.birdfeeder.live` match.
- `birdfeeder.live` has no label in front of the base domain. Add the exact base name as a SAN if needed.
- `api.dev.birdfeeder.live` has two labels in front. It needs its own matching identity, even if the CN happens to list it.

A multi-name certificate can also list several exact SANs with no wildcard. Cloudflare certificates are a common example that covers many hosts.

**Second case:** `payroll.example.com` works on managed laptops but not on a personal tablet. Both see the correct SAN and complete intermediate chain. The tablet lacks the private root. This is a trust-path issue, not a hostname issue.

## Exam traps

- Correct CN plus wrong SAN still fails hostname verification. A trusted issuer cannot fix a mismatch.
- Self-signed describes **which key signed**. Private CA describes **who runs the issuer**.
- The CSR and issued certificate include the public key. Neither should contain the applicant's private key.
- A stapled response comes through the server, but the status assertion comes from an authorized signer.

## Related notes

[Public Key Infrastructure](public-key-infrastructure.md) · [Non-Repudiation & Digital Signatures](non-repudiation-and-digital-signatures.md) · [Practice questions](../../practice-questions/d1-certificates.md)

## Sources

- [CompTIA SY0-801 v2.0, objective 1.3](../../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt)
- [Messer transcript 11: Certificates](../../video-summaries/transcripts/11-certificates-comptia-security-sy0-801-v8-1-3.txt)
- [RFC 9525 §§1.3 and 6.3, SAN and wildcard matching](../../source-material/d1/rfc9525.txt)
- [RFC 5280 §§3.2–3.3, 4.2.1.3 and 6, paths, revocation and key usage](../../source-material/d1/rfc5280.txt)
- [RFC 2986 §3, PKCS #10 certification requests](../../source-material/d1/rfc2986.txt)
- [RFC 6960 §§2.2 and 3.2, OCSP responses](../../source-material/d1/rfc6960.txt)
- [RFC 8446 §§2, 4.4.2–4.4.3, TLS 1.3 handshake and certificate proof](../../source-material/d1/rfc8446.txt)
