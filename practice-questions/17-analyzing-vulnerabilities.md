# Practice: Analyzing Vulnerabilities

[Study note](../study-notes/02-threats-vulnerabilities-and-attacks/threats-and-vulnerabilities.md) · [CompTIA objectives](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [Transcript 17](../video-summaries/transcripts/17-analyzing-vulnerabilities-comptia-security-sy0-801-v8-2-1.txt) · [FIRST CVSS](../source-material/d2/first-cvss.txt)

## 1
Two suppliers use different names for the same publicly cataloged software flaw. Which field should the team match across reports?
- A. CVSS base score
- B. Supplier ticket number
- C. CVE ID
- D. Product release number

**Answer:** C
**Explanation:** A Common Vulnerabilities and Exposures identifier provides a shared reference for a cataloged issue.

## 2
A bulletin lists a CVSS base score of 9.1. What does this number describe?
- A. Technical severity
- B. Probability of an incident at this company
- C. Number of affected devices
- D. Days allowed for remediation

**Answer:** A
**Explanation:** The base score rates technical severity on a scale of 0 to 10. It does not measure local risk by itself.

## 3
A firewall mistakenly permits an application to communicate with an unrelated segment. Which category best describes the problem?
- A. Web application logic
- B. Desktop software defect
- C. Operating system update failure
- D. Network configuration

**Answer:** D
**Explanation:** The unintended access comes from a network rule. The application itself may be functioning as designed.

## 4
Before comparing two CVSS numbers, what should an analyst check?
- A. The alphabetical order of the product names
- B. The scoring versions and metric groups
- C. Whether the suppliers use the same ticketing system
- D. Whether both reports came from one mailing list

**Answer:** B
**Explanation:** CVSS scoring rules vary across versions, and different metric groups answer different questions.

## 5
Two equally severe issues have fixes. One affects payroll today and the other affects software retired last year. Which local evidence most directly sets priority?
- A. Current inventory and business dependency
- B. The order of the CVE numbers
- C. The length of each advisory
- D. The number of vendors quoting each score

**Answer:** A
**Explanation:** The live payroll dependency makes the first issue relevant now. Severity alone cannot establish that the affected product is deployed.
