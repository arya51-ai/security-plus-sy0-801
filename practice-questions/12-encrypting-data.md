# Practice: Encrypting Data

## 1
A database must leave names readable for reports but store Social Security numbers as encrypted values across all rows. Which level best fits?
- A. Transparent full-database encryption only
- B. Column-level encryption of Social Security numbers
- C. Full-disk encryption only
- D. No encryption, only hashing the whole table

**Answer:** B
**Explanation:** Column encryption protects the chosen field across records. Whole-database encryption alone does not restrict that field in ordinary authorized queries.

## 2
Which protocol pair matches the video's VPN examples?
- A. Client VPN uses IPsec; site-to-site uses FTP
- B. Client VPN uses TLS; site-to-site uses IPsec
- C. Both always use Telnet
- D. Both use only MD5

**Answer:** B
**Explanation:** TLS for client access and IPsec between sites are the examples presented, not rules for every VPN.

## 3
Which statement correctly describes standard symmetric encryption?
- A. The algorithm must stay secret or the data is exposed
- B. The algorithm can be public while the shared key stays secret
- C. Symmetric keys are usually thousands of bits; asymmetric keys are 5 digits
- D. Data at rest means data currently crossing the network

**Answer:** B
**Explanation:** An algorithm such as AES can be openly specified. Key sizes depend on the chosen algorithm.

## 4
Windows encrypts chosen files and folders, while BitLocker encrypts the whole volume. Which tool is the file/folder option?
- A. EFS
- B. IPsec
- C. OCSP
- D. SHA-256

**Answer:** A
**Explanation:** EFS encrypts individual files or folders. BitLocker encrypts the Windows volume.
