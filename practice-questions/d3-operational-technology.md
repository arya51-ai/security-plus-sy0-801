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
**Not A:** The actuator carries out a cooling change, such as a valve or compressor. It does not compare the reading with the target.
**Not B:** The operator display shows the value. A human-machine interface is not the component that selects the cooling response.
**Not C:** The sensor measures temperature and reports it. Comparing that reading with the set point is the controller's job.

## 2
An inspection gateway passes twice the required traffic volume but occasionally delays a time-critical conveyor signal beyond its specified deadline. What should drive the acceptance decision?
- A. Average bandwidth utilization
- B. Predictable response time and limited jitter
- C. Total storage available for long-term event records
- D. Number of simultaneous office users

**Answer:** B
**Explanation:** A real-time control process must meet its timing requirements consistently. High throughput cannot compensate for missing a safety-relevant deadline.
**Not A:** Average bandwidth can look healthy while a time-critical signal still misses its deadline. Throughput is not real-time timing.
**Not C:** Event storage helps later review. It does not decide whether a conveyor signal arrived on time.
**Not D:** Office user count is an IT load measure. The acceptance issue is delay on a time-critical control signal.

## 3
A water utility must automatically export hourly totals to an enterprise reporting system. The approved design must physically enforce a single direction of transfer. Which boundary best fits?
- A. A unidirectional gateway toward reporting
- B. A pair of VLANs with bidirectional routing
- C. An air gap with supervised manual transfers
- D. An authenticated remote desktop connection

**Answer:** A
**Explanation:** A unidirectional gateway permits automated export while enforcing one direction. Manual transfers cannot meet the automation requirement.
**Not B:** Bidirectional VLAN routing still allows traffic both ways. The design must physically enforce a single direction.
**Not C:** An air gap with manual transfers cannot meet the automatic hourly export requirement.
**Not D:** Remote desktop is an interactive two-way session. The utility needs an automated one-way export.

## 4
A supplier releases an update for a continuously operating production system. Operations can maintain safe conditions until a planned outage, but the update has not been tested with the controller software. What is the best response?
- A. Apply it immediately under the office desktop restart policy
- B. Remove the system from future patch consideration
- C. Limit exposure, test the update, then deploy in a planned outage
- D. Schedule an automatic restart during the lowest office usage period

**Answer:** C
**Explanation:** Testing and a planned outage address both update risk and process continuity. Temporary compensating controls reduce exposure while compatibility is assessed.
**Not A:** An office desktop restart policy ignores OT safety and untested controller compatibility. Production is continuous.
**Not B:** Dropping the system from patching leaves a known update unused forever. The right path is test, then a planned change.
**Not D:** Lowest office usage is an IT window. The production system needs an operations-approved outage after offline testing.

## 5
A chemical plant must move a process to an engineered safe state when an approved safety threshold is crossed, even if this halts production. Which system best matches that purpose?
- A. A redundant reporting database
- B. A remote maintenance gateway
- C. A safety instrumented system
- D. A production analytics dashboard

**Answer:** C
**Explanation:** A safety instrumented system performs defined safety functions under specified conditions. Redundant reporting cannot itself put the process into a safe state.
**Not A:** A redundant reporting database keeps history available. It cannot move a chemical process to a safe state.
**Not B:** A remote maintenance gateway provides a support path. It is not the system that trips on a safety threshold.
**Not D:** An analytics dashboard shows production data. Crossing a safety threshold requires an automatic safety action.

## 6
A packaging line has no network links to the business office or internet. Technicians bring approved maintenance packages on removable media. Which safeguard remains directly relevant despite network isolation?
- A. Add bandwidth to the office internet gateway
- B. Move the production dashboard to a second public region
- C. Configure a second office VPN concentrator
- D. Control media transfers and check supplier updates

**Answer:** D
**Explanation:** Manual transfers and supplied equipment still cross the operational boundary. An air gap does not establish that incoming maintenance material is approved or compatible.
**Not A:** Office internet bandwidth does not protect an isolated packaging line. The remaining path is removable media.
**Not B:** A second public region is a cloud placement choice. This line has no network link to the office or internet.
**Not C:** Another office VPN concentrator serves remote users. It does not inspect maintenance packages brought on media.
