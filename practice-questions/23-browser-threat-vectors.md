# Practice: Browser Threat Vectors

[Study note](../study-notes/02-threats-vulnerabilities-and-attacks/vectors/browser-threat-vectors.md) · [CompTIA objectives](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [Transcript 23](../video-summaries/transcripts/23-browser-threat-vectors-comptia-security-sy0-801-v8-2-3.txt) · [OWASP session management](../source-material/d2/owasp-session.txt)

## 1
An organization plans browser maintenance. Why should it account for extensions, document viewing and scripting?
- A. They make the browser independent of system updates
- B. They introduce additional components and permissions to manage
- C. They all use the same permission scope
- D. They prevent websites from storing preferences

**Answer:** B
**Explanation:** A browser handles several types of content and optional features. Each may require its own controls.

## 2
Why should a password-manager extension receive careful review?
- A. Its presence verifies the integrity of every website
- B. It replaces the need for browser maintenance
- C. Its function may involve sensitive information and page interactions
- D. It determines the trustworthiness of all installed extensions

**Answer:** C
**Explanation:** The extension performs sensitive work in the browser. Its permissions and maintenance matter independently of the host page.

## 3
Which statement best describes a browser cookie?
- A. Site-associated data that may store preferences or session information
- B. An executable browser add-on
- C. A required cryptographic key for the network link
- D. A certificate proving the site owner's identity

**Answer:** A
**Explanation:** A cookie holds data whose sensitivity depends on its purpose. A language setting and a session identifier carry different risks.

## 4
A user returns to an application without being asked to sign in again. What best explains this behavior?
- A. The browser automatically granted administrator privileges
- B. The site verified the user from the screen size
- C. The computer no longer needs network encryption
- D. The server still accepts an existing session identifier

**Answer:** D
**Explanation:** A valid session may preserve signed-in state between visits until it expires or is invalidated.

## 5
Which control most directly ensures a logged-out application session is no longer accepted?
- A. Closing the browser tab
- B. Clearing browsing history
- C. Server-side session invalidation
- D. Removing a saved bookmark

**Answer:** C
**Explanation:** The server decides whether a session remains valid. Closing a tab does not reliably end it.

## 6
An application receives a high-risk alert during a long-lived session. Which control directly checks that the current user is still authorized to continue as that identity?
- A. Refresh the page layout
- B. Require fresh authentication
- C. Extend the inactivity timeout
- D. Restore the last browser window

**Answer:** B
**Explanation:** OWASP recommends reauthentication after risk events, particularly for long-lived sessions.
