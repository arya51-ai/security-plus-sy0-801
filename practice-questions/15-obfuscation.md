# Practice: Obfuscation

## 1
Hidden data is stored inside a photo. What is the photo called?
- A. Ciphertext
- B. Cover text
- C. Salt
- D. Session key

**Answer:** B
**Explanation:** The readable secret is plaintext. The carrier media is cover text.
**Not A:** Ciphertext is encrypted data. The photo is the carrier that hides the secret, which is called the cover text.
**Not C:** A salt is a unique value stored with a password verifier. It is not the photo that carries hidden data.
**Not D:** A session key encrypts one conversation. The photo is cover media, not a cryptographic key.

## 2
Why is obfuscated code not a confidentiality control?
- A. Obfuscated code cannot be executed at all
- B. The logic can still be read without a key
- C. Obfuscation always encrypts the code with AES
- D. Compilers refuse to accept obfuscated source

**Answer:** B
**Explanation:** Obfuscation is security through obscurity. Obfuscated code still runs normally and can be reverse-engineered.
**Not A:** Obfuscated code still runs. It is just harder to read.
**Not C:** Obfuscation does not use AES. It rearranges the representation; encryption is a different control.
**Not D:** Compilers and interpreters can run obfuscated code. The issue is that a person can still reverse the logic.

## 3
Small yellow dots on a laser-printed page identify which printer produced the document. What is that hiding method called?
- A. Full-disk encryption on the laser printer
- B. Steganography or obfuscation in print
- C. A digital signature on the printed document
- D. A CVSS score for the printer firmware

**Answer:** B
**Explanation:** Hiding printer identity in yellow dots is obfuscation in the printed media, a form of steganography.
**Not A:** Full-disk encryption hides stored data without a key. Yellow dots hide printer identity in the printed page.
**Not C:** A digital signature proves origin of a signed document. The dots conceal which printer produced the page.
**Not D:** CVSS scores vulnerability severity. The yellow dots are a hiding method, not a vulnerability score.

## 4
Which control makes data unreadable without a key, rather than merely harder to recognize?
- A. Code obfuscation
- B. Encryption
- C. Cover text
- D. A renamed PHP function

**Answer:** B
**Explanation:** Encryption aims to keep the contents confidential without the appropriate key. Obfuscation only makes the representation harder to recognize.
**Not A:** Code obfuscation makes logic harder to follow. A reader who understands it can still recover the meaning without a key.
**Not C:** Cover text is the carrier in steganography. It hides presence; it does not make data unreadable without a key.
**Not D:** Renaming a PHP function is obfuscation. Encryption is what keeps contents confidential without the key.
