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

## 2
An analyst sees two identical event IDs from the same source in separate forwarding pipelines. What should happen before reporting the number of distinct events?
- A. Count every forwarded copy as a new occurrence
- B. Combine all events from that hour into one event
- C. Check source identity and deduplicate matching copies in the analysis view
- D. Delete one of the original log files

**Answer:** C
**Explanation:** Duplicate forwarding can inflate counts. Preserve originals and use reliable source identifiers to distinguish duplicate copies from separate attempts.

## 3
A flow record shows a client sent 12 MB to a reporting service. What does that record alone establish?
- A. The identity of the person at the keyboard
- B. Successful processing of the upload
- C. Traffic volume for the observed flow
- D. The exact report contents

**Answer:** C
**Explanation:** A flow record can contain measured byte counts. Application outcomes and content require additional evidence.

## 4
An application accepted a job and assigned trace R19. Several workers handled jobs at the same time. Which evidence best establishes the final outcome for this request?
- A. The terminal worker event with trace R19
- B. The latest login by the submitting user
- C. Aggregate CPU usage for the hour
- D. A switch counter for the worker subnet

**Answer:** A
**Explanation:** A shared request identifier connects related work across services. An acceptance event does not guarantee successful completion.

## 5
A badge reader granted entry under an employee's badge ID, but the employee disputes being present. What is the best independent corroboration when authorized?
- A. The badge owner's current directory membership
- B. Time-aligned surveillance footage of that entrance
- C. The total building occupancy dashboard
- D. An application access policy report

**Answer:** B
**Explanation:** Footage can corroborate who entered at the relevant door and time. A badge record identifies the presented badge, not necessarily its holder.

## 6
An auditor needs to know which identity changed the approval limit on an account and what the previous value was. Which source is most direct?
- A. An application audit record with actor and before-and-after values
- B. A protocol volume dashboard
- C. A device inventory snapshot
- D. A sign-in success log

**Answer:** A
**Explanation:** The administrative audit event describes the change itself. Authentication records show access checks but not necessarily the resulting action.

## 7
A switch's traffic mirror was overloaded during an outage. A saved capture contains no packets for a disputed transaction. Which conclusion is justified?
- A. Every packet passed through the mirror successfully
- B. The transaction could not have happened
- C. The flow records must be incorrect
- D. The capture may be incomplete and needs comparison with application evidence

**Answer:** D
**Explanation:** A busy mirror can omit traffic. A gap in the capture does not establish absence of activity.

## 8
A team converted raw log times to UTC and exported selected fields to a new file. Its digest differs from the protected raw log. What should the reviewer do?
- A. Discard the raw log because the normalized version is easier to read
- B. Verify the raw copy against the original reference and document the derived export separately
- C. Treat the changed digest as proof of tampering
- D. Overwrite the original digest with the export digest

**Answer:** B
**Explanation:** Normalization and field selection change the byte representation. Integrity comparisons require equivalent artifacts and a documented transformation history.
