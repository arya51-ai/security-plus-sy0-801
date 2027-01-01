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
**Not A:** 04:35 leaves only 25 minutes. That covers the restore, but the required 15 minutes of validation would run past 05:00.
**Not C:** 04:45 leaves only 15 minutes. That is enough for validation alone, not for the 25-minute restore plus validation.
**Not D:** 04:10 is earlier than needed. The window still has 40 minutes, which is exactly the restore plus validation with no extra buffer.

## 2
An approved firewall upgrade requires a newer management server. The server is outside the ticket scope, and the SOP permits no exceptions. What should the engineer do next?
- A. Upgrade the server if enough time remains
- B. Proceed with the firewall upgrade and update management later
- C. Treat both systems as covered by the original ticket
- D. Pause and get approval for the extra system and impact

**Answer:** D
**Explanation:** A prerequisite expands the work and may change downtime. An available window does not authorize extra changes.
**Not A:** Spare time in the window is not permission to change another system. The management server is outside the approved ticket.
**Not B:** The firewall upgrade now depends on a newer management server. Proceeding without that dependency leaves the approved work incomplete or unsafe.
**Not C:** The original ticket did not include the management server. Treating it as covered skips the required approval for the extra change.

## 3
A release fixes a critical billing calculation. Charges reconcile, but a report heading is misaligned. The owner accepts this impact and authorizes a follow-up patch while retaining the release. Which strategy is this?
- A. Back out to the former calculation
- B. Freeze all changes until the next cycle
- C. Fail forward with a planned correction
- D. Restore the previous database snapshot

**Answer:** C
**Explanation:** The owner is keeping the new state and authorizing a further correction. Backout would restore the previous version.
**Not A:** A backout restores the previous working state. The owner is keeping the new billing release and scheduling a later fix.
**Not B:** A change freeze stops further work for a period. The owner already authorized a follow-up patch while retaining this release.
**Not D:** Restoring a snapshot returns the database to an earlier copy. That would undo the billing fix the owner chose to keep.

## 4
IT has tested an update to shipping rates. Labels print correctly, but Finance relies on an export that was not included in testing. Which evidence best closes the impact-analysis gap?
- A. Reconcile sample Finance exports with expected charges
- B. Show that the installer completed without reported errors
- C. Submit a screenshot of the new printed label format
- D. Attach the approved maintenance schedule for the window

**Answer:** A
**Explanation:** Finance is a downstream stakeholder whose workflow has not been validated. Installation success cannot establish the accuracy of exported amounts.
**Not B:** A clean installer run shows the software was applied. It does not show that Finance's exported charges are accurate.
**Not C:** A label screenshot shows the warehouse print format. Finance's untested export is the gap this question asks to close.
**Not D:** The maintenance schedule shows when the work was approved to run. It is not evidence that exported charges match expected amounts.
