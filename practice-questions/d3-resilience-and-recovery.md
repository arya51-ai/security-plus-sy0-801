# Practice: Resilience and Recovery

[Study note](../study-notes/03-security-architecture/resilience-and-recovery.md) · [Objective 3.4](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [NIST contingency planning](../source-material/d3/nist-contingency.txt) · [Storage](../source-material/d3/nist-storage.txt) · [Metrics](../source-material/d3/metrics.txt) · [Testing](../source-material/d3/tests.txt) · [Immutable versions](../source-material/d3/immutable.txt) · [Power](../source-material/d3/rps.txt)

## 1
A warehouse system fails at 14:00 and returns to service at 15:20 with records current through 13:55. Its RTO is one hour and its RPO is ten minutes. Which assessment is correct?
- A. Both objectives were met
- B. Only the recovery time objective was met
- C. Neither objective was met
- D. Only the recovery point objective was met

**Answer:** D
**Explanation:** The recovered records are only five minutes behind the outage, inside the ten-minute allowance. The 80-minute interruption exceeds the one-hour recovery deadline.

## 2
A repairable device operates for 1,200 hours and fails four times. Completed repairs take one, two, three and six hours. What are the MTBF and MTTR, respectively?
- A. 300 hours and 3 hours
- B. 303 hours and 3 hours
- C. 300 hours and 12 hours
- D. 1,200 hours and 4 hours

**Answer:** A
**Explanation:** Divide the 1,200 operating hours by four failures to obtain 300 hours between failures. Divide the 12 repair hours by four repairs to obtain a three-hour mean repair time.

## 3
A standby facility has cooling, connectivity and some compatible servers. Staff must add equipment and restore current data before operating the full service. Which site classification best fits?
- A. Cold site
- B. Warm site
- C. Hot site
- D. Active production mirror

**Answer:** B
**Explanation:** A warm site has some equipment ready but requires further preparation. A cold site provides basic infrastructure, while a hot site is equipped for rapid takeover.

## 4
A data center has generators that require 45 seconds to accept the critical load. Servers have redundant internal power supplies but still shut down during the transfer. What should bridge that interval?
- A. A surge protector
- B. An additional internal power module connected to the same source
- C. A UPS rated for the required load and runtime
- D. A larger generator fuel tank

**Answer:** C
**Explanation:** A UPS supplies immediate temporary power while generators start. Redundant internal power modules cannot sustain equipment when all incoming power is absent.

## 5
A faulty application update overwrites several days of correct inventory values. The live copy and its replica both show the incorrect numbers. Which preparation most directly supports recovery of the earlier values?
- A. A second current replica of the same records
- B. A larger pool of application servers
- C. Dual power feeds to the storage array
- D. Retained, protected point-in-time backups with tested restoration

**Answer:** D
**Explanation:** Recovering earlier values requires usable history from before the erroneous change. A live replica can faithfully reproduce that change.

## 6
During an exercise, a bank processes yesterday's transactions against a restored copy at its alternate site and compares totals with the known results. Customers continue to use the primary site. What type of test is this?
- A. Full service failover
- B. Parallel processing
- C. A discussion-only simulation
- D. A production site shutdown

**Answer:** B
**Explanation:** The alternate environment performs actual processing while production remains in place. This tests output consistency without transferring live customer service.

## 7
A service receives 730 requests per minute at peak. Each identical worker safely handles 200 requests per minute. Assuming even distribution and no other bottlenecks, how many running workers are required to sustain peak demand immediately after losing one worker?
- A. Four
- B. Six
- C. Five
- D. Three

**Answer:** C
**Explanation:** Four surviving workers provide capacity for 800 requests per minute. Five must already be running to leave four after one fails.
