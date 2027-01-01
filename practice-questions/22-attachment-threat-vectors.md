# Practice: Attachment Threat Vectors

[Study note](../study-notes/02-threats-vulnerabilities-and-attacks/vectors/attachment-threat-vectors.md) · [CompTIA objectives](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [Transcript 22](../video-summaries/transcripts/22-attachment-threat-vectors-comptia-security-sy0-801-v8-2-3.txt)

## 1
A company blocks executable attachments. Which remaining file feature still warrants a policy on automation?
- A. A PDF page number in the footer
- B. An image's pixel width and height
- C. The sender's display name in mail
- D. Embedded macros in office documents

**Answer:** D
**Explanation:** Some office formats support automation. Filtering executable file extensions does not govern those features.
**Not A:** A page number is ordinary document layout. Blocking executables already covers programs; page numbers do not automate tasks.
**Not B:** Pixel size describes how large an image is. It is not an automation feature that a macro policy would control.
**Not C:** A display name is message metadata, not a file feature. Macro policy is about automation inside supported office documents.

## 2
Why should PDF readers be kept up to date?
- A. Readers process complex content and may have software flaws
- B. Updating the reader authenticates the sender
- C. Every update removes external links from files already saved
- D. An updated reader guarantees invoice accuracy

**Answer:** A
**Explanation:** Reader updates address software defects. They do not validate the business request inside the document.
**Not B:** A reader update patches the viewing software. It does not prove who sent the PDF or that the sender is trusted.
**Not C:** Updates fix the reader. They do not rewrite existing files to strip links that were already inside those documents.
**Not D:** Invoice accuracy is a business check. A current reader can still open a false invoice that looks complete.

## 3
A security team reviews a suspicious document in an isolated environment and observes unexpected external connections. What does this review provide?
- A. A guarantee that no other behavior is possible
- B. Behavioral evidence for further assessment
- C. Proof of the sender's legal identity
- D. Approval to pay the invoice

**Answer:** B
**Explanation:** A sandbox lets an authorized team observe file behavior in isolation. Its observations are evidence rather than a complete verdict.
**Not A:** A sandbox run shows what happened in that test. Malware can hide other behavior, so the result is not a full guarantee.
**Not C:** Watching a file connect out does not identify the legal sender. Sandbox evidence is about behavior, not identity proof.
**Not D:** Unexpected connections are a reason to investigate, not to pay. Payment still needs a separate business check.

## 4
A document was converted from a spreadsheet to Rich Text Format. What should a reviewer infer about the original macros?
- A. Assume every original macro will work unchanged
- B. Treat the conversion as proof of sender identity
- C. Check whether the new format still supports those macros
- D. Assume the conversion has removed all external references

**Answer:** C
**Explanation:** Document formats support different features. The conversion alone does not establish which behavior remains.
**Not A:** Formats do not all keep the same automation. A spreadsheet macro may not survive unchanged after conversion to RTF.
**Not B:** Converting a file changes format. It does not prove who created or sent the original spreadsheet.
**Not D:** Conversion does not automatically strip every outside link. A reviewer still has to check what the new file references.

## 5
An unexpected RTF document references an external template. What should the team review?
- A. Whether the original sender created the RTF in a spreadsheet program
- B. Whether the local application is the default editor for RTF
- C. Whether the file name matches the template name
- D. Whether the application may retrieve untrusted external content

**Answer:** D
**Explanation:** Template references can introduce dependencies outside the document. A reference alone does not establish that code ran.
**Not A:** How the sender first made the file does not decide the current risk. The live issue is the external template the RTF now points to.
**Not B:** Being the default RTF editor only shows which program opens the file. The team still needs to know if that program will fetch the template.
**Not C:** Matching names do not make an outside template trusted. The review is whether the app may pull untrusted content.

## 6
A supplier invoice is a PDF with no active scripts but includes a payment QR code. What still needs verification?
- A. The payment destination
- B. Whether the invoice opens in the default PDF viewer
- C. Whether the file contains a searchable text layer
- D. Whether another viewer renders the same graphic

**Answer:** A
**Explanation:** The image can encode a web address independently of document scripting. Confirm the recipient through a known channel.
**Not B:** Opening in the default viewer only shows the file displays. It does not confirm where a scanned QR payment would go.
**Not C:** A searchable text layer is about reading the PDF as text. The payment risk here is the QR code, not text search.
**Not D:** Matching graphics across viewers does not authenticate the payee. The QR destination still needs a known-channel check.
