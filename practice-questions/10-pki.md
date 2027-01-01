# Practice: PKI

## 1
Bob uses public-key encryption to send Alice a confidential message. Which authenticated encryption key should he select?
- A. Bob's private key
- B. Bob's public key
- C. Alice's public key
- D. Alice's private key

**Answer:** C
**Explanation:** Encrypt with the recipient's public key. Only the recipient's private key can decrypt.
**Not A:** Bob's private key stays with Bob. He encrypts for Alice with her public key, not with his own private key.
**Not B:** Bob's public key is for others to encrypt mail to Bob. Alice must be able to decrypt with her private key.
**Not D:** Alice's private key decrypts messages sent to her. Bob should not have it, and he encrypts with her public key.

## 2
A company entrusts decryption keys to a custodian so encrypted files can be recovered after an employee leaves. What is this called?
- A. Key escrow
- B. Salting
- C. Steganography
- D. Port mirroring

**Answer:** A
**Explanation:** Key escrow is third-party custody of decryption keys for recovery.
**Not B:** Salting adds a unique value when storing passwords. Custody of decryption keys for recovery is key escrow.
**Not C:** Steganography hides data inside other media. The company is holding keys so files can be recovered.
**Not D:** Port mirroring copies switch traffic to a monitor port. It does not store decryption keys for later recovery.
