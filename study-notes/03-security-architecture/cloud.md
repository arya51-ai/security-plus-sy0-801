# Cloud Architecture

**Domain:** 3.0 Security Architecture (19%)
**Objective:** 3.1 Compare and contrast security implications of different architecture models

“A vendor runs our private cloud” makes sense. **Private** tells you who may use it. **Vendor-run** tells you who operates it. Neither tells you who patches a particular application.

## Recognize cloud computing

NIST describes five characteristics: consumers provision resources themselves on demand, reach them over a network, draw from a shared pool, expand or release capacity rapidly, and have usage measured. **Elasticity** includes shrinking again. **Measured service** means usage can be tracked; it doesn't promise a lower bill.

## Deployment models: who shares the environment?

| Model | Decisive clue | Security question |
| --- | --- | --- |
| Private | Exclusive to one organization, possibly with several internal departments. May be off-site and third-party operated. | Who administers it, and how are departments separated? |
| Community | Reserved for organizations with shared needs, such as hospitals operating under common policies. | Who qualifies, sets the common rules and reviews member access? |
| Public | Provider offers cloud services to the general public. | Does each tenant correctly restrict its own identities and data? |
| Hybrid | Distinct cloud environments remain separate but are connected to enable data or application portability. | Which workloads and data can cross the boundary, and under which rules? |

**Multicloud** means using at least two cloud providers. A company may buy email from one and analytics from another without integrating them. That establishes multicloud, not necessarily hybrid. Linking a private cloud to a public cloud for overflow capacity is a classic hybrid example. A design can meet both descriptions.

Provider diversity can reduce dependence on one supplier. It also means reconciling different policies, APIs, tools and service agreements. To claim resilience, demonstrate that a second environment has current data, sufficient capacity and a usable access path when the first is down.

## Shared responsibility: who maintains which layer?

Start with the resource the customer receives. In all three examples, the customer still needs to govern access to its data and identities.

- **Infrastructure as a Service (IaaS):** rent compute, storage and networking. The provider operates physical infrastructure. The customer controls the guest operating system, deployed software and configurable network rules. Think *patch my VM*.
- **Platform as a Service (PaaS):** deploy applications on a provider-managed platform. The customer owns the application logic, its data, permissions and available configuration. Think *deploy my app*.
- **Software as a Service (SaaS):** use the provider's application. The customer still assigns users and configures available sharing controls. Think *configure my tenant*.

Service contracts determine the precise split. If a payroll report is shared with every employee, replacing the provider's hardware cannot correct the customer's sharing decision.

## Serverless: follow the event

**Serverless** means the customer need not provision or manage the underlying servers. In an event-driven function service such as AWS Lambda, an event triggers a function and the provider supplies execution capacity, maintains the servers and scales the runtime.

**Worked example:** A receipt upload triggers a thumbnail generator. It needs to read receipts from the intake area and write previews to a specific destination. Give its service identity those actions only. The provider handles host maintenance; the retailer must choose permitted triggers, restrict data access, test its code and monitor executions. A short-lived function with excessive permissions still has excessive permissions.

## Infrastructure as Code (IaC): define the environment

**IaC** represents infrastructure in versioned definitions. A declarative file describes the desired state, such as a network, two application instances and their access rules. Automation creates or updates the resources. **Configuration drift** means the running environment has diverged from the intended state.

1. An operator notices that staging and production allow different network paths despite identical requirements.
2. Compare each environment with its approved definition. Identify whether the difference was an authorized exception or an unrecorded change.
3. Review and test the corrected definition in staging. Deploy the approved version and verify the resulting rules.
4. Keep the definition for rebuilds. Restore application data separately; a description of a database is not a copy of its records.

IaC makes good configurations repeatable. An overly broad rule in a common template is repeatable too. That is why review belongs *before* deployment.

## Exam traps

- A public cloud can contain private records. Public describes the service's audience.
- Several regions of one provider do not establish multicloud.
- Shared compliance interests alone do not create a community cloud. Look for exclusive use by the community.
- Serverless shifts infrastructure management, not accountability for code or data.
- For “which model?” separate the deployment, the service layer and the automation method before answering.

Related: [Architecture models](architecture-models.md) · [Identity management](identity-management.md) · [Data placement](data-protection.md) · [Recovery](resilience-and-recovery.md) · [Practice](../../practice-questions/d3-cloud.md)

## Sources

- [CompTIA SY0-801 objectives](../../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt), §3.1, Cloud.
- [NIST SP 800-145](../../source-material/d3/nist-cloud.txt), §2, Essential Characteristics, Service Models and Deployment Models; [Microsoft shared responsibility](../../source-material/d3/shared.txt), Division of responsibility.
- [Google Cloud multicloud](../../source-material/d3/multicloud.txt), definition, management and networking; [NIST SP 800-144](../../source-material/d3/nist-public-cloud.txt), Data Location and Data Ownership.
- [AWS Lambda](../../source-material/d3/serverless.txt), Event Functions; [Microsoft IaC](../../source-material/d3/iac.txt), configuration drift and declarative definitions.
- [NIST SP 800-53r5](../../source-material/d3/nist-controls.txt), AC-6 and CM-3; [CSF 2.0](../../source-material/text/NIST.CSWP.29_CSF_2.0.txt), PR.AA-05, PR.DS-11, PR.IR-04 and RC.RP-05.
