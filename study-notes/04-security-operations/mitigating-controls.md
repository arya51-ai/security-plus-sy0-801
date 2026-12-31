# Mitigating Controls

**Domain:** 4.0 Security Operations (27%)
**Objective:** 4.1 Apply mitigating controls, techniques, and solutions to secure the environment

A **mitigating control** reduces the likelihood or impact of harm. Pick it by the decision it can enforce. A device admission check, a web request filter and a file transfer restriction protect different boundaries.

## Limit access and exposure

| Need | Control | Example |
| --- | --- | --- |
| Limit which systems can communicate | Segmentation, with enforced boundaries | Permit a clinical device to contact its controller, not payroll |
| Limit actions on a resource | Access controls | A scheduler can read appointments but cannot change billing |
| Reduce unnecessary functionality | Hardening | Remove unused services and apply approved security settings |
| Confine a program | Sandboxing | Open a document in a disposable, isolated environment |
| Notice deviations | Monitoring and alerting | Compare current activity with policy and route exceptions to an owner |

**Network access control (NAC)** decides whether a connection is admitted and to which network. A **captive portal** presents a web page for guest terms or login. **802.1X** controls access at a wired or wireless connection: the client (supplicant) authenticates through a switch or access point (authenticator), often backed by RADIUS. **Endpoint posture** adds a separate compliance decision: a recognized device with overdue updates might receive remediation-only access.

**Mobile device management (MDM)** centrally enrolls devices, delivers settings and reports compliance. MDM can supply posture evidence; NAC enforces the network decision. **Group Policy** distributes Windows user and computer settings. **Security-Enhanced Linux (SELinux)** enforces mandatory policy over processes and objects, so ordinary file permissions alone may not grant access.

## What can see or stop the activity?

| Control | Scope and decision |
| --- | --- |
| Network intrusion detection/prevention (NIDS/NIPS) | NIDS observes traffic and alerts. An inline NIPS can drop traffic under policy. |
| Host intrusion detection/prevention (HIDS/HIPS) | HIDS flags local changes or events. HIPS can prevent prohibited activity on that host. |
| Wireless intrusion prevention (WIPS) | Applies monitoring and prevention to the wireless environment, including unauthorized wireless devices. |
| Rule-based firewall | Allows or denies traffic matching policy. Layer 4 decisions commonly use protocol and ports alongside source and destination addresses. |
| Layer 7 firewall | Applies application-aware policy where it can inspect the application protocol. An allowed port alone says little about the request. |
| Web application firewall (WAF) | Filters web requests using visible HTTP properties such as path or headers. Rate limiting restricts request volume for a defined group over time. |
| Unified threat management (UTM) | Combines controls such as firewalling, intrusion prevention and filtering in one solution. |

**Mini case:** All departments need HTTPS access to a portal, but excessive requests to one report path overload it. A port rule would affect the entire portal. Use a path-specific WAF rate limit, monitor legitimate demand and tune the threshold. A passive NIDS can alert but cannot reliably enforce that limit.

## Execution, content and response

- **Application control:** An allow list permits only approved software, useful for a fixed-function kiosk. A block list denies specified software while leaving other programs eligible. Plan for legitimate updates under either model.
- **Content filter:** An agent-based filter runs on the device and can cover a roaming laptop. A centralized proxy mediates requests that pass through it. **Data loss prevention (DLP)** evaluates sensitive information and handling policy, for example stopping payroll data from being copied to removable media.
- **Antivirus** focuses on malicious software. **Endpoint detection and response (EDR)** adds endpoint activity history, investigation and response such as device isolation. **Extended detection and response (XDR)** connects related signals and responses across endpoints, identity, email and other integrated services.

## Deception and disruption

Decoys are monitored objects with no routine business use. They can redirect attention or signal unexpected activity. A **honeypot** is one decoy system or service; a **honeynet** is a set of connected decoys. A **honeyfile** is a monitored document. A **honeytoken** is a decoy data item or marker. A **canary account** is a monitored identity that should have no normal sign-ins. Keep decoys separate from real access and data.

An alert on a decoy document warrants triage. Correlate access time, device and application logs: an approved indexing service is a different explanation from an unexpected interactive user.

## From repository to browser

