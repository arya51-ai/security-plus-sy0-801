# Asset Management

**Domain:** 4.0 Security Operations (27%)
**Objective:** 4.2 Explain the security implications of proper hardware, software, and data asset management

**Asset management** keeps an accountable record of what the organization depends on, who is responsible and what must happen when it changes hands or leaves service. An inventory is the record; the **life cycle** is the work that keeps it trustworthy.

## Three assets in one laptop

| Asset | Record at minimum for this case | Security question |
| --- | --- | --- |
| Hardware | Asset tag, serial, model, custodian, site, support status | Which physical device is missing? |
| Software and services | Product, deployed version, assigned licenses, supplier, service owner | Who can update it or cancel access? |
| Data | Dataset, owner, classification, locations, copies, retention and disposal requirements | Was customer data on the laptop, in a cloud service, or both? |

**Owner** means accountable for decisions. A **custodian** looks after an asset; a user may simply have it on loan. An employee returning a device does not prove their hosted account closed or that every copy of a file was removed.

## Follow the life cycle

1. **Planning/scoping:** Define the business need, boundaries, classification and dependencies. Include supplier-hosted services and data exports. Prioritize by mission impact: a low-cost controller may support an entire production line.
2. **Acquisition/procurement:** Assess the supplier, authenticity, support period, update arrangements and end-of-service obligations before buying. A discounted device without security support creates replacement or isolation costs immediately.
3. **Assignment/accounting:** Create a unique record, apply an approved configuration and record owner, location and handoff. Tie software and sensitive datasets to the devices or services using them. Document reassignment instead of overwriting the history.
4. **Monitoring/asset tracking:** Reconcile current management records against inventory and purchases. Investigate missing check-ins, duplicate identifiers, unsupported versions and unassigned resources. Record moves, maintenance, changes and exceptions.
5. **Disposal/decommissioning:** Check retention and legal holds first. Transfer required records, withdraw access, retire licenses or subscriptions and handle replicas. Sanitize eligible media, check the result and record final disposition against the asset ID.

## Which disposal outcome?

**Sanitization** makes recovery of target data infeasible to the level required by policy. Choose by sensitivity, media capabilities, destination and whether reuse is necessary.

| Method | Assurance goal | Reuse |
| --- | --- | --- |
| Clear | Protect user-addressable storage against simple, noninvasive recovery | Normally yes |
| Purge | Make recovery infeasible even with advanced laboratory techniques | Possible |
| Destroy | Meet the stronger recovery goal and make the medium unusable for storage | No |

**Verification** asks what the procedure actually did: did the device report errors? **Validation** decides whether that outcome meets the data protection requirement. A rejected result means hold the medium and repeat or escalate under policy. For accepted results, retain the certificate of sanitization with device identity, method, responsible personnel and date.

## Mini case: retired payroll service

The supplier sends a cancellation receipt. The inventory still lists two exported reports, an integration account and a backup under legal hold. The receipt covers billing only. Assign the reports to their data owner, retire unneeded access, confirm supplier disposition and preserve the held backup under restricted access until authorized release. Record the exception and its owner.

**Memory hook:** Buy it, assign it, account for it, retire it. Follow the data after the hardware leaves.

## Exam traps

- A purchase order proves acquisition, not current location, custody or configuration.
- A file deletion or ordinary reset is not evidence that an approved sanitization outcome was achieved.
- End of vendor support changes risk. It does not mean the asset has stopped operating.
- A disposal schedule does not override a preservation hold.

Related: [Vulnerability management](vulnerability-management.md) · [Digital forensics](digital-forensics.md) · [Data protection](../03-security-architecture/data-protection.md)

## Sources

- [CompTIA SY0-801 v2.0, §4.2](../../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [CSF 2.0, ID.AM-01–08, ID.RA-09–10, PR.PS-02–03](../../source-material/text/NIST.CSWP.29_CSF_2.0.txt)
- [NIST SP 800-53r5, CM-8 component inventory](../../source-material/d4/nist-53r5.txt) · [SP 800-61r3, ID.AM-01–04](../../source-material/text/NIST.SP.800-61r3_Incident_Response.txt)
- [NIST SP 800-88r2, §§3.1, 4.5–4.6](../../source-material/d4/nist-88r2.txt) · [Microsoft Purview, E1–4: holds](../../source-material/d4/ediscovery.txt)
- [Messer 34, unsupported systems](../../video-summaries/transcripts/34-system-vulnerabilities-comptia-security-sy0-801-v8-2-4.txt)
