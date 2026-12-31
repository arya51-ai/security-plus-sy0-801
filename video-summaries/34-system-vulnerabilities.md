# System Vulnerabilities

- **Video:** [System Vulnerabilities - CompTIA Security+ SY0-801 V8 - 2.4](https://www.youtube.com/watch?v=y49Sx8SFFFc)
- **Channel:** Professor Messer
- **Domain / objective:** 2.0 Threats, Vulnerabilities, and Attacks / 2.4
- **Tied notes:**
  - [System Vulnerabilities](../study-notes/02-threats-vulnerabilities-and-attacks/vulnerabilities/system-vulnerabilities.md)
  - [Vulnerabilities and Attack Surfaces](../study-notes/02-threats-vulnerabilities-and-attacks/vulnerabilities-and-attack-surfaces.md)
- **Practice:** [System vulnerability questions](../practice-questions/34-system-vulnerabilities.md)

## What the video covers

A vulnerability is a weakness in an operating system, system, or service: an unlocked window or open door. Current software likely has vulnerabilities that have not been found yet. When they are found, they get patched and those updates have to be installed.

Categories covered: unsupported operating systems, unpatched systems, unmanaged devices, obsolete systems, open ports, and operating-system vulnerabilities.

**Unsupported** means the manufacturer no longer provides security updates. Attackers who find a flaw will use it rather than announce it. Nothing can stop exploitation with a vendor patch, because the vendor is not tracking, patching, or announcing new issues. Attackers know the software is unsupported, which makes it a larger target. Audits should look for these systems. Finding one is a failed compliance check, and finding one often means more exist, so the audit scope should expand.

**Unpatched** systems miss vendor fixes. Microsoft Patch Tuesday is the second Tuesday of every month. On the second Monday systems may look current; the next day many patches appear. Large organizations may have thousands of systems. Patches should be tested so they do not break running services. One missed device can be the one an attacker finds. Organizations test, prioritize, and usually deploy with automation.

**Unmanaged** devices have no centralized management server, no constant performance monitoring, and no endpoint management agents. Home PCs fit that description. In business, management tools report patch state and installed software. Unmanaged examples: BYOD, IoT devices that cannot take an endpoint agent, third-party systems you cannot install software on, and legacy OS versions with no management software. If a device is unmanaged, you do not know its OS or patches, and you cannot automate patch deployment. Audits plus periodic or ongoing scans are used to find them.

**Obsolete** is worse than unsupported and unmanaged: the system is still on and running, but the vendor is out of business, the software is no longer sold, and it is no longer supported. These machines are often forgotten in a corner of the data center. There is no way to get patches. A business may keep one because no other system can do the task, but there still needs to be a migration plan. Extra controls can include a separate network, a firewall in front of the device, or limited access.

**Ports** here are TCP or UDP software ports tied to services, not physical switch ports. A web server often has 80 and 443 open; SSH uses 22. The port must be open to use the service, and the attacker can use it too. A service flaw or a misconfiguration with no authentication can give access to the device and its data. More services mean more open ports and possibly more firewall rules. An open port by itself is not a vulnerability, but it shows paths into the device. One exploitable service can yield the whole system.

**Operating systems** are a large attack surface because everyone runs one: Windows, Linux, macOS, iOS, Android. Millions of lines of code mean more chances for flaws. After a vulnerability is announced, attackers look for systems that are still susceptible. The May 2026 Patch Tuesday example listed 130 patches: 61 elevation of privilege, 7 security feature bypass, 31 remote code execution, 15 information disclosure, 8 denial of service, and 8 spoofing. Monthly counts vary. Microsoft's update guide is at msrc.microsoft.com/update-guide.

Keeping OS patches current is a race between installing updates and attackers finding unpatched systems. Test patches first. Some patches require a reboot; users should save data. Good backups allow restore if deployment fails.

## Exam traps

- Unsupported = vendor no longer issues security updates; exploitation cannot be stopped with a vendor patch.
- Unpatched is different: a patch exists and was not installed.
- Unmanaged means you cannot see OS or patch state and cannot automate updates.
- Obsolete means the vendor is gone, not merely behind on patches.
- Open ports are required for services; an open port alone is not a vulnerability.
- Patch Tuesday is the second Tuesday; test before wide deploy; one missed host is enough.
