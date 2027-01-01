# Practice: AI Threats and Vulnerabilities
Sources: [AI Threats and Vulnerabilities](../study-notes/02-threats-vulnerabilities-and-attacks/ai-threats-and-vulnerabilities.md) · [CompTIA 2.6](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [NIST GenAI](../source-material/d2/nist-genai.txt) · [NIST AI RMF](../source-material/d2/nist-ai-rmf.txt) · [NIST AML](../source-material/d2/nist-aml.txt) · [OWASP AI](../source-material/d2/owasp-ai.txt) · [OWASP LLM](../source-material/d2/owasp-llm.txt) · [OWASP Output](../source-material/d2/owasp-output.txt) · [OWASP AI Security](../source-material/d2/owasp-ai-security.txt)

## 1
A benefits chatbot invents a plausible policy citation. The policy owner confirms the cited document never existed, and there is no evidence of malicious input. Which term best describes the output?
- A. Data poisoning
- B. Session hijacking
- C. Model manipulation
- D. Hallucination

**Answer:** D
**Explanation:** The fabricated citation is a hallucination, also called confabulation. Verify generated claims against authoritative material.
**Not A:** Data poisoning corrupts training data so the model learns the wrong thing. This citation appeared with no change to the training set.
**Not B:** Session hijacking is unauthorized control of a signed-in session. Nothing here shows a stolen login or a conversation the user denies.
**Not C:** Model manipulation means the deployed model was changed without approval. This output is a false citation, not a swapped model artifact.

## 2
A model's decisions change after retraining. A provenance audit confirms deliberate corruption of the training labels. Which diagnosis is most specific?
- A. Poisoning
- B. Prompt injection
- C. Evasion
- D. Session hijacking

**Answer:** A
**Explanation:** Poisoning changes the information used for learning. The decisive evidence comes from the training history rather than a single live request.
**Not B:** Prompt injection uses untrusted input to steer a live request. The audit found corrupted training labels, not a hostile prompt.
**Not C:** Evasion misleads a deployed classifier at decision time. No live input was crafted here; the training labels were corrupted.
**Not D:** Session hijacking takes over an authenticated session. The evidence is about training history, not a stolen login.

## 3
A summarizer follows unrelated instructions from a document it was asked to summarize. Neither the deployed model nor the training dataset changed. Which risk best fits?
- A. Model replacement
- B. Training data poisoning
- C. Indirect prompt injection
- D. Unequal error rates

**Answer:** C
**Explanation:** The untrusted document influenced the model's instructions during a live request. Retrieving a document does not mean the model was retrained on it.
**Not A:** Model replacement swaps the deployed model for an unapproved one. The deployed model did not change.
**Not B:** Training data poisoning corrupts what the model learns. The dataset did not change; a document influenced one live request.
**Not D:** Unequal error rates are a fairness finding across groups. This case is about a document steering the summarizer.

## 4
An AI assistant was intended to draft change requests, but its host automatically runs generated operations with administrator permissions. Which design most directly limits the impact?
- A. Add more labeled training examples so the model learns safer actions
- B. Limit permitted actions outside the model and require approval
- C. Ask the model to score its own confidence before any action runs
- D. Audit every generated operation only after it has completed

**Answer:** B
**Explanation:** Generated output is untrusted input to the host. Independent validation, least privilege and approval limit unintended execution.
**Not A:** More training examples change what the model learns. They do not stop a host from running generated commands with admin rights.
**Not C:** A model's self-rating is still untrusted output. It cannot replace an independent limit on what the host will run.
**Not D:** An after-the-fact audit records harm that already happened. It does not stop the host from executing the generated operations.

## 5
A triage model has high overall accuracy but persistently delays comparable requests from one group. Which issue should reviewers investigate first?
- A. Harmful bias
- B. Session hijacking
- C. Hallucinated references
- D. Code execution

**Answer:** A
**Explanation:** An aggregate score can conceal unequal outcomes. Comparing errors and effects across groups addresses the fairness concern.
**Not B:** Session hijacking is takeover of a signed-in session. The issue here is unequal delays for one group, not a stolen login.
**Not C:** Hallucinated references are invented citations or sources. This case is about delayed requests, not made-up documents.
**Not D:** Code execution is a risk when generated output is run as commands. This model is delaying requests, not executing code.

## 6
A service reuses identifiable customer conversations for an unapproved purpose. No outsider received a copy. Which concern is already established?
- A. External data publication
- B. Jailbreaking
- C. Model tampering
- D. Privacy

**Answer:** D
**Explanation:** Unauthorized secondary use of personal data can violate privacy even when the data stays inside the organization. Review approved purposes and access policies.
**Not A:** External data publication would mean outsiders received the conversations. No outsider received a copy.
**Not B:** Jailbreaking is when a model ignores its safety restrictions. This case is about reuse of personal conversations.
**Not C:** Model tampering means the model itself was changed without authorization. The finding is about how customer data was used.

## 7
An automated decision matches the reference outcome, but the review board cannot determine how the system reached it. Which quality is most directly missing?
- A. Availability
- B. Freshness
- C. Explainability
- D. Confidentiality

**Answer:** C
**Explanation:** Explainability concerns the basis for the decision. Correctness on a particular case does not establish that the decision can be explained.
**Not A:** Availability is whether the service is up and usable. The decision matched the reference; the gap is how it was reached.
**Not B:** Freshness concerns whether data or a proof is current. The board cannot explain the decision, not that the data is stale.
**Not D:** Confidentiality is keeping information from unauthorized people. The missing quality is the basis for the decision.

## 8
A hotel wants to use an AI tool to rank job applicants. Which concern is mainly an ethical one?
- A. The server needs more memory
- B. The model may treat applicants unfairly
- C. The tool lacks a dark theme
- D. The vendor bills in another currency

**Answer:** B
**Explanation:** Bias and fairness are ethical considerations. They need testing and human oversight.
**Not A:** Extra server memory is a capacity issue. Unfair treatment of similar applicants is an ethical fairness concern.
**Not C:** A missing dark theme is a user-interface preference. It does not decide whether applicants are treated fairly.
**Not D:** Billing currency is a vendor contract detail. The ethical issue is whether similar applicants get fair treatment.
