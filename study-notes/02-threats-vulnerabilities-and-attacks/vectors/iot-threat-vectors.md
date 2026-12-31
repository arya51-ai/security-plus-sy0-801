# IoT Threat Vectors

**Domain:** 2.0 Threats, Vulnerabilities, and Attacks (24%)  
**Objective:** 2.3 Describe threat vectors and sources

[Threat Vectors and Sources](../threat-vectors-and-sources.md) · [Video summary](../../../video-summaries/30-iot-threat-vectors.md) · [Practice](../../../practice-questions/30-iot-threat-vectors.md) · [Source video](https://www.youtube.com/watch?v=AJzFzAB6QWc)

**Local sources:** [Transcript 30](../../../video-summaries/transcripts/30-iot-threat-vectors-comptia-security-sy0-801-v8-2-3.txt) · [CompTIA 2.3](../../../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt)

The **Internet of Things (IoT)** includes connected devices with a specific purpose, such as cameras, printers, video doorbells, health monitors and temperature or lighting sensors.

## What needs protection?

A camera may expose private images, a connected door lock affects physical access, and a printer that exhausts its supplies can leave staff without a working print service. The last example concerns **availability**.

## Deploy and maintain

1. Check the manufacturer's update support. Maintain both device firmware and any companion app used to manage it.
2. Replace or disable factory-default access before deployment. Limit administration to authorized users.
3. Place devices on a separate segment such as a VLAN and enforce rules allowing only required communication.
4. Verify that sensitive traffic is encrypted. Encryption is one control, not a complete assessment of the device.

**Example:** A building sensor needs a connection to its controller. That does not justify access to payroll systems or unrestricted internet service.

## Exam traps

- A VLAN separates traffic logically. Access rules determine what can cross between networks.
- A connected sensor can also be part of [OT](operational-technology-threat-vectors.md) when it supports a physical process. Read the purpose in the scenario.
