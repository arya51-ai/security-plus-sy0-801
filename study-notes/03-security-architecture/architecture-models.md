# Architecture Models

**Domain:** 3.0 Security Architecture (19%)
**Objective:** 3.1 Compare and contrast security implications of different architecture models

A hospital can run microservices on its own servers, put them in separate security zones, and use a public cloud for a different workload. Those labels answer different questions. Start with **where it runs, how it is built, and what can talk to it**.

## Architecture and infrastructure concepts: where it runs

**On-premises infrastructure** runs at the organization's facilities. In a self-managed installation, the organization handles the building, power, cooling, hardware, operating systems, applications and data. It can control physical access and local dependencies directly. It must also fund spare capacity, maintain the equipment and plan for a loss of the site.

**Cloud** supplies a pool of configurable resources on demand. A provider may operate much of the stack; the division depends on the service. An organization can even operate a private cloud on its own premises. A room full of permanently assigned servers does not become a cloud simply because it belongs to one organization.

**Operational technology (OT)** describes the job, not the address. It monitors or controls physical processes. An on-site controller may have strict timing and safety requirements even when its historical reports are analyzed in a cloud service. Evaluate those two workloads separately.

## How it is built

A **monolith** packages much of an application as a single deployment. **Microservices** divide it into independently deployable services that communicate through defined interfaces, often APIs. A retailer can add capacity to its catalog service without multiplying every copy of its billing service.

That flexibility creates more service identities, endpoints and dependencies to manage. An API gateway can check incoming requests centrally, but the orders service may be the only component that knows which customer owns a particular order. Enforce that decision there too. Record which services need to communicate, authenticate them and monitor their interactions.

**Decision cue:** “Scale or release only one capability” favors microservices. “Independent deployment” does not mean “independent availability.” Checkout still depends on any service it must call to complete a sale.

## What can communicate

- **Logical segmentation:** separate groups on shared infrastructure, for example with virtual LANs (VLANs). Control routing between groups with explicit rules. Two VLANs that can freely route to each other have limited access isolation.
- **Physical segmentation:** dedicate switches, cabling or systems to different groups. This reduces reliance on shared equipment but adds equipment to operate. A deliberate connection through a firewall still permits selected traffic.
- **Air-gapped network:** no physical connection or automated logical exchange across the gap. An approved human-mediated transfer can still occur, so removable media and maintenance procedures matter.

**Worked example:** A lab shares a switch with administration but uses separate VLANs and a tightly controlled gateway. That is logical separation. It moves to dedicated equipment but retains automatic reporting through a gateway: physical segmentation, still connected. If policy prohibits *all* automated exchange, neither arrangement qualifies. Even a one-way automated link is a link.

## Technical considerations: compare designs against the requirement

| Technical question | What to check |
| --- | --- |
| Availability or resilience? | Availability asks whether users can get the service when needed. Resilience asks how it withstands disruption, operates through it and recovers. Examine shared dependencies as well as uptime. |
| Proprietary vs. open source? | Proprietary licenses can restrict inspection, modification and redistribution. Open source licenses permit access to source, modification and redistribution under their terms. Check who supports, reviews and patches either product. |
| Usability and responsibility? | Can operators complete routine and emergency tasks within the allowed time? Name the party that configures, monitors and restores each layer. |
| Compute and power requirements? | Size processing capacity for peaks and for operation after a failure. Check electrical supply and cooling for the equipment that must remain online. |
| Ease of recovery? | Can staff rebuild the environment, restore current data and reconnect dependencies within the outage budget? Time an actual recovery. |

## Business considerations: what rules a design out?

1. **Data classification** determines handling requirements. **Data sovereignty** asks which jurisdictions' laws apply. Check where primary data, replicas and backups may be processed or kept.
2. **Ownership** asks who holds the rights to equipment or data. Distinguish that from operational responsibility. Confirm contractual rights to retrieve data when leaving a provider.
3. **Cost and scalability:** compare equipment, staffing and standby costs with metered usage. Can capacity grow as demand changes, and what will that growth cost?
4. **Environmental requirements:** assess temperature, power, facilities and regional hazards. Two rooms in the same building may share a failure.
5. **Risk:** consider how likely a disruption is and what it would cost in safety, lost service or disclosure. Verify what remains exposed after the controls.

## Worked decision: a clinic adds online booking

The clinic requires bookings to stay in an approved jurisdiction. Its waiting-room displays need only anonymized queue numbers. The booking service sees a surge every Monday.

First rule out designs with backups outside the permitted region. Next, isolate the displays and allow only the queue feed. Scale the booking component for Monday and check that its database can keep up. Finally, restore the service in an approved location and time it. A fast web tier alone proves neither compliance nor recovery.

## Exam traps

- Private describes exclusive use. On-premises describes location.
- Separate equipment can still exchange data. Check for an automated path before choosing an air gap.
- Source availability alone does not establish an open source license or guarantee timely fixes.
- A second instance on the same host helps with some software failures, not loss of that host.

Related: [Cloud architecture](cloud.md) · [OT](operational-technology.md) · [Infrastructure protection](infrastructure-protection.md) · [Recovery](resilience-and-recovery.md) · [Practice](../../practice-questions/d3-architecture-models.md)

## Sources

- [CompTIA SY0-801 objectives](../../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt), §3.1, architecture and technical/business considerations.
- [NIST SP 800-145](../../source-material/d3/nist-cloud.txt), §2; [Microsoft shared responsibility](../../source-material/d3/shared.txt), Division of responsibility; [NIST SP 800-144](../../source-material/d3/nist-public-cloud.txt), Data Location and Data Ownership.
- [NIST SP 800-204](../../source-material/d3/nist-microservices.txt), §§2.1–2.4, 2.7–2.10; [Open Source Definition](../../source-material/d3/opensource.txt), §§2–4.
- [NIST SP 800-82r3](../../source-material/d3/nist-ot.txt), PDF pp. 27, 46, 89–91 and Appendix E.1; [NIST air gap definition](../../source-material/d3/air-gap.txt), CNSSI 4009; [Messer OT transcript](../../video-summaries/transcripts/31-operational-technology-threat-vectors-comptia-security-sy0-801-v8-2-3.txt), isolation and media.
- [CSF 2.0](../../source-material/text/NIST.CSWP.29_CSF_2.0.txt), ID.AM, ID.RA, PR.IR and RC.RP; [NIST SP 800-34r1](../../source-material/d3/nist-contingency.txt), §§3.2–3.5; [NIST SP 800-207](../../source-material/text/NIST.SP.800-207_Zero_Trust.txt), §3.3.1, usability.
