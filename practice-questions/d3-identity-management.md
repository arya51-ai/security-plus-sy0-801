# Practice: Identity Management in Architecture

[Study note](../study-notes/03-security-architecture/identity-management.md) · [Objective 3.2](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [Microsoft gMSAs](../source-material/d3/gmsa-entra.txt) · [Host eligibility](../source-material/d3/gmsa-hosts.txt) · [NIST account controls](../source-material/d3/nist-controls.txt)

## 1
A supported Windows application runs on six domain servers behind a load balancer. Manually synchronizing its service password has caused outages. Which identity design addresses this issue while retaining a common service identity?
- A. A separate local account on each server
- B. A shared named administrator account
- C. A Group Managed Service Account for the application
- D. An interactive user account requiring approval at every service start

**Answer:** C
**Explanation:** A gMSA provides a domain service identity whose password Windows manages across eligible hosts. It eliminates manual synchronization for the supported service.
**Not A:** Separate local accounts would still need their own passwords on each server. The team wants one common service identity.
**Not B:** A shared named admin account is a human login. It does not give Windows automatic password management for the service.
**Not D:** An interactive account needs a person at each start. A load-balanced service must run without that approval.

## 2
A reporting server is reassigned to a development team. Its old production service continues running on three other hosts. What change most directly removes the reassigned host's eligibility to use that service identity?
- A. Remove the host from the group allowed to use the gMSA
- B. Remove the gMSA's read permission from the production database
- C. Shorten the reporting application's session timeout
- D. Disable the production gMSA for the entire server farm

**Answer:** A
**Explanation:** The authorized host group controls which computers can use the managed identity. Removing database access or disabling the identity would affect the remaining production servers as well.
**Not B:** Removing database read rights would break the remaining production hosts. The reassigned server should simply lose eligibility.
**Not C:** A shorter session timeout does not stop the host from retrieving the gMSA password. Eligibility is a host-group question.
**Not D:** Disabling the gMSA would stop the service on the three remaining production servers as well.

## 3
A payroll exporter uses a gMSA with automatic password changes. An access review finds that inherited group membership also permits changes to unrelated employee records. Which remediation best preserves its intended function?
- A. Increase password rotation frequency
- B. Replace the gMSA with a shared administrator account for staff
- C. Add a second authorized host for the exporter
- D. Remove the extra membership; keep only needed export rights

**Answer:** D
**Explanation:** The defect is excessive authorization inherited through a group. Changing credential management would leave those permissions intact.
**Not A:** Faster password rotation does not remove inherited group rights. The exporter would still be able to change unrelated records.
**Not B:** A shared admin account would add more privilege and hide who acted. The needed fix is to drop the extra membership.
**Not C:** Another authorized host does not change what the gMSA may do. The defect is excessive permission, not missing capacity.

## 4
An employee moves from regional sales to training and then to procurement. Access from both previous roles remains active with no current justification. What best describes the accumulated access?
- A. Separation of duties
- B. Privilege creep
- C. Temporary elevation
- D. Workload identity management

**Answer:** B
**Explanation:** Privilege creep occurs when rights accumulate beyond the needs of the current job. A role transfer should trigger review and removal of obsolete grants.
**Not A:** Separation of duties splits conflicting tasks across people. This finding is leftover access from earlier jobs.
**Not C:** Temporary elevation is a short, approved increase in rights. These old grants stayed active with no current need.
**Not D:** Workload identity management covers service and machine identities. The employee is a person whose roles changed.

## 5
A technician works with standard permissions but must install approved software on one workstation during a 30-minute maintenance window. Which solution best meets least privilege?
- A. Grant scoped elevation for the approved task with automatic expiration
- B. Assign permanent local administration on every workstation
- C. Use a shared service identity for interactive maintenance
- D. Give the technician unrestricted server administration until the next quarterly review

**Answer:** A
**Explanation:** Limiting the action, target and duration allows the work without leaving standing administrative rights. A later review is not equivalent to expiration at the end of the task.
**Not B:** Permanent local admin on every workstation leaves standing privilege after the 30-minute window.
**Not C:** A shared service identity is for a process, not a person installing software. It also hides who performed the work.
**Not D:** Unrestricted server admin until the next review is far broader than one workstation, and a later review is not expiry.

## 6
An insurer's policy prohibits anyone who creates a new payout recipient from also approving the first payment. Which control most directly enforces this requirement?
- A. A stronger second authentication factor at sign-in
- B. Automatic service account rotation
- C. Separation of duties between those two roles
- D. Device health verification at sign-in

**Answer:** C
**Explanation:** The risk comes from combining two otherwise legitimate abilities in one identity. Separation of duties requires different authorized participants for those steps.
**Not A:** A stronger factor proves identity more firmly. It does not stop one person from both creating a recipient and approving payment.
**Not B:** Service account rotation changes passwords. It does not split the two payout steps across different people.
**Not D:** Device health checks the endpoint. The policy is about incompatible roles, not the laptop's patch state.
