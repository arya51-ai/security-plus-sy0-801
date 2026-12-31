# Resilience and Recovery

**Domain:** 3.0 Security Architecture (19%)
**Objective:** 3.4 Explain the importance of resilience and recovery in security architecture

A pharmacy loses its dispensing system at 10:00. Staff follow an approved downtime procedure while IT restores the service. **Business continuity** keeps essential work going. **Disaster recovery** restores the disrupted technology and data. **Resilience** includes preparing for disruption, limiting its effects and recovering useful service.

## Recovery metrics: start with the business impact

A **business impact analysis (BIA)** identifies critical functions, supporting resources, dependencies and the consequences of delay or lost data. Agree on acceptable limits before buying a standby site. Restoring the dispensary application without its identity service or prescription database does not restore dispensing.

| Metric | Question | How to interpret it |
| --- | --- | --- |
| Recovery time objective (RTO) | How long may the resource be unavailable? | Target for restoring service after disruption. |
| Recovery point objective (RPO) | How far back may the recovered data go? | Target for allowable data loss measured in time before disruption. |
| Mean time to repair (MTTR) | On average, how long do repairs take? | Total repair time divided by completed repairs, including verification of function. |
| Mean time between failures (MTBF) | How long does a repairable system operate between failures on average? | Total operating time divided by failures over the observation period. |

**Memory cue:** point looks back, time looks forward. Objectives are targets. Means describe observed behavior.

### Worked outage: the service came back, but was the data current?

The outage begins at 10:00. RTO is 60 minutes and RPO is 15 minutes. The newest usable recovery point is 09:40. Staff confirm the service works at 10:45.

1. Service deadline: 10:00 + 60 minutes = **11:00**. Actual downtime was 45 minutes. RTO met.
2. Oldest acceptable data: 10:00 − 15 minutes = **09:45**. Restoring 09:40 risks losing 20 minutes. RPO missed by 5 minutes.
3. Faster startup would not fix the missing transactions. Improve recovery-point frequency or availability, then test that the newer points are usable.

Separately, a repairable device operated for 990 hours and failed three times. Repairs took 2, 3 and 4 hours. **MTBF = 990 ÷ 3 = 330 operating hours. MTTR = 9 ÷ 3 = 3 hours.** Neither average guarantees that the next outage meets a target. The exam uses *repair* for MTTR; time waiting for a technician may extend total downtime beyond repair time.

## Site considerations: what is ready?

| Site | What is ready? | What still costs time? |
| --- | --- | --- |
| Cold | Space, power and environmental infrastructure | Acquire or install equipment, configure services and restore data. Lowest standing readiness. |
| Warm | Some equipment and connectivity are prepared | Complete configuration, supply missing capacity and bring data current. |
| Hot | Equipped and configured for rapid operation | Confirm data currency, redirect users and validate the application. Higher ongoing expense. |

**Environmental considerations** include cooling, electricity, connectivity and regional hazards. A hot site beside the primary facility may share its flood risk or power feed. A geographically independent warm site may be preferable if its tested recovery fits the deadline. Hot does not guarantee zero lost transactions.

## Redundancy strategies and solutions

- **Load balancing** distributes requests among targets. Health checks let a balancer direct work away from unhealthy instances. Distribution alone does not create extra servers.
- **Clustering** coordinates nodes so that a surviving node can assume a failed role. A heartbeat helps nodes detect failures. **Failover** is the transfer of work.
- **Autoscaling** adds or removes capacity according to demand or policy within configured limits. It cannot make an undersized database handle more work by adding web servers.
- **High availability (HA)** is the goal of minimizing service interruptions through redundancy, health checks and failover. It can coexist with a separate recovery plan for a site-wide loss.
- **Multicloud systems** use more than one provider. A second provider helps with a provider outage only if the workload, data, connectivity and necessary identities remain usable there.

**Platform diversity** reduces shared causes of failure. Different vendor platforms can reduce dependence on one implementation. Different hardware can reduce common equipment risks. Virtualization allows different guest systems and portable workloads, but two virtual machines on one physical host still share that host. Additional platforms also need maintenance and testing.

### Capacity planning under failure

Four workers each handle 100 orders per minute. Peak demand is 350. Normally 400 is sufficient. With one worker unavailable, capacity falls to 300. For immediate tolerance of one worker loss at peak, use at least five such workers: four surviving workers provide 400. This assumes equal work distribution and no other bottleneck. Check storage, network, power and startup delay as well as compute.

