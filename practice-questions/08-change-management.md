# Practice: Change Management

## 1
In a typical change approval process, which group reviews risk and decides whether the proposed infrastructure change may proceed?
- A. Any end user who notices the ticket
- B. The change advisory board
- C. The ISP
- D. The certificate authority

**Answer:** B
**Explanation:** The change advisory board reviews the proposed change in this workflow. The organization’s procedures define the approval authority.
**Not A:** An end user may report a problem. The change advisory board reviews the risk and approves the change.
**Not C:** An ISP provides internet connectivity. It does not approve internal infrastructure changes.
**Not D:** A certificate authority issues digital certificates. Change approval sits with the CAB.

## 2
A change fixed the original bug but created a minor new issue. The owners choose to keep the new version and repair the new issue later. What is that strategy called?
- A. Fail forward
- B. Key escrow
- C. Air gap
- D. Implicit deny

**Answer:** A
**Explanation:** Fail forward means keep the change and plan a later fix instead of rolling back.
**Not B:** Key escrow is custody of decryption keys. Keeping a change and fixing a leftover issue later is fail forward.
**Not C:** An air gap isolates a system from networks. It is not a strategy for handling a leftover defect after a change.
**Not D:** Implicit deny means unmatched traffic is blocked. The owners kept the new version, which is fail forward.
