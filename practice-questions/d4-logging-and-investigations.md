# Practice: Logging and Investigations

[Study note](../study-notes/04-security-operations/logging-and-investigations.md) · [CompTIA §4.8](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [NIST SP 800-92](../source-material/d4/nist-92.txt) · [IPFIX records](../source-material/d4/ipfix.txt) · [OpenTelemetry](../source-material/d4/trace.txt) · [Packet analysis](../source-material/d4/capture.txt) · [NIST SP 800-86](../source-material/d4/nist-86.txt) · [NIST SP 800-61r3](../source-material/text/NIST.SP.800-61r3_Incident_Response.txt)

## 1
An identity log records success at 09:15:10-05:00. A service log records a denial at 14:15:12Z on the same date. With synchronized clocks, what is the correct sequence?
- A. The denial occurred five hours after sign-in
- B. Both events occurred at the same instant
- C. The denial occurred two seconds before sign-in
- D. The denial occurred two seconds after sign-in

**Answer:** D
**Explanation:** The negative five-hour offset converts the first timestamp to 14:15:10 UTC. Successful authentication can precede an authorization denial.
**Not A:** The -05:00 offset already accounts for the five-hour gap. After conversion, the denial is two seconds later, not five hours later.
**Not B:** Converted to UTC, sign-in is 14:15:10 and the denial is 14:15:12. The events are two seconds apart, not simultaneous.
**Not C:** The denial stamp is 14:15:12Z. That is two seconds after the converted sign-in time, not before it.

## 2
An analyst sees two identical event IDs from the same source in separate forwarding pipelines. What should happen before reporting the number of distinct events?
- A. Count every forwarded copy as a new occurrence
- B. Combine all events from that hour into one event
- C. Deduplicate matching copies by source identity
- D. Delete one of the original log files

**Answer:** C
**Explanation:** Duplicate forwarding can inflate counts. Preserve originals and use reliable source identifiers to distinguish duplicate copies from separate attempts.
**Not A:** Two pipelines can forward the same event. Counting every copy as a new occurrence inflates the distinct-event total.
**Not B:** Merging a whole hour hides separate attempts. Deduplicate only matching copies of the same source event.
**Not D:** Original logs must stay intact. Deduplicate in the analysis view instead of deleting a source file.

## 3
A flow record shows a client sent 12 MB to a reporting service. What does that record alone establish?
- A. The identity of the person at the keyboard
- B. Successful processing of the upload
- C. Traffic volume for the observed flow
- D. The exact report contents

**Answer:** C
**Explanation:** A flow record can contain measured byte counts. Application outcomes and content require additional evidence.
**Not A:** A flow record names addresses, ports and volume. It does not identify the person who used the client.
**Not B:** Byte counts show that traffic moved. They do not prove the reporting service accepted or processed the upload.
**Not D:** Flow records summarize a conversation. They do not contain the report contents.

## 4
An application accepted a job and assigned trace R19. Several workers handled jobs at the same time. Which evidence best establishes the final outcome for this request?
- A. Worker completion event for trace R19
- B. The latest login by the submitting user
- C. Aggregate CPU usage for the hour
- D. A switch counter for the worker subnet

**Answer:** A
**Explanation:** A shared request identifier connects related work across services. An acceptance event does not guarantee successful completion.
**Not B:** A login shows authentication. It does not show whether this job finished after the workers ran.
**Not C:** Hourly CPU is aggregate load. It cannot isolate the outcome of request R19.
**Not D:** A subnet counter shows traffic volume. It does not record the job result for trace R19.

## 5
A badge reader granted entry under an employee's badge ID, but the employee disputes being present. What is the best independent corroboration when authorized?
- A. The badge owner's current directory membership
- B. Time-aligned footage of that entrance
- C. The total building occupancy dashboard
- D. An application access policy report

**Answer:** B
**Explanation:** Footage can corroborate who entered at the relevant door and time. A badge record identifies the presented badge, not necessarily its holder.
**Not A:** Directory membership shows who owns the badge. It does not show who presented it at the door.
**Not C:** Occupancy totals count people in the building. They do not identify who used that entrance.
**Not D:** An access policy report lists rules. It does not corroborate who entered at that time.

## 6
An auditor needs to know which identity changed the approval limit on an account and what the previous value was. Which source is most direct?
- A. Audit record with actor and prior value
- B. Dashboard showing protocol traffic volume
- C. Snapshot listing devices in inventory
- D. Log of successful authentication events

**Answer:** A
**Explanation:** The administrative audit event describes the change itself. Authentication records show access checks but not necessarily the resulting action.
**Not B:** A volume dashboard shows traffic totals. It does not record who changed a field or the old value.
**Not C:** Inventory lists devices. It does not capture an approval-limit change or the previous setting.
**Not D:** A sign-in log shows authentication. It does not show the resulting administrative action.

## 7
A switch's traffic mirror was overloaded during an outage. A saved capture contains no packets for a disputed transaction. Which conclusion is justified?
- A. Every packet passed through the mirror successfully
- B. The transaction could not have happened
- C. The flow records must be incorrect
- D. The capture may be incomplete

**Answer:** D
**Explanation:** A busy mirror can omit traffic. A gap in the capture does not establish absence of activity.
**Not A:** An overloaded mirror can drop copies. An empty capture does not prove every packet was mirrored.
**Not B:** Missing packets do not prove the transaction never ran. Collection can fail while the activity still occurred.
**Not C:** Flow records are a separate source. A capture gap does not make those records wrong.

## 8
A team converted raw log times to UTC and exported selected fields to a new file. Its digest differs from the protected raw log. What should the reviewer do?
- A. Discard the raw log as harder to read
- B. Verify the raw copy; document the derived export
- C. Treat the changed digest as proof of tampering
- D. Overwrite the original digest with the export digest

**Answer:** B
**Explanation:** Normalization and field selection change the byte representation. Integrity comparisons require equivalent artifacts and a documented transformation history.
**Not A:** The raw log is the protected original. A normalized export is easier to read, but it does not replace that original.
**Not C:** Conversion changes the bytes, so a new digest is expected. That difference is not by itself proof of tampering.
**Not D:** The original digest belongs to the raw log. Replacing it with the export digest hides the transformation.

## 9
A photo file records when and on which device it was taken. What is that information called?
- A. Payload
- B. Ciphertext
- C. Metadata
- D. Baseline

**Answer:** C
**Explanation:** Metadata describes the data. It can support a timeline, though it can also be edited.
**Not A:** Payload is the content being carried. Capture time and device are facts about the photo, not the image bytes themselves.
**Not B:** Ciphertext is encrypted data. The take time and device describe the file; they are not an encrypted form of it.
**Not D:** A baseline is an approved or observed reference state. It is not the capture details stored with a photo.

## 10
Logs from four systems use different field names and time zones. What should happen before they are compared?
- A. Delete the shortest log
- B. Parse and normalize copies
- C. Rewrite the original logs so they match
- D. Keep only the failures

**Answer:** B
**Explanation:** Parsing extracts the fields and normalizing aligns them. Keep the originals unchanged.
**Not A:** Deleting a log loses evidence. Different field names need parsing, not removal of a source.
**Not C:** Keep originals unchanged. Normalize working copies instead of rewriting the source files.
**Not D:** Failures are only part of the record. Comparison still needs parsed and aligned fields from the full set.
