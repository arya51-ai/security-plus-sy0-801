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

## 2
Two accounts start with $100 each. After transfers between them, one has $50 and the other $200. No other transactions occurred. What is the integrity discrepancy?
- A. The total decreased by $50
- B. The total increased by $50
- C. The total increased by $100
- D. The total did not change

**Answer:** B
**Explanation:** The original total was $200 and the recorded total is $250. Transfers between these accounts should conserve the combined balance.

## 3
Two customers see the same seat available. Which outcome most clearly indicates a failed booking rule?
- A. One receives confirmation and the other sees that it sold
- B. Both see availability before either purchase completes
- C. One customer cancels before payment
- D. Both receive confirmed reservations for that single seat

**Answer:** D
**Explanation:** Concurrent viewing is normal. Duplicate confirmation violates the requirement that only one person reserve the seat.

## 4
Which design best prevents a seat check from becoming stale before the reservation is recorded?
- A. Protect checking and reserving as one atomic operation
- B. Refresh the display more often
- C. Record the confirmation time with more precision
- D. Send a second confirmation message

**Answer:** A
**Explanation:** Atomicity prevents conflicting work from interleaving with the critical decision. Faster displays cannot guarantee that property.

## 5
In the instructor's Spirit rover example, which step enabled recovery from recurring restarts?
- A. Enter safe mode and repair the file system
- B. Restore normal service by refreshing the communications link
- C. Wait for the next automatic maintenance interval
- D. Repeat the normal restart sequence without changing the file system

**Answer:** A
**Explanation:** The lesson describes using a separate recovery mode to repair the file system. A reboot loop alone would not identify the root cause.
