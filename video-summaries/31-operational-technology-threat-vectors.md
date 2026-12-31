# Operational Technology Threat Vectors

- **Video:** [Operational Technology Threat Vectors - CompTIA Security+ SY0-801 V8 - 2.3](https://www.youtube.com/watch?v=HwVvonoWEHY)
- **Channel:** Professor Messer
- **Domain / objective:** 2.0 Threats, Vulnerabilities, and Attacks / 2.3
- **Tied notes:**
  - [Operational Technology Threat Vectors](../study-notes/02-threats-vulnerabilities-and-attacks/vectors/operational-technology-threat-vectors.md)
  - [Threat Vectors and Sources](../study-notes/02-threats-vulnerabilities-and-attacks/threat-vectors-and-sources.md)
- **Practice:** [OT threat vector questions](../practice-questions/31-operational-technology-threat-vectors.md)

## What the video covers

Operational technology (OT), also called industrial control systems (ICS), is not in every organization. It shows up in manufacturing, building equipment, and traffic management: large, hardware-centric systems that are on a network and run their own operating systems.

Vendors are often strong at building the equipment and weaker at cybersecurity, so best practices still have to be applied. Many organizations isolate the OT network from the internet, and sometimes from every other company connection. Isolation is not complete protection. A USB drive plugged into the device bypasses that design. A supply-chain attack can also hit the system during manufacturing or distribution, before it reaches the end user.

Unusual hardware and operating systems still need the usual practices: current security patches, and attention to code injection, phishing, and other concerns that apply to any system.

Impact is broader than a compromised conference-room laptop. OT devices are large, expensive, and purpose-built. Downtime can hit the organization and its customers. Medical devices and traffic-management systems can put lives at stake.

Because the scope is broader, the security scope is broader: mandated segmentation so OT is never connected to other parts of the network; extra authentication such as multi-factor authentication plus biometric tests; high-priority patching; strong backups and recovery; and a structured change-control process for daily update, maintenance, and management.

## Exam traps

- OT and ICS name the same class of systems in this lesson.
- Network isolation does not stop USB or supply-chain compromise.
- OT still needs ordinary security practices, including patches and phishing awareness.
- Downtime and safety impact are larger than for a typical office endpoint.
- Segmentation, stronger authentication, patching, backups, and change control are the named OT protections.
