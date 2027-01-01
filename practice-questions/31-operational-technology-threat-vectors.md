# Practice: Operational Technology Threat Vectors

[Study note](../study-notes/02-threats-vulnerabilities-and-attacks/vectors/operational-technology-threat-vectors.md) · [CompTIA objectives](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [Transcript 31](../video-summaries/transcripts/31-operational-technology-threat-vectors-comptia-security-sy0-801-v8-2-3.txt) · [NIST SP 800-82 Rev. 3](../source-material/d3/nist-ot.txt)

## 1
Which statement best describes the relationship between OT and ICS?
- A. OT is limited to industrial control systems
- B. ICS refers to office productivity software
- C. Industrial control systems are a type of OT
- D. OT refers only to equipment with public internet access

**Answer:** C
**Explanation:** OT covers systems that monitor or control physical processes. Industrial control systems are one example.
**Not A:** OT is broader than ICS. Building systems and traffic controls are OT even when they are not industrial plants.
**Not B:** ICS monitors or controls physical processes. Office productivity software is ordinary IT, not industrial control.
**Not D:** OT is defined by physical process control, not by internet exposure. Many OT systems are isolated from the public internet.

## 2
A segmented production controller receives maintenance through removable drives. What policy is still necessary?
- A. Controls for approved maintenance media
- B. Approval for unrestricted supplier network access
- C. An exception from all endpoint controls
- D. A policy governing only external email

**Answer:** A
**Explanation:** Network isolation does not govern locally connected media. Maintenance procedures must cover that dependency.
**Not B:** Unrestricted supplier network access would weaken the segmentation. The remaining path here is the maintenance drives.
**Not C:** Isolation is not a reason to drop endpoint controls. Removable media still needs rules on the systems that accept it.
**Not D:** Email policy does not govern drives used for controller maintenance. The media path needs its own controls.

## 3
A plant receives a controller with an integrity problem traced to manufacturing. Which risk category best matches the origin?
- A. Wireless availability
- B. Supply chain
- C. A browser extension
- D. A local visitor sign-in error

**Answer:** B
**Explanation:** The issue arose before delivery during manufacture. The fact that the affected asset is OT does not change the source.
**Not A:** Wireless availability is about keeping a radio link working. This defect started in manufacturing, before the plant received the controller.
**Not C:** A browser extension is a browser add-on. The controller's integrity problem came from the manufacturing path, not a browser.
**Not D:** A visitor sign-in error is a physical access record issue. The origin named here is the manufacturing supply chain.

## 4
Why might a traffic-control outage require different planning from an office laptop failure?
- A. It necessarily affects fewer people
- B. It has no dependence on software
- C. It can be fixed by restoring an office document
- D. It can affect physical safety and public service

**Answer:** D
**Explanation:** Operational technology affects physical processes. Its failure can have consequences beyond ordinary information loss.
**Not A:** A traffic-control outage can affect many road users. It is not assumed to hit fewer people than a laptop failure.
**Not B:** Traffic controllers still run software and firmware. The planning difference is physical impact, not a lack of software.
**Not C:** Restoring an office document does not repair a traffic controller. OT recovery has to restore the physical process safely.

## 5
A plant needs a controller security update. Which approach best balances security and continuous operation?
- A. Apply every change during peak production without review
- B. Defer maintenance indefinitely because the system is segmented
- C. Test, back up, use a window and recover with operators
- D. Treat a successful download as evidence of safe operation

**Answer:** C
**Explanation:** Formal change control accounts for operational and safety consequences. Confirm safe operation after the change.
**Not A:** Peak production is the worst time for an unreviewed change. OT updates need testing and a planned window.
**Not B:** Segmentation reduces some paths. It does not remove the need to patch a controller when a security update is required.
**Not D:** A finished download only shows the file arrived. Safe operation still needs install checks and operator confirmation.
