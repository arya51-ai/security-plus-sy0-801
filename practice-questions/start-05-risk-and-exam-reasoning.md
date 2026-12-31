# Practice: Which problem should the motel fix first?

[Lesson](../study-notes/00-exam-overview/start-05-risk-and-exam-reasoning.md) · [V8 objectives 1.1, 3.4, 4.2, 4.8 and 5.2](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [NIST SP 800-30 Rev. 1 §2.3.1](../source-material/text/NIST.SP.800-30r1_Risk_Assessment.txt) · [NIST CSF 2.0](../source-material/text/NIST.CSWP.29_CSF_2.0.txt) · [FIPS 199 p. 2](../source-material/text/NIST.FIPS.199.txt) · [NIST SP 800-92 p. 18](../source-material/d4/nist-92.txt)

## 1
The motel relies on one internet connection and has no current offline list. A service interruption could delay check-in. Which part of this scenario is the vulnerability?
- A. The guest reservation records
- B. The possibility of an internet outage
- C. The lack of another way to confirm arrivals
- D. The delay guests would experience

**Answer:** C
**Explanation:** The missing fallback is a weakness that makes the outage more harmful. The records are an asset, the outage is a threat event, and the delay is an impact.

## 2
An outage is equally likely on Tuesday and Saturday and would last the same length of time. Two guests are due Tuesday and forty are due Saturday. Which factor most directly explains why the manager prioritizes Saturday?
- A. The expected impact on check-in is greater.
- B. The connection is more likely to fail on Saturday.
- C. The outage is expected to last longer on Saturday.
- D. The booking app grants more permissions on Saturday.

**Answer:** A
**Explanation:** The question holds likelihood and duration constant. More guests could be delayed, so the potential consequences are greater.

## 3
The motel now keeps a protected arrivals list for short outages and refreshes it hourly. Which example shows residual risk?
- A. The manager assigns someone to refresh the list.
- B. The desk limits access to authorized clerks.
- C. Staff confirm that the list opens without internet access.
- D. A cancellation received after the last refresh may be missing.

**Answer:** D
**Explanation:** Residual risk is what remains after a safeguard is in place. The list helps during an outage but can still fall behind the live records.

## 4
The manager asks which action would BEST prevent desk clerks from approving refunds while preserving their ability to check guests in. Which option directly meets both requirements?
- A. Record each refund decision in a more detailed log.
- B. Keep check-in access in the clerk role and limit refund approval to managers.
- C. Remove all access to the booking app from the clerk role.
- D. Test whether yesterday's reservation backup can be restored.

**Answer:** B
**Explanation:** A permission rule can prevent the unwanted action while preserving check-in. A log helps show what happened, and removing all access would stop the required work too.
