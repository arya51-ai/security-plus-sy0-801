# Practice: Human Threat Vectors

[Study note](../study-notes/02-threats-vulnerabilities-and-attacks/vectors/human-threat-vectors.md) · [CompTIA objectives](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [Transcript 29](../video-summaries/transcripts/29-human-threat-vectors-comptia-security-sy0-801-v8-2-3.txt) · [CISA verification guidance](../source-material/d2/cisa-phishing.txt)

## 1
Why is an ordinary malware alert insufficient to decide whether a visitor may enter a restricted room?
- A. Entry still depends on identity and business purpose
- B. Physical visits never leave records
- C. Every visitor must appear in endpoint logs
- D. A clean device establishes permission to enter the room

**Answer:** A
**Explanation:** A sign-in record or clean device can provide context but cannot substitute for verifying permission.
**Not B:** Visits often do leave records, such as a sign-in sheet. The alert is still the wrong tool for deciding room access.
**Not C:** Endpoint logs track device events, not visitor permission. A person can be allowed in without appearing in those logs.
**Not D:** A clean laptop does not grant room access. Entry still needs a check of who the person is and why they need to enter.

## 2
A person claims to be a scheduled copier technician, but reception cannot confirm a visit. What is the best next step?
- A. Accept the uniform as evidence of authorization
- B. Verify the work order through a known company contact
- C. Rely on the person's familiarity with that copier model
- D. Treat possession of a business card as approval

**Answer:** B
**Explanation:** Independent verification addresses possible impersonation without assuming that the visitor acted maliciously.
**Not A:** A uniform is easy to wear or copy. It does not prove the person was scheduled or authorized to work on the copier.
**Not C:** Knowing the copier model can come from public knowledge or a prior visit. Familiarity is not a confirmed work order.
**Not D:** A business card can be printed by anyone. It is not approval to enter or service equipment.

## 3
A contractor has the same database permissions as permanent employees. What should the system owner assess first?
- A. Whether the contractor has an employee-style email signature
- B. Whether all contractors have identical permissions
- C. Whether the contractor recently attended a meeting
- D. Whether the assigned work requires those permissions

**Answer:** D
**Explanation:** Access should reflect the actual work. A contract alone neither grants nor rules out a legitimate need.
**Not A:** An email signature is cosmetic. It does not show whether the contractor needs the same database rights as staff.
**Not B:** Other contractors' rights are a separate review. The first question is whether this person's assigned work needs these permissions.
**Not C:** Meeting attendance does not justify database access. Permissions should match the work, not social presence.

## 4
Responders link several incidents to a particular website routinely used by one employee group. Which concept describes this pattern?
- A. Mistaken biometric acceptance
- B. Loss of an access pass
- C. Watering hole
- D. External storage failure

**Answer:** C
**Explanation:** A common gathering place or site routinely visited by the group is the key clue. The association still needs confirmation.
**Not A:** False acceptance is a biometric reader admitting the wrong person. This pattern is about a shared site the group visits.
**Not B:** A lost pass is a physical credential problem. The clue here is a website the employee group routinely uses.
**Not D:** Storage failure is a hardware or media outage. Several incidents tied to one frequented site point to a watering hole.

## 5
A biometric reader refuses entry to a correctly enrolled employee presenting the expected biometric. What occurred?
- A. False rejection
- B. False acceptance
- C. Successful verification
- D. A confirmed impersonation

**Answer:** A
**Explanation:** The reader rejected the correct person. False acceptance is the opposite error: admitting the wrong person.
**Not B:** False acceptance means the reader admitted someone who should have been denied. Here the enrolled employee was refused.
**Not C:** Successful verification would have admitted the enrolled employee. Refusal of the right person is a failed match.
**Not D:** Impersonation would be someone else posing as the employee. The scenario says the correct person presented the expected biometric.
