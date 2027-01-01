# Threat Actors and Motivations

**Domain:** 2.0 Threats, Vulnerabilities, and Attacks (24%)
**Objective:** 2.2 Describe common threat actors and motivations
**Source video:** [Threat Actors - CompTIA Security+ SY0-801 V8 - 2.2](https://www.youtube.com/watch?v=KQjXBidMuKY)
**Video summary:** [video-summaries/18-threat-actors.md](../../video-summaries/18-threat-actors.md)

Two companies are breached on the same day. One finds its card numbers for sale. The other finds nothing missing, but someone has been quietly reading its designs for a year. Different attackers want different things, and the motive is usually the clue.

## What a threat actor is

A **threat actor** is the entity responsible for a security event. Knowing the category gives a first guess at **motivation** and **skill**, and whether the attack is directed or the victim was random.

Attributes to identify:

- **Location:** internal or external
- **Resources / funding:** little money usually means less time and fewer tools; deep funding can buy sophisticated attacks
- **Sophistication / capability:** running someone else's scripts versus building original attacks

Common motivations:

- Financial: credit card numbers or anything that can be sold
- Intellectual property / corporate espionage / company secrets
- Revenge
- Political action

Motivation also hints at which systems are most at risk.

The SY0-801 objective also lists motivations such as influence, notoriety, fear/chaos, extortion, general curiosity, ideological, and ethical. Several of those belong to specific actor types below (chaos and ideology for terrorists and hacktivists; ransomware/money for organized crime; unethical competitor attacks).

## Organized crime / crime syndicate

Financially motivated ransomware can suggest **organized crime**. A ransom note alone does not identify the group.

- Motivation: almost always money
- Location: usually external
- Resources: very strong; they can hire skilled people to build attacks and find vulnerabilities
- Structure: run like a business, with development, sales, and a project-manager role
- Why it matters: money plus resources make this a primary design threat for network security

## Terrorist

Terrorist actors use cybersecurity to create confusion, mayhem, or chaos and further their goals.

- Location: almost always external
- Sponsorship: very rarely a government; usually a third party using whatever resources it has
- Funding: often a challenge
- Sophistication: often limited, and improving over time, especially with strong financial backing
- Signal: ideological goal or promotion of a political viewpoint

## Unskilled attacker

An **unskilled attacker** can still cause damage by running scripts written by someone else.

- Motivations: disrupt and take the network down; steal a specific type of data; philosophical disagreement with the organization's goals
- Location: usually external; insiders can also run unskilled attacks
- Tools: prebuilt rather than custom
- Sophistication: low; they usually do not write the code or attacks
- Resources: little funding; they look for free downloads and try whatever they find

## Hacktivist

A **hacktivist** attacks for a philosophical reason, revenge, or chaos.

- Location: usually external. Internal hacktivists are unusual, though infiltration has happened.
- Actions: disrupt server communication, denial of service, deface a public website, publish internal documents
- Resources: usually limited. Large, well-funded organizations have sponsored hacktivists against a third party.

## Insider threat

An **insider threat** involves someone trusted with access. For this objective, distinguish a malicious insider who intends harm from the separate accidental/unintentional category below.

- They use the organization's own computing power, network, and tools against it.
- Perimeter controls alone cannot enforce appropriate use of authorized access.
- They know which systems matter most and can target those systems.

## Accidental / unintentional

Trusted IT staff can open a path for attackers by mistake: a bad firewall rule, wrong authentication settings on a new server, or one unpatched host in a fleet of a thousand.

These people are usually inside the organization and responsible for installing, maintaining, and patching systems. They are often well trained.

- **Accident:** the person knows the work and makes an implementation mistake.
- **Negligence:** failure to exercise appropriate care. The lesson uses work performed without adequate knowledge as an example; a mistake alone does not establish negligence.

## Competitor

Competitors are hard to defend against. Goals include denial of service, stealing corporate secrets (espionage), and damaging reputation so customers leave.

- Resources: usually deep pockets
- The attacks are illegal and unethical; committed competitors often proceed anyway
- Examples: DoS during a popular event, stealing a customer list, corrupting manufacturing databases, taking financial information for their own use

## State-sponsored / government

Governments attack other governments across the internet daily. Goals include learning another government's plans, acting on a philosophical difference between countries, or disrupting normal operations.

- An **APT** (advanced persistent threat) is a sustained, well-resourced threat pursuing objectives over time. State sponsorship is a common association, not a requirement.
- Sophistication: often the highest, because a country can bring large resources.
- Targets: military control, utilities, financial control.
- The lesson uses **Stuxnet** as an example of sophisticated disruption of industrial equipment.

## Attribute summary

| Actor | Location | Resources | Sophistication | Typical motivations |
| --- | --- | --- | --- | --- |
| Organized crime | Usually external | High | High (hired skill) | Money, ransomware |
| Terrorist | Almost always external | Often limited; some well funded | Often limited, rising | Chaos, ideology, politics |
| Unskilled attacker | Usually external; can be internal | Low | Low (uses others' scripts) | Disruption, data theft, philosophy |
| Hacktivist | Usually external | Usually low; sometimes sponsored | Varies | Philosophy, revenge, chaos, publicity |
| Insider | Internal | Uses the org's own resources | Knows the environment | Revenge, financial gain |
| Accidental | Internal (trusted IT) | Org systems | Trained or untrained | None; mistake or negligence |
| Competitor | External | High | Enough to run DoS, theft, sabotage | Espionage, disruption, reputation, money |
| State-sponsored | External | Very high | Highest | Espionage, disruption, APT persistence |

## Exam checklist

- Identify actor type from location, funding, sophistication, and motivation.
- Ransomware + financial demand → consider extortion; investigate attribution separately.
- Unskilled attacker → downloaded scripts, low funding.
- Hacktivist → philosophical / revenge / chaos; defacement and leaks.
- Insider → already inside; knows critical systems.
- Accident vs deliberate harm: look for evidence of intent, not just a large loss.
- State actors: APT, highest sophistication, Stuxnet example.

## Example: the same missing design files

An engineer shares drawings with the wrong customer by mistake. That supports **accidental disclosure**. Evidence that the engineer deliberately sold the drawings changes the answer to **malicious insider**, with a **financial** motive. A rival paying for them is the **competitor** seeking **intellectual property** through **espionage**. The asset, the actor and the reason are separate answers.

Other close calls:

- **Influence** seeks to change others' decisions. **Notoriety** seeks recognition for the actor.
- **Extortion** uses pressure or a threat to demand something. **Revenge** seeks to punish someone.
- **Ideological** describes a cause; **political** points to policy or power. **Fear/chaos** describes the intended public effect.
- **General curiosity** means wanting to know or understand. An **ethical** motive means trying to prevent harm, for example reporting an accidental exposure to its owner. Good intentions do not confer authorization.

## Exam traps

- A contractor with trusted access can present insider risk even when another company pays their salary.
- Skill, funding and motive are separate. An expensive incident does not prove an expensive operation.
- Public protest suggests hacktivism; a goal of widespread fear is a stronger terrorism clue. Don't assign either label from downtime alone.

**Memory cue:** Who acted? Why? With what access and resources?

Related: [Threat vectors](threat-vectors-and-sources.md) · [Social engineering](social-engineering.md) · [Malware](malware.md)

## Sources

- [CompTIA objectives](../../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) — 2.2, actor categories, motivations and attributes.
- [Threat actors](../../video-summaries/transcripts/18-threat-actors-comptia-security-sy0-801-v8-2-2.txt) — actor profiles from organized crime through state sponsorship.
- [Advanced persistent threats](../../video-summaries/transcripts/19-advanced-persistent-threats-comptia-security-sy0-801-v8-2-3.txt) — opening discussion of resources and sponsorship.
- [Human vectors](../../video-summaries/transcripts/29-human-threat-vectors-comptia-security-sy0-801-v8-2-3.txt) — on-site contractor access.
- [NIST SP 800-30 Rev. 1](../../source-material/text/NIST.SP.800-30r1_Risk_Assessment.txt) — Appendix D, adversarial and accidental sources, capability and intent.
