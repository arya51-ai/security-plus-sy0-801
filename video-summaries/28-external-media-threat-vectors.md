# External Media Threat Vectors

- **Video:** [External Media Threat Vectors - CompTIA Security+ SY0-801 V8 - 2.3](https://www.youtube.com/watch?v=YA4Fad6eCzs)
- **Channel:** Professor Messer
- **Domain / objective:** 2.0 Threats, Vulnerabilities, and Attacks / 2.3
- **Tied notes:**
  - [External Media Threat Vectors](../study-notes/02-threats-vulnerabilities-and-attacks/vectors/external-media-threat-vectors.md)
  - [Threat Vectors and Sources](../study-notes/02-threats-vulnerabilities-and-attacks/threat-vectors-and-sources.md)
- **Practice:** [External media questions](../practice-questions/28-external-media-threat-vectors.md)

## What the video covers

Firewalls, intrusion prevention, and VPNs do not stop a USB device that is plugged straight into a computer. External media keeps shrinking while capacity grows, so a small drive can hold a large copy of internal data.

Devices in this category include USB flash drives, USB-attached hard drives and SSDs, SD and microSD flash media, and mobile phones used as USB storage.

A drive that already contains malware can reach an air-gapped network: drives are left on campus, someone plugs one in, and the malware can spread across the private network. Some USB devices can also act as a keyboard, open a Windows console, and type commands with no one touching the real keyboard.

Copying files onto a drive and walking out bypasses internet-facing monitoring. Organizations typically put data loss prevention (DLP) software on the workstation so administrators can allow or block USB tasks.

The U.S. Department of Defense case: in November 2008 a single USB plug-in spread the worm Agent.btz through the DoD network. Removable flash media and storage devices were banned. DLP agents were later installed on each operating system to block copying to or from USB drives. The ban was lifted around February 2010, with new USB and data-transfer policies.

## Exam traps

- External media can bypass perimeter tools because the path is local, not through the firewall.
- Air-gapped networks are still reachable if someone plugs in infected media.
- A USB device that enumerates as a keyboard is a media threat, not a normal storage-only risk.
- USB exfiltration may never appear as internet traffic.
- Workstation DLP is the control highlighted for USB copy and malware risk.
- Agent.btz (DoD, November 2008) is the named example of malware spread by one USB device.
