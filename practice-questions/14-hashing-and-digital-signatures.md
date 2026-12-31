# Practice: Hashing and Digital Signatures

## 1
Two accounts use the same password, scheme and cost factor. Which per-record control is intended to produce distinct stored values?
- A. Salting
- B. A longer username
- C. Full-disk encryption
- D. A wildcard certificate

**Answer:** A
**Explanation:** Each record gets its own salt, which can be stored with the verifier. A separate cost factor determines the work per check.

## 2
A release team is updating its integrity policy. Why should it retire MD5 for new signed releases?
- A. It produces hashes that are too long to store
- B. It is a legacy digest unsuitable for establishing trustworthy release integrity
- C. It requires a private key
- D. It only works on Linux ISOs

**Answer:** B
**Explanation:** MD5 is not appropriate where distinct files must be reliably distinguished. Use a current digest such as SHA-256 with an authenticated release manifest.

## 3
A downloaded ISO’s SHA-256 digest matches the entry for the same release in an authenticated vendor manifest. What does that comparison support?
- A. The vendor's identity
- B. The local file matches the published file
- C. The file is encrypted
- D. The hash can be reversed to rebuild the ISO

**Answer:** B
**Explanation:** The digest comparison checks local contents against a trusted reference. The separate manifest authentication supplies evidence of publisher identity.

## 4
Alice wants Bob to verify that she signed the message and that it is unchanged. Bob already has her authenticated verification key. What should she attach?
- A. Only a SHA-256 hash of the message
- B. A digital signature created with Alice’s private signing key
- C. The message encrypted with Alice's public key
- D. A salted hash of Bob's password

**Answer:** B
**Explanation:** Bob checks the message and signature with Alice’s public verification key. Signing is distinct from encrypting for confidentiality.
