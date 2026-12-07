import { vcfx } from "../vcfx/runtime.js";
import { b as x, w as z, Y as H, Z as X } from "../main.jsx";
import { g as L } from "./hldContent.jsx";
function U(t) {
  var M;
  var T;
  var A;
  var $;
  var V;
  var D;
  const i = [];
  const m = x(t.version ?? "");
  const l = t.managementDomain;
  const n = l.storageType;
  const p = l.operationsAndAutomation;
  const b = t.networkConfig;
  i.push({
    category: "architecture",
    decision: `Deploy ${l.architecture === "consolidated" ? "Consolidated" : "Standard"} management architecture`,
    rationale:
      l.architecture === "consolidated"
        ? "Consolidated architecture reduces hardware footprint by running management and initial workloads on shared infrastructure, suitable for smaller deployments or POCs."
        : "Standard architecture provides dedicated resources for management components, ensuring workload isolation and predictable management plane performance.",
    implications:
      l.architecture === "consolidated"
        ? "Management and workload VMs share compute resources. Capacity planning must account for both. Future expansion may require migration to standard architecture."
        : "Dedicated hosts for management require additional hardware investment. Provides clear separation between management and workload resources.",
    decisionType: "Recommendation",
  });
  vcfx.consolidatedDecisions(l).forEach((x) => i.push(x));
  i.push({
    category: "architecture",
    decision: `Deploy VMware Cloud Foundation version ${t.version}`,
    rationale: `VCF ${t.version} provides the latest features, security updates, and component versions. This version aligns with the organization's support and lifecycle requirements.`,
    implications: `All components will be deployed at VCF ${t.version} certified versions. Future upgrades will follow the VCF lifecycle management process.`,
    decisionType: "Fixed",
  });
  const y = l.clusters.reduce((o, e) => o + e.hostCount, 0);
  const d = l.clusters[0];
  const s = d == null ? undefined : d.hostSpec;
  if (s) {
    i.push({
      category: "compute",
      decision: `Configure ${y} ESX hosts in the management domain with ${s.cpuSockets * s.coresPerSocket} cores and ${s.ramGB} GB RAM per host`,
      rationale: `Host sizing provides sufficient resources for all management VMs with overhead for HA failover. ${s.cpuSockets}-socket configuration balances licensing costs with compute density.`,
      implications: `Total management domain capacity: ${y * s.cpuSockets * s.coresPerSocket} cores, ${y * s.ramGB} GB RAM. HA reservation reduces available capacity by one host equivalent.`,
      decisionType: "Recommendation",
    });
  }
  if (d != null && d.haEnabled) {
    i.push({
      category: "compute",
      decision: "Enable vSphere High Availability (HA) for all clusters",
      rationale:
        "HA ensures automatic VM restart in case of host failure, meeting availability requirements for management and workload VMs.",
      implications:
        "One host worth of resources is reserved for failover capacity. Admission control prevents over-commitment that would prevent VM restart during failure.",
      decisionType: "Fixed",
    });
  }
  if (d != null && d.drsEnabled) {
    i.push({
      category: "compute",
      decision: "Enable vSphere Distributed Resource Scheduler (DRS) in fully automated mode",
      rationale:
        "DRS automatically balances workload across cluster hosts, optimizing resource utilization and enabling automated host maintenance.",
      implications:
        "VMs may migrate between hosts based on resource demands. vMotion network must be properly sized for migration traffic.",
      decisionType: "Recommendation",
    });
  }
  const R = n.type.toUpperCase();
  i.push({
    category: "storage",
    decision: `Deploy ${R} as primary storage with ${n.capacityTB} TB raw capacity`,
    rationale: n.type.includes("vsan")
      ? `vSAN provides integrated software-defined storage with tight vSphere integration. ${n.type === "vsan-esa" ? "ESA architecture offers improved performance and simplified management." : "OSA provides proven reliability for production workloads."}`
      : "External storage provides separation of compute and storage layers, leveraging existing storage investments and expertise.",
    implications: `Storage overhead for ${n.raidType.toUpperCase()} with FTT=${n.ftt} reduces usable capacity. Regular monitoring of storage health and capacity is required.`,
    decisionType: "Recommendation",
  });
  i.push({
    category: "storage",
    decision: `Configure storage protection with FTT=${n.ftt} using ${n.raidType.toUpperCase()} policy`,
    rationale: `FTT=${n.ftt} provides tolerance for ${n.ftt} simultaneous component failure${n.ftt > 1 ? "s" : ""}. ${n.raidType === "raid1" ? "RAID-1 (mirroring)" : "RAID-5/6 (erasure coding)"} balances protection with capacity efficiency.`,
    implications: `Storage efficiency is ${n.raidType === "raid1" ? "50%" : n.raidType === "raid5" ? "75%" : "67%"} of raw capacity. Rebuild times depend on cluster size and workload.`,
    decisionType: "Recommendation",
  });
  i.push({
    category: "network",
    decision: `Configure ${(s == null ? undefined : s.nicCount) || 4} x ${(s == null ? undefined : s.nicSpeedGbps) || 25} Gbps network adapters per host`,
    rationale:
      "Multi-NIC configuration provides bandwidth for all traffic types (management, vMotion, vSAN, overlay) with redundancy for NIC failure.",
    implications:
      "Physical switch ports and cabling must match host NIC configuration. Network team coordination required for VLAN and MTU configuration.",
    decisionType: "Recommendation",
  });
  if (b.vsan.mtu >= 9000 || b.vmotion.mtu >= 9000) {
    i.push({
      category: "network",
      decision: "Enable Jumbo Frames (MTU 9000) for vSAN and vMotion networks",
      rationale:
        "Jumbo frames reduce CPU overhead and improve throughput for high-bandwidth traffic like vMotion migrations and vSAN replication.",
      implications:
        "End-to-end MTU configuration required on all network devices. MTU mismatch will cause connectivity issues.",
      decisionType: "Recommendation",
    });
  }
  i.push({
    category: "network",
    decision: "Deploy NSX for software-defined networking and micro-segmentation",
    rationale:
      "NSX provides overlay networking for workloads, enabling network virtualization independent of physical infrastructure. Micro-segmentation enhances security posture.",
    implications:
      "NSX Manager cluster requires resources in management domain. Network team training on NSX operations recommended.",
    decisionType: "Fixed",
  });
  i.push({
    category: "security",
    decision: "Implement role-based access control (RBAC) for all VCF components",
    rationale:
      "RBAC ensures least-privilege access to infrastructure components, supporting compliance and security requirements.",
    implications:
      "Identity source integration required (Active Directory recommended). Access policies must be defined and maintained.",
    decisionType: "Fixed",
  });
  if (p.vcfOperations.mode !== "exclude") {
    i.push({
      category: "operations",
      decision: `Deploy VCF Operations in ${p.vcfOperations.mode.toUpperCase()} mode for infrastructure monitoring`,
      rationale:
        p.vcfOperations.mode === "ha"
          ? "HA deployment provides resilient monitoring with no single point of failure for the monitoring platform."
          : "Simple deployment provides cost-effective monitoring suitable for smaller environments.",
      implications: `VCF Operations requires ${p.vcfOperations.mode === "ha" ? "3 nodes" : "1 node"} with associated compute, memory, and storage resources.`,
      decisionType: "Recommendation",
    });
  }
  if (p.vcfOperationsForLogs.mode !== "exclude") {
    i.push({
      category: "operations",
      decision: `Deploy VCF Operations for Logs in ${p.vcfOperationsForLogs.mode.toUpperCase()} mode for centralized logging`,
      rationale:
        "Centralized log aggregation enables troubleshooting, compliance auditing, and security analysis across all VCF components.",
      implications:
        "Log retention policies must be defined. Storage sizing depends on log volume and retention requirements.",
      decisionType: "Recommendation",
    });
  }
  if (p.vcfAutomation.mode !== "exclude") {
    i.push({
      category: "operations",
      decision: `Deploy VCF Automation in ${p.vcfAutomation.mode.toUpperCase()} mode for self-service provisioning`,
      rationale:
        "VCF Automation enables self-service infrastructure provisioning with governance controls, reducing operational overhead.",
      implications:
        "Blueprint development and catalog management required. Integration with approval workflows recommended.",
      decisionType: "Recommendation",
    });
  }
  const v = l.storageModel ?? "hci";
  if (v !== "hci") {
    const o = l.storageClusters ?? [];
    const e = o.reduce((c, r) => c + r.hostCount, 0);
    const a = o.reduce((c, r) => c + r.storageType.capacityTB, 0);
    i.push({
      category: "storage",
      decision: `Deploy ${v} storage model for management domain using vSAN HCI Mesh`,
      rationale:
        v === "disaggregated"
          ? "Disaggregated storage separates compute and storage into independent clusters, enabling independent scaling of each resource type."
          : "Mixed mode combines HCI compute clusters with dedicated storage clusters, providing flexibility for workloads requiring local and remote storage.",
      implications: `${o.length} storage cluster${o.length > 1 ? "s" : ""} with ${e} total hosts providing ${a} TB capacity via HCI Mesh. No additional appliance VMs required.`,
      decisionType: "Recommendation",
    });
  }
  for (const o of t.workloadDomains) {
    const e = o.storageModel ?? "hci";
    if (e !== "hci") {
      const a = o.storageClusters ?? [];
      const c = a.reduce((g, w) => g + w.hostCount, 0);
      const r = a.reduce((g, w) => g + w.storageType.capacityTB, 0);
      i.push({
        category: "storage",
        decision: `Deploy ${e} storage model for "${o.name}" using vSAN HCI Mesh`,
        rationale:
          e === "disaggregated"
            ? "Disaggregated storage enables independent scaling of compute and storage capacity. Compute-only clusters consume vSAN capacity from dedicated storage clusters via HCI Mesh."
            : "Mixed mode provides both local HCI storage and remote HCI Mesh storage, suitable for workloads with varying storage locality requirements.",
        implications: `${a.length} storage cluster${a.length > 1 ? "s" : ""} with ${c} total hosts providing ${r} TB capacity. HCI Mesh requires no additional appliance VMs.`,
        decisionType: "Recommendation",
      });
    }
  }
  for (const o of t.workloadDomains) {
    const e =
      (M = o.clusters.find((c) => {
        var r;
        if ((r = c.supervisorCluster) == null) {
          return undefined;
        } else {
          return r.enabled;
        }
      })) == null
        ? undefined
        : M.supervisorCluster;
    if (e == null || !e.enabled) {
      continue;
    }
    i.push({
      category: "architecture",
      decision: `Deploy Supervisor in ${e.model === "high-availability" ? "High-Availability (3 CP node)" : "Simple (1 CP node)"} mode on "${o.name}"`,
      rationale:
        e.model === "high-availability"
          ? "High-availability Supervisor provides 3 control plane nodes for production workloads, ensuring Kubernetes API availability during node failures or upgrades."
          : "Simple Supervisor with a single control plane node is suitable for development or non-critical environments. Can be scaled to HA post-deployment.",
      implications:
        e.model === "high-availability"
          ? "Requires additional compute resources for 3 control plane VMs. Provides zero-downtime upgrades for the Supervisor control plane."
          : "Single point of failure for the Kubernetes API. Suitable for non-production. Upgrade to HA requires a maintenance window.",
      decisionType: "Recommendation",
    });
    i.push({
      category: "architecture",
      decision: `Configure ${e.zoneConfiguration === "multi-zone" ? "multi-zone" : "single-zone"} Supervisor topology on "${o.name}"`,
      rationale:
        e.zoneConfiguration === "multi-zone"
          ? "Multi-zone Supervisor distributes workloads across 3 vSphere clusters (one per zone), providing fault domain isolation at the cluster level."
          : "Single-zone Supervisor runs all workloads within one vSphere cluster. Simpler to operate but no cluster-level fault isolation.",
      implications:
        e.zoneConfiguration === "multi-zone"
          ? "CRITICAL: Zone configuration is immutable after activation. Requires 3 vSphere clusters in the workload domain, one mapped to each zone."
          : "CRITICAL: Single-zone cannot be converted to multi-zone post-deployment. Plan capacity within a single vSphere cluster.",
      decisionType: "Fixed",
    });
    const a = {
      "nsx-vpc": "NSX VPC (recommended for VCF 9)",
      "nsx-classic": "NSX Classic",
      vds: "vSphere Distributed Switch",
    };
    i.push({
      category: "network",
      decision: `Use ${a[e.networkingStack] || e.networkingStack} networking for Supervisor on "${o.name}"`,
      rationale:
        e.networkingStack === "nsx-vpc"
          ? "NSX VPC is the recommended networking stack for VCF 9 Supervisors. It provides project-level network isolation with simplified consumption via VPC constructs."
          : e.networkingStack === "nsx-classic"
            ? "NSX Classic provides overlay networking with distributed firewall. Suitable when existing NSX skills and policies are in place."
            : "VDS networking avoids NSX dependency but limits network isolation to VLAN-based segmentation. No overlay or micro-segmentation capabilities.",
      implications:
        e.networkingStack === "nsx-vpc"
          ? "Requires NSX 4.2+ with VPC feature enabled. Each namespace can be assigned its own VPC for tenant-level isolation."
          : e.networkingStack === "nsx-classic"
            ? "Requires NSX transport zones configured for the workload domain. Namespace networking uses NSX segments directly."
            : "Limited to VLAN-backed networking. No east-west micro-segmentation between pods/VMs.",
      decisionType: "Recommendation",
    });
    i.push({
      category: "network",
      decision: `Deploy Avi Load Balancer (NSX ALB) for Supervisor ingress and L4 services on "${o.name}"`,
      rationale:
        "Supervisor requires an external load balancer for Kubernetes API access, ingress controllers, and LoadBalancer-type services. Avi (NSX Advanced Load Balancer) is the supported solution for VCF 9.",
      implications:
        "Avi Controller cluster (3 nodes recommended for HA) must be deployed and configured before Supervisor activation. Service Engine VMs consume compute resources in the workload domain.",
      decisionType: "Fixed",
    });
  }
  const f = t.vksConfig;
  if (f != null && f.enabled && f.vksClusters.length > 0) {
    for (const o of f.vksClusters) {
      i.push({
        category: "compute",
        decision: `Deploy VKS cluster "${o.name}" with ${o.controlPlaneCount} control plane and ${o.workerNodeCount} worker nodes (K8s ${o.kubernetesVersion})`,
        rationale:
          o.controlPlaneCount === 3
            ? `Production VKS cluster with 3 control plane nodes for HA. ${o.workerNodeCount} worker nodes sized for workload requirements.`
            : `Development VKS cluster with single control plane node. ${o.workerNodeCount} worker nodes for workload testing.`,
        implications: `VKS cluster consumes ${o.controlPlaneCount + o.workerNodeCount} VMs in the target namespace. Kubernetes version ${o.kubernetesVersion} must be available in the Supervisor content library.`,
        decisionType: "Recommendation",
      });
    }
  }
  if (t.workloadDomains.length > 0) {
    i.push({
      category: "architecture",
      decision: `Deploy ${t.workloadDomains.length} workload domain${t.workloadDomains.length > 1 ? "s" : ""} for workload segregation`,
      rationale:
        "Workload domains provide isolation between different workload types, enabling independent lifecycle management and resource allocation.",
      implications: t.workloadDomains.some((o) => {
        var e;
        return z((e = o.vmRequirements) == null ? undefined : e.nsxManagers, t.version);
      })
        ? "Each workload domain requires a dedicated vCenter. Workload domains marked as sharing the management NSX Manager deploy no NSX Manager of their own; the rest require dedicated NSX Manager resources. Cross-domain networking requires proper configuration."
        : "Each workload domain requires dedicated vCenter and NSX Manager resources. Cross-domain networking requires proper configuration.",
      decisionType: "Recommendation",
    });
  }
  const N = (A = (T = t.enterpriseConfig) == null ? undefined : T.stretchedCluster) == null ? undefined : A.enabled;
  const F = (V = ($ = t.enterpriseConfig) == null ? undefined : $.availabilityZones) == null ? undefined : V.enabled;
  if (N || F) {
    i.push({
      category: "architecture",
      decision: "Distribute NSX Manager nodes across preferred and secondary sites",
      rationale:
        "NSX Manager is a 3-node cluster. Distributing 2 nodes to the preferred site and 1 to the secondary ensures management plane availability during a site failure.",
      implications:
        "NSX Manager VIP will failover between sites. Inter-site latency must be below 10ms RTT for cluster health.",
      decisionType: "Recommendation",
    });
    i.push({
      category: "architecture",
      decision: m
        ? "Place the primary instance VCF Management Services (VCFMS) cluster on the preferred site"
        : "Place SDDC Manager on the preferred site",
      rationale: m
        ? "In VCF 9.1, Fleet Lifecycle and SDDC Lifecycle services run inside the VCF Management Services (VCFMS) cluster on the primary instance. Site-level lifecycle design must therefore account for that primary-instance cluster rather than a standalone appliance."
        : "SDDC Manager is a single-node appliance without native clustering. Placing it on the preferred site ensures it remains available during secondary site maintenance.",
      implications: m
        ? B(t)
        : "SDDC Manager recovery during preferred site failure requires manual intervention or vSphere HA restart on the secondary site.",
      decisionType: "Recommendation",
    });
    i.push({
      category: "architecture",
      decision: "Implement cross-site management plane high availability strategy",
      rationale:
        "Stretched cluster configurations require management appliances distributed across sites to maintain control plane operations during partial site failures.",
      implications:
        "Inter-site network bandwidth and latency requirements must meet VMware specifications. Witness host or third site may be required for vSAN stretched clusters.",
      decisionType: "Recommendation",
    });
  }
  const S = t.workloadDomains.filter((o) => {
    var e;
    if ((e = o.stretchedCluster) == null) {
      return undefined;
    } else {
      return e.enabled;
    }
  });
  const k = t.workloadDomains.filter((o) => {
    var e;
    return (e = o.stretchedCluster) == null || !e.enabled;
  });
  if (S.length > 0 && k.length > 0) {
    i.push({
      category: "architecture",
      decision: `Configure stretched vSAN selectively: ${S.map((o) => o.name).join(", ")} stretched; ${k.map((o) => o.name).join(", ")} non-stretched`,
      rationale:
        "Per-domain stretched vSAN allows domains requiring cross-site availability to be stretched while keeping other domains on a single site for simpler operations and lower latency.",
      implications:
        "Stretched workload domains require minimum 6 hosts (3 per site) and share the enterprise witness host. Non-stretched domains operate independently of site topology.",
      decisionType: "Recommendation",
    });
  }
  const u = t.managementDomain.applianceIPs;
  const P =
    u &&
    ["nsxManager", "vcfOperations", "vcfAutomation", "identityBroker"].some((o) => {
      var a;
      const e = u[o];
      return (
        e &&
        "nodes" in e &&
        ((a = e.nodes) == null
          ? undefined
          : a.some((c) => {
              var r;
              if ((r = c.placement) == null) {
                return undefined;
              } else {
                return r.availabilityZoneId;
              }
            }))
      );
    });
  const q =
    u &&
    ["nsxManager", "vcfOperations", "vcfAutomation", "identityBroker"].some((o) => {
      var a;
      const e = u[o];
      return (
        e &&
        "nodes" in e &&
        ((a = e.nodes) == null
          ? undefined
          : a.some((c) => {
              var r;
              if ((r = c.placement) == null) {
                return undefined;
              } else {
                return r.rackId;
              }
            }))
      );
    });
  const I =
    u &&
    ["nsxManager", "vcfOperations", "vcfAutomation", "identityBroker"].some((o) => {
      var a;
      const e = u[o];
      return (
        e &&
        "nodes" in e &&
        ((a = e.nodes) == null
          ? undefined
          : a.some((c) => {
              var r;
              var g;
              if ((g = (r = c.placement) == null ? undefined : r.hostAffinity) == null) {
                return undefined;
              } else {
                return g.hostId;
              }
            }))
      );
    });
  if (P) {
    i.push({
      category: "architecture",
      decision: "Distribute management appliance nodes across availability zones for fault domain isolation",
      rationale:
        "Placing clustered appliance nodes in different availability zones ensures management plane survives an AZ failure.",
      implications: "Cross-AZ latency must remain within appliance cluster tolerance (typically <10ms RTT).",
      decisionType: "Recommendation",
    });
  }
  if (q) {
    i.push({
      category: "architecture",
      decision: "Pin management appliances to specific racks for predictable network path",
      rationale:
        "Rack-level placement ensures deterministic network hop count and bandwidth allocation for management traffic.",
      implications: "Rack-level placement reduces flexibility for DRS load balancing within the availability zone.",
      decisionType: "Recommendation",
    });
  }
  if (I) {
    i.push({
      category: "architecture",
      decision: "Configure DRS VM-Host affinity rules for management plane placement control",
      rationale:
        "VM-Host affinity rules ensure management VMs run on specific hosts, providing predictable resource allocation and network locality.",
      implications:
        'DRS may not be able to evacuate VMs during host maintenance if "must" rules are used. Prefer "should" rules for flexibility.',
      decisionType: "Recommendation",
    });
  }
  const h = (D = t.fleetConfig) == null ? undefined : D.nsxFederation;
  if (h != null && h.enabled) {
    i.push({
      category: "architecture",
      decision: "Deploy NSX Global Manager in Active-Standby HA across sites",
      rationale:
        "Global Manager provides centralized policy management for NSX Federation. Active-Standby across sites ensures federation control plane survives a site failure.",
      implications: "Requires 6 nodes total (3 Active + 3 Standby). Inter-site latency must be below 150ms for RTEP.",
      decisionType: "Recommendation",
    });
    i.push({
      category: "network",
      decision: "Register Local Managers with Global Manager for centralized policy management",
      rationale:
        "Local Manager registration enables Global Manager to push consistent network policies across all VCF instances.",
      implications: "Local Managers continue to operate independently during Global Manager unavailability.",
      decisionType: "Recommendation",
    });
    if (h.stretchedNetworks && h.stretchedNetworks.length > 0) {
      i.push({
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
  const C = L(t);
  if (C) {
    i.push(C);
  }
  return i;
}
function G(t) {
  return {
    architecture: "Architecture",
    compute: "Compute",
    storage: "Storage",
    network: "Network",
    security: "Security",
    operations: "Operations",
  }[t];
}
function B(t) {
  const i =
    "Detailed design must define how that primary-instance cluster is placed and recovered during a site event.";
  if (!H(t.version ?? "")) {
    return `VCFMS is modeled as a six-node cluster with 3 control-plane nodes and 3 worker nodes. ${i}`;
  }
  const m = t.vcfmsDeploymentModel === "simple" ? "SimpleSmall" : "HA-Medium";
  const l = X(m);
  const n = m === "SimpleSmall" ? 1 : 3;
  return `VCFMS is modeled as a ${l.nodeCount}-node cluster with ${n} control-plane node${n === 1 ? "" : "s"} and ${l.nodeCount - n} worker nodes (VCF 9.1.1 Planning and Preparation Workbook). ${i}`;
}
export { G as a, U as g };
