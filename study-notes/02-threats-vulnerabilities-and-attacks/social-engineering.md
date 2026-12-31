# Social Engineering

**Domain:** 2.0 Threats, Vulnerabilities, and Attacks (24%)
**Objective:** 2.5 Analyze indicators of malicious activity

**Social engineering** is manipulation of a person's trust or judgment to obtain information, access or an action. The person might be asked to approve a payment, change a record or admit a visitor. No malicious software needs to be present.

## Which channel carried the request?

| Label | Deciding clue | Example |
| --- | --- | --- |
| Phishing | A deceptive message or site seeks information or action. This is also the umbrella term. | A generic account warning reaches an entire mailing list. |
| Smishing | The request arrives by SMS/text. | A parcel message on a phone requests an unexpected delivery fee. |
| Vishing | The persuasion takes place by voice. | A caller claiming to be technical support demands an immediate decision. |
| Quishing | A QR code is the central lure. | A posted payment code leads to an unrelated sign-in page. |

The device does not decide the label. Reading an email on a phone is still email. A text directing someone to a call may involve two channels. Answer for the stage the stem describes.

## Who was selected?

**Spear phishing** is tailored to an individual, team or organization. A message referring to a particular project, team and contract renewal suggests targeting.

**Whaling** is targeted phishing aimed at a high-value senior decision-maker. A fraudulent message *to* a CFO because of spending authority fits. An email *claiming to be from* the CFO and sent to a junior employee establishes impersonation, not necessarily whaling.

## Whose identity is being claimed?

- **Impersonation** means pretending to be another person or trusted organization. A visitor claiming to be a repair technician is an example even without electronic communication.
- **Deepfake** means realistic synthetic or manipulated media representing a person or event. A fabricated voice recording can support impersonation. A familiar voice or a convincing video is not independent authorization.

## Example: payroll change before closing

Payroll receives a message referencing a real employee and a voice recording that sounds like the director. It requests a payment change before the bank closes and tells staff to skip normal review.

1. Pause the change. Urgency, a sensitive request and a demand to ignore procedure together justify verification.
2. Contact the director using the internal directory or another independently established route. A reply or a number supplied in the request is not independent.
3. Use the normal approval process, including a second approver where required. Report the suspicious communication through the approved channel.
4. If data was disclosed or a payment authorized, report what happened promptly so incident responders can assess impact.

The tailored request supports spear phishing. The claimed identity supports impersonation. Only evidence that the media was synthesized or manipulated supports a deepfake finding.

## Exam traps

- Good grammar and an accurate company logo do not authenticate a request. Poor grammar is a clue, not a requirement.
- An executive's name in a signature does not identify the **target**.
- Caller ID and the sound of a voice are different clues. Neither proves the caller's authority.
- If asked for the safest **next action**, choose independent verification or reporting over diagnosing the exact subtype.

**Memory cue:** How delivered? Who targeted? Who imitated? What action requested?

Related: [Human vectors](vectors/human-threat-vectors.md) · [Physical attacks](physical-attacks.md) · [AI threats](ai-threats-and-vulnerabilities.md) · [Practice](../../practice-questions/d2-social-engineering.md)

## Sources

- [CompTIA objectives](../../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) — 2.5, social engineering attacks across both columns.
- [Canadian Centre for Cyber Security](../../source-material/d2/ca-social.txt) — spear phishing, whaling, smishing and vishing; [NIST glossary](../../source-material/d2/nist-glossary-context.txt) — phishing.
- [Message vectors](../../video-summaries/transcripts/20-message-threat-vectors-comptia-security-sy0-801-v8-2-3.txt) — texts and collaboration; [Image vectors](../../video-summaries/transcripts/21-image-threat-vectors-comptia-security-sy0-801-v8-2-3.txt) — QR codes; [Human vectors](../../video-summaries/transcripts/29-human-threat-vectors-comptia-security-sy0-801-v8-2-3.txt) — repair-person impersonation.
- [CISA](../../source-material/d2/cisa-phishing.txt) — independent verification and reporting; [Recognize and report](../../source-material/d2/cisa-social.txt) — urgency and suspicious links; [NCSC](../../source-material/d2/uk-phishing.txt) — layered protection.
- [NIST AI 600-1](../../source-material/d2/nist-genai.txt) — PDF p. 14, deepfakes; [NIST controls](../../source-material/d2/nist-controls.txt) — PDF p. 50, dual authorization.
