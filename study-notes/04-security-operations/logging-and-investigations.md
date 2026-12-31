# Logging and Investigations

**Domain:** 4.0 Security Operations (27%)
**Objective:** 4.8 Use data, artifacts, and sources to support a security investigation

A **log** records events. A **trace** connects the operations that handled one request, often using a shared trace ID and individual spans. An **artifact** is any retained item relevant to the investigation. Start with the question to answer, then select the source closest to that action.

## Find the evidence with the right meaning

| Log or trace type | Typical evidence | Limit |
| --- | --- | --- |
| Logical access and accounting | Account, resource, permitted action, duration or use | A login alone does not prove a file was opened |
| Physical access and accounting | Door, badge ID, time, allowed or denied | A badge event alone does not identify the person who entered |
| Device | Appliance state, interface changes, configuration events | Describes that device's perspective |
| Server | Service start/stop, system errors, resource pressure | A running service need not have completed a transaction |
| Application | Business operation, object ID, result, request or trace ID | A request may be accepted before a later operation fails |
| Authentication | Claimed identity, factor outcome, device and sign-in result | Does not determine subsequent authorization |
| Communication | Message ID, routing, sender, recipient and delivery status | Delivery is not proof of reading |
| Audit | Actor, administrative action, affected object, previous and new state | A recorded change does not show business approval by itself |
| Endpoint | Local process, file activity, device protection events | Coverage depends on the device reporting |
| Network | Source, destination, protocol, traffic volume, firewall decision | An allowed connection does not prove application success |
| Metadata | Event time, collector time, source, identifiers, file size or timestamps | Context about a record is not its full content |

Categories overlap. An endpoint can emit both authentication and audit events. Choose the record that actually contains the disputed fact.

## Select the right level of detail

- **Existing vulnerability scan reports** describe reported conditions at assessment time. They give context, not proof a particular incident occurred.
- **Automated reports** summarize a period. **Dashboards** visualize selected metrics and filters. Check freshness, time range and grouping before relying on totals.
- **NetFlow / Internet Protocol Flow Information Export (IPFIX)** records summarize conversations. A common flow key is source and destination addresses, source and destination ports and transport protocol. Counters can show packets and bytes; available fields depend on export settings.
- **Packet captures** preserve observed packet details and possibly payload bytes. Check the observation point, capture scope and encryption. A flow total cannot identify a document and encrypted traffic is not automatically readable in a capture.
- **Security tools** provide alerts and action outcomes, such as an EDR isolation result or DLP block. **Surveillance footage** can corroborate physical events when authorized, subject to camera coverage, time alignment and retention.

## Log-parsing techniques

1. **Preserve** the original and metadata, protect the reference digest and document collection. Work on a copy. Keep original timestamps even when deriving a common timeline.
2. **Parse** by format. Extract named JSON properties, respect quoting in delimited files and use a documented pattern for free text. Separate malformed records for review instead of silently discarding them.
3. **Normalize** equivalent fields such as `src_ip` and `clientAddress` only when they mean the same thing. Convert explicit offsets to UTC. Distinguish when an event happened from when the collector received it.
4. **Filter, sort and group** by the relevant window and identifiers. Count distinct events; two collectors may forward the same event. Do not merge separate attempts merely because their messages match.
5. **Correlate** with independent sources using stable identifiers, request IDs and time. Check clock drift, missing records, shared addresses and reassignments. Record what is confirmed, what remains possible and the next evidence needed.

## Mini case: did a report leave the service?

Synthetic records for the same day:

```text
09:05:00-05:00 auth    account=evan device=D7 result=success
14:05:03Z      app     account=evan trace=R42 action=export result=queued
14:05:04Z      worker  trace=R42 document=P9 decision=denied reason=policy
14:05:08Z      flow    device=D7 dst=reports.example bytes=8200
```

`09:05:00-05:00` equals `14:05:00Z`. Authentication succeeded. The export was queued, then denied by the worker. Trace `R42` ties those two application events together. The flow confirms traffic, not its contents or a successful export. To establish delivery, seek the final application audit or destination receipt for the document, including any separate attempts.

## Mini case: an impossible entrance

The door log says `10:01 granted`; the camera shows entry at `09:59`. Facilities confirms the camera clock ran two minutes slow. Record the correction on the derived timeline and preserve both originals. HR can confirm staffing, Accounts can reconcile disputed transactions, and Legal can set the authorized scope of footage or message review.

**Memory hook:** Sign-in proves a check, audit shows an action, trace connects steps, flow counts traffic.

## Exam traps

- An absent event can indicate missing coverage, retention expiry or collection failure. It does not prove nothing happened.
- An IP address can be shared or reassigned. Check time-specific identity and device records.
- Comparing the digest of normalized data with a raw log digest compares different bytes. Verify like-for-like copies.
- A memory dump preserves volatile state; a bit-level image preserves storage; a snapshot covers whatever the platform included.

Related: [Digital forensics and system images](digital-forensics.md) · [Alerting and monitoring](alerting-and-monitoring.md) · [Incident response](incident-response.md)

## Sources

- [CompTIA SY0-801 v2.0, §4.8](../../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [NIST SP 800-61r3, DE.CM-01–09, DE.AE-03, RS.AN-06–07](../../source-material/text/NIST.SP.800-61r3_Incident_Response.txt)
- [NIST SP 800-92, log sources, parsing, normalization and time](../../source-material/d4/nist-92.txt) · [OpenTelemetry traces, E1–6](../../source-material/d4/trace.txt) · [Messer 04, accounting](../../video-summaries/transcripts/04-authentication-authorization-and-accounting-comptia-security-sy0-801-v8-1-1.txt)
- [RFC 7011, flow keys and records E1–3](../../source-material/d4/ipfix.txt) · [Wireshark, packet details E1–3](../../source-material/d4/capture.txt) · [NIST SP 800-94, PDF pp. 39–40](../../source-material/d4/nist-94.txt)
- [NIST SP 800-86, PDF pp. 28, 38–39](../../source-material/d4/nist-86.txt) · [Microsoft Hyper-V, E1–2](../../source-material/d4/snapshot.txt) · [Purview legal holds, E3–4](../../source-material/d4/ediscovery.txt)
