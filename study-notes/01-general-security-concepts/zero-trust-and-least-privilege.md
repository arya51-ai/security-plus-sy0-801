# Zero Trust and Least Privilege

**Domain:** 1.0 General Security Concepts (16%)
**Objective:** 1.1
**Source video:** [Zero Trust](https://www.youtube.com/watch?v=JQo9OBdKJsw)
**Video summary:** [video-summaries/06-zero-trust.md](../../video-summaries/06-zero-trust.md)

An attacker steals one password and connects to the office network. If the network trusts everyone inside it, the attacker now reaches everything. **Zero Trust** checks every request instead. **Least privilege** keeps each account small, so one stolen password opens very little.

## Authorization is more than a username
Access can depend on job role, physical location, whether the device is trusted, and time of day. A help desk tech may view a hardware database; the manager may change it; everyone else may have no access.

## The old perimeter problem
Username + password, or being inside the firewall, used to imply broad access. Stolen credentials or an internal foothold then exposed most of the organization.

## Zero Trust
Network location or device ownership alone grants no trust. Evaluate authentication and authorization for the requested resource and session. Recent authentication may suffice; a new MFA prompt on every click is not required. Extra controls include encrypting more data, tighter permissions, internal firewalls, and reporting that the design is working.

## Adaptive identity
Access decisions combine:
- Relationship to the organization (new hire vs executive)
- Location / IP / country
- Connection type (browser vs trusted VPN)
- Private vs public IP
- Predefined risk rules, so the decision can be automatic

Example: a login from another country outside normal hours may be denied. A long-time employee on the corporate network whose job needs the data may be allowed.

## Least privilege
Give only the access required for the job, including for IT staff. Temporary admin rights can be granted for a task and then revoked. This limits the impact of an account or endpoint problem.

## Worked example: one technician, two requests

A help desk technician signs in from an approved laptop at the office. Policy permits viewing hardware records, but only managers can edit inventory. The technician also has a ticket to install software on one workstation.

1. **View inventory:** grant read access after checking role, device state and session. Location alone is insufficient.
2. **Edit inventory:** deny the write. The successful read did not authorize this action.
3. **Install software:** if approved, grant temporary installation rights on the named workstation. Expire them when the task ends. No inventory write permission is needed.
4. **Posture changes:** if the laptop drops below the required security baseline, reevaluate the session. Policy may restrict or end access even though the original login succeeded.

## Exam traps

- **Zero Trust** asks what current evidence justifies this request. **Least privilege** asks how much access is needed, to which resource and for how long.
- A trusted VPN, private address or senior title is context, not permission by itself.
- Repeating MFA cannot fix excessive privileges. Narrow the authorization rule.

## Related notes

[Authentication, Authorization, and Accounting](authentication-authorization-accounting.md) · [Defense in Depth](defense-in-depth.md) · [Practice questions](../../practice-questions/d1-zero-trust-and-least-privilege.md)

## Sources

- [CompTIA SY0-801 v2.0, objective 1.1](../../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt)
- [Messer transcript 06: Zero Trust](../../video-summaries/transcripts/06-zero-trust-comptia-security-sy0-801-v8-1-1.txt)
- [Messer transcript 04: Authentication, Authorization, and Accounting](../../video-summaries/transcripts/04-authentication-authorization-and-accounting-comptia-security-sy0-801-v8-1-1.txt)
- [NIST SP 800-207 §2.1, tenets 2–6](../../source-material/text/NIST.SP.800-207_Zero_Trust.txt)
