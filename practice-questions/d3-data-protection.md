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

## 2
A merchant's ordering system must store a reusable reference instead of a payment account number. A separate authorized payment service can associate that reference with the correct account for subsequent transactions. Which method fits?
- A. Display masking
- B. Data transpose
- C. Tokenization
- D. Record filtering

**Answer:** C
**Explanation:** A token substitutes for the sensitive value while an authorized service maintains the required association. Display masking could leave the full number in the ordering system.

## 3
A testing team swaps existing salary values between fictional employee rows. The total payroll stays constant, but each department's average can change. Which method was applied?
- A. Field suppression
- B. Data transpose
- C. Storage encryption
- D. Geographic filtering

**Answer:** B
**Explanation:** Rearranging existing values preserves the overall total but alters relationships between fields. Swapping alone does not guarantee anonymity.

## 4
A city publishes emergency shelter locations for everyone. During storms, residents rely on the list being correct and continuously available. Which description best captures the city's requirements?
- A. Restricted because accuracy matters
- B. Confidential because it supports emergency operations
- C. Public and therefore suitable for unrestricted edits
- D. Public for disclosure and critical for operations

**Answer:** D
**Explanation:** Public release does not remove integrity or availability requirements. Criticality concerns the consequences of losing access or correctness.

## 5
A school decides why and how to send attendance notifications. It hires a processor, which contracts another company to deliver the messages using student contact details solely under those instructions. What is the delivery company's role?
- A. Data controller
- B. Internal data steward
- C. Data subprocessor
- D. School data owner

**Answer:** C
**Explanation:** The delivery company processes personal information on behalf of the first processor. The school determines the purpose and means of the processing.

## 6
A hospital restricts record access to employees physically inside its facilities. An audit finds archived copies stored outside the permitted country. Which additional control addresses the audit finding most directly?
- A. Enforce approved storage regions for primary and backup copies
- B. Shrink the user geofence to the records department
- C. Require another authentication factor inside the hospital
- D. Mask patient identifiers on local screens

**Answer:** A
**Explanation:** Storage placement determines where the archived data resides. A narrower geofence changes where users can access it, not where the copies are stored.

## 7
A document is due for routine disposal tonight. Counsel has placed the document under a litigation hold, and the ordinary retention period has expired. What should the custodian do?
- A. Replace the document with a digest and delete the original
- B. Preserve the covered document until the hold is properly released
- C. Keep the filename and delete the contents on schedule
- D. Move the document to a shorter retention tier

**Answer:** B
**Explanation:** Active preservation requirements take precedence over routine disposal for the covered material. A digest or filename alone cannot replace the required document.
