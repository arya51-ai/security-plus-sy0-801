# Practice: Technical Change Management

## 1
An application-control policy blocks a list of known-bad programs and allows everything else. What is that list?
- A. Allow list
- B. Deny list
- C. Certificate revocation list
- D. Risk register

**Answer:** B
**Explanation:** A deny list names what is forbidden. An allow list names the only things permitted.
**Not A:** An allow list names the only programs that may run. This policy blocks known-bad programs and allows the rest.
**Not C:** A certificate revocation list names certificates that should no longer be trusted. It is not an application-control list.
**Not D:** A risk register records identified risks. It does not decide which programs may execute.

## 2
Updating Application Identity requires Cryptographic Services and RPC to be handled first. What change-management issue is this?
- A. Dependencies
- B. Non-repudiation
- C. Salting
- D. Federation

**Answer:** A
**Explanation:** A dependency is a prerequisite that affects the order or scope of work. A required service may only need to be running, not updated.
**Not B:** Non-repudiation is evidence of origin and integrity. The issue here is that other services must be handled first.
**Not C:** Salting adds a unique value to each stored password. It does not describe service order during a change.
**Not D:** Federation lets one identity work across organizations. The blocked update depends on Cryptographic Services and RPC.
