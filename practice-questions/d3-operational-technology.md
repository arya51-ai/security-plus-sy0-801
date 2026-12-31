# Practice: Operational Technology

[Study note](../study-notes/03-security-architecture/operational-technology.md) · [Objective 3.1](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [NIST OT security](../source-material/d3/nist-ot.txt) · [Messer OT](../video-summaries/transcripts/31-operational-technology-threat-vectors-comptia-security-sy0-801-v8-2-3.txt)

## 1
A dairy's refrigeration sensor reports the correct temperature. The operator display also shows that value. Which component normally compares it with the target and decides how to adjust cooling?
- A. The actuator
- B. The operator display
- C. The temperature sensor
- D. The process controller

**Answer:** D
**Explanation:** The controller compares a measurement with a set point and selects the response. The actuator carries out the response.

## 2
An inspection gateway passes twice the required traffic volume but occasionally delays a time-critical conveyor signal beyond its specified deadline. What should drive the acceptance decision?
- A. Average bandwidth utilization
- B. Predictability of response time and allowable jitter
- C. Total storage available for event records
- D. Number of simultaneous office users

**Answer:** B
**Explanation:** A real-time control process must meet its timing requirements consistently. High throughput cannot compensate for missing a safety-relevant deadline.

## 3
A water utility must automatically export hourly totals to an enterprise reporting system. The approved design must physically enforce a single direction of transfer. Which boundary best fits?
- A. A unidirectional gateway from operations toward reporting
- B. A pair of VLANs with bidirectional routing
- C. An air gap with supervised manual transfers
- D. An authenticated remote desktop connection

**Answer:** A
**Explanation:** A unidirectional gateway permits automated export while enforcing one direction. Manual transfers cannot meet the automation requirement.

## 4
A supplier releases an update for a continuously operating production system. Operations can maintain safe conditions until a planned outage, but the update has not been tested with the controller software. What is the best response?
- A. Apply it immediately under the office desktop restart policy
- B. Remove the system from future patch consideration
- C. Limit exposure, validate the update offline and coordinate deployment with operations
- D. Schedule an automatic restart during the lowest office usage period

**Answer:** C
**Explanation:** Testing and a planned outage address both update risk and process continuity. Temporary compensating controls reduce exposure while compatibility is assessed.

## 5
A chemical plant must move a process to an engineered safe state when an approved safety threshold is crossed, even if this halts production. Which system best matches that purpose?
- A. A redundant reporting database
- B. A remote maintenance gateway
- C. A safety instrumented system
- D. A production analytics dashboard

**Answer:** C
**Explanation:** A safety instrumented system performs defined safety functions under specified conditions. Redundant reporting cannot itself put the process into a safe state.

## 6
A packaging line has no network links to the business office or internet. Technicians bring approved maintenance packages on removable media. Which safeguard remains directly relevant despite network isolation?
- A. Add bandwidth to the office internet gateway
- B. Move the production dashboard to a second public region
- C. Configure a second office VPN concentrator
- D. Control media transfers and validate supplier updates before use

**Answer:** D
**Explanation:** Manual transfers and supplied equipment still cross the operational boundary. An air gap does not establish that incoming maintenance material is approved or compatible.
