# Practice: Which problem should the motel fix first?

[Lesson](../study-notes/00-exam-overview/start-05-risk-and-exam-reasoning.md) · [V8 objectives 1.1, 3.4, 4.2, 4.8 and 5.2](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [NIST SP 800-30 Rev. 1 §2.3.1](../source-material/text/NIST.SP.800-30r1_Risk_Assessment.txt) · [NIST CSF 2.0](../source-material/text/NIST.CSWP.29_CSF_2.0.txt) · [FIPS 199 p. 2](../source-material/text/NIST.FIPS.199.txt) · [NIST SP 800-92 p. 18](../source-material/d4/nist-92.txt)

## 1
The motel relies on one internet connection and has no current offline list. A service interruption could delay check-in. Which part of this scenario is the vulnerability?
- A. The guest reservation records
- B. The possibility that the internet connection will fail
- C. The lack of another way to confirm arrivals
- D. The delay guests would experience

**Answer:** C
**Explanation:** The missing fallback is a weakness that makes the outage more harmful. The records are an asset, the outage is a threat event, and the delay is an impact.
**Not A:** Reservation records are an asset the motel needs to protect. They are not the weakness that makes an outage worse.
**Not B:** An internet failure is a threat event that could cause harm. The vulnerability is the missing way to confirm arrivals without it.
**Not D:** Guest delay is the impact if check-in stalls. Impact is the harm, not the weakness that allowed it.

## 2
An outage is equally likely on Tuesday and Saturday and would last the same length of time. Two guests are due Tuesday and forty are due Saturday. Which factor most directly explains why the manager prioritizes Saturday?
- A. The expected impact on check-in is greater.
- B. The connection is more likely to fail on Saturday.
- C. The outage is expected to last longer on Saturday.
- D. The booking app grants more permissions on Saturday.

**Answer:** A
**Explanation:** The question holds likelihood and duration constant. More guests could be delayed, so the potential consequences are greater.
**Not B:** The question says the outage is equally likely on both days. Saturday is worse because more guests would be affected.
**Not C:** Duration is also held constant. The difference is how many guests could be delayed, which is impact.
**Not D:** Nothing in the scenario says permissions change by day. The manager is weighing how many check-ins an outage would disrupt.

## 3
The motel now keeps a protected arrivals list for short outages and refreshes it hourly. Which example shows residual risk?
- A. The manager assigns someone to refresh the list.
- B. The desk limits access to authorized clerks.
- C. Staff confirm that the arrivals list opens with no internet access.
- D. A cancellation received after the last refresh may be missing.

**Answer:** D
**Explanation:** Residual risk is what remains after a safeguard is in place. The list helps during an outage but can still fall behind the live records.
**Not A:** Assigning someone to refresh the list is part of running the safeguard. Residual risk is the exposure that remains afterward.
**Not B:** Limiting the list to authorized clerks is a confidentiality control. It is not the leftover risk after the outage procedure is in place.
**Not C:** Confirming the list opens offline tests that the safeguard works. Residual risk is what can still go wrong after that.

## 4
The manager asks which action would BEST prevent desk clerks from approving refunds while preserving their ability to check guests in. Which option directly meets both requirements?
- A. Record each refund decision in a more detailed activity log.
- B. Keep clerk check-in rights and limit refund approval to managers.
- C. Remove every booking-app permission from the clerk role at once.
- D. Test whether yesterday's reservation backup can be restored fully.

**Answer:** B
**Explanation:** A permission rule can prevent the unwanted action while preserving check-in. A log helps show what happened, and removing all access would stop the required work too.
**Not A:** A detailed log can show later who tried a refund. It does not prevent clerks from approving refunds.
**Not C:** Removing every clerk permission would stop refunds, but it would also stop check-in. The manager needs both goals met.
**Not D:** A restore test checks that backups work. It does not change who may approve refunds or check guests in.
