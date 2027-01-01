# Practice: Zero Trust Architecture

[Study note](../study-notes/03-security-architecture/zero-trust-architecture.md) · [Objective 3.2](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [NIST Zero Trust](../source-material/text/NIST.SP.800-207_Zero_Trust.txt) · [CSF 2.0](../source-material/text/NIST.CSWP.29_CSF_2.0.txt) · [Messer Zero Trust](../video-summaries/transcripts/06-zero-trust-comptia-security-sy0-801-v8-1-1.txt)

## 1
A benefits administrator passes MFA on an assigned laptop. Policy requires an endpoint protection report less than 24 hours old, but the newest report is six days old. What is missing?
- A. Proof that the device is listed in inventory
- B. Current evidence of device health
- C. A second copy of the employee's job description
- D. Proof of a successful user authentication

**Answer:** B
**Explanation:** Assignment identifies the device and MFA verifies the user. Neither establishes the device's current security posture.
**Not A:** An assigned laptop is already in inventory. Inventory names the device; it does not show current protection status.
**Not C:** A job description does not measure device health. Policy asked for a protection report less than 24 hours old.
**Not D:** MFA already succeeded. User authentication does not prove the laptop's current security posture.

## 2
A remote consultant has a fully patched personal laptop. The design requires corporate enrollment as well as healthy software. What should happen when the device has no matching enrollment record?
- A. Treat the patch report as proof of enrollment
- B. Permit access if the consultant connects from headquarters
- C. Grant full access after repeating MFA
- D. Withhold protected access until the device is enrolled

**Answer:** D
**Explanation:** A healthy personal device can still lack the required managed identity. Neither a network location nor a user challenge supplies that evidence.
**Not A:** A patch report shows software state. Enrollment is a separate managed-device record that this laptop does not have.
**Not B:** Headquarters location does not enroll a personal laptop. Zero Trust does not treat an office network as enough.
**Not C:** Repeating MFA rechecks the user. The missing evidence is corporate enrollment of the device.

## 3
An access system evaluates a user's role, the sensitivity of a requested file and current device posture, then records a decision to deny access. Which logical component makes that decision?
- A. Policy enforcement point
- B. Policy administrator
- C. Policy engine
- D. Device inventory service

**Answer:** C
**Explanation:** The policy engine weighs evidence against policy and decides whether to grant, deny or revoke access. An inventory service supplies only one input.
**Not A:** The policy enforcement point carries out the decision and controls the connection. It does not weigh the evidence.
**Not B:** The policy administrator directs the enforcement point after a decision. It does not make the grant or deny call.
**Not D:** Device inventory supplies one input. The component that decides from role, file sensitivity and posture is the engine.

## 4
During a live session, a policy decision changes from permit to revoke. Which logical component directs the gateway to close the authorized path?
- A. Policy administrator
- B. Policy engine
- C. Application data store
- D. Endpoint health reporter

**Answer:** A
**Explanation:** The policy administrator translates the decision into instructions for the enforcement point. The gateway then closes the connection.
**Not B:** The policy engine makes the permit or revoke decision. It does not itself tell the gateway to close the path.
**Not C:** An application data store holds records. It does not direct the gateway after a policy change.
**Not D:** An endpoint health reporter sends posture data. It does not instruct the gateway to end the session.

## 5
A gateway receives a revocation instruction and immediately stops forwarding a contractor's application traffic. Which role does the gateway perform when it stops the traffic?
- A. Credential issuer
- B. Policy engine
- C. Policy administrator
- D. Policy enforcement point

**Answer:** D
**Explanation:** The policy enforcement point directly permits, monitors or terminates the connection. It carries out the decision rather than selecting the policy outcome.
**Not A:** A credential issuer creates or validates login tokens. The gateway here is stopping traffic, not issuing credentials.
**Not B:** The policy engine already decided to revoke. The gateway's job is to stop forwarding, which is enforcement.
**Not C:** The policy administrator sends the revocation instruction. The gateway that stops the traffic is the enforcement point.

## 6
A claims reviewer successfully signs in and opens assigned cases but cannot approve reimbursements. Only supervisors may approve them. What should the help desk conclude?
- A. The identity provider failed to authenticate the reviewer
- B. The application correctly enforced action-level authorization
- C. The user needs a broader network route to the same application
- D. Device enrollment must have expired after sign-in

**Answer:** B
**Explanation:** The reviewer has the required viewing rights but lacks approval authority. Authentication does not convey every permission in an application.
**Not A:** The reviewer signed in and opened assigned cases. Authentication succeeded; approval is a separate permission.
**Not C:** A broader network route would not grant approval rights. The application already reached the reviewer and denied the action.
**Not D:** The reviewer is still working in assigned cases. The block is missing approval authority, not a sudden enrollment expiry.
