# Network Threat Vectors

- **Video:** [Network Threat Vectors - CompTIA Security+ SY0-801 V8 - 2.3](https://www.youtube.com/watch?v=5LdDHYU7oh4)
- **Channel:** Professor Messer
- **Domain / objective:** 2.0 Threats, Vulnerabilities, and Attacks / 2.3
- **Tied notes:**
  - [Network Threat Vectors](../study-notes/02-threats-vulnerabilities-and-attacks/vectors/network-threat-vectors.md)
  - [Threat Vectors and Sources (index)](../study-notes/02-threats-vulnerabilities-and-attacks/threat-vectors-and-sources.md)
- **Practice:** [Network Threat Vectors questions](../practice-questions/24-network-threat-vectors.md)

## What the video covers

The network is popular with users and attackers, and it is complex: many protocols, topologies, and systems.

Infrastructure devices (switches, routers, load balancers) have operating systems that can be vulnerable. Compromise can mean config changes, live traffic monitoring, or denial of service. Default logins must be changed or removed before production. A firewall rule can accidentally open more of the network than intended.

Virtual machines and containers need patches on the hypervisor or container platform and on the software inside. VM escape is a breakout from a VM to the hypervisor or other VMs. A key management system that holds admin credentials is a single path to every system if it is compromised.

Session keys keep a user logged in. If they leak, the attacker can use the site as that user. Avoid always-on admin or root rights, prefer normal website logins when possible, and do not send session keys in the clear.

## Exam traps

- Network gear has OSes and default credentials.
- Patch the hypervisor and the guest/container workload.
- Key management compromise can unlock the whole network.
- VM escape is uncommon and still real.
- Session key theft is not the same as stealing the password, and it has a similar result.
- Cleartext session keys are easy to capture.
