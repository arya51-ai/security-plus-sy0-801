# Signal Threat Vectors

- **Video:** [Signal Threat Vectors - CompTIA Security+ SY0-801 V8 - 2.3](https://www.youtube.com/watch?v=MMM9mazuNPg)
- **Channel:** Professor Messer
- **Domain / objective:** 2.0 Threats, Vulnerabilities, and Attacks / 2.3
- **Tied notes:**
  - [Signal Threat Vectors](../study-notes/02-threats-vulnerabilities-and-attacks/vectors/signal-threat-vectors.md)
  - [Threat Vectors and Sources](../study-notes/02-threats-vulnerabilities-and-attacks/threat-vectors-and-sources.md)
- **Practice:** [Signal threat vector questions](../practice-questions/33-signal-threat-vectors.md)

## What the video covers

Most communication now travels over the air instead of only copper or fiber. Anyone who can hear the signal can try to listen, so confidentiality still has to hold if someone taps the medium. 802.11 includes encryption and other security features that continue to be improved.

**Bluetooth** is everywhere: headphones, speakers, phone-to-phone transfer. Attackers watch it because it could open a path into phones. Few Bluetooth vulnerabilities have been found over the years, and current Bluetooth is described as secure and robust, but it still needs watching. Phones and everyday Bluetooth devices are usually not discoverable; discoverable mode is used when first connecting. In a crowded area, a device in that mode may still be found, and attackers want to connect and reach data. Bluetooth uses a range of wireless frequencies, so it can be jammed.

Other radio frequency (RF) uses include Wi-Fi, cellular, RFID, and NFC. Encryption is a fundamental wireless control: captured traffic should look like ciphertext.

**Spoofing** here means standing up an access point that looks like a legitimate AP but is controlled by the attacker. Users connect to it. Wireless encryption does not protect the data after it is decrypted onto the wired side of that fake AP, so applications should encrypt as well. The attacker can also use the wireless network as transport to reach other devices on it.

**NFC** is short-range: store payments, phone-to-phone transfer. An **NFC relay** takes that short-range exchange and sends it over a longer path, potentially anywhere. Malware has been found that turns NFC-only communication into a relay back to the attacker.

**NFC tags** are small and, in the lesson, usually battery powered. A tap can change lighting or temperature, or redirect the phone to a website. A tag the user does not control, including an attacker-owned tag, can send the phone to any site, including one that downloads malicious software.

## Exam traps

- Wireless is a public medium; encryption is the core confidentiality control.
- Discoverable Bluetooth mode is the connection window attackers look for.
- Bluetooth can be jammed because it uses wireless frequencies.
- A spoofed AP decrypts wireless traffic onto the attacker's wired side; app-layer encryption still matters.
- NFC's short range does not stop relay attacks.
- Untrusted NFC tags can redirect a phone to a malicious site.
