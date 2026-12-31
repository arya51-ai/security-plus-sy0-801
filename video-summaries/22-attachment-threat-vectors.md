# Attachment Threat Vectors

- **Video:** [Attachment Threat Vectors - CompTIA Security+ SY0-801 V8 - 2.3](https://www.youtube.com/watch?v=rUrvTQ7sL0Q)
- **Channel:** Professor Messer
- **Domain / objective:** 2.0 Threats, Vulnerabilities, and Attacks / 2.3
- **Tied notes:**
  - [Attachment Threat Vectors](../study-notes/02-threats-vulnerabilities-and-attacks/vectors/attachment-threat-vectors.md)
  - [Threat Vectors and Sources (index)](../study-notes/02-threats-vulnerabilities-and-attacks/threat-vectors-and-sources.md)
- **Practice:** [Attachment Threat Vectors questions](../practice-questions/22-attachment-threat-vectors.md)

## What the video covers

Attackers send attachments that look legitimate and hope the user opens them. Email clients often strip executables, so the payload moves into macros and scripts: JavaScript, PowerShell, VBScript, and similar automation. The same files arrive through SMS, Slack, Discord, and websites.

PDF is a container. A tax-themed PDF in the lesson was flagged by at least four VirusTotal scanners and showed JavaScript, outbound connections, process injection, stealth, and credential dumping. An HTML voicemail attachment was flagged by 13 scanners and contained embedded JavaScript plus outbound traffic. RTF can carry macros from the original document and templates that download from a malicious URL. A PDF can also hide a QR code or a PowerShell script behind an invoice lure. PDF readers need current patches.

## Exam traps

- Executables are often blocked; macros and scripts are the workaround.
- PDF, HTML, and RTF can all carry active content.
- RTF macros can survive a save into another application.
- A QR code inside a PDF is not malware by itself; the URL can still deliver malware.
- Keep PDF readers patched, not only the operating system.
