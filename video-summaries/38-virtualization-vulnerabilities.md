# Virtualization Vulnerabilities

- **Video:** [Virtualization Vulnerabilities - CompTIA Security+ SY0-801 V8 - 2.4](https://www.youtube.com/watch?v=Ar3zTLbNj3c)
- **Channel:** Professor Messer
- **Domain / objective:** 2.0 Threats, Vulnerabilities, and Attacks / 2.4
- **Tied notes:**
  - [Virtualization Vulnerabilities](../study-notes/02-threats-vulnerabilities-and-attacks/vulnerabilities/virtualization-vulnerabilities.md)
  - [Vulnerabilities and Attack Surfaces](../study-notes/02-threats-vulnerabilities-and-attacks/vulnerabilities-and-attack-surfaces.md)
- **Practice:** [Virtualization vulnerability questions](../practice-questions/38-virtualization-vulnerabilities.md)

## What the video covers

Virtualization lets you allocate a machine from a cloud console. Hardware and software still exist underneath. Each VM can have different CPU cores and RAM, and each runs an operating system much like a physical device. The same OS security practices still apply: for a Windows VM, stay patched and run antivirus or anti-malware.

The **hypervisor** also receives security patches and must be updated. Unpatched hypervisor flaws can include local privilege escalation, command injection, or information disclosure.

**VM escape:** each VM is supposed to be self-contained, with its own OS and applications. The hypervisor keeps one VM from seeing other VMs on the same host. An attacker who escapes one VM wants data on another VM. An advanced escape can reach every VM on the system and the hypervisor, giving control of the whole VM infrastructure and data that should never have been available.

VM escape is relatively rare. In **December 2025**, researchers found VMware ESXi issues: three separate vulnerabilities used together to escape. The exploit built a link between guest VMs and the hypervisor, then allowed file download, information transfer, shell command execution, and other actions available inside the VM. It was a single toolkit with a multi-stage attack chain, not one exploit against one flaw. The complexity suggested government-funded threat actors with skilled people and resources.

**Resource reuse:** the attacker reaches resources used by a different VM without escaping into that VM. The hypervisor maps physical memory and storage onto VMs and may share those resources. Example: a host with 4 GB of physical RAM runs three VMs each allocated 2 GB, for 6 GB allocated. That is oversubscription: the VMs are not expected to use the full 2 GB at once, often sitting near 1 GB, so RAM and storage can be shared. The hypervisor is supposed to keep each VM's data private. Resource reuse circumvents the hypervisor and reads shared physical memory. If that happens, the hypervisor needs a patch. Staying on the latest hypervisor software matters.

## Exam traps

- Virtual machines still need OS patches and anti-malware; the hypervisor needs patches too.
- VM escape breaks isolation between guests, and advanced escape can include the hypervisor.
- The December 2025 ESXi case chained three vulnerabilities in a multi-stage toolkit.
- Resource reuse reads another VM's shared resources without a full escape.
- Memory oversubscription (4 GB physical, three VMs at 2 GB each) is the sharing example.
- Resource-reuse bugs are fixed by patching the hypervisor.
