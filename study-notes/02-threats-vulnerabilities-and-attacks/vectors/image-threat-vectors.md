# Image Threat Vectors

**Domain:** 2.0 Threats, Vulnerabilities, and Attacks (24%)  
**Objective:** 2.3 Describe threat vectors and sources

[Threat Vectors and Sources](../threat-vectors-and-sources.md) · [Video summary](../../../video-summaries/21-image-threat-vectors.md) · [Practice](../../../practice-questions/21-image-threat-vectors.md) · [Source video](https://www.youtube.com/watch?v=iMvuT2aBTR0)

**Local sources:** [Transcript 21](../../../video-summaries/transcripts/21-image-threat-vectors-comptia-security-sy0-801-v8-2-3.txt) · [CompTIA 2.3](../../../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [CISA verification guidance](../../../source-material/d2/cisa-phishing.txt)

An **image-based vector** involves information or active content represented by a graphic. Text-only inspection may miss information encoded visually. How the viewer processes the file matters too.

## Quick response (QR) codes

A QR code encodes data such as a web address. On the lesson's parking sign, drivers have no printed URL for comparison. If the destination looks unfamiliar, use the parking operator's known payment channel instead.

## Embedded content in SVG

**Scalable Vector Graphics (SVG)** describes shapes using markup rather than a grid of pixels. The lesson's green triangle illustrates that what you see may be only part of the document. Some rendering contexts support scripts; others restrict them. Use approved viewers and restrict active content where unnecessary.

## CAPTCHA

**CAPTCHA** stands for Completely Automated Public Turing test to tell Computers and Humans Apart. Its purpose is to distinguish human users from automation. A supposed verification screen that asks for unrelated system actions is a warning sign. Stop and report it.

## Exam traps

- A QR code can direct you to a site without verifying who owns it. Scanning does not by itself prove a device was compromised.
- A graphic inside a [PDF](attachment-threat-vectors.md) is image-based even though the file arrived as an attachment.