1. **Repositories:** Restrict changes and retain review history. Secrets scanning alerts on exposed credentials. Treat a confirmed exposure as a revocation or rotation issue for the owner, even if the current file was corrected.
2. **Static code analysis:** Evaluates code without running the application. Route reported issues to the maintainer for review and remediation.
3. **Code signing:** Lets a recipient validate the signer and detect post-signing changes. It does not certify the program's behavior.
4. **Input validation:** The application checks type, length, format, range and business rules before accepting data. An order quantity of zero may be numeric yet invalid.
5. **Secure cookies:** `Secure` restricts transmission to HTTPS in normal deployments; `HttpOnly` prevents direct script access; `SameSite` governs inclusion in cross-site requests. They cover different risks.

## Which email claim passed?

| Mechanism | Question answered |
| --- | --- |
| Sender Policy Framework (SPF) | Is this sending server authorized for the envelope sender domain? |
| DomainKeys Identified Mail (DKIM) | Does the signing domain's signature verify over the signed message parts? |
| Domain-based Message Authentication, Reporting, and Conformance (DMARC) | Does a passing SPF or DKIM result align with the visible From domain? Publishes handling policy and reporting preferences. |
| Brand Indicators for Message Identification (BIMI) | Can a supporting mailbox display a verified brand logo under its requirements? |

**Read the result:** `From=clinic.example; SPF=pass (vendor.example); DKIM=pass (clinic.example)`. The unrelated SPF pass is insufficient by itself. The verified, aligned DKIM domain satisfies DMARC. Message content still needs normal review.

**Memory hook:** Admit the device, limit the path, inspect the request, control the data. For mail: server, signature, alignment, logo.

## Exam traps

- A portal acceptance page does not establish device health. A valid identity does not imply an unrestricted network.
- Match the verb: *observe* suggests IDS, *block inline* suggests IPS, *contain one laptop* suggests EDR.
- A sandbox confines software; an allow list decides whether it can start. Neither replaces patching.
- A DMARC pass needs one aligned success, not two. A logo does not prove an attachment is safe.

Related: [Monitoring](alerting-and-monitoring.md) · [IAM](identity-and-access-management.md) · [Defense in depth](../01-general-security-concepts/defense-in-depth.md)

## Sources

- [CompTIA SY0-801 v2.0, §4.1](../../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [Messer 02, layered controls](../../video-summaries/transcripts/02-defense-in-depth-comptia-security-sy0-801-v8-1-1.txt) · [NIST SP 800-207, §§2.1, 3.1](../../source-material/text/NIST.SP.800-207_Zero_Trust.txt)
- [Microsoft NPS, E1–4](../../source-material/d4/nac.txt) · [RFC 8952, portal conditions](../../source-material/d4/portal.txt) · [Intune, device compliance](../../source-material/d4/mdm.txt) · [Group Policy, overview](../../source-material/d4/policy.txt) · [Red Hat SELinux, mandatory controls](../../source-material/d4/selinux.txt)
- [NIST SP 800-94, sensor types and PDF pp. 38–40](../../source-material/d4/nist-94.txt) · [Firewall filtering, E2–6](../../source-material/d4/firewall.txt) · [UTM, functions](../../source-material/d4/utm.txt) · [AWS WAF, web requests](../../source-material/d4/wafdef.txt) · [AWS WAF, rate-based rules](../../source-material/d4/waf.txt)
- [AppLocker, allow/deny rules](../../source-material/d4/allow.txt) · [Sandbox, isolation](../../source-material/d4/sandbox.txt) · [Microsoft DLP, sensitive items](../../source-material/d4/dlp.txt) · [Defender XDR, E1–5](../../source-material/d4/xdr.txt) · [EDR, device isolation](../../source-material/d4/quarantine.txt)
- [NIST SP 800-53r5, CM-7, SC-26, SI-10](../../source-material/d4/nist-53r5.txt) · [Defender, honeytoken accounts](../../source-material/d4/deception.txt) · [Thinkst, E1–3](../../source-material/d4/canary.txt)
- [NIST SP 800-218, PDF pp. 18–19, 23](../../source-material/d4/nist-218.txt) · [GitHub, E1–4](../../source-material/d4/secret.txt) · [MDN, cookie attributes E1–4](../../source-material/d4/cookie.txt)
- [Microsoft mail authentication, E1–9](../../source-material/d4/mail.txt) · [RFC 7489, alignment E1–5](../../source-material/d4/dmarc.txt) · [Google Workspace BIMI, E2–4](../../source-material/d4/bimi.txt)
- [RFC 3580, 802.1X roles E1–4](../../source-material/d4/wired.txt) · [MDN, HttpOnly and SameSite E1–5](../../source-material/d4/cookies.txt)
