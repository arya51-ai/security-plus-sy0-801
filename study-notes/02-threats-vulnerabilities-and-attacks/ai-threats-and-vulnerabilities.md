# AI Threats and Vulnerabilities

**Domain:** 2.0 Threats, Vulnerabilities, and Attacks (24%)
**Objective:** 2.6 Summarize threats and vulnerabilities associated with artificial intelligence (AI) usage

An **AI system** includes more than its model. A large language model (LLM) may receive a user's request, retrieved business documents and application instructions. A separate service decides whether its output is displayed, stored or acted upon. Find the part of that chain where the evidence first shows a failure.

## Model, data or request?

| Risk | Recognition clue | Protective decision |
| --- | --- | --- |
| Model manipulation | The model itself was changed without authorization. A deployed version does not match the approved artifact. | Verify source, integrity and version against release records. Review and approve model changes. |
| Poisoning | Compromised training or fine-tuning data changes what the model learns. | Track data provenance, restrict changes and compare behavior with trusted evaluation data. |
| Prompt injection | Untrusted input influences what the model treats as instructions. A retrieved document can be the source. | Separate instructions from external content, validate outputs and restrict what the application can do. |
| Jailbreaking | The issue specifically concerns the model disregarding its safety restrictions. | Review safety controls and require independent enforcement of application rules. |
| Evasion | A deployed classifier is intentionally misled at decision time. No change to its training history is required. | Monitor decision quality, compare with independently verified outcomes and refer uncertain high-impact decisions for review. |

**Training** changes what a model learns. **Inference** is when an already deployed model produces a prediction or response. A document retrieved during one conversation can influence that answer without becoming training data. A wrong prediction alone is not evidence of intentional manipulation.

## Reliability, fairness and accountability

- **Hallucination** (NIST: **confabulation**) means plausible but false generated content. A made-up policy number with a confident explanation is still false. Verify against the actual policy and check that cited material supports the claim.
- **Bias** becomes a concern when systematic differences cause unfair outcomes. If a routing model repeatedly deprioritizes comparable cases from one group, compare error rates and impacts across groups, not just overall accuracy.
- **Explainability** concerns the ability to describe how the system reached an outcome. A correct decision may still be difficult to explain. A polished generated justification does not independently verify the decision.
- **Ethical considerations** include who bears the consequences, who can challenge an outcome and who owns the final decision. For sensitive decisions, assign human responsibility and provide a review path.

## Information, identity and action

**Data loss** includes unintended disclosure of protected information. A report exposing confidential pricing is a loss of business confidentiality even if no personal records are present. Limit accessible data to the authorized task and check outgoing content.

**Privacy** concerns how personal information is collected, used, retained and shared. Reusing customer conversations for a purpose outside approved use can be a privacy problem with no public leak. Minimize personal information and enforce the approved purpose and retention rules.

**Session hijacking** means unauthorized control of an authenticated session. A conversation containing actions the legitimate user denies warrants review of sign-in, session and application logs. Enforce server-side expiration and revocation, and reauthenticate for sensitive actions. Changing a model prompt cannot fix an identity failure.

**Code execution** becomes a system risk when generated content is treated as runnable instructions. Merely displaying a suggestion and automatically running it are different. Treat output as untrusted, validate permitted operations outside the model, restrict service privileges and require human approval for high-impact actions.

## Example: a benefits assistant

The assistant cites a leave policy that does not exist. Verify the source and correct the **hallucination**. If an investigation instead finds the assistant followed an irrelevant instruction in an uploaded memo, classify the influence as **indirect prompt injection**. If the application also approved leave without a manager, independently fix the authorization and human approval checks. Correcting the text alone does not repair those permissions.

## Exam traps

- Poisoning changes learning inputs. Prompt injection changes the current instruction context. Both can produce incorrect answers.
- A misleading answer is not automatically a jailbreak. Look for a safety restriction specifically being disregarded.
- Bias, opacity and inaccuracy are separate dimensions. A model may perform well on average and still treat one group unfairly.
- Output filtering is not authorization. The employee's permissions must still apply to every connected service.

**Memory cue:** What changed: model, learning data, immediate context, decision quality, information access or downstream action?

Related: [Attack surfaces](vulnerabilities-and-attack-surfaces.md) · [Social engineering](social-engineering.md) · [Application attacks](application-attacks.md) · [Practice](../../practice-questions/d2-ai-threats-and-vulnerabilities.md)

## Sources

- [CompTIA objectives](../../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) — 2.6, all 13 items.
- [NIST AI 600-1](../../source-material/d2/nist-genai.txt) — PDF pp. 8, 14–15, 29, 35 and 43, confabulation, privacy, data provenance, prompt injection and verification; [NIST AI RMF](../../source-material/d2/nist-ai-rmf.txt) — PDF pp. 17–22, trustworthy AI and fairness.
- [NIST AI 100-2](../../source-material/d2/nist-aml.txt) — PDF p. 19, evasion definition; [OWASP LLM03](../../source-material/d2/owasp-ai-security.txt) — model integrity and provenance.
- [OWASP LLM01](../../source-material/d2/owasp-llm.txt) — jailbreak distinction; [LLM01 controls](../../source-material/d2/owasp-ai.txt) — safeguards 3–6; [LLM05](../../source-material/d2/owasp-output.txt) — output validation.
- [OWASP sessions](../../source-material/d2/owasp-session.txt) — server-side expiration and reauthentication; [Browser vectors](../../video-summaries/transcripts/23-browser-threat-vectors-comptia-security-sy0-801-v8-2-3.txt) — session identity; [NIST CSF](../../source-material/text/NIST.CSWP.29_CSF_2.0.txt) — PR.AA-05 and PR.DS.
