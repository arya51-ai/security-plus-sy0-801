# Physical Attacks

**Domain:** 2.0 Threats, Vulnerabilities, and Attacks (24%)
**Objective:** 2.5 Analyze indicators of malicious activity

**Physical attacks** involve a person, place or physical device. First identify what was compromised: permission to enter, information visible to another person, payment card data or a physical barrier.

## Four clues to separate

| Term | Meaning | Strong evidence | Control matched to the risk |
| --- | --- | --- | --- |
| Tailgating | An unauthorized person follows an authorized entrant through a controlled opening. | Two entrants on video, one accepted badge and no authorized escort. | Individually verified entry, a monitored access vestibule and a visitor procedure. |
| Shoulder surfing | Someone observes private information displayed or entered by another person. | A witness sees a bystander reading a confidential screen. | Reorient displays, mask sensitive fields and shield keypad entry. |
| Skimming | Unauthorized capture of card data at a reader. | A payment provider confirms a reader was altered to copy card data. | Take the suspect terminal out of use under policy and notify the operator. Shielding a PIN alone does not protect card data. |
| Forced entry | Someone physically defeats a barrier to gain entry. | Broken lock and door frame, a door alarm and unauthorized entry on video. | Physical barriers and locks resist entry. Contacts, alarms and surveillance help detect and document it. |

## Example: the loading dock

At 08:14 a badge opens the secure door. Video shows a technician and a second person entering. There is no damage. Security checks visitor registration and escort authorization before calling it tailgating. The badge proves a credential was accepted, not that everyone shown had permission.

At 08:40 a different door reports a forced-open alarm. Maintenance had approval to replace its lock at 08:30. Verify the work order and video. The alarm describes a sensor state, not the person's intent.

## Choose the control by its job

1. **Prevent entry:** require each person to be authorized. An access vestibule is a controlled intermediate space; it helps when passage is limited and entry is verified.
2. **Detect entry:** door contacts and motion or glass-break sensors alert security. A recorded camera view can establish how many people passed.
3. **Reconstruct events:** align badge events, visitor records, work orders and video by location and time. Preserve original records under incident procedures.

For suspected card compromise, stop using the affected reader, report the concern through a known channel and check for unauthorized transactions. A fraudulent charge alone does not identify the terminal or prove skimming.

## Exam traps

- A person claiming to be a technician is **impersonation**. Following someone through a door without separate approval is **tailgating**. Both can occur in the same story.
- A camera records or deters. A controlled doorway directly restricts passage.
- A person seeing a PIN is an observation problem. A reader copying card data is a device problem.
- The lesson groups piggybacking and tailgating together. Do not make consent the sole deciding clue unless the question explicitly defines a distinction.

**Memory cue:** Follow → tailgating. Watch → shoulder surfing. Reader → skimming. Broken barrier → forced entry.

Related: [Physical vectors](vectors/physical-threat-vectors.md) · [Social engineering](social-engineering.md) · [Security controls](../01-general-security-concepts/security-controls.md) · [Practice](../../practice-questions/d2-physical-attacks.md)

## Sources

- [CompTIA objectives](../../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) — 2.5, physical attacks.
- [Physical vectors](../../video-summaries/transcripts/32-physical-threat-vectors-comptia-security-sy0-801-v8-2-3.txt) — locks, vestibules, tailgating and badges; [Human vectors](../../video-summaries/transcripts/29-human-threat-vectors-comptia-security-sy0-801-v8-2-3.txt) — visitors and escorts.
- [NIST SP 800-53 Rev. 5](../../source-material/d2/nist-controls.txt) — PDF pp. 74, 170, 209–211, display exposure, vestibules and intrusion alarms.
- [USDA SNAP alerts](../../source-material/d2/usda-skim.txt) — October 2022 card skimming alert; [USDA prevention](../../source-material/d2/usda-skimming.txt) — keypad and transaction precautions.
- [NIST SP 800-61 Rev. 3](../../source-material/text/NIST.SP.800-61r3_Incident_Response.txt) — DE.CM-02, DE.AE-03 and RS.AN, physical monitoring and evidence.
