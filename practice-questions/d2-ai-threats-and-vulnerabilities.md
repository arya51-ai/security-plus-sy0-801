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

## 2
A model's decisions change after retraining. A provenance audit confirms deliberate corruption of the training labels. Which diagnosis is most specific?
- A. Poisoning
- B. Prompt injection
- C. Evasion
- D. Session hijacking

**Answer:** A
**Explanation:** Poisoning changes the information used for learning. The decisive evidence comes from the training history rather than a single live request.

## 3
A summarizer follows unrelated instructions from a document it was asked to summarize. Neither the deployed model nor the training dataset changed. Which risk best fits?
- A. Model replacement
- B. Training data poisoning
- C. Indirect prompt injection
- D. Unequal error rates

**Answer:** C
**Explanation:** The untrusted document influenced the model's instructions during a live request. Retrieving a document does not mean the model was retrained on it.

## 4
An AI assistant was intended to draft change requests, but its host automatically runs generated operations with administrator permissions. Which design most directly limits the impact?
- A. Increase the number of examples in the training data
- B. Enforce a narrow set of permitted actions outside the model and require approval
- C. Ask the model to rate its own confidence before acting
- D. Audit every generated operation after it completes

**Answer:** B
**Explanation:** Generated output is untrusted input to the host. Independent validation, least privilege and approval limit unintended execution.

## 5
A triage model has high overall accuracy but persistently delays comparable requests from one group. Which issue should reviewers investigate first?
- A. Harmful bias
- B. Session hijacking
- C. Hallucinated references
- D. Code execution

**Answer:** A
**Explanation:** An aggregate score can conceal unequal outcomes. Comparing errors and effects across groups addresses the fairness concern.

## 6
A service reuses identifiable customer conversations for an unapproved purpose. No outsider received a copy. Which concern is already established?
- A. External data publication
- B. Jailbreaking
- C. Model tampering
- D. Privacy

**Answer:** D
**Explanation:** Unauthorized secondary use of personal data can violate privacy even when the data stays inside the organization. Review approved purposes and access policies.

## 7
An automated decision matches the reference outcome, but the review board cannot determine how the system reached it. Which quality is most directly missing?
- A. Availability
- B. Freshness
- C. Explainability
- D. Confidentiality

**Answer:** C
**Explanation:** Explainability concerns the basis for the decision. Correctness on a particular case does not establish that the decision can be explained.
