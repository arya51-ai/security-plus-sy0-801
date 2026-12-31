# Image Threat Vectors

- **Video:** [Image Threat Vectors - CompTIA Security+ SY0-801 V8 - 2.3](https://www.youtube.com/watch?v=iMvuT2aBTR0)
- **Channel:** Professor Messer
- **Domain / objective:** 2.0 Threats, Vulnerabilities, and Attacks / 2.3
- **Tied notes:**
  - [Image Threat Vectors](../study-notes/02-threats-vulnerabilities-and-attacks/vectors/image-threat-vectors.md)
  - [Threat Vectors and Sources (index)](../study-notes/02-threats-vulnerabilities-and-attacks/threat-vectors-and-sources.md)
- **Practice:** [Image Threat Vectors questions](../practice-questions/21-image-threat-vectors.md)

## What the video covers

IPS signatures are mostly text. Image threats are harder to identify. Images viewed in a browser need input validation so a malicious image cannot manipulate local software.

QR codes send people to a site with no typing. An attacker can take over the real destination or replace the printed code. A parking sign that shows only a QR code is an easy sticker-swap target.

SVG (scalable vector graphics) is a coded description of an image, often looking like XML. That code can embed JavaScript and produce a cross-site scripting attack. Browsers may validate SVG; some environments disable SVG processing.

A CAPTCHA is the Completely Automated Public Turing test to tell Computers and Humans Apart. A fake "I'm not a robot" page can copy data to the clipboard, then walk the user through Windows Run, paste, Enter, and Verify. That ClickFix pattern makes the user infect their own machine.

## Exam traps

- QR codes are a redirect vector. The code itself is the lure; the destination or a swapped sticker is the attack.
- Replacing a QR code can be easier than hacking the original website.
- SVG is code, not a bitmap, and can carry JavaScript.
- CAPTCHA expands to Completely Automated Public Turing test to tell Computers and Humans Apart.
- ClickFix relies on the user running the payload, which bypasses controls that block automatic execution.
