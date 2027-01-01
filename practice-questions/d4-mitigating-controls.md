# Practice: Mitigating Controls

[Study note](../study-notes/04-security-operations/mitigating-controls.md) · [CompTIA §4.1](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [NIST SP 800-94](../source-material/d4/nist-94.txt) · [DMARC](../source-material/d4/dmarc.txt) · [Cookie attributes](../source-material/d4/cookie.txt) · [AWS WAF](../source-material/d4/waf.txt) · [Network access](../source-material/d4/nac.txt) · [Honeytoken accounts](../source-material/d4/deception.txt) · [XDR](../source-material/d4/xdr.txt) · [Repository alerts](../source-material/d4/secret.txt) · [SELinux](../source-material/d4/selinux.txt) · [DLP](../source-material/d4/dlp.txt) · [NIST SP 800-218](../source-material/d4/nist-218.txt) · [Application control](../source-material/d4/allow.txt)

## 1
A hospital wants approved infusion controllers to reach only their management service. The controllers cannot run new endpoint software. Which change most directly limits communication?
- A. Require signatures on management software
- B. Segment the network with permitted paths
- C. Enroll controllers in an inventory portal
- D. Place controllers on an unrestricted guest network

**Answer:** B
**Explanation:** Enforced segmentation limits the reachable services without installing an agent. Inventory and signing serve different purposes.
**Not A:** Code signatures check publisher and integrity of software. They do not limit which hosts the controllers can reach.
**Not C:** Inventory records the devices. Listing them does not restrict communication to the management service.
**Not D:** An unrestricted guest network widens reach. The controllers need a tight path, not open guest access.

## 2
A workstation authenticates successfully at a wired port, but its required security updates are overdue. Which decision should send it to a restricted remediation network?
- A. Change the wireless intrusion policy
- B. Evaluate endpoint posture in NAC
- C. Require another captive portal acknowledgment
- D. Check the signing certificate on one application

**Answer:** B
**Explanation:** Posture evaluation measures compliance independently of successful network authentication. NAC can apply a restricted access decision to a recognized device.
**Not A:** Wireless intrusion policy watches rogue radios. This wired workstation failed a health check, not a wireless scan.
**Not C:** A captive portal collects terms or a login. Accepting a page does not measure overdue updates.
**Not D:** One application's signature does not show patch state. NAC posture decides whether the device is compliant.

## 3
A passive sensor sees policy violations but the packets continue to reach the server. Which replacement directly blocks the same network traffic before delivery?
- A. A packet analyzer on a mirror port
- B. A host integrity monitor
- C. A centralized event collector
- D. An inline NIPS set to prevent

**Answer:** D
**Explanation:** An inline network prevention system can drop traffic in the path. Passive observation alone cannot reliably prevent delivery.
**Not A:** A mirror-port analyzer copies packets for study. Copies do not stop the original packets from reaching the server.
**Not B:** A host integrity monitor checks the endpoint. The packets are already on the network path to the server.
**Not C:** An event collector stores logs. Collection does not drop the violating traffic before delivery.

## 4
Only one expensive HTTP report path needs a request quota. Other paths on the same HTTPS listener must stay available. Which control fits best?
- A. A host application allow list
- B. A transport-layer connection limit for the entire listener
- C. A WAF rate rule scoped to the report path
- D. A DLP rule for outgoing documents

**Answer:** C
**Explanation:** A WAF with HTTP visibility can distinguish paths and rate-limit the specified requests. A port-wide rule also affects unrelated functions.
**Not A:** An allow list decides which programs may run on a host. It does not quota one HTTP path on a shared listener.
**Not B:** A listener-wide connection limit would also throttle the other HTTPS paths that must stay available.
**Not D:** DLP watches sensitive data leaving the organization. The need is a request quota on one report path.

## 5
A branch kiosk must refuse all software except an approved set, including software never seen before. Which policy meets the requirement?
- A. Default-deny application allow list
- B. Antivirus notifications for unfamiliar files
- C. Block list of prohibited applications
- D. Host monitoring of new installations

**Answer:** A
**Explanation:** An allow list requires affirmative approval before execution. A block list only excludes the listed software.
**Not B:** Antivirus alerts on known or suspicious files. A notice does not refuse every program outside an approved set.
**Not C:** A block list denies named programs and still allows anything unlisted, including software never seen before.
**Not D:** Monitoring records new installs after they happen. The kiosk must refuse unapproved software before it runs.

## 6
Analysts want a single incident view connecting a suspicious mailbox event, a device alert and an identity event with coordinated response across products. Which capability best matches?
- A. Host intrusion detection
- B. Extended detection and response
- C. A wireless prevention controller
- D. Antivirus on the mail server

**Answer:** B
**Explanation:** XDR connects detection and response across integrated security domains. A host-only product does not provide that scope by itself.
**Not A:** Host intrusion detection watches one device. It does not join mailbox, device and identity events in one view.
**Not C:** A wireless controller prevents rogue radios. The events here span mail, endpoint and identity, not Wi-Fi.
**Not D:** Mail-server antivirus scans messages for malware. It does not coordinate response across identity and the device.

## 7
A company laptop leaves the office and no longer routes traffic through its web proxy. Which control can still enforce a rule against copying classified reports to removable storage?
- A. A captive portal
- B. A centralized web content proxy
- C. Endpoint DLP with a local agent
- D. A network mirror port

**Answer:** C
**Explanation:** Endpoint DLP can evaluate local file operations while the device is off the corporate network. A proxy only governs traffic routed through it.
**Not A:** A captive portal presents terms or login on a network. It does not stop a local copy to a USB drive.
**Not B:** A central proxy only sees traffic that still routes through it. Off-network copies never reach that proxy.
**Not D:** A mirror port copies office switch traffic. The laptop is no longer on that path.

## 8
The mail gateway reports SPF passed for a vendor domain unrelated to the visible sender, while DKIM passed for the exact visible From domain. What follows?
- A. SPF authenticates the visible sender by itself
- B. BIMI now guarantees logo display
- C. The aligned DKIM pass satisfies DMARC
- D. DMARC fails because both domains must align

**Answer:** C
**Explanation:** DMARC requires a passing aligned result from SPF or DKIM. Logo display has separate requirements.
**Not A:** SPF checks the envelope sender domain, which here is an unrelated vendor. That pass does not authenticate the visible From.
**Not B:** BIMI logo display has its own requirements. A DKIM pass does not by itself guarantee a logo.
**Not D:** DMARC needs one aligned pass, from SPF or DKIM. The aligned DKIM result is enough.

## 9
An application already restricts a cookie to HTTPS. A policy additionally requires the browser to prevent direct JavaScript access to that cookie. Which attribute addresses the new requirement?
- A. Secure
- B. Path
- C. SameSite
- D. HttpOnly

**Answer:** D
**Explanation:** HttpOnly restricts direct script access. Secure governs transport and SameSite controls cross-site inclusion.
**Not A:** Secure already limits the cookie to HTTPS. The new rule is about blocking script reads, which Secure does not do.
**Not B:** Path limits which URLs receive the cookie. It does not stop JavaScript from reading the value.
**Not C:** SameSite controls whether the cookie is sent on cross-site requests. It does not hide the cookie from page scripts.

## 10
A monitoring rule creates a high-priority alert whenever a particular dormant directory identity signs in. The identity has no business function. Which decoy is this?
- A. A honeyfile
- B. A sandbox
- C. A canary account
- D. A honeynet

**Answer:** C
**Explanation:** A canary account is an identity reserved for detecting unexpected activity. A honeyfile is a document and a honeynet consists of decoy systems.
**Not A:** A honeyfile is a monitored document. This decoy is a directory identity that should never sign in.
**Not B:** A sandbox is an isolated place to run untrusted code. The alert is on a dormant account, not a contained program.
**Not D:** A honeynet is a set of connected decoy systems. One unused identity is a canary account.

## 11
The repository owner confirms an exposure alert and removes the value from the latest revision. What is the highest-priority remaining corrective action?
- A. Revoke or rotate the affected credential
- B. Archive the alert with the new revision
- C. Sign the corrected commit
- D. Restrict future merges to approved reviewers

**Answer:** A
**Explanation:** Removal from the latest revision does not invalidate the exposed credential. Revocation or rotation addresses its continued validity.
**Not B:** Archiving the alert records the cleanup. The old secret still works until it is revoked or rotated.
**Not C:** Signing the new commit proves who made the fix. It does not disable the credential that already leaked.
**Not D:** Tighter merge review helps later changes. The exposed credential remains valid until it is rotated.

## 12
A service's ordinary Linux permissions allow a read, yet an audit record shows a mandatory policy denial. Which control should the administrator review?
- A. SELinux policy
- B. The wireless prevention policy
- C. Group Policy
- D. A WAF access rule

**Answer:** A
**Explanation:** SELinux enforces mandatory access controls over processes and objects. Ordinary filesystem permissions are not the only decision.
**Not B:** Wireless prevention watches rogue access points. The denial is a local mandatory check on a Linux read.
**Not C:** Group Policy distributes Windows settings. This audit is a Linux mandatory denial after Unix permissions allowed the read.
**Not D:** A WAF filters web requests. The blocked action is a local file read, not an HTTP call.

## 13
A customer asks for evidence that a downloaded application came from the expected publisher and was not altered after release. Which control directly addresses both claims?
- A. Successful sandbox execution
- B. Static analysis report
- C. An input validation policy
- D. Publisher code signature

**Answer:** D
**Explanation:** A verified signature links signed content to the trusted signer and supports integrity. It does not guarantee safe program behavior.
**Not A:** A sandbox run shows how the program behaved in isolation. It does not prove the publisher or that the file was unchanged.
**Not B:** Static analysis reviews code without running it. It does not bind the download to the expected publisher.
**Not C:** Input validation checks data the program accepts. It does not prove origin or post-release integrity.

## 14
A fake payroll server with no business purpose alerts the team whenever anyone connects. What is it?
- A. Jump server
- B. Honeypot
- C. Proxy server
- D. Sandbox

**Answer:** B
**Explanation:** A honeypot is a decoy system. Nobody has a legitimate reason to touch it.
**Not A:** A jump server is a real administration hop. This payroll host has no business purpose and exists to catch connections.
**Not C:** A proxy forwards legitimate traffic. The fake server is a decoy that should attract only unexpected use.
**Not D:** A sandbox isolates untrusted code for analysis. This is a monitored decoy service, not a contained runtime.

## 15
A made-up customer record is planted in a database. If it appears anywhere else, the team knows data was taken. What is the record?
- A. A hash
- B. A salt
- C. A honeytoken
- D. A certificate

**Answer:** C
**Explanation:** A honeytoken is a decoy piece of data. Its value comes from being noticed when it moves.
**Not A:** A hash is a digest of data for integrity checks. The planted record is bait that should never leave the database.
**Not B:** A salt is random data mixed into a password hash. This record is a decoy customer entry, not a hashing input.
**Not D:** A certificate binds a public key to an identity. The fake customer row is a monitored decoy, not a PKI object.

## 16
A lost company phone must be locked and wiped from a central console. Which tool does this?
- A. MDM
- B. SPF
- C. WAF
- D. NIDS

**Answer:** A
**Explanation:** Mobile device management enrolls devices, pushes settings and can wipe them remotely.
**Not B:** SPF lists servers allowed to send mail for a domain. It cannot lock or wipe a lost phone.
**Not C:** A WAF filters web requests to an application. Remote lock and wipe of a phone is an MDM action.
**Not D:** NIDS watches network traffic and alerts. It does not manage or erase a mobile device.

## 17
Analysts want to see process history on a laptop and isolate it from the network with one click. Which tool fits?
- A. Content filter
- B. Captive portal
- C. Static code analysis
- D. EDR

**Answer:** D
**Explanation:** EDR records endpoint activity and adds response actions such as isolation.
**Not A:** A content filter blocks categories of web or file content. It does not keep process history or isolate a laptop.
**Not B:** A captive portal collects guest terms or login. Isolation and process history are endpoint response features.
**Not C:** Static analysis reviews source code without running it. The need is live endpoint history and a contain action.

## 18
Someone installs an unapproved access point in the lobby. Which control is designed to detect and block it?
- A. DMARC
- B. WIPS
- C. DLP
- D. SELinux

**Answer:** B
**Explanation:** A wireless intrusion prevention system watches the wireless environment for rogue devices.
**Not A:** DMARC checks whether mail authentication aligns with the visible From domain. It does not watch lobby radios.
**Not C:** DLP stops sensitive data from leaving by policy. A rogue access point is a wireless intrusion, not a data-copy event.
**Not D:** SELinux enforces mandatory policy on a Linux host. It does not detect an unapproved wireless access point.

## 19
Receivers should reject mail when neither SPF nor DKIM aligns with the visible From domain. Which record publishes that policy?
- A. MX
- B. BIMI
- C. DMARC
- D. PTR

**Answer:** C
**Explanation:** DMARC ties SPF and DKIM results to the From domain and states how failures should be handled.
**Not A:** An MX record names the mail servers that receive a domain's mail. It does not publish SPF or DKIM alignment policy.
**Not B:** BIMI lets a supporting mailbox show a verified brand logo. Rejection policy for failed alignment is DMARC.
**Not D:** A PTR record maps an IP address to a hostname. It does not tell receivers how to handle unaligned mail.

## 20
A small office wants firewalling, intrusion prevention and web filtering in one appliance. What should it look for?
- A. UTM
- B. HIDS
- C. 802.1X
- D. Honeynet

**Answer:** A
**Explanation:** Unified threat management combines several controls in one product. It can also become a single point of failure.
**Not B:** HIDS watches one host for local intrusion signs. The office wants several network controls in one appliance.
**Not C:** 802.1X authenticates a device before it joins the network. It does not bundle firewall, IPS and web filtering.
**Not D:** A honeynet is a set of decoy systems. It is not a combined firewall and filtering appliance.
