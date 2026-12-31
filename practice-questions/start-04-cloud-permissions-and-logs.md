# Practice: Who can change a booking, and how would you know?

[Lesson](../study-notes/00-exam-overview/start-04-cloud-permissions-and-logs.md) · [NIST SP 800-145 §2](../source-material/d3/nist-cloud.txt) · [Microsoft on shared responsibility](../source-material/d3/shared.txt) · [NIST SP 800-86 p. 49](../source-material/d4/nist-86.txt) · [AAA transcript](../video-summaries/transcripts/04-authentication-authorization-and-accounting-comptia-security-sy0-801-v8-1-1.txt) · [NIST CSF PR.AA-05](../source-material/text/NIST.CSWP.29_CSF_2.0.txt) · [NIST SP 800-92 p. 18](../source-material/d4/nist-92.txt) · [V8 objectives 1.1, 3.1, 4.5 and 4.8](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt)

## 1
At noon Ben downloads a list showing Room 12 as occupied. At 12:15 the live booking app records checkout. The download has no synchronization feature. What will Ben see when he reopens the same local file at 12:30?
- A. The checkout time from the live reservation
- B. A blank entry because the live record changed
- C. Both versions of the reservation side by side
- D. The occupied status saved at noon

**Answer:** D
**Explanation:** The file holds a copy from noon. Ben needs the live service or a newer export to see the later checkout.

## 2
Pine Lake subscribes to a finished booking app. The provider runs the servers, and the motel manages staff roles. A clerk transfers to housekeeping. Which task belongs to the motel?
- A. Replacing a failed drive in the provider's server
- B. Changing the employee's role to match the new job
- C. Updating the operating system on the provider's server
- D. Expanding the provider's physical storage capacity

**Answer:** B
**Explanation:** Under this SaaS arrangement, the provider runs the infrastructure while the motel manages its employees' access. A job change calls for a permissions review.

## 3
Housekeeping needs to see assigned rooms and mark them clean. Which permission set best follows least privilege?
- A. Read assigned room numbers without changing cleaning status
- B. Read all reservations and edit guest contact details
- C. Read assigned room numbers and update their cleaning status
- D. Read assigned room numbers, change cleaning status and approve refunds

**Answer:** C
**Explanation:** The team needs both assigned room numbers and the ability to mark rooms clean. Read-only access is too little, while refund approval adds unrelated authority.

## 4
The app records “14:02 ben sign in success” and “14:03 ben change rate denied.” Which interpretation best fits both entries?
- A. Authentication succeeded, authorization denied the rate change, and accounting recorded both events.
- B. Authentication failed because the app refused the later rate change.
- C. Authorization approved the change because the account signed in successfully.
- D. Accounting changed the rate because the action appears in the log.

**Answer:** A
**Explanation:** Sign-in and permission to change a rate are separate decisions. The log records the denied attempt, not a completed rate change.
