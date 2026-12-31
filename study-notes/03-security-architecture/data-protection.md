# Data Protection

**Domain:** 3.0 Security Architecture (19%)
**Objective:** 3.3 Summarize concepts and strategies used to protect data

One prescription can be a row in a database, a PDF on a laptop and a message traveling to a pharmacy. The information is still sensitive. Its format, location and state determine which safeguards are useful.

## Data types and data states

**Structured data** follows a predefined schema, such as appointment rows with date, patient ID and room number. **Unstructured data** lacks that fixed field layout: a dictated note, photograph or free-text letter. A structured record can contain unstructured text. Removing the patient ID column may leave a full name in the comments.

| State | Follow one document | Protect it here |
| --- | --- | --- |
| Data at rest | Saved on a laptop, server or backup | Storage encryption, access restrictions, retention and protected copies |
| Data in transit | Moving from server to laptop | Authenticated, protected communication between the relevant endpoints |
| Data in use | Open in a viewer or being processed in memory | Application permissions, limited display and export, managed endpoints |

Disk encryption helps protect a lost, locked device. Once an authorized user opens a document, the viewer can display it. Limit what the application returns and what the user can do with the result. A downloaded copy starts a new at-rest problem.

## Data classifications: ask what harm matters

Organizations set their own handling rules. Here is a typical business interpretation, not a universal ranking:

- **Public:** approved for release. A public evacuation map still requires integrity and availability.
- **Sensitive:** disclosure could harm a person or organization. Examples include personnel information and private correspondence.
- **Confidential:** limited to authorized recipients, such as the team negotiating a contract.
- **Restricted:** often the tightest business access group, such as the small team handling an unreleased design. Use the policy in the question.
- **Critical:** losing access to the data or its correctness could stop an essential function. Criticality can overlap any disclosure classification.

For U.S. national security information, Executive Order 13526 uses specific disclosure thresholds: **Confidential** means expected damage to national security, **Secret** means serious damage and **Top Secret** means exceptionally grave damage. Do not place a company's “Restricted” above or below those levels without an explicit mapping.

## Methods used to secure data: what should remain?

| Method | What it changes | Recognition cue |
| --- | --- | --- |
| Masking | Conceals all or part of a value. Dynamic masking changes the displayed result without changing the underlying record. | “Show only the final four digits.” |
| Filtering | Omits disallowed records or fields from the result. | “Return only patients assigned to this clinic.” |
| Tokenization | Substitutes a surrogate for a sensitive value. An authorized service may support re-linking, depending on the design. | “The billing app keeps a reference instead of the account number.” |
| Encryption | Protects readable content as ciphertext, recoverable with the appropriate key. | “Authorized recipients must recover the original document.” |
| Hashing | Produces a digest for comparison against a trusted reference. | “Check whether this export changed.” No original document is recovered from the digest. |
| Data transpose | Rearranges existing values or their positions. Swapping values among similar records is one example. | “Preserve the column total while changing the row associations.” |
| Deidentification | Reduces the ability to link data to individuals by removing, suppressing or generalizing identifying details. | “Release useful statistics without singling out patients.” |
| Obfuscation | Makes meaning less obvious without necessarily providing strong confidentiality. | “Make this representation harder to understand.” |

**Worked comparison:** Three fictional travel expenses are $20, $40 and $90. A transposed test column might read $90, $20 and $40. The total is still $150, but employee-level results are wrong and all original amounts remain. This is useful for some tests, not a privacy guarantee. The objectives list “data transpose” without defining a particular procedure; NIST calls this example *attribute swapping*.

**Research release:** Removing names is a start. A rare age, small town and unusual date may still distinguish one person. Group ages into ranges, generalize locations or suppress small groups, then assess remaining identification risk and usefulness. A reversible study identifier is a pseudonym, not proof of anonymity. Protect the linking information separately.

## Data protection roles: who decides, implements or uses?

Imagine a hospital outsourcing appointment reminders.

| Role | Responsibility in this example |
| --- | --- |
| Data owner | Accountable business lead. Approves permitted uses, classification, access and retention requirements. |
| Data steward | Maintains definitions, quality and consistent application of rules. Resolves which “contact number” field is authoritative. |
| Data custodian | Implements technical safeguards, storage, access permissions, backups and authorized disposal. |
| Data operator | Performs routine work under instructions, such as running the approved reminder export. |
| Data controller | Determines the purposes and means of personal data processing. Here the hospital decides why reminders are sent and what data is used. |
| Data subprocessor | Another processor engaged by the first processor, such as a delivery provider hired by the hospital's reminder vendor to process contact details. |

The reminder vendor working on the hospital's instructions is the **processor**. The hospital employee running the export is not a separate processor simply because the employee touches data. Internal job titles and legal relationships answer different questions.

Memory cue: **owner approves, steward defines, custodian implements, operator performs**. For privacy relationships, trace who decided the purpose and who contracted whom.

## Data handling across the data management life cycle

