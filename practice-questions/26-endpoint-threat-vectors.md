# Practice: Endpoint Threat Vectors

[Study note](../study-notes/02-threats-vulnerabilities-and-attacks/vectors/endpoint-threat-vectors.md) · [CompTIA objectives](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [Transcript 26](../video-summaries/transcripts/26-endpoint-threat-vectors-comptia-security-sy0-801-v8-2-3.txt) · [NIST SP 800-207](../source-material/text/NIST.SP.800-207_Zero_Trust.txt)

## 1
Which inventory group consists entirely of endpoints named in the lesson?
- A. Switches, routers and load balancers
- B. Firewall rules, access lists and routing policies
- C. Tablets, phones, laptops and desktop computers
- D. Cables, racks and patch panels

**Answer:** C
**Explanation:** Endpoints include user computing devices and servers. Infrastructure and configuration records are distinct inventory categories.

## 2
A fully patched workstation permits an unnecessary guest account. Which gap remains?
- A. Access configuration
- B. Patch availability
- C. Network bandwidth
- D. Hardware capacity

**Answer:** A
**Explanation:** A current operating system can still be configured too permissively. Patching does not establish least privilege.

## 3
A laptop passes a device certificate check. What separate question must the access service still answer?
- A. Is the laptop enrolled in the organization's device program?
- B. Does the certificate identify a recognized device?
- C. Is the certificate within its validity period?
- D. Is the current user authorized for the requested resource?

**Answer:** D
**Explanation:** Device identity and user authorization are separate decisions. A trusted device can be used by different people.

## 4
What does validation of an enrolled laptop's device certificate contribute to a VPN decision?
- A. Proof that every installed application is patched
- B. Evidence about the device's identity
- C. Proof that its present location is expected
- D. Approval for all of the user's requested actions

**Answer:** B
**Explanation:** The certificate supports identification of the device. It does not certify its entire security posture.

## 5
A laptop usually seen in London connects from another country. How should a team interpret the changed location?
- A. As conclusive evidence of deliberate misuse
- B. As proof that the device certificate expired
- C. As a contextual signal that may warrant another check
- D. As automatic approval for international access

**Answer:** C
**Explanation:** Location can inform a risk decision. Travel or other legitimate circumstances may explain a change.

## 6
An alert identifies a legitimate administrative utility on a workstation. Which evidence best distinguishes approved maintenance from possible misuse?
- A. The user's role and the approved work scheduled at that time
- B. The utility's presence on the default installation image
- C. The publisher listed for the utility
- D. The date the utility was installed

**Answer:** A
**Explanation:** Legitimate capabilities can serve ordinary administrative purposes. The context of use matters more than presence alone.

## 7
Which hardening policy fits an endpoint with unused software and essential administrative utilities?
- A. Keep every optional component to preserve a uniform inventory
- B. Grant every employee the same administrative role
- C. Remove essential utilities without reviewing operational dependencies
- D. Remove unnecessary software after dependency review and restrict essential utilities

**Answer:** D
**Explanation:** Reduce unnecessary functionality while preserving controlled access to tools required for legitimate work.
