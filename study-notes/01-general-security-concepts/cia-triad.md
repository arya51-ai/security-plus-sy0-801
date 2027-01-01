# CIA Triad

**Domain:** 1.0 General Security Concepts (16%)
**Objective:** 1.1
**Source video:** [The CIA Triad](https://www.youtube.com/watch?v=dtxmcv1lBKk)
**Video summary:** [video-summaries/03-cia-triad.md](../../video-summaries/03-cia-triad.md)

A payroll file leaks. A payroll file is changed. A payroll file cannot be opened on payday. Those are three different failures: **confidentiality**, **integrity** and **availability**. Almost every control on this exam protects at least one of them.

You may also see it called the AIC triad, to avoid confusion with the U.S. Central Intelligence Agency.

## Confidentiality
Only authorized people can access the data.
- Shipping staff may see shipping addresses; accounting staff see financial data.
- Controls: encryption in transit and at rest, access controls, MFA.

## Integrity
Protect data from improper modification or destruction. Authorized corrections can preserve integrity.
- Compare a file digest with a trusted reference to check for changes.
- Digital signatures add evidence of origin when verified with an authenticated public key.
- A validated certificate can bind an identity to that key. It does not certify that all content is accurate.
- Non-repudiation lets the recipient present evidence of integrity and origin to another party.

## Availability
Authorized users have timely, reliable access to the information and services they need.
- **Redundancy:** provide a spare component or alternate path.
- **Fault tolerance:** continue operating when a component fails.
- Patching, which improves stability and closes holes that could take systems down

## Exam use
When evaluating a control or policy, ask which CIA goal it supports.

## Worked example: the payroll deadline

Three calls come in before payroll closes. Classify the harm before choosing a control.

- A colleague can read another department's salaries. The figures are correct and online. **Confidentiality** failed; restrict read permissions.
- An import overwrites approved hourly rates. Only payroll staff can read them. **Integrity** failed; compare with the approved version and restore the correct values.
- The records are correct and access rules work, but generating the report takes longer than the payroll window. **Availability** failed; the service was not usable in time.

One event may affect several goals. Deleting the only copy of the payroll file both destroys information and prevents timely access. If asked about the unauthorized change, choose integrity; if asked about missing the deadline, choose availability.

## Exam traps

- Confidentiality asks **who can see it**. Integrity asks **whether it changed improperly**. Availability asks **whether authorized users can use it in time**.
- An encrypted volume can still be unavailable if its recovery key is lost.
- A redundant copy can contain the same incorrect rates. Redundancy alone does not establish integrity.

## Related notes

[Defense in Depth](defense-in-depth.md) · [Hashing](hashing.md) · [Practice questions](../../practice-questions/d1-cia-triad.md)

## Sources

- [CompTIA SY0-801 v2.0, objective 1.1](../../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt)
- [Messer transcript 03: The CIA Triad](../../video-summaries/transcripts/03-the-cia-triad-comptia-security-sy0-801-v8-1-1.txt)
- [Messer transcript 05: Non-repudiation](../../video-summaries/transcripts/05-non-repudiation-comptia-security-sy0-801-v8-1-1.txt)
- [NIST FIPS 199, Security Objectives](../../source-material/text/NIST.FIPS.199.txt)
- [NIST FIPS 186-5, Digital Signature Standard, abstract](../../source-material/d1/nist-fips-186-5.txt)
- [Ubuntu, authenticating an ISO checksum list](../../source-material/d1/ubuntu-image-verification.txt)