1. **Creation:** collect only fields required for the purpose. Assign an owner and classify the record. **Marking and labeling** communicate the classification: a marking is human-readable, such as a document header, while a label can be metadata a policy acts on.
2. **Management:** inventory originals and copies, restrict access, protect backups and keep data accurate. Include **endpoints** such as laptops and phones where local copies can persist.
3. **Distribution:** verify recipients, minimize the exported fields and protect the delivery channel. A valid recipient may still be using an ineligible device.
4. **Retention:** keep records for the required period under the applicable schedule. Preserve relevant material under a legal hold even if routine deletion would be due.
5. **Disposal:** once authorized and no hold applies, securely dispose of unnecessary records and manage related copies, archives and backups under their schedules.

**Data location** is where data actually resides. **Data placement** is the deliberate choice of storage or processing site. **Geofencing** uses a geographic boundary to trigger a rule, such as requiring an on-site location before opening a record. It cannot establish where the server's backup resides. Check replicas separately when a residency requirement applies.

## Data compliance: identify the trigger

Use these as scoped examples. A law, industry standard and internal handling policy can apply to the same data.

- **Health data:** the U.S. HIPAA Security Rule requires covered entities and business associates to protect electronic protected health information. A mention of wellness alone does not establish that scope.
- **Personal information:** consider who determines the use, what is necessary, which parties receive it and which privacy obligations apply. Names are not the only identifying details.
- **Financial data and standards:** PCI DSS addresses payment account data and systems affecting the cardholder environment. A balance sheet may be confidential without being payment card data.
- **Child/minor data:** for a U.S. online service covered by COPPA, children are under 13. Check verifiable parental consent before collecting, using or disclosing their personal information, subject to applicable exceptions. Do not generalize that threshold to all countries or minors.
- **Intellectual property and legal data:** restrict valuable nonpublic designs and take reasonable measures to maintain trade secrecy. For records relevant to litigation, preserve the required material and its integrity before routine disposal.

## Exam traps

- Select masking for a partially visible value and filtering for a missing row.
- Hashing checks data against a reference. It does not hide the original file or identify its author by itself.
- A public dataset can be operationally critical. A confidential document can be nonessential during an outage.
- A geofence on the user does not enforce a storage-region restriction.
- A retention period ending does not cancel an active preservation requirement.

Related: [Cloud architecture](cloud.md) · [Identity management](identity-management.md) · [Backups and recovery](resilience-and-recovery.md) · [Practice](../../practice-questions/d3-data-protection.md)

## Sources

- [CompTIA SY0-801 objectives](../../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt), §3.3; [CSF 2.0](../../source-material/text/NIST.CSWP.29_CSF_2.0.txt), ID.AM and PR.DS; [FIPS 199](../../source-material/text/NIST.FIPS.199.txt), §3, public information example.
- [HSM Press terminology excerpts](../../source-material/d3/data-terms.txt), ch. 12, types, commercial classifications, transpose, operator and placement; [Executive Order 13526](../../source-material/d3/classification.txt), §1.2(a).
- [SQL Server dynamic masking](../../source-material/d3/data-mask.txt), Overview; [row-level security](../../source-material/d3/data-access.txt), filter predicates; [Google Cloud pseudonymization](../../source-material/d3/tokenization.txt), token types; [NIST SP 800-188](../../source-material/d3/nist-privacy.txt), §§4.3.3, 5.1 and 5.2.3.
- Messer transcripts: [Encryption](../../video-summaries/transcripts/12-encrypting-data-comptia-security-sy0-801-v8-1-3.txt), data protection; [Hashing](../../video-summaries/transcripts/14-hashing-and-digital-signatures-comptia-security-sy0-801-v8-1-3.txt), file comparison; [Obfuscation](../../video-summaries/transcripts/15-obfuscation-comptia-security-sy0-801-v8-1-3.txt), opening definition.
- [UK government data ownership model](../../source-material/d3/owners.txt), §6; [ICO](../../source-material/d3/privacy-roles.txt), controller, processor and sub-processor definitions.
- [NIST SP 800-53r5](../../source-material/d3/nist-controls.txt), AC-16, MP-3, SA-9 and SI-12; [NIST SP 800-144](../../source-material/d3/nist-public-cloud.txt), Data Location; [Android geofencing](../../source-material/d3/geofence.txt), boundaries and events; [NIST SP 800-209](../../source-material/d3/nist-storage.txt), §4.2.1.
- [45 CFR §164.306(a)](../../source-material/d3/hipaa.txt), HIPAA; [PCI DSS](../../source-material/d3/cards.txt), Intended Audience; COPPA [16 CFR §312.2](../../source-material/d3/coppa.txt) and [§312.5](../../source-material/d3/coppa-consent.txt).
- [18 USC §1839(3)](../../source-material/d3/trade-secret.txt), trade secrets; [Federal Rule of Civil Procedure 37(e)](../../source-material/d3/legal-hold.txt), preservation; [S3 Object Lock](../../source-material/d3/immutable.txt), retention periods and legal holds.
