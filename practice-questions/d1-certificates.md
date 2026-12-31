# Practice: Certificates

- [Study note](../study-notes/01-general-security-concepts/certificates.md)
- [CompTIA SY0-801 v2.0, objective 1.3](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt)
- [Messer transcript 11: Certificates](../video-summaries/transcripts/11-certificates-comptia-security-sy0-801-v8-1-3.txt)
- [RFC 9525 §§1.3 and 6.3, SAN and wildcard matching](../source-material/d1/rfc9525.txt)
- [RFC 5280 §§3.2–3.3, 4.2.1.3 and 6, paths, revocation and key usage](../source-material/d1/rfc5280.txt)
- [RFC 2986 §3, PKCS #10 certification requests](../source-material/d1/rfc2986.txt)
- [RFC 6960 §§2.2 and 3.2, OCSP responses](../source-material/d1/rfc6960.txt)
- [RFC 8446 §§2, 4.4.2–4.4.3, TLS 1.3 handshake and certificate proof](../source-material/d1/rfc8446.txt)

## 1
A service moves to `api.dev.example.com`. Its certificate’s only DNS SAN is `*.example.com`; the CN lists the new hostname. The path and validity dates are correct. Which change addresses the name error?
- A. Issue a certificate with the new hostname as a DNS SAN
- B. Renew the existing SAN and keep the same CN
- C. Add the same issuing CA to the trust store again
- D. Obtain a newer OCSP response for the current certificate

**Answer:** A
**Explanation:** The wildcard matches one label, not two, and modern hostname checks do not use the CN as a fallback. The requested name needs a matching SAN.

## 2
Managed laptops trust an internal website. A new managed tablet rejects it despite the right SAN, valid dates and a complete intermediate chain. The tablet lacks the approved private root. Which action addresses the cause?
- A. Replace the leaf with a self-signed service certificate
- B. Send the root as another certificate in the server response
- C. Distribute the approved root through the tablet’s trust policy
- D. Issue the same leaf with a longer validity period

**Answer:** C
**Explanation:** A trust anchor requires a local trust decision. Receiving an unfamiliar root during the handshake does not make it trusted.

## 3
A team wants a browser to receive current signed revocation information without querying the responder directly. Which implementation meets that requirement?
- A. Place a CRL distribution point in the certificate
- B. Use a shorter validity period for each certificate
- C. Add a second DNS SAN for the status service
- D. Have the server staple a fresh OCSP response to the handshake

**Answer:** D
**Explanation:** A stapled response carries signed status through the server. The browser must still validate the response and its freshness.

## 4
An organization operates its own root and intermediate CA. The intermediate signs a web certificate with a key different from the web server’s. How should the web certificate be classified?
- A. Self-signed because one organization controls the chain
- B. A leaf issued by a private CA
- C. A publicly trusted root because it has a valid signature
- D. An intermediate because the issuer is internal

**Answer:** B
**Explanation:** The issuing CA signed the leaf with a different key from the leaf’s own key. Common ownership does not make it self-signed.
