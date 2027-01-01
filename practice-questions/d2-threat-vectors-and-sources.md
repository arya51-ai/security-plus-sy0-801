# Practice: Threat Vectors and Sources

[Study note](../study-notes/02-threats-vulnerabilities-and-attacks/threat-vectors-and-sources.md) · [CompTIA objectives](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [Transcript 20](../video-summaries/transcripts/20-message-threat-vectors-comptia-security-sy0-801-v8-2-3.txt) · [Transcript 21](../video-summaries/transcripts/21-image-threat-vectors-comptia-security-sy0-801-v8-2-3.txt) · [Transcript 22](../video-summaries/transcripts/22-attachment-threat-vectors-comptia-security-sy0-801-v8-2-3.txt) · [Transcript 25](../video-summaries/transcripts/25-remote-access-threat-vectors-comptia-security-sy0-801-v8-2-3.txt) · [Transcript 27](../video-summaries/transcripts/27-supply-chain-threat-vectors-comptia-security-sy0-801-v8-2-3.txt) · [Transcript 31](../video-summaries/transcripts/31-operational-technology-threat-vectors-comptia-security-sy0-801-v8-2-3.txt)

## 1
A project chat delivers a PDF containing a QR code. The analyst is classifying the initial delivery channel. Which category fits?
- A. Image-based
- B. Attachment-based
- C. Message-based
- D. Signal-based

**Answer:** C
**Explanation:** The chat carried the message. The PDF and the QR code describe other layers of the same event.
**Not A:** Image-based describes the QR code as a visual carrier. The question asks for the initial delivery channel, which was chat.
**Not B:** Attachment-based describes the PDF file. The chat delivered that file; the file is a later layer.
**Not D:** Signal-based vectors use radio such as Wi-Fi, Bluetooth, or NFC. A project chat is a messaging channel.

## 2
A printed brochure shows a QR code for donations. Which category describes how the brochure carries the payment destination?
- A. Attachment-based
- B. Image-based
- C. Message-based
- D. Signal-based

**Answer:** B
**Explanation:** A printed QR code represents information visually. No electronic attachment or removable storage is needed to describe it.
**Not A:** Attachment-based vectors carry a file such as a PDF or office document. This brochure is printed paper with a graphic.
**Not C:** Message-based vectors use email, SMS, or chat. The payment destination is printed on the brochure.
**Not D:** Signal-based vectors use radio links. A printed QR code is visual, not a wireless signal.

## 3
Several customers experience disruptions linked to the same company that administers their IT environments. Which relationship explains the shared exposure?
- A. A managed service provider in the supply chain
- B. A logistics provider delivering workstation hardware
- C. A SaaS provider hosting a single payroll application
- D. An equipment manufacturer supplying network switches

**Answer:** A
**Explanation:** An MSP performs administration for clients. That shared supplier can create a common dependency across otherwise separate environments.
**Not B:** A logistics provider moves hardware. One company administers the customers' IT environments.
**Not C:** A SaaS payroll host is one application. The shared company administers whole environments, which is MSP work.
**Not D:** A switch manufacturer supplies equipment. Administering customer environments is a managed-service relationship.

## 4
A factory controller regulates conveyor speed. A maintenance policy must address the safety consequences of an unexpected stop. Which asset category best explains that priority?
- A. A network infrastructure device
- B. An office IoT camera
- C. An employee workstation
- D. Operational technology

**Answer:** D
**Explanation:** The controller directs a physical process. The operational purpose and safety impact are the decisive clues.
**Not A:** Network infrastructure moves traffic between systems. This controller sets conveyor speed on the factory floor.
**Not B:** An office IoT camera records video. It does not regulate a physical production process.
**Not C:** A workstation is a user computer. This asset is a factory controller for conveyor speed.

## 5
A remote employee uses an encrypted VPN and then interacts with a workstation's graphical desktop. Which component supplies screen and keyboard interaction?
- A. The VPN concentrator
- B. The device certificate
- C. The remote desktop service
- D. The network session key

**Answer:** C
**Explanation:** The desktop service handles interactive display and input. The VPN supplies the protected network connection.
**Not A:** A VPN concentrator terminates the encrypted tunnel. It does not draw the remote screen or take keyboard input.
**Not B:** A device certificate can prove a trusted endpoint. It does not provide the graphical desktop session.
**Not D:** A session key protects communication in transit. Screen and keyboard control come from the desktop service.

## 6
An intruder uses only PowerShell and other tools already installed on a server. What is this technique called?
- A. Living off the land
- B. Watering hole attack
- C. Supply chain compromise
- D. Session hijacking

**Answer:** A
**Explanation:** Living off the land misuses legitimate tools, so there may be no malicious file to find.
**Not B:** A watering hole waits at a site a target group already visits. This intruder used tools already on the server.
**Not C:** Supply chain compromise arrives through a vendor, update, or provider. The tools here were already installed.
**Not D:** Session hijacking takes over an authenticated session. Using built-in admin tools is a different technique.

## 7
A page shows a CAPTCHA that asks the visitor to press keys and paste a command into their computer. What should the visitor do?
- A. Finish it to prove they are human
- B. Close the page and report it
- C. Retry it in a private window
- D. Paste it into a text editor first

**Answer:** B
**Explanation:** A real CAPTCHA never needs commands run on your computer. This is an image-based lure.
**Not A:** A real CAPTCHA checks that a person is present. It does not ask you to run a pasted command.
**Not C:** A private window does not make a command-running CAPTCHA safe. Close the page and report it.
**Not D:** Pasting into an editor still prepares a command the page asked you to run. Do not follow that instruction.
