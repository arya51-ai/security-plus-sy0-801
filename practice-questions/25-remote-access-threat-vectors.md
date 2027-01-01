# Practice: Remote Access Threat Vectors

[Study note](../study-notes/02-threats-vulnerabilities-and-attacks/vectors/remote-access-threat-vectors.md) · [CompTIA objectives](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [Transcript 25](../video-summaries/transcripts/25-remote-access-threat-vectors-comptia-security-sy0-801-v8-2-3.txt)

## 1
Which port does Microsoft Remote Desktop use by default?
- A. 443
- B. 22
- C. 80
- D. 3389

**Answer:** D
**Explanation:** RDP uses 3389 by default. A default value is not proof of a particular service's identity.
**Not A:** Port 443 is the usual HTTPS port for encrypted web traffic. Microsoft Remote Desktop uses 3389 by default.
**Not B:** Port 22 is the usual SSH port for secure shell access. It is not the default Remote Desktop port.
**Not C:** Port 80 is the usual HTTP port for unencrypted web traffic. RDP uses 3389 by default.

## 2
Which protocol does Virtual Network Computing use for screen and input updates?
- A. Remote Desktop Protocol
- B. Remote Framebuffer
- C. Rich Communication Services
- D. Near-field communication

**Answer:** B
**Explanation:** VNC uses the Remote Framebuffer protocol, commonly abbreviated RFB.
**Not A:** Remote Desktop Protocol is Microsoft's remote desktop protocol. VNC uses Remote Framebuffer for screen and input updates.
**Not C:** Rich Communication Services is a messaging standard. It does not carry VNC screen and input updates.
**Not D:** Near-field communication is short-range wireless used for taps and tags. VNC screen sharing uses Remote Framebuffer.

## 3
A support employee must interact with a workstation's graphical applications from another location. Which service directly provides that interaction?
- A. Remote desktop
- B. A VPN tunnel alone
- C. A network load balancer
- D. A device certificate

**Answer:** A
**Explanation:** Remote desktop provides display and input interaction subject to permissions. A tunnel alone does not provide a desktop.
**Not B:** A VPN can protect the path to the office network. It does not by itself show the workstation screen or accept mouse and keyboard input.
**Not C:** A load balancer spreads traffic across servers. It does not give a support worker a remote graphical session.
**Not D:** A device certificate can help identify a machine. It does not provide display and input control of a distant workstation.

## 4
Which security property does an encrypted VPN tunnel primarily provide for traffic crossing a public network?
- A. Approval for every internal application
- B. Continuous patch compliance on the VPN client
- C. Confidentiality between the tunnel endpoints
- D. Verification of every email sender

**Answer:** C
**Explanation:** Encryption protects data within the tunnel. The endpoints and internal services need separate controls.
**Not A:** A tunnel can carry traffic to internal apps. It does not approve the user for every application behind it.
**Not B:** Encryption hides tunnel traffic. It does not keep the client patched or prove the device is current.
**Not D:** Email sender checks are a mail control. A VPN tunnel protects network traffic; it does not verify who sent a message.

## 5
Which component terminates many incoming corporate VPN connections?
- A. Remote user's display adapter
- B. VNC viewer
- C. Application session cookie
- D. VPN concentrator

**Answer:** D
**Explanation:** A concentrator handles VPN connections and associated traffic protection. It can be hardware or software.
**Not A:** A display adapter drives a local screen. It does not terminate incoming corporate VPN tunnels.
**Not B:** A VNC viewer shows a remote desktop. VPN tunnels from many clients end at a concentrator, not at a VNC client.
**Not C:** A session cookie holds application state in a browser. It is not the device that accepts many VPN connections.

## 6
A VPN policy requires two independent authentication factors. What should happen when only one is validated and no exception applies?
- A. The tunnel should open with full permissions
- B. The connection should remain unauthorized
- C. The concentrator should substitute traffic encryption for the missing factor
- D. The client should receive an administrator role

**Answer:** B
**Explanation:** The authentication policy has not been satisfied. Confidentiality of the tunnel cannot substitute for a required factor.
**Not A:** One factor is not enough when policy requires two. Opening the tunnel with full rights would skip the missing check.
**Not C:** Encryption protects traffic after a connection is allowed. It cannot replace a second authentication factor.
**Not D:** Failing MFA is not a reason to grant admin rights. The connection should stay unauthorized until both factors succeed.

## 7
An organization has enabled MFA for remote access. Which task still directly addresses defects in the VPN client?
- A. Extend the session timeout
- B. Add another desktop shortcut
- C. Install and verify VPN client security updates
- D. Change the name of the saved connection profile

**Answer:** C
**Explanation:** MFA improves authentication. Software updates address a different risk in the client itself.
**Not A:** A longer timeout keeps a session open. It does not fix software defects in the VPN client.
**Not B:** A desktop shortcut only changes how users launch the client. It does not patch client vulnerabilities.
**Not D:** Renaming a profile is cosmetic. Client defects still need applicable security updates that are installed and verified.
