# Encrypting Data

- **Video:** [Encrypting Data - CompTIA Security+ SY0-801 V8 - 1.3](https://www.youtube.com/watch?v=dx_UYePRdZY)
- **Channel:** Professor Messer
- **Duration:** 9:20
- **Domain / objective:** 1.0 General Security Concepts / 1.3
- **Tied notes:** [Encryption](../study-notes/01-general-security-concepts/encryption.md)
- **Practice:** [practice-questions/12-encrypting-data.md](../practice-questions/12-encrypting-data.md)

## Key points

- An encryption **algorithm** transforms plaintext into ciphertext. Decryption uses the corresponding operation and key. Apps usually select compatible algorithms and parameters.
- **Protocols** protect communications: HTTPS with TLS, S/MIME for email, SSH for remote terminals.
- **Data at rest:** BitLocker (Windows volume), FileVault (macOS), EFS (Windows files/folders), PGP and GPG (files). Plan protected recovery of decryption keys.
- Database: **transparent encryption** protects stored database files. Record-level encryption targets selected records; column encryption targets values such as Social Security numbers across records.
- **Transport encryption:** HTTPS in the browser; VPN for tunneled traffic. Client VPNs can use TLS. Site-to-site VPNs often use IPsec.
- Algorithms can be public. Protect symmetric secrets and private keys. Authenticate public keys before relying on them.
- Key length depends on the algorithm. AES supports 128-, 192- and 256-bit keys. No single bit length applies to all asymmetric schemes.

## Exam traps

- Use compatible algorithms and parameters on both ends.
- Transparent vs record-level database encryption.
- TLS for client VPNs and IPsec between sites are examples, not exclusive rules.
- Security sits in the key, not in hiding the algorithm.
- Do not compare unrelated algorithms by key size alone.
