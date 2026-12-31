# Physical Threat Vectors

- **Video:** [Physical Threat Vectors - CompTIA Security+ SY0-801 V8 - 2.3](https://www.youtube.com/watch?v=JLetBAEmaCA)
- **Channel:** Professor Messer
- **Domain / objective:** 2.0 Threats, Vulnerabilities, and Attacks / 2.3
- **Tied notes:**
  - [Physical Threat Vectors](../study-notes/02-threats-vulnerabilities-and-attacks/vectors/physical-threat-vectors.md)
  - [Threat Vectors and Sources](../study-notes/02-threats-vulnerabilities-and-attacks/threat-vectors-and-sources.md)
- **Practice:** [Physical threat vector questions](../practice-questions/32-physical-threat-vectors.md)

## What the video covers

Physical security targets door locks, front desks, and security guards. The attacker tries to get through the physical world in order to reach the digital world. That usually takes research, social engineering, and some technical skill.

Locks are often described as keeping honest people out. Door locks are a first step. Many sites still use physical locks as well as electronic locks because electronic locks cost more. Physical keys are often kept in cabinets managed by security staff; checkout may require ID or collateral so the key comes back.

Electronic locks have their own issues. A motion detector on the inside of a door can unlock it for people leaving; if that detector can be triggered from the outside, the door opens. A PIN-only lock fails if one person gives out the PIN.

An **access vestibule** is a check-in room outside the main space, often used at companies and data centers. With no guard, **tailgating** or **piggybacking** can let more than one person through one open door. Some sites install a doorway that admits only one person at a time. Identity still has to be verified, even if someone claims to be the CEO, especially at a data center with expensive equipment.

A pulled **fire alarm** often unlocks doors so people can exit quickly. That also lets an attacker enter quickly. Alarms are loud, and cameras often make it possible to find who pulled the alarm.

A vestibule example uses a PIN, a badge scan, and a fingerprint reader. After those checks the inner vestibule door unlocks. Staff inside still verify identity and authorization before opening the next door.

Access cards, key fobs, and phone NFC passes are convenient and stealable. **RFID cloning** copies a badge by getting close to it, for example on a crowded train. A card left on a desk or in a purse can be taken and used. A posted guard does not stop someone from jumping a gate. Technical security still needs physical security.

## Exam traps

- Physical controls exist to protect digital assets, not only buildings.
- Electronic locks are not automatically safer than physical locks.
- Inside motion sensors and PIN-only doors are named electronic-lock weaknesses.
- Vestibules without one-person control invite tailgating or piggybacking.
- Fire alarms can unlock doors for attackers as well as evacuees.
- RFID cloning needs proximity; lost or unattended cards are a separate theft risk.
