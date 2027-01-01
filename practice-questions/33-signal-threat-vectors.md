# Practice: Signal Threat Vectors

[Study note](../study-notes/02-threats-vulnerabilities-and-attacks/vectors/signal-threat-vectors.md) · [CompTIA objectives](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [Transcript 33](../video-summaries/transcripts/33-signal-threat-vectors-comptia-security-sy0-801-v8-2-3.txt)

## 1
A team pairs a headset with a company phone. Which practice best limits unnecessary Bluetooth exposure afterward?
- A. Keep pairing mode active for convenience
- B. Leave pairing mode when setup is complete
- C. Treat every nearby peripheral as approved
- D. Use the device name as independent proof of ownership

**Answer:** B
**Explanation:** Pairing mode is useful during setup. Routine use does not require accepting new devices indefinitely.
**Not A:** Leaving pairing mode on after setup keeps the phone open to new Bluetooth devices. Pairing should end when setup is done.
**Not C:** Nearby peripherals are not automatically trusted. Only expected devices should be approved after pairing.
**Not D:** A Bluetooth name is easy to spoof. The displayed name is not independent proof of who owns the device.

## 2
A traveler is connected to encrypted Wi-Fi. Why should a payroll application still use HTTPS?
- A. HTTPS proves the access point belongs to the venue
- B. Encrypted Wi-Fi automatically authenticates the payroll server
- C. Wi-Fi encryption covers the local link, not the full path
- D. HTTPS guarantees uninterrupted radio service

**Answer:** C
**Explanation:** Wireless encryption protects a particular link. Application-layer protection extends to the remote service.
**Not A:** HTTPS authenticates the website and protects that session. It does not prove the Wi-Fi access point belongs to the venue.
**Not B:** Joining encrypted Wi-Fi does not authenticate the payroll server. The app still needs HTTPS to the remote service.
**Not D:** HTTPS protects the application session. It does not guarantee that the radio link will stay up.

## 3
Which property is characteristic of NFC in contactless payments?
- A. Communication over a very short distance
- B. Guaranteed ownership of the receiving device
- C. Authentication of every web address stored on a tag
- D. Continuous long-distance cellular connectivity

**Answer:** A
**Explanation:** Near-field communication supports close-range exchanges. Range alone does not establish trust.
**Not B:** A short tap does not prove who owns the receiving device. NFC range is not an ownership check.
**Not C:** An NFC tag can store a URL without proving who controls that address. Reading the tag is not web authentication.
**Not D:** Cellular service is long-range radio. NFC is designed for very short-distance exchanges such as a tap.

## 4
An NFC tag presents an unfamiliar payment destination. What should the user do?
- A. Accept it because the phone was close to the tag
- B. Assume that a payment logo identifies the owner
- C. Assume the phone verified the merchant when it read the tag
- D. Verify the destination through a known provider channel

**Answer:** D
**Explanation:** A tag can contain a web address without confirming who controls that address.
**Not A:** Being close enough to read the tag only shows NFC range worked. Proximity does not authenticate the payment destination.
**Not B:** A payment logo can be copied. Branding on the tag or page does not identify the true owner.
**Not C:** Reading a tag decodes its contents. The phone does not verify the merchant just because it scanned the tag.

## 5
Several Bluetooth headsets lose connectivity during radio interference. Which property is directly affected?
- A. Confidentiality
- B. Availability
- C. Non-repudiation
- D. Data integrity

**Answer:** B
**Explanation:** Interference can interrupt a wireless service even when communication is encrypted. The outage alone does not establish deliberate action.
**Not A:** Confidentiality is about keeping data from unauthorized disclosure. Dropped headsets are a service outage, not a leak.
**Not C:** Non-repudiation is proof that a party cannot deny an action. Lost Bluetooth links do not concern that proof.
**Not D:** Integrity is about data staying unaltered. Interference here stopped the connection; it did not show that audio was changed.
