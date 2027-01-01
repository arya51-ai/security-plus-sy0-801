# Practice: Threats and Vulnerabilities

[Study note](../study-notes/02-threats-vulnerabilities-and-attacks/threats-and-vulnerabilities.md) · [CompTIA objectives](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [Transcript 16](../video-summaries/transcripts/16-threat-intelligence-comptia-security-sy0-801-v8-2-1.txt) · [Transcript 17](../video-summaries/transcripts/17-analyzing-vulnerabilities-comptia-security-sy0-801-v8-2-1.txt) · [FIRST CVSS](../source-material/d2/first-cvss.txt)

## 1
A subscription delivers thousands of observations. A hospital analyst identifies the few relevant to its installed systems and recommends a response. Which output is actionable intelligence for the hospital?
- A. The unfiltered stream of observations
- B. The analyst's contextual assessment and recommendation
- C. A list of the most frequently reported events worldwide
- D. An inventory of the hospital's software versions

**Answer:** B
**Explanation:** A feed supplies data. Interpreting those observations against local conditions gives decision-makers usable intelligence.
**Not A:** An unfiltered stream is raw feed data. Intelligence is the interpretation that tells the hospital what to do.
**Not C:** Worldwide frequency shows what is common elsewhere. It is not a local assessment for this hospital's systems.
**Not D:** A software inventory lists what is installed. It is useful context, but it is not the intelligence product.

## 2
A manufacturer rates a flood as rare at one site but expects a month of lost production if it occurs. What does the month of lost production describe?
- A. Likelihood
- B. Confidence in the estimate
- C. Impact
- D. Frequency of the event

**Answer:** C
**Explanation:** Impact describes the consequence if the event happens. The word rare describes likelihood independently.
**Not A:** Likelihood is how probable the flood is. The month of lost production is the harm if it happens.
**Not B:** Confidence is how sure the estimate is. Lost production is the consequence, not the certainty of the rating.
**Not D:** Frequency is how often the event occurs. A month of lost production describes the result, not the rate.

## 3
A vendor and a government bulletin assign different severity ratings to an issue. Which field is most useful for confirming that both discuss the same cataloged flaw?
- A. CVE identifier
- B. CVSS base score
- C. Publication date
- D. Remediation deadline

**Answer:** A
**Explanation:** A CVE ID identifies the issue across reports. Ratings can vary with scoring methods and context.
**Not B:** A CVSS base score rates technical severity. Two reports can score the same flaw differently.
**Not C:** Publication dates can differ even when both reports cover one flaw. The shared catalog ID is the match.
**Not D:** A remediation deadline is an organizational due date. It does not identify which cataloged flaw is meant.

## 4
One alert covers a higher-severity component absent from the business. A second covers a lower-severity issue in the only live dispatch service. What should the team prioritize after confirming inventory?
- A. Prioritize the higher base score regardless of deployment
- B. Treat both bulletins as equally urgent because both describe flaws
- C. Wait for a confirmed local incident before acting on either bulletin
- D. Assess and address the applicable dispatch issue

**Answer:** D
**Explanation:** The dispatch service is present and important to operations. A base score alone does not establish local exposure.
**Not A:** A high base score on absent software is not local exposure. Priority follows what the business actually runs.
**Not B:** Both bulletins describe flaws, but only one affects a live service. Equal urgency ignores inventory.
**Not C:** Waiting for an incident delays a known issue in the only dispatch service. Confirm inventory, then act.

## 5
A team has already collected supplier reports and internal event records. It now links related observations before assessing business consequences. Which activity is underway?
- A. Planning
- B. Correlation
- C. Collection
- D. Honing

**Answer:** B
**Explanation:** Correlation connects observations across sources. Assessing what those relationships mean comes next in the cycle.
**Not A:** Planning decides where intelligence will come from and how it will be used. Collection is already done here.
**Not C:** Collection is gathering the reports and records. That step is finished; the team is now linking them.
**Not D:** Honing improves the intelligence process over time. Linking related observations is correlation, not process tuning.
