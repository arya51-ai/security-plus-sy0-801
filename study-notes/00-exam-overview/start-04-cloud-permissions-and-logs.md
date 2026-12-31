# Who can change a booking, and how would you know?

Maya signs into the booking app at Pine Lake Motel. She can read the reservation for Room 12 but can't issue a refund. Ben suggests resetting her password.

**Predict:** If her sign-in succeeded and the app says “Refunds require a manager,” what would a password reset change? First, work out where the booking lives and who makes the decision.

## Two copies that look alike

At 9:00 Maya downloads a list of arrivals to the laptop. At 9:10 the manager changes Room 12's arrival time from 6 p.m. to 8 p.m. in the booking app.

```text
Laptop drive: arrivals.txt       → 6 p.m.  (9:00 copy)
Provider's booking service       → 8 p.m.  (live record)
```

The downloaded file is a **local** copy. A download by itself doesn't keep updating. Unless something synchronizes the copies, reopening that file at 9:15 will still show 6 p.m. For the current time, Maya should open the live reservation.

The booking company supplies the app over a network and runs it on computing resources it can allocate as needed. That's an example of **cloud computing**. Real computers still store and process the data. The motel uses a finished app, a service model called **Software as a Service (SaaS)**.

The motel could instead run its own booking server in its office, **on premises**. Staff could still use a browser to reach it. A browser tells you how you're viewing something, not who operates it.

## Who holds the keys?

Pine Lake's provider maintains the computers running the app. Pine Lake decides which staff members have manager access and must protect copies it downloads. This division of work is **shared responsibility**. The precise split depends on the service and agreement.

The manager creates a set of permissions called the **desk clerk role**. A permission is approval to do something specific to a resource, such as *read a reservation* or *change its arrival time*. Maya gets the clerk role. Refund approval stays with the manager.

**Decide:** Housekeeping needs room numbers, towel counts and cleaning status. Should the team get the full desk role? Give it a housekeeping view with only those details and permission to update cleaning status. That's **least privilege**: enough access to do the assigned work, without unrelated powers.

## Read a record of what happened

A **log** is a record of events. A time label on an event is a **timestamp**. Here are fictional entries from the booking app, all on the same day in motel time:

```text
time    account   action          item      result
09:10   lee       change arrival  room 12   saved
09:14   maya      sign in         app       success
09:15   maya      read booking    room 12   allowed
09:16   maya      issue refund    room 12   denied
```

Cover the last column. If Maya's refund request appears in the log, did money move? You need the result. This attempt was denied. The first line links a saved change to `lee`, but it doesn't show the new time or prove who was physically at the keyboard.

Security+ gives three related jobs the initials **AAA**:

1. **Authentication:** Can the user back up the identity claimed at sign-in? The `success` entry shows the app accepted Maya's sign-in.
2. **Authorization:** Is this account allowed to do this action? Reading and refunding get different decisions, even on the same booking.
3. **Accounting:** What activity was recorded? Here, it means tracking actions and outcomes, not balancing the cash drawer.

## Make the call

A reset changes how Maya proves her identity. It doesn't change her assigned role. She should ask the manager to handle the refund under the manager's own account. The exam clue is the combination of a successful login and a specific permission decision. Neither the cloud provider nor the Wi-Fi connection decides motel policy.

## Sources

- [NIST SP 800-145, §2, PDF p. 6](../../source-material/d3/nist-cloud.txt) and [Microsoft, “Division of responsibility”](../../source-material/d3/shared.txt): cloud computing, SaaS and customer responsibilities.
- [NIST SP 800-86, PDF p. 49](../../source-material/d4/nist-86.txt): persistent local files.
- [Professor Messer, AAA transcript, opening and group examples](../../video-summaries/transcripts/04-authentication-authorization-and-accounting-comptia-security-sy0-801-v8-1-1.txt) and [NIST CSF 2.0, PR.AA-05](../../source-material/text/NIST.CSWP.29_CSF_2.0.txt): identity, permissions and least privilege.
- [NIST SP 800-92, PDF pp. 18 and 21](../../source-material/d4/nist-92.txt): event fields and limits of log evidence.
- [Security+ V8 objectives, §§1.1, 3.1, 4.5 and 4.8](../../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt): AAA, architecture, access and evidence.

## Your turn

[Try four questions](../../practice-questions/start-04-cloud-permissions-and-logs.md) · Next: [Which problem should the motel fix first?](start-05-risk-and-exam-reasoning.md)
