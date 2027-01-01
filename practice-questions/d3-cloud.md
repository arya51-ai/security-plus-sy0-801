# Practice: Cloud Architecture

[Study note](../study-notes/03-security-architecture/cloud.md) · [Objective 3.1](../source-material/text/CompTIA_Security_SY0-801_Exam_Objectives_2.0.txt) · [NIST cloud models](../source-material/d3/nist-cloud.txt) · [Shared responsibility](../source-material/d3/shared.txt) · [IaC](../source-material/d3/iac.txt) · [Serverless](../source-material/d3/serverless.txt) · [Multicloud](../source-material/d3/multicloud.txt)

## 1
Independent laboratories jointly fund a cloud reserved for institutions that meet their shared research policies. A commercial vendor operates the facilities. Which deployment model fits?
- A. Public
- B. Community
- C. Private
- D. Hybrid

**Answer:** B
**Explanation:** Exclusive use by several organizations with shared requirements defines a community cloud. The facility operator does not determine the model.
**Not A:** A public cloud is offered to the general public. This environment is reserved for labs that meet shared research policies.
**Not C:** A private cloud is exclusive to one organization. Several independent laboratories share this reserved cloud.
**Not D:** Hybrid means distinct clouds are connected for portability. The question asks who may use this reserved environment.

## 2
A retailer connects its private cloud to a public cloud so its ordering application can move excess processing there during holiday peaks. Which term specifically describes how those environments work together?
- A. Serverless computing
- B. Infrastructure as a Service
- C. Community cloud
- D. Hybrid cloud

**Answer:** D
**Explanation:** Distinct cloud environments are connected to support workload portability. The deciding feature is the integration, not the number of vendors.
**Not A:** Serverless means the customer does not manage servers. The retailer is connecting two cloud environments for overflow.
**Not B:** IaaS is a service layer for rented infrastructure. The term for linked private and public clouds is hybrid.
**Not C:** A community cloud is reserved for organizations with shared needs. This retailer is linking its own two environments.

## 3
A business buys hosted accounting from one cloud provider and an unrelated design platform from another. The two services do not exchange workloads. Which conclusion is directly supported?
- A. The business uses multicloud services
- B. The services form a hybrid cloud
- C. The providers form a community cloud
- D. Either service can take over for the other

**Answer:** A
**Explanation:** Two cloud providers establish multicloud use. Neither interoperability nor failover capability follows from buying both services.
**Not B:** Hybrid requires the environments to be connected for workload movement. These two services do not exchange workloads.
**Not C:** A community cloud is exclusive to a group with shared requirements. Buying two public services does not create that.
**Not D:** Using two providers does not prove either service can take over. Failover needs data, capacity and a usable path.

## 4
A team rents virtual machines and installs its own guest operating system and database. The provider maintains the physical hosts. Who normally applies guest operating system updates under this arrangement?
- A. The physical server manufacturer that built the hosts
- B. The application subscribers
- C. The customer that controls the guest OS
- D. The cloud provider's facility team

**Answer:** C
**Explanation:** This is an IaaS arrangement in which the customer controls the guest operating system. Maintaining the physical host is a different responsibility.
**Not A:** The manufacturer built the hardware. Guest OS updates belong to whoever operates the virtual machines.
**Not B:** Application subscribers use the finished service. This team installed its own OS and database on rented VMs.
**Not D:** The facility team maintains the provider's buildings and hosts. The customer patches the guest operating system.

## 5
A function runs whenever a customer uploads a product image. The platform handles server patching and runtime capacity. Which action remains the application team's responsibility?
- A. Replace faulty host disks
- B. Limit the function identity to needed image access
- C. Schedule maintenance of the physical compute hosts
- D. Allocate physical servers for each invocation

**Answer:** B
**Explanation:** Serverless infrastructure management does not determine what business data a function should access. The customer defines the trigger, code and appropriate permissions.
**Not A:** Replacing host disks is provider infrastructure work. Serverless platforms handle that layer.
**Not C:** Host maintenance is the provider's job in this function service. The team still owns the function's permissions.
**Not D:** The platform allocates capacity per invocation. The team does not place physical servers for each upload.

## 6
An administrator fixes the same network setting by hand in six environments. Three months later, those environments have drifted apart again. Which change best supports reproducible deployments and review?
- A. Deploy reviewed infrastructure as code
- B. Increase the number of cloud regions
- C. Archive a screenshot after each manual change
- D. Place every environment in the same subnet

**Answer:** A
**Explanation:** Infrastructure as Code makes the intended configuration reviewable and repeatable. Screenshots document a moment but do not deploy the approved state.
**Not B:** More regions do not stop hand-edited settings from drifting. The environments need a repeatable definition.
**Not C:** A screenshot records one moment. It does not deploy the approved state or keep six environments aligned.
**Not D:** One shared subnet does not make configurations match. Drift came from manual edits, not from separate networks.

## 7
A company leases an off-site cloud exclusively for its own departments. A third party runs it, and the departments provision resources on demand. Which detail establishes that this is a private cloud?
- A. The facility is off-site
- B. The provider administers the hardware
- C. Resources can be provisioned on demand
- D. Use is reserved for one organization

**Answer:** D
**Explanation:** A private cloud serves one organization even if operated off-site. On-demand provisioning is common to other cloud models as well.
**Not A:** Off-site location does not decide the model. A private cloud can be vendor-run away from the company's buildings.
**Not B:** A third party can administer hardware for private, public or community clouds. Exclusive use is the private-cloud clue.
**Not C:** On-demand provisioning is a general cloud trait. Public and community clouds also let users provision resources.
