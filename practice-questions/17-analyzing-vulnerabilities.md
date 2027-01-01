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
**Not A:** A CVSS base score rates severity. Different supplier names for the same flaw are matched with a CVE ID.
**Not B:** A supplier ticket number is local to that vendor. CVE is the shared catalog identifier across reports.
**Not D:** A product release number identifies a version. It does not uniquely name the cataloged vulnerability.

## 2
A bulletin lists a CVSS base score of 9.1. What does this number describe?
- A. Technical severity
- B. Probability of an incident at this company
- C. Number of affected devices
- D. Days allowed for remediation

**Answer:** A
**Explanation:** The base score rates technical severity on a scale of 0 to 10. It does not measure local risk by itself.
**Not B:** A base score does not measure how likely an incident is at this company. Local risk needs local facts.
**Not C:** CVSS does not count affected devices. Inventory does that; 9.1 is a technical severity score.
**Not D:** The score is not a remediation deadline. Organizations set their own patch timelines from local risk.

## 3
A firewall mistakenly permits an application to communicate with an unrelated segment. Which category best describes the problem?
- A. Web application logic
- B. Desktop software defect
- C. Operating system update failure
- D. Network configuration

**Answer:** D
**Explanation:** The unintended access comes from a network rule. The application itself may be functioning as designed.
**Not A:** Web application logic would be a flaw in the app's own rules. Here a firewall rule opened the path.
**Not B:** A desktop software defect is a bug in a local program. The unintended access came from network configuration.
**Not C:** An operating system update failure would be a patching problem. The firewall permitted traffic to the wrong segment.

## 4
Before comparing two CVSS numbers, what should an analyst check?
- A. The alphabetical order of the product names
- B. The scoring versions and metric groups
- C. Whether the suppliers use the same ticketing system
- D. Whether both reports came from one mailing list

**Answer:** B
**Explanation:** CVSS scoring rules vary across versions, and different metric groups answer different questions.
**Not A:** Product names do not determine whether two CVSS numbers can be compared. Check versions and metric groups.
**Not C:** Ticketing systems do not change CVSS math. Scores from different versions or metric groups are not interchangeable.
**Not D:** The mailing list does not set the scoring rules. Compare like CVSS versions and like metric groups.

## 5
Two equally severe issues have fixes. One affects payroll today and the other affects software retired last year. Which local evidence most directly sets priority?
- A. Current inventory and business dependency
- B. The order of the CVE numbers
- C. The length of each advisory
- D. The number of vendors quoting each CVSS score

**Answer:** A
**Explanation:** The live payroll dependency makes the first issue relevant now. Severity alone cannot establish that the affected product is deployed.
**Not B:** CVE numbers are identifiers, not a priority order. Live payroll exposure sets the local priority.
**Not C:** Advisory length does not show business impact. Check whether the product is in current inventory.
**Not D:** How many vendors quote a score does not show whether the software is still in use.
