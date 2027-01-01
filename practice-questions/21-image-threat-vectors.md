# Practice: Image Threat Vectors

[Study note](../study-notes/02-threats-vulnerabilities-and-attacks/vectors/image-threat-vectors.md) · [CompTIA objectives](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [Transcript 21](../video-summaries/transcripts/21-image-threat-vectors-comptia-security-sy0-801-v8-2-3.txt) · [CISA verification guidance](../source-material/d2/cisa-phishing.txt)

## 1
A filter checks text strings but misses a destination represented only by a graphic. Which limitation does this illustrate?
- A. The file must have contained executable code
- B. The destination has already been verified
- C. Text matching may miss data shown in a graphic
- D. The browser must have blocked the graphic

**Answer:** C
**Explanation:** A text-only rule may not interpret the information in an image. A missed match does not establish that a device was affected.
**Not A:** A missed text match does not prove the file held executable code. A graphic can hide a destination without running any program.
**Not B:** The filter missed the destination, so nothing here shows it was verified. A miss is a gap in inspection, not a completed check.
**Not D:** The scenario says the filter missed the graphic, not that the browser blocked it. Blocking would have stopped the image from being shown.

## 2
A parking sign presents a QR code without a printed address. The destination is unfamiliar. What is the safest payment choice?
- A. Rely on the appearance of the sign
- B. Use the operator's independently verified payment channel
- C. Assume the phone verified the operator when it read the code
- D. Trust the destination if the page shows a parking logo

**Answer:** B
**Explanation:** A QR code represents data such as a URL. It does not authenticate the party receiving payment.
**Not A:** A sign can be swapped or covered with a fake code. Looking official does not prove who will receive the payment.
**Not C:** Reading a QR code only decodes the stored data, often a URL. The phone does not confirm who owns that destination.
**Not D:** A parking logo is easy to copy onto a fake page. Branding does not authenticate the party asking for payment.

## 3
How does Scalable Vector Graphics represent a shape such as a triangle?
- A. Markup describing geometry and appearance
- B. A grid of fixed color samples only
- C. A sequence of photographic video frames
- D. A reference to a browser session

**Answer:** A
**Explanation:** SVG describes graphical elements that a viewer renders. Its visible output does not reveal every element in the document.
**Not B:** A grid of color samples is a raster image such as a photo. SVG uses markup for shapes, not a fixed pixel grid.
**Not C:** Video is a sequence of frames over time. SVG describes still graphical elements that a viewer draws.
**Not D:** A browser session tracks signed-in state for a site. SVG is a graphics document, not a session record.

## 4
Why might an organization restrict active content when displaying untrusted SVG documents?
- A. SVG content is a fixed grid of pixels that viewers must decompress
- B. SVG requires a new network connection for each shape
- C. An SVG viewer must verify the document publisher before drawing it
- D. Some rendering contexts support scripts within SVG

**Answer:** D
**Explanation:** How the viewer handles the document determines whether active features are available.
**Not A:** SVG is markup that describes shapes, not a compressed pixel grid. The risk here is active content, not decompression.
**Not B:** Drawing shapes does not require a new network connection for each one. The concern is scripts the viewer may run.
**Not C:** Viewers typically draw SVG without first proving who published it. Restriction is about scripts, not a required publisher check.

## 5
What is the intended purpose of a CAPTCHA?
- A. Verify that the website owner is genuine
- B. Tell people apart from automated activity
- C. Approve a requested software installation
- D. Confirm the identity of a payment recipient

**Answer:** B
**Explanation:** The test is designed to distinguish people from computers. It is not proof that a site is legitimate.
**Not A:** A CAPTCHA tests whether a visitor looks human. It does not prove who owns the website showing the test.
**Not C:** Software installation approval is a separate control. A CAPTCHA does not decide whether a program may be installed.
**Not D:** Payment recipient checks confirm who will be paid. A CAPTCHA only tries to tell people from automated traffic.

## 6
A supposed CAPTCHA asks an employee to perform unrelated operating system actions. What should the employee do?
- A. Treat it as proof of a stronger verification process
- B. Approve it if the image has familiar branding
- C. Stop and report the unexpected request
- D. Assume that it is required for all browser updates

**Answer:** C
**Explanation:** A human verification prompt should not require unrelated system changes. The unexpected request is a reason to stop.
**Not A:** A real CAPTCHA asks you to prove you are human, not to change the operating system. Extra system steps are a warning, not stronger proof.
**Not B:** Familiar branding can be copied onto a fake prompt. The image looking known does not make unrelated OS actions safe.
**Not D:** Browser updates do not require a CAPTCHA that asks for unrelated system actions. Treat that request as unexpected and stop.
