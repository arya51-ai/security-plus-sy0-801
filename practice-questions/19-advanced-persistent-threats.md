# Practice: Advanced Persistent Threats

[Study note](../study-notes/02-threats-vulnerabilities-and-attacks/vectors/advanced-persistent-threats.md) · [CompTIA objectives](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [Transcript 19](../video-summaries/transcripts/19-advanced-persistent-threats-comptia-security-sy0-801-v8-2-3.txt)

## 1
Responders document months of coordinated unauthorized activity focused on one research program. Which assessment best captures the sustained, well-resourced pattern?
- A. Isolated software failure
- B. Accidental disclosure
- C. Routine maintenance delay
- D. Advanced persistent threat

**Answer:** D
**Explanation:** A sustained effort directed at a particular objective fits the APT profile. Duration alone is not conclusive.
**Not A:** An isolated software failure is a one-time fault. Months of coordinated activity aimed at one program fit an APT.
**Not B:** Accidental disclosure is an unintentional leak. This case is sustained unauthorized activity, not a mistake.
**Not C:** A maintenance delay is an operations issue. The pattern is a well-resourced, long-running intrusion.

## 2
What can responders infer about sponsorship from an APT classification alone?
- A. Government funding for the attack is verified
- B. State sponsorship is possible but unconfirmed
- C. A private commercial sponsor has been ruled out
- D. The sponsoring country has already been identified

**Answer:** B
**Explanation:** APTs are often linked to states, but the category is not limited to governments.
**Not A:** An APT label does not verify government funding. Sponsorship stays unconfirmed without separate evidence.
**Not C:** Persistence does not rule out a private sponsor. The category is not limited to governments.
**Not D:** APT classification does not name a country. Attribution needs more evidence than the label.

## 3
What interval does dwell time measure?
- A. Initial compromise to detection
- B. From detection until containment
- C. From containment until recovery
- D. From recovery until public notice

**Answer:** A
**Explanation:** Dwell time measures how long a compromise remained undetected.
**Not B:** Detection to containment is response time after discovery. Dwell time ends when the compromise is detected.
**Not C:** Containment to recovery is restore time. Dwell time measures how long the attacker stayed undetected.
**Not D:** Recovery to public notice is disclosure timing. Dwell time is the interval from compromise to detection.

## 4
An incident began at noon on Monday, was detected at noon on Thursday and was contained at noon on Friday. What was the dwell time?
- A. 24 hours
- B. 48 hours
- C. 72 hours
- D. 96 hours

**Answer:** C
**Explanation:** Three full days passed before detection. The additional day to containment is outside the interval.
**Not A:** 24 hours would be Tuesday noon. Detection was Thursday noon, three days after Monday noon.
**Not B:** 48 hours would be Wednesday noon. The incident stayed undetected until Thursday noon, which is 72 hours.
**Not D:** 96 hours would include the extra day until Friday containment. Dwell time stops at Thursday detection.

## 5
An intruder stayed hidden in a state agency's network for about 245 days, quietly copying records. Which fact best supports calling this an advanced persistent threat?
- A. The stolen records included personal details
- B. The access was targeted, quiet and sustained
- C. The affected network belonged to a public agency
- D. The intrusion was announced after it was detected

**Answer:** B
**Explanation:** Sustained, targeted access that avoids detection is what the label describes. Salt Typhoon's months inside a National Guard network is a real example.
**Not A:** Personal details show the impact of the theft. A quick, one-time breach can expose the same records.
**Not C:** The victim's sector does not define the threat. Private companies face APTs, and public agencies face ordinary attacks.
**Not D:** An announcement is part of the response. It says nothing about how the intruder behaved inside the network.

## 6
A team's reported dwell time falls from 30 days to 14 days. What does the change directly indicate for the incidents measured?
- A. Lower recovery costs
- B. Less sensitive information affected
- C. A shorter interval between detection and recovery
- D. Earlier detection relative to initial compromise

**Answer:** D
**Explanation:** The metric ends at detection. It does not measure the eventual harm or the recovery period.
**Not A:** Dwell time does not measure recovery cost. A drop from 30 to 14 days means earlier detection.
**Not B:** Shorter dwell time does not prove less data was affected. The metric only covers time until detection.
**Not C:** Detection to recovery is a different interval. Dwell time ends at detection, not at recovery.
