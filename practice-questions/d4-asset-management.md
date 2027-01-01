# Practice: Asset Management

[Study note](../study-notes/04-security-operations/asset-management.md) · [CompTIA §4.2](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [NIST SP 800-88r2](../source-material/d4/nist-88r2.txt) · [NIST SP 800-53r5](../source-material/d4/nist-53r5.txt) · [eDiscovery](../source-material/d4/ediscovery.txt)

## 1
A plant is deciding whether a cheap temperature controller belongs in its highest-priority asset group. Its failure halts the clean room. Which factor matters most?
- A. Purchase order date
- B. Impact on critical operations
- C. Replacement price
- D. Number of assigned user accounts

**Answer:** B
**Explanation:** Mission impact can make an inexpensive component essential. Asset priority is not determined by purchase cost alone.
**Not A:** A purchase date shows when the controller was bought. Priority follows what happens if it fails, not the order date.
**Not C:** A low replacement price does not make the controller unimportant. Clean-room halt is the operational impact that matters.
**Not D:** User-account counts describe who logs in. This controller is critical because its failure stops production.

## 2
Before buying tablets, a school learns that security updates end six months into a planned four-year deployment. Which activity should address that mismatch first?
- A. Assignment of individual device tags
- B. Quarterly custody reconciliation
- C. Procurement review of support terms
- D. End-of-life sanitization

**Answer:** C
**Explanation:** The support gap is known before purchase and affects the whole planned service life. Procurement can resolve it before acceptance.
**Not A:** Device tags identify units after they exist. The support gap should be settled before the school buys the tablets.
**Not B:** Custody reconciliation checks who holds devices already in service. This mismatch is a buying decision, not a later audit.
**Not D:** Sanitization happens at disposal. The school has not purchased the tablets yet.

## 3
A laptop moved between offices twice. Procurement verifies purchase but cannot establish who currently holds it. Which missing record best answers the question?
- A. The deployed software version report
- B. Assignment history for that serial
- C. The supplier security questionnaire
- D. The laptop's original cost center

**Answer:** B
**Explanation:** Assignment records link a specific device to its custodian over time. A purchase record need not reflect later handoffs.
**Not A:** A software version report shows what is installed. It does not name the current custodian after two office moves.
**Not C:** A supplier questionnaire covers vendor practices. It does not record who received the laptop after purchase.
**Not D:** The original cost center shows who paid. Later handoffs can move the laptop without changing that first charge.

## 4
Billing for a retired cloud service has stopped. A retained export is under a legal hold, and a separate integration account remains active. What should the owner do?
- A. Protect the hold, retire unused access, document it
- B. Mark every asset disposed based on the cancellation receipt
- C. Delete the export and close the account together
- D. Leave the entire service and all permissions active

**Answer:** A
**Explanation:** The hold governs the export while unneeded access can be withdrawn independently. Ending billing does not prove data disposition.
**Not B:** A cancellation receipt covers billing only. The held export and leftover account still need disposition decisions.
**Not C:** A legal hold forbids deleting the export. The integration account can be closed without destroying held data.
**Not D:** Ending the service does not require keeping unused permissions. Retire leftover access and protect the held export.

## 5
A reusable drive will leave a controlled site. Policy requires recovery to be infeasible even with advanced laboratory techniques, and the drive supports an approved reuse-preserving method. Which outcome fits?
- A. Ordinary file deletion
- B. Clear
- C. Destroy
- D. Purge

**Answer:** D
**Explanation:** Purge meets the stronger recovery goal while allowing possible reuse. Destruction would conflict with the reuse requirement.
**Not A:** Ordinary deletion removes file pointers. It does not make laboratory recovery infeasible.
**Not B:** Clear protects against simple recovery and usually allows reuse. Policy here requires the stronger laboratory-resistant goal.
**Not C:** Destroy meets the strong recovery goal but makes the medium unusable. The drive must remain reusable.

## 6
A sanitization tool reports completion but lists errors for one device. Which action should precede its release?
- A. Record the lot as successful using the batch completion time
- B. Remove the device record from the tracking system
- C. Return the device to inventory with a new asset tag
- D. Hold the device and validate the result

**Answer:** D
**Explanation:** Completion alone is not acceptance. An unacceptable result requires further approved treatment before release.
**Not A:** A batch completion time does not clear a device that reported errors. That unit needs its own validation.
**Not B:** Removing the record hides the failed unit. Hold it and decide whether the result meets confidentiality needs.
**Not C:** A new asset tag does not fix a failed sanitization. The device stays held until the result is accepted.

## 7
A server is being retired. What should happen before its drives are wiped?
- A. Reassign the server IP address
- B. Check retention and legal holds
- C. Sell the empty rack space
- D. Delete the inventory record first

**Answer:** B
**Explanation:** A legal hold or retention duty overrides the disposal schedule. Check first, sanitize second and record the result.
**Not A:** Reassigning the address is a network change. It does not decide whether the data may be wiped.
**Not C:** Selling rack space is a facilities step. Retention and holds must be checked before the drives are sanitized.
**Not D:** Deleting the inventory record loses accountability. Check holds first, then sanitize and record disposition.
