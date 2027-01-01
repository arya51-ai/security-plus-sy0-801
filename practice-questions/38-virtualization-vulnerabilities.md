# Practice: Virtualization Vulnerabilities

[Study note](../study-notes/02-threats-vulnerabilities-and-attacks/vulnerabilities/virtualization-vulnerabilities.md) · [CompTIA objectives](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [Transcript 38](../video-summaries/transcripts/38-virtualization-vulnerabilities-comptia-security-sy0-801-v8-2-4.txt) · [NIST SP 800-40 Rev. 4](../source-material/d4/nist-40r4.txt)

## 1
A guest operating system is current but its hypervisor is missing an applicable security update. Which action addresses the remaining gap?
- A. Reinstall the current guest update
- B. Plan and verify the hypervisor update
- C. Increase the guest's virtual memory
- D. Restart the guest to refresh its virtual hardware

**Answer:** B
**Explanation:** The hypervisor has its own update lifecycle. Patching a guest does not patch the platform.
**Not A:** The guest is already current. Reinstalling that guest update does not patch the missing hypervisor fix.
**Not C:** More virtual memory changes capacity. It does not close a missing hypervisor security update.
**Not D:** Restarting the guest refreshes that VM. The hypervisor still needs its own planned and verified update.

## 2
An authorized incident report confirms that a VM's execution boundary failed and activity extended into the host. Which category fits?
- A. VM escape
- B. Expected memory overcommitment
- C. Normal guest scheduling
- D. An expired application session

**Answer:** A
**Explanation:** The defining evidence is a broken isolation boundary between guest and host.
**Not B:** Overcommitment assigns more virtual memory than the host physically has. That is capacity planning, not a failed guest boundary.
**Not C:** Guest scheduling is the hypervisor sharing CPU time. Activity leaving the VM into the host is an isolation failure.
**Not D:** An expired session ends an application login. It does not describe a VM boundary failing into the host.

## 3
A platform advisory affects the hypervisor shared by several guests. What should the administrator assess first?
- A. Whether each guest has received its operating system updates
- B. Whether all guests have identical memory allocations
- C. Which hosts run that release and which guests depend on them
- D. Whether every guest runs the same application

**Answer:** C
**Explanation:** A shared platform issue calls for checking the affected host versions and dependencies. It does not establish that every guest suffered harm.
**Not A:** Guest OS updates do not patch the hypervisor. First find which hosts run the affected release and which guests sit on them.
**Not B:** Matching memory sizes do not show exposure. The advisory is about the shared hypervisor version.
**Not D:** Guests can run different apps and still share one hypervisor. Application sameness is not the first scope check.

## 4
A reassigned memory region contains data from its previous guest, with no evidence of guest control over the host. What best describes the failure?
- A. Normal memory allocation
- B. A confirmed VM escape
- C. Routine guest patching
- D. Improper resource reuse

**Answer:** D
**Explanation:** Residual data exposed during reassignment points to a resource reuse problem. Host control is not required for this classification.
**Not A:** Normal allocation should not hand a new guest leftover data from the previous one. Residual data means reuse was handled badly.
**Not B:** VM escape needs evidence that the guest boundary failed and activity reached the host. This report shows leftover data, not host control.
**Not C:** Guest patching updates software inside a VM. Leftover memory contents are a reuse failure, not a patch event.

## 5
Three guests are each assigned 2 GB on a host with 4 GB of physical memory. What does that arithmetic establish?
- A. Confirmed disclosure between guests
- B. Memory overcommitment
- C. Unauthorized host control
- D. A failed hypervisor update

**Answer:** B
**Explanation:** The guests have 6 GB assigned against 4 GB of physical memory. This alone does not show a privacy failure.
**Not A:** Assigning 6 GB on a 4 GB host is overcommitment. The numbers alone do not show that one guest saw another's data.
**Not C:** Overcommitment is a capacity choice. It is not evidence that a guest gained unauthorized control of the host.
**Not D:** The arithmetic says nothing about patch status. A failed hypervisor update would need separate maintenance evidence.
