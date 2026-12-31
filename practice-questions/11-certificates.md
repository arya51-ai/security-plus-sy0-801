# Practice: Certificates

## 1
A web server generates its key pair locally and submits a PKCS #10 certificate signing request. Where does the private key stay?
- A. It is uploaded to the CA with the CSR
- B. It stays on the web server
- C. It is published in DNS
- D. It is stored in the CRL

**Answer:** B
**Explanation:** The CSR carries the public key. The private key remains private on the server.

## 2
Which mechanism delivers a signed certificate status to a browser during the TLS handshake without a separate client query?
- A. OCSP stapling
- B. Salting
- C. FileVault
- D. A deny list

**Answer:** A
**Explanation:** OCSP stapling attaches a response signed by the CA or an authorized responder. The client checks its signature and freshness.

## 3
A browser visits example.com. The certificate chain is trusted, but the only DNS SAN is professormesser.com. What failed?
- A. The CRL download
- B. The name match between the service and the certificate
- C. Salting of the session key
- D. Full-disk encryption

**Answer:** B
**Explanation:** Modern TLS compares the requested hostname to the DNS SAN entries. A Common Name does not substitute for a matching DNS SAN.

## 4
Where should a TLS server certificate specify its wildcard DNS identity?
- A. In the CRL distribution point only
- B. In the subject alternative name (SAN) extension
- C. In the private key file
- D. In the OCSP responder URL only

**Answer:** B
**Explanation:** Wildcard and multi-name coverage is stored in the X.509 SAN extension.
