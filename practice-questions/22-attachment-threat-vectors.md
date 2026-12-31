# Practice: Attachment Threat Vectors

[Study note](../study-notes/02-threats-vulnerabilities-and-attacks/vectors/attachment-threat-vectors.md) · [CompTIA objectives](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [Transcript 22](../video-summaries/transcripts/22-attachment-threat-vectors-comptia-security-sy0-801-v8-2-3.txt)

## 1
A company blocks executable attachments. Which remaining file feature still warrants a policy on automation?
- A. A PDF page number
- B. An image's pixel dimensions
- C. The sender's display name
- D. Embedded macros in supported office documents

**Answer:** D
**Explanation:** Some office formats support automation. Filtering executable file extensions does not govern those features.

## 2
Why does the lesson recommend keeping PDF readers current?
- A. Readers process complex content and may have software flaws
- B. Updating the reader authenticates the sender
- C. Every update removes external links from existing files
- D. An updated reader guarantees invoice accuracy

**Answer:** A
**Explanation:** Reader updates address software defects. They do not validate the business request inside the document.

## 3
A security team reviews a suspicious document in an isolated environment and observes unexpected external connections. What does this review provide?
- A. A guarantee that no other behavior is possible
- B. Behavioral evidence for further assessment
- C. Proof of the sender's legal identity
- D. Approval to pay the invoice

**Answer:** B
**Explanation:** A sandbox lets an authorized team observe file behavior in isolation. Its observations are evidence rather than a complete verdict.

## 4
A document was converted from a spreadsheet to Rich Text Format. What should a reviewer infer about the original macros?
- A. Assume every original macro will work unchanged
- B. Treat the conversion as proof of sender identity
- C. Check format and reader support before inferring whether automation survives
- D. Assume the conversion has removed all external references

**Answer:** C
**Explanation:** Document formats support different features. The conversion alone does not establish which behavior remains.

## 5
An unexpected RTF document references an external template. What should the team review?
- A. Whether the original sender created the RTF in a spreadsheet program
- B. Whether the local application is the default editor for RTF
- C. Whether the file name matches the template name
- D. Whether the application may retrieve untrusted external content

**Answer:** D
**Explanation:** Template references can introduce dependencies outside the document. A reference alone does not establish that code ran.

## 6
A supplier invoice is a PDF with no active scripts but includes a payment QR code. What still needs verification?
- A. The payment destination
- B. Whether the invoice opens in the default PDF viewer
- C. Whether the file contains a searchable text layer
- D. Whether another viewer renders the same graphic

**Answer:** A
**Explanation:** The image can encode a web address independently of document scripting. Confirm the recipient through a known channel.
