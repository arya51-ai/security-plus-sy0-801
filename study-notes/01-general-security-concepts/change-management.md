# Change Management

**Domain:** 1.0 General Security Concepts (16%)
**Objective:** 1.2
**Source videos:**
- [Change Management](https://www.youtube.com/watch?v=ZVpqdcbDC0Y)
- [Technical Change Management](https://www.youtube.com/watch?v=xTfMWuvoRCA)
**Video summaries:**
- [video-summaries/08-change-management.md](../../video-summaries/08-change-management.md)
- [video-summaries/09-technical-change-management.md](../../video-summaries/09-technical-change-management.md)

Someone fixes a firewall rule on Friday afternoon. By Saturday the card readers are down, and nobody knows what changed or how to undo it. **Change management** is the process that prevents that weekend.

## Why a formal process exists
Change management controls how a proposed modification is assessed, authorized, implemented, verified and documented. The goal is to reduce risk from both the change and the decision to defer it.

## Business process
1. Request form: purpose and scope
2. Schedule date/time
3. Identify affected systems
4. Record impact analysis, test results, success criteria and the tested backout plan.
5. Obtain approval under the applicable process. In the lesson, the change advisory board (CAB) approves or denies the request.
6. Implement the approved change in its window, confirm success with users and record the outcome.

**Owner:** the department that owns the system or app, even if IT implements the change.
**Stakeholders:** anyone else affected, including accounting, delivery timelines, and revenue.

Risk exists both when you change and when you do not. Skipping a security patch can leave the org exposed or make an app unavailable.

## Testing and rollback
- Test in a sandbox that mirrors production.
- Test the rollback, not just the install.
- Always have a backup / plan B.
- Firmware downgrades can be hard; prove them in the lab.

A **backout** restores the previous working state. To **fail forward**, retain the new release and correct the remaining issue with a planned follow-up change. Involve the owner and stakeholders in assessing whether the remaining impact is acceptable. A short-term workaround alone does not fix the fault.

## Maintenance windows and SOPs
A **maintenance window** is the agreed time for the work and expected disruption. Some 24/7 teams publish standing windows; retailers may freeze routine changes in peak seasons. **Standard operating procedures (SOPs)** define the repeatable steps, limits and escalation process.

## Technical implications
- **Allow list:** only listed items run or connect. Restrictive; must be maintained.
- **Deny list:** everything is allowed except known-bad items. Common for application control.
- **Restricted activities:** stay in scope. If a prerequisite is missing, follow the SOP and obtain any required additional approval before proceeding.
- **Downtime** is often unavoidable. Reduce it with HA pairs, automation, and communication.
- **Restarts:** reopening an application affects its users; restarting a shared service can interrupt every dependent application. A host reboot interrupts all services on that host. Test startup order and duration first.
- **Legacy apps:** poor docs, vendor gone. Document what you learn and become the expert.
- **Dependencies:** service A may require services B/C first; firewall upgrades may require the management server too.

## Documentation and version control
Update diagrams, support docs, and policies after the change. Keep version history of router configs, firewall rules, and similar artifacts so you can see what changed and roll back. Some tools have built-in audit logs; others need external version control.

## Worked example: shipping rates go live Sunday

Shipping owns the software. IT installs the update. Finance needs accurate totals, and the warehouse needs labels before dispatch. A successful install alone cannot establish success.

1. **Impact analysis:** list the rate service, label application, accounting export and any allow-list changes. Test the new rate, print a label and reconcile the exported charge in a production-like sandbox. Record expected versus observed results.
2. **Backout planning:** the window ends at 03:00. The tested restore takes 20 minutes and validation takes 10. With no extra margin, **02:30** is the latest safe start for rollback. Communicate the cutoff before implementation.
3. **Decision:** if totals are wrong at the cutoff and the approved plan requires correct billing, back out. If totals and labels pass but a report heading is misaligned, the owner may accept the impact and schedule a forward fix.
4. **Close:** have Shipping and Finance validate the resulting state. Record the deployed version, test results and decision. Update diagrams, procedures, policies and versioned configurations that changed.

## Exam traps

- Spare time in a window is not permission to perform unrelated changes.
- A backup is an input to recovery. A tested backout plan establishes how long restoration and validation take.
- Version control shows **which configuration changed**. The approved request records **why**, who authorized it and what outcome was acceptable.

## Related notes

[CIA Triad](cia-triad.md) · [Obfuscation and Cryptographic Tools](obfuscation-and-crypto-tools.md) · [Practice questions](../../practice-questions/d1-change-management.md)

## Sources

- [CompTIA SY0-801 v2.0, objective 1.2](../../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt)
- [Messer transcript 08: Change Management](../../video-summaries/transcripts/08-change-management-comptia-security-sy0-801-v8-1-2.txt)
- [Messer transcript 09: Technical Change Management](../../video-summaries/transcripts/09-technical-change-management-comptia-security-sy0-801-v8-1-2.txt)
- [NIST FIPS 200, Configuration Management](../../source-material/text/NIST.FIPS.200.txt)
