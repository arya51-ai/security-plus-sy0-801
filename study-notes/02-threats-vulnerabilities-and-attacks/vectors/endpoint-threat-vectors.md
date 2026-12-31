# Endpoint Threat Vectors

**Domain:** 2.0 Threats, Vulnerabilities, and Attacks (24%)  
**Objective:** 2.3 Describe threat vectors and sources

[Threat Vectors and Sources](../threat-vectors-and-sources.md) · [Video summary](../../../video-summaries/26-endpoint-threat-vectors.md) · [Practice](../../../practice-questions/26-endpoint-threat-vectors.md) · [Source video](https://www.youtube.com/watch?v=G6XFkjAYriY)

**Local sources:** [Transcript 26](../../../video-summaries/transcripts/26-endpoint-threat-vectors-comptia-security-sy0-801-v8-2-3.txt) · [CompTIA 2.3](../../../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [NIST SP 800-207](../../../source-material/text/NIST.SP.800-207_Zero_Trust.txt)

**Endpoints** include phones, tablets, laptops, workstations and servers. Secure both the installed software and the configuration. A current operating system may still permit unnecessary guest access or an overly broad remote access policy.

## Trusted devices

A **trusted device** meets an organization's access criteria. In the lesson, the organization issues a device certificate and the VPN checks it when the device connects. Validate the device identity and assess the user separately.

**Example:** A laptop normally used in London appears in a different country. Location is a reason to review context or require another check, not proof of wrongdoing. Business travel is possible.

## Built-in utilities

**Living off the land** describes misuse of legitimate capabilities already present on an endpoint. Administrators also use those capabilities routinely. Compare activity with the person's role and approved work before classifying it.

Review dependencies before removing unnecessary software. Restrict access to powerful utilities that staff still need. Keep updates and user awareness training in place as well.

## Exam traps

- A certificate does not certify the current user's intent. A fully patched device does not make a [message](message-threat-vectors.md) trustworthy.
- Investigate context, not just the presence of an administrative utility.
