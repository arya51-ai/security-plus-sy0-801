# Practice: System Vulnerabilities

[Study note](../study-notes/02-threats-vulnerabilities-and-attacks/vulnerabilities/system-vulnerabilities.md) · [CompTIA objectives](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [Transcript 34](../video-summaries/transcripts/34-system-vulnerabilities-comptia-security-sy0-801-v8-2-4.txt) · [NIST SP 800-40 Rev. 4](../source-material/d4/nist-40r4.txt)

## 1
The manufacturer has ended security maintenance for an installed operating system release. Which term describes this specific condition?
- A. Unsupported
- B. Unmanaged
- C. Unpatched despite an available fix
- D. Temporarily offline

**Answer:** A
**Explanation:** Support status concerns whether the supplier still provides fixes for the release. A system can remain inventoried after support ends.
**Not B:** Unmanaged means the organization lacks oversight of configuration or maintenance. Support can end even when the system is still inventoried.
**Not C:** Unpatched means a fix exists but was not installed. Here the manufacturer has stopped providing security maintenance for the release.
**Not D:** Temporarily offline means the system is down for a time. Ending vendor support is a product-lifecycle state, not a short outage.

## 2
A Windows system was current on Monday. The next day, the second Tuesday of the month, Microsoft publishes applicable fixes. Which event does this illustrate?
- A. A scheduled support retirement
- B. A loss of device management
- C. A system becoming obsolete
- D. Patch Tuesday

**Answer:** D
**Explanation:** A new release can change patch status immediately. The regular release schedule does not exclude urgent updates at other times.
**Not A:** Support retirement is when the vendor stops maintaining a release. This event is Microsoft publishing the month's regular fixes.
**Not B:** Loss of management would mean the organization can no longer oversee the device. The system was current; new patches simply arrived.
**Not C:** Obsolete means the technology is outdated or superseded. A current Windows system receiving Tuesday patches is not obsolete.

## 3
A business cannot establish ownership, configuration or patch status for several active sensors. Which problem is directly supported?
- A. Confirmed end of vendor support
- B. Confirmed missing software update
- C. Unmanaged systems
- D. Obsolete hardware architecture

**Answer:** C
**Explanation:** The evidence establishes a lack of oversight. It does not show whether a specific patch is missing.
**Not A:** End of support would require knowing the vendor no longer maintains the product. The facts only show the business cannot track these sensors.
**Not B:** A missing update would require knowing a fix exists and was not applied. Unknown patch status is not the same as a confirmed gap.
**Not D:** Obsolete hardware would mean the architecture is outdated. The evidence here is missing ownership and maintenance records.

## 4
A maintained inventory lists an outdated appliance that has been superseded and is scheduled for replacement. Which description concerns its technological age?
- A. Unmanaged
- B. Obsolete
- C. Misconfigured
- D. Unverified ownership

**Answer:** B
**Explanation:** Obsolescence concerns outdated technology. An owner and inventory record can still exist.
**Not A:** Unmanaged means oversight is missing. This appliance is on a maintained inventory and scheduled for replacement.
**Not C:** Misconfigured means settings are wrong. The question asks about technological age, not a bad configuration.
**Not D:** Ownership is already recorded in the inventory. The age issue is that the appliance is outdated and superseded.

## 5
A web server provides its approved service over port 443. What conclusion follows from that fact alone?
- A. Configuration and maintenance still decide exposure
- B. The application is definitely vulnerable
- C. The server is definitely fully patched
- D. The service necessarily permits unauthorized access

**Answer:** A
**Explanation:** A port is a transport endpoint. Its use neither establishes nor rules out a security weakness.
**Not B:** Port 443 is the usual HTTPS port for an approved web service. Using it does not prove the application is vulnerable.
**Not C:** An open approved port does not show patch status. The server could still be missing updates.
**Not D:** Serving HTTPS on 443 can be intended. The port number alone does not mean unauthorized access is allowed.
