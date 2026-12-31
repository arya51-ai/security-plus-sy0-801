# Zero-day Vulnerabilities

- **Video:** [Zero-day Vulnerabilities - CompTIA Security+ SY0-801 V8 - 2.4](https://www.youtube.com/watch?v=PL8598HiNXY)
- **Channel:** Professor Messer
- **Domain / objective:** 2.0 Threats, Vulnerabilities, and Attacks / 2.4
- **Tied notes:**
  - [Zero-day Vulnerabilities](../study-notes/02-threats-vulnerabilities-and-attacks/vulnerabilities/zero-day-vulnerabilities.md)
  - [Vulnerabilities and Attack Surfaces](../study-notes/02-threats-vulnerabilities-and-attacks/vulnerabilities-and-attack-surfaces.md)
- **Practice:** [Zero-day questions](../practice-questions/39-zero-day-vulnerabilities.md)

## What the video covers

Vulnerabilities exist in operating systems and software in use now. They have not all been found. People look for them around the clock. Researchers hope to find a flaw, tell the manufacturer, and get a patch released before anyone else knows the issue exists. Attackers hope to find the same flaws and use them before a patch exists. IT sits in the middle: discovery is needed so issues can be patched, and some flaws will appear with no mitigation available.

When an attacker finds a new vulnerability, they create an **exploit**. Examples: a buffer overflow that yields OS access, or a way to elevate a guest login to administrative access. While the attacker is building that exploit, the manufacturer may have no idea the vulnerability exists. The attacker will not report it, because they want exclusive use.

A **zero-day attack** is an attack that uses a vulnerability for which there is no patch and no mitigation. The vulnerability may not even have been known. Once the exploit is used in the wild, the vulnerability is known, and the race is to create a patch or mitigation before other systems with the same flaw are hit.

Automation and AI have increased how many zero-days are found. Blocking a vulnerability you did not know existed is hard.

Examples from the lesson:

- **March 10, 2026:** Microsoft SQL Server elevation-of-privilege attack, **CVE-2026-21262**. A zero-day patch was released on Patch Tuesday. When the patch appeared, the vulnerability was already being exploited in the wild.
- **April 3, 2026:** Windows local privilege escalation zero-day, released with no disclosure, no CVE, and no patch. The finders published it on GitHub as **Blue Hammer**. A patch was not available until **April 14**.
- **May 2026:** Linux kernel vulnerability with multiple CVEs, named **Dirty Frag**, allowing root privileges on practically any Linux distribution.

Zero-days are treated as a normal part of the security process.

## Exam traps

- Zero-day means no patch and no mitigation; the flaw may have been unknown until exploitation.
- An exploit is the attacker's use of the vulnerability; the manufacturer may still be unaware.
- In-the-wild use starts the race to patch or mitigate.
- SQL Server CVE-2026-21262 already had in-the-wild exploitation when the Patch Tuesday fix shipped.
- Blue Hammer had a gap from April 3 announcement to April 14 patch, with no CVE at release.
- Dirty Frag was a Linux kernel issue affecting practically any distribution, not a Windows-only problem.
