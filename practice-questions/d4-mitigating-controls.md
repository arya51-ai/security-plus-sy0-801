# Practice: Mitigating Controls

[Study note](../study-notes/04-security-operations/mitigating-controls.md) · [CompTIA §4.1](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [NIST SP 800-94](../source-material/d4/nist-94.txt) · [DMARC](../source-material/d4/dmarc.txt) · [Cookie attributes](../source-material/d4/cookie.txt) · [AWS WAF](../source-material/d4/waf.txt) · [Network access](../source-material/d4/nac.txt) · [Honeytoken accounts](../source-material/d4/deception.txt) · [XDR](../source-material/d4/xdr.txt) · [Repository alerts](../source-material/d4/secret.txt) · [SELinux](../source-material/d4/selinux.txt) · [DLP](../source-material/d4/dlp.txt) · [NIST SP 800-218](../source-material/d4/nist-218.txt) · [Application control](../source-material/d4/allow.txt)

## 1
A hospital wants approved infusion controllers to reach only their management service. The controllers cannot run new endpoint software. Which change most directly limits communication?
- A. Require signatures on management software
- B. Enforce network segmentation with explicit permitted paths
- C. Enroll controllers in an inventory portal
- D. Place controllers on an unrestricted guest network

**Answer:** B
**Explanation:** Enforced segmentation limits the reachable services without installing an agent. Inventory and signing serve different purposes.

## 2
A workstation authenticates successfully at a wired port, but its required security updates are overdue. Which decision should send it to a restricted remediation network?
- A. Change the wireless intrusion policy
- B. Evaluate endpoint posture in NAC
- C. Require another captive portal acknowledgment
- D. Check the signing certificate on one application

**Answer:** B
**Explanation:** Posture evaluation measures compliance independently of successful network authentication. NAC can apply a restricted access decision to a recognized device.

## 3
A passive sensor sees policy violations but the packets continue to reach the server. Which replacement directly blocks the same network traffic before delivery?
- A. A packet analyzer on a mirror port
- B. A host integrity monitor
- C. A centralized event collector
- D. An inline NIPS with an approved prevention policy

**Answer:** D
**Explanation:** An inline network prevention system can drop traffic in the path. Passive observation alone cannot reliably prevent delivery.

## 4
Only one expensive HTTP report path needs a request quota. Other paths on the same HTTPS listener must stay available. Which control fits best?
- A. A host application allow list
- B. A transport-layer connection limit for the entire listener
- C. A WAF rate rule scoped to the report path
- D. A DLP rule for outgoing documents

**Answer:** C
**Explanation:** A WAF with HTTP visibility can distinguish paths and rate-limit the specified requests. A port-wide rule also affects unrelated functions.

## 5
A branch kiosk must refuse all software except an approved set, including software never seen before. Which policy meets the requirement?
- A. Default-deny application allow list
- B. Antivirus notifications for unfamiliar files
- C. Block list of prohibited applications
- D. Host monitoring of new installations

**Answer:** A
**Explanation:** An allow list requires affirmative approval before execution. A block list only excludes the listed software.

## 6
Analysts want a single incident view connecting a suspicious mailbox event, a device alert and an identity event with coordinated response across products. Which capability best matches?
- A. Host intrusion detection
- B. Extended detection and response
- C. A wireless prevention controller
- D. Antivirus on the mail server

**Answer:** B
**Explanation:** XDR connects detection and response across integrated security domains. A host-only product does not provide that scope by itself.

## 7
A company laptop leaves the office and no longer routes traffic through its web proxy. Which control can still enforce a rule against copying classified reports to removable storage?
- A. A captive portal
- B. A centralized web content proxy
- C. Endpoint DLP with a local agent
- D. A network mirror port

**Answer:** C
**Explanation:** Endpoint DLP can evaluate local file operations while the device is off the corporate network. A proxy only governs traffic routed through it.

## 8
The mail gateway reports SPF passed for a vendor domain unrelated to the visible sender, while DKIM passed for the exact visible From domain. What follows?
- A. SPF authenticates the visible sender by itself
- B. BIMI now guarantees logo display
- C. The aligned DKIM pass satisfies DMARC
- D. DMARC fails because both domains must align

**Answer:** C
**Explanation:** DMARC requires a passing aligned result from SPF or DKIM. Logo display has separate requirements.

## 9
An application already restricts a cookie to HTTPS. A policy additionally requires the browser to prevent direct JavaScript access to that cookie. Which attribute addresses the new requirement?
- A. Secure
- B. Path
- C. SameSite
- D. HttpOnly

**Answer:** D
**Explanation:** HttpOnly restricts direct script access. Secure governs transport and SameSite controls cross-site inclusion.

## 10
A monitoring rule creates a high-priority alert whenever a particular dormant directory identity signs in. The identity has no business function. Which decoy is this?
- A. A honeyfile
- B. A sandbox
- C. A canary account
- D. A honeynet

**Answer:** C
**Explanation:** A canary account is an identity reserved for detecting unexpected activity. A honeyfile is a document and a honeynet consists of decoy systems.

## 11
The repository owner confirms an exposure alert and removes the value from the latest revision. What is the highest-priority remaining corrective action?
- A. Have the owner revoke or rotate the affected credential
- B. Archive the alert with the new revision
- C. Sign the corrected commit
- D. Restrict future merges to approved reviewers

**Answer:** A
**Explanation:** Removal from the latest revision does not invalidate the exposed credential. Revocation or rotation addresses its continued validity.

## 12
A service's ordinary Linux permissions allow a read, yet an audit record shows a mandatory policy denial. Which control should the administrator review?
- A. SELinux policy
- B. The wireless prevention policy
- C. Group Policy
- D. A WAF access rule

**Answer:** A
**Explanation:** SELinux enforces mandatory access controls over processes and objects. Ordinary filesystem permissions are not the only decision.

## 13
A customer asks for evidence that a downloaded application came from the expected publisher and was not altered after release. Which control directly addresses both claims?
- A. Successful sandbox execution
- B. Static analysis report
- C. An input validation policy
- D. Validated code signature from the trusted publisher

**Answer:** D
**Explanation:** A verified signature links signed content to the trusted signer and supports integrity. It does not guarantee safe program behavior.
