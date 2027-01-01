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
**Not A:** RPO was met, but the 80-minute outage exceeded the one-hour RTO, so both objectives were missed.
**Not B:** The RTO is the one-hour restore deadline. Service returned after 80 minutes, so that objective was missed.
**Not C:** Records were only five minutes behind the 14:00 failure, inside the ten-minute RPO. One objective was met.

## 2
A repairable device operates for 1,200 hours and fails four times. Completed repairs take one, two, three and six hours. What are the MTBF and MTTR, respectively?
- A. 300 hours and 3 hours
- B. 303 hours and 3 hours
- C. 300 hours and 12 hours
- D. 1,200 hours and 4 hours

**Answer:** A
**Explanation:** Divide the 1,200 operating hours by four failures to obtain 300 hours between failures. Divide the 12 repair hours by four repairs to obtain a three-hour mean repair time.
**Not B:** 1,200 divided by four failures is 300, not 303. The three-hour repair average is right, but MTBF is not.
**Not C:** 12 hours is the total repair time. MTTR is that total divided by four repairs, which is 3 hours.
**Not D:** 1,200 hours is total operating time, not the mean between failures. Four failures is not the repair average.

## 3
A standby facility has cooling, connectivity and some compatible servers. Staff must add equipment and restore current data before operating the full service. Which site classification best fits?
- A. Cold site
- B. Warm site
- C. Hot site
- D. Active production mirror

**Answer:** B
**Explanation:** A warm site has some equipment ready but requires further preparation. A cold site provides basic infrastructure, while a hot site is equipped for rapid takeover.
**Not A:** A cold site has space, power and cooling, but little ready equipment. This site already has some compatible servers.
**Not C:** A hot site is equipped for rapid takeover. Staff here still must add equipment and restore current data.
**Not D:** An active production mirror is already serving or ready to take live load. This standby still needs preparation.

## 4
A data center has generators that require 45 seconds to accept the critical load. Servers have redundant internal power supplies but still shut down during the transfer. What should bridge that interval?
- A. A surge protector
- B. An additional internal power module connected to the same source
- C. A UPS rated for the required load and runtime
- D. A larger generator fuel tank

**Answer:** C
**Explanation:** A UPS supplies immediate temporary power while generators start. Redundant internal power modules cannot sustain equipment when all incoming power is absent.
**Not A:** A surge protector limits voltage spikes. It supplies no backup runtime while generators start.
**Not B:** A second internal supply on the same source still fails when incoming power is gone. The servers need stored energy.
**Not D:** Extra fuel helps a long outage after the generator is running. It does not cover the 45-second start delay.

## 5
A faulty application update overwrites several days of correct inventory values. The live copy and its replica both show the incorrect numbers. Which preparation most directly supports recovery of the earlier values?
- A. A second current replica of the same records
- B. A larger pool of application servers
- C. Dual power feeds to the storage array
- D. Point-in-time backups with a tested restore

**Answer:** D
**Explanation:** Recovering earlier values requires usable history from before the erroneous change. A live replica can faithfully reproduce that change.
**Not A:** A live replica copies the current records. Both copies already show the bad values, so another replica would too.
**Not B:** More application servers add capacity. They do not keep earlier inventory values after a bad update.
**Not C:** Dual power feeds keep storage running if one feed fails. They do not recover overwritten inventory values.

## 6
During an exercise, a bank processes yesterday's transactions against a restored copy at its alternate site and compares totals with the known results. Customers continue to use the primary site. What type of test is this?
- A. Full service failover
- B. Parallel processing
- C. A discussion-only simulation
- D. A production site shutdown

**Answer:** B
**Explanation:** The alternate environment performs actual processing while production remains in place. This tests output consistency without transferring live customer service.
**Not A:** Failover would move live customer service to the alternate site. Here customers stay on the primary.
**Not C:** A discussion-only simulation talks through the plan. This exercise actually processed yesterday's transactions.
**Not D:** A production shutdown would take the primary site offline. The primary kept serving customers during this test.

## 7
A service receives 730 requests per minute at peak. Each identical worker safely handles 200 requests per minute. Assuming even distribution and no other bottlenecks, how many running workers are required to sustain peak demand immediately after losing one worker?
- A. Four
- B. Six
- C. Five
- D. Three

**Answer:** C
**Explanation:** Four surviving workers provide capacity for 800 requests per minute. Five must already be running to leave four after one fails.
**Not A:** Four workers handle 800 requests per minute now. After one fails, three workers handle only 600, below the 730 peak.
**Not B:** Six workers would also work, but the question asks how many are required. Five is the minimum that still leaves four.
**Not D:** Three workers handle 600 requests per minute, already below the 730 peak, even before a failure.

## 8
A server room needs power for the 30 seconds before the generator starts. What should cover that gap?
- A. A second generator that also needs time to start
- B. A load balancer that spreads traffic across servers
- C. A warm site with some equipment already in place
- D. An uninterruptible power supply

**Answer:** D
**Explanation:** A UPS carries the load during the transition. Generators need time to start.
**Not A:** A generator needs startup time. A second generator still cannot cover the first 30 seconds of a power loss.
**Not B:** A load balancer spreads requests among servers. It does not supply power when utility power stops.
**Not C:** A warm site is an alternate facility. It does not keep the local server room running during a 30-second gap.

## 9
Ransomware reached an administrator account and tried to delete the backups, but the locked copies could not be changed. Which property saved them?
- A. Immutability
- B. Autoscaling
- C. Replication
- D. Deduplication

**Answer:** A
**Explanation:** An immutable copy cannot be altered or deleted during its lock period. Replication alone would copy the damage.
**Not B:** Autoscaling adds or removes capacity as demand changes. It does not stop an admin from deleting backups.
**Not C:** Replication copies current data to another location. A deletion can be copied too, so the locked copies needed immutability.
**Not D:** Deduplication stores unique blocks once to save space. It does not lock a backup against change or deletion.

## 10
A web tier adds servers when demand rises and removes them afterward, within set limits. What is this?
- A. Failover
- B. Journaling
- C. Autoscaling
- D. Clustering

**Answer:** C
**Explanation:** Autoscaling adjusts capacity to demand. It does not fix a bottleneck somewhere else, such as the database.
**Not A:** Failover moves work to a surviving system after a failure. This web tier is adding and removing servers as demand changes.
**Not B:** Journaling records changes so a system can recover state. It does not add or remove web servers with demand.
**Not D:** Clustering coordinates nodes so one can take over a failed role. That is availability, not demand-based capacity.
