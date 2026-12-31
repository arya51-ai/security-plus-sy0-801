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

## 2
A reporting server is reassigned to a development team. Its old production service continues running on three other hosts. What change most directly removes the reassigned host's eligibility to use that service identity?
- A. Remove its computer account from the group authorized to use the gMSA
- B. Remove the gMSA's read permission from the production database
- C. Shorten the reporting application's session timeout
- D. Disable the production gMSA for the entire server farm

**Answer:** A
**Explanation:** The authorized host group controls which computers can use the managed identity. Removing database access or disabling the identity would affect the remaining production servers as well.

## 3
A payroll exporter uses a gMSA with automatic password changes. An access review finds that inherited group membership also permits changes to unrelated employee records. Which remediation best preserves its intended function?
- A. Increase password rotation frequency
- B. Replace the gMSA with a shared administrator account
- C. Add a second authorized host for the exporter
- D. Remove the excessive membership and retain only necessary export permissions

**Answer:** D
**Explanation:** The defect is excessive authorization inherited through a group. Changing credential management would leave those permissions intact.

## 4
An employee moves from regional sales to training and then to procurement. Access from both previous roles remains active with no current justification. What best describes the accumulated access?
- A. Separation of duties
- B. Privilege creep
- C. Temporary elevation
- D. Workload identity management

**Answer:** B
**Explanation:** Privilege creep occurs when rights accumulate beyond the needs of the current job. A role transfer should trigger review and removal of obsolete grants.

## 5
A technician works with standard permissions but must install approved software on one workstation during a 30-minute maintenance window. Which solution best meets least privilege?
- A. Grant scoped elevation for the approved task with automatic expiration
- B. Assign permanent local administration on every workstation
- C. Use a shared service identity for interactive maintenance
- D. Give the technician unrestricted server administration until the next quarterly review

**Answer:** A
**Explanation:** Limiting the action, target and duration allows the work without leaving standing administrative rights. A later review is not equivalent to expiration at the end of the task.

## 6
An insurer's policy prohibits anyone who creates a new payout recipient from also approving the first payment. Which control most directly enforces this requirement?
- A. A stronger second authentication factor
- B. Automatic service account rotation
- C. Separation of duties across incompatible roles
- D. Device health verification at sign-in

**Answer:** C
**Explanation:** The risk comes from combining two otherwise legitimate abilities in one identity. Separation of duties requires different authorized participants for those steps.
