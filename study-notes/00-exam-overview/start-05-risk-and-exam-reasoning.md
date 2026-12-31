# Which problem should the motel fix first?

It's 7:55 p.m. at Pine Lake Motel. The guest for Room 12 is due in five minutes. Twice this month, the internet connection has gone down during evening check-in. Staff couldn't confirm bookings. The only local arrivals list tonight is Maya's 9 a.m. download, and you already know one time on it is wrong.

**Decide before reading on:** Would you spend the next five minutes changing Maya's password, saving another copy of the morning list, or preparing a current, protected arrivals list under the motel's approved outage procedure? What harm are you trying to prevent?

## Start with the work people need to do

An **asset** is something of value. A laptop has a price tag. The reservation records, the booking service and the ability to check guests in also matter. Ask, “If this disappeared, who couldn't do their job?”

Here's a way to put a risk into one sentence:

```text
Because we rely on one live connection,
an outage could leave the desk without current bookings,
delaying check-in or leading to a wrong room assignment.
```

Now give each part a name:

1. **Threat event:** Something that could cause harm. Here it's the internet connection going down. An accident or failure counts.
2. **Vulnerability:** A weakness that makes harm possible or worse. The desk depends on that connection and has no reliable, current offline view.
3. **Likelihood:** How plausible is the harmful scenario? Two recent disruptions during the same shift give the manager a reason to take it seriously. They don't give an exact probability for tonight.
4. **Impact:** How bad would the consequences be? A full lobby and one room left make mistakes more costly than on an empty night.
5. **Risk:** The combination of how likely the harm is and how serious it would be. The outage is the event; the business consequences are why the event matters.

## Choose a safeguard and name its limit

A **control** is a safeguard. The current, protected list is the best of the three choices for tonight. It gives authorized clerks a way to confirm expected arrivals during a short outage. It reduces the **impact** of a connection failure without making that failure less likely. Reducing risk is called **mitigation**.

Maya follows the motel's procedure: include only necessary details, show when the list was made, restrict it to the desk and reconcile changes with the live service when it returns. A copy made at 7:55 can still miss a cancellation at 7:58. That remaining exposure is **residual risk**.

**Change the problem:** What if the provider accidentally deletes the booking records? The short arrivals list won't rebuild them. For that goal, the manager needs a protected backup of the necessary records and evidence that they can be restored. A backup helps recovery; a desk procedure keeps a limited service running now.

## Read a Security+ scenario in three passes

Try this original example: **Which action BEST lets staff confirm tonight's expected arrivals during a brief outage without exposing unrelated guest information?**

1. **Find the job.** Say the goal without technical terms: “Check who is due while the service is unreachable.” Predict an answer before looking at the choices.
2. **Mark the constraints.** Tonight, brief outage, only necessary information. Exporting every guest's full history solves the wrong-sized problem and exposes extra data.
3. **Explain the effect.** A limited, current list available to authorized staff during the outage fits both needs. More detailed login logs would help reconstruct events afterward, but can't supply the missing reservations.

Watch how a single word changes the answer. If the question asks which evidence **shows** that a refund was denied, choose the application log with its result. If it asks what **prevents** clerks from issuing refunds, choose the permission rule. A record of a decision and the rule that made it do different jobs.

## One room, three ways to go wrong

Name the harm before you learn the initials:

- A visitor sees Room 12's guest details on a list left in the lobby. The information reached the wrong eyes: **confidentiality**.
- Someone changes Room 12 to Room 21 without approval. The record can no longer be trusted: **integrity**.
- The booking is correct, but the clerk can't retrieve it when the guest arrives. The record isn't usable in time: **availability**.

Those three goals form the **CIA triad**. An outage procedure helps availability, but leaving the printed list unattended could hurt confidentiality. Good answers account for both.

## Sources

- [Security+ V8 objectives, §§1.1, 3.4, 4.2, 4.8 and 5.2](../../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt): security goals, recovery, assets, evidence and risk.
- [NIST SP 800-30 Rev. 1, §2.3.1 and Tasks 2-2 through 2-6](../../source-material/text/NIST.SP.800-30r1_Risk_Assessment.txt): threat events, vulnerabilities, likelihood, impact and risk.
- [NIST CSF 2.0, ID.AM-05, ID.RA-04/05, PR.AA-05 and PR.DS-11](../../source-material/text/NIST.CSWP.29_CSF_2.0.txt): asset priority, risk, access and tested backups.
- [NIST FIPS 199, p. 2, “Security Objectives”](../../source-material/text/NIST.FIPS.199.txt): confidentiality, integrity and availability.
- [NIST SP 800-92, PDF p. 18](../../source-material/d4/nist-92.txt): event status and account information.

## Your turn

[Try four questions](../../practice-questions/start-05-risk-and-exam-reasoning.md) · Next: [The CIA triad, Security+ objective 1.1](../01-general-security-concepts/cia-triad.md)
