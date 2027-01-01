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
**Not A:** Extra database memory helps a local resource limit. The saturated internet circuit is already full before traffic arrives.
**Not C:** More application servers still sit behind the same full circuit. Added capacity inside the site cannot free that link.
**Not D:** Rate limits on the internal server act after traffic has already filled the circuit. Filter earlier, at the provider.

## 2
One office receives false answers for a domain. Its resolver contains a confirmed fraudulent record and repeatedly returns it while authoritative data remains correct. What is the most specific diagnosis?
- A. DNS cache poisoning
- B. Protocol downgrade
- C. Service overload
- D. Passive sniffing

**Answer:** A
**Explanation:** Repeated use of a stored false record identifies the cache problem. An outage alone would not establish this mechanism.
**Not B:** Protocol downgrade pushes a session onto weaker protection. This case is a stored false DNS answer.
**Not C:** Service overload is an availability problem. The office is getting wrong answers from a poisoned cache.
**Not D:** Passive sniffing observes traffic without changing it. A fraudulent cached record is altered name data.

## 3
A wireless controller reports an employee's unapproved access point. Its advertised identity is accurate, and there is no evidence of interception. Which label is established?
- A. Spoofing
- B. On-path activity
- C. Rogue device
- D. Protocol downgrade

**Answer:** C
**Explanation:** The device is rogue because it lacks authorization. Neither a false identity nor interception is established.
**Not A:** Spoofing means a claimed identity is false. This access point advertised an accurate identity.
**Not B:** On-path activity needs an unauthorized intermediary that can observe or alter traffic. No interception is shown.
**Not D:** Protocol downgrade forces weaker protection than intended. The finding is an unapproved access point.

## 4
An investigation confirms an unauthorized intermediary between two services was changing responses in transit. Which term best describes the intermediary's position?
- A. Passive sniffing
- B. Cache poisoning
- C. Distributed denial of service
- D. On-path attack

**Answer:** D
**Explanation:** An on-path intermediary sits between communicating parties and may alter traffic. Passive observation does not account for modified responses.
**Not A:** Passive sniffing only observes traffic. The intermediary here was changing responses.
**Not B:** Cache poisoning stores a false DNS answer on a resolver. This case is an intermediary altering live responses.
**Not C:** Distributed denial of service floods a service from many hosts. The finding is a positioned intermediary.

## 5
A ticket sale generates a large surge from many networks and the site times out. What is the most defensible initial conclusion?
- A. Overload is established; intent still needs corroboration
- B. The number of networks conclusively proves DDoS
- C. The traffic confirms an unauthorized intermediary
- D. The service must have negotiated weaker encryption

**Answer:** A
**Explanation:** Legitimate demand during a flash crowd can produce symptoms similar to distributed denial of service. Compare expected demand with service and provider evidence.
**Not B:** Many networks can be real buyers during a ticket sale. Volume alone does not prove a distributed attack.
**Not C:** Timeouts show the site could not keep up. They do not show an intermediary sitting on the path.
**Not D:** A timeout is an availability symptom. Nothing here shows weaker encryption was negotiated.

## 6
A review confirms that two current services were pushed below their required TLS version during negotiation. Which policy would directly prevent acceptance of obsolete fallback?
- A. Renew the server certificate more frequently
- B. Enforce the approved minimum protocol version
- C. Enable integrity checking for signed DNS records
- D. Reduce the lifetime of application sessions

**Answer:** B
**Explanation:** Protocol downgrade refers to weaker negotiated protection. Enforcing a minimum blocks obsolete versions independently of network capacity.
**Not A:** A fresh certificate does not set the lowest TLS version a service will accept. The minimum protocol must be enforced.
**Not C:** DNS integrity checks protect name answers. They do not stop a TLS handshake from falling back.
**Not D:** Shorter sessions limit how long a login lasts. They do not block negotiation of an obsolete TLS version.
