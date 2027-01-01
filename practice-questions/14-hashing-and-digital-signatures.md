# Practice: Hashing and Digital Signatures

## 1
Two accounts use the same password, scheme and cost factor. Which per-record control is intended to produce distinct stored values?
- A. Salting
- B. A longer username
- C. Full-disk encryption
- D. A wildcard certificate

**Answer:** A
**Explanation:** Each record gets its own salt, which can be stored with the verifier. A separate cost factor determines the work per check.
**Not B:** A longer username does not change the stored password verifier. Distinct salts make two identical passwords store differently.
**Not C:** Full-disk encryption protects a drive. It does not give each password record its own stored value.
**Not D:** A wildcard certificate covers hostnames. Password storage uses a per-record salt so identical passwords store differently.

## 2
A release team is updating its integrity policy. Why should it retire MD5 for new signed releases?
- A. MD5 produces digests that are too long for manifests
- B. MD5 is a weak legacy digest for release integrity
- C. MD5 requires a private key, while SHA-256 does not
- D. MD5 can be used only on Linux ISO image files

**Answer:** B
**Explanation:** MD5 is not appropriate where distinct files must be reliably distinguished. Use a current digest such as SHA-256 with an authenticated release manifest.
**Not A:** MD5 digests are shorter than SHA-256, not longer. The problem is collisions, not storage size.
**Not C:** Hashing needs no private key. MD5 is retired because it is a legacy digest, not because of key use.
**Not D:** MD5 can hash any file. It is unsuitable for trustworthy release checks on any platform.

## 3
A downloaded ISO’s SHA-256 digest matches the entry for the same release in an authenticated vendor manifest. What does that comparison support?
- A. The vendor's identity
- B. The local file matches the published file
- C. The file is encrypted
- D. The hash can be reversed to rebuild the ISO

**Answer:** B
**Explanation:** The digest comparison checks local contents against a trusted reference. The separate manifest authentication supplies evidence of publisher identity.
**Not A:** The digest match shows the local file matches the published file. Publisher identity comes from authenticating the manifest.
**Not C:** A matching SHA-256 digest does not mean the ISO is encrypted. Hashing checks contents; it does not hide them.
**Not D:** A hash cannot be reversed to rebuild the ISO. The comparison only shows whether the local bytes match the published file.

## 4
Alice wants Bob to verify that she signed the message and that it is unchanged. Bob already has her authenticated verification key. What should she attach?
- A. Only a SHA-256 hash of the full message text
- B. A signature made with Alice's private signing key
- C. The full message encrypted with Alice's public key
- D. A salted hash of Bob's current login password

**Answer:** B
**Explanation:** Bob checks the message and signature with Alice’s public verification key. Signing is distinct from encrypting for confidentiality.
**Not A:** Anyone can compute a SHA-256 hash. A hash alone does not prove Alice signed the message.
**Not C:** Encrypting with Alice's public key would hide the message for Alice to read. Signing uses her private signing key.
**Not D:** A salted password hash verifies Bob's login. It does not show that Alice signed this message.
