// Generates the design decisions for a design. This file decides which decisions apply and with
// which values; the texts, in English and Swedish, are in src/texts/decisionCatalog.js.
import { vcfx } from "../vcfx/runtime.js";
import { b as isVcf91, w as sharesManagementNsx, Y as isVcf911, Z as vcfmsSizing } from "../main.jsx";
import { g as memoryTieringDecision } from "./hldContent.jsx";
import { buildDecision } from "../texts/decisions.js";

const CLUSTERED_APPLIANCES = ["nsxManager", "vcfOperations", "vcfAutomation", "identityBroker"];

function generateDesignDecisions(design) {
  const decisions = [];
  const add = (templateId, params) => decisions.push(buildDecision(templateId, params));
  const is91 = isVcf91(design.version ?? "");
  const mgmt = design.managementDomain;
  const storage = mgmt.storageType;
  const opsAndAutomation = mgmt.operationsAndAutomation;
  const networkConfig = design.networkConfig;

  add(mgmt.architecture === "consolidated" ? "architecture.consolidated" : "architecture.standard");
  vcfx.consolidatedDecisions(mgmt).forEach((decision) => decisions.push(decision));
  add("architecture.vcf-version", { version: design.version });

  const mgmtHostCount = mgmt.clusters.reduce((sum, cluster) => sum + cluster.hostCount, 0);
  const firstCluster = mgmt.clusters[0];
  const hostSpec = firstCluster == null ? undefined : firstCluster.hostSpec;
  if (hostSpec) {
    const cores = hostSpec.cpuSockets * hostSpec.coresPerSocket;
    add("compute.mgmt-hosts", {
      hostCount: mgmtHostCount,
      cores,
      ramGB: hostSpec.ramGB,
      sockets: hostSpec.cpuSockets,
      totalCores: mgmtHostCount * cores,
      totalRamGB: mgmtHostCount * hostSpec.ramGB,
    });
  }
  if (firstCluster != null && firstCluster.haEnabled) add("compute.ha");
  if (firstCluster != null && firstCluster.drsEnabled) add("compute.drs");

  const raid = storage.raidType.toUpperCase();
  add(storage.type.includes("vsan") ? "storage.primary-vsan" : "storage.primary-external", {
    storageType: storage.type.toUpperCase(),
    capacityTB: storage.capacityTB,
    architectureNote: { term: storage.type === "vsan-esa" ? "storage.esa-note" : "storage.osa-note" },
    raid,
    ftt: storage.ftt,
  });
  add("storage.protection", {
    ftt: storage.ftt,
    raid,
    raidDescription: {
      term: storage.raidType === "raid1" ? "storage.raid1-description" : "storage.erasure-coding-description",
    },
    efficiency: storage.raidType === "raid1" ? "50%" : storage.raidType === "raid5" ? "75%" : "67%",
  });

  add("network.host-nics", {
    nicCount: (hostSpec == null ? undefined : hostSpec.nicCount) || 4,
    nicSpeedGbps: (hostSpec == null ? undefined : hostSpec.nicSpeedGbps) || 25,
  });
  if (networkConfig.vsan.mtu >= 9000 || networkConfig.vmotion.mtu >= 9000) add("network.jumbo-frames");
  add("network.nsx");
  add("security.rbac");

  const operations = opsAndAutomation.vcfOperations;
  if (operations.mode !== "exclude") {
    const ha = operations.mode === "ha";
    add(ha ? "operations.vcf-operations-ha" : "operations.vcf-operations-simple", {
      mode: operations.mode.toUpperCase(),
      nodeCount: ha ? 3 : 1,
    });
  }
  if (opsAndAutomation.vcfOperationsForLogs.mode !== "exclude") {
    add("operations.vcf-logs", { mode: opsAndAutomation.vcfOperationsForLogs.mode.toUpperCase() });
  }
  if (opsAndAutomation.vcfAutomation.mode !== "exclude") {
    add("operations.vcf-automation", { mode: opsAndAutomation.vcfAutomation.mode.toUpperCase() });
  }

  const storageModelParams = (model, storageClusters, scope) => ({
    model: { term: `storage-model.${model === "disaggregated" ? "disaggregated" : "mixed"}` },
    modelRationale: {
      term: `storage-model.${scope}-${model === "disaggregated" ? "disaggregated" : "mixed"}-rationale`,
    },
    clusterCount: storageClusters.length,
    hostCount: storageClusters.reduce((sum, cluster) => sum + cluster.hostCount, 0),
    capacityTB: storageClusters.reduce((sum, cluster) => sum + cluster.storageType.capacityTB, 0),
  });
  const mgmtStorageModel = mgmt.storageModel ?? "hci";
  if (mgmtStorageModel !== "hci") {
    const params = storageModelParams(mgmtStorageModel, mgmt.storageClusters ?? [], "mgmt");
    // Unknown models are written as they are named in the design.
    if (mgmtStorageModel !== "disaggregated" && mgmtStorageModel !== "mixed") params.model = mgmtStorageModel;
    add("storage.mgmt-storage-model", params);
  }
  for (const domain of design.workloadDomains) {
    const storageModel = domain.storageModel ?? "hci";
    if (storageModel === "hci") continue;
    const params = storageModelParams(storageModel, domain.storageClusters ?? [], "wld");
    if (storageModel !== "disaggregated" && storageModel !== "mixed") params.model = storageModel;
    add("storage.wld-storage-model", { ...params, domain: domain.name });
  }

  for (const domain of design.workloadDomains) {
    const cluster = domain.clusters.find((c) => c.supervisorCluster != null && c.supervisorCluster.enabled);
    const supervisor = cluster == null ? undefined : cluster.supervisorCluster;
    if (supervisor == null || !supervisor.enabled) continue;
    const params = { domain: domain.name };
    add(
      supervisor.model === "high-availability" ? "architecture.supervisor-ha" : "architecture.supervisor-simple",
      params,
    );
    add(
      supervisor.zoneConfiguration === "multi-zone"
        ? "architecture.supervisor-multi-zone"
        : "architecture.supervisor-single-zone",
      params,
    );
    if (supervisor.networkingStack === "nsx-vpc") add("network.supervisor-nsx-vpc", params);
    else if (supervisor.networkingStack === "nsx-classic") add("network.supervisor-nsx-classic", params);
    else {
      add("network.supervisor-vds", {
        ...params,
        stackLabel:
          supervisor.networkingStack === "vds" ? { term: "supervisor-stack.vds" } : String(supervisor.networkingStack),
      });
    }
    add("network.supervisor-avi", params);
  }

  const vksConfig = design.vksConfig;
  if (vksConfig != null && vksConfig.enabled && vksConfig.vksClusters.length > 0) {
    for (const vksCluster of vksConfig.vksClusters) {
      add(vksCluster.controlPlaneCount === 3 ? "compute.vks-cluster-ha" : "compute.vks-cluster-single", {
        name: vksCluster.name,
        controlPlaneCount: vksCluster.controlPlaneCount,
        workerCount: vksCluster.workerNodeCount,
        kubernetesVersion: vksCluster.kubernetesVersion,
        vmCount: vksCluster.controlPlaneCount + vksCluster.workerNodeCount,
      });
    }
  }

  if (design.workloadDomains.length > 0) {
    const sharedNsx = design.workloadDomains.some((domain) =>
      sharesManagementNsx(
        domain.vmRequirements == null ? undefined : domain.vmRequirements.nsxManagers,
        design.version,
      ),
    );
    add(sharedNsx ? "architecture.workload-domains-shared-nsx" : "architecture.workload-domains", {
      count: design.workloadDomains.length,
    });
  }

  const enterprise = design.enterpriseConfig;
  const stretchedEnabled = enterprise && enterprise.stretchedCluster && enterprise.stretchedCluster.enabled;
  const azsEnabled = enterprise && enterprise.availabilityZones && enterprise.availabilityZones.enabled;
  if (stretchedEnabled || azsEnabled) {
    add("architecture.nsx-manager-sites");
    if (!is91) add("architecture.sddc-manager-placement");
    else if (!isVcf911(design.version ?? "")) add("architecture.vcfms-placement");
    else {
      const deploymentModel = design.vcfmsDeploymentModel === "simple" ? "SimpleSmall" : "HA-Medium";
      const sizing = vcfmsSizing(deploymentModel);
      const controlPlaneNodes = deploymentModel === "SimpleSmall" ? 1 : 3;
      add("architecture.vcfms-placement-911", {
        nodeCount: sizing.nodeCount,
        controlPlaneNodes,
        workerNodes: sizing.nodeCount - controlPlaneNodes,
      });
    }
    add("architecture.cross-site-ha");
  }

  const isStretched = (domain) => domain.stretchedCluster != null && domain.stretchedCluster.enabled;
  const stretchedDomains = design.workloadDomains.filter(isStretched);
  const nonStretchedDomains = design.workloadDomains.filter((domain) => !isStretched(domain));
  if (stretchedDomains.length > 0 && nonStretchedDomains.length > 0) {
    add("architecture.selective-stretch", {
      stretched: stretchedDomains.map((domain) => domain.name).join(", "),
      nonStretched: nonStretchedDomains.map((domain) => domain.name).join(", "),
    });
  }

  const applianceIps = design.managementDomain.applianceIPs;
  const anyNodePlacement = (test) =>
    applianceIps &&
    CLUSTERED_APPLIANCES.some((key) => {
      const appliance = applianceIps[key];
      return (
        appliance &&
        "nodes" in appliance &&
        appliance.nodes != null &&
        appliance.nodes.some((node) => node.placement != null && test(node.placement))
      );
    });
  if (anyNodePlacement((placement) => placement.availabilityZoneId)) add("architecture.appliance-azs");
  if (anyNodePlacement((placement) => placement.rackId)) add("architecture.appliance-racks");
  if (anyNodePlacement((placement) => placement.hostAffinity != null && placement.hostAffinity.hostId)) {
    add("architecture.appliance-host-affinity");
  }

  const federation = design.fleetConfig == null ? undefined : design.fleetConfig.nsxFederation;
  if (federation != null && federation.enabled) {
    add("architecture.nsx-global-manager");
    add("network.local-managers");
    if (federation.stretchedNetworks && federation.stretchedNetworks.length > 0) add("network.stretched-segments");
  }

  const tieringDecision = memoryTieringDecision(design);
  if (tieringDecision) decisions.push(tieringDecision);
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

export { categoryLabel as a, generateDesignDecisions as g };
