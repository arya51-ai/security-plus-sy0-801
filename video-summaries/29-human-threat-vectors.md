# Human Threat Vectors

- **Video:** [Human Threat Vectors - CompTIA Security+ SY0-801 V8 - 2.3](https://www.youtube.com/watch?v=tVp7ItDVY80)
- **Channel:** Professor Messer
- **Domain / objective:** 2.0 Threats, Vulnerabilities, and Attacks / 2.3
- **Tied notes:**
  - [Human Threat Vectors](../study-notes/02-threats-vulnerabilities-and-attacks/vectors/human-threat-vectors.md)
  - [Threat Vectors and Sources](../study-notes/02-threats-vulnerabilities-and-attacks/threat-vectors-and-sources.md)
- **Practice:** [Human threat vector questions](../practice-questions/29-human-threat-vectors.md)

## What the video covers

People can bypass the controls used on operating systems and networks. There are no human log files to parse, no log-correlation rules for a person, and no malware signatures that detect a human threat. Policies, ACLs, and similar controls bind computers; people do not automatically follow them.

Human threats include employees, vendors, partners, and third parties those organizations work with.

**Impersonation** is a common social-engineering move: posing as a copier repair person, food delivery, or a courier. The goal is often to get past the front-door check, because access inside is easier after that.

**Contractors** work for the organization without being employees. They may have the same data access as staff, walk through the same entrance every day, view database records, and in the worst case download data to a USB drive.

**Visitor** controls vary widely. Some sites only require a sign-in, skip ID checks, and leave a visitor alone in a conference room whose equipment usually sits on the main network. Stricter sites take the phone, check ID, require an NDA, and escort the visitor at all times.

**Biometrics** (fingerprint or face scan) can help when someone is impersonating another person, but they produce false positives and false negatives. Many organizations use biometrics with other factors in multi-factor authentication instead of as the only primary check.

A **watering hole** attack is used when the attacker cannot get through physical security or the VPN. The attacker targets people where they gather, such as a nearby cafe at lunch. The cafe may lack time or money for strong security. Malware can be placed on the cafe web server or attached to a daily specials message. Infecting everyone who visits the site or opens the message is acceptable to the attacker if a subset of those people are the target company's employees.

## Exam traps

- Human threats are hard because the usual technical detection methods do not apply.
- Impersonation often aims at the outer physical checkpoint, not at a software exploit.
- Contractors can have employee-level data access.
- Weak visitor handling can leave network-connected conference rooms unattended.
- Biometrics are not perfect; pair them with other factors.
- Watering hole: attack the gathering place when the target network itself is too hard to enter.
