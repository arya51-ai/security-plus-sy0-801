# Practice: Infrastructure Protection

[Study note](../study-notes/03-security-architecture/infrastructure-protection.md) · [Objective 3.2](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [NIST boundary controls](../source-material/d3/nist-controls.txt) · [Attack surface](../source-material/d3/surface.txt) · [Failure modes](../source-material/d3/failure.txt) · [Failover](../source-material/d3/cluster.txt)

## 1
A library needs a public catalog front end. Only its application service should reach the private loans database. Where should the internet-facing component go?
- A. In a separated DMZ with narrowly permitted application traffic
- B. On the database subnet with the same access as the application
- C. On the administration network with the management consoles
- D. In a disconnected network with manual catalog updates only

**Answer:** A
**Explanation:** A DMZ supports public access while restricting communication into internal zones. The application and database can remain behind separate controls.
**Not B:** Putting the catalog on the database subnet gives a public front end the same reach as the application. Only the app should reach loans.
**Not C:** The administration network holds management consoles. A public catalog does not belong with those privileged interfaces.
**Not D:** A disconnected network cannot serve a public catalog. Visitors need live access, with the database kept private.

## 2
An internet firewall enforces company policy correctly, but office workstations and a restricted archive communicate through an internal router without crossing it. Where should a new rule restricting workstation traffic be enforced?
- A. On the internet provider's upstream router, outside the office
- B. At the external VPN endpoint used by remote staff
- C. On the internal path used by archive traffic
- D. On the public web service's load balancer

**Answer:** C
**Explanation:** The policy must operate where the relevant traffic actually crosses zones. A perimeter device cannot enforce rules on traffic it never receives.
**Not A:** The provider's upstream router sits outside the office. Workstation-to-archive traffic never crosses it.
**Not B:** The external VPN endpoint handles remote access. Internal workstations reach the archive without using that VPN.
**Not D:** The public web load balancer handles internet visitors. It does not sit on the internal path to the archive.

## 3
An appliance still runs a management service retired last quarter. A different supported service handles all administration. Which change most directly reduces the appliance's attack surface?
- A. Retain more logs for the retired service
- B. Move the retired service to a different scheduled maintenance window
- C. Collect additional uptime metrics for the retired service
- D. Disable the retired service and remove its obsolete access rules

**Answer:** D
**Explanation:** Least functionality removes unnecessary capabilities and connections. Observation and scheduling leave the unused interface available.
**Not A:** Keeping more logs records activity. The retired management service would still be reachable.
**Not B:** A new maintenance window only changes when the service is touched. The unused interface remains available.
**Not C:** Extra uptime metrics observe the retired service. Least functionality means removing it, not watching it.

## 4
A medical records portal must refuse new requests whenever neither the primary nor backup policy service can validate authorization. What behavior meets this requirement?
- A. Fail open for previously registered devices
- B. Fail closed for the affected requests
- C. Forward new requests without a decision and review them later
- D. Distribute requests across both unavailable policy services

**Answer:** B
**Explanation:** Failing closed denies access when the required check cannot be completed. A previously registered device does not establish authorization for the current request.
**Not A:** Fail open would allow requests when the check cannot run. This portal must refuse new requests in that case.
**Not C:** Forwarding without a decision skips authorization. The requirement is to refuse the request, not review it later.
**Not D:** Both policy services are unavailable. Spreading requests across them still cannot validate authorization.

## 5
Two redundant appliances on independent power feeds stop working after the same vendor software defect affects both. Which change most directly addresses that shared failure cause?
- A. Add a third appliance running the same affected software release
- B. Increase the battery runtime for both appliances
- C. Use a separately implemented platform and test policy
- D. Increase link capacity between the appliances

**Answer:** C
**Explanation:** Implementation diversity can reduce correlated failures caused by one software defect. Independent power addresses a different failure cause.
**Not A:** A third copy of the same release shares the vendor defect. Redundancy without diversity can fail together.
**Not B:** Longer battery runtime covers a power loss. Both appliances already have independent feeds; the shared cause was software.
**Not D:** More link capacity between the appliances does not change the shared software defect that stopped both.

## 6
During a controlled exercise, a content inspection service becomes unavailable. Requests keep reaching their destination through the original gateway, and no alternate inspector takes over. How did the inspection control behave?
- A. It failed open
- B. It failed closed
- C. It failed over to a peer
- D. It isolated the destination

**Answer:** A
**Explanation:** Traffic continued without the unavailable inspection check. Failover would require another functioning component to assume the role.
**Not B:** Fail closed would stop requests when inspection is down. Here traffic still reached the destination.
**Not C:** Failover needs a working peer to take over. No alternate inspector assumed the role.
**Not D:** Isolation would cut the destination off. Requests kept arriving through the original gateway.
