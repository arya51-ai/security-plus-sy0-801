# Practice: Remote Access Threat Vectors

[Study note](../study-notes/02-threats-vulnerabilities-and-attacks/vectors/remote-access-threat-vectors.md) · [CompTIA objectives](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [Transcript 25](../video-summaries/transcripts/25-remote-access-threat-vectors-comptia-security-sy0-801-v8-2-3.txt)

## 1
Which default port appears in the lesson's Microsoft Remote Desktop configuration example?
- A. 443
- B. 22
- C. 80
- D. 3389

**Answer:** D
**Explanation:** RDP uses 3389 by default. A default value is not proof of a particular service's identity.

## 2
Which protocol does Virtual Network Computing use for screen and input updates?
- A. Remote Desktop Protocol
- B. Remote Framebuffer
- C. Rich Communication Services
- D. Near-field communication

**Answer:** B
**Explanation:** VNC uses the Remote Framebuffer protocol, commonly abbreviated RFB.

## 3
A support employee must interact with a workstation's graphical applications from another location. Which service directly provides that interaction?
- A. Remote desktop
- B. A VPN tunnel alone
- C. A network load balancer
- D. A device certificate

**Answer:** A
**Explanation:** Remote desktop provides display and input interaction subject to permissions. A tunnel alone does not provide a desktop.

## 4
Which security property does an encrypted VPN tunnel primarily provide for traffic crossing a public network?
- A. Approval for every internal application
- B. Continuous patch compliance on the client
- C. Confidentiality between the tunnel endpoints
- D. Verification of every email sender

**Answer:** C
**Explanation:** Encryption protects data within the tunnel. The endpoints and internal services need separate controls.

## 5
Which component terminates many incoming corporate VPN connections?
- A. Remote user's display adapter
- B. VNC viewer
- C. Application session cookie
- D. VPN concentrator

**Answer:** D
**Explanation:** A concentrator handles VPN connections and associated traffic protection. It can be hardware or software.

## 6
A VPN policy requires two independent authentication factors. What should happen when only one is validated and no exception applies?
- A. The tunnel should open with full permissions
- B. The connection should remain unauthorized
- C. The concentrator should substitute traffic encryption for the missing factor
- D. The client should receive an administrator role

**Answer:** B
**Explanation:** The authentication policy has not been satisfied. Confidentiality of the tunnel cannot substitute for a required factor.

## 7
An organization has enabled MFA for remote access. Which task still directly addresses defects in the VPN client?
- A. Extend the session timeout
- B. Add another desktop shortcut
- C. Install and verify applicable client security updates
- D. Change the name of the connection profile

**Answer:** C
**Explanation:** MFA improves authentication. Software updates address a different risk in the client itself.
