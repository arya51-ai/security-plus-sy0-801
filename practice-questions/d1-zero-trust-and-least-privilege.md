# Practice: Zero Trust and Least Privilege

- [Study note](../study-notes/01-general-security-concepts/zero-trust-and-least-privilege.md)
- [CompTIA SY0-801 v2.0, objective 1.1](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt)
- [Messer transcript 06: Zero Trust](../video-summaries/transcripts/06-zero-trust-comptia-security-sy0-801-v8-1-1.txt)
- [Messer transcript 04: Authentication, Authorization, and Accounting](../video-summaries/transcripts/04-authentication-authorization-and-accounting-comptia-security-sy0-801-v8-1-1.txt)
- [NIST SP 800-207 §2.1, tenets 2–6](../source-material/text/NIST.SP.800-207_Zero_Trust.txt)

## 1
An employee signs in to email from headquarters and then requests payroll data. Which policy best follows Zero Trust without imposing unnecessary prompts?
- A. Allow payroll access for the whole duration of the office visit
- B. Prompt for MFA and grant every successful user payroll access
- C. Check payroll rights, device state and current login evidence
- D. Allow payroll access for anyone already authenticated to email

**Answer:** C
**Explanation:** Access to one resource does not authorize another. The payroll policy can consider recent authentication without treating it as blanket permission.
**Not A:** Being in the office for the visit is location context. Zero Trust still evaluates whether this person may open payroll.
**Not B:** MFA can prove identity, but a successful prompt is not payroll permission. Every authenticated user should not receive that data.
**Not D:** Email sign-in authorizes email, not payroll. Access to one resource does not grant another.

## 2
A support engineer has approval to install a driver on one workstation this afternoon. Which grant best follows least privilege?
- A. Local administrator on every workstation until close of business
- B. Temporary installation rights on the approved workstation only
- C. Permanent installation rights on the approved workstation
- D. Temporary domain administrator rights for the installation

**Answer:** B
**Explanation:** Least privilege limits scope, action and duration. A short-lived domain-wide grant is still broader than this task requires.
**Not A:** Admin rights on every workstation last until close of business, but the ticket covers one machine. The scope is still too wide.
**Not C:** The workstation is the right target, but permanent rights outlast this afternoon's install. Least privilege also limits duration.
**Not D:** Domain administrator rights can install software, but they cover the whole domain. The approved task is one workstation.

## 3
A policy requires current device compliance for sensitive reports. During a valid session, the device becomes noncompliant. What is the best response?
- A. Recheck report access now and enforce the compliance rule
- B. Wait until the next scheduled password change
- C. Allow the session to continue because it began on site
- D. Keep access while the employee's assigned role stays the same

**Answer:** A
**Explanation:** Device state is a dynamic policy input. A valid earlier login cannot override a requirement for current compliance.
**Not B:** A password change is a later identity event. The policy requires current device compliance, so waiting leaves a noncompliant session open.
**Not C:** Starting on site does not freeze the access decision. Device state changed during the session and must be evaluated again.
**Not D:** An unchanged role does not override a compliance rule. The device is no longer in the required state for those reports.

## 4
An internal reporting service runs under a machine identity. It needs to read one inventory table nightly. Which policy applies Zero Trust to this workload?
- A. Permit database access from every host that sits on the internal subnet
- B. Use the database owner account only during the nightly window
- C. Trust any workload running on a company-owned host
- D. Authenticate the service and permit scheduled reads of that table

**Answer:** D
**Explanation:** Service identities and workloads also require resource-specific access decisions. Network location and hardware ownership do not establish authorization.
**Not A:** An internal subnet is network location. Zero Trust does not treat every host there as allowed to read the inventory table.
**Not B:** The database owner account can do far more than a nightly read. A time window does not make that identity least privilege.
**Not C:** Company ownership of a host is not authorization. The reporting service still needs its own identity and a table-specific grant.
