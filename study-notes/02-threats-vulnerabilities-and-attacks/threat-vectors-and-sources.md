# Threat Vectors and Sources

**Domain:** 2.0 Threats, Vulnerabilities, and Attacks (24%)
**Objective:** 2.3 Describe threat vectors and sources

A **threat vector** (also called an **attack vector**) is the path an attacker uses to gain access to a system. Objective 2.3 groups those paths by source: who or what carries the attack in.

## The fifteen paths, one at a time

Open any path for a short deep dive, then try its questions.

| Path | Deep dive | Practice |
| --- | --- | --- |
| Advanced persistent threats | [Read](vectors/advanced-persistent-threats.md) | [Questions](../../practice-questions/19-advanced-persistent-threats.md) |
| Message threat vectors | [Read](vectors/message-threat-vectors.md) | [Questions](../../practice-questions/20-message-threat-vectors.md) |
| Image threat vectors | [Read](vectors/image-threat-vectors.md) | [Questions](../../practice-questions/21-image-threat-vectors.md) |
| Attachment threat vectors | [Read](vectors/attachment-threat-vectors.md) | [Questions](../../practice-questions/22-attachment-threat-vectors.md) |
| Browser threat vectors | [Read](vectors/browser-threat-vectors.md) | [Questions](../../practice-questions/23-browser-threat-vectors.md) |
| Network threat vectors | [Read](vectors/network-threat-vectors.md) | [Questions](../../practice-questions/24-network-threat-vectors.md) |
| Remote access threat vectors | [Read](vectors/remote-access-threat-vectors.md) | [Questions](../../practice-questions/25-remote-access-threat-vectors.md) |
| Endpoint threat vectors | [Read](vectors/endpoint-threat-vectors.md) | [Questions](../../practice-questions/26-endpoint-threat-vectors.md) |
| Supply chain threat vectors | [Read](vectors/supply-chain-threat-vectors.md) | [Questions](../../practice-questions/27-supply-chain-threat-vectors.md) |
| External media threat vectors | [Read](vectors/external-media-threat-vectors.md) | [Questions](../../practice-questions/28-external-media-threat-vectors.md) |
| Human threat vectors | [Read](vectors/human-threat-vectors.md) | [Questions](../../practice-questions/29-human-threat-vectors.md) |
| IoT threat vectors | [Read](vectors/iot-threat-vectors.md) | [Questions](../../practice-questions/30-iot-threat-vectors.md) |
| Operational technology threat vectors | [Read](vectors/operational-technology-threat-vectors.md) | [Questions](../../practice-questions/31-operational-technology-threat-vectors.md) |
| Physical threat vectors | [Read](vectors/physical-threat-vectors.md) | [Questions](../../practice-questions/32-physical-threat-vectors.md) |
| Signal threat vectors | [Read](vectors/signal-threat-vectors.md) | [Questions](../../practice-questions/33-signal-threat-vectors.md) |

## Combined summary

**APT.** An advanced persistent threat pursues sustained objectives, often with state support. **Dwell time** is the interval between initial compromise and detection. An APT describes a persistent threat, not a particular delivery channel.

**Messages.** Email, SMS, RCS, instant messaging, and collaboration tools (Teams, Basecamp, Discord) deliver phishing links, fake logins, and malware. RCS is modern texting with audio, video, and other media.

**Images.** A quick response (QR) code may point to an untrusted destination. An SVG image may contain active content. Treat a CAPTCHA asking for actions outside normal verification as suspicious and report it.

**Attachments.** Embedded macros in office documents, rich text format (RTF) files and portable document format (PDF) files all need handling policies. Keep readers patched. Do not assume that every document format supports the same active features.

**Browser.** Extensions, JavaScript and password-manager add-ons operate inside a sensitive environment. Protect cookies and session tokens as authentication state. Limit extensions to approved software.

**Network.** Switches, routers and load balancers have software and administrative settings. Patch infrastructure devices, hypervisors, container platforms and guest software. Protect session keys used for communications and limit administrative rights.

**Remote access.** Remote desktop gives full control of the user's session. RDP defaults to port **3389**. VNC uses **RFB**. VPNs encrypt a tunnel; the corporate receiver is often a **concentrator**. Patch VPN clients and add MFA.

**Endpoints.** Phones, tablets, workstations and servers need managed settings and updates. A **trusted device** may present a device certificate; still verify the person. **Living off the land** describes misuse of legitimate tools. Compare built-in tool activity with approved tasks before drawing conclusions.

