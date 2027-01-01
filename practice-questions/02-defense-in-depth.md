# Practice: Defense in Depth

## 1
A server cannot be patched until Sunday. What is the defense-in-depth response until then?
- A. Disable all logging so attackers cannot see the server
- B. Add a firewall rule that blocks outside access until Sunday
- C. Give every user administrator rights on the server
- D. Remove the server from inventory so it is no longer tracked

**Answer:** B
**Explanation:** Defense in depth layers controls. A firewall can shield an unpatched server until the patch is applied.
**Not A:** Logging helps detect and investigate attacks. Turning it off removes a layer instead of adding one until Sunday.
**Not C:** Administrator rights expand access. Defense in depth limits exposure; it does not grant everyone full control of the server.
**Not D:** Removing the server from inventory hides the asset. The unpatched host is still reachable and still needs another control.

## 2
Why is physical security emphasized in a defense-in-depth design?
- A. Physical controls replace the need for encryption, hashing, and MFA
- B. Physical access can expose hardware even if network controls work
- C. Cameras provide non-repudiation for email and signed files
- D. Locked racks make hashing and disk encryption unnecessary

**Answer:** B
**Explanation:** Doors, fences and locked racks restrict access to hardware. Encryption adds another layer for stored data.
**Not A:** Physical controls and encryption are different layers. A locked rack does not make encryption unnecessary if a disk is removed.
**Not C:** Cameras can record who entered a room. They do not prove who signed an email or a file.
**Not D:** Locked racks restrict physical access. Hashing still checks whether a file changed, and encryption still protects a stolen disk.
