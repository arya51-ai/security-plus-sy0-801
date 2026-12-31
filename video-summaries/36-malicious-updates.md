# Malicious Updates

- **Video:** [Malicious Updates - CompTIA Security+ SY0-801 V8 - 2.4](https://www.youtube.com/watch?v=ZYmw4LZEnNg)
- **Channel:** Professor Messer
- **Domain / objective:** 2.0 Threats, Vulnerabilities, and Attacks / 2.4
- **Tied notes:**
  - [Malicious Updates](../study-notes/02-threats-vulnerabilities-and-attacks/vulnerabilities/malicious-updates.md)
  - [Vulnerabilities and Attack Surfaces](../study-notes/02-threats-vulnerabilities-and-attacks/vulnerabilities-and-attack-surfaces.md)
- **Practice:** [Malicious update questions](../practice-questions/36-malicious-updates.md)

## What the video covers

Keeping systems on the latest version and patches is still required, because attackers hunt unpatched flaws. The update process itself has security concerns. Manufacturers install updates in different ways, and some processes are more secure than others.

Before any change, including a security patch, take a backup so the system can be restored if the upgrade fails. Install from a trusted source. An executable from a random website that claims to be a patch is not the same as a patch from the manufacturer. In-app update prompts, such as an older Chrome "update" button, still depend on trust.

When installing original software or a patch, you have to trust that the software is not malicious and comes from a trusted source. You do not inspect every byte of the executable; downloading from the manufacturer is treated as about as trustworthy as that kind of patch gets.

Get patches and software from the source. Do not trust a third party to supply an update, patch, or software package. Connect to the developer's or manufacturer's site, and take time to confirm the site is genuine.

Modern OS updates are digitally signed. If the signature check fails, a message appears and the patch is blocked. Do not turn that digital-signature feature off; it helps separate a legitimate patch from a malicious one.

In-app updates are among the easiest: the app announces a new version, downloads, installs, and restarts. That path is relatively trustworthy because the application's own code finds, downloads, and installs the patch from the developer.

Manufacturer origin, in-app delivery, and passing digital signatures still do not guarantee a trustworthy install. **SolarWinds Orion, December 2020:** attackers accessed SolarWinds' development system and inserted their own code before the application was compiled. After compile, digital signatures were created, and the malicious build went out as an update. The update system that was supposed to install a security patch installed the malware. The update channel distributed the malware to every SolarWinds Orion customer. It landed on some of the largest networks and gave attackers access to hundreds of U.S. government agencies and many companies.

Test patches, monitor the system after install, and keep a good backup in case something unexpected is installed.

## Exam traps

- Updating is still required; the update channel is also an attack surface.
- Third-party "patch" downloads are not equivalent to the manufacturer.
- Digital signature checks should stay enabled.
- Passing signatures and in-app delivery can still ship malware if the vendor build system was compromised (SolarWinds Orion, December 2020).
- Backup, test, and monitor after install.
