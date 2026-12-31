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

## 2
Company policy requires remote laptops to route both ordinary internet browsing and private application traffic through the corporate VPN gateway. Which configuration directly implements that requirement?
- A. Split tunneling for company addresses only
- B. Full tunneling
- C. Dedicated out-of-band management
- D. End-to-end encrypted messaging

**Answer:** B
**Explanation:** Full tunneling sends both traffic classes through the VPN gateway. Split tunneling would allow designated traffic to take another path.

## 3
An operations team needs administrative console access if a production router stops forwarding traffic. Which design best meets the requirement?
- A. A separate authenticated management network independent of the production route
- B. A second encrypted session over the same production route
- C. A new management hostname resolving to the same production interface
- D. A separate administrator account using the same unavailable route

**Answer:** A
**Explanation:** Out-of-band management provides another path when the normal network fails. Encryption or a different account cannot restore reachability over a broken route.

## 4
Two legal teams must exchange messages through a hosted relay that must not be able to read their conversation. Which feature addresses this requirement most directly?
- A. Full-disk encryption on the relay server
- B. Transport encryption terminating at the relay
- C. End-to-end encryption between participant devices
- D. A VPN terminating at the relay provider's gateway

**Answer:** C
**Explanation:** End-to-end encryption keeps readable message content at the participant endpoints. A protected connection ending at the intermediary does not deliver that same assurance.

## 5
A partner accepts scheduled file deliveries through an SSH-based file service. The partner does not need an interactive desktop or general network access. Which service should the team select?
- A. FTPS
- B. Remote desktop
- C. Plain FTP
- D. SFTP

**Answer:** D
**Explanation:** SFTP is the SSH file transfer protocol and supports a narrowly scoped transfer workflow. FTPS secures FTP with TLS instead.

## 6
A company wants one cloud-delivered security offering for web filtering, SaaS usage policies and identity-based access to private apps. Its existing wide area network will stay in place. Which offering most precisely matches that scope?
- A. A standalone cloud access security broker
- B. Security Service Edge
- C. A standalone secure web gateway
- D. A combined networking and security replacement using SASE

**Answer:** B
**Explanation:** SSE combines web, cloud application and private application security without requiring a networking replacement. SASE also encompasses networking capabilities beyond the requested scope.

## 7
An external accountant needs to download a single month's statements for two days. The organization requires named access and an auditable end date. Which design best meets those requirements?
- A. Give the accountant a permanent read-only account for every finance folder
- B. Issue a shared finance account and provide a VPN
- C. Issue a named, expiring account limited to the approved statements and record its use
- D. Grant administrative remote desktop access until the engagement ends

**Answer:** C
**Explanation:** A named identity, limited resource scope and automatic expiry address accountability, least privilege and duration. A secure tunnel alone cannot restrict which statements the user may read.
