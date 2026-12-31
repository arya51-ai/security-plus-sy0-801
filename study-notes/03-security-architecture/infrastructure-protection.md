# Infrastructure Protection

**Domain:** 3.0 Security Architecture (19%)
**Objective:** 3.2 Manage the security architecture to best protect the infrastructure

If a database must accept requests only from the application service, a firewall protecting the internet connection alone is insufficient. Traffic between internal systems may never reach it. **Put the control where the relevant traffic must pass.**

## Infrastructure considerations: draw security zones before placing devices

A **security zone** groups systems with comparable exposure, function or protection requirements. Its boundary is where communication rules change. A **managed interface** is a controlled crossing, such as a firewall, gateway or protected tunnel. A **demilitarized zone (DMZ)** is a separated subnetwork for systems that need exposure without giving outsiders the same reach into internal networks.

For each permitted connection write down **source, destination, purpose and service**. Then check what other path might exist, including management and recovery traffic. Inventory what is actually deployed as well as what the drawing says.

## Worked layout: a public booking site

| Required flow | Device placement and policy |
| --- | --- |
| Visitor → public web service | Put the web front end in a DMZ. At the external boundary permit the published web service, not direct database or administration access. |
| Web front end → application | Enforce a second boundary. Allow the required application interface from the front end, not general access to internal systems. |
| Application → data store | Put the database in a restricted zone. Allow the application path and use a service identity with only the necessary data permissions. |
| Administrator → management interfaces | Use a restricted administration path with authenticated operators. Keep ordinary visitor and workstation traffic separate. |
| Facilities sensors → monitoring service | Give devices a dedicated segment. Allow the required reporting path; they do not need the reservation database. |

**Check the design:** A guest should be able to place a booking but should never connect directly to the data store. The application still checks which booking the guest may read. A network control can restrict *which service is reachable* without knowing who owns a particular record.

## Reduce the attack surface

The **attack surface** is the set of places where data can enter, commands can be issued or information can leave a system. Think of public services, administrative interfaces, enabled protocols and interconnections. **Least functionality** means providing only the capabilities needed for the job.

For a retired reporting service, remove the service and obsolete allow rules. If a management interface is essential, restrict who can reach it and require authorization. Monitoring gives evidence of activity; it does not itself remove the interface. Check the resulting design against the approved flows.

## Diversity and redundancy answer different questions

**Redundancy** adds another component to take over. **Diversity** changes what the components have in common. Two identical gateways can cover a hardware failure but may share the same software defect. Different implementations can reduce that common risk, at the price of separate maintenance, training and policy validation.

**Example:** Two gateways from different vendors share a single power circuit. They provide vendor diversity but the circuit can still stop both. Choose the measure that addresses the failure named in the scenario.

## Decide what happens on failure

| Failure mode | Effect for affected traffic | Trade-off |
| --- | --- | --- |
| Fail open | Traffic continues even though the failed check is unavailable. | Preserves connectivity but loses that check. |
| Fail closed | Traffic requiring the unavailable check is denied. | Protects the boundary but can interrupt legitimate work. |
| Fail over | A working peer assumes the function. | Can preserve service and enforcement if the peer has correct policy and sufficient capacity. |

**Fail secure** means preserving required security properties. Blocking a new connection when authorization cannot be established is one example. **Fail safe** means reaching a state that protects people and equipment. In a physical process that could mean stopping machinery rather than keeping production running.

**Worked decision:** A pharmacy requires authorization before releasing records. Its primary access gateway fails. A healthy peer with equivalent policy can take over. If neither gateway can validate new requests, deny them under that requirement and activate the approved continuity procedure. “Fail over first” and “fail closed if enforcement is lost” can coexist.

## Exam traps

- A DMZ is separated, not inherently trusted. Limit its outbound access too.
- A device off the relevant traffic path cannot enforce that path's rule.
- Default deny describes normal policy. Fail closed describes behavior during a fault.
- A redundant component addresses only the failures it can survive independently.

Related: [Zero Trust](zero-trust-architecture.md) · [Secure communication](secure-communication-and-access.md) · [OT safety](operational-technology.md) · [Resilience](resilience-and-recovery.md) · [Practice](../../practice-questions/d3-infrastructure-protection.md)

## Sources

- [CompTIA SY0-801 objectives](../../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt), §3.2, Infrastructure considerations and Failure modes.
- [NIST SP 800-53r5](../../source-material/d3/nist-controls.txt), CM-7, SC-7 and SC-7(18), SC-24, SC-29 and SC-37; [NIST attack surface glossary](../../source-material/d3/surface.txt), definitions.
- [NIST SP 800-82r3](../../source-material/d3/nist-ot.txt), PDF pp. 42, 46, 89–91; [Messer IoT transcript](../../video-summaries/transcripts/30-iot-threat-vectors-comptia-security-sy0-801-v8-2-3.txt), VLAN restrictions.
- [Cisco Community](../../source-material/d3/failure.txt), Fail-Open and Fail-Close; [Microsoft failover clustering](../../source-material/d3/cluster.txt), node failure; [Dell power redundancy](../../source-material/d3/rps.txt), independent electrical feeds.
- [CSF 2.0](../../source-material/text/NIST.CSWP.29_CSF_2.0.txt), ID.AM-01–03 and PR.IR; [NIST SP 800-204](../../source-material/d3/nist-microservices.txt), §2.7.2, service authorization.
