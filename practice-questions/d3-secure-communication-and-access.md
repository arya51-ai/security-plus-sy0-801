# Practice: Secure Communication and Access

[Study note](../study-notes/03-security-architecture/secure-communication-and-access.md) · [Objective 3.2](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [NIST remote access](../source-material/d3/nist-remote.txt) · [NIST controls](../source-material/d3/nist-controls.txt) · [SSE](../source-material/d3/sse.txt) · [File transfer](../source-material/d3/sftp.txt) · [E2EE](../source-material/d3/messaging.txt)

## 1
A laptop establishes a VPN to a corporate gateway. An internal application uses no separate transport protection between that gateway and its server. Which statement accurately describes the VPN's protection?
- A. It protects the resulting file while stored on the laptop
- B. It encrypts every internal connection made by the application server
- C. It grants the user permission to read all files on the server
- D. It protects traffic in the tunnel between the laptop and gateway

**Answer:** D
**Explanation:** The VPN's protection ends at its termination point. The internal leg, local files and application permissions require their own controls.
**Not A:** A saved file is data at rest. The VPN only covers traffic while it travels in the tunnel to the gateway.
**Not B:** The VPN ends at the gateway. It does not encrypt the internal hop from that gateway to the application server.
**Not C:** A VPN is a protected path, not an authorization. It does not grant rights to read files on the server.

## 2
Company policy requires remote laptops to route both ordinary internet browsing and private application traffic through the corporate VPN gateway. Which configuration directly implements that requirement?
- A. Split tunneling for company addresses only
- B. Full tunneling
- C. Dedicated out-of-band management
- D. End-to-end encrypted messaging

**Answer:** B
**Explanation:** Full tunneling sends both traffic classes through the VPN gateway. Split tunneling would allow designated traffic to take another path.
**Not A:** Split tunneling sends only designated company traffic through the VPN. Ordinary browsing can skip the gateway.
**Not C:** Out-of-band management is a separate admin path. It does not route user browsing through the VPN gateway.
**Not D:** End-to-end encryption protects message content. It does not force internet traffic through the company gateway.

## 3
An operations team needs administrative console access if a production router stops forwarding traffic. Which design best meets the requirement?
- A. A separate authenticated management path independent of production
- B. A second encrypted session over the same production route
- C. A new management hostname resolving to the same production interface
- D. A separate administrator account using the same unavailable route

**Answer:** A
**Explanation:** Out-of-band management provides another path when the normal network fails. Encryption or a different account cannot restore reachability over a broken route.
**Not B:** An encrypted session on the failed production route is still in-band. It cannot reach the router if that route is down.
**Not C:** A new hostname that points at the same production interface still uses the broken path.
**Not D:** A different admin account does not create a new path. The same failed route still blocks access.

## 4
Two legal teams must exchange messages through a hosted relay that must not be able to read their conversation. Which feature addresses this requirement most directly?
- A. Full-disk encryption on the relay server
- B. Transport encryption terminating at the relay
- C. End-to-end encryption on the participant devices
- D. A VPN terminating at the relay provider's gateway

**Answer:** C
**Explanation:** End-to-end encryption keeps readable message content at the participant endpoints. A protected connection ending at the intermediary does not deliver that same assurance.
**Not A:** Full-disk encryption protects stored data on the relay. The relay can still read messages in memory while handling them.
**Not B:** Transport encryption that ends at the relay lets the relay decrypt the conversation. The teams need the relay to stay unable to read it.
**Not D:** A VPN to the provider gateway protects the path to the relay. The relay still sees readable message content.

## 5
A partner accepts scheduled file deliveries through an SSH-based file service. The partner does not need an interactive desktop or general network access. Which service should the team select?
- A. FTPS
- B. Remote desktop
- C. Plain FTP
- D. SFTP

**Answer:** D
**Explanation:** SFTP is the SSH file transfer protocol and supports a narrowly scoped transfer workflow. FTPS secures FTP with TLS instead.
**Not A:** FTPS secures FTP with TLS. The partner asked for an SSH-based file service, which is SFTP.
**Not B:** Remote desktop gives an interactive session. The partner only needs scheduled file delivery.
**Not C:** Plain FTP sends credentials and files without encryption. The partner's SSH-based service is a protected transfer.

## 6
A company wants one cloud-delivered security offering for web filtering, SaaS usage policies and identity-based access to private apps. Its existing wide area network will stay in place. Which offering most precisely matches that scope?
- A. A standalone cloud access security broker
- B. Security Service Edge
- C. A standalone secure web gateway
- D. A combined networking and security replacement using SASE

**Answer:** B
**Explanation:** SSE combines web, cloud application and private application security without requiring a networking replacement. SASE also encompasses networking capabilities beyond the requested scope.
**Not A:** A CASB covers SaaS usage policy. It does not by itself add web filtering and private-app access.
**Not C:** A secure web gateway filters web traffic. It does not cover SaaS policies and private application access.
**Not D:** SASE also replaces networking. This company is keeping its WAN and only asked for the security bundle.

## 7
An external accountant needs to download a single month's statements for two days. The organization requires named access and an auditable end date. Which design best meets those requirements?
- A. Give the accountant a permanent read-only account for every finance folder
- B. Issue a shared finance account and provide a VPN
- C. Issue a named, expiring account limited to the approved statements
- D. Grant administrative remote desktop access until the engagement ends

**Answer:** C
**Explanation:** A named identity, limited resource scope and automatic expiry address accountability, least privilege and duration. A secure tunnel alone cannot restrict which statements the user may read.
**Not A:** A permanent account for every finance folder exceeds both the two-day window and the single month of statements.
**Not B:** A shared account hides who used it. A VPN only protects the path; it does not limit which statements can be read.
**Not D:** Remote desktop gives broad interactive access. The accountant only needs to download two days of approved statements.

## 8
A firewall request says "allow SFTP to the archive server." Which default port is needed?
- A. TCP 21
- B. TCP 22
- C. TCP 389
- D. TCP 3389

**Answer:** B
**Explanation:** SFTP runs over SSH on TCP 22. FTP control traffic uses 21.
**Not A:** TCP 21 is the default FTP control port. SFTP uses SSH, which listens on TCP 22.
**Not C:** TCP 389 is the default LDAP port. File transfer over SSH does not use LDAP.
**Not D:** TCP 3389 is the default RDP port. SFTP is a file service, not a remote desktop session.
