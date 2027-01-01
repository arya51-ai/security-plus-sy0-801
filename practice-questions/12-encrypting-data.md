# Practice: Encrypting Data

## 1
A database must leave names readable for reports but store Social Security numbers as encrypted values across all rows. Which level best fits?
- A. Transparent full-database encryption only
- B. Encrypt the Social Security number column
- C. Full-disk encryption of the database host
- D. Hash the whole table and skip encryption

**Answer:** B
**Explanation:** Column encryption protects the chosen field across records. Whole-database encryption alone does not restrict that field in ordinary authorized queries.
**Not A:** Transparent database encryption protects files at rest. Authorized queries still return readable Social Security numbers.
**Not C:** Full-disk encryption protects a stolen drive. Reports that already have database access would still see the numbers.
**Not D:** Hashing the whole table would break reports that need names. Column encryption keeps names readable and protects the numbers.

## 2
Which protocol pair is most typical for a client VPN and a site-to-site VPN?
- A. Client VPN uses IPsec; site-to-site uses FTP
- B. Client VPN uses TLS; site-to-site uses IPsec
- C. Both client and site-to-site VPNs always use Telnet
- D. Both client and site-to-site VPNs use only MD5

**Answer:** B
**Explanation:** TLS for client access and IPsec between sites are the typical pairing, not a rule for every VPN.
**Not A:** Client VPNs often use TLS, and site-to-site VPNs often use IPsec. FTP transfers files and does not build a VPN.
**Not C:** Telnet sends traffic in the clear. VPNs typically use TLS or IPsec.
**Not D:** MD5 is a legacy hash. VPNs use encryption protocols, not a hash algorithm, to protect traffic.

## 3
Which statement correctly describes standard symmetric encryption?
- A. The algorithm must stay secret or the data is exposed
- B. The algorithm can be public while the shared key stays secret
- C. Symmetric keys are usually thousands of bits; asymmetric keys are 5 digits
- D. Data at rest means data currently crossing the network

**Answer:** B
**Explanation:** An algorithm such as AES can be openly specified. Key sizes depend on the chosen algorithm.
**Not A:** AES and similar algorithms can be published. Security depends on keeping the shared key secret.
**Not C:** AES keys are 128, 192, or 256 bits, not thousands, and asymmetric key sizes vary by algorithm.
**Not D:** Data at rest is stored data. Data crossing the network is data in transit, not data at rest.

## 4
Windows encrypts chosen files and folders, while BitLocker encrypts the whole volume. Which tool is the file/folder option?
- A. EFS
- B. IPsec
- C. OCSP
- D. SHA-256

**Answer:** A
**Explanation:** EFS encrypts individual files or folders. BitLocker encrypts the Windows volume.
**Not B:** IPsec protects network traffic, often in VPNs. Windows file and folder encryption is EFS.
**Not C:** OCSP checks whether a certificate is revoked. It does not encrypt files or folders.
**Not D:** SHA-256 produces a digest for integrity checks. It does not encrypt chosen files or folders.
