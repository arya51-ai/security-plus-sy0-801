# Browser Threat Vectors

**Domain:** 2.0 Threats, Vulnerabilities, and Attacks (24%)  
**Objective:** 2.3 Describe threat vectors and sources

[Threat Vectors and Sources](../threat-vectors-and-sources.md) · [Video summary](../../../video-summaries/23-browser-threat-vectors.md) · [Practice](../../../practice-questions/23-browser-threat-vectors.md) · [Source video](https://www.youtube.com/watch?v=DTY3wIrdZXc)

**Local sources:** [Transcript 23](../../../video-summaries/transcripts/23-browser-threat-vectors-comptia-security-sy0-801-v8-2-3.txt) · [CompTIA 2.3](../../../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [OWASP session management](../../../source-material/d2/owasp-session.txt)

A **browser-based vector** concerns the software, add-ons or stored state used to interact with websites. A browser may render documents and video, interpret JavaScript and maintain access to several applications at once.

## Extensions and JavaScript

An **extension** adds browser features. A password manager may use an extension to fill forms, so its permissions and update status deserve attention. Use approved extensions and remove those no longer needed.

**JavaScript** supports interactive web pages. A script running is not by itself evidence of an incident. Keep the browser current and restrict unapproved active content according to policy.

## Cookies and session tokens

A **cookie** is data a site stores through the browser. A language preference and a session identifier can both be cookie values, but the latter may represent signed-in access. Treat authentication state as sensitive even when it contains no password.

**Example:** A user returns to an application and finds the session still active. The service may accept a valid session identifier until expiration or logout. OWASP recommends enforcing expiration and invalidation on the server; closing a browser window is not a reliable logout control.

## Exam traps

- Cookies are data, not executable programs. Some hold sensitive information; others store preferences.
- A session token represents application state. A [network session key](network-threat-vectors.md) protects a communication channel.
