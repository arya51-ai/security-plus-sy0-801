# Practice: Physical Threat Vectors

[Study note](../study-notes/02-threats-vulnerabilities-and-attacks/vectors/physical-threat-vectors.md) · [CompTIA objectives](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [Transcript 32](../video-summaries/transcripts/32-physical-threat-vectors-comptia-security-sy0-801-v8-2-3.txt)

## 1
A facilities team reviews an electronic door that uses a motion sensor for exit. Which requirement should it validate?
- A. All doors use identical release behavior regardless of purpose
- B. A motion signal provides a unique employee identity
- C. Emergency exit is disabled during routine operations
- D. Authorized entry and safe exit both work as intended

**Answer:** D
**Explanation:** Entry authorization and safe egress serve different purposes. The door's configuration must satisfy both.
**Not A:** Doors serve different purposes, so they need not all release the same way. The check is whether this door admits and releases safely.
**Not B:** A motion sensor detects movement, not a named employee. Identity for entry is a separate control from exit sensing.
**Not C:** Disabling emergency exit during routine hours would trap people. Safe egress must remain available.

## 2
A building has a separate room between two doors where entrants are checked before proceeding. What is it called?
- A. Access vestibule
- B. Equipment enclosure
- C. Network segment
- D. Visitor register

**Answer:** A
**Explanation:** A vestibule provides an intermediate space for checking entry. Its effectiveness depends on how people are admitted.
**Not B:** An equipment enclosure protects hardware such as a rack. The room between two checked doors is an access vestibule.
**Not C:** A network segment is a logical or physical network division. It is not a physical waiting room between doors.
**Not D:** A visitor register is a sign-in record. The space where people are checked between doors is the vestibule.

## 3
What should security and facilities teams plan for when emergency door behavior changes during an alarm?
- A. Assume every outside door unlocks at every facility
- B. Prevent evacuation until individual permissions are confirmed
- C. Keep safe evacuation and manage access per site design
- D. Assume ordinary badge records capture every emergency movement

**Answer:** C
**Explanation:** Emergency operation depends on the specific door and safety rules. Life safety must be preserved.
**Not A:** Not every alarm unlocks every exterior door. Emergency behavior depends on the door and the site's safety rules.
**Not B:** Holding people until permissions are checked can block escape. Evacuation safety comes first during an alarm.
**Not D:** Badge logs may miss people who leave through emergency release. Teams cannot assume ordinary records capture every movement.

## 4
A log shows that an employee's access pass was accepted, but the employee reports it missing. What is the strongest supported conclusion?
- A. The named employee definitely entered the room
- B. The pass was accepted; the holder is uncertain
- C. The pass could not have been lost or stolen
- D. The door reader necessarily malfunctioned

**Answer:** B
**Explanation:** A pass record identifies the presented authorization artifact. It does not independently identify the person carrying it.
**Not A:** A pass log shows the card was accepted, not who held it. A missing pass could have been used by someone else.
**Not C:** The employee reported the pass missing, so loss is possible. The log does not prove the card stayed with its owner.
**Not D:** Accepting a valid pass can be normal reader behavior. A successful read does not mean the reader failed.

## 5
A restricted room uses one PIN shared by an entire shift. Which control would most improve individual accountability?
- A. Increase the length of the shared PIN
- B. Change the shared PIN every morning
- C. Move the same keypad to the opposite wall
- D. Issue personal passes and log each entry

**Answer:** D
**Explanation:** A shared value cannot reliably distinguish shift members. Individually assigned passes provide more specific records.
**Not A:** A longer shared PIN is still shared. The log still cannot tell which shift member typed it.
**Not B:** Changing the shared PIN daily still leaves one code for the whole shift. Individual identity remains unclear.
**Not C:** Moving the keypad does not identify who entered. Accountability needs a credential tied to one person.
