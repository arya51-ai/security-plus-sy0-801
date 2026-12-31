# Practice: Change Management

- [Study note](../study-notes/01-general-security-concepts/change-management.md)
- [CompTIA SY0-801 v2.0, objective 1.2](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt)
- [Messer transcript 08: Change Management](../video-summaries/transcripts/08-change-management-comptia-security-sy0-801-v8-1-2.txt)
- [Messer transcript 09: Technical Change Management](../video-summaries/transcripts/09-technical-change-management-comptia-security-sy0-801-v8-1-2.txt)
- [NIST FIPS 200, Configuration Management](../source-material/text/NIST.FIPS.200.txt)

## 1
A maintenance window ends at 05:00. A tested backout takes 25 minutes, followed by 15 minutes of required validation. With no additional buffer, when must rollback start at the latest?
- A. 04:35
- B. 04:20
- C. 04:45
- D. 04:10

**Answer:** B
**Explanation:** Both restoration and validation must fit inside the window. Subtracting 40 minutes from the deadline gives 04:20.

## 2
An approved firewall upgrade requires a newer management server. The server is outside the ticket scope, and the SOP permits no exceptions. What should the engineer do next?
- A. Upgrade the server if enough time remains
- B. Proceed with the firewall and update management later
- C. Treat both systems as covered by the original ticket
- D. Pause and obtain approval for the dependency and revised impact

**Answer:** D
**Explanation:** A prerequisite expands the work and may change downtime. An available window does not authorize extra changes.

## 3
A release fixes a critical billing calculation. Charges reconcile, but a report heading is misaligned. The owner accepts this impact and authorizes a follow-up patch while retaining the release. Which strategy is this?
- A. Back out to the former calculation
- B. Freeze all changes until the next cycle
- C. Fail forward with a planned correction
- D. Restore the previous database snapshot

**Answer:** C
**Explanation:** The owner is keeping the new state and authorizing a further correction. Backout would restore the previous version.

## 4
IT has tested an update to shipping rates. Labels print correctly, but Finance relies on an export that was not included in testing. Which evidence best closes the impact-analysis gap?
- A. Reconcile sample exports with expected charges and record Finance’s results
- B. Show that the installer completed without errors
- C. Submit a screenshot of the new label format
- D. Attach the approved maintenance schedule

**Answer:** A
**Explanation:** Finance is a downstream stakeholder whose workflow has not been validated. Installation success cannot establish the accuracy of exported amounts.
