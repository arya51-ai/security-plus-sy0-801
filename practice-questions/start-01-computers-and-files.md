# Practice: What survives when the front desk loses power?

[Lesson](../study-notes/00-exam-overview/start-01-computers-and-files.md) · [RFC 4949 glossary](../source-material/primer/rfc4949.txt) · [NIST SP 800-86, pp. 26–27 and 49](../source-material/d4/nist-86.txt) · [AAA transcript](../video-summaries/transcripts/04-authentication-authorization-and-accounting-comptia-security-sy0-801-v8-1-1.txt) · [V8 objectives 1.1 and 4.2](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt)

## 1
Maya saves “Room 12: three towels” on the laptop, closes the editor and shuts down. What holds the saved list while the laptop is off?
- A. The working memory used by the editor
- B. The laptop's storage drive
- C. The processor that handled the keystrokes
- D. The screen that showed the final count

**Answer:** B
**Explanation:** The drive keeps saved data without power. Ordinary working memory loses its contents when the laptop powers off.
**Not A:** Working memory holds what the editor is using right now. Ordinary RAM loses its contents when the laptop powers off.
**Not C:** The processor carries out instructions while the laptop is on. It does not keep the saved towel list after shutdown.
**Not D:** The screen shows output while power is on. Closing the lid or shutting down does not leave the list stored on the display.

## 2
Ben opens the same housekeeping list in two different text editors. Which part manages the laptop's files and memory for both editors?
- A. The editor that first created the list
- B. The folder containing the list
- C. The account Ben used to sign in
- D. The operating system

**Answer:** D
**Explanation:** The operating system manages shared resources such as files and memory. Each editor is an application that uses those resources.
**Not A:** An editor is an application that opens the list. It uses files and memory; it does not manage those resources for every program.
**Not B:** A folder is a named place that holds the file. It does not assign memory or coordinate the two editors.
**Not C:** Ben's account identifies who signed in and what he may access. The operating system is what manages files and memory for the editors.

## 3
The motel replaces its text editor. Which item must it keep so the next shift can read the actual towel counts?
- A. The saved housekeeping file
- B. The installer for the old editor
- C. The shortcut that starts the editor
- D. The old editor's display settings

**Answer:** A
**Explanation:** The saved file contains the counts. The software and its settings determine how staff work with the data.
**Not B:** An installer can put the old editor back on the laptop. The towel counts live in the saved file, not in the installer.
**Not C:** A shortcut only starts a program. It does not contain the room numbers and towel counts the next shift needs.
**Not D:** Display settings change how an editor looks. They do not store the housekeeping counts themselves.

## 4
The booking app records edits under the signed-in account. Ben takes over while Maya's session is still open. Which action will help the manager distinguish Ben's edits from Maya's?
- A. Have Ben reopen the room page in Maya's session
- B. Have Ben work from another window while still in Maya's account
- C. Have Maya sign out and Ben sign in with his own account
- D. Have both clerks use a single account named FrontDesk

**Answer:** C
**Explanation:** Separate accounts let the app associate edits with different sign-ins. Opening a new window under the same account doesn't identify a new clerk.
**Not A:** Reopening the page in Maya's session still records edits as Maya. The app cannot tell that Ben is now at the keyboard.
**Not B:** Another window under Maya's account is still Maya's session. Ben's edits would still be stored under her name.
**Not D:** A shared FrontDesk account hides which clerk made each edit. The manager needs separate named sign-ins.
