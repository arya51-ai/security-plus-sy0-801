# IoT Threat Vectors

- **Video:** [IoT Threat Vectors - CompTIA Security+ SY0-801 V8 - 2.3](https://www.youtube.com/watch?v=AJzFzAB6QWc)
- **Channel:** Professor Messer
- **Domain / objective:** 2.0 Threats, Vulnerabilities, and Attacks / 2.3
- **Tied notes:**
  - [IoT Threat Vectors](../study-notes/02-threats-vulnerabilities-and-attacks/vectors/iot-threat-vectors.md)
  - [Threat Vectors and Sources](../study-notes/02-threats-vulnerabilities-and-attacks/threat-vectors-and-sources.md)
- **Practice:** [IoT threat vector questions](../practice-questions/30-iot-threat-vectors.md)

## What the video covers

Internet of Things (IoT) devices are usually purpose-built appliances. They show up in homes and in businesses: HVAC and lighting sensors, home automation, video doorbells, wearables, and facility temperature, lighting, and air-quality controls.

The companies that build these appliances are often strong at the product and weaker at IT security, so extra controls may be needed. Each device has hardware plus software: firmware on the device and often a phone app. Both need to stay secure and may need updates.

Unauthorized access is a core risk. An attacker who logs into cameras can watch the organization. Access to door-lock systems can unlock a door from a phone. Printers have been taken over and made to print constantly, using up resources and creating a denial of service against printing.

Keep devices on the latest code because updates commonly include security patches. A firmware or OS flaw can let an attacker pivot from the IoT device to other systems. Putting IoT devices on a separate VLAN with limited access reduces that impact. Lighting or temperature devices often need little more than a path to the internet.

On install, disable or delete default credentials. Many IoT devices do not encrypt their traffic. A packet capture of traffic in and out of a device can confirm whether it is safe to place on the corporate network.

## Exam traps

- IoT makers are often not IT-security specialists; the deploying organization still owns the risk.
- Firmware and the companion app are both in scope for updates.
- Camera, door-lock, and printer abuse are the named impact examples.
- Segmentation onto a limited VLAN is the pivot-control highlighted here.
- Default credentials must be disabled or deleted.
- Unencrypted IoT traffic is common enough that a packet capture is worth doing.
