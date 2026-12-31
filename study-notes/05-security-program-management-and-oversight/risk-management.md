# Risk Management

**Domain:** 5.0 Security Program Management and Oversight (14%)
**Objective:** 5.2 Explain the impact of risk management processes on the security of the organization

**Risk** combines the likelihood of an event with the impact if it occurs. “Power failure” names an event. “A power failure at the only refrigerated depot could spoil inventory and delay deliveries” tells a decision maker what is at stake.

## Build a risk register entry

1. **Identify assets and stakeholders.** Include business services, people, records, equipment and dependencies. The warehouse manager knows the inventory; facilities knows the power arrangements. Name a risk owner with responsibility to coordinate the response and escalate decisions beyond their authority.
2. **Analyze the scenario.** Record the cause, conditions that allow harm, existing mitigations and likely consequences. Include secondary effects such as missed orders. Estimate likelihood over an explicit period and impact per event. Verify whether existing controls actually work.
3. **Score and categorize.** Use the organization's consistent scale and thresholds. For example, a local matrix might rate “possible × severe” as high. Record “operations / availability” as the category and “high” as the priority. Other matrices can give different ratings.
4. **Choose and assign treatment.** Specify what will change, who will deliver it, the due date and what risk should remain. The person maintaining a generator need not have authority to accept a loss.
5. **Communicate and review.** Share urgent exposures with responsible management. Revisit the entry at the agreed interval and after changes, incidents or new evidence. Update the estimate, decision, status and next review date.

A **risk register** is the living record of these decisions. Example: `R-17 | depot outage | operations | high | owner: logistics director | current: temperature alarm | action: backup power, facilities, 30 June | review after acceptance check`. An alarm can shorten the response time without preventing an outage.

## Pick the right kind of analysis

- **Qualitative:** defined descriptions such as unlikely, likely, moderate or severe. Useful for ranking when reliable loss data are scarce.
- **Quantitative:** meaningful units such as dollars per incident and events per year. Useful for comparing costs. State assumptions and uncertainty.
- **Semi-quantitative:** numbers stand for ordered categories. A 4 on a 1–5 severity scale does not automatically mean twice the loss of a 2.

## Loss math: keep the units

In the simple asset-loss model, **asset value (AV)** is the amount exposed. The **exposure factor (EF)** is the fraction lost **if** the event occurs. It is not the probability of the event.

- **Single loss expectancy (SLE)** = AV × EF, in dollars per event. If the question supplies the loss per incident directly, that is already SLE.
- **Annualized rate of occurrence (ARO)** = expected events per year. Once every five years averages 0.2 per year. Quarterly averages 4 per year. A rate can exceed 1; a probability cannot.
- **Annualized loss expectancy (ALE)** = SLE × ARO, in dollars per year. This is a long-run expectation, not a ceiling or a prediction for next year.

### Example 1: partial loss and infrequent events

Inventory is worth $200,000. Each outage spoils 30% on average. One outage is expected every four years.

1. SLE = $200,000 × 0.30 = **$60,000 per outage**.
2. ARO = 1 ÷ 4 = **0.25 outages per year**.
3. ALE = $60,000 × 0.25 = **$15,000 per year**.

Backup power lowers spoilage to 6% without changing the utility's outage rate. New SLE = $12,000; new ALE = $3,000. Expected reduction = $12,000 per year. At an annual cost of $8,000, the simple net expected benefit is **$4,000 per year**. Don't subtract the control cost from residual ALE: one is a planned expense, the other an expected loss.

### Example 2: repeated losses

Rescheduling a delivery costs $900. Two disruptions per quarter means 8 per year. ALE = $900 × 8 = **$7,200**. If the annual loss estimate is $7,200 and SLE is $900, divide ALE by SLE to recover the ARO of 8.

## Choose a treatment

- **Avoid:** discontinue the activity creating this exposure, for example stop stocking perishables at that site.
- **Transfer:** shift specified financial consequences through insurance or contract. Coverage limits, exclusions and operational disruption can leave exposure with the organization.
- **Mitigate:** reduce likelihood or impact. Backup power reduces the amount spoiled. Recalculate what remains.
- **Accept:** an authorized decision maker knowingly retains the exposure. Document why, conditions and review date. Ignoring an unowned risk is not a decision.

## Business limits

**Risk appetite** expresses how much and what kind of risk leadership is willing to pursue or retain. **Tolerance** translates that direction into boundaries, such as a maximum service interruption. **Residual risk** is what remains after controls or treatment. If it exceeds tolerance, bring alternatives to the authorized decision maker. Acceptance cannot waive a statutory duty.

A **business impact analysis (BIA)** asks which operations are critical, what they depend on and how consequences grow with disruption. If two hours without cooling destroys stock but two hours without a reporting dashboard only delays a meeting, prioritize cooling. Risk assessment also asks how likely each scenario is. Legal, regulatory, safety and contractual duties can outweigh an attractive dollar calculation.

## Exam traps

- Convert percentages to fractions and all frequencies to years first. Do not multiply by the number of years between events.
- If controls are already reflected in a loss estimate, counting their reduction again understates risk.
- Neither a low ALE nor insurance guarantees an organization can absorb a single large loss.

**Memory hook:** One hit = SLE. Hits per year = ARO. Yearly loss = ALE.

Related: [Continuity plans](governance-risk-and-compliance.md) · [Third-party risk](third-party-risk.md) · [Practice](../../practice-questions/d5-risk-management.md)

## Sources

- [CompTIA SY0-801 v2.0, §5.2: risk lifecycle and measures](../../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt)
- [NIST SP 800-30r1, §§2.1–2.3, 3.1–3.4: models, scales, uncertainty and review](../../source-material/text/NIST.SP.800-30r1_Risk_Assessment.txt) · [CSF 2.0, GV.OC-03, GV.RM, GV.RR, GV.OV, ID.RA](../../source-material/text/NIST.CSWP.29_CSF_2.0.txt)
- [NIST IR 8286Ar1, §2.2 and risk detail record: BIA, ownership and loss frequency](../../source-material/d5/risk-register.txt) · [SP 800-34r1, §3.2: BIA](../../source-material/d5/continuity.txt)
- [Zhdanov, NICE workshop, quantitative risk assessment slide: SLE, ARO and ALE equations](../../source-material/d5/loss-formulas.txt) (examples use hypothetical values).
- [NIST IR 8286B, archived 2022 edition, §§2.3.1–2.3.4: treatment examples](../../source-material/d5/responses.txt) · [NIST SP 800-53r5, RA-7: risk response](../../source-material/d5/controls.txt)
