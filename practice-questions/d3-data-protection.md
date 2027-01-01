# Practice: Data Protection

[Study note](../study-notes/03-security-architecture/data-protection.md) · [Objective 3.3](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [NIST deidentification](../source-material/d3/nist-privacy.txt) · [Data terms](../source-material/d3/data-terms.txt) · [Privacy roles](../source-material/d3/privacy-roles.txt) · [Masking](../source-material/d3/data-mask.txt) · [Retention](../source-material/d3/immutable.txt) · [FIPS 199](../source-material/text/NIST.FIPS.199.txt)

## 1
A call center agent must see all assigned customer records, but the screen should show only the final four digits of each account number. The billing system must retain the complete values unchanged. Which control directly fits?
- A. Dynamic data masking
- B. Row filtering by assigned agent
- C. Transposition of account numbers among customers
- D. Replacement of the stored values with file digests

**Answer:** A
**Explanation:** Dynamic masking changes what is displayed without changing stored data. Row filtering controls which records appear, not the visible portion of a field.
**Not B:** Row filtering limits which records appear. The agent must still see assigned records, just with the account number partly hidden.
**Not C:** Transposing values swaps data among rows. That would show the wrong account number, not hide most of the real one.
**Not D:** A digest is a hash for checking change. Billing must keep the complete account number, which a digest cannot restore.

## 2
A merchant's ordering system must store a reusable reference instead of a payment account number. A separate authorized payment service can associate that reference with the correct account for subsequent transactions. Which method fits?
- A. Display masking
- B. Data transpose
- C. Tokenization
- D. Record filtering

**Answer:** C
**Explanation:** A token substitutes for the sensitive value while an authorized service maintains the required association. Display masking could leave the full number in the ordering system.
**Not A:** Display masking only hides digits on screen. The ordering system could still store the full payment account number.
**Not B:** Data transpose rearranges existing values. It does not create a reusable reference that a payment service can map back.
**Not D:** Record filtering omits rows or fields from a result. The merchant still needs a stored reference for later charges.

## 3
A testing team swaps existing salary values between fictional employee rows. The total payroll stays constant, but each department's average can change. Which method was applied?
- A. Field suppression
- B. Data transpose
- C. Storage encryption
- D. Geographic filtering

**Answer:** B
**Explanation:** Rearranging existing values preserves the overall total but alters relationships between fields. Swapping alone does not guarantee anonymity.
**Not A:** Field suppression removes a value entirely. The salary amounts are still present; they were only moved between rows.
**Not C:** Storage encryption protects data at rest with a key. It does not swap salary values between employee rows.
**Not D:** Geographic filtering limits results by location. This test changed which fictional employee held which salary.

## 4
A city publishes emergency shelter locations for everyone. During storms, residents rely on the list being correct and continuously available. Which description best captures the city's requirements?
- A. Restricted because accuracy matters
- B. Confidential because it supports emergency operations
- C. Public and therefore suitable for unrestricted edits
- D. Public for disclosure and critical for operations

**Answer:** D
**Explanation:** Public release does not remove integrity or availability requirements. Criticality concerns the consequences of losing access or correctness.
**Not A:** Restricted is a tight access group. The city publishes the list to everyone, so disclosure is public.
**Not B:** Confidential limits who may receive the data. Shelter locations are released to the public, not kept to a small group.
**Not C:** Public release does not allow anyone to edit the list. Residents need the locations to stay correct and available.

## 5
A school decides why and how to send attendance notifications. It hires a processor, which contracts another company to deliver the messages using student contact details solely under those instructions. What is the delivery company's role?
- A. Data controller
- B. Internal data steward
- C. Data subprocessor
- D. School data owner

**Answer:** C
**Explanation:** The delivery company processes personal information on behalf of the first processor. The school determines the purpose and means of the processing.
**Not A:** The controller decides why and how personal data is used. The school made that decision, not the delivery company.
**Not B:** A data steward maintains definitions and quality inside an organization. This company is an outside vendor under contract.
**Not D:** The school is the data owner and controller. The delivery company only handles contact details under instructions.

## 6
A hospital restricts record access to employees physically inside its facilities. An audit finds archived copies stored outside the permitted country. Which additional control addresses the audit finding most directly?
- A. Store primary and backup copies in approved regions
- B. Shrink the user geofence to the records department
- C. Require another authentication factor inside the hospital
- D. Mask patient identifiers on local screens

**Answer:** A
**Explanation:** Storage placement determines where the archived data resides. A narrower geofence changes where users can access it, not where the copies are stored.
**Not B:** A smaller geofence changes where users may open records. It does not move archived copies that already sit in another country.
**Not C:** Another factor inside the hospital strengthens sign-in. The audit finding is about where archived copies are stored.
**Not D:** Masking hides identifiers on local screens. It does not control the country where backup copies reside.

## 7
A document is due for routine disposal tonight. Counsel has placed the document under a litigation hold, and the ordinary retention period has expired. What should the custodian do?
- A. Replace the document with a digest and delete the original
- B. Preserve the document until the hold is released
- C. Keep the filename and delete the contents on schedule
- D. Move the document to a shorter retention tier

**Answer:** B
**Explanation:** Active preservation requirements take precedence over routine disposal for the covered material. A digest or filename alone cannot replace the required document.
**Not A:** A digest cannot replace the document. A litigation hold requires keeping the covered original, not deleting it.
**Not C:** Keeping only the filename destroys the content. The hold requires the actual document until it is released.
**Not D:** A shorter retention tier would speed disposal. An active hold overrides the expired routine retention period.

## 8
A clinic keeps dictated voice notes and scanned letters. How is this data best described?
- A. Structured
- B. Tokenized
- C. Unstructured
- D. Segmented

**Answer:** C
**Explanation:** It has no fixed fields, so it is harder to search, classify and protect than database rows.
**Not A:** Structured data follows fixed fields, such as database rows. Voice notes and scanned letters have no such layout.
**Not B:** Tokenization replaces a sensitive value with a surrogate. These files were not described as tokenized references.
**Not D:** Segmentation separates networks or systems. The question asks about the format of the clinic's files.

## 9
Researchers need visit trends but not patient identities. Which step should happen before the data is shared?
- A. Deidentification
- B. Compression
- C. Key escrow
- D. Load balancing

**Answer:** A
**Explanation:** Deidentification removes or changes identifying details. Check that the remaining fields cannot be combined to identify someone.
**Not B:** Compression shrinks file size. It does not remove names or other details that identify patients.
**Not C:** Key escrow stores encryption keys with a trusted party. Researchers asked for trends without patient identities.
**Not D:** Load balancing spreads requests across servers. It does not change whether shared data can identify a person.

## 10
A US website aimed at ten-year-olds wants to collect names and photos. What does COPPA generally require first?
- A. A longer password
- B. Verifiable parental consent
- C. A signed vendor contract
- D. An annual penetration test

**Answer:** B
**Explanation:** COPPA covers children under 13 and generally requires verifiable parental consent before collection.
**Not A:** A longer password protects an account. COPPA is about collecting a child's personal information, not password length.
**Not C:** A vendor contract may be needed for other reasons. COPPA first requires verifiable parental consent for this collection.
**Not D:** A penetration test looks for technical weaknesses. It does not replace parental consent before collecting a child's data.
