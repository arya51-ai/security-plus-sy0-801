# Practice: The front desk briefing

[Lesson: threat vectors and sources](../study-notes/02-threats-vulnerabilities-and-attacks/threat-vectors-and-sources.md) · [CompTIA §2.3](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt)

All five scenarios use the same fictional property. Answer the specific question asked, even when several labels describe the same event.

Evidence: [messages](../video-summaries/transcripts/20-message-threat-vectors-comptia-security-sy0-801-v8-2-3.txt), [images](../video-summaries/transcripts/21-image-threat-vectors-comptia-security-sy0-801-v8-2-3.txt), [suppliers](../video-summaries/transcripts/27-supply-chain-threat-vectors-comptia-security-sy0-801-v8-2-3.txt), [portable media](../video-summaries/transcripts/28-external-media-threat-vectors-comptia-security-sy0-801-v8-2-3.txt), [IoT](../video-summaries/transcripts/30-iot-threat-vectors-comptia-security-sy0-801-v8-2-3.txt), [OT](../video-summaries/transcripts/31-operational-technology-threat-vectors-comptia-security-sy0-801-v8-2-3.txt), [physical access](../video-summaries/transcripts/32-physical-threat-vectors-comptia-security-sy0-801-v8-2-3.txt).

## 1
Maya receives a team chat containing a photo of a parking notice with a QR code. The reporting form asks which channel first delivered the request. Which field should she select?
- A. Image
- B. Message
- C. Physical access
- D. Removable media

**Answer:** B
**Explanation:** Chat is the delivery channel. The photo is the carrier inside the message. If the question asked what visually encoded the destination, the QR code would matter instead.
**Not A:** Image is the carrier inside the chat, including the QR code. The form asked which channel first delivered the request.
**Not C:** Physical access is entry into a place, such as a restricted closet. Maya received this request in team chat.
**Not D:** Removable media is a USB drive or similar portable storage. Nothing in this scenario was delivered on a drive.

## 2
The motel chain is notified that a faulty component in its booking supplier’s distributed release affected many independent properties. What explains the shared exposure?
- A. All of the properties use the same kind of wireless door lock
- B. A visitor was admitted at one property
- C. The properties use different local administrators
- D. The properties depend on the same software supply chain

**Answer:** D
**Explanation:** The common dependency is the release from the supplier. The notice identifies the distribution path, not the intent of any particular person.
**Not A:** Shared door locks would be a common hardware choice. The notice names a faulty component in the booking supplier's release.
**Not B:** Admitting a visitor is a local physical-access event. It does not explain why many independent properties were affected together.
**Not C:** Different local administrators would make the properties less alike. The shared exposure is the common supplier release.

## 3
The maintenance lead needs a separate safety review for technology that directly controls a physical process. Which item should be reviewed first under that rule?
- A. The controller that runs the pool chemical dosing pump
- B. The front desk printer that prints guest receipts
- C. The guest survey application used after checkout
- D. The accounting document archive stored on the office server

**Answer:** A
**Explanation:** The controller changes a physical process. The printer may also be connected, but connectivity alone is not the deciding criterion in this safety review.
**Not B:** A printer is a connected device that produces paper. It does not directly control a physical process such as chemical dosing.
**Not C:** A survey application collects guest feedback. Software that stores answers is not operational technology running a physical process.
**Not D:** An accounting archive stores documents. Storage of records is not a controller that changes a physical process.

## 4
A guest leaves an unclaimed USB drive by the front desk. Staff turn it in without connecting it. What is the most accurate entry for the shift log?
- A. Confirmed compromise of the booking application on the desk PC
- B. Confirmed software supplier incident
- C. Possible USB media exposure; no connection was observed
- D. Confirmed misuse of motel property by the guest

**Answer:** C
**Explanation:** The item represents a potential path. Its presence alone establishes neither intent nor impact. The distinction keeps a report useful to the next shift.
**Not A:** No one connected the drive, and the log does not show the booking app was compromised. Presence of USB media is not a confirmed incident.
**Not B:** A supplier incident would involve a provider, product or release. An unclaimed USB drive is removable media, not a supplier event.
**Not D:** Leaving a drive unclaimed does not prove the guest misused motel property. Intent and impact are not established.

## 5
The equipment closet has a wired controller and a wireless temperature sensor. A visitor was seen entering the restricted closet without approval. What should the evidence summary identify as the observed boundary failure?
- A. Unprotected radio transmission
- B. Unauthorized physical entry
- C. Supplier access to the controller
- D. Unauthorized changes to sensor firmware

**Answer:** B
**Explanation:** The witness observed an entry into a restricted area. Equipment in the room creates additional concerns but does not establish a radio, firmware or supplier incident.
**Not A:** A wireless sensor uses radio, but no one observed unprotected transmission. The witnessed failure was entry into the closet.
**Not C:** Supplier access would require evidence that a provider reached the controller. The witness saw a visitor enter without approval.
**Not D:** Firmware changes were not observed. Equipment in the closet raises extra concerns, but the recorded event is unauthorized entry.
