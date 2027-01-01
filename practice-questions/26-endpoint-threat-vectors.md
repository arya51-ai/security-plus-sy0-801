# Practice: Endpoint Threat Vectors

[Study note](../study-notes/02-threats-vulnerabilities-and-attacks/vectors/endpoint-threat-vectors.md) · [CompTIA objectives](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [Transcript 26](../video-summaries/transcripts/26-endpoint-threat-vectors-comptia-security-sy0-801-v8-2-3.txt) · [NIST SP 800-207](../source-material/text/NIST.SP.800-207_Zero_Trust.txt)

## 1
Which inventory group consists entirely of endpoints?
- A. Switches, routers and load balancers
- B. Firewall rules, access lists and routing policies
- C. Tablets, phones, laptops and desktop computers
- D. Cables, racks and patch panels

**Answer:** C
**Explanation:** Endpoints include user computing devices and servers. Infrastructure and configuration records are distinct inventory categories.
**Not A:** Switches, routers and load balancers are network infrastructure. They connect endpoints; they are not user devices.
**Not B:** Firewall rules and routing policies are configuration records. They are not physical or user computing endpoints.
**Not D:** Cables, racks and patch panels are facilities hardware. They support the network but are not tablets, phones or computers.

## 2
A fully patched workstation permits an unnecessary guest account. Which gap remains?
- A. Access configuration
- B. Patch availability
- C. Network bandwidth
- D. Hardware capacity

**Answer:** A
**Explanation:** A current operating system can still be configured too permissively. Patching does not establish least privilege.
**Not B:** The workstation is already fully patched, so missing updates are not the remaining gap. The extra guest account is a permission issue.
**Not C:** Bandwidth is how much traffic the link can carry. An unneeded guest account is an access setting, not a speed problem.
**Not D:** Hardware capacity is CPU, memory or disk. The leftover risk is the guest account, not a shortage of hardware.

## 3
A laptop passes a device certificate check. What separate question must the access service still answer?
- A. Is the laptop enrolled in the organization's device program?
- B. Does the certificate identify a recognized device?
- C. Is the certificate within its validity period?
- D. Is the current user authorized for the requested resource?

**Answer:** D
**Explanation:** Device identity and user authorization are separate decisions. A trusted device can be used by different people.
**Not A:** Enrollment is part of trusting the device. The laptop already passed the device check; the remaining question is about the user.
**Not B:** A recognized device is what the certificate check already tested. The service still needs to know if this user may have the resource.
**Not C:** Validity period is another device-certificate check. Passing it does not decide whether the current user is allowed.

## 4
What does validation of an enrolled laptop's device certificate contribute to a VPN decision?
- A. Proof that every installed application is patched
- B. Evidence about the device's identity
- C. Proof that its present location is expected
- D. Approval for all of the user's requested actions

**Answer:** B
**Explanation:** The certificate supports identification of the device. It does not certify its entire security posture.
**Not A:** A device certificate identifies the laptop. It does not prove that every application on it is patched.
**Not C:** Location is a separate context signal. The certificate does not prove the laptop is in an expected place.
**Not D:** Device identity is not user authorization. A trusted laptop can still be used for actions the person should not take.

## 5
A laptop usually seen in London connects from another country. How should a team interpret the changed location?
- A. As conclusive evidence of deliberate misuse
- B. As proof that the device certificate expired
- C. As a context signal that may need another check
- D. As automatic approval for international access

**Answer:** C
**Explanation:** Location can inform a risk decision. Travel or other legitimate circumstances may explain a change.
**Not A:** A new country can be ordinary travel. Location change alone is not proof of deliberate misuse.
**Not B:** Certificate expiry is a date check on the credential. A location change does not show that the certificate expired.
**Not D:** Connecting from abroad is not automatic approval. The change may warrant another check, not a free pass.

## 6
An alert identifies a legitimate administrative utility on a workstation. Which evidence best distinguishes approved maintenance from possible misuse?
- A. The user's role and the approved work scheduled at that time
- B. The utility already being on the default installation image
- C. The publisher listed for the utility
- D. The date the utility was installed

**Answer:** A
**Explanation:** Legitimate capabilities can serve ordinary administrative purposes. The context of use matters more than presence alone.
**Not B:** Being on the default image only shows the tool is commonly installed. Admins and attackers can both run a built-in utility.
**Not C:** A known publisher shows who signed the tool. It does not show whether this use matched approved work.
**Not D:** Install date shows when the utility arrived. It does not show whether today's run was authorized maintenance.

## 7
Which hardening policy fits an endpoint with unused software and essential administrative utilities?
- A. Keep every optional component to preserve a uniform inventory
- B. Grant every employee the same administrative role
- C. Remove essential utilities without reviewing operational dependencies
- D. Remove unneeded software after review and restrict needed utilities

**Answer:** D
**Explanation:** Reduce unnecessary functionality while preserving controlled access to tools required for legitimate work.
**Not A:** Keeping unused software widens the attack surface. A uniform inventory is not worth leaving optional components in place.
**Not B:** Giving every employee admin rights breaks least privilege. Essential utilities should stay limited to people who need them.
**Not C:** Removing essential tools without a dependency review can break legitimate work. Restrict those utilities instead of deleting them blindly.