### Power: identify the interruption

| Problem | Control | Limitation |
| --- | --- | --- |
| Brief voltage spike | Surge protector | Limits harmful voltage excursions; it supplies no backup runtime. |
| An internal power module fails | Redundant power supply (RPS) | Remaining modules must carry the load. Both cords on one failed circuit still lose power. |
| Utility power stops immediately | Uninterruptible power supply (UPS) | Stored energy bridges a short loss, generator startup or safe shutdown. Runtime depends on load. |
| Extended utility outage | Power generator | Needs startup time, capacity and fuel. Use a UPS to cover the transition. |

## Storage redundancy is different from recovery history

Disk redundancy, such as mirroring, can preserve access when a drive fails. Replication maintains another copy, potentially at a different site. A current replica may also reflect an unwanted deletion. A **snapshot** captures a point in time; one kept solely on the original storage cannot cover loss of that entire storage system.

Design **backups** around four questions:

1. **Scope:** can the service be reconstructed? Include records, configuration, dependencies and access to the keys needed for protected backups. Recover related datasets to a consistent point.
2. **Retention:** how far back must recovery go? Frequency controls spacing between recovery points; retention controls how long each remains available. Hourly copies kept for one day cannot restore last week's data.
3. **Immutability:** can an existing protected copy be changed or deleted during its lock period? Write-once, read-many (WORM) controls can preserve a version. A lock cannot make incorrect data correct.
4. **Restoration testing:** verify backup integrity, restore into an appropriate isolated environment, start dependencies, reconcile records and perform a business transaction. Measure time and data currency. Record gaps and retest.

**Decision cue:** if the outage is a failed drive, consider redundant storage. If staff need Tuesday's correct records after Wednesday's erroneous update, find a retained, verified recovery point.

## What did the exercise prove?

- **Simulation:** rehearse a disruption and responses in a controlled scenario. A discussion can expose missing contacts or decisions without proving a real cutover.
- **Parallel processing:** run equivalent work on the recovery system while the primary continues serving users. Compare outputs, such as replayed historical totals. Avoid duplicating real payments.
- **Failover test:** deliberately transfer the service to the alternate system under a controlled plan. Verify routing, access, capacity and end-user results. A backup restore alone does not prove users can reach the alternate.

## Exam traps

- A successful backup job is not a successful restore. Measure the last **usable** point.
- A hot site addresses readiness; replication frequency and recovery history address different risks.
- A spare component is not independent if the same outage disables both.
- MTBF should generally increase and MTTR decrease. Neither is the business's maximum acceptable downtime.
- When the question asks how people continue work during recovery, look for continuity procedures.

Related: [Infrastructure failure modes](infrastructure-protection.md) · [Cloud](cloud.md) · [Data protection](data-protection.md) · [Practice](../../practice-questions/d3-resilience-and-recovery.md)

## Sources

- [CompTIA SY0-801 objectives](../../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt), §3.4; [CSF 2.0](../../source-material/text/NIST.CSWP.29_CSF_2.0.txt), PR.IR-02–04, PR.DS-11 and RC.RP-03–05.
- [NIST SP 800-34r1](../../source-material/d3/nist-contingency.txt), §§3.2–3.5, PDF pp. 60–62, 71 and glossary; [Atlassian metrics](../../source-material/d3/metrics.txt), MTBF and mean time to repair; [Arizona district DR plan](../../source-material/d3/tests.txt), Testing the Disaster Recovery Plan.
- [NIST SP 800-53r5](../../source-material/d3/nist-controls.txt), SC-29 and PE-11; [NIST SP 800-82r3](../../source-material/d3/nist-ot.txt), PDF p. 131, Power; [NIST surge protector](../../source-material/d3/surge.txt), definition; [Dell redundant supplies](../../source-material/d3/rps.txt), modules and feeds.
- [AWS load balancing](../../source-material/d3/loadbalancing.txt), health checks; [AWS EC2 Auto Scaling](../../source-material/d3/scaling.txt), groups and limits; [Microsoft failover clustering](../../source-material/d3/cluster.txt), nodes and heartbeats; [Google Cloud multicloud](../../source-material/d3/multicloud.txt), management and networking.
- [NIST SP 800-209](../../source-material/d3/nist-storage.txt), §§4.2.1, 4.2.4 and IS-SS-R10; [Amazon S3 Object Lock](../../source-material/d3/immutable.txt), retention periods and version protection.
