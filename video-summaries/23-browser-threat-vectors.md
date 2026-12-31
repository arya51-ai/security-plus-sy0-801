# Browser Threat Vectors

- **Video:** [Browser Threat Vectors - CompTIA Security+ SY0-801 V8 - 2.3](https://www.youtube.com/watch?v=DTY3wIrdZXc)
- **Channel:** Professor Messer
- **Domain / objective:** 2.0 Threats, Vulnerabilities, and Attacks / 2.3
- **Tied notes:**
  - [Browser Threat Vectors](../study-notes/02-threats-vulnerabilities-and-attacks/vectors/browser-threat-vectors.md)
  - [Threat Vectors and Sources (index)](../study-notes/02-threats-vulnerabilities-and-attacks/threat-vectors-and-sources.md)
- **Practice:** [Browser Threat Vectors questions](../practice-questions/23-browser-threat-vectors.md)

## What the video covers

Browsers are complex: rendering, networking, JavaScript, PDFs, video, and extensions. That complexity gives attackers known vulnerabilities and new ways around browser controls.

Extensions can carry malware. A password manager or cryptocurrency wallet in an extension can lose the vault or the wallet if the browser or extension is compromised. JavaScript can be used for cross-site scripting, embedded malware, or to support attacks such as SQL injection.

Cookies are small site files. They usually are not executables, but they can hold tracking data, personal details, and the session ID. After login, the session ID lets the user return without typing a password until the ID times out. Stealing that ID is a session hijack, also called sidejacking. The attacker does not need the username or password.

## Exam traps

- Cookies are not harmless just because they are not executables.
- Session hijack / sidejacking uses a stolen session ID.
- The attacker in a session hijack may not know the password.
- Extension-based password managers and wallets raise the impact of a browser flaw.
- JavaScript in the browser is both a feature and an attack path.
