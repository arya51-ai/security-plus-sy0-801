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
**Not A:** Physical segmentation uses dedicated switches or cabling. These VLANs share the same switches.
**Not B:** An air gap has no network connection. The firewall still permits the approved registration service.
**Not D:** A community cloud is shared by organizations with common needs. This question is about separating campus networks.

## 2
A film studio needs to release changes to its search component weekly and scale that component without deploying additional copies of its licensing software. Which design most directly supports both goals?
- A. Independently deployable microservices
- B. A larger server running a single application package
- C. A pool of identical full-application replicas
- D. Separate physical switches for each development team

**Answer:** A
**Explanation:** Independent service boundaries allow separate releases and scaling. Replicating the entire package would also replicate the licensing component.
**Not B:** One larger server still deploys the whole package. Scaling search would still carry the licensing software.
**Not C:** Full-application replicas copy every component. The studio needs to scale search without extra licensing copies.
**Not D:** Separate switches isolate teams on the network. They do not let one component release and scale on its own.

## 3
A research archive permits supervised manual imports but forbids physical network connections and all automated exchanges with other systems. Which design meets that requirement?
- A. A firewall allowing only scheduled transfers
- B. A one-way gateway receiving approved records
- C. A dedicated switch with an uplink to a private gateway
- D. An air-gapped network with controlled media transfers

**Answer:** D
**Explanation:** An air gap excludes connected and automated transfer paths. A one-way link still performs automated exchanges.
**Not A:** A firewall that allows scheduled transfers is still a connected, automated path. The archive forbids those exchanges.
**Not B:** A one-way gateway still performs automated transfer. The archive allows only supervised manual imports.
**Not C:** A switch with an uplink to a gateway is a live network path. The archive forbids physical network connections.

## 4
A provider guarantees storage in an approved country but will not specify who retains rights to research records or whether the institution can retrieve them at contract end. Which issue needs resolution?
- A. Compute elasticity for adding processing capacity
- B. Data ownership and exit rights
- C. Physical segmentation of the archive network
- D. Environmental capacity for power and cooling

**Answer:** B
**Explanation:** A location promise answers where storage occurs. The contract must separately address ownership and the customer's ability to recover its records when service ends.
**Not A:** Elasticity is about growing and shrinking compute. The provider already promised a storage country.
**Not C:** Physical segmentation isolates systems on dedicated equipment. The open issue is who owns the records and can retrieve them.
**Not D:** Environmental capacity covers power, cooling and facilities. The missing answers are ownership and retrieval at contract end.

## 5
A supplier allows customers to inspect source code under an agreement that prohibits redistributing modified versions. A buyer requires open source software. What is the strongest reason to reject the claim that this license qualifies?
- A. The supplier also offers paid support
- B. The distribution terms prohibit sharing derived works
- C. The product is hosted in a vendor facility
- D. The supplier controls which changes enter its official release

**Answer:** B
**Explanation:** Open source licensing requires rights to modify and redistribute under the license terms. Reading the source alone is insufficient.
**Not A:** Paid support can exist for open source products. Support fees do not decide whether the license is open source.
**Not C:** Hosting location does not define the license. The problem is the ban on redistributing modified versions.
**Not D:** Many open source projects control their official release. Buyers can still modify and share under the license.

## 6
A factory compares two designs with identical normal uptime. The selection criterion is whether order processing can resume within two hours after a site loss. Which evidence is most useful?
- A. A month of average processor utilization
- B. A list of hardware warranties at the original site
- C. A timed alternate-site restore that completes an order
- D. A report showing that each backup job started on schedule

**Answer:** C
**Explanation:** Restoring dependencies and completing an order demonstrates recovery of the required service within a measurable interval. Routine uptime and backup scheduling do not establish that result.
**Not A:** Average processor use describes normal load. It does not show whether orders can resume within two hours after a site loss.
**Not B:** Warranties cover hardware replacement at the original site. The criterion is recovery at an alternate site.
**Not D:** A backup job starting on schedule does not prove a restore. Staff still need dependencies and a completed order.

## 7
A team stores server settings as reviewed code and rebuilds identical environments from it. What is this?
- A. Microservices
- B. Air gapping
- C. Infrastructure as code
- D. Virtual desktop infrastructure

**Answer:** C
**Explanation:** Infrastructure as code makes builds repeatable and changes reviewable.
**Not A:** Microservices split an app into separately deployable services. This team is storing server settings as code.
**Not B:** Air gapping isolates a network from other systems. Rebuilding environments from reviewed code is a different practice.
**Not D:** Virtual desktop infrastructure hosts user desktops on servers. The question is about rebuilding server environments from code.

## 8
Guest records must stay under Canadian law. A proposed design keeps its backups in another country. Which consideration is at stake?
- A. Data sovereignty
- B. Scalability
- C. Usability
- D. Compute

**Answer:** A
**Explanation:** Sovereignty is about which laws apply, and that includes replicas and backups.
**Not B:** Scalability is the ability to grow and shrink with demand. The issue here is which country's law applies to the backups.
**Not C:** Usability is whether staff can complete tasks. Backup location is a legal and placement question.
**Not D:** Compute is processing capacity. The proposed design fails because backups would leave the required jurisdiction.

## 9
A booking site must handle ten times its normal traffic during a festival, then shrink again. Which property matters most?
- A. Ownership
- B. Scalability
- C. Air gap
- D. Open source licensing

**Answer:** B
**Explanation:** Scalability is the ability to grow and shrink with demand.
**Not A:** Ownership asks who holds rights to equipment or data. The festival need is extra capacity, then a shrink.
**Not C:** An air gap isolates a network. The booking site must stay reachable and handle a traffic surge.
**Not D:** Open source licensing is about rights to inspect and share code. It does not size the site for festival traffic.

## 10
A company wants to inspect and modify the source of a tool it depends on. Which choice supports that?
- A. A proprietary license
- B. A hosted-only product
- C. A closed firmware image
- D. An open source license

**Answer:** D
**Explanation:** Open source licenses permit inspection and modification under their terms. Someone still has to maintain it.
**Not A:** A proprietary license can forbid inspection or modification of source. That is the opposite of what the company wants.
**Not B:** A hosted-only product may never expose source. The company wants to inspect and modify the tool itself.
**Not C:** A closed firmware image hides the internals. The company needs source it can inspect and change.
