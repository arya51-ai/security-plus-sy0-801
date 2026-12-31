# Practice: Image Threat Vectors

[Study note](../study-notes/02-threats-vulnerabilities-and-attacks/vectors/image-threat-vectors.md) · [CompTIA objectives](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [Transcript 21](../video-summaries/transcripts/21-image-threat-vectors-comptia-security-sy0-801-v8-2-3.txt) · [CISA verification guidance](../source-material/d2/cisa-phishing.txt)

## 1
A filter checks text strings but misses a destination represented only by a graphic. Which limitation does this illustrate?
- A. The file must have contained executable code
- B. The destination has already been verified
- C. Text matching may not interpret visually encoded information
- D. The browser must have blocked the graphic

**Answer:** C
**Explanation:** A text-only rule may not interpret the information in an image. A missed match does not establish that a device was affected.

## 2
A parking sign presents a QR code without a printed address. The destination is unfamiliar. What is the safest payment choice?
- A. Rely on the appearance of the sign
- B. Use the operator's independently verified payment channel
- C. Assume the phone verified the operator when it read the code
- D. Trust the destination if the page shows a parking logo

**Answer:** B
**Explanation:** A QR code represents data such as a URL. It does not authenticate the party receiving payment.

## 3
How does Scalable Vector Graphics represent a shape such as the lesson's triangle?
- A. Markup describing geometry and appearance
- B. A grid of fixed color samples only
- C. A sequence of photographic video frames
- D. A reference to a browser session

**Answer:** A
**Explanation:** SVG describes graphical elements that a viewer renders. Its visible output does not reveal every element in the document.

## 4
Why might an organization restrict active content when displaying untrusted SVG documents?
- A. SVG content is a fixed grid of pixels that viewers must decompress
- B. SVG requires a new network connection for each shape
- C. An SVG viewer must verify the document publisher before drawing it
- D. Some rendering contexts support scripts within SVG

**Answer:** D
**Explanation:** How the viewer handles the document determines whether active features are available.

## 5
What is the intended purpose of a CAPTCHA?
- A. Verify ownership of a website
- B. Distinguish human users from automated activity
- C. Approve software installation
- D. Confirm a payment recipient

**Answer:** B
**Explanation:** The test is designed to distinguish people from computers. It is not proof that a site is legitimate.

## 6
A supposed CAPTCHA asks an employee to perform unrelated operating system actions. What should the employee do?
- A. Treat it as proof of a stronger verification process
- B. Approve it if the image has familiar branding
- C. Stop and report the unexpected request
- D. Assume that it is required for all browser updates

**Answer:** C
**Explanation:** A human verification prompt should not require unrelated system changes. The unexpected request is a reason to stop.
