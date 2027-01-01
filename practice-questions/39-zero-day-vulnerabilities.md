# Practice: Zero-day Vulnerabilities

[Study note](../study-notes/02-threats-vulnerabilities-and-attacks/vulnerabilities/zero-day-vulnerabilities.md) · [CompTIA objectives](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [Transcript 39](../video-summaries/transcripts/39-zero-day-vulnerabilities-comptia-security-sy0-801-v8-2-4.txt) · [NIST SP 800-40 Rev. 4](../source-material/d4/nist-40r4.txt) · [CISA KEV](../source-material/d4/kev.txt)

## 1
A previously unknown defect was used in real incidents before a corrective patch existed. Which term fits that timing?
- A. Delayed installation of an older available patch
- B. Planned product retirement
- C. Zero-day attack
- D. Routine software maintenance

**Answer:** C
**Explanation:** The incident preceded an available corrective fix. A temporary mitigation may still be possible.
**Not A:** A delayed install means a fix already existed and was not applied. Here the defect was used before any corrective patch existed.
**Not B:** Product retirement is a planned end of a release. The timing described is exploitation before a patch, not retirement.
**Not D:** Routine maintenance is scheduled upkeep. Real incidents before a patch existed are a zero-day attack, not ordinary maintenance.

## 2
A supplier releases a fix today and confirms incidents occurred last week. Which fact establishes that use preceded the fix?
- A. Incident dates fall before the patch release
- B. The advisory contains a CVE identifier
- C. The affected application is widely installed
- D. The issue received a high severity score

**Answer:** A
**Explanation:** Chronology establishes the timing. Neither a severity rating nor an identifier tells you when incidents occurred.
**Not B:** A CVE identifier tracks the issue. It does not show whether incidents happened before the patch.
**Not C:** Wide installation shows exposure. It does not establish that use occurred before the fix.
**Not D:** A high severity score rates impact. It does not record when incidents occurred relative to the patch.

## 3
A vendor publishes a temporary configuration measure while preparing a patch. How should the team classify that measure?
- A. A verified permanent software correction
- B. Proof that the product is obsolete
- C. Confirmation that no systems were affected
- D. An interim mitigation

**Answer:** D
**Explanation:** A workaround may reduce exposure before a patch is available. Track it separately from the eventual corrective update.
**Not A:** A temporary configuration change is not the finished software fix. The patch is still being prepared.
**Not B:** A vendor workaround does not mean the product is obsolete. It is a stopgap while a patch is prepared.
**Not C:** Publishing a mitigation does not prove systems were untouched. It is a way to reduce exposure, not a clean bill of health.

## 4
A supported system lacks an applicable update that has been available for six months. Which description is established by this fact?
- A. Unsupported
- B. Unpatched
- C. Unmanaged
- D. A confirmed zero-day incident

**Answer:** B
**Explanation:** An applicable fix is available but not installed. No evidence establishes that the issue was used before patch release.
**Not A:** Unsupported means the vendor no longer provides fixes. This system is supported, and a fix has existed for six months.
**Not C:** Unmanaged means oversight is missing. The facts show a known available update was not installed, which is unpatched.
**Not D:** A zero-day incident would mean use before a patch existed. Here the patch has been available for six months.

## 5
A published issue appears in CISA's Known Exploited Vulnerabilities catalog. What should that information contribute?
- A. Proof of compromise on the organization's own systems
- B. Confirmation that no fix exists
- C. Evidence of real-world use, to weigh with local exposure
- D. A substitute for checking installed product versions

**Answer:** C
**Explanation:** The catalog documents known exploitation. Local inventory and business impact still matter when prioritizing action.
**Not A:** KEV listing shows the issue has been exploited somewhere. It does not prove this organization's systems were compromised.
**Not B:** Catalog membership is about known exploitation, not patch absence. A listed issue may already have a fix.
**Not D:** Local versions still have to be checked. The catalog does not replace inventory of what is installed.
