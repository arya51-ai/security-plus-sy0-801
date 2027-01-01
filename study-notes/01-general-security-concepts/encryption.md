# Encryption

**Domain:** 1.0 General Security Concepts (16%)
**Objective:** 1.3 Explain the importance of using appropriate cryptographic solutions
**Source videos:**
- [Encrypting Data - CompTIA Security+ SY0-801 V8 - 1.3](https://www.youtube.com/watch?v=dx_UYePRdZY)
- [Key Exchange - CompTIA Security+ SY0-801 V8 - 1.3](https://www.youtube.com/watch?v=4URhGAVRfqQ)
**Video summaries:**
- [video-summaries/12-encrypting-data.md](../../video-summaries/12-encrypting-data.md)
- [video-summaries/13-key-exchange.md](../../video-summaries/13-key-exchange.md)

A laptop full of patient records is left in a taxi. If the drive is **encrypted** and the key is safe, the finder has a laptop and no records. Exam questions ask where to encrypt, which kind of key to use, and who holds it.

## Algorithms, keys and protocols

**Encryption** converts readable plaintext to ciphertext for confidentiality. Decryption uses the corresponding operation and key to recover the original. The two ends need a compatible scheme and parameters. Applications usually handle those choices behind an “encrypt” option.

- **Symmetric encryption** uses a shared secret key for encryption and decryption. It is efficient for bulk data, but the endpoints need a secure way to establish the secret.
- **Asymmetric cryptography** uses related public and private keys with defined roles. In public-key encryption, encrypt for the recipient with their authenticated public encryption key; the matching private key decrypts. Signing uses a signature scheme instead.
- An **algorithm** defines a transformation, such as AES for symmetric encryption. A **protocol** defines how participants use algorithms, exchange information and protect a communication. Security, performance and compatibility all matter.

## Data at rest: select the scope

| Level | What the protection follows | Example |
| --- | --- | --- |
| Full disk | Broad protection of stored data on a device | A lost, powered-off laptop |
| Partition | A selected disk region | Protect the work partition while keeping a separate test partition outside its scope |
| Volume | A logical storage unit exposed to the operating system | Windows BitLocker on the Windows volume; FileVault on a Mac |
| File or folder | Selected files or directories | Windows Encrypting File System (EFS), PGP or GPG for individual files |
| Database | The database's stored files | Transparent data encryption (TDE) protects data and log files at rest in SQL Server |
| Record | Particular records, such as selected employee rows | Protect a designated subset of records independently |

A partition describes disk layout. A volume is the logical unit the operating system uses. They can coincide. A product described as full-disk encryption may protect selected volumes; check which storage is actually covered.

**Column or field encryption** protects selected values across records. If staff need every employee's name but not the Social Security number, protect the number column and restrict who may decrypt it. TDE alone transparently serves authorized queries; it does not hide a column from a user who already has read access to it.

## Transport and communication

- **HTTPS** uses TLS to protect the browser-to-server connection. **SSH** protects a remote terminal. **S/MIME** can protect an email message itself.
- A **VPN** protects traffic routed through its tunnel. A remote-access VPN can use TLS; site-to-site VPNs often use IPsec. These are examples, not exclusive pairings.
- Check where protection ends. Once the receiving application saves a report, transport protection alone does not encrypt that stored copy.

## Keys and key length

Encryption works like a documented lock design. The design can be public. Protect the symmetric secret and any private keys; public keys need an authentic binding, not secrecy. Plan controlled recovery for encrypted data, including the necessary decryption keys. A backup of ciphertext alone may be unusable.

Key length is expressed in **bits** and must be interpreted within the chosen algorithm. AES-128, AES-192 and AES-256 use those respective key sizes, all with a 128-bit block size. An asymmetric algorithm may have very different key sizes. Do not apply a single minimum to all asymmetric schemes or rank unrelated algorithms by bit count.

## Key exchange

**Out-of-band** means using a separate path, such as an authorized courier or in-person handoff. **In-band** means exchanging key information over the communication network itself. In-band does not imply sending a plaintext session key.

1. **Key transport:** in the lesson's example, a client verifies the server's public encryption key, selects a symmetric key and encrypts that key for the server. The server recovers it with the matching private key. One side selected the key and sent a protected copy.
2. **Key agreement:** with a compatible agreement scheme, Alice and Bob exchange public shares. Each uses its private contribution and the peer's public share to establish a shared secret. A derivation step produces traffic keys locally. Authenticate the exchange to bind it to the intended peer.

In a typical certificate-authenticated TLS 1.3 connection with ephemeral key agreement, the server signs handshake information to authenticate itself. The peers derive traffic keys; the client does **not** encrypt a chosen session key to the server certificate. TLS 1.3 also supports pre-shared key modes. Fresh session keys limit how much traffic depends on any one key.

## Worked example: one report, three exposures

Payroll downloads a report over HTTPS, saves it on a laptop and later emails it to an auditor.

1. **While downloading:** HTTPS protects the connection. The server certificate helps authenticate the endpoint.
2. **On the lost, powered-off laptop:** volume encryption protects the local copy if the decryption material remains protected. HTTPS ended at the browser.
3. **As an attachment:** use message or file encryption for the auditor if the attachment must remain confidential outside the laptop. Add a signature if the auditor also needs evidence of authorship.

## Exam traps

- AES is an algorithm. TLS is a protocol. BitLocker is a storage tool.
- A database encrypted on disk can still return readable records through an authorized query.
- Identify who selected the key. A protected key delivered by one party is transport; keys derived locally from shared material indicate agreement.
- Encryption alone does not identify a particular author. Signing alone does not conceal the report.

## Related notes

[Certificates](certificates.md) · [Public Key Infrastructure](public-key-infrastructure.md) · [Practice questions](../../practice-questions/d1-encryption.md)

## Sources

- [CompTIA SY0-801 v2.0, objective 1.3](../../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt)
- [Messer transcript 12: Encrypting Data](../../video-summaries/transcripts/12-encrypting-data-comptia-security-sy0-801-v8-1-3.txt)
- [Messer transcript 13: Key Exchange](../../video-summaries/transcripts/13-key-exchange-comptia-security-sy0-801-v8-1-3.txt)
- [Messer transcript 10: Public Key Infrastructure](../../video-summaries/transcripts/10-public-key-infrastructure-comptia-security-sy0-801-v8-1-3.txt)
- [NIST SP 800-111, storage encryption scopes](../../source-material/d1/nist-sp-800-111.txt)
- [Microsoft Learn, transparent data encryption](../../source-material/d1/microsoft-tde.txt)
- [NIST FIPS 197, AES key and block lengths](../../source-material/d1/nist-fips-197.txt)
- [RFC 8446 §§2, 4.4.2–4.4.3, TLS 1.3 handshake and certificate proof](../../source-material/d1/rfc8446.txt)
- [NIST FIPS 186-5, Digital Signature Standard, abstract](../../source-material/d1/nist-fips-186-5.txt)
