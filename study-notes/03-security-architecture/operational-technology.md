# Operational Technology

**Domain:** 3.0 Security Architecture (19%)
**Objective:** 3.1 Compare and contrast security implications of different architecture models

**Operational technology (OT)** monitors or changes the physical world. A hospital's billing application handles information. Its building controls regulate temperature and ventilation. Both use computers, but a restart of the second system could affect the people in the building.

Industrial control systems (ICS) are an important class of OT. An Internet of Things (IoT) sensor may also participate in OT. The deciding clue is its function: does it measure or influence a physical process?

## Trace a control loop

Imagine a tank that must stay near an approved water level.

1. A **sensor** measures the level and sends the reading to a controller.
2. A **controller**, such as a programmable logic controller (PLC), compares the measurement with a target called the **set point** and determines a response.
3. An **actuator** carries it out. A valve changes position or a pump changes output. The next reading closes the loop.
4. A **human-machine interface (HMI)** shows the operator the process status and provides authorized controls. A display is not the valve or the controller.

Memory cue: **sense, decide, act**. If the screen shows a plausible but incorrect level, the system may be available while its integrity is inadequate. Protect the readings, commands and approved configuration as well as uptime.

A **distributed control system (DCS)** coordinates local controllers in a process, such as production at a power plant. **Supervisory control and data acquisition (SCADA)** supports monitoring and supervisory control across assets, such as a power distribution network. They can work together. Industrial communications may use specialized protocols such as Modbus. Choose boundaries that permit needed process traffic and respect its timing.

## What changes when safety is at stake?

| Constraint | Architectural consequence |
| --- | --- |
| Safety | Start with the consequences for people, equipment and the environment. A safety instrumented system (SIS) can move a process to a defined safe state when a threshold is crossed. |
| Timing | Some operations require a predictable response within a deadline. High average throughput does not compensate for unpredictable delay or jitter. |
| Availability | Continuous processes may require planned outages and redundant equipment. An unscheduled reboot can interrupt production even if it takes only a minute. |
| Support | Specialized or older systems may lack current vendor support. Validate changes with operations staff and use compensating controls where updates must wait. |

IT also needs availability, and OT still needs confidentiality. Avoid a universal ranking. If continuing production would endanger people, reaching a safe state takes priority over keeping the line running.

## Choose the boundary from the required flow

**Scenario:** Managers need production totals, but office workstations have no business controlling equipment.

- Map which system produces totals and which one reads them. Keep control devices in a separate OT zone. Place an approved reporting intermediary in a demilitarized zone (DMZ) between operations and business systems.
- Permit only the required exchanges at each boundary. If one-way export is sufficient and the design supports it, a **unidirectional gateway** or **data diode** can enforce that direction. It cannot provide a two-way interactive maintenance session over that link.
- If policy demands no automated connection, physically isolate the network and control any manual transfers. An air gap still requires procedures for removable media, supplier equipment and updates.
- Where remote maintenance is permitted, use separately authorized access, multifactor authentication and a managed route. Do not make routine office access sufficient for control operations.

## Worked decision: an update arrives mid-shift

An update is available for a controller supporting continuous production. The supplier has not yet certified compatibility. Operations has a planned outage on Friday.

The immediate decision is whether the process can remain safe until then. Document the risk with the engineers. Limit unnecessary communication while the update is evaluated. Test it offline with the vendor, including timing and safety functions. Back up the approved configuration, prepare a rollback, schedule the change and have operations verify correct physical behavior before resuming normal production.

If safe operation cannot be maintained, escalate to the people responsible for the process and follow its safety procedures. A cybersecurity checklist cannot prescribe the safe position of a particular valve.

## Exam traps

- Isolated VLANs share infrastructure. A one-way gateway still transfers data. Neither alone proves an air gap.
- Real-time means meeting a deadline, not simply having a fast connection.
- A successful software installation does not demonstrate correct physical behavior.
- “Patch promptly” requires assessing operational risk. Neither immediate untested deployment nor indefinite deferral is a sound default.

Related: [Architecture models](architecture-models.md) · [Infrastructure protection](infrastructure-protection.md) · [OT exposure and safeguards](../02-threats-vulnerabilities-and-attacks/vectors/operational-technology-threat-vectors.md) · [Change management](../01-general-security-concepts/change-management.md) · [Practice](../../practice-questions/d3-operational-technology.md)

## Sources

- [CompTIA SY0-801 objectives](../../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt), §3.1, OT and segmentation.
- [NIST SP 800-82r3](../../source-material/d3/nist-ot.txt), PDF pp. 19–21, 27, 36, 42, 46 (defense in depth, control systems and safety), 89–91 and 224 (isolation), 131 and 142 (recovery and patch management).
- [Messer OT transcript](../../video-summaries/transcripts/31-operational-technology-threat-vectors-comptia-security-sy0-801-v8-2-3.txt), isolation, suppliers, backups and change control; [IoT transcript](../../video-summaries/transcripts/30-iot-threat-vectors-comptia-security-sy0-801-v8-2-3.txt), building automation and VLANs.
- [CSF 2.0](../../source-material/text/NIST.CSWP.29_CSF_2.0.txt), ID.AM-03, PR.IR and RC.RP-05.
