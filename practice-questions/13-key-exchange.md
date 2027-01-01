# Practice: Key Exchange

## 1
Why is a session key usually changed for every session?
- A. To limit exposure if one session key leaks
- B. Because symmetric keys cannot encrypt twice
- C. Because public keys expire after every packet
- D. To turn off certificate checks for the session

**Answer:** A
**Explanation:** Unique session keys limit the damage if one key is compromised.
**Not B:** A symmetric key can encrypt many messages. Session keys change so one leak does not expose every session.
**Not C:** Public keys do not expire on every packet. Certificates have validity dates; session keys are refreshed per session.
**Not D:** Certificate validation still matters. Changing the session key limits damage from a stolen session key.

## 2
A courier delivers a USB stick containing the encryption key. What kind of key exchange is this?
- A. In-band
- B. Out-of-band
- C. OCSP
- D. Hash collision

**Answer:** B
**Explanation:** Out-of-band exchange uses a path other than the data network.
**Not A:** In-band exchange uses the same network path as the data. A courier with a USB stick is a separate path.
**Not C:** OCSP reports certificate status. It is not a method of delivering an encryption key.
**Not D:** A hash collision is two inputs with the same digest. The courier scenario is out-of-band key delivery.

## 3
In a key transport scheme, a client encrypts a session key to the server’s authenticated public encryption key. Why can only that server recover the session key in this scenario?
- A. The public key decrypts the wrapped session key
- B. Only the server has the matching private key
- C. The session key is stored as an MD5 hash
- D. The CRL lists this session key as revoked

**Answer:** B
**Explanation:** The client encrypts with the server public key. Only the server private key can decrypt that package.
**Not A:** A public key encrypts in this scheme. Decryption requires the matching private key, which only the server holds.
**Not C:** Hashing the session key would not let the server recover it. The client encrypted the key to the server's public key.
**Not D:** A CRL lists revoked certificates. It does not store session keys for the server to recover.

## 4
In a key agreement protocol, Bob and Alice exchange authenticated public shares and independently derive traffic keys. What did they establish?
- A. A certificate revocation list both sides download
- B. Shared key material derived locally by each party
- C. A self-signed certificate that replaces key agreement
- D. A signed list of trusted issuers for the handshake

**Answer:** B
**Explanation:** A compatible key agreement scheme establishes a shared secret from which the parties derive traffic keys locally.
**Not A:** A CRL lists revoked certificates. Key agreement produces shared key material for the session.
**Not C:** A self-signed certificate is a trust choice. Alice and Bob derived traffic keys from exchanged public shares.
**Not D:** A list of trusted issuers helps validate certificates. The question asks what the key agreement established.
