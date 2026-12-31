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

## 2
An internet firewall enforces company policy correctly, but office workstations and a restricted archive communicate through an internal router without crossing it. Where should a new rule restricting workstation traffic be enforced?
- A. On the internet provider's upstream router
- B. At the external VPN endpoint
- C. At the internal boundary traversed by archive traffic
- D. On the public web service's load balancer

**Answer:** C
**Explanation:** The policy must operate where the relevant traffic actually crosses zones. A perimeter device cannot enforce rules on traffic it never receives.

## 3
An appliance still runs a management service retired last quarter. A different supported service handles all administration. Which change most directly reduces the appliance's attack surface?
- A. Retain more logs for the retired service
- B. Move the retired service to a different scheduled maintenance window
- C. Collect additional uptime metrics for the retired service
- D. Disable the retired service and remove its obsolete access rules

**Answer:** D
**Explanation:** Least functionality removes unnecessary capabilities and connections. Observation and scheduling leave the unused interface available.

## 4
A medical records portal must refuse new requests whenever neither the primary nor backup policy service can validate authorization. What behavior meets this requirement?
- A. Fail open for previously registered devices
- B. Fail closed for the affected requests
- C. Forward new requests without a decision and review them later
- D. Distribute requests across both unavailable policy services

**Answer:** B
**Explanation:** Failing closed denies access when the required check cannot be completed. A previously registered device does not establish authorization for the current request.

## 5
Two redundant appliances on independent power feeds stop working after the same vendor software defect affects both. Which change most directly addresses that shared failure cause?
- A. Add a third appliance with the same affected release
- B. Increase the battery runtime for both appliances
- C. Introduce a compatible, separately implemented platform and test policy consistency
- D. Increase link capacity between the appliances

**Answer:** C
**Explanation:** Implementation diversity can reduce correlated failures caused by one software defect. Independent power addresses a different failure cause.

## 6
During a controlled exercise, a content inspection service becomes unavailable. Requests keep reaching their destination through the original gateway, and no alternate inspector takes over. How did the inspection control behave?
- A. It failed open
- B. It failed closed
- C. It failed over to a peer
- D. It isolated the destination

**Answer:** A
**Explanation:** Traffic continued without the unavailable inspection check. Failover would require another functioning component to assume the role.
