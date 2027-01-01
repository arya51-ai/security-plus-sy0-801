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
**Not A:** The phone app and the sensor firmware are separate. Updating the app does not prove the sensors themselves are current.
**Not C:** The router is network infrastructure. Sensor firmware and the companion app still need their own review.
**Not D:** Installation is the start of operations, not the end of maintenance. Connected sensors still need ongoing updates.

## 2
The printing service stops because its supplies are unexpectedly exhausted. Which security objective is most directly affected?
- A. Confidentiality
- B. Non-repudiation
- C. Authenticity
- D. Availability

**Answer:** D
**Explanation:** Staff cannot use the service when needed. The loss of service alone does not demonstrate data disclosure.
**Not A:** Confidentiality is about keeping data from unauthorized disclosure. An empty printer stops service; it does not by itself leak data.
**Not B:** Non-repudiation is proof that a party cannot deny an action. Exhausted supplies are an outage, not a missing proof of action.
**Not C:** Authenticity is about genuine identity or origin. The printer stopping does not show that a user or document was fake.

## 3
A temperature sensor needs to reach only its controller. Which design best limits unrelated access?
- A. Use a separate segment and allow only required traffic
- B. Place it on the employee network with broad access
- C. Assign a dedicated VLAN but permit unrestricted routing
- D. Allow every business application to manage the sensor

**Answer:** A
**Explanation:** Segmentation and restrictive communication rules work together. A network label alone does not enforce the policy.
**Not B:** The employee network is built for staff systems. Putting the sensor there with broad access exposes it to unrelated traffic.
**Not C:** A VLAN name without routing limits does not stop other networks from reaching the sensor. Rules still have to allow only required traffic.
**Not D:** Letting every business app manage the sensor widens access far past the controller. The sensor only needs that one path.

## 4
What should the installation team do about factory-default administrative access on a connected camera?
- A. Retain it until the next equipment replacement
- B. Treat the device's location as sufficient authorization
- C. Replace or disable it before production
- D. Rely on the security of the phone app alone

**Answer:** C
**Explanation:** Device administration needs its own access controls. The companion application does not remove that responsibility.
**Not A:** Waiting until replacement leaves default admin access in production. That access should be changed before the camera goes live.
**Not B:** A camera's location does not authorize who may administer it. Default credentials still need to be replaced or disabled.
**Not D:** The phone app is a companion tool. The camera's own admin access still needs separate hardening.

## 5
A sensor protects its transmissions with encryption. What does that evidence establish?
- A. The firmware is fully patched
- B. Covered traffic has a confidentiality control
- C. All of the device administrators are authorized users
- D. The device has no remaining risks

**Answer:** B
**Explanation:** Encryption addresses communication confidentiality. Maintenance and permissions require separate checks.
**Not A:** Encryption hides traffic contents. It does not show that the sensor firmware is fully patched.
**Not C:** Encrypted links do not prove that every administrator is authorized. Access control is a separate check.
**Not D:** One control does not clear every risk. Patching, defaults and permissions can still be weak.
