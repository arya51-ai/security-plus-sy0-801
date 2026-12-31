# Remote Access Threat Vectors

**Domain:** 2.0 Threats, Vulnerabilities, and Attacks (24%)  
**Objective:** 2.3 Describe threat vectors and sources

[Threat Vectors and Sources](../threat-vectors-and-sources.md) · [Video summary](../../../video-summaries/25-remote-access-threat-vectors.md) · [Practice](../../../practice-questions/25-remote-access-threat-vectors.md) · [Source video](https://www.youtube.com/watch?v=P7EZIszP2Vs)

**Local sources:** [Transcript 25](../../../video-summaries/transcripts/25-remote-access-threat-vectors-comptia-security-sy0-801-v8-2-3.txt) · [CompTIA 2.3](../../../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt)

**Remote access** lets authorized users work from another location. Identify whether a scenario requires a remote desktop or a protected network connection.

## Remote desktop

A remote desktop can display a distant computer's screen and accept keyboard and pointer input. What a user can do depends on session permissions.

- **RDP (Remote Desktop Protocol)** is used by Microsoft Remote Desktop. Its default port is 3389. A default is a configuration convention, not proof of service identity.
- **VNC (Virtual Network Computing)** uses the **Remote Framebuffer (RFB)** protocol for screen and input updates.

## Virtual private network (VPN)

A remote-access VPN can encrypt traffic between the client and the organization's VPN endpoint. A **concentrator** terminates connections from many clients. It may be an appliance, a firewall feature or software on a server.

**Example:** A remote employee connects to the corporate network through a VPN and then opens a desktop session. The VPN protects the network path; the desktop service handles interaction with the workstation.

## Controls

Patch client software, require multifactor authentication (MFA) and restrict internal access by role. Monitor reported misuse of internal services, such as unusual mail volume, without assuming the VPN caused it.

## Exam traps

- Encryption protects traffic in the tunnel. It does not establish that the endpoint is healthy or that the user is entitled to every application.
- A [device certificate](endpoint-threat-vectors.md) and a second factor for a person answer different questions.
