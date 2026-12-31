# Endpoint Threat Vectors

- **Video:** [Endpoint Threat Vectors - CompTIA Security+ SY0-801 V8 - 2.3](https://www.youtube.com/watch?v=G6XFkjAYriY)
- **Channel:** Professor Messer
- **Domain / objective:** 2.0 Threats, Vulnerabilities, and Attacks / 2.3
- **Tied notes:**
  - [Endpoint Threat Vectors](../study-notes/02-threats-vulnerabilities-and-attacks/vectors/endpoint-threat-vectors.md)
  - [Threat Vectors and Sources (index)](../study-notes/02-threats-vulnerabilities-and-attacks/threat-vectors-and-sources.md)
- **Practice:** [Endpoint Threat Vectors questions](../practice-questions/26-endpoint-threat-vectors.md)

## What the video covers

Phones, tablets, laptops, and desktops are high-value endpoints. Operating systems can have unknown or unpatched flaws, and organizations also create risk with misconfiguration, weak remote-desktop passwords, and guest logins. People remain a weak link even on a fully patched system.

Trusted devices are configured so the network can recognize them. Attackers want those devices, so the person using the device must also be verified. Device certificates are created at headquarters, installed on the device, and checked when the device joins the VPN. Extra checks such as geolocation catch a laptop that was in London yesterday and appears in China today. MFA is now common on corporate logins.

When third-party malware cannot be installed, attackers use living-off-the-land tools already on the OS, such as PowerShell, PsExec, and collaboration software. Remove unused utilities. Restrict powerful tools that administrators still need.

## Exam traps

- A patched OS can still be compromised through people or misconfiguration.
- Trusted device and trusted user are separate checks.
- Device certificates are tied to the device and queried at VPN login.
- LotL means using built-in tools, not downloading a new malware package.
- Unused OS utilities should be removed; daily admin tools may need restrictions instead of deletion.
