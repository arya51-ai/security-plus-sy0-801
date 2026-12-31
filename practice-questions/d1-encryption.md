# Practice: Encryption

- [Study note](../study-notes/01-general-security-concepts/encryption.md)
- [CompTIA SY0-801 v2.0, objective 1.3](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt)
- [Messer transcript 12: Encrypting Data](../video-summaries/transcripts/12-encrypting-data-comptia-security-sy0-801-v8-1-3.txt)
- [Messer transcript 13: Key Exchange](../video-summaries/transcripts/13-key-exchange-comptia-security-sy0-801-v8-1-3.txt)
- [Messer transcript 10: Public Key Infrastructure](../video-summaries/transcripts/10-public-key-infrastructure-comptia-security-sy0-801-v8-1-3.txt)
- [NIST SP 800-111, storage encryption scopes](../source-material/d1/nist-sp-800-111.txt)
- [Microsoft Learn, transparent data encryption](../source-material/d1/microsoft-tde.txt)
- [NIST FIPS 197, AES key and block lengths](../source-material/d1/nist-fips-197.txt)
- [RFC 8446 §§2, 4.4.2–4.4.3, TLS 1.3 handshake and certificate proof](../source-material/d1/rfc8446.txt)
- [NIST FIPS 186-5, Digital Signature Standard, abstract](../source-material/d1/nist-fips-186-5.txt)

## 1
A database uses transparent data encryption. Reports must show employee names but keep tax identifiers encrypted even when the reporting account queries them. Which change best fits?
- A. Move the database files onto an encrypted volume
- B. Encrypt the identifiers separately and withhold decryption rights from reporting
- C. Require TLS between the reporting application and database
- D. Use a different key for the transparent database encryption

**Answer:** B
**Explanation:** Transparent encryption protects stored files while ordinary authorized queries can still return plaintext. Selective encryption with separate decryption rights addresses the field-level requirement.

## 2
A report traveled over HTTPS and was saved on a laptop. The main concern is disclosure if the powered-off laptop is lost. Which control covers all ordinary files on its work volume?
- A. An additional VPN for the download
- B. A signature on each downloaded report
- C. TLS on the reporting server’s database connection
- D. Volume encryption with protected recovery material

**Answer:** D
**Explanation:** Transport encryption ended when the report arrived. Volume encryption protects the stored copy and other files on the covered volume.

## 3
During a certificate-authenticated TLS 1.3 connection, both peers exchange ephemeral public shares and derive their traffic keys locally. What role does the server’s certificate signing proof play?
- A. It authenticates the server’s participation in the handshake
- B. It delivers the final traffic keys to the browser
- C. It encrypts application records directly with the server’s signing key
- D. It makes the client’s private contribution available to the server

**Answer:** A
**Explanation:** The handshake signature demonstrates control of the certified private key and binds the server to the exchange. Key agreement and derivation provide the traffic keys.

## 4
A procurement sheet lists AES-256 for stored files and a different bit count for a public-key algorithm. A reviewer proposes one minimum length for every algorithm. Which correction is most accurate?
- A. Treat the AES suffix as the block size for every cipher
- B. Rank all cryptographic choices by the largest printed bit count
- C. Evaluate each key size within its algorithm and intended use
- D. Set the public-key length equal to the file encryption key length

**Answer:** C
**Explanation:** AES-256 describes a 256-bit key with a 128-bit block size. Unrelated schemes do not share a universal key-length rule.
