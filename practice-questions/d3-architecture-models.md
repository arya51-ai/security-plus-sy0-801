# Practice: Architecture Models

[Study note](../study-notes/03-security-architecture/architecture-models.md) · [Objective 3.1](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [NIST segmentation](../source-material/d3/nist-ot.txt) · [Air gap](../source-material/d3/air-gap.txt) · [Microservices](../source-material/d3/nist-microservices.txt) · [Cloud governance](../source-material/d3/nist-public-cloud.txt) · [Open source](../source-material/d3/opensource.txt)

## 1
A university separates classroom and registrar devices using VLANs on the same switches. A firewall permits only the approved registration service between them. What design is in use?
- A. Physical segmentation
- B. Air-gapped networking
- C. Logical segmentation
- D. Community cloud

**Answer:** C
**Explanation:** VLANs and traffic rules separate groups on shared infrastructure. The approved automatic connection also rules out an air gap.

## 2
A film studio needs to release changes to its search component weekly and scale that component without deploying additional copies of its licensing software. Which design most directly supports both goals?
- A. Independently deployable microservices
- B. A larger server running a single application package
- C. A pool of identical full-application replicas
- D. Separate physical switches for each development team

**Answer:** A
**Explanation:** Independent service boundaries allow separate releases and scaling. Replicating the entire package would also replicate the licensing component.

## 3
A research archive permits supervised manual imports but forbids physical network connections and all automated exchanges with other systems. Which design meets that requirement?
- A. A firewall allowing only scheduled transfers
- B. A one-way gateway receiving approved records
- C. A dedicated switch with an uplink to a private gateway
- D. An air-gapped network with a controlled media procedure

**Answer:** D
**Explanation:** An air gap excludes connected and automated transfer paths. A one-way link still performs automated exchanges.

## 4
A provider guarantees storage in an approved country but will not specify who retains rights to research records or whether the institution can retrieve them at contract end. Which issue needs resolution?
- A. Compute elasticity
- B. Data ownership and exit rights
- C. Physical segmentation
- D. Environmental capacity

**Answer:** B
**Explanation:** A location promise answers where storage occurs. The contract must separately address ownership and the customer's ability to recover its records when service ends.

## 5
A supplier allows customers to inspect source code under an agreement that prohibits redistributing modified versions. A buyer requires open source software. What is the strongest reason to reject the claim that this license qualifies?
- A. The supplier also offers paid support
- B. The distribution terms prohibit sharing derived works
- C. The product is hosted in a vendor facility
- D. The supplier controls which changes enter its official release

**Answer:** B
**Explanation:** Open source licensing requires rights to modify and redistribute under the license terms. Reading the source alone is insufficient.

## 6
A factory compares two designs with identical normal uptime. The selection criterion is whether order processing can resume within two hours after a site loss. Which evidence is most useful?
- A. A month of average processor utilization
- B. A list of hardware warranties at the original site
- C. A timed alternate-site restore including dependencies and a completed order
- D. A report showing that each backup job started on schedule

**Answer:** C
**Explanation:** Restoring dependencies and completing an order demonstrates recovery of the required service within a measurable interval. Routine uptime and backup scheduling do not establish that result.
