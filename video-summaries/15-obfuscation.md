# Obfuscation

- **Video:** [Obfuscation - CompTIA Security+ SY0-801 V8 - 1.3](https://www.youtube.com/watch?v=OZsjwZTAjUM)
- **Channel:** Professor Messer
- **Duration:** 5:04
- **Domain / objective:** 1.0 General Security Concepts / 1.3
- **Tied notes:** [Obfuscation and Cryptographic Tools](../study-notes/01-general-security-concepts/obfuscation-and-crypto-tools.md)
- **Practice:** [practice-questions/15-obfuscation.md](../practice-questions/15-obfuscation.md)

## Key points

- **Obfuscation** makes data or code harder to recognize. Encryption protects content from readers without the appropriate decryption key.
- Examples: store payment data without storing card numbers; hide data inside an image.
- **Steganography** means concealed writing. Hiding the presence of data does not itself encrypt the contents.
- **Plaintext** is the readable secret. **Cover text** is the carrier image or document.
- Hiding places: images, network packets, audio, video, other media, laser-printer **yellow dots** that identify the printer.
- Obfuscated PHP can still print `Hello World`. Reverse engineering recovers the logic. Obfuscation does not provide confidentiality.

## Exam traps

- Obfuscation ≠ encryption.
- Steganography is obscurity, not cryptographic confidentiality.
- Cover text is the carrier. The hidden message is plaintext in this example but could also be encrypted.
- Yellow dots on a laser page can identify the printer.
- Obfuscated code can run correctly and still leak its purpose.
