# Remote Access Threat Vectors

- **Video:** [Remote Access Threat Vectors - CompTIA Security+ SY0-801 V8 - 2.3](https://www.youtube.com/watch?v=P7EZIszP2Vs)
- **Channel:** Professor Messer
- **Domain / objective:** 2.0 Threats, Vulnerabilities, and Attacks / 2.3
- **Tied notes:**
  - [Remote Access Threat Vectors](../study-notes/02-threats-vulnerabilities-and-attacks/vectors/remote-access-threat-vectors.md)
  - [Threat Vectors and Sources (index)](../study-notes/02-threats-vulnerabilities-and-attacks/threat-vectors-and-sources.md)
- **Practice:** [Remote Access Threat Vectors questions](../practice-questions/25-remote-access-threat-vectors.md)

## What the video covers

Remote desktop lets an operator see and control a distant machine. Microsoft uses RDP; macOS and Linux often use VNC over RFB. Attackers scan for open remote-desktop ports. Microsoft Remote Desktop Service uses port 3389 by default. Many deployments still rely on a username and password, and password reuse makes that easy to abuse. A successful login gives full control as that user.

A VPN encrypts traffic across a public network. The corporate receiver is often a concentrator: hardware, built into a next-generation firewall, or software on a server. Hardware scales further. VPN clients must be patched. Stolen VPN passwords still work unless MFA is required. An attacker may use internal systems after connecting, for example sending spam through corporate email so it is delivered.

## Exam traps

- RDP default port is 3389.
- VNC uses RFB.
- Remote desktop access equals the user's full desktop rights.
- VPN encryption does not fix stolen passwords or unpatched clients.
- Concentrator is the VPN termination point, not the remote laptop.
- MFA on VPN blocks an attacker who only has the password.
