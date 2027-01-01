# Practice: Hashing

- [Study note](../study-notes/01-general-security-concepts/hashing.md)
- [CompTIA SY0-801 v2.0, objective 1.1 and 1.3](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt)
- [Messer transcript 14: Hashing and Digital Signatures](../video-summaries/transcripts/14-hashing-and-digital-signatures-comptia-security-sy0-801-v8-1-3.txt)
- [Messer transcript 05: Non-repudiation](../video-summaries/transcripts/05-non-repudiation-comptia-security-sy0-801-v8-1-1.txt)
- [Ubuntu, authenticating an ISO checksum list](../source-material/d1/ubuntu-image-verification.txt)
- [NIST SP 800-63B-4 §3.1.1.2, password verifiers](../source-material/d1/nist-800-63b-4.txt)
- [NIST FIPS 186-5, Digital Signature Standard, abstract](../source-material/d1/nist-fips-186-5.txt)

## 1
A mirror supplies a disk image and an unsigned checksum that matches the local download. What additional evidence best establishes that the publisher approved those bytes?
- A. A second digest generated from the same local file
- B. A screenshot of the mirror’s matching filename
- C. A second copy of the same unsigned checksum from that mirror
- D. A signed manifest checked with the publisher's trusted key

**Answer:** D
**Explanation:** The original comparison shows consistency with the mirror’s claim. A verified publisher signature authenticates the reference used for comparison.
**Not A:** Hashing the same local file again only repeats the local calculation. It does not show that the publisher approved those bytes.
**Not B:** A matching filename on the mirror is a label. It does not authenticate the checksum or prove the publisher issued the image.
**Not C:** Another copy of the unsigned checksum is still the mirror's claim. Without a publisher signature, the reference is not authenticated.

## 2
An administrator verifies the signature on a release checksum list. Which remaining action checks that the downloaded ISO is the intended image?
- A. Compare the signing certificate’s serial number with the ISO size
- B. Verify the signature on the list a second time
- C. Hash the ISO and compare it with the correct release entry
- D. Encrypt the ISO using the publisher’s public key

**Answer:** C
**Explanation:** The signature authenticates the checksum list. The local file must still be compared with its corresponding digest.
**Not A:** A certificate serial number identifies the certificate. It has no relationship to the ISO size or to the file's digest.
**Not B:** Checking the list signature again still authenticates the list. The downloaded ISO has not yet been compared with its entry.
**Not D:** Encrypting with the publisher's public key would hide the ISO. It does not check that the download matches the signed checksum.

## 3
A password storage review finds distinct salts but a single fast digest per account. Which improvement addresses the missing property while retaining the benefit of salting?
- A. Use a shared salt and increase its length
- B. Use a dedicated password hashing scheme with a tuned cost factor
- C. Store the same digest in a longer text encoding
- D. Store each salt separately and leave the digest calculation unchanged

**Answer:** B
**Explanation:** Distinct salts separate records. The password hashing scheme’s cost factor controls the work for each evaluation.
**Not A:** A shared salt undoes the benefit already present. Distinct salts separate accounts; they do not slow a fast digest.
**Not C:** A longer encoding of the same digest does not add work. An attacker can still evaluate the fast hash at the same speed.
**Not D:** Storing salts separately keeps the current design. The missing property is a costly password hash, not where the salt sits.

## 4
Two offices calculate different SHA-256 digests over what should be the same approved document. Both tools operate correctly. Which conclusion is justified before further investigation?
- A. The exact bytes given to the tools differed
- B. The document was deliberately modified
- C. The more recent file is the approved version
- D. The office that calculated first has the original

**Answer:** A
**Explanation:** A deterministic hash of identical bytes produces the same result. A difference establishes neither intent nor which copy is authoritative.
**Not B:** Different digests show the inputs differed. They do not show that anyone intended to change the document.
**Not C:** Recency does not make a file the approved version. The mismatch only shows the two inputs were not identical.
**Not D:** Calculating first does not prove a copy is original. Either office could have hashed a changed or incomplete file.
