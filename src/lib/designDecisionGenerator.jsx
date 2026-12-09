import { vcfx } from "../vcfx/runtime.js";
import { b as isVcf91, w as sharesManagementNsx, Y as isVcf911, Z as vcfmsSizing } from "../main.jsx";
import { g as memoryTieringDecision } from "./hldContent.jsx";
function generateDesignDecisions(design) {
  var supervisorCluster;
  var enterpriseForStretched;
  var stretchedCluster;
  var enterpriseForAzs;
  var availabilityZones;
  var fleetConfig;
  const decisions = [];
  const is91 = isVcf91(design.version ?? "");
  const mgmt = design.managementDomain;
  const storage = mgmt.storageType;
  const opsAndAutomation = mgmt.operationsAndAutomation;
  const networkConfig = design.networkConfig;
  decisions.push({
    category: "architecture",
    decision: `Deploy ${mgmt.architecture === "consolidated" ? "Consolidated" : "Standard"} management architecture`,
    rationale:
      mgmt.architecture === "consolidated"
        ? "Consolidated architecture reduces hardware footprint by running management and initial workloads on shared infrastructure, suitable for smaller deployments or POCs."
        : "Standard architecture provides dedicated resources for management components, ensuring workload isolation and predictable management plane performance.",
    implications:
      mgmt.architecture === "consolidated"
        ? "Management and workload VMs share compute resources. Capacity planning must account for both. Future expansion may require migration to standard architecture."
        : "Dedicated hosts for management require additional hardware investment. Provides clear separation between management and workload resources.",
    decisionType: "Recommendation",
  });
  vcfx.consolidatedDecisions(mgmt).forEach((decision) => decisions.push(decision));
  decisions.push({
    category: "architecture",
    decision: `Deploy VMware Cloud Foundation version ${design.version}`,
    rationale: `VCF ${design.version} provides the latest features, security updates, and component versions. This version aligns with the organization's support and lifecycle requirements.`,
    implications: `All components will be deployed at VCF ${design.version} certified versions. Future upgrades will follow the VCF lifecycle management process.`,
    decisionType: "Fixed",
  });
  const mgmtHostCount = mgmt.clusters.reduce((sum, cluster) => sum + cluster.hostCount, 0);
  const firstCluster = mgmt.clusters[0];
  const hostSpec = firstCluster == null ? undefined : firstCluster.hostSpec;
  if (hostSpec) {
    decisions.push({
      category: "compute",
      decision: `Configure ${mgmtHostCount} ESX hosts in the management domain with ${hostSpec.cpuSockets * hostSpec.coresPerSocket} cores and ${hostSpec.ramGB} GB RAM per host`,
      rationale: `Host sizing provides sufficient resources for all management VMs with overhead for HA failover. ${hostSpec.cpuSockets}-socket configuration balances licensing costs with compute density.`,
      implications: `Total management domain capacity: ${mgmtHostCount * hostSpec.cpuSockets * hostSpec.coresPerSocket} cores, ${mgmtHostCount * hostSpec.ramGB} GB RAM. HA reservation reduces available capacity by one host equivalent.`,
      decisionType: "Recommendation",
    });
  }
  if (firstCluster != null && firstCluster.haEnabled) {
    decisions.push({
      category: "compute",
      decision: "Enable vSphere High Availability (HA) for all clusters",
      rationale:
        "HA ensures automatic VM restart in case of host failure, meeting availability requirements for management and workload VMs.",
      implications:
        "One host worth of resources is reserved for failover capacity. Admission control prevents over-commitment that would prevent VM restart during failure.",
      decisionType: "Fixed",
    });
  }
  if (firstCluster != null && firstCluster.drsEnabled) {
    decisions.push({
      category: "compute",
      decision: "Enable vSphere Distributed Resource Scheduler (DRS) in fully automated mode",
      rationale:
        "DRS automatically balances workload across cluster hosts, optimizing resource utilization and enabling automated host maintenance.",
      implications:
        "VMs may migrate between hosts based on resource demands. vMotion network must be properly sized for migration traffic.",
      decisionType: "Recommendation",
    });
  }
  const storageTypeLabel = storage.type.toUpperCase();
  decisions.push({
    category: "storage",
    decision: `Deploy ${storageTypeLabel} as primary storage with ${storage.capacityTB} TB raw capacity`,
    rationale: storage.type.includes("vsan")
      ? `vSAN provides integrated software-defined storage with tight vSphere integration. ${storage.type === "vsan-esa" ? "ESA architecture offers improved performance and simplified management." : "OSA provides proven reliability for production workloads."}`
      : "External storage provides separation of compute and storage layers, leveraging existing storage investments and expertise.",
    implications: `Storage overhead for ${storage.raidType.toUpperCase()} with FTT=${storage.ftt} reduces usable capacity. Regular monitoring of storage health and capacity is required.`,
    decisionType: "Recommendation",
  });
  decisions.push({
    category: "storage",
    decision: `Configure storage protection with FTT=${storage.ftt} using ${storage.raidType.toUpperCase()} policy`,
    rationale: `FTT=${storage.ftt} provides tolerance for ${storage.ftt} simultaneous component failure${storage.ftt > 1 ? "s" : ""}. ${storage.raidType === "raid1" ? "RAID-1 (mirroring)" : "RAID-5/6 (erasure coding)"} balances protection with capacity efficiency.`,
    implications: `Storage efficiency is ${storage.raidType === "raid1" ? "50%" : storage.raidType === "raid5" ? "75%" : "67%"} of raw capacity. Rebuild times depend on cluster size and workload.`,
    decisionType: "Recommendation",
  });
  decisions.push({
    category: "network",
    decision: `Configure ${(hostSpec == null ? undefined : hostSpec.nicCount) || 4} x ${(hostSpec == null ? undefined : hostSpec.nicSpeedGbps) || 25} Gbps network adapters per host`,
    rationale:
      "Multi-NIC configuration provides bandwidth for all traffic types (management, vMotion, vSAN, overlay) with redundancy for NIC failure.",
    implications:
      "Physical switch ports and cabling must match host NIC configuration. Network team coordination required for VLAN and MTU configuration.",
    decisionType: "Recommendation",
  });
  if (networkConfig.vsan.mtu >= 9000 || networkConfig.vmotion.mtu >= 9000) {
    decisions.push({
      category: "network",
      decision: "Enable Jumbo Frames (MTU 9000) for vSAN and vMotion networks",
      rationale:
        "Jumbo frames reduce CPU overhead and improve throughput for high-bandwidth traffic like vMotion migrations and vSAN replication.",
      implications:
        "End-to-end MTU configuration required on all network devices. MTU mismatch will cause connectivity issues.",
      decisionType: "Recommendation",
    });
  }
  decisions.push({
    category: "network",
    decision: "Deploy NSX for software-defined networking and micro-segmentation",
    rationale:
      "NSX provides overlay networking for workloads, enabling network virtualization independent of physical infrastructure. Micro-segmentation enhances security posture.",
    implications:
      "NSX Manager cluster requires resources in management domain. Network team training on NSX operations recommended.",
    decisionType: "Fixed",
  });
  decisions.push({
    category: "security",
    decision: "Implement role-based access control (RBAC) for all VCF components",
    rationale:
      "RBAC ensures least-privilege access to infrastructure components, supporting compliance and security requirements.",
    implications:
      "Identity source integration required (Active Directory recommended). Access policies must be defined and maintained.",
    decisionType: "Fixed",
  });
  if (opsAndAutomation.vcfOperations.mode !== "exclude") {
    decisions.push({
      category: "operations",
      decision: `Deploy VCF Operations in ${opsAndAutomation.vcfOperations.mode.toUpperCase()} mode for infrastructure monitoring`,
      rationale:
        opsAndAutomation.vcfOperations.mode === "ha"
          ? "HA deployment provides resilient monitoring with no single point of failure for the monitoring platform."
          : "Simple deployment provides cost-effective monitoring suitable for smaller environments.",
      implications: `VCF Operations requires ${opsAndAutomation.vcfOperations.mode === "ha" ? "3 nodes" : "1 node"} with associated compute, memory, and storage resources.`,
      decisionType: "Recommendation",
    });
  }
  if (opsAndAutomation.vcfOperationsForLogs.mode !== "exclude") {
    decisions.push({
      category: "operations",
      decision: `Deploy VCF Operations for Logs in ${opsAndAutomation.vcfOperationsForLogs.mode.toUpperCase()} mode for centralized logging`,
      rationale:
        "Centralized log aggregation enables troubleshooting, compliance auditing, and security analysis across all VCF components.",
      implications:
        "Log retention policies must be defined. Storage sizing depends on log volume and retention requirements.",
      decisionType: "Recommendation",
    });
  }
  if (opsAndAutomation.vcfAutomation.mode !== "exclude") {
    decisions.push({
      category: "operations",
      decision: `Deploy VCF Automation in ${opsAndAutomation.vcfAutomation.mode.toUpperCase()} mode for self-service provisioning`,
      rationale:
        "VCF Automation enables self-service infrastructure provisioning with governance controls, reducing operational overhead.",
      implications:
        "Blueprint development and catalog management required. Integration with approval workflows recommended.",
      decisionType: "Recommendation",
    });
  }
  const mgmtStorageModel = mgmt.storageModel ?? "hci";
  if (mgmtStorageModel !== "hci") {
    const storageClusters = mgmt.storageClusters ?? [];
    const storageHosts = storageClusters.reduce((sum, cluster) => sum + cluster.hostCount, 0);
    const storageTB = storageClusters.reduce((sum, cluster) => sum + cluster.storageType.capacityTB, 0);
    decisions.push({
      category: "storage",
      decision: `Deploy ${mgmtStorageModel} storage model for management domain using vSAN HCI Mesh`,
      rationale:
        mgmtStorageModel === "disaggregated"
          ? "Disaggregated storage separates compute and storage into independent clusters, enabling independent scaling of each resource type."
          : "Mixed mode combines HCI compute clusters with dedicated storage clusters, providing flexibility for workloads requiring local and remote storage.",
      implications: `${storageClusters.length} storage cluster${storageClusters.length > 1 ? "s" : ""} with ${storageHosts} total hosts providing ${storageTB} TB capacity via HCI Mesh. No additional appliance VMs required.`,
      decisionType: "Recommendation",
    });
  }
  for (const domain of design.workloadDomains) {
    const storageModel = domain.storageModel ?? "hci";
    if (storageModel !== "hci") {
      const storageClusters = domain.storageClusters ?? [];
      const storageHosts = storageClusters.reduce((sum, cluster) => sum + cluster.hostCount, 0);
      const storageTB = storageClusters.reduce((sum, cluster) => sum + cluster.storageType.capacityTB, 0);
      decisions.push({
        category: "storage",
        decision: `Deploy ${storageModel} storage model for "${domain.name}" using vSAN HCI Mesh`,
        rationale:
          storageModel === "disaggregated"
            ? "Disaggregated storage enables independent scaling of compute and storage capacity. Compute-only clusters consume vSAN capacity from dedicated storage clusters via HCI Mesh."
            : "Mixed mode provides both local HCI storage and remote HCI Mesh storage, suitable for workloads with varying storage locality requirements.",
        implications: `${storageClusters.length} storage cluster${storageClusters.length > 1 ? "s" : ""} with ${storageHosts} total hosts providing ${storageTB} TB capacity. HCI Mesh requires no additional appliance VMs.`,
        decisionType: "Recommendation",
      });
    }
  }
  for (const domain of design.workloadDomains) {
    const supervisor =
      (supervisorCluster = domain.clusters.find((cluster) => {
        var clusterSupervisor;
        if ((clusterSupervisor = cluster.supervisorCluster) == null) {
          return undefined;
        } else {
          return clusterSupervisor.enabled;
        }
      })) == null
        ? undefined
        : supervisorCluster.supervisorCluster;
    if (supervisor == null || !supervisor.enabled) {
      continue;
    }
    decisions.push({
      category: "architecture",
      decision: `Deploy Supervisor in ${supervisor.model === "high-availability" ? "High-Availability (3 CP node)" : "Simple (1 CP node)"} mode on "${domain.name}"`,
      rationale:
        supervisor.model === "high-availability"
          ? "High-availability Supervisor provides 3 control plane nodes for production workloads, ensuring Kubernetes API availability during node failures or upgrades."
          : "Simple Supervisor with a single control plane node is suitable for development or non-critical environments. Can be scaled to HA post-deployment.",
      implications:
        supervisor.model === "high-availability"
          ? "Requires additional compute resources for 3 control plane VMs. Provides zero-downtime upgrades for the Supervisor control plane."
          : "Single point of failure for the Kubernetes API. Suitable for non-production. Upgrade to HA requires a maintenance window.",
      decisionType: "Recommendation",
    });
    decisions.push({
      category: "architecture",
      decision: `Configure ${supervisor.zoneConfiguration === "multi-zone" ? "multi-zone" : "single-zone"} Supervisor topology on "${domain.name}"`,
      rationale:
        supervisor.zoneConfiguration === "multi-zone"
          ? "Multi-zone Supervisor distributes workloads across 3 vSphere clusters (one per zone), providing fault domain isolation at the cluster level."
          : "Single-zone Supervisor runs all workloads within one vSphere cluster. Simpler to operate but no cluster-level fault isolation.",
      implications:
        supervisor.zoneConfiguration === "multi-zone"
          ? "CRITICAL: Zone configuration is immutable after activation. Requires 3 vSphere clusters in the workload domain, one mapped to each zone."
          : "CRITICAL: Single-zone cannot be converted to multi-zone post-deployment. Plan capacity within a single vSphere cluster.",
      decisionType: "Fixed",
    });
    const stackLabels = {
      "nsx-vpc": "NSX VPC (recommended for VCF 9)",
      "nsx-classic": "NSX Classic",
      vds: "vSphere Distributed Switch",
    };
    decisions.push({
      category: "network",
      decision: `Use ${stackLabels[supervisor.networkingStack] || supervisor.networkingStack} networking for Supervisor on "${domain.name}"`,
      rationale:
        supervisor.networkingStack === "nsx-vpc"
          ? "NSX VPC is the recommended networking stack for VCF 9 Supervisors. It provides project-level network isolation with simplified consumption via VPC constructs."
          : supervisor.networkingStack === "nsx-classic"
            ? "NSX Classic provides overlay networking with distributed firewall. Suitable when existing NSX skills and policies are in place."
            : "VDS networking avoids NSX dependency but limits network isolation to VLAN-based segmentation. No overlay or micro-segmentation capabilities.",
      implications:
        supervisor.networkingStack === "nsx-vpc"
          ? "Requires NSX 4.2+ with VPC feature enabled. Each namespace can be assigned its own VPC for tenant-level isolation."
          : supervisor.networkingStack === "nsx-classic"
            ? "Requires NSX transport zones configured for the workload domain. Namespace networking uses NSX segments directly."
            : "Limited to VLAN-backed networking. No east-west micro-segmentation between pods/VMs.",
      decisionType: "Recommendation",
    });
    decisions.push({
      category: "network",
      decision: `Deploy Avi Load Balancer (NSX ALB) for Supervisor ingress and L4 services on "${domain.name}"`,
      rationale:
        "Supervisor requires an external load balancer for Kubernetes API access, ingress controllers, and LoadBalancer-type services. Avi (NSX Advanced Load Balancer) is the supported solution for VCF 9.",
      implications:
        "Avi Controller cluster (3 nodes recommended for HA) must be deployed and configured before Supervisor activation. Service Engine VMs consume compute resources in the workload domain.",
      decisionType: "Fixed",
    });
  }
  const vksConfig = design.vksConfig;
  if (vksConfig != null && vksConfig.enabled && vksConfig.vksClusters.length > 0) {
    for (const vksCluster of vksConfig.vksClusters) {
      decisions.push({
        category: "compute",
        decision: `Deploy VKS cluster "${vksCluster.name}" with ${vksCluster.controlPlaneCount} control plane and ${vksCluster.workerNodeCount} worker nodes (K8s ${vksCluster.kubernetesVersion})`,
        rationale:
          vksCluster.controlPlaneCount === 3
            ? `Production VKS cluster with 3 control plane nodes for HA. ${vksCluster.workerNodeCount} worker nodes sized for workload requirements.`
            : `Development VKS cluster with single control plane node. ${vksCluster.workerNodeCount} worker nodes for workload testing.`,
        implications: `VKS cluster consumes ${vksCluster.controlPlaneCount + vksCluster.workerNodeCount} VMs in the target namespace. Kubernetes version ${vksCluster.kubernetesVersion} must be available in the Supervisor content library.`,
        decisionType: "Recommendation",
      });
    }
  }
  if (design.workloadDomains.length > 0) {
    decisions.push({
      category: "architecture",
      decision: `Deploy ${design.workloadDomains.length} workload domain${design.workloadDomains.length > 1 ? "s" : ""} for workload segregation`,
      rationale:
        "Workload domains provide isolation between different workload types, enabling independent lifecycle management and resource allocation.",
      implications: design.workloadDomains.some((domain) => {
        var vmRequirements;
        return sharesManagementNsx(
          (vmRequirements = domain.vmRequirements) == null ? undefined : vmRequirements.nsxManagers,
          design.version,
        );
      })
        ? "Each workload domain requires a dedicated vCenter. Workload domains marked as sharing the management NSX Manager deploy no NSX Manager of their own; the rest require dedicated NSX Manager resources. Cross-domain networking requires proper configuration."
        : "Each workload domain requires dedicated vCenter and NSX Manager resources. Cross-domain networking requires proper configuration.",
      decisionType: "Recommendation",
    });
  }
  const stretchedEnabled =
    (stretchedCluster =
      (enterpriseForStretched = design.enterpriseConfig) == null
        ? undefined
        : enterpriseForStretched.stretchedCluster) == null
      ? undefined
      : stretchedCluster.enabled;
  const azsEnabled =
    (availabilityZones =
      (enterpriseForAzs = design.enterpriseConfig) == null ? undefined : enterpriseForAzs.availabilityZones) == null
      ? undefined
      : availabilityZones.enabled;
  if (stretchedEnabled || azsEnabled) {
    decisions.push({
      category: "architecture",
      decision: "Distribute NSX Manager nodes across preferred and secondary sites",
      rationale:
        "NSX Manager is a 3-node cluster. Distributing 2 nodes to the preferred site and 1 to the secondary ensures management plane availability during a site failure.",
      implications:
        "NSX Manager VIP will failover between sites. Inter-site latency must be below 10ms RTT for cluster health.",
      decisionType: "Recommendation",
    });
    decisions.push({
      category: "architecture",
      decision: is91
        ? "Place the primary instance VCF Management Services (VCFMS) cluster on the preferred site"
        : "Place SDDC Manager on the preferred site",
      rationale: is91
        ? "In VCF 9.1, Fleet Lifecycle and SDDC Lifecycle services run inside the VCF Management Services (VCFMS) cluster on the primary instance. Site-level lifecycle design must therefore account for that primary-instance cluster rather than a standalone appliance."
        : "SDDC Manager is a single-node appliance without native clustering. Placing it on the preferred site ensures it remains available during secondary site maintenance.",
      implications: is91
        ? vcfmsPlacementImplications(design)
        : "SDDC Manager recovery during preferred site failure requires manual intervention or vSphere HA restart on the secondary site.",
      decisionType: "Recommendation",
    });
    decisions.push({
      category: "architecture",
      decision: "Implement cross-site management plane high availability strategy",
      rationale:
        "Stretched cluster configurations require management appliances distributed across sites to maintain control plane operations during partial site failures.",
      implications:
        "Inter-site network bandwidth and latency requirements must meet VMware specifications. Witness host or third site may be required for vSAN stretched clusters.",
      decisionType: "Recommendation",
    });
  }
  const stretchedDomains = design.workloadDomains.filter((domain) => {
    var domainStretch;
    if ((domainStretch = domain.stretchedCluster) == null) {
      return undefined;
    } else {
      return domainStretch.enabled;
    }
  });
  const nonStretchedDomains = design.workloadDomains.filter((domain) => {
    var domainStretch;
    return (domainStretch = domain.stretchedCluster) == null || !domainStretch.enabled;
  });
  if (stretchedDomains.length > 0 && nonStretchedDomains.length > 0) {
    decisions.push({
      category: "architecture",
      decision: `Configure stretched vSAN selectively: ${stretchedDomains.map((domain) => domain.name).join(", ")} stretched; ${nonStretchedDomains.map((domain) => domain.name).join(", ")} non-stretched`,
      rationale:
        "Per-domain stretched vSAN allows domains requiring cross-site availability to be stretched while keeping other domains on a single site for simpler operations and lower latency.",
      implications:
        "Stretched workload domains require minimum 6 hosts (3 per site) and share the enterprise witness host. Non-stretched domains operate independently of site topology.",
      decisionType: "Recommendation",
    });
  }
  const applianceIps = design.managementDomain.applianceIPs;
  const usesAzPlacement =
    applianceIps &&
    ["nsxManager", "vcfOperations", "vcfAutomation", "identityBroker"].some((key) => {
      var nodes;
      const appliance = applianceIps[key];
      return (
        appliance &&
        "nodes" in appliance &&
        ((nodes = appliance.nodes) == null
          ? undefined
          : nodes.some((node) => {
              var placement;
              if ((placement = node.placement) == null) {
                return undefined;
              } else {
                return placement.availabilityZoneId;
              }
            }))
      );
    });
  const usesRackPlacement =
    applianceIps &&
    ["nsxManager", "vcfOperations", "vcfAutomation", "identityBroker"].some((key) => {
      var nodes;
      const appliance = applianceIps[key];
      return (
        appliance &&
        "nodes" in appliance &&
        ((nodes = appliance.nodes) == null
          ? undefined
          : nodes.some((node) => {
              var placement;
              if ((placement = node.placement) == null) {
                return undefined;
              } else {
                return placement.rackId;
              }
            }))
      );
    });
  const usesHostAffinity =
    applianceIps &&
    ["nsxManager", "vcfOperations", "vcfAutomation", "identityBroker"].some((key) => {
      var nodes;
      const appliance = applianceIps[key];
      return (
        appliance &&
        "nodes" in appliance &&
        ((nodes = appliance.nodes) == null
          ? undefined
          : nodes.some((node) => {
              var placement;
              var hostAffinity;
              if ((hostAffinity = (placement = node.placement) == null ? undefined : placement.hostAffinity) == null) {
                return undefined;
              } else {
                return hostAffinity.hostId;
              }
            }))
      );
    });
  if (usesAzPlacement) {
    decisions.push({
      category: "architecture",
      decision: "Distribute management appliance nodes across availability zones for fault domain isolation",
      rationale:
        "Placing clustered appliance nodes in different availability zones ensures management plane survives an AZ failure.",
      implications: "Cross-AZ latency must remain within appliance cluster tolerance (typically <10ms RTT).",
      decisionType: "Recommendation",
    });
  }
  if (usesRackPlacement) {
    decisions.push({
      category: "architecture",
      decision: "Pin management appliances to specific racks for predictable network path",
      rationale:
        "Rack-level placement ensures deterministic network hop count and bandwidth allocation for management traffic.",
      implications: "Rack-level placement reduces flexibility for DRS load balancing within the availability zone.",
      decisionType: "Recommendation",
    });
  }
  if (usesHostAffinity) {
    decisions.push({
      category: "architecture",
      decision: "Configure DRS VM-Host affinity rules for management plane placement control",
      rationale:
        "VM-Host affinity rules ensure management VMs run on specific hosts, providing predictable resource allocation and network locality.",
      implications:
        'DRS may not be able to evacuate VMs during host maintenance if "must" rules are used. Prefer "should" rules for flexibility.',
      decisionType: "Recommendation",
    });
  }
  const federation = (fleetConfig = design.fleetConfig) == null ? undefined : fleetConfig.nsxFederation;
  if (federation != null && federation.enabled) {
    decisions.push({
      category: "architecture",
      decision: "Deploy NSX Global Manager in Active-Standby HA across sites",
      rationale:
        "Global Manager provides centralized policy management for NSX Federation. Active-Standby across sites ensures federation control plane survives a site failure.",
      implications: "Requires 6 nodes total (3 Active + 3 Standby). Inter-site latency must be below 150ms for RTEP.",
      decisionType: "Recommendation",
    });
    decisions.push({
      category: "network",
      decision: "Register Local Managers with Global Manager for centralized policy management",
      rationale:
        "Local Manager registration enables Global Manager to push consistent network policies across all VCF instances.",
      implications: "Local Managers continue to operate independently during Global Manager unavailability.",
      decisionType: "Recommendation",
    });
    if (federation.stretchedNetworks && federation.stretchedNetworks.length > 0) {
      decisions.push({
        category: "network",
        decision: "Configure stretched segments for cross-site L2 connectivity",
        rationale:
          "Stretched segments enable VM mobility and workload migration across sites without IP address changes.",
        implications:
          "Cross-site traffic traverses RTEP tunnels. Bandwidth planning must account for inter-site east-west traffic.",
        decisionType: "Recommendation",
      });
    }
  }
  const tieringDecision = memoryTieringDecision(design);
  if (tieringDecision) {
    decisions.push(tieringDecision);
  }
  return decisions;
}
function categoryLabel(category) {
  return {
    architecture: "Architecture",
    compute: "Compute",
    storage: "Storage",
    network: "Network",
    security: "Security",
    operations: "Operations",
  }[category];
}
function vcfmsPlacementImplications(design) {
  const recoveryNote =
    "Detailed design must define how that primary-instance cluster is placed and recovered during a site event.";
  if (!isVcf911(design.version ?? "")) {
    return `VCFMS is modeled as a six-node cluster with 3 control-plane nodes and 3 worker nodes. ${recoveryNote}`;
  }
  const deploymentModel = design.vcfmsDeploymentModel === "simple" ? "SimpleSmall" : "HA-Medium";
  const sizing = vcfmsSizing(deploymentModel);
  const controlPlaneNodes = deploymentModel === "SimpleSmall" ? 1 : 3;
  return `VCFMS is modeled as a ${sizing.nodeCount}-node cluster with ${controlPlaneNodes} control-plane node${controlPlaneNodes === 1 ? "" : "s"} and ${sizing.nodeCount - controlPlaneNodes} worker nodes (VCF 9.1.1 Planning and Preparation Workbook). ${recoveryNote}`;
}
export { categoryLabel as a, generateDesignDecisions as g };
