# Practice: Certificates

## 1
A web server generates its key pair locally and submits a PKCS #10 certificate signing request. Where does the private key stay?
- A. It is uploaded to the CA with the CSR
- B. It stays on the web server
- C. It is published in DNS
- D. It is stored in the CRL

**Answer:** B
**Explanation:** The CSR carries the public key. The private key remains private on the server.
**Not A:** The CSR carries the public key and identifying data. The private key is not uploaded to the CA.
**Not C:** DNS can prove domain control or publish records. The private key is not published in DNS.
**Not D:** A CRL lists revoked certificates. It does not store a server's private key.

## 2
Which mechanism delivers a signed certificate status to a browser during the TLS handshake without a separate client query?
- A. OCSP stapling
- B. Salting
- C. FileVault
- D. A deny list

**Answer:** A
**Explanation:** OCSP stapling attaches a response signed by the CA or an authorized responder. The client checks its signature and freshness.
**Not B:** Salting is used when storing password verifiers. It does not deliver certificate status during TLS.
**Not C:** FileVault encrypts a Mac volume. It does not staple a signed OCSP response to the handshake.
**Not D:** A deny list blocks known-bad items. OCSP stapling supplies a signed certificate status to the browser.

## 3
A browser visits example.com. The certificate chain is trusted, but the only DNS SAN is shop-example.net. What failed?
- A. The download of the certificate revocation list
- B. The hostname match against the certificate SAN
- C. Salting of the session key used by TLS
- D. Full-disk encryption on the visiting browser

**Answer:** B
**Explanation:** Modern TLS compares the requested hostname to the DNS SAN entries. A Common Name does not substitute for a matching DNS SAN.
**Not A:** The chain is described as trusted. The failure is that the certificate name does not match example.com.
**Not C:** Salting is for stored passwords. TLS name checks compare the requested host to the DNS SAN entries.
**Not D:** Full-disk encryption protects stored data. The browser failed because the SAN lists shop-example.net, not example.com.

## 4
Where should a TLS server certificate specify its wildcard DNS identity?
- A. Only in the certificate CRL distribution point
- B. In the subject alternative name (SAN) extension
- C. Only inside the server's protected private key file
- D. Only in the listed OCSP responder URL field

**Answer:** B
**Explanation:** Wildcard and multi-name coverage is stored in the X.509 SAN extension.
**Not A:** A CRL distribution point tells clients where to fetch revocation data. Wildcard DNS names belong in the SAN extension.
**Not C:** The private key file holds the secret key. It does not list the DNS names the certificate covers.
**Not D:** An OCSP responder URL points to a status service. The wildcard identity is stored in the SAN extension.