**Supply chain.** Third-party suppliers, logistics providers, managed service providers (MSPs) and software as a service (SaaS) providers all affect customer security. An MSP manages systems on behalf of customers; a SaaS provider delivers a hosted application. An incident at a shared provider can affect multiple clients.

**External media.** USB and other removable media reach the endpoint directly, can cross an air gap, and can act as a keyboard. Workstation DLP is the control used to allow or block USB tasks.

**Human.** Verify claimed identities and limit contractor and visitor access. Biometric matching can accept the wrong person or reject the right one. A **watering hole** involves a trusted place or site regularly used by a group. The group's routine is the clue.

**IoT.** Connected sensors, cameras and printers need firmware and access controls even when nobody treats them as computers.

**OT.** Industrial control systems are hardware-centric; isolation does not stop USB or supply-chain paths.

**Physical.** Locks, keys, access vestibules, and access passes are the path from the physical world to systems.

**Signal.** Bluetooth, Wi-Fi, cellular, RFID and near-field communication (NFC) use radio frequency (RF) signals. Short range is not a substitute for protecting the data.

## Example: which layer is the question asking about?

A contractor reports a suspicious invoice in a collaboration app. The invoice is a PDF containing a QR code. The **delivery channel** is message-based, the **file** is attachment-based, and the **embedded link carrier** is image-based. The contractor is the reporter, not necessarily the source. Choose the layer named in the question.

## Exam traps

- A contractor's presence does not make every incident a supply-chain event. Look for a dependency on a provider, product or distribution process.
- Remote desktop shares a desktop; a VPN protects a network connection. They can coexist.
- A camera recording a hallway is an IoT endpoint. A controller governing a production process is OT. A visitor entering that hallway without authorization is a physical access issue.
- A browser cookie may represent signed-in state. A network session key protects communication. Neither is the user's identity by itself.

**Memory cue:** Actor = who. Vector = route. Weakness = why it worked. Indicator = what you observed.

Related: [Actors](threat-actors-and-motivations.md) · [Attack surfaces](vulnerabilities-and-attack-surfaces.md) · [Indicators](indicators-of-compromise.md)

## Sources

- [CompTIA objectives](../../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) — 2.3, both columns.
- [19 APT](../../video-summaries/transcripts/19-advanced-persistent-threats-comptia-security-sy0-801-v8-2-3.txt) — dwell time; [20 Messages](../../video-summaries/transcripts/20-message-threat-vectors-comptia-security-sy0-801-v8-2-3.txt) — SMS, RCS and collaboration.
- [21 Images](../../video-summaries/transcripts/21-image-threat-vectors-comptia-security-sy0-801-v8-2-3.txt) — QR and CAPTCHA; [22 Attachments](../../video-summaries/transcripts/22-attachment-threat-vectors-comptia-security-sy0-801-v8-2-3.txt) — document types; [23 Browser](../../video-summaries/transcripts/23-browser-threat-vectors-comptia-security-sy0-801-v8-2-3.txt) — extensions and cookies.
- [24 Network](../../video-summaries/transcripts/24-network-threat-vectors-comptia-security-sy0-801-v8-2-3.txt) — infrastructure and keys; [25 Remote access](../../video-summaries/transcripts/25-remote-access-threat-vectors-comptia-security-sy0-801-v8-2-3.txt) — RDP, VNC and VPN; [26 Endpoints](../../video-summaries/transcripts/26-endpoint-threat-vectors-comptia-security-sy0-801-v8-2-3.txt) — trusted devices and tools.
- [27 Supply chain](../../video-summaries/transcripts/27-supply-chain-threat-vectors-comptia-security-sy0-801-v8-2-3.txt) — providers; [28 Media](../../video-summaries/transcripts/28-external-media-threat-vectors-comptia-security-sy0-801-v8-2-3.txt) — USB and DLP; [29 Human](../../video-summaries/transcripts/29-human-threat-vectors-comptia-security-sy0-801-v8-2-3.txt) — visitors, biometrics and watering holes.
- [30 IoT](../../video-summaries/transcripts/30-iot-threat-vectors-comptia-security-sy0-801-v8-2-3.txt) — sensors; [31 OT](../../video-summaries/transcripts/31-operational-technology-threat-vectors-comptia-security-sy0-801-v8-2-3.txt) — industrial controls; [32 Physical](../../video-summaries/transcripts/32-physical-threat-vectors-comptia-security-sy0-801-v8-2-3.txt) — vestibules; [33 Signal](../../video-summaries/transcripts/33-signal-threat-vectors-comptia-security-sy0-801-v8-2-3.txt) — wireless communications.
