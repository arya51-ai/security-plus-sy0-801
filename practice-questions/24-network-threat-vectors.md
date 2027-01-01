# Practice: Network Threat Vectors

[Study note](../study-notes/02-threats-vulnerabilities-and-attacks/vectors/network-threat-vectors.md) · [CompTIA objectives](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [Transcript 24](../video-summaries/transcripts/24-network-threat-vectors-comptia-security-sy0-801-v8-2-3.txt) · [NIST SP 800-63-4](../source-material/text/NIST.SP.800-63-4_Digital_Identity.txt) · [OWASP secrets management](../source-material/d2/owasp-secrets.txt)

## 1
Which group consists of network infrastructure devices?
- A. Switches, routers and load balancers
- B. Tablets, laptops and desktop workstations
- C. Cameras, doorbells and thermostats
- D. Printers, scanners and monitors

**Answer:** A
**Explanation:** Infrastructure devices connect systems or distribute traffic. Like endpoints, they require secure configuration and updates.
**Not B:** Tablets, laptops and workstations are user endpoints. They use the network; they are not the devices that connect and forward traffic.
**Not C:** Cameras, doorbells and thermostats are IoT devices with a narrow purpose. They are not core network infrastructure.
**Not D:** Printers, scanners and monitors are peripherals or endpoints. They do not route or switch traffic between systems.

## 2
A new switch still permits factory-default administrative access. What should happen before production?
- A. Wait for the first annual audit
- B. Rely on the device's new purchase date
- C. Replace default access and verify authorized administration
- D. Record the default configuration as the approved baseline

**Answer:** C
**Explanation:** A factory configuration need not match the organization's access policy. Resolve default administrative access before deployment.
**Not A:** An annual audit is too late. Default admin access should be removed before the switch carries production traffic.
**Not B:** A recent purchase date does not mean the factory login was changed. New gear often still ships with default credentials.
**Not D:** Saving the factory defaults as the baseline would keep the weak admin access. The baseline should be the hardened setup.

## 3
A firewall change permits the requested application and an unrelated network segment. What failed?
- A. Application code signing
- B. Hypervisor resource isolation
- C. Session expiration
- D. Configuration scope

**Answer:** D
**Explanation:** The effective rule exceeds the authorized change. A software defect is not required to explain the result.
**Not A:** Code signing checks that software came from a publisher. This incident is an over-broad firewall rule, not a signed program.
**Not B:** Hypervisor isolation keeps virtual machines apart. The extra access here came from a firewall change, not a VM boundary.
**Not C:** Session expiration ends a login after time or idle use. The failure was a rule that opened more than the approved change.

## 4
A host runs virtual machines and containers. Which patch plan covers every software layer?
- A. Maintain the physical switches and exclude the guests
- B. Patch hypervisor, guests, container platform and apps
- C. Maintain only the container images
- D. Maintain guest operating systems and exclude the host

**Answer:** B
**Explanation:** Each layer contains software with a separate update lifecycle.
**Not A:** Switches are network gear. Patching them does not update guest systems that run on the virtual platform.
**Not C:** Container images are one layer. The hypervisor, guests and container platform still need their own updates.
**Not D:** Guest operating systems sit on a host. Leaving the hypervisor unpatched leaves the platform that runs those guests exposed.

## 5
A platform incident report confirms that activity crossed a guest's isolation boundary into the hypervisor. Which category fits?
- A. VM escape
- B. Normal resource overcommitment
- C. Intended load balancing
- D. Application session timeout

**Answer:** A
**Explanation:** The decisive evidence is that guest isolation failed. Allocating more virtual memory than physical memory does not establish escape.
**Not B:** Overcommitment means assigning more virtual memory than the host physically has. That is capacity planning, not a broken isolation boundary.
**Not C:** Load balancing spreads traffic across systems. Crossing from a guest into the hypervisor is an isolation failure, not intended sharing of load.
**Not D:** A session timeout ends an application login. It does not describe activity leaving a guest and reaching the hypervisor.

## 6
A central administrative vault incident is reported. What determines which systems may be affected?
- A. The number of physical switches in this building
- B. The age of the organization's network diagram
- C. The data center's floor area
- D. The permissions and systems covered by the vault

**Answer:** D
**Explanation:** Centralizing sensitive access material concentrates risk. Assess the actual scope of the vault before estimating impact.
**Not A:** Switch count describes network size. Impact depends on which secrets and systems the vault actually covered.
**Not B:** An old diagram may be incomplete, but age itself does not set vault impact. The stored permissions and systems do.
**Not C:** Floor area is a facilities measure. A vault incident is scoped by the access material it held, not by room size.

## 7
What is the purpose of a cryptographic session key in a protected network connection?
- A. Record the user's browser language
- B. Identify the owner of a network switch
- C. Protect data exchanged during the session
- D. Store a list of approved firewall changes

**Answer:** C
**Explanation:** A session key protects communications. An application's session identifier instead associates requests with application state.
**Not A:** Browser language is often stored in a cookie or setting. A session key is cryptographic material for the connection, not a preference.
**Not B:** Switch ownership is an asset record. A session key protects traffic on a link; it does not name who owns the hardware.
**Not D:** Change records track approved firewall edits. A session key encrypts or authenticates session data, not a change log.
