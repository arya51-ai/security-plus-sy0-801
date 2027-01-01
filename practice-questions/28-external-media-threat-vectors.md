# Practice: External Media Threat Vectors

[Study note](../study-notes/02-threats-vulnerabilities-and-attacks/vectors/external-media-threat-vectors.md) · [CompTIA objectives](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [Transcript 28](../video-summaries/transcripts/28-external-media-threat-vectors-comptia-security-sy0-801-v8-2-3.txt)

## 1
A lab is disconnected from external networks but accepts maintenance drives. Which exposure remains?
- A. An internet-facing web application
- B. A remote desktop session from the public internet
- C. An internet-based collaboration channel
- D. External media

**Answer:** D
**Explanation:** A network air gap does not regulate storage physically connected to a workstation.
**Not A:** An internet-facing web app needs a network path to the outside. This lab is disconnected, so that exposure is not the remaining one.
**Not B:** Remote desktop from the public internet also needs a network path. Maintenance drives are the local path that still exists.
**Not C:** Internet collaboration tools require outside connectivity. The lab still accepts physical drives, which is the leftover exposure.

## 2
An investigation finds no internet uploads. Which evidence is still relevant to a reported local transfer onto removable storage?
- A. Totals of visits to the public website
- B. Internet bandwidth use on the uplink
- C. Endpoint records of removable-drive activity
- D. Delivery reports for outbound company mail

**Answer:** C
**Explanation:** A local transfer may not generate internet traffic. Endpoint evidence concerns the actual activity under review.
**Not A:** Website hit counts show public page visits. They do not record files copied onto a local USB drive.
**Not B:** Internet link use can look normal during a local copy. A removable-media transfer may never leave the workstation.
**Not D:** Mail delivery reports track messages that left through email. A local drive copy would not appear there.

## 3
Why should a workstation policy consider USB device class as well as physical connector type?
- A. A USB peripheral can provide input rather than storage
- B. A USB connector certifies the device manufacturer name
- C. All USB devices use a common storage format
- D. Every USB peripheral has identical data access

**Answer:** A
**Explanation:** The same connector supports different functions. A storage policy may not address other peripheral classes.
**Not B:** The connector shape does not prove who made the device. Policy needs the device class, such as storage versus input.
**Not C:** USB devices do not all store files in one format. Some are keyboards or other non-storage peripherals.
**Not D:** USB peripherals do not all get the same data access. An input device and a flash drive behave differently.

## 4
Which control can enforce a policy allowing staff to read approved drives but restricting export of confidential files?
- A. An internet gateway's web filter
- B. Endpoint data loss prevention
- C. A VPN concentrator
- D. Wireless access point authentication

**Answer:** B
**Explanation:** Endpoint DLP can apply rules directly to local removable-media transfers.
**Not A:** A web filter inspects internet browsing. Copying files to a local drive may never pass through that gateway.
**Not C:** A VPN concentrator terminates remote tunnels. It does not police files copied onto a USB drive at the workstation.
**Not D:** Access-point authentication decides who may join Wi-Fi. It does not control export of confidential files to removable media.

## 5
Malware spreads through flash drives at a large organization. Which response controls the risk both now and over the long term?
- A. Automatic approval of every newly purchased drive
- B. Replacement of endpoint controls with network monitoring alone
- C. Elimination of all removable-media rules after recovery
- D. Temporary limits, then local controls and revised policies

**Answer:** D
**Explanation:** An immediate restriction stops the spread. Local controls and policy then manage removable devices over time.
**Not A:** Approving every new drive leaves the same path open. The incident calls for tighter control.
**Not B:** Network monitoring cannot see every local USB copy. Controls on each device are still needed.
**Not C:** Recovery does not end the risk from removable media. The rules need revising, not removing.
