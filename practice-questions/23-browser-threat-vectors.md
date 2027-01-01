# Practice: Browser Threat Vectors

[Study note](../study-notes/02-threats-vulnerabilities-and-attacks/vectors/browser-threat-vectors.md) · [CompTIA objectives](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [Transcript 23](../video-summaries/transcripts/23-browser-threat-vectors-comptia-security-sy0-801-v8-2-3.txt) · [OWASP session management](../source-material/d2/owasp-session.txt)

## 1
An organization plans browser maintenance. Why should it account for extensions, document viewing and scripting?
- A. They make the browser independent of system updates
- B. They add extra components and permissions to manage
- C. They all use the same permission scope
- D. They prevent websites from storing preferences

**Answer:** B
**Explanation:** A browser handles several types of content and optional features. Each may require its own controls.
**Not A:** Extensions and viewers still depend on the host and on updates. They do not free the browser from system maintenance.
**Not C:** These features do not share one permission scope. An extension, a document viewer and a script can each need different rights.
**Not D:** Sites can still store preferences, often in cookies. The maintenance issue is extra components, not a ban on preferences.

## 2
Why should a password-manager extension receive careful review?
- A. Its presence verifies the integrity of every website
- B. It replaces the need for browser maintenance
- C. It handles sensitive data and interacts with pages
- D. It determines the trustworthiness of all installed extensions

**Answer:** C
**Explanation:** The extension performs sensitive work in the browser. Its permissions and maintenance matter independently of the host page.
**Not A:** A password manager fills credentials. It does not prove that every website the user visits is intact or honest.
**Not B:** The extension is extra software that itself needs updates. Installing it does not replace browser maintenance.
**Not D:** One extension does not judge the others. Each add-on needs its own permission and update review.

## 3
Which statement best describes a browser cookie?
- A. Site data that may store preferences or a session
- B. An executable browser add-on
- C. A required cryptographic key for the network link
- D. A certificate proving the website owner's identity

**Answer:** A
**Explanation:** A cookie holds data whose sensitivity depends on its purpose. A language setting and a session identifier carry different risks.
**Not B:** An add-on is executable code that extends the browser. A cookie is stored data, not a program that runs.
**Not C:** Network link keys protect a connection in transit. A cookie is site data held by the browser, not that key.
**Not D:** A certificate can prove a site's identity during TLS. A cookie does not certify who owns the site.

## 4
A user returns to an application without being asked to sign in again. What best explains this behavior?
- A. The browser automatically granted administrator privileges
- B. The site verified the user from the screen size
- C. The computer no longer needs network encryption
- D. The server still accepts an existing session identifier

**Answer:** D
**Explanation:** A valid session may preserve signed-in state between visits until it expires or is invalidated.
**Not A:** Staying signed in is not the same as becoming an administrator. The session only continues the earlier login.
**Not B:** Screen size is a display setting, not an identity check. The site is relying on a stored session, not the monitor.
**Not C:** Returning without a new login does not remove the need for encryption. HTTPS can still protect the session traffic.

## 5
Which control most directly ensures a logged-out application session is no longer accepted?
- A. Closing the browser tab after sign-out
- B. Clearing the local browsing history
- C. Server-side session invalidation
- D. Removing a saved bookmark from the list

**Answer:** C
**Explanation:** The server decides whether a session remains valid. Closing a tab does not reliably end it.
**Not A:** Closing a tab leaves the server session in place unless the server ends it. A copied session id could still work.
**Not B:** History is a local list of visited pages. Clearing it does not tell the server to reject the old session.
**Not D:** A bookmark is only a saved link. Removing it does not invalidate the session on the server.

## 6
An application receives a high-risk alert during a long-lived session. Which control directly checks that the current user is still authorized to continue as that identity?
- A. Refresh the page layout
- B. Require fresh authentication
- C. Extend the inactivity timeout
- D. Restore the last browser window

**Answer:** B
**Explanation:** OWASP recommends reauthentication after risk events, particularly for long-lived sessions.
**Not A:** Refreshing layout redraws the page. It does not prove the person at the keyboard is still the signed-in user.
**Not C:** A longer timeout keeps the old session alive. After a risk alert, the safer check is to authenticate again.
**Not D:** Restoring a window brings back the previous view. It does not recheck who is using the session.
