# Attachment Threat Vectors

**Domain:** 2.0 Threats, Vulnerabilities, and Attacks (24%)  
**Objective:** 2.3 Describe threat vectors and sources

[Threat Vectors and Sources](../threat-vectors-and-sources.md) · [Video summary](../../../video-summaries/22-attachment-threat-vectors.md) · [Practice](../../../practice-questions/22-attachment-threat-vectors.md) · [Source video](https://www.youtube.com/watch?v=rUrvTQ7sL0Q)

**Local sources:** [Transcript 22](../../../video-summaries/transcripts/22-attachment-threat-vectors-comptia-security-sy0-801-v8-2-3.txt) · [CompTIA 2.3](../../../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [NIST SP 800-40 Rev. 4](../../../source-material/d4/nist-40r4.txt)

An **attachment-based vector** involves a file delivered through email, a messaging platform or a download. Assess the file type, its contents and the application that opens it.

## Document formats

- **Embedded macros** automate tasks in supported document formats. Restrict unapproved automation even if the mail gateway blocks executable files.
- **Portable Document Format (PDF)** can contain links, graphics and, in some readers, active content. Keep the reader updated. An invoice with a QR code merits a destination check even if it contains no script.
- **Rich Text Format (RTF)** represents formatted text. Some documents reference external templates or embedded objects. Do not assume that converting a spreadsheet to RTF preserves working macros or that a template reference guarantees execution.
- **HTML** attachments can present web content. Verify the business request independently before interacting with an unexpected form.

## Example: a tax document

The lesson uses a sandbox, an isolated environment for observing file behavior, to review a suspicious document. Unexpected external connections warrant investigation. Use the organization's approved review process for sensitive files.

## Exam traps

- A file extension does not establish safety. A patched reader and a policy for active content address different risks.
- Distinguish the file from an [embedded QR code](image-threat-vectors.md) and from the [message](message-threat-vectors.md) carrying it.
