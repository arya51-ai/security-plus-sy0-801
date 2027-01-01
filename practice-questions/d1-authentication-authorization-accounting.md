# Practice: Authentication, Authorization, and Accounting

- [Study note](../study-notes/01-general-security-concepts/authentication-authorization-accounting.md)
- [CompTIA SY0-801 v2.0, objective 1.1](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt)
- [Messer transcript 04: Authentication, Authorization, and Accounting](../video-summaries/transcripts/04-authentication-authorization-and-accounting-comptia-security-sy0-801-v8-1-1.txt)
- [NIST SP 800-63-4, Authentication](../source-material/text/NIST.SP.800-63-4_Digital_Identity.txt)
- [RFC 5280 §§3.2–3.3, 4.2.1.3 and 6, paths, revocation and key usage](../source-material/d1/rfc5280.txt)
- [RFC 8446 §§2, 4.4.2–4.4.3, TLS 1.3 handshake and certificate proof](../source-material/d1/rfc8446.txt)
- [NIST SP 800-207 §2.1, tenets 2–6](../source-material/text/NIST.SP.800-207_Zero_Trust.txt)

## 1
An analyst completes MFA and opens a dashboard. After a departmental transfer, only the export function returns “permission denied.” Which check most directly addresses the symptom?
- A. Check whether MFA enrollment is current
- B. Compare the new role with the export permission
- C. Compare VPN session start and end times
- D. Verify the laptop certificate’s expiration date

**Answer:** B
**Explanation:** Authentication succeeded and the application allows viewing. Exporting is a separate action governed by authorization.
**Not A:** MFA enrollment is part of authentication. The analyst already signed in and can open the dashboard; export is a permission check.
**Not C:** VPN session times show when a connection was open. They do not decide whether the new role may export.
**Not D:** A laptop certificate helps authenticate the device. The denial is about the export action after the analyst is already in the app.

## 2
A VPN policy requires both a verified user and a company-issued laptop identity. The user has passed MFA. Which evidence establishes control of the device identity in certificate-based TLS?
- A. A copy of the laptop’s public device certificate
- B. A username that matches the laptop asset inventory
- C. A live connection that came from the company wireless network
- D. A valid device certificate and proof of its private key

**Answer:** D
**Explanation:** The chain authenticates the certificate binding and the device proves it controls the corresponding private key. A public certificate alone can be copied.
**Not A:** A public certificate can be copied onto another machine. Possession of the file does not prove the laptop holds the matching private key.
**Not B:** A matching username and asset record links names in inventory. It does not prove the device can use the certificate's private key.
**Not C:** Connecting from company wireless shows network location. The VPN still needs proof that this laptop controls the device identity.

## 3
Staff have the correct roles and sign in individually. An auditor knows who could approve a refund but cannot tell who approved a specific one. What should the application add?
- A. A record of actor, refund ID, time and outcome
- B. A report of every employee who holds the refund role
- C. A second authentication factor required for finance staff
- D. A shorter maximum session duration for approvers

**Answer:** A
**Explanation:** Accounting records actual activity. A permissions report describes possible actions, not the action taken.
**Not B:** A role report lists who could approve a refund. The auditor already knows that; the missing piece is who approved this refund.
**Not C:** A second factor strengthens proof of identity at sign-in. It does not record which person approved a particular refund.
**Not D:** A shorter session limits how long an approver stays signed in. It does not create a record of who approved the refund.

## 4
All dispatchers need the same three rights, and the set changes quarterly. Which design allows one permission update while retaining individual activity records?
- A. Give each dispatcher an independent copy of the permission list
- B. Have staff operate under a common dispatch account
- C. Assign rights to a group and retain named accounts
- D. Create a shared workstation identity for each shift

**Answer:** C
**Explanation:** Group membership centralizes authorization changes while named accounts preserve attribution. Independent permission copies require repeated updates.
**Not A:** Separate permission copies can keep named accounts. A quarterly change would still require updating each dispatcher instead of one group.
**Not B:** A common dispatch account makes one permission update easy. Activity records would name the shared account, not the person who acted.
**Not D:** A shared workstation identity still hides which dispatcher performed an action. Named accounts are needed for individual activity records.
