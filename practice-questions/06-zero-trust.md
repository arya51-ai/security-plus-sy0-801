# Practice: Zero Trust

## 1
What is the core Zero Trust assumption?
- A. Users inside the firewall stay trusted for the rest of the day
- B. Access needs a policy check; location alone grants no trust
- C. Only physical door and rack controls matter for access
- D. Administrators should keep standing domain-admin rights

**Answer:** B
**Explanation:** Zero Trust evaluates identity, device and context for the requested resource. A fresh interactive prompt is not required for every action.
**Not A:** Being inside the firewall used to imply trust. Zero Trust does not treat network location as permission.
**Not C:** Physical controls are one layer. Zero Trust still evaluates identity, device, and the requested resource.
**Not D:** Standing domain-admin rights violate least privilege. Zero Trust grants access per request and context.

## 2
An IT tech receives admin rights for 30 minutes to fix one PC, then loses those rights. Which principle is this?
- A. Least privilege
- B. Security through obscurity
- C. Key escrow
- D. Fail open

**Answer:** A
**Explanation:** Least privilege means only the access needed for the job, with temporary elevation when admin work is required.
**Not B:** Security through obscurity hides details and hopes attackers miss them. Temporary admin rights are least privilege.
**Not C:** Key escrow stores decryption keys with a custodian. It does not describe timed admin access on one PC.
**Not D:** Fail open allows access when a control fails. This tech received only the rights needed, then lost them.
