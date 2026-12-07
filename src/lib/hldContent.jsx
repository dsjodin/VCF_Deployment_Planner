import { al as u, b as h } from "../main.jsx";
function f(t) {
  return [...t.managementDomain.clusters, ...t.workloadDomains.flatMap((e) => e.clusters)];
}
const p = "(before tiering overhead)";
const g =
  "the NVMe must be locally attached and dedicated Mixed-Use Enterprise media rated 3 DWPD or higher, endurance class D or above (7300 TBW or more) and performance class F or G, and the same physical NVMe drive must not be mixed between memory tiering and vSAN";
function w(t, e, r) {
  const i = r || "the organization";
  const n = t.managementDomain.clusters.reduce((a, o) => a + o.hostCount, 0);
  const s = t.workloadDomains.length;
  const c = t.managementDomain.architecture === "consolidated" ? "Consolidated" : "Standard";
  return {
    overview: `This High-Level Design (HLD) document describes the architecture and design for a VMware Cloud Foundation ${t.version} deployment for ${i}. The design provides a comprehensive software-defined data center (SDDC) solution that delivers integrated compute, storage, networking, and management capabilities.`,
    scope: `The scope of this design encompasses the complete VMware Cloud Foundation infrastructure including the management domain with ${n} hosts using a ${c.toLowerCase()} architecture model${s > 0 ? `, and ${s} workload domain${s > 1 ? "s" : ""} for production workloads` : ""}. The design addresses all aspects of the VCF deployment including networking, storage, security, and operations management.`,
    objectives: [
      "Deploy a production-ready VMware Cloud Foundation infrastructure",
      "Provide high availability and fault tolerance for all management components",
      "Enable automated workload provisioning and lifecycle management",
      "Implement software-defined networking with NSX for security and micro-segmentation",
      `Deliver ${e ? `${e.totals.totalStorageTB.toFixed(0)} TB of` : "scalable"} storage capacity using ${t.managementDomain.storageType.type.toUpperCase()}`,
      "Meet defined capacity requirements with planned growth capability",
    ],
    successFactors: [
      "All VCF management components deployed and operational",
      "Network connectivity validated across all VLANs and segments",
      "Storage pools provisioned with required capacity and redundancy",
      "Successful workload migration or deployment validation",
      "Operations monitoring and alerting configured and tested",
    ],
  };
}
function b(t, e, r) {
  var c;
  const i = r || "The organization";
  const n = e == null ? undefined : e.totals.totalEffectiveMemoryGB;
  const s = n !== undefined;
  return {
    businessRequirements: [
      {
        id: "BR-001",
        requirement: `${i} requires a private cloud infrastructure to support business-critical applications`,
        priority: "High",
      },
      {
        id: "BR-002",
        requirement: "The solution must provide high availability with minimal downtime",
        priority: "High",
      },
      {
        id: "BR-003",
        requirement: "Infrastructure must be scalable to accommodate future growth",
        priority: "Medium",
      },
      {
        id: "BR-004",
        requirement: "The platform must support automated provisioning and self-service capabilities",
        priority: "Medium",
      },
      {
        id: "BR-005",
        requirement: "Security and compliance requirements must be met for all workloads",
        priority: "High",
      },
    ],
    technicalRequirements: [
      {
        id: "TR-001",
        requirement: `Minimum ${(e == null ? undefined : e.totals.totalCpu) || "N/A"} CPU capacity (physical cores) for compute workloads`,
        priority: "High",
      },
      {
        id: "TR-002",
        requirement: `Minimum ${(e == null ? undefined : e.totals.totalRamGB) || "N/A"} GB ${s ? "physical DRAM " : ""}memory for virtualized workloads`,
        priority: "High",
      },
      {
        id: "TR-003",
        requirement: `Minimum ${((c = e == null ? undefined : e.totals.totalStorageTB) == null ? undefined : c.toFixed(1)) || "N/A"} TB usable storage capacity`,
        priority: "High",
      },
      {
        id: "TR-004",
        requirement: "Network throughput minimum of 25 Gbps per host",
        priority: "Medium",
      },
      {
        id: "TR-005",
        requirement: `Storage must provide FTT=${t.managementDomain.storageType.ftt} redundancy`,
        priority: "High",
      },
      {
        id: "TR-006",
        requirement: "All management components must be highly available",
        priority: "High",
      },
      ...(s
        ? [
            {
              id: "TR-007",
              requirement: `Minimum ${n} GB effective memory ${p} — physical DRAM extended by NVMe-backed tiered memory. NVMe tier capacity must be at least as large as the DRAM it extends.`,
              priority: "Medium",
            },
          ]
        : []),
    ],
    solutionRequirements: [
      {
        id: "SR-001",
        requirement: `VMware Cloud Foundation version ${t.version} deployment`,
        priority: "High",
      },
      {
        id: "SR-002",
        requirement: `${t.managementDomain.architecture === "consolidated" ? "Consolidated" : "Standard"} architecture deployment model`,
        priority: "High",
      },
      {
        id: "SR-003",
        requirement: `${t.managementDomain.storageType.type === "nfs" ? `NFS ${t.managementDomain.storageType.nfsVersion || "v3"}` : t.managementDomain.storageType.type.toUpperCase()} for primary storage`,
        priority: "High",
      },
      {
        id: "SR-004",
        requirement: "NSX for network virtualization and security",
        priority: "High",
      },
      {
        id: "SR-005",
        requirement: "VCF Operations for monitoring and capacity management",
        priority: "Medium",
      },
      {
        id: "SR-006",
        requirement: "VCF Automation for workload provisioning",
        priority: "Medium",
      },
    ],
  };
}
function T(t) {
  const e = f(t).filter((a) => {
    var o;
    var d;
    return ((d = (o = a.hostSpec) == null ? undefined : o.memoryTiering) == null ? undefined : d.enabled) === true;
  });
  if (e.length === 0) {
    return null;
  }
  const r = e.reduce((a, o) => a + o.hostCount, 0);
  const i = [...new Set(e.map((a) => u(a.hostSpec.memoryTiering.dramNvmeRatio)))].sort((a, o) => a - o);
  const n = i.map((a) => `1:${a}`).join(", ");
  const c =
    i.length === 1 && i[0] === 1
      ? "This design adopts that documented default; published results in the VCF 9.0 Memory Tiering Performance whitepaper are reported at 1:1."
      : `This design departs from the documented default (${n}); published results in the VCF 9.0 Memory Tiering Performance whitepaper are reported at 1:1 only, so this ratio should be proven under the customer's own workload before production use.`;
  return {
    category: "compute",
    decision: `Enable NVMe memory tiering on ${r} ESX host${r === 1 ? "" : "s"} across ${e.length} cluster${e.length === 1 ? "" : "s"} at a DRAM:NVMe ratio of ${n}`,
    rationale: `NVMe memory tiering became generally available in VMware Cloud Foundation 9.0 and extends physical DRAM with locally attached NVMe capacity. Per VMware documentation the default ratio is 1:1, doubling addressable host memory, and the NVMe tier must be at least as large as the DRAM it extends. ${c} The VCF 9.0 Memory Tiering Performance whitepaper reports up to 2x VM density, up to 40% TCO saving, and under 10% performance loss across the VMmark, Login Enterprise, DVD Store, and HammerDB benchmark set.`,
    implications: `Sizing: per VMware guidance, candidate hosts should sit at or below 50% active memory relative to DRAM, with 10-30% typical; the whitepaper reports cold pages beginning to tier at roughly 80% DRAM consumption. Devices: per VMware documentation ${g}. Workload design: the whitepaper reports that host large pages are disabled by default on an ESX host configured for memory tiering, which should be factored into database workload design; per VMware documentation memory overcommit must not be applied while tiering is activated. VCF 9.0 restricts the VM types that can run on a tiered host — security (SEV/SGX/TDX), low-latency, Fault Tolerance and nested-virtualisation VMs — and VCF 9.1 reportedly lifts most of those restrictions so that such VMs power on. Separately from those product restrictions, VMware guidance is not to place monster VMs (larger than 32 vCPUs and 512 GB DRAM) on tiered hosts; no VMware source states that this guidance changes in VCF 9.1, so it should be treated as applying to both versions. Operations: per VMware documentation vMotion of tiered VMs takes 1.5x to 2x longer, with measured switchover downtime reported under one second. Reporting: effective memory figures in this document are DRAM plus NVMe tier ${p}; physical DRAM totals are reported separately and are never inflated by the tier.`,
    decisionType: "Recommendation",
    relatedRequirements: ["TR-007"],
  };
}
const S = {
  objectivesIntro:
    "The design objectives establish the foundational goals and success criteria for this VMware Cloud Foundation deployment. These objectives align with the organization's strategic IT initiatives and define the expected outcomes from the infrastructure investment. Each objective has been validated against business requirements and technical feasibility to ensure a successful deployment that delivers measurable value.",
  objectives: [
    {
      title: "Private Cloud Infrastructure",
      description:
        "Deploy a highly available, enterprise-grade private cloud infrastructure based on VMware Cloud Foundation. This provides a consistent operational model across all infrastructure domains, enabling workload mobility and simplified management through a unified software-defined data center (SDDC) platform.",
    },
    {
      title: "Software-Defined Infrastructure",
      description:
        "Deliver software-defined compute, storage, and networking capabilities that abstract physical resources into programmable pools. This approach enables infrastructure agility, automated provisioning, and policy-driven resource allocation while reducing dependency on hardware-specific configurations.",
    },
    {
      title: "Workload Automation",
      description:
        "Enable automated workload provisioning and lifecycle management through VCF Automation. This empowers development teams with self-service capabilities, standardized deployment blueprints, and governance controls that accelerate application delivery while maintaining compliance.",
    },
    {
      title: "Operational Excellence",
      description:
        "Implement comprehensive monitoring, alerting, and operations management through VCF Operations. This provides proactive capacity planning, performance optimization, and predictive analytics to maximize infrastructure efficiency and prevent service disruptions.",
    },
    {
      title: "Scalable Capacity",
      description:
        "Meet current capacity requirements while providing headroom for planned growth and workload expansion. The modular architecture enables non-disruptive scaling of compute, storage, and network resources as business demands evolve.",
    },
    {
      title: "Security and Compliance",
      description:
        "Ensure robust security posture through NSX micro-segmentation, distributed firewall policies, and zero-trust network architecture. This enables granular workload isolation, regulatory compliance, and defense-in-depth security without compromising application performance.",
    },
  ],
  assumptionsIntro:
    "The following assumptions represent prerequisites and environmental conditions that must be in place for successful deployment. These have been documented during the discovery and planning phases and should be validated prior to implementation.",
  assumptions: [
    "All server hardware meets VMware VCF Hardware Compatibility List (HCL) requirements",
    "Physical network infrastructure is pre-configured per VCF networking requirements",
    "DNS and NTP services are available and properly configured",
    "Required IP addresses and VLANs have been allocated per the design specifications",
    "Active Directory or LDAP is available for identity federation (if required)",
    "Appropriate licenses for all VMware products have been procured",
    "Physical datacenter meets power, cooling, and rack space requirements",
  ],
  constraints: [
    "Design must adhere to VMware Cloud Foundation validated design principles",
    "Hardware must be sourced from VMware-certified vendors",
    "Network design must comply with VCF networking requirements including MTU and VLAN specifications",
    "Storage design must meet VCF requirements for boot and capacity devices",
  ],
};
const l = {
  managementDomain:
    "The management domain serves as the control plane for the entire VMware Cloud Foundation environment. It hosts all critical management components including SDDC Manager, vCenter Server, NSX Manager, and optional operations tools. This domain is architecturally separated from workload domains to ensure management plane stability and security isolation. The management domain design directly impacts the organization's ability to manage, monitor, and maintain the private cloud infrastructure effectively.",
  managementConfig:
    "The management domain configuration defines the foundational architecture that supports all VCF operations. The architecture model selection (Standard vs. Consolidated) balances resource efficiency against management plane isolation requirements. High Availability and Distributed Resource Scheduler settings ensure management workloads remain operational during host failures and are optimally placed for performance.",
  vcenter:
    "vCenter Server provides the centralized management control point for ESX hosts, virtual machines, and associated resources. In VCF, the management domain vCenter orchestrates all SDDC Manager operations and manages the management workloads. Each workload domain deploys a dedicated vCenter Server to maintain administrative boundaries and support independent lifecycle management. This architecture enables role-based access control, separate backup policies, and workload-specific configuration.",
  nsx: "NSX delivers software-defined networking across the entire VCF infrastructure, providing network virtualization, security, and automation capabilities. Deployed as a highly available three-node cluster, NSX Manager serves as the management and control plane for all network services. NSX enables micro-segmentation for workload isolation, distributed firewall for east-west traffic inspection, and overlay networking for multi-tenancy and workload mobility.",
  compute:
    "The compute architecture defines the server hardware specifications and cluster configurations that provide the processing power and memory for all workloads. Hardware standardization across hosts simplifies operations, ensures predictable performance, and enables effective resource pooling. The specifications have been sized to accommodate both management components and projected workload requirements with appropriate overhead for growth.",
  hostHardware:
    "Host hardware specifications have been selected to balance performance, capacity, and cost-effectiveness while meeting VMware compatibility requirements. The processor configuration provides sufficient computational power for virtualized workloads with room for consolidation. Memory sizing accounts for both running workloads and vSphere overhead, while network adapter specifications ensure bandwidth availability for all traffic types including vMotion, vSAN, and workload traffic.",
  cluster:
    "Cluster configuration determines how physical hosts are organized into logical resource pools. Each cluster operates as an independent failure domain with shared storage and network connectivity. The cluster design supports workload mobility through vMotion, automated resource balancing via DRS, and fault tolerance through HA restart capabilities. These features combine to deliver the high availability and performance consistency expected from enterprise infrastructure.",
  storage:
    "The storage architecture provides the persistent data tier for the VCF environment. Storage design decisions directly impact application performance, data protection capabilities, and operational costs. VMware vSAN delivers software-defined storage integrated with the hypervisor layer, eliminating the need for external storage arrays while providing enterprise-grade features including encryption, deduplication, and compression.",
  storageConfig:
    "Storage configuration parameters define the data protection level and space efficiency trade-offs. The Failures to Tolerate (FTT) setting determines how many simultaneous component failures the system can sustain without data loss. RAID policy selection balances protection overhead against usable capacity. These settings apply to the default storage policy; custom policies can be created for workloads with specific performance or availability requirements.",
  storagePolicies:
    "Storage policies in vSAN enable per-workload customization of data protection and performance characteristics. The default policy defined during VCF deployment applies to management components. Post-deployment, administrators can create additional policies for different workload tiers—for example, higher FTT for mission-critical applications or stripe width adjustments for I/O-intensive workloads.",
  network:
    "The network architecture provides connectivity for all VCF components and workloads. Network design encompasses physical switching, VLAN segmentation, IP addressing, and infrastructure services. Proper network configuration is critical for VCF operation—management traffic, vMotion, vSAN replication, and workload overlay traffic each have specific bandwidth and latency requirements that must be satisfied.",
  vlanConfig:
    "VLAN configuration provides Layer 2 segmentation for different traffic types within the VCF environment. Each network segment serves a specific purpose: management traffic for component communication, vMotion for live migration, vSAN for storage replication, and overlay networks for workload connectivity. VLAN isolation enhances security by controlling traffic flow and enables QoS policies for traffic prioritization.",
  ipAddressing:
    "IP addressing defines the network identity for all VCF components and services. The addressing scheme must accommodate initial deployment components plus anticipated growth in hosts, workloads, and additional domains. Proper IP planning prevents addressing conflicts and enables efficient network management and troubleshooting.",
  dnsConfig:
    "DNS services are critical infrastructure dependencies for VCF. All management components require forward and reverse DNS resolution for proper operation. The DNS configuration must be validated prior to deployment, as SDDC Manager uses DNS extensively for component discovery and communication.",
  ntpConfig:
    "Time synchronization via NTP ensures all VCF components operate with consistent timestamps. Accurate time is essential for certificate validation, log correlation, and distributed system coordination. All hosts and management appliances synchronize to the configured NTP sources.",
  operations:
    "Operations and automation components provide the tooling required for effective infrastructure management at scale. VCF Operations delivers monitoring, alerting, and capacity analytics while VCF Automation enables self-service provisioning with governance controls. Together, these platforms transform manual infrastructure operations into a streamlined, policy-driven operational model.",
  deploymentModel:
    "The deployment model determines how operations components are distributed across the infrastructure. Enterprise deployments typically separate analytics and collection functions for scalability, while smaller environments may use consolidated configurations. The selected model balances operational complexity against resource requirements.",
  vcfOperations:
    "VCF Operations (formerly vRealize Operations) provides continuous monitoring and analytics for the entire infrastructure stack. The platform collects metrics from all VCF components, applies machine learning for anomaly detection and capacity forecasting, and provides actionable recommendations for optimization. Custom dashboards and alerting enable proactive infrastructure management and rapid issue resolution.",
  vcfAutomation:
    "VCF Automation (formerly vRealize Automation) enables Infrastructure as Code and self-service provisioning capabilities. Development teams can request infrastructure through a service catalog with standardized blueprints that enforce organizational policies. Approval workflows, quota management, and lease policies provide governance without impeding agility.",
  workloadDomains:
    "Workload domains provide isolated resource pools for customer workloads, separate from the management domain. Each workload domain operates with dedicated vCenter Server and NSX Manager instances, enabling independent lifecycle management and administrative boundaries. Organizations can create multiple workload domains to align with business units, security requirements, or application tiers.",
  sizingSummary:
    "The resource sizing summary provides a consolidated view of infrastructure requirements for capacity planning and procurement. These calculations account for management overhead, high availability reservations, and planned growth headroom. The sizing data enables accurate infrastructure ordering and validates that the design meets stated capacity objectives.",
  appendices:
    "The appendices provide detailed reference information for implementation teams. This includes complete IP address allocations, VLAN assignments, and terminology definitions. These tables serve as authoritative references during deployment and ongoing operations.",
  enterpriseResilience:
    "This section documents the enterprise resilience features configured for this deployment. These features extend the standard VCF architecture with site-level redundancy, fault isolation across availability zones, and multi-rack network connectivity to deliver the highest levels of infrastructure availability.",
  stretchedCluster:
    "Stretched vSAN clustering extends a single vSAN cluster across two geographically separated data sites with a witness host at a third site providing quorum. This architecture enables transparent workload failover between sites and ensures data availability during a complete site failure. The stretched cluster maintains synchronous data replication between sites, with the witness host arbitrating split-brain scenarios.",
  witnessHost:
    "The witness host is a lightweight ESX appliance deployed at a third site, separate from both data sites. It participates in the vSAN cluster as a witness-only component, providing the tiebreaker vote for cluster quorum without storing workload data. The witness host must have network connectivity to both data sites within the specified latency requirements.",
  networkLatency:
    "Network latency between data sites and to the witness host directly impacts stretched cluster performance and data consistency. VMware specifies strict latency requirements: data site-to-site latency must remain below 5ms RTT for production workloads, while witness site latency may be up to 200ms RTT. Bandwidth between data sites must be sufficient for synchronous vSAN replication traffic.",
  stretchedStorage:
    "The stretched storage policy governs how data is replicated across sites in a stretched vSAN cluster. The Primary Failures to Tolerate (PFTT) value is always 1, ensuring data survives a complete site failure. The Secondary Failures to Tolerate (SFTT) value determines additional redundancy within each site for component-level failures. Site affinity controls whether VMs preferentially read from a specific site's data copies.",
  availabilityZones:
    "Availability zones provide fault isolation by distributing infrastructure across independent failure domains. Each zone operates with its own power, cooling, and network paths, ensuring that a failure in one zone does not impact workloads in other zones. Zone-aware workload placement policies automatically distribute VMs across zones for maximum resilience.",
  multiRackNetwork:
    "The multi-rack network design provides connectivity between hosts distributed across multiple physical racks. This topology ensures that all VCF traffic types — management, vMotion, vSAN, and NSX overlay — can traverse rack boundaries with the required bandwidth and latency characteristics. The network design supports both stretched Layer 2 and routed Layer 3 topologies depending on the deployment requirements.",
};
const v = {
  workloadDomains:
    "Workload domains provide isolated resource pools for customer workloads, separate from the management domain. Each workload domain operates with a dedicated vCenter Server. In VCF 9.1 a workload domain either deploys its own NSX Manager instance or joins the management domain's NSX Manager, which reduces the resources needed to run NSX. Organizations can create multiple workload domains to align with business units, security requirements, or application tiers.",
  managementDomain:
    "The management domain serves as the control plane for the entire VMware Cloud Foundation environment. In VCF 9.1, the standalone Fleet Manager appliance is replaced by Fleet Lifecycle and SDDC Lifecycle services running inside the VCF Management Services (VCFMS) cluster on the primary instance. Together with vCenter Server and NSX Manager, these services form the management plane while preserving management-domain isolation from workload domains.",
  vcenter:
    "vCenter Server provides the centralized management control point for ESX hosts, virtual machines, and associated resources. In VCF 9.1, the management domain vCenter is paired with Fleet Lifecycle and SDDC Lifecycle services running inside the VCF Management Services (VCFMS) cluster on the primary instance. Each workload domain deploys a dedicated vCenter Server to maintain administrative boundaries and support independent lifecycle management. This architecture enables role-based access control, separate backup policies, and workload-specific configuration.",
  dnsConfig:
    "DNS services are critical infrastructure dependencies for VCF. All management components require forward and reverse DNS resolution for proper operation. In VCF 9.1, this includes the VCF Management Services (VCFMS) cluster and its lifecycle services on the primary instance. The DNS configuration must be validated prior to deployment so those services, vCenter Server, and NSX Manager can resolve and communicate consistently.",
};
function C(t, e) {
  if (h(t ?? "")) {
    return v[e] ?? l[e];
  } else {
    return l[e];
  }
}
const m = {
  vsan: "VMware vSAN provides software-defined storage by aggregating local storage devices from ESX hosts into a shared datastore. The design implements vSAN with the specified FTT (Failures to Tolerate) policy to ensure data availability. vSAN storage policies can be customized per workload for specific performance and availability requirements.",
  vsanEsa:
    "VMware vSAN ESA (Express Storage Architecture) provides next-generation software-defined storage with enhanced performance and efficiency. vSAN ESA leverages modern NVMe storage devices and includes native compression and deduplication enabled by default, providing improved storage efficiency and reduced capacity requirements.",
};
function k(t, e, r) {
  switch (t.toLowerCase()) {
    case "vsan-esa":
      return m.vsanEsa;
    case "vsan":
      return m.vsan;
    case "nfs": {
      const i = e || "v3";
      return `The deployment uses NFS ${i}${i === "v4.1" && r ? " with Kerberos authentication" : ""} as the primary storage platform, providing the required capacity and performance for VCF management and workload components.`;
    }
    default:
      return `The deployment uses ${t.toUpperCase()} as the primary storage platform, providing the required capacity and performance for VCF management and workload components.`;
  }
}
export { S as D, p as E, g as M, l as S, w as a, C as b, k as c, b as d, T as g };
