# Practice: Network Threat Vectors

[Study note](../study-notes/02-threats-vulnerabilities-and-attacks/vectors/network-threat-vectors.md) · [CompTIA objectives](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [Transcript 24](../video-summaries/transcripts/24-network-threat-vectors-comptia-security-sy0-801-v8-2-3.txt) · [NIST SP 800-63-4](../source-material/text/NIST.SP.800-63-4_Digital_Identity.txt) · [OWASP secrets management](../source-material/d2/owasp-secrets.txt)

## 1
Which group consists of network infrastructure devices?
- A. Switches, routers and load balancers
- B. Tablets, laptops and workstations
- C. Cameras, doorbells and thermostats
- D. Printers, scanners and monitors

**Answer:** A
**Explanation:** Infrastructure devices connect systems or distribute traffic. Like endpoints, they require secure configuration and updates.

## 2
A new switch still permits factory-default administrative access. What should happen before production?
- A. Wait for the first annual audit
- B. Rely on the device's new purchase date
- C. Replace or disable the default access and verify authorized administration
- D. Record the default configuration as the approved baseline

**Answer:** C
**Explanation:** A factory configuration need not match the organization's access policy. Resolve default administrative access before deployment.

## 3
A firewall change permits the requested application and an unrelated network segment. What failed?
- A. Application code signing
- B. Hypervisor resource isolation
- C. Session expiration
- D. Configuration scope

**Answer:** D
**Explanation:** The effective rule exceeds the authorized change. A software defect is not required to explain the result.

## 4
Which patch plan covers the virtualized layers discussed in the lesson?
- A. Maintain the physical switches and exclude the guests
- B. Maintain the hypervisor, guest systems, container platform and contained software
- C. Maintain only the container images
- D. Maintain guest operating systems and exclude the host

**Answer:** B
**Explanation:** Each layer contains software with a separate update lifecycle.

## 5
A platform incident report confirms that activity crossed a guest's isolation boundary into the hypervisor. Which category fits?
- A. VM escape
- B. Normal resource overcommitment
- C. Intended load balancing
- D. Application session timeout

**Answer:** A
**Explanation:** The decisive evidence is that guest isolation failed. Allocating more virtual memory than physical memory does not establish escape.

## 6
A central administrative vault incident is reported. What determines which systems may be affected?
- A. The number of physical switches in the building
- B. The age of the organization's network diagram
- C. The data center's floor area
- D. The permissions and systems covered by the vault

**Answer:** D
**Explanation:** Centralizing sensitive access material concentrates risk. Assess the actual scope of the vault before estimating impact.

## 7
What is the purpose of a cryptographic session key in a protected network connection?
- A. Record the user's browser language
- B. Identify the owner of a network switch
- C. Protect data exchanged during the session
- D. Store a list of approved firewall changes

**Answer:** C
**Explanation:** A session key protects communications. An application's session identifier instead associates requests with application state.
