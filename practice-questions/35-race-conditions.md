# Practice: Race Conditions

[Study note](../study-notes/02-threats-vulnerabilities-and-attacks/vulnerabilities/race-conditions.md) · [CompTIA objectives](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [Transcript 35](../video-summaries/transcripts/35-race-conditions-comptia-security-sy0-801-v8-2-4.txt) · [CWE-362](../source-material/d2/mitre-362.txt)

## 1
A program relies on an earlier check even though other work changed the relevant state before use. Which type of defect fits?
- A. An unsupported product
- B. A missing vendor signature
- C. Time-of-check to time-of-use race
- D. A failure to clear a reassigned resource

**Answer:** C
**Explanation:** The earlier result no longer describes the state when the action occurs. TOCTOU is a particular kind of race condition.
**Not A:** Unsupported means the vendor no longer provides fixes for a release. This defect is about a stale check, not product support.
**Not B:** A missing signature is an authenticity problem for software. The program here used an outdated check after state changed.
**Not D:** Failing to clear a reassigned resource is a reuse leak. This scenario is a check that went stale before the later use.

## 2
Two accounts start with $100 each. After transfers between them, one has $50 and the other $200. No other transactions occurred. What is the integrity discrepancy?
- A. The total decreased by $50
- B. The total increased by $50
- C. The total increased by $100
- D. The total did not change

**Answer:** B
**Explanation:** The original total was $200 and the recorded total is $250. Transfers between these accounts should conserve the combined balance.
**Not A:** $50 plus $200 is $250, which is higher than the starting $200. The total went up, not down.
**Not C:** The recorded total is $250, which is $50 more than $200, not $100 more. The extra amount is $50.
**Not D:** Transfers between the two accounts should keep the combined $200. Ending at $250 means the total did change.

## 3
Two customers see the same seat available. Which outcome most clearly indicates a failed booking rule?
- A. One receives confirmation and the other sees that it sold
- B. Both see availability before either purchase completes
- C. One customer cancels before payment
- D. Both receive confirmed reservations for that single seat

**Answer:** D
**Explanation:** Concurrent viewing is normal. Duplicate confirmation violates the requirement that only one person reserve the seat.
**Not A:** One confirmation and one sold notice is the expected result for a single seat. That outcome shows the rule held.
**Not B:** Seeing a seat before anyone buys is normal concurrent viewing. The failure is confirming two reservations for one seat.
**Not C:** Canceling before payment ends one attempt. It does not show that the booking rule allowed two confirmed seats.

## 4
Which design best prevents a seat check from becoming stale before the reservation is recorded?
- A. Protect checking and reserving as one atomic operation
- B. Refresh the display more often
- C. Record the confirmation time with more decimal precision
- D. Send a second confirmation message

**Answer:** A
**Explanation:** Atomicity prevents conflicting work from interleaving with the critical decision. Faster displays cannot guarantee that property.
**Not B:** A faster display can still show a seat that another buyer takes before this reservation is saved. Refresh rate is not atomicity.
**Not C:** A more precise timestamp records when confirmation happened. It does not stop two bookings from interleaving.
**Not D:** A second confirmation message repeats the result. It does not protect the check-and-reserve step from a race.

## 5
A remote device keeps restarting because its file system is damaged. Which step is most likely to break the loop?
- A. Enter safe mode and repair the file system
- B. Restore normal service by refreshing the communications link
- C. Wait for the next automatic maintenance interval
- D. Repeat the normal restart sequence without changing the file system

**Answer:** A
**Explanation:** Safe mode starts the device without the failing part, so the file system can be repaired. NASA recovered the Spirit rover this way.
**Not B:** Refreshing the communications link restores contact. The damaged file system would still cause restarts.
**Not C:** Waiting for a later maintenance window would leave the restart loop in place. The fault needs an active repair.
**Not D:** Repeating the same restart without repairing the file system would recreate the failure.
