# Practice: Network Attacks
Sources: [Network Attacks](../study-notes/02-threats-vulnerabilities-and-attacks/network-attacks.md) · [CompTIA 2.5](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [NIST Glossary Network](../source-material/d2/nist-glossary-network.txt) · [NIST WLAN](../source-material/d2/nist-wlan.txt) · [ICANN DNS](../source-material/d2/icann-dns.txt) · [RFC 9325](../source-material/d2/rfc-tls.txt) · [RFC 4732](../source-material/d2/rfc-dos.txt) · [AWS DDoS](../source-material/d2/aws-ddos.txt)

## 1
A service provider confirms a distributed traffic incident has saturated the customer's internet circuit. Which response best addresses that bottleneck?
- A. Increase memory on the database server
- B. Activate provider-side traffic mitigation
- C. Scale out application servers behind the same circuit
- D. Apply rate limits at the internal application server

**Answer:** B
**Explanation:** The circuit is exhausted before requests reach local systems. Provider or edge mitigation can address traffic earlier in the path.

## 2
One office receives false answers for a domain. Its resolver contains a confirmed fraudulent record and repeatedly returns it while authoritative data remains correct. What is the most specific diagnosis?
- A. DNS cache poisoning
- B. Protocol downgrade
- C. Service overload
- D. Passive sniffing

**Answer:** A
**Explanation:** Repeated use of a stored false record identifies the cache problem. An outage alone would not establish this mechanism.

## 3
A wireless controller reports an employee's unapproved access point. Its advertised identity is accurate, and there is no evidence of interception. Which label is established?
- A. Spoofing
- B. On-path activity
- C. Rogue device
- D. Protocol downgrade

**Answer:** C
**Explanation:** The device is rogue because it lacks authorization. Neither a false identity nor interception is established.

## 4
An investigation confirms an unauthorized intermediary between two services was changing responses in transit. Which term best describes the intermediary's position?
- A. Passive sniffing
- B. Cache poisoning
- C. Distributed denial of service
- D. On-path attack

**Answer:** D
**Explanation:** An on-path intermediary sits between communicating parties and may alter traffic. Passive observation does not account for modified responses.

## 5
A ticket sale generates a large surge from many networks and the site times out. What is the most defensible initial conclusion?
- A. Overload is established, but malicious intent needs corroboration
- B. The number of networks conclusively proves DDoS
- C. The traffic confirms an unauthorized intermediary
- D. The service must have negotiated weaker encryption

**Answer:** A
**Explanation:** Legitimate demand during a flash crowd can produce symptoms similar to distributed denial of service. Compare expected demand with service and provider evidence.

## 6
A review confirms that two current services were pushed below their required TLS version during negotiation. Which policy would directly prevent acceptance of obsolete fallback?
- A. Renew the server certificate more frequently
- B. Enforce the approved minimum protocol version
- C. Enable integrity checking for signed DNS records
- D. Reduce the lifetime of application sessions

**Answer:** B
**Explanation:** Protocol downgrade refers to weaker negotiated protection. Enforcing a minimum blocks obsolete versions independently of network capacity.
