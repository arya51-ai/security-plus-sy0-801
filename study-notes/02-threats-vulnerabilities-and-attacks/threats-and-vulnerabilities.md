# Threats and Vulnerabilities

**Domain:** 2.0 Threats, Vulnerabilities, and Attacks (24%)
**Objective:** 2.1 Explain characteristics of threats and vulnerabilities
**Source videos:**
- [Threat Intelligence - CompTIA Security+ SY0-801 V8 - 2.1](https://www.youtube.com/watch?v=CbPscRvoOJg)
- [Analyzing Vulnerabilities - CompTIA Security+ SY0-801 V8 - 2.1](https://www.youtube.com/watch?v=VcjEJScs-Rg)
**Video summaries:**
- [video-summaries/16-threat-intelligence.md](../../video-summaries/16-threat-intelligence.md)
- [video-summaries/17-analyzing-vulnerabilities.md](../../video-summaries/17-analyzing-vulnerabilities.md)

A storm is coming and the roof has a hole. The storm is the **threat**. The hole is the **vulnerability**. How likely the rain is, and what it would ruin, is the **risk**. Keep those three words apart and many exam questions get easier.

## Threats and threat intelligence

A **threat** is a circumstance or event with the potential to cause harm. A **vulnerability** is a weakness that makes harm possible. **Risk** depends on how likely the harmful event is and how severe its consequences would be.

Security teams turn observations into **threat intelligence** by interpreting what they mean for the organization. **Tactics, techniques, and procedures (TTPs)** describe behavior. **Indicators of compromise (IoCs)** are clues that something may have happened, not proof on their own.

Threat intelligence is used across the organization:

- Researchers tracking current risks
- Management choosing future security
- Security operations watching for attacks every day

Practical uses:

- Watch the **Open Threat Exchange** for current internet risks
- Notice which services or data types attackers prefer
- Collect known-bad URLs and block them on the firewall

## Threat feeds

**Threat intelligence feeds** are automated streams of threat data. Some update in real time. Sources include anti-malware software, IoCs that show which attacks are rising, and unusual data flows on the local network.

Feeds help you classify the threat, see how you would be alerted, understand how the data was correlated, and read a step-by-step TTP breakdown. New techniques keep appearing, so feed review is ongoing.

## Intelligence sources

### OSINT

**OSINT** is **open-source intelligence**: gathering from locations anyone can reach.

- Internet discussion groups describing what people see on their networks
- Dark web forums where attackers talk
- Government data: purchasing, security techniques, operating systems, stored data, published reports, facility websites
- Commercial data: maps of people or organizations, financial details, databases that hint at what sits behind a firewall

### Proprietary / third-party intelligence

Collecting, correlating, and turning threat data into action is hard. Third parties sell **proprietary threat intelligence** that shortens research. They can supply real-time analytics for your organization and for other customers, and they already perform much of the correlation.

The process has no start and no finish. After the data is in hand, the team can automate workflows, add firewall controls, or set IPS alarms for recognized threats.

### Sharing models

- **Public** threat intelligence: everyone shares the same information
- **Government** sources: classified data shared according to the organization's status
- **Private** vendors: contract for extra intelligence

Threats run 24/7 and the landscape changes quickly, so sharing has to be timely.

**Cyber Threat Alliance (CTA)** crowdsources intelligence. Members upload data in a standard format. Threats are scored as low or high risk. Correlation shows whether an attack is local or widespread. Members receive intelligence and can contribute their own.

### Dark web

The **dark web** is an overlay on the internet. Normal browsers cannot reach it; specialized software is required.

Hacking groups use forums to boast about current attacks, stolen data, tools, and techniques. Storefronts sell illegally obtained data such as credit card blocks or username/password lists.

Organizations monitor those forums for their own data. Third-party monitors can watch for the company name, executive names, or product names and alert immediately if those strings appear.

## Likelihood and impact

**Likelihood** estimates how probable an event and resulting harm are for *this* organization. The lesson uses qualitative ratings such as rare or likely.

Examples:

- A Florida site has higher hurricane likelihood than a Wyoming site.
- A Linux-only threat is unlikely in an all-Windows server shop, and more likely where many Linux servers run.

**Impact** is what happens if the attack occurs: financial loss, closed offices, delayed projects. Impact is also qualitative, from negligible to major or catastrophic for the organization and its customers.

Evaluate every threat for both likelihood and impact. That pairing usually sits inside a formal **risk assessment**.

## Threat intelligence lifecycle

This is one example lifecycle. An organization may use fewer or more steps.

1. **Planning:** decide where intelligence will come from and what will be done with it.
2. **Collecting:** pull data from internal systems or from a third party.
3. **Correlating:** combine sources and pick the important items out of a large dataset. This is one of the hardest steps.
4. **Analyzing:** look for patterns over time and obvious alerts, then shape the data so someone can act.
5. **Action:** tell the rest of the organization and plan how to prevent attacks based on the threats being seen.
6. **Honing:** keep making the process faster and more detailed.

## Analyzing vulnerabilities

Vulnerability lists arrive constantly, sometimes one at a time. Microsoft publishes a month of fixes on a single day. The Microsoft site lists thousands of Windows and product vulnerabilities. The operational question is **priority**.

You can assign your own risk values. Much of that research is already attached to the vulnerability records in large online databases.

### CVE and CVSS

**CVE** means **Common Vulnerabilities and Exposures**. A CVE ID lets different teams and vendors refer to the same publicly cataloged vulnerability.

**CVSS** is the **Common Vulnerability Scoring System**. Its **base score** measures technical severity on a 0–10 scale. Compare like versions and metric groups. A number alone does not tell you the likelihood of harm to your organization.

**Prioritization example:** A bulletin describes a critical flaw in software the company has retired. A second bulletin describes a lower-severity issue affecting the only live payroll system just before payday. Confirm the inventory and prioritize the applicable payroll fix. The first score hasn't changed; the organization's exposure has.

### Vulnerability types to know

- **Applications:** desktop, mobile, and anything that runs on an operating system
- **Web applications:** especially the web server backend or the backend database
- **Network:** a misconfigured firewall exposing a service beyond its intended users

CVE and manufacturer databases are the starting places for an organizational vulnerability inventory.

## Exam checklist

- Threat intelligence covers TTPs and IoCs and is used by researchers, management, and SecOps.
- Feed = delivery mechanism. Intelligence = interpretation that guides a decision.
- OSINT uses publicly available sources. Proprietary intel is purchased correlation and analytics.
- CTA members share scored intelligence in a standard format.
- Dark web needs specialized software. Monitor it for company names and stolen data.
- The lesson uses qualitative likelihood and impact; risk assessments may also use numbers.
- Lifecycle example: plan, collect, correlate, analyze, act, hone.
- CVE identifies a vulnerability. CVSS scores it from 0 to 10.
- CVSS versions 2.0, 3, and 4 are not interchangeable without care.
- Vulnerability types in this lesson: application, web, network.

## Exam traps

- A vendor alert describes a potential problem. A local observation may indicate activity. Neither alone establishes a breach.
- A rare event can be catastrophic. Severity and probability answer different questions.
- A CVE ID is neither a score nor a remediation deadline. A configuration error can matter even without a CVE.

**Memory cue:** CVE names it. CVSS rates severity. Local risk sets priority.

Related: [Attack surfaces](vulnerabilities-and-attack-surfaces.md) · [Indicators](indicators-of-compromise.md) · [Risk management](../05-security-program-management-and-oversight/risk-management.md)

## Sources

- [CompTIA objectives](../../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) — 2.1, threats and vulnerabilities.
- [Threat intelligence](../../video-summaries/transcripts/16-threat-intelligence-comptia-security-sy0-801-v8-2-1.txt) — feeds, sharing, risk examples and intelligence lifecycle.
- [Analyzing vulnerabilities](../../video-summaries/transcripts/17-analyzing-vulnerabilities-comptia-security-sy0-801-v8-2-1.txt) — CVE, CVSS and prioritization.
- [FIRST CVSS v4.0](../../source-material/d2/first-cvss.txt) — “CVSS Base Score (CVSS-B) Measures Severity, not Risk.”
- [NIST SP 800-30 Rev. 1](../../source-material/text/NIST.SP.800-30r1_Risk_Assessment.txt) — §2.3, risk models and assessment approaches.
