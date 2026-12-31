# Signal Threat Vectors

**Domain:** 2.0 Threats, Vulnerabilities, and Attacks (24%)  
**Objective:** 2.3 Describe threat vectors and sources

[Threat Vectors and Sources](../threat-vectors-and-sources.md) · [Video summary](../../../video-summaries/33-signal-threat-vectors.md) · [Practice](../../../practice-questions/33-signal-threat-vectors.md) · [Source video](https://www.youtube.com/watch?v=MMM9mazuNPg)

**Local sources:** [Transcript 33](../../../video-summaries/transcripts/33-signal-threat-vectors-comptia-security-sy0-801-v8-2-3.txt) · [CompTIA 2.3](../../../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt)

**Signal-based vectors** involve wireless communication. Bluetooth, Wi-Fi, cellular networks, radio frequency identification (RFID) and near-field communication (NFC) all use radio frequency (RF) signals.

## Bluetooth and availability

Bluetooth connects nearby peripherals such as headphones and speakers. Limit pairing mode to when it is needed and approve only expected devices. Radio interference can interrupt a connection even if its contents are encrypted. A dropped connection alone does not establish intent.

## Wi-Fi and confidentiality

A familiar access point name does not authenticate its operator. Verify the network and use application-layer protection such as HTTPS for sensitive communication. Wi-Fi encryption protects a wireless link; it does not cover the whole route to a remote service.

## NFC and trust

NFC is designed for close-range exchanges such as a contactless tap. A tag can contain a web address. If a tag presents an unexpected destination, use a known channel instead.

## Exam traps

- Short range does not establish who controls a tag. A [QR code](image-threat-vectors.md) presents a similar destination decision through a different medium.
- Lost connectivity is an availability issue. Unintended disclosure is a confidentiality issue.
