# Practice: Key Exchange

## 1
Why is a session key usually changed for every session?
- A. To limit the traffic exposed if one session key is compromised
- B. Because symmetric keys cannot encrypt twice
- C. Because public keys expire every packet
- D. To disable certificate validation

**Answer:** A
**Explanation:** Unique session keys limit the damage if one key is compromised.

## 2
A courier delivers a USB stick containing the encryption key. What kind of key exchange is this?
- A. In-band
- B. Out-of-band
- C. OCSP
- D. Hash collision

**Answer:** B
**Explanation:** Out-of-band exchange uses a path other than the data network.

## 3
In a key transport scheme, a client encrypts a session key to the server’s authenticated public encryption key. Why can only that server recover the session key in this scenario?
- A. The public key decrypts the session key
- B. Only the server holds the matching private key
- C. The session key is hashed with MD5
- D. The CRL lists the session key

**Answer:** B
**Explanation:** The client encrypts with the server public key. Only the server private key can decrypt that package.

## 4
In a key agreement protocol, Bob and Alice exchange authenticated public shares and independently derive traffic keys. What did they establish?
- A. A certificate revocation list
- B. Shared key material without transporting the final traffic keys
- C. A self-signed certificate
- D. A signed list of trusted issuers

**Answer:** B
**Explanation:** A compatible key agreement scheme establishes a shared secret from which the parties derive traffic keys locally.
