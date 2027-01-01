# Secure Communication and Access

**Domain:** 3.0 Security Architecture (19%)
**Objective:** 3.2 Manage the security architecture to best protect the infrastructure

**Identify the endpoints first.** Protecting a laptop's connection to an office gateway is different from protecting a message all the way to a colleague's device. Neither determines whether the colleague may open the payroll folder.

## Remote access, tunneling and VPNs

**Remote access** means using an organization's resources from another location. It can involve a single application, a remote desktop or connectivity to selected internal systems. Remote desktop gives an interactive view with the signed-in user's capabilities. Someone delivering one report rarely needs that much access.

**Tunneling** carries traffic within another connection between defined endpoints. A **virtual private network (VPN)** can establish a protected tunnel over an untrusted network. A VPN gateway, sometimes called a concentrator, terminates client connections and can limit reachable destinations.

**Worked path:** A laptop sends an invoice through a VPN to headquarters. The client-to-gateway link is protected by the VPN. From the gateway to the invoice server, the VPN alone provides no further protection. Protect the application connection too. A downloaded invoice is now data at rest on the laptop and needs endpoint controls.

- **Full tunnel:** route the client's traffic through the VPN, including ordinary internet traffic. This can centralize inspection but requires capacity for that traffic.
- **Split tunnel:** route designated organizational traffic through the VPN; other traffic uses a separate route. It can reduce gateway load but that other traffic does not receive the gateway's controls.

When policy requires all web traffic to pass through the corporate gateway, choose a full tunnel. When policy permits direct internet access, first determine which controls must still apply outside the tunnel.

## Manage users separately from their access

**User management** covers creating, maintaining, reviewing and disabling identities. **User access** describes the resources and actions authorized for those identities. Verify the user, assess the device and grant the smallest useful scope for the required time.

For a contractor repairing one application, create a named, expiring account with MFA, restrict the path and application rights to the approved work, and review activity. End the access when the job ends. An active account, a working tunnel and an administrative entitlement are three separate things to review.

## Secure communication/access: match the channel to the job

| Requirement | Best fit | Protection boundary |
| --- | --- | --- |
| Only conversation participants should read message content, not the relay provider | End-to-end encrypted messaging (E2EE) | Content is readable at the intended endpoints. A recipient's device still needs protection. |
| Exchange files with a partner using an SSH-based transfer service | SSH File Transfer Protocol (SFTP) | Protected transfer to the file server. Limit the account to the approved directory and operations. |
| Retain an FTP-based workflow with TLS support | FTPS, FTP secured with Transport Layer Security | Configure protection for the transfer. It is a different protocol from SFTP. |
| Reach equipment while the production network is unavailable | Out-of-band management (OOB) | Use a separate management path or local console independent of the failed route. Authenticate administrators and restrict access. |

An encrypted administration session over the broken production route is still **in-band**. Independence matters: a management network relying on the same failed switch may be inaccessible precisely when needed.

## Ports worth memorizing

The objectives do not publish a port list, but firewall and log questions are much faster when you know these defaults. A service can be moved to another port, so a port number is a clue, not proof.

| Service | Default port | Protected version | Default port |
| --- | --- | --- | --- |
| FTP | TCP 20, 21 | SFTP (over SSH) | TCP 22 |
| Telnet | TCP 23 | SSH | TCP 22 |
| DNS | UDP/TCP 53 | DNS over TLS | TCP 853 |
| HTTP | TCP 80 | HTTPS | TCP 443 |
| POP3 | TCP 110 | POP3S | TCP 995 |
| IMAP | TCP 143 | IMAPS | TCP 993 |
| SNMP | UDP 161, traps 162 | SNMPv3 | Same ports |
| LDAP | TCP 389 | LDAPS | TCP 636 |
| SMTP relay | TCP 25 | Mail submission with TLS | TCP 587 or 465 |

Also learn **RDP** on TCP 3389, **RADIUS** on UDP 1812 and 1813, **TACACS+** on TCP 49, **Kerberos** on port 88 and **SMB** on TCP 445.

## Security Service Edge (SSE)

**SSE** delivers security controls from the cloud for users accessing websites, cloud services and private applications. Recognize the bundle by its jobs:

- **Secure web gateway (SWG):** applies policy to web destinations and traffic.
- **Cloud access security broker (CASB):** provides visibility and policy controls over cloud application use, such as restrictions on sharing business files.
- **Zero Trust network access (ZTNA):** permits access to specific private applications based on identity and context.

**SASE** (Secure Access Service Edge) combines those security capabilities with networking, such as software-defined wide area networking (SD-WAN). If the organization is keeping its existing WAN and needs consistent security across all three destinations, SSE is the closer match.

**Worked decision:** A traveling sales team needs web filtering, control over uploads to SaaS, and access to one internal quoting tool. A CASB addresses the cloud-app concern alone. A VPN provides a path, but the requirements also call for policy across all destinations. Choose SSE with those functions and restrict quoting rights inside the app.

## Exam traps

- A tunneled path is not blanket authorization. Check where it terminates.
- E2EE addresses message content, not what a legitimate recipient does after reading it.
- File transfer protection ends at the receiving system. Plan for stored copies and retention.
- Out-of-band means a separate channel. It does not mean “any remote access” or “without authentication.”

Related: [Zero Trust](zero-trust-architecture.md) · [Identity management](identity-management.md) · [Data states](data-protection.md) · [Practice](../../practice-questions/d3-secure-communication-and-access.md)

## Sources

- [CompTIA SY0-801 objectives](../../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt), §3.2, Secure communication/access.
- [NIST SP 800-46r2](../../source-material/d3/nist-remote.txt), §2.2.1 and PDF pp. 23–24, 28–29; [Messer remote access transcript](../../video-summaries/transcripts/25-remote-access-threat-vectors-comptia-security-sy0-801-v8-2-3.txt), remote desktop, concentrators and MFA.
- [NIST SP 800-53r5](../../source-material/d3/nist-controls.txt), AC-2, AC-6 and SC-37; [NIST SP 800-207](../../source-material/text/NIST.SP.800-207_Zero_Trust.txt), §§2.1 and 3.2.
- [Signal](../../source-material/d3/messaging.txt), Share Without Insecurity; [AWS Transfer Family](../../source-material/d3/sftp.txt), SFTP and FTPS; [RFC 4217](../../source-material/d3/ftp-tls.txt), abstract (protocol name, not version guidance).
- [Microsoft SSE](../../source-material/d3/sse.txt), Relationship between SSE and SASE and FAQ 01–04.
- Port defaults: [IANA service name and port number registry](https://www.iana.org/assignments/service-names-port-numbers/service-names-port-numbers.xhtml).
