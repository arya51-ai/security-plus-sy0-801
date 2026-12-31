# Practice: IoT Threat Vectors

[Study note](../study-notes/02-threats-vulnerabilities-and-attacks/vectors/iot-threat-vectors.md) · [CompTIA objectives](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [Transcript 30](../video-summaries/transcripts/30-iot-threat-vectors-comptia-security-sy0-801-v8-2-3.txt)

## 1
A facilities team installs networked sensors with a phone-based management app. Which maintenance scope is appropriate?
- A. Update the phone app and assume the sensors are current
- B. Review both sensor firmware and the companion app
- C. Check only the building's main router
- D. Treat physical installation as the last maintenance step

**Answer:** B
**Explanation:** The device and its companion software are separate components. Either may require updates.

## 2
The printing service stops because its supplies are unexpectedly exhausted. Which security objective is most directly affected?
- A. Confidentiality
- B. Non-repudiation
- C. Authenticity
- D. Availability

**Answer:** D
**Explanation:** Staff cannot use the service when needed. The loss of service alone does not demonstrate data disclosure.

## 3
A temperature sensor needs to reach only its controller. Which design best limits unrelated access?
- A. Use a separate segment with rules permitting required communication
- B. Place it on the employee network with broad access
- C. Assign a dedicated VLAN but permit unrestricted routing
- D. Allow every business application to manage the sensor

**Answer:** A
**Explanation:** Segmentation and restrictive communication rules work together. A network label alone does not enforce the policy.

## 4
What should the installation team do about factory-default administrative access on a connected camera?
- A. Retain it until the next equipment replacement
- B. Treat the device's location as sufficient authorization
- C. Replace or disable it before production
- D. Rely on the security of the phone app alone

**Answer:** C
**Explanation:** Device administration needs its own access controls. The companion application does not remove that responsibility.

## 5
A sensor protects its transmissions with encryption. What does that evidence establish?
- A. The firmware is fully patched
- B. A confidentiality control is in place for the covered traffic
- C. All device administrators are authorized
- D. The device has no remaining risks

**Answer:** B
**Explanation:** Encryption addresses communication confidentiality. Maintenance and permissions require separate checks.
