# Key Exchange

- **Video:** [Key Exchange - CompTIA Security+ SY0-801 V8 - 1.3](https://www.youtube.com/watch?v=4URhGAVRfqQ)
- **Channel:** Professor Messer
- **Duration:** 4:15
- **Domain / objective:** 1.0 General Security Concepts / 1.3
- **Tied notes:** [Encryption](../study-notes/01-general-security-concepts/encryption.md) (Key Exchange section)
- **Practice:** [practice-questions/13-key-exchange.md](../practice-questions/13-key-exchange.md)

## Key points

- Both endpoints need matching traffic key material for symmetric protection. They do not need to send a secret key in the clear.
- **Out-of-band:** phone, courier, or in person. Works, and is usually impractical on modern networks.
- **In-band:** exchange key information on the same network. The lesson describes both protected key transport and key agreement.
- Key transport example: authenticate the server’s public encryption key, encrypt a symmetric key for the server and send it. The matching private key recovers the symmetric key.
- Fresh session keys limit the data exposed if one session key is compromised.
- Key agreement: in a compatible scheme both parties use their own private contribution and the peer’s public share to establish a shared secret. They derive traffic keys locally.

## Exam traps

- Out-of-band is off the data network. In-band is on the network.
- A certificate-authenticated TLS 1.3 handshake with ephemeral key agreement authenticates the exchange by signature; it does not transport a chosen session key encrypted to the certificate.
- Session keys should be unique per session.
- The two-party method creates the symmetric key locally. The key itself is not transmitted.
