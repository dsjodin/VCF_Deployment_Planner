import { j as jsxRuntime } from "../vendor/reactflow.js";
import {
  DEFAULT_AUTOMATION_INTERNAL_CIDR,
  DEFAULT_VCFMS_INTERNAL_CIDR,
  INTERNAL_CIDRS,
  VCFMS_MIN_IPS,
  VCFMS_RECOMMENDED_IPS,
  vcfmsPoolSize,
  AUTOMATION_MIN_IPS,
  automationRange,
  VCF_OPS_LB_NOTE,
  VCF_OPS_LOAD_BALANCERS,
} from "../vcfx/vcfServices.js";
import { VCENTER_STORAGE_SIZES, vcenterStorageGB, vcenterStorageSize } from "../vcfx/vcenter.js";
import {
  z as Layers,
  aj as ShieldCheck,
  d as Cloud,
  af as Info,
  ai as Shield,
  r as React,
  v as Settings,
  q as Server,
  N as Network,
  as as Activity,
  E as Globe,
  b5 as Key,
  W as WandSparkles,
  ab as ChevronUp,
  C as ChevronDown,
  R as ReactDefault,
  ah as Cpu,
} from "../vendor/icons.js";
import {
  a6 as useIsEnterpriseTier,
  b as isVcf91,
  a as useDesignStore,
  Y as isVcf911,
  a9 as VCFMS_DEPLOYMENT_SIZES,
  f as useActiveInstance,
  h as useFleetEnabled,
  j as useEnterpriseConfig,
  aa as managementComponentsFor,
  ab as componentSpecFor,
  ac as scaledNodeCountOptions,
  ad as componentResources,
  ae as isFleetLevelComponent,
  D as DEFAULT_DNS_DOMAIN,
  m as useShallow,
  af as resolveApplianceRequirements,
  ag as applianceKeysFor,
  ah as APPLIANCE_DEFINITIONS,
  k as dnsDomainOf,
  ai as vmRequirementsKeyFor,
} from "../main.jsx";
import { O as CustomValueNote } from "./StorageClusterPanel.jsx";
import {
  p as parseCidrBase,
  i as isValidIpv4,
  c as defaultGatewayFor,
  j as suggestHostIp,
} from "../lib/hostAutofill.jsx";
import { g as generateId } from "../lib/nsxHelpers.jsx";
import "../vendor/cjs-helpers.js";
function showsVcfmsDeploymentModel(version) {
  const isEnterprise = useIsEnterpriseTier();
  return isVcf91(version ?? "") && isEnterprise;
}
const VCFMS_911_SOURCE_NOTE =
  "VCF 9.1.1 VCFMS sizing is taken from Broadcom’s VCF 9.1.1 Planning and Preparation Workbook (published 11 Sep 2026).";
const VCFMS_DEPLOYMENT_MODELS = [
  {
    model: "simple",
    icon: Layers,
    title: "Simple",
    useCase: 'Broadcom scopes it as a "Smaller footprint for testing and proof of concept deployments."',
    controlPlane: {
      glyphs: 1,
      label: "1 control plane node",
      variable: false,
    },
    workers: {
      glyphs: 3,
      label: "3 worker nodes",
      variable: false,
    },
    consequence:
      'Per Broadcom, "Loss of the single control plane node would require redeploying the cluster and restoring from backup."',
    color: "text-blue-400",
    borderColor: "border-blue-500",
    selectedBgColor: "bg-blue-500/10",
    badgeColor: "bg-blue-500",
    nodeFillColor: "bg-blue-500",
    nodeBorderColor: "border-blue-500",
  },
  {
    model: "ha",
    icon: ShieldCheck,
    title: "High Availability",
    useCase: 'Broadcom states it gives "High availability for the control plane and worker nodes."',
    controlPlane: {
      glyphs: 3,
      label: "3 control plane nodes",
      variable: false,
    },
    workers: {
      glyphs: 3,
      label: "Worker node count depends on the chosen deployment size",
      variable: true,
    },
    consequence: 'Per Broadcom, HA "Requires additional resources."',
    color: "text-green-400",
    borderColor: "border-green-500",
    selectedBgColor: "bg-green-500/10",
    badgeColor: "bg-green-500",
    nodeFillColor: "bg-green-500",
    nodeBorderColor: "border-green-500",
  },
];
function TopologyTierRow({ tier, tierName, filled, option, isSelected }) {
  const fillColor = isSelected ? option.nodeFillColor : "bg-blueprint-text-dim";
  const borderColor = isSelected ? option.nodeBorderColor : "border-blueprint-border";
  return (
    <div className="flex items-center gap-3">
      <span className="w-24 shrink-0 text-[10px] uppercase tracking-wider text-blueprint-text-dim bp-mono">
        {tierName}
      </span>
      <div className="flex items-center gap-1.5" aria-hidden="true">
        {Array.from(
          {
            length: tier.glyphs,
          },
          (unused, index) => (
            <div
              className={
                filled
                  ? `w-6 h-6 rounded-sm ${fillColor}`
                  : `w-6 h-6 rounded-sm border ${borderColor} ${tier.variable ? "border-dashed" : ""} bg-blueprint-bg-hover`
              }
              key={index}
            />
          ),
        )}
        {tier.variable && <span className="text-xs text-blueprint-text-dim bp-mono">…n</span>}
      </div>
    </div>
  );
}
function VcfmsDeploymentModelCard() {
  const version = useDesignStore((state) => state.design.version);
  const is911 = isVcf911(version ?? "");
  const deploymentModel = useDesignStore((state) => state.design.vcfmsDeploymentModel);
  const setDeploymentModel = useDesignStore((state) => state.setVcfmsDeploymentModel);
  if (showsVcfmsDeploymentModel(version)) {
    return (
      <div className="bp-card p-6 mb-6">
        <h2 className="text-sm font-semibold text-blueprint-text-secondary mb-1">
          VCF Management Services Deployment Model
        </h2>
        <p className="text-sm text-blueprint-text-dim mb-4">
          VCFMS runs as a cluster in the management domain. Choose the control-plane topology — the choice is recorded
          on the design, drives the VCFMS validation advisories, and sets the VCFMS footprint stated in the Upgrade Plan
          export. It also drives the appliance sizing below — Simple bills the Small VCFMS cluster, High Availability
          the Medium one.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {VCFMS_DEPLOYMENT_MODELS.map((baseOption) => {
            const day0Workers = VCFMS_DEPLOYMENT_SIZES.SimpleSmall.worker.firstInstanceNodeCount;
            const option =
              is911 && baseOption.model === "simple"
                ? {
                    ...baseOption,
                    workers: {
                      glyphs: day0Workers,
                      label: `${day0Workers} worker nodes (Day 0)`,
                      variable: false,
                    },
                  }
                : baseOption;
            const Icon = option.icon;
            const isSelected = deploymentModel === option.model;
            return (
              <button
                type="button"
                aria-pressed={isSelected}
                onClick={() => setDeploymentModel(option.model)}
                className={`
                relative p-5 rounded-xl border-2 text-left transition-all
                focus-visible:ring-2 focus-visible:ring-offset-2
                focus-visible:ring-offset-blueprint-bg focus-visible:ring-blueprint-white
                ${isSelected ? `${option.borderColor} ${option.selectedBgColor} ring-2 ring-offset-2 ring-offset-blueprint-bg ring-blueprint-cyan/50` : "border-blueprint-border hover:border-blueprint-text-dim bg-blueprint-bg-hover"}
              `}
                key={option.model}
              >
                {isSelected && (
                  <div
                    className={`absolute top-3 right-3 w-5 h-5 rounded-full ${option.badgeColor} flex items-center justify-center`}
                  >
                    <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path
                        fillRule="evenodd"
                        d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                        clipRule="evenodd"
                      />
                    </svg>
                  </div>
                )}
                <div
                  className={`w-12 h-12 rounded-lg ${option.selectedBgColor} ${option.color} flex items-center justify-center mb-3`}
                >
                  <Icon size={24} />
                </div>
                <h3 className={`font-semibold ${isSelected ? option.color : "text-blueprint-white"}`}>
                  {option.title}
                </h3>
                <p className="text-sm text-blueprint-text-dim mt-1">{option.useCase}</p>
                <div className="mt-4 space-y-2 rounded-lg border border-blueprint-border/60 bg-blueprint-bg/40 p-3">
                  <TopologyTierRow
                    tier={option.controlPlane}
                    tierName="Control plane"
                    filled={true}
                    option={option}
                    isSelected={isSelected}
                  />
                  <TopologyTierRow
                    tier={option.workers}
                    tierName="Workers"
                    filled={false}
                    option={option}
                    isSelected={isSelected}
                  />
                </div>
                <ul className="mt-3 space-y-1">
                  {[option.controlPlane.label, option.workers.label, option.consequence].map((line) => (
                    <li className="text-xs text-blueprint-text-dim flex items-start gap-1.5" key={line}>
                      <div
                        className={`w-1 h-1 mt-1.5 shrink-0 rounded-full ${isSelected ? option.nodeFillColor : "bg-blueprint-text-dim"}`}
                      />
                      {line}
                    </li>
                  ))}
                </ul>
              </button>
            );
          })}
        </div>
        {is911 && (
          <p className="mt-4 text-xs text-blueprint-text-dim" data-testid="vcfms-911-source-note">
            {VCFMS_911_SOURCE_NOTE}
          </p>
        )}
        {!deploymentModel && (
          <p className="mt-4 text-sm text-amber-400">
            No model recorded yet — pick one so the design states the VCFMS footprint.
          </p>
        )}
      </div>
    );
  } else {
    return null;
  }
}
function OperationsAndAutomation({ embedded } = {}) {
  var stretchedConfig;
  var azConfig;
  const sizing = useDesignStore((state) => state.sizing);
  const version = useDesignStore((state) => state.design.version);
  const vcfmsDeploymentModel = useDesignStore((state) => state.design.vcfmsDeploymentModel);
  const updateDeploymentModel = useDesignStore((state) => state.updateActiveInstanceDeploymentModel);
  const setOverridePerComponent = useDesignStore((state) => state.setActiveInstanceOverridePerComponent);
  const updateAppliance = useDesignStore((state) => state.updateActiveInstanceAppliance);
  const instance = useActiveInstance();
  const fleetEnabled = useFleetEnabled();
  const opsAndAutomation = instance.managementDomain.operationsAndAutomation;
  const enterpriseConfig = useEnterpriseConfig();
  const isMultiSite =
    ((stretchedConfig = enterpriseConfig == null ? undefined : enterpriseConfig.stretchedCluster) == null
      ? undefined
      : stretchedConfig.enabled) ||
    ((azConfig = enterpriseConfig == null ? undefined : enterpriseConfig.availabilityZones) == null
      ? undefined
      : azConfig.enabled) ||
    (enterpriseConfig != null && !!enterpriseConfig.multiRackNetwork);
  const applianceIps = instance.managementDomain.applianceIPs;
  const clusters = instance.managementDomain.clusters;
  const hasMultipleClusters = clusters.length > 1;
  const updateClusterPlacement = useDesignStore((state) => state.updateApplianceClusterPlacement);
  // VCF 9.1: the installer deploys VCF Operations and its cloud proxy (collector) new on the first
  // instance (workbook Deploy Management Domain 161-180), so they cannot be excluded there.
  const opsRequired = isVcf91(version) && instance.isFirstInstance !== false;
  const cannotExclude = (key) => opsRequired && (key === "vcfOperations" || key === "vcfOperationsCollector");
  const modeBadgeClass = (mode) => {
    switch (mode) {
      case "ha":
        return "bg-green-500/20 text-green-400 border-green-500/30";
      case "simple":
        return "bg-blue-500/20 text-blue-400 border-blue-500/30";
      case "exclude":
        return "bg-amber-500/20 text-amber-400 border-amber-500/30";
    }
  };
  return (
    <div className={embedded ? "" : "p-8"}>
      {!embedded && (
        <jsxRuntime.Fragment>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl font-bold text-blueprint-white">VCF Operations & Automation</h1>
            {fleetEnabled && (
              <div className="flex items-center gap-2 px-3 py-1 bg-blueprint-cyan/10 border border-blueprint-cyan/30 rounded-full">
                <Cloud size={16} className="text-blueprint-cyan" />
                <span className="text-sm text-blueprint-cyan font-medium">
                  {instance.instanceName}
                  {!instance.isFleetInstance && " (Primary)"}
                </span>
              </div>
            )}
          </div>
          <p className="text-blueprint-text-dim mb-8 bp-mono text-sm">
            Configure deployment mode for each VCF appliance. Use "Override per component" for mixed deployment modes.
          </p>
        </jsxRuntime.Fragment>
      )}
      {fleetEnabled && !instance.isFirstInstance ? (
        <div className="mb-6 p-6 bg-blueprint-bg-card rounded-lg border border-blueprint-border">
          <div className="flex items-start gap-3">
            <Info className="text-amber-400 mt-0.5 shrink-0" size={24} />
            <div>
              <h3 className="font-semibold text-amber-400 mb-2">Not Applicable for Secondary Instances</h3>
              <p className="text-sm text-blueprint-text-secondary mb-3">
                VCF Operations & Automation appliances are <strong>fleet-wide services</strong> deployed only on the
                primary VCF instance. They are not duplicated per-instance — the primary instance's deployment manages
                monitoring, automation, and identity for the entire fleet.
              </p>
              <p className="text-sm text-blueprint-text-dim">
                This secondary instance has its own <strong>SDDC Manager</strong>, <strong>vCenter Server</strong>,{" "}
                <strong>NSX Manager</strong>, and <strong>NSX Edge</strong> nodes — configure those on the{" "}
                <strong>Management VMs</strong> page.
              </p>
            </div>
          </div>
        </div>
      ) : (
        <jsxRuntime.Fragment>
          <div className="bp-card p-6 mb-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">
                  Appliance Deployment Model
                </label>
                <select
                  value={opsAndAutomation.deploymentModel}
                  onChange={(event) => updateDeploymentModel(event.target.value)}
                  className="bp-input"
                >
                  <option value="deploy-ha">Deploy HA (High Availability)</option>
                  <option value="deploy-simple">Deploy Simple (Single Node)</option>
                  {(!opsRequired || opsAndAutomation.deploymentModel === "exclude") && (
                    <option value="exclude">
                      {opsRequired ? "Exclude All (not allowed: VCF Operations is required in 9.1)" : "Exclude All"}
                    </option>
                  )}
                </select>
              </div>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={opsAndAutomation.overridePerComponent}
                  onChange={(event) => setOverridePerComponent(event.target.checked)}
                  className="w-5 h-5 rounded-sm border-blueprint-border bg-blueprint-bg-hover text-blueprint-cyan focus:ring-blueprint-cyan"
                />
                <span className="font-medium text-blueprint-text-secondary">Override per component</span>
              </label>
            </div>
            {!opsAndAutomation.overridePerComponent && (
              <p className="mt-3 text-sm text-blueprint-text-dim">
                All appliances will use the selected deployment model. Enable "Override per component" for granular
                control.
              </p>
            )}
          </div>
          <VcfmsDeploymentModelCard />
          <div className="bp-card overflow-hidden">
            <table className="w-full">
              <thead className="bg-blueprint-bg-hover border-b border-blueprint-border">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-blueprint-cyan uppercase tracking-wider">
                    Component
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-blueprint-cyan uppercase tracking-wider">
                    Mode
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-blueprint-cyan uppercase tracking-wider">
                    Nodes
                  </th>
                  {isMultiSite && (
                    <th className="px-6 py-4 text-center text-sm font-semibold text-blueprint-cyan uppercase tracking-wider">
                      Site
                    </th>
                  )}
                  {hasMultipleClusters && (
                    <th className="px-6 py-4 text-center text-sm font-semibold text-blueprint-cyan uppercase tracking-wider">
                      Cluster
                    </th>
                  )}
                  <th className="px-6 py-4 text-right text-sm font-semibold text-blueprint-cyan uppercase tracking-wider">
                    vCPU
                  </th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-blueprint-cyan uppercase tracking-wider">
                    RAM (GB)
                  </th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-blueprint-cyan uppercase tracking-wider">
                    Storage (GB)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-blueprint-border/50">
                {managementComponentsFor(version).map((key) => {
                  const spec = componentSpecFor(version, key, instance.isFirstInstance);
                  const configured = opsAndAutomation[key];
                  const config =
                    configured ??
                    (isVcf91(version)
                      ? {
                          mode: "simple",
                        }
                      : undefined);
                  const isImplicit = !configured && !!config;
                  if (!spec || !config) {
                    return null;
                  }
                  const isFleetLevel = isFleetLevelComponent(key);
                  const isSecondaryInstance = !instance.isFirstInstance;
                  const isFleetPrimaryOnly = isFleetLevel && isSecondaryInstance;
                  const mode =
                    key === "vcfManagementServices" && vcfmsDeploymentModel ? vcfmsDeploymentModel : config.mode;
                  const effectiveMode = isFleetPrimaryOnly ? "exclude" : mode;
                  const nodeCountOptions = mode === "ha" && spec.supportsScaledHA ? scaledNodeCountOptions(key) : [];
                  const nodeCount = config.nodeCount ?? (mode === "ha" ? spec.ha.nodeCount : spec.simple.nodeCount);
                  const resources = componentResources(
                    key,
                    effectiveMode,
                    effectiveMode === "ha" ? nodeCount : undefined,
                    version,
                    instance.isFirstInstance,
                  );
                  return (
                    <tr
                      className={`hover:bg-blueprint-bg-hover/50 ${isFleetPrimaryOnly ? "opacity-60" : ""}`}
                      key={key}
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-start gap-2">
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <p className="font-medium text-blueprint-white">{spec.displayName}</p>
                              {isFleetLevel && (
                                <span className="px-2 py-0.5 text-xs font-medium bg-blueprint-cyan/20 text-blueprint-cyan border border-blueprint-cyan/30 rounded-sm">
                                  Fleet Primary
                                </span>
                              )}
                              {spec.supportsScaledHA && mode === "ha" && (
                                <span className="px-2 py-0.5 text-xs font-medium bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-sm">
                                  Scalable
                                </span>
                              )}
                            </div>
                            <p className="text-sm text-blueprint-text-dim">{spec.description}</p>
                            {isFleetPrimaryOnly && (
                              <p className="text-xs text-amber-400 mt-1">
                                This appliance runs only on the first VCF instance in your fleet
                              </p>
                            )}
                            {key === "vcfOperations" && !isFleetPrimaryOnly && effectiveMode === "ha" && (
                              <p className="text-xs text-amber-400 mt-1" data-testid="vcf-ops-lb-row-note">
                                HA needs an external load balancer (for example Avi or F5) for the VIP FQDN: KB 442121
                              </p>
                            )}
                            {spec.supportsCA &&
                              mode !== "exclude" &&
                              (() => {
                                const caEnabled = config.continuousAvailability ?? false;
                                return (
                                  <div className="mt-1">
                                    <label className="flex items-center gap-2 cursor-pointer">
                                      <input
                                        type="checkbox"
                                        checked={caEnabled}
                                        onChange={(event) => {
                                          updateAppliance(key, {
                                            continuousAvailability: event.target.checked,
                                          });
                                        }}
                                        className="w-3.5 h-3.5 rounded-sm border-emerald-500/50 bg-blueprint-bg-hover text-emerald-500 focus:ring-emerald-500"
                                      />
                                      <span
                                        className={`text-xs flex items-center gap-1 ${caEnabled ? "text-emerald-400 font-medium" : "text-blueprint-text-dim"}`}
                                      >
                                        <Shield size={12} />
                                        {caEnabled
                                          ? "CA Enabled: replica instance deployed at 2nd site + witness"
                                          : "Enable Continuous Availability (deploys replica at 2nd site)"}
                                      </span>
                                    </label>
                                    {caEnabled && !isMultiSite && (
                                      <p className="text-xs text-amber-400 mt-1 ml-5 flex items-center gap-1">
                                        CA requires stretched cluster or multi-site configuration
                                      </p>
                                    )}
                                    {caEnabled && isMultiSite && (
                                      <p className="text-xs text-emerald-400/70 mt-1 ml-5">
                                        {mode === "simple" ? "1" : nodeCount} node
                                        {(mode === "simple" ? 1 : nodeCount) > 1 ? "s" : ""} at primary site +{" "}
                                        {mode === "simple" ? "1" : nodeCount} replica node
                                        {(mode === "simple" ? 1 : nodeCount) > 1 ? "s" : ""} at secondary site + witness
                                      </p>
                                    )}
                                  </div>
                                );
                              })()}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        {isFleetPrimaryOnly ? (
                          <span className="inline-block px-3 py-1.5 rounded-lg border text-sm font-medium bg-gray-500/20 text-gray-400 border-gray-500/30 cursor-not-allowed">
                            Fleet Primary Only
                          </span>
                        ) : isImplicit ? (
                          <span
                            className="inline-block px-3 py-1.5 rounded-lg border text-sm font-medium bg-blueprint-cyan/20 text-blueprint-cyan border-blueprint-cyan/30"
                            title="Mandatory VCF 9.1 management service — sized automatically, not excludable"
                          >
                            Included
                          </span>
                        ) : opsAndAutomation.overridePerComponent ? (
                          <select
                            value={mode}
                            onChange={(event) =>
                              updateAppliance(key, {
                                mode: event.target.value,
                              })
                            }
                            className={`px-3 py-1.5 rounded-lg border text-sm font-medium ${modeBadgeClass(mode)} bg-transparent focus:ring-2 focus:ring-blueprint-cyan focus:border-transparent`}
                          >
                            <option value="ha">HA</option>
                            <option value="simple">Simple</option>
                            {(!cannotExclude(key) || mode === "exclude") && <option value="exclude">Exclude</option>}
                          </select>
                        ) : (
                          <span
                            className={`inline-block px-3 py-1.5 rounded-lg border text-sm font-medium ${modeBadgeClass(mode)}`}
                          >
                            {mode === "ha" ? "HA" : mode === "simple" ? "Simple" : "Exclude"}
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex justify-center">
                          {effectiveMode === "exclude" ? (
                            <span className="text-blueprint-text-dim">—</span>
                          ) : effectiveMode === "ha" && nodeCountOptions.length > 1 ? (
                            <select
                              value={nodeCount}
                              onChange={(event) =>
                                updateAppliance(key, {
                                  nodeCount: parseInt(event.target.value),
                                })
                              }
                              className="w-[180px] px-3 py-1.5 rounded-sm border border-blueprint-border bg-blueprint-bg-hover text-blueprint-white text-sm font-medium focus:ring-2 focus:ring-blueprint-cyan focus:border-transparent"
                            >
                              <CustomValueNote
                                value={nodeCount}
                                presets={nodeCountOptions}
                                format={(count) => `${count} nodes`}
                              />
                              {nodeCountOptions.map((count) => (
                                <option value={count} key={count}>
                                  {count} nodes
                                  {count === 2 ? " (Active-Active)" : count === 3 ? " (Standard)" : " (Scaled)"}
                                </option>
                              ))}
                            </select>
                          ) : (
                            <span className="w-[180px] text-center bp-mono text-blueprint-text-secondary">
                              {resources.nodeCount}
                            </span>
                          )}
                        </div>
                      </td>
                      {isMultiSite && (
                        <td className="px-6 py-4 text-center">
                          {effectiveMode === "exclude" ? (
                            <span className="text-blueprint-text-dim">—</span>
                          ) : (
                            (() => {
                              const applianceKey = key;
                              const ips = applianceIps == null ? undefined : applianceIps[applianceKey];
                              if (!ips) {
                                return <span className="text-blueprint-text-dim">—</span>;
                              }
                              if ("nodes" in ips && "nodes" in ips && ips.nodes) {
                                const nodes = ips.nodes;
                                const preferredCount = nodes.filter((node) => node.siteId === "preferred").length;
                                const secondaryCount = nodes.filter((node) => node.siteId === "secondary").length;
                                if (preferredCount === 0 && secondaryCount === 0) {
                                  return <span className="text-blueprint-text-dim">—</span>;
                                }
                                if (
                                  nodes.filter((node) => {
                                    var placement;
                                    if ((placement = node.placement) == null) {
                                      return undefined;
                                    } else {
                                      return placement.availabilityZoneId;
                                    }
                                  }).length > 0
                                ) {
                                  const counts = {};
                                  for (const node of nodes) {
                                    const placement = node.placement;
                                    if (
                                      placement != null &&
                                      placement.siteId &&
                                      placement != null &&
                                      placement.availabilityZoneId
                                    ) {
                                      const label = `${placement.siteId === "preferred" ? "P" : "S"}/${placement.availabilityZoneId.slice(-3)}`;
                                      counts[label] = (counts[label] || 0) + 1;
                                    } else if (node.siteId) {
                                      const label = node.siteId === "preferred" ? "P" : "S";
                                      counts[label] = (counts[label] || 0) + 1;
                                    }
                                  }
                                  return (
                                    <span className="text-xs">
                                      {Object.entries(counts).map(([label, count], index) => (
                                        <span key={label}>
                                          {index > 0 && <span className="text-blueprint-text-dim"> + </span>}
                                          <span className={label.startsWith("P") ? "text-blue-400" : "text-amber-400"}>
                                            {count}×{label}
                                          </span>
                                        </span>
                                      ))}
                                    </span>
                                  );
                                }
                                return (
                                  <span className="text-sm">
                                    <span className="text-blue-400">{preferredCount}P</span>
                                    <span className="text-blueprint-text-dim">/</span>
                                    <span className="text-amber-400">{secondaryCount}S</span>
                                  </span>
                                );
                              }
                              const siteId = ips.siteId;
                              if (siteId) {
                                return (
                                  <span
                                    className={`text-sm ${siteId === "preferred" ? "text-blue-400" : "text-amber-400"}`}
                                  >
                                    {siteId === "preferred" ? "P" : "S"}
                                  </span>
                                );
                              } else {
                                return <span className="text-blueprint-text-dim">—</span>;
                              }
                            })()
                          )}
                        </td>
                      )}
                      {hasMultipleClusters && (
                        <td className="px-6 py-4 text-center">
                          {effectiveMode === "exclude" ? (
                            <span className="text-blueprint-text-dim">—</span>
                          ) : (
                            (() => {
                              var nodes;
                              var firstNode;
                              var firstPlacement;
                              var placement;
                              const ips = applianceIps == null ? undefined : applianceIps[key];
                              const defaultClusterId = clusters[0].id;
                              const clusterId =
                                (ips &&
                                  "nodes" in ips &&
                                  ((firstPlacement =
                                    (firstNode = (nodes = ips.nodes) == null ? undefined : nodes[0]) == null
                                      ? undefined
                                      : firstNode.placement) == null
                                    ? undefined
                                    : firstPlacement.clusterId)) ||
                                (ips &&
                                  !Array.isArray(ips) &&
                                  ((placement = ips == null ? undefined : ips.placement) == null
                                    ? undefined
                                    : placement.clusterId)) ||
                                defaultClusterId;
                              return (
                                <select
                                  value={clusterId}
                                  onChange={(event) => {
                                    const ips = applianceIps == null ? undefined : applianceIps[key];
                                    if (ips && "nodes" in ips && ips.nodes) {
                                      ips.nodes.forEach((unused, nodeIndex) =>
                                        updateClusterPlacement(key, nodeIndex, event.target.value),
                                      );
                                    } else {
                                      updateClusterPlacement(key, 0, event.target.value);
                                    }
                                  }}
                                  className="px-2 py-1 rounded-sm border border-blueprint-border bg-blueprint-bg-hover text-blueprint-white text-xs font-medium focus:ring-2 focus:ring-blueprint-cyan focus:border-transparent"
                                >
                                  {clusters.map((cluster) => (
                                    <option value={cluster.id} key={cluster.id}>
                                      {cluster.name}
                                    </option>
                                  ))}
                                </select>
                              );
                            })()
                          )}
                        </td>
                      )}
                      <td className="px-6 py-4 text-right bp-mono text-blueprint-text-secondary">
                        {effectiveMode === "exclude" ? "—" : resources.vcpu}
                      </td>
                      <td className="px-6 py-4 text-right bp-mono text-blueprint-text-secondary">
                        {effectiveMode === "exclude" ? "—" : resources.ramGB}
                      </td>
                      <td className="px-6 py-4 text-right bp-mono text-blueprint-text-secondary">
                        {effectiveMode === "exclude" ? "—" : resources.storageGB}
                      </td>
                    </tr>
                  );
                })}
                {(() => {
                  const listedNames = new Set(
                    managementComponentsFor(version)
                      .map((key) => {
                        var spec;
                        if ((spec = componentSpecFor(version, key, instance.isFirstInstance)) == null) {
                          return undefined;
                        } else {
                          return spec.displayName;
                        }
                      })
                      .filter((name) => !!name),
                  );
                  return ((sizing == null ? undefined : sizing.appliances.breakdown) ?? [])
                    .filter((row) => !listedNames.has(row.name))
                    .map((row) => (
                      <tr className="hover:bg-blueprint-bg-hover/50" key={`engine-${row.name}`}>
                        <td className="px-6 py-4 text-blueprint-white">{row.name}</td>
                        <td className="px-6 py-4 text-blueprint-text-secondary text-sm">
                          {row.mode === "exclude" ? "Excluded" : row.mode === "ha" ? "HA" : "Simple"}
                        </td>
                        <td className="px-6 py-4 text-center text-blueprint-text-secondary">—</td>
                        {isMultiSite && <td className="px-6 py-4 text-center text-blueprint-text-secondary">—</td>}
                        {hasMultipleClusters && (
                          <td className="px-6 py-4 text-center text-blueprint-text-secondary">—</td>
                        )}
                        <td className="px-6 py-4 text-right bp-mono text-blueprint-text-secondary">
                          {row.mode === "exclude" ? "—" : row.vcpu}
                        </td>
                        <td className="px-6 py-4 text-right bp-mono text-blueprint-text-secondary">
                          {row.mode === "exclude" ? "—" : row.ramGB}
                        </td>
                        <td className="px-6 py-4 text-right bp-mono text-blueprint-text-secondary">
                          {row.mode === "exclude" ? "—" : row.storageGB}
                        </td>
                      </tr>
                    ));
                })()}
              </tbody>
              <tfoot className="bg-blueprint-cyan/20 border-t border-blueprint-cyan/30">
                <tr>
                  <td
                    className="px-6 py-4 font-semibold text-blueprint-cyan"
                    colSpan={3 + (isMultiSite ? 1 : 0) + (hasMultipleClusters ? 1 : 0)}
                  >
                    Total Resources
                  </td>
                  <td className="px-6 py-4 text-right bp-mono font-semibold text-blueprint-white">
                    {(sizing == null ? undefined : sizing.appliances.vcpu) ?? 0}
                  </td>
                  <td className="px-6 py-4 text-right bp-mono font-semibold text-blueprint-white">
                    {(sizing == null ? undefined : sizing.appliances.ramGB) ?? 0}
                  </td>
                  <td className="px-6 py-4 text-right bp-mono font-semibold text-blueprint-white">
                    {(sizing == null ? undefined : sizing.appliances.storageGB) ?? 0}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
          <div className="mt-6 p-4 bg-blueprint-cyan/10 rounded-lg border border-blueprint-cyan/30">
            <h3 className="font-semibold text-blueprint-cyan mb-2">Deployment Mode Details</h3>
            <ul className="text-sm text-blueprint-text-secondary space-y-1">
              <li>
                <strong className="text-blueprint-white">HA:</strong> High availability with 3+ nodes - recommended for
                production
              </li>
              <li>
                <strong className="text-blueprint-white">Simple:</strong> Single node deployment - suitable for lab/dev
                environments
              </li>
              <li>
                <strong className="text-blueprint-white">Exclude:</strong> Component not deployed - reduces resource
                requirements
              </li>
            </ul>
          </div>
          <div className="mt-4 p-4 bg-emerald-500/10 rounded-lg border border-emerald-500/30">
            <h3 className="font-semibold text-emerald-400 mb-2">Multi-Node & Continuous Availability</h3>
            <ul className="text-sm text-blueprint-text-secondary space-y-2">
              <li>
                <strong className="text-blueprint-white">Standard HA (3 nodes):</strong> 1 Primary + 1 Primary Replica +
                1 Data node. Protects against single node failure.
              </li>
              <li>
                <strong className="text-blueprint-white">Scaled HA (5-7 nodes):</strong> Additional data nodes for large
                environments with more objects to monitor.
              </li>
              <li>
                <strong className="text-blueprint-white">Continuous Availability (CA):</strong> Deploys a replica of the
                appliance at a 2nd site plus a witness at a 3rd site. Works with any node count — even a single-node
                deployment can have CA. Think "stretched cluster for Operations." Requires multi-site / stretched
                cluster configuration.
              </li>
            </ul>
            <p className="text-xs text-blueprint-text-dim mt-3">
              Note: Appliances marked "Scalable" support multi-node configurations. CA is independent of node count — it
              replicates the entire deployment across sites.
            </p>
          </div>
        </jsxRuntime.Fragment>
      )}
    </div>
  );
}
const APPLIANCE_SUBNET_MASKS = [
  {
    mask: "255.255.255.0",
    label: "/24 (255.255.255.0)",
  },
  {
    mask: "255.255.254.0",
    label: "/23 (255.255.254.0)",
  },
  {
    mask: "255.255.252.0",
    label: "/22 (255.255.252.0)",
  },
  {
    mask: "255.255.0.0",
    label: "/16 (255.255.0.0)",
  },
];
const APPLIANCE_SUBNET_MASK_VALUES = APPLIANCE_SUBNET_MASKS.map((option) => option.mask);
const NODE_SUBNET_MASKS = [
  {
    mask: "255.255.255.0",
    label: "/24",
  },
  {
    mask: "255.255.254.0",
    label: "/23",
  },
  {
    mask: "255.255.0.0",
    label: "/16",
  },
];
const NODE_SUBNET_MASK_VALUES = NODE_SUBNET_MASKS.map((option) => option.mask);
const MGMT_APPLIANCES = [
  {
    key: "sddcManager",
    name: "SDDC Manager",
    description: "VCF lifecycle management",
    icon: Settings,
    isClustered: false,
    isRequired: true,
  },
  {
    key: "vCenterServer",
    name: "vCenter Server",
    description: "vSphere management",
    icon: Server,
    isClustered: false,
    isRequired: true,
  },
  {
    key: "nsxManager",
    name: "NSX Manager Cluster",
    description: "NSX-T management plane",
    icon: Network,
    isClustered: true,
    nodeCount: 3,
    hasVIP: true,
    isRequired: true,
  },
  {
    key: "nsxEdge",
    name: "NSX Edge Nodes",
    description: "NSX-T data plane",
    icon: Shield,
    isClustered: false,
    isRequired: true,
  },
  {
    key: "vcfOperations",
    name: "VCF Operations",
    description: "Monitoring and analytics",
    icon: Activity,
    isClustered: true,
    nodeCount: 3,
    hasVIP: true,
    isRequired: false,
  },
  {
    key: "vcfAutomation",
    name: "VCF Automation",
    description: "Cloud automation and self-service portal",
    icon: Globe,
    isClustered: true,
    nodeCount: 3,
    hasVIP: true,
    isRequired: false,
  },
  {
    key: "identityBroker",
    name: "Identity Broker",
    description: "Federation identity",
    icon: Key,
    isClustered: true,
    nodeCount: 3,
    hasVIP: true,
    isRequired: false,
  },
  {
    key: "aviLoadBalancer",
    name: "AVI Load Balancer",
    description: "Application load balancing",
    icon: Layers,
    isClustered: true,
    nodeCount: 3,
    hasVIP: true,
    isRequired: false,
  },
  {
    key: "securityServicesPlatform",
    name: "Security Services Platform",
    description: "Distributed security services",
    icon: Shield,
    isClustered: false,
    isRequired: false,
  },
];
const DEFAULT_SUBNET_MASK = "255.255.255.0";
function ManagementApplianceIps({
  applianceIPs,
  onUpdate,
  version,
  networkGateway = "",
  networkSubnetMask = DEFAULT_SUBNET_MASK,
  isFirstInstance = true,
  stretchedClusterEnabled = false,
  preferredSiteName,
  secondarySiteName,
  onNodeSiteChange,
  onAutoDistribute,
  availabilityZones = [],
  onNodePlacementChange,
  onAutoDistributePlacement,
  managementSubnet,
  applianceSubnet,
  domainName = DEFAULT_DNS_DOMAIN,
  edgeNodeCount = 0,
  occupiedIPs = new Set(),
}) {
  var sddcManagerForDeps;
  var vcenterForDeps;
  const [expandedSections, setExpandedSections] = React.useState(
    new Set(["sddcManager", "vCenterServer", "nsxManager"]),
  );
  const applianceNetwork = applianceSubnet || managementSubnet;
  // VCF 9.1: VCF Operations is deployed new on the first instance (workbook Deploy Management Domain
  // 161-170) and Identity Broker is a VCF Management Services component with one FQDN and IP (174, 366).
  const is91 = isVcf91(version ?? "");
  const isRequiredAppliance = (appliance) =>
    appliance.isRequired || (is91 && isFirstInstance && appliance.key === "vcfOperations");
  const shownAppliance = (appliance) => !(is91 && appliance.key === "identityBroker");
  const autoFillIps = React.useCallback(() => {
    const network = applianceNetwork;
    const cidr = network ? parseCidrBase(network) : null;
    if (!cidr) {
      return;
    }
    const gateway = `${cidr.baseOctets}.1`;
    const subnetMask = networkSubnetMask;
    let nextOctet = 20;
    const skipOccupied = () => {
      while (nextOctet <= 254 && occupiedIPs.has(`${cidr.baseOctets}.${nextOctet}`)) {
        nextOctet++;
      }
      return nextOctet;
    };
    const nextAppliance = (hostname) => {
      skipOccupied();
      const ipAddress = `${cidr.baseOctets}.${nextOctet}`;
      nextOctet++;
      return {
        hostname,
        ipAddress,
        subnetMask,
        gateway,
      };
    };
    const nextCluster = (prefix, nodeCount) => {
      const vip = `${cidr.baseOctets}.${nextOctet}`;
      nextOctet++;
      const nodes = Array.from(
        {
          length: nodeCount,
        },
        (_node, index) => nextAppliance(`${prefix}${String(index + 1).padStart(2, "0")}.${domainName}`),
      );
      return {
        vip,
        nodes,
      };
    };
    const ips = {
      sddcManager: nextAppliance(`sddc-mgr.${domainName}`),
      vCenterServer: nextAppliance(`vcenter.${domainName}`),
      nsxManager: nextCluster("nsx-mgr", 3),
      ...(edgeNodeCount > 0
        ? {
            nsxEdge: Array.from(
              {
                length: edgeNodeCount,
              },
              (_edge, index) => nextAppliance(`nsx-edge-${String(index + 1).padStart(2, "0")}.${domainName}`),
            ),
          }
        : {}),
      // Keep the VIP hostname and load balancer choice: they are design decisions, not addresses.
      vcfOperations: {
        ...nextCluster("vcf-ops", 3),
        ...(applianceIPs && applianceIPs.vcfOperations && applianceIPs.vcfOperations.vipHostname
          ? { vipHostname: applianceIPs.vcfOperations.vipHostname }
          : {}),
        ...(applianceIPs && applianceIPs.vcfOperations && applianceIPs.vcfOperations.loadBalancer
          ? { loadBalancer: applianceIPs.vcfOperations.loadBalancer }
          : {}),
      },
      vcfAutomation: nextCluster("vcf-auto", 3),
      ...(is91
        ? (() => {
            const identityBroker = nextAppliance(`id-broker.${domainName}`);
            return {
              identityBroker: {
                ...(applianceIPs && applianceIPs.identityBroker),
                vip: identityBroker.ipAddress,
                vipHostname: identityBroker.hostname,
              },
              licenseServer: nextAppliance(`license.${domainName}`),
            };
          })()
        : { identityBroker: nextCluster("id-broker", 3) }),
    };
    onUpdate(ips);
  }, [applianceNetwork, networkSubnetMask, onUpdate, domainName, edgeNodeCount, occupiedIPs, is91, applianceIPs]);
  const previousNetwork = React.useRef(applianceNetwork);
  React.useEffect(() => {
    var sddcManager;
    var vcenter;
    if (
      previousNetwork.current !== applianceNetwork &&
      applianceNetwork &&
      (((sddcManager = applianceIPs == null ? undefined : applianceIPs.sddcManager) != null && sddcManager.ipAddress) ||
        ((vcenter = applianceIPs == null ? undefined : applianceIPs.vCenterServer) != null && vcenter.ipAddress))
    ) {
      autoFillIps();
    }
    previousNetwork.current = applianceNetwork;
  }, [
    applianceNetwork,
    (sddcManagerForDeps = applianceIPs == null ? undefined : applianceIPs.sddcManager) == null
      ? undefined
      : sddcManagerForDeps.ipAddress,
    (vcenterForDeps = applianceIPs == null ? undefined : applianceIPs.vCenterServer) == null
      ? undefined
      : vcenterForDeps.ipAddress,
    autoFillIps,
  ]);
  const hasAzs = availabilityZones.length > 0;
  const zonesForSite = (siteId) =>
    availabilityZones.filter(
      (zone) => zone.type !== "witness" && (zone.type === "primary" ? "preferred" : "secondary") === siteId,
    );
  const racksForZone = (zoneId) => {
    var zoneMatch;
    return (
      ((zoneMatch = availabilityZones.find((zone) => zone.id === zoneId)) == null ? undefined : zoneMatch.racks) || []
    );
  };
  const hostsForRack = (zoneId, rackId) => {
    var rackMatch;
    return (
      ((rackMatch = racksForZone(zoneId).find((rack) => rack.id === rackId)) == null ? undefined : rackMatch.hosts) ||
      []
    );
  };
  const toggleSection = (key) => {
    setExpandedSections((previous) => {
      const next = new Set(previous);
      if (next.has(key)) {
        next.delete(key);
      } else {
        next.add(key);
      }
      return next;
    });
  };
  const updateSingleAppliance = React.useCallback(
    (key, field, value) => {
      const ips = applianceIPs || {};
      const current = ips[key];
      const next = {
        hostname: (current == null ? undefined : current.hostname) || "",
        ipAddress: (current == null ? undefined : current.ipAddress) || "",
        subnetMask: (current == null ? undefined : current.subnetMask) || networkSubnetMask,
        gateway: (current == null ? undefined : current.gateway) || networkGateway,
        [field]: value,
      };
      if (field === "ipAddress" && value && isValidIpv4(value)) {
        const gateway = defaultGatewayFor(value);
        const currentGateway = (current == null ? undefined : current.gateway) || "";
        if (gateway && (!currentGateway || currentGateway === networkGateway)) {
          next.gateway = gateway;
        }
      }
      const update = {
        ...ips,
        [key]: next,
      };
      onUpdate(update);
    },
    [applianceIPs, onUpdate, networkGateway, networkSubnetMask],
  );
  const updateClusterAppliance = React.useCallback(
    (key, nodeIndex, field, value) => {
      var applianceDef;
      const ips = applianceIPs || {};
      const current = ips[key];
      const nodeCount =
        ((applianceDef = MGMT_APPLIANCES.find((appliance) => appliance.key === key)) == null
          ? undefined
          : applianceDef.nodeCount) || 3;
      const nodes =
        (current == null ? undefined : current.nodes) ||
        Array.from(
          {
            length: nodeCount,
          },
          () => ({
            hostname: "",
            ipAddress: "",
            subnetMask: networkSubnetMask,
            gateway: networkGateway,
          }),
        );
      if (nodeIndex === "vip") {
        const update = {
          ...ips,
          [key]: {
            ...current,
            vip: field === "ipAddress" ? value : (current == null ? undefined : current.vip) || "",
            vipHostname: field === "hostname" ? value : (current == null ? undefined : current.vipHostname) || "",
            nodes,
          },
        };
        onUpdate(update);
      } else {
        const nextNodes = nodes.map((node, index) => {
          if (index !== nodeIndex) {
            return node;
          }
          const nextNode = {
            ...node,
            [field]: value,
          };
          if (field === "ipAddress" && value && isValidIpv4(value)) {
            const gateway = defaultGatewayFor(value);
            const currentGateway = node.gateway || "";
            if (gateway && (!currentGateway || currentGateway === networkGateway)) {
              nextNode.gateway = gateway;
            }
          }
          return nextNode;
        });
        if (nodeIndex === 0 && value) {
          if (field === "hostname") {
            const match = value.match(/^(.+?)(\d+)(\..*)?$/);
            if (match) {
              const [, prefix, digits, suffix = ""] = match;
              const start = parseInt(digits, 10);
              const width = digits.length;
              for (let offset = 1; offset < nextNodes.length; offset++) {
                if (!nextNodes[offset].hostname) {
                  nextNodes[offset] = {
                    ...nextNodes[offset],
                    hostname: `${prefix}${String(start + offset).padStart(width, "0")}${suffix}`,
                  };
                }
              }
            }
          }
          if (field === "ipAddress" && isValidIpv4(value)) {
            const octets = value.split(".");
            const lastOctet = parseInt(octets[3], 10);
            for (let offset = 1; offset < nextNodes.length; offset++) {
              if (!nextNodes[offset].ipAddress && lastOctet + offset <= 254) {
                const ip = `${octets[0]}.${octets[1]}.${octets[2]}.${lastOctet + offset}`;
                nextNodes[offset] = {
                  ...nextNodes[offset],
                  ipAddress: ip,
                };
                const gateway = defaultGatewayFor(ip);
                if (gateway && (!nextNodes[offset].gateway || nextNodes[offset].gateway === networkGateway)) {
                  nextNodes[offset] = {
                    ...nextNodes[offset],
                    gateway,
                  };
                }
              }
            }
          }
        }
        const update = {
          ...ips,
          [key]: {
            vip: (current == null ? undefined : current.vip) || "",
            vipHostname: (current == null ? undefined : current.vipHostname) || "",
            nodes: nextNodes,
          },
        };
        onUpdate(update);
      }
    },
    [applianceIPs, onUpdate, networkGateway, networkSubnetMask],
  );
  const updateEdge = React.useCallback(
    (edgeIndex, field, value) => {
      const ips = applianceIPs || {};
      const edges = (
        ips.nsxEdge || [
          {
            hostname: "",
            ipAddress: "",
            subnetMask: networkSubnetMask,
            gateway: networkGateway,
          },
          {
            hostname: "",
            ipAddress: "",
            subnetMask: networkSubnetMask,
            gateway: networkGateway,
          },
        ]
      ).map((edge, index) => {
        if (index !== edgeIndex) {
          return edge;
        }
        const nextEdge = {
          ...edge,
          [field]: value,
        };
        if (field === "ipAddress" && value && isValidIpv4(value)) {
          const gateway = defaultGatewayFor(value);
          const currentGateway = edge.gateway || "";
          if (gateway && (!currentGateway || currentGateway === networkGateway)) {
            nextEdge.gateway = gateway;
          }
        }
        return nextEdge;
      });
      const update = {
        ...ips,
        nsxEdge: edges,
      };
      onUpdate(update);
    },
    [applianceIPs, onUpdate, networkGateway, networkSubnetMask],
  );
  const addEdge = React.useCallback(() => {
    const ips = applianceIPs || {};
    const edges = ips.nsxEdge || [];
    const update = {
      ...ips,
      nsxEdge: [
        ...edges,
        {
          hostname: "",
          ipAddress: "",
          subnetMask: networkSubnetMask,
          gateway: networkGateway,
        },
      ],
    };
    onUpdate(update);
  }, [applianceIPs, onUpdate, networkGateway, networkSubnetMask]);
  const removeEdge = React.useCallback(
    (edgeIndex) => {
      const ips = applianceIPs || {};
      const edges = ips.nsxEdge || [];
      if (edges.length <= 2) {
        return;
      }
      const update = {
        ...ips,
        nsxEdge: edges.filter((_edge, index) => index !== edgeIndex),
      };
      onUpdate(update);
    },
    [applianceIPs, onUpdate],
  );
  const renderSingleAppliance = (appliance) => {
    const ips = applianceIPs == null ? undefined : applianceIPs[appliance.key];
    const expanded = expandedSections.has(appliance.key);
    const Icon = appliance.icon;
    return (
      <div className="border border-blueprint-border rounded-lg overflow-hidden" key={appliance.key}>
        <div
          className="flex items-center justify-between p-3 bg-blueprint-bg-hover cursor-pointer"
          onClick={() => toggleSection(appliance.key)}
        >
          <div className="flex items-center gap-3">
            <Icon size={18} className="text-blueprint-text-dim" />
            <div>
              <span className="font-medium text-blueprint-white">{appliance.name}</span>
              <span className="text-xs text-blueprint-text-dim ml-2">{appliance.description}</span>
            </div>
            {isRequiredAppliance(appliance) && (
              <span className="text-xs bg-red-500/20 text-red-400 px-1.5 py-0.5 rounded-sm border border-red-500/30">
                Required
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            {(ips == null ? undefined : ips.ipAddress) && (
              <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded-sm border border-green-500/30">
                {ips.ipAddress}
              </span>
            )}
            {expanded ? (
              <ChevronUp size={18} className="text-blueprint-text-dim" />
            ) : (
              <ChevronDown size={18} className="text-blueprint-text-dim" />
            )}
          </div>
        </div>
        {expanded && (
          <div className="p-4 bg-blueprint-bg-card">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">Hostname (FQDN)</label>
                <input
                  type="text"
                  value={(ips == null ? undefined : ips.hostname) || ""}
                  onChange={(event) => updateSingleAppliance(appliance.key, "hostname", event.target.value)}
                  placeholder={`${appliance.key.toLowerCase()}.${domainName}`}
                  className="bp-input w-full text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">IP Address</label>
                <input
                  type="text"
                  value={(ips == null ? undefined : ips.ipAddress) || ""}
                  onChange={(event) => updateSingleAppliance(appliance.key, "ipAddress", event.target.value)}
                  placeholder="10.0.100.10"
                  className="bp-input w-full text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">Subnet Mask</label>
                <select
                  value={(ips == null ? undefined : ips.subnetMask) || networkSubnetMask}
                  onChange={(event) => updateSingleAppliance(appliance.key, "subnetMask", event.target.value)}
                  className="bp-input w-full text-sm"
                >
                  {((ips == null ? undefined : ips.subnetMask) || networkSubnetMask) &&
                    !APPLIANCE_SUBNET_MASK_VALUES.includes(
                      (ips == null ? undefined : ips.subnetMask) || networkSubnetMask,
                    ) && (
                      <option value={(ips == null ? undefined : ips.subnetMask) || networkSubnetMask}>
                        {(ips == null ? undefined : ips.subnetMask) || networkSubnetMask} (imported)
                      </option>
                    )}
                  {APPLIANCE_SUBNET_MASKS.map(({ mask, label }) => (
                    <option value={mask} key={mask}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">Gateway</label>
                <input
                  type="text"
                  value={(ips == null ? undefined : ips.gateway) || networkGateway}
                  onChange={(event) => updateSingleAppliance(appliance.key, "gateway", event.target.value)}
                  placeholder="10.0.100.1"
                  className="bp-input w-full text-sm"
                />
              </div>
              {stretchedClusterEnabled &&
                (onNodePlacementChange || onNodeSiteChange) &&
                (() => {
                  const applianceEntry = applianceIPs == null ? undefined : applianceIPs[appliance.key];
                  const placement =
                    applianceEntry && typeof applianceEntry == "object" && "placement" in applianceEntry
                      ? applianceEntry.placement
                      : undefined;
                  const currentSiteId =
                    (placement == null ? undefined : placement.siteId) ||
                    (applianceEntry && typeof applianceEntry == "object" && "siteId" in applianceEntry
                      ? applianceEntry.siteId
                      : "");
                  return (
                    <div className="flex items-end gap-2 shrink-0">
                      <div className="w-28">
                        <label className="block text-xs text-blueprint-text-dim mb-1">Site</label>
                        <select
                          value={currentSiteId || ""}
                          onChange={(event) => {
                            const siteId = event.target.value === "" ? null : event.target.value;
                            if (onNodePlacementChange) {
                              onNodePlacementChange(appliance.key, 0, {
                                siteId,
                              });
                            } else if (onNodeSiteChange) {
                              onNodeSiteChange(appliance.key, 0, siteId);
                            }
                          }}
                          className="bp-input text-sm w-full"
                        >
                          <option value="">Any</option>
                          <option value="preferred">{preferredSiteName || "Preferred"}</option>
                          <option value="secondary">{secondarySiteName || "Secondary"}</option>
                        </select>
                      </div>
                      {hasAzs &&
                        (placement == null ? undefined : placement.siteId) &&
                        (() => {
                          var affinityForHostSelect;
                          var affinityForCheck;
                          var affinityForRule;
                          const zones = zonesForSite(placement.siteId);
                          return (
                            <jsxRuntime.Fragment>
                              <div className="w-28">
                                <label className="block text-xs text-blueprint-text-dim mb-1">AZ</label>
                                <select
                                  value={(placement == null ? undefined : placement.availabilityZoneId) || ""}
                                  onChange={(event) =>
                                    onNodePlacementChange == null
                                      ? undefined
                                      : onNodePlacementChange(appliance.key, 0, {
                                          availabilityZoneId: event.target.value || undefined,
                                        })
                                  }
                                  className="bp-input text-sm w-full"
                                >
                                  <option value="">Any</option>
                                  {zones.map((zone) => (
                                    <option value={zone.id} key={zone.id}>
                                      {zone.name}
                                    </option>
                                  ))}
                                </select>
                              </div>
                              {(placement == null ? undefined : placement.availabilityZoneId) && (
                                <div className="w-24">
                                  <label className="block text-xs text-blueprint-text-dim mb-1">Rack</label>
                                  <select
                                    value={(placement == null ? undefined : placement.rackId) || ""}
                                    onChange={(event) =>
                                      onNodePlacementChange == null
                                        ? undefined
                                        : onNodePlacementChange(appliance.key, 0, {
                                            rackId: event.target.value || undefined,
                                          })
                                    }
                                    className="bp-input text-sm w-full"
                                  >
                                    <option value="">Any</option>
                                    {racksForZone(placement.availabilityZoneId).map((rack) => (
                                      <option value={rack.id} key={rack.id}>
                                        {rack.name}
                                      </option>
                                    ))}
                                  </select>
                                </div>
                              )}
                              {(placement == null ? undefined : placement.rackId) && (
                                <div className="w-32">
                                  <label className="block text-xs text-blueprint-text-dim mb-1">Host Affinity</label>
                                  <div className="flex gap-1">
                                    <select
                                      value={
                                        ((affinityForHostSelect =
                                          placement == null ? undefined : placement.hostAffinity) == null
                                          ? undefined
                                          : affinityForHostSelect.hostId) || ""
                                      }
                                      onChange={(event) => {
                                        var affinityForChange;
                                        if (onNodePlacementChange == null) {
                                          return undefined;
                                        } else {
                                          return onNodePlacementChange(appliance.key, 0, {
                                            hostAffinity: event.target.value
                                              ? {
                                                  hostId: event.target.value,
                                                  rule:
                                                    ((affinityForChange =
                                                      placement == null ? undefined : placement.hostAffinity) == null
                                                      ? undefined
                                                      : affinityForChange.rule) || "should",
                                                }
                                              : undefined,
                                          });
                                        }
                                      }}
                                      className="bp-input text-sm flex-1"
                                    >
                                      <option value="">None</option>
                                      {hostsForRack(placement.availabilityZoneId ?? "", placement.rackId ?? "").map(
                                        (host) => (
                                          <option value={host.id} key={host.id}>
                                            {host.hostname || host.id}
                                          </option>
                                        ),
                                      )}
                                    </select>
                                    {((affinityForCheck = placement == null ? undefined : placement.hostAffinity) ==
                                    null
                                      ? undefined
                                      : affinityForCheck.hostId) && (
                                      <select
                                        value={
                                          ((affinityForRule = placement == null ? undefined : placement.hostAffinity) ==
                                          null
                                            ? undefined
                                            : affinityForRule.rule) || "should"
                                        }
                                        onChange={(event) =>
                                          onNodePlacementChange == null
                                            ? undefined
                                            : onNodePlacementChange(appliance.key, 0, {
                                                hostAffinity: {
                                                  ...placement.hostAffinity,
                                                  rule: event.target.value,
                                                },
                                              })
                                        }
                                        className="bp-input text-sm w-16"
                                      >
                                        <option value="should">should</option>
                                        <option value="must">must</option>
                                      </select>
                                    )}
                                  </div>
                                </div>
                              )}
                            </jsxRuntime.Fragment>
                          );
                        })()}
                    </div>
                  );
                })()}
            </div>
          </div>
        )}
      </div>
    );
  };
  const renderClusterAppliance = (appliance) => {
    var nodeList;
    const ips = applianceIPs == null ? undefined : applianceIPs[appliance.key];
    const expanded = expandedSections.has(appliance.key);
    const Icon = appliance.icon;
    const nodeCount =
      ((nodeList = ips == null ? undefined : ips.nodes) == null ? undefined : nodeList.length) ||
      appliance.nodeCount ||
      3;
    return (
      <div className="border border-blueprint-border rounded-lg overflow-hidden" key={appliance.key}>
        <div
          className="flex items-center justify-between p-3 bg-blueprint-bg-hover cursor-pointer"
          onClick={() => toggleSection(appliance.key)}
        >
          <div className="flex items-center gap-3">
            <Icon size={18} className="text-blueprint-text-dim" />
            <div>
              <span className="font-medium text-blueprint-white">{appliance.name}</span>
              <span className="text-xs text-blueprint-text-dim ml-2">{appliance.description}</span>
              <span className="text-xs text-blueprint-cyan ml-2">({nodeCount} nodes)</span>
            </div>
            {isRequiredAppliance(appliance) && (
              <span className="text-xs bg-red-500/20 text-red-400 px-1.5 py-0.5 rounded-sm border border-red-500/30">
                Required
              </span>
            )}
            {stretchedClusterEnabled && (onAutoDistributePlacement || onAutoDistribute) && (
              <div className="flex items-center gap-1" onClick={(event) => event.stopPropagation()}>
                {hasAzs && onAutoDistributePlacement ? (
                  <select
                    onChange={(event) => {
                      if (event.target.value) {
                        onAutoDistributePlacement(appliance.key, event.target.value);
                        event.target.value = "";
                      }
                    }}
                    className="text-xs px-2 py-1 rounded-sm border border-blueprint-cyan/30 text-blueprint-cyan bg-transparent hover:bg-blueprint-cyan/10 transition-colors cursor-pointer"
                    defaultValue=""
                  >
                    <option value="" disabled={true}>
                      Auto-Distribute...
                    </option>
                    <option value="site">by Site</option>
                    <option value="az">by AZ</option>
                    <option value="rack">by Rack</option>
                  </select>
                ) : onAutoDistribute ? (
                  <button
                    onClick={() => onAutoDistribute(appliance.key)}
                    className="text-xs px-2 py-1 rounded-sm border border-blueprint-cyan/30 text-blueprint-cyan hover:bg-blueprint-cyan/10 transition-colors"
                  >
                    Auto-Distribute
                  </button>
                ) : null}
              </div>
            )}
          </div>
          <div className="flex items-center gap-2">
            {((ips == null ? undefined : ips.vip) || (ips == null ? undefined : ips.vipHostname)) && (
              <span className="text-xs bg-purple-500/20 text-purple-400 px-2 py-1 rounded-sm border border-purple-500/30">
                VIP: {ips.vipHostname ? `${ips.vipHostname} (${ips.vip || "—"})` : ips.vip}
              </span>
            )}
            {expanded ? (
              <ChevronUp size={18} className="text-blueprint-text-dim" />
            ) : (
              <ChevronDown size={18} className="text-blueprint-text-dim" />
            )}
          </div>
        </div>
        {expanded && (
          <div className="p-4 bg-blueprint-bg-card space-y-4">
            {appliance.hasVIP && (
              <div className="pb-3 border-b border-blueprint-border">
                <label className="block text-xs font-medium text-purple-400 mb-2">Cluster VIP (Virtual IP)</label>
                <div className="flex gap-3">
                  <div>
                    <label className="block text-xs text-blueprint-text-dim mb-1">Hostname</label>
                    <input
                      type="text"
                      value={(ips == null ? undefined : ips.vipHostname) || ""}
                      onChange={(event) => updateClusterAppliance(appliance.key, "vip", "hostname", event.target.value)}
                      placeholder={`${appliance.key.toLowerCase()}-vip.${domainName}`}
                      className="bp-input w-64 text-sm border-purple-500/30! focus:ring-purple-500! focus:border-purple-500!"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-blueprint-text-dim mb-1">IP Address</label>
                    <input
                      type="text"
                      value={(ips == null ? undefined : ips.vip) || ""}
                      onChange={(event) =>
                        updateClusterAppliance(appliance.key, "vip", "ipAddress", event.target.value)
                      }
                      placeholder="10.0.100.50"
                      className="bp-input w-64 text-sm border-purple-500/30! focus:ring-purple-500! focus:border-purple-500!"
                    />
                  </div>
                </div>
                {appliance.key === "vcfOperations" && (
                  <div className="mt-2">
                    <label className="block text-xs text-blueprint-text-dim mb-1">External load balancer</label>
                    <select
                      data-testid="vcf-ops-load-balancer"
                      value={(ips && ips.loadBalancer) || ""}
                      onChange={(event) =>
                        onUpdate({
                          ...applianceIPs,
                          vcfOperations: {
                            ...(applianceIPs && applianceIPs.vcfOperations),
                            loadBalancer: event.target.value || undefined,
                          },
                        })
                      }
                      className="bp-input w-64 text-sm"
                    >
                      {VCF_OPS_LOAD_BALANCERS.map((loadBalancer) => (
                        <option value={loadBalancer.id} key={loadBalancer.id}>
                          {loadBalancer.label}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
                {appliance.key === "vcfOperations" && (
                  <p
                    className="mt-2 text-xs text-amber-400 bg-amber-500/10 border border-amber-500/30 rounded-sm px-2 py-1.5"
                    data-testid="vcf-ops-lb-note"
                  >
                    {VCF_OPS_LB_NOTE}
                  </p>
                )}
              </div>
            )}
            {Array.from(
              {
                length: nodeCount,
              },
              (_node, nodeIndex) => {
                var nodeList;
                const node = (nodeList = ips == null ? undefined : ips.nodes) == null ? undefined : nodeList[nodeIndex];
                return (
                  <div className="grid grid-cols-1 md:grid-cols-5 gap-3 items-end" key={nodeIndex}>
                    <div className="md:col-span-1">
                      <span className="text-sm font-medium text-blueprint-text-secondary">Node {nodeIndex + 1}</span>
                    </div>
                    <div>
                      <label className="block text-xs text-blueprint-text-dim mb-1">Hostname</label>
                      <input
                        type="text"
                        value={(node == null ? undefined : node.hostname) || ""}
                        onChange={(event) =>
                          updateClusterAppliance(appliance.key, nodeIndex, "hostname", event.target.value)
                        }
                        placeholder={`${appliance.key.toLowerCase()}-${nodeIndex + 1}.${domainName}`}
                        className="bp-input w-full text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-blueprint-text-dim mb-1">IP Address</label>
                      <input
                        type="text"
                        value={(node == null ? undefined : node.ipAddress) || ""}
                        onChange={(event) =>
                          updateClusterAppliance(appliance.key, nodeIndex, "ipAddress", event.target.value)
                        }
                        placeholder={`10.0.100.${51 + nodeIndex}`}
                        className="bp-input w-full text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-blueprint-text-dim mb-1">Subnet</label>
                      <select
                        value={(node == null ? undefined : node.subnetMask) || networkSubnetMask}
                        onChange={(event) =>
                          updateClusterAppliance(appliance.key, nodeIndex, "subnetMask", event.target.value)
                        }
                        className="bp-input w-full text-sm"
                      >
                        {((node == null ? undefined : node.subnetMask) || networkSubnetMask) &&
                          !NODE_SUBNET_MASK_VALUES.includes(
                            (node == null ? undefined : node.subnetMask) || networkSubnetMask,
                          ) && (
                            <option value={(node == null ? undefined : node.subnetMask) || networkSubnetMask}>
                              {(node == null ? undefined : node.subnetMask) || networkSubnetMask} (imported)
                            </option>
                          )}
                        {NODE_SUBNET_MASKS.map(({ mask, label }) => (
                          <option value={mask} key={mask}>
                            {label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs text-blueprint-text-dim mb-1">Gateway</label>
                      <input
                        type="text"
                        value={(node == null ? undefined : node.gateway) || networkGateway}
                        onChange={(event) =>
                          updateClusterAppliance(appliance.key, nodeIndex, "gateway", event.target.value)
                        }
                        placeholder="10.0.100.1"
                        className="bp-input w-full text-sm"
                      />
                    </div>
                    {stretchedClusterEnabled &&
                      (onNodePlacementChange || onNodeSiteChange) &&
                      (() => {
                        const placement = node == null ? undefined : node.placement;
                        const currentSiteId =
                          (placement == null ? undefined : placement.siteId) ||
                          (node == null ? undefined : node.siteId) ||
                          "";
                        return (
                          <div className="flex items-end gap-2 shrink-0 md:col-span-5 mt-1">
                            <div className="w-28">
                              <label className="block text-xs text-blueprint-text-dim mb-1">Site</label>
                              <select
                                value={currentSiteId}
                                onChange={(event) => {
                                  const siteId = event.target.value === "" ? null : event.target.value;
                                  if (onNodePlacementChange) {
                                    onNodePlacementChange(appliance.key, nodeIndex, {
                                      siteId,
                                    });
                                  } else if (onNodeSiteChange) {
                                    onNodeSiteChange(appliance.key, nodeIndex, siteId);
                                  }
                                }}
                                className="bp-input text-sm w-full"
                              >
                                <option value="">Any</option>
                                <option value="preferred">{preferredSiteName || "Preferred"}</option>
                                <option value="secondary">{secondarySiteName || "Secondary"}</option>
                              </select>
                            </div>
                            {hasAzs &&
                              currentSiteId &&
                              (() => {
                                var affinityForHostSelect;
                                var affinityForCheck;
                                var affinityForRule;
                                const zones = zonesForSite(currentSiteId);
                                return (
                                  <jsxRuntime.Fragment>
                                    <div className="w-28">
                                      <label className="block text-xs text-blueprint-text-dim mb-1">AZ</label>
                                      <select
                                        value={(placement == null ? undefined : placement.availabilityZoneId) || ""}
                                        onChange={(event) =>
                                          onNodePlacementChange == null
                                            ? undefined
                                            : onNodePlacementChange(appliance.key, nodeIndex, {
                                                availabilityZoneId: event.target.value || undefined,
                                              })
                                        }
                                        className="bp-input text-sm w-full"
                                      >
                                        <option value="">Any</option>
                                        {zones.map((zone) => (
                                          <option value={zone.id} key={zone.id}>
                                            {zone.name}
                                          </option>
                                        ))}
                                      </select>
                                    </div>
                                    {(placement == null ? undefined : placement.availabilityZoneId) && (
                                      <div className="w-24">
                                        <label className="block text-xs text-blueprint-text-dim mb-1">Rack</label>
                                        <select
                                          value={(placement == null ? undefined : placement.rackId) || ""}
                                          onChange={(event) =>
                                            onNodePlacementChange == null
                                              ? undefined
                                              : onNodePlacementChange(appliance.key, nodeIndex, {
                                                  rackId: event.target.value || undefined,
                                                })
                                          }
                                          className="bp-input text-sm w-full"
                                        >
                                          <option value="">Any</option>
                                          {racksForZone(placement.availabilityZoneId).map((rack) => (
                                            <option value={rack.id} key={rack.id}>
                                              {rack.name}
                                            </option>
                                          ))}
                                        </select>
                                      </div>
                                    )}
                                    {(placement == null ? undefined : placement.availabilityZoneId) &&
                                      (placement == null ? undefined : placement.rackId) && (
                                        <div className="w-32">
                                          <label className="block text-xs text-blueprint-text-dim mb-1">Host</label>
                                          <div className="flex gap-1">
                                            <select
                                              value={
                                                ((affinityForHostSelect =
                                                  placement == null ? undefined : placement.hostAffinity) == null
                                                  ? undefined
                                                  : affinityForHostSelect.hostId) || ""
                                              }
                                              onChange={(event) => {
                                                var affinityForChange;
                                                if (onNodePlacementChange == null) {
                                                  return undefined;
                                                } else {
                                                  return onNodePlacementChange(appliance.key, nodeIndex, {
                                                    hostAffinity: event.target.value
                                                      ? {
                                                          hostId: event.target.value,
                                                          rule:
                                                            ((affinityForChange =
                                                              placement == null ? undefined : placement.hostAffinity) ==
                                                            null
                                                              ? undefined
                                                              : affinityForChange.rule) || "should",
                                                        }
                                                      : undefined,
                                                  });
                                                }
                                              }}
                                              className="bp-input text-sm flex-1"
                                            >
                                              <option value="">None</option>
                                              {hostsForRack(
                                                placement.availabilityZoneId ?? "",
                                                placement.rackId ?? "",
                                              ).map((host) => (
                                                <option value={host.id} key={host.id}>
                                                  {host.hostname || host.id}
                                                </option>
                                              ))}
                                            </select>
                                            {((affinityForCheck =
                                              placement == null ? undefined : placement.hostAffinity) == null
                                              ? undefined
                                              : affinityForCheck.hostId) && (
                                              <select
                                                value={
                                                  ((affinityForRule =
                                                    placement == null ? undefined : placement.hostAffinity) == null
                                                    ? undefined
                                                    : affinityForRule.rule) || "should"
                                                }
                                                onChange={(event) =>
                                                  onNodePlacementChange == null
                                                    ? undefined
                                                    : onNodePlacementChange(appliance.key, nodeIndex, {
                                                        hostAffinity: {
                                                          ...placement.hostAffinity,
                                                          rule: event.target.value,
                                                        },
                                                      })
                                                }
                                                className="bp-input text-sm w-16"
                                              >
                                                <option value="should">should</option>
                                                <option value="must">must</option>
                                              </select>
                                            )}
                                          </div>
                                        </div>
                                      )}
                                  </jsxRuntime.Fragment>
                                );
                              })()}
                          </div>
                        );
                      })()}
                  </div>
                );
              },
            )}
          </div>
        )}
      </div>
    );
  };
  const renderEdgeNodes = () => {
    const edges = (applianceIPs == null ? undefined : applianceIPs.nsxEdge) || [
      {
        hostname: "",
        ipAddress: "",
        subnetMask: networkSubnetMask,
        gateway: networkGateway,
      },
      {
        hostname: "",
        ipAddress: "",
        subnetMask: networkSubnetMask,
        gateway: networkGateway,
      },
    ];
    const expanded = expandedSections.has("nsxEdge");
    return (
      <div className="border border-blueprint-border rounded-lg overflow-hidden">
        <div
          className="flex items-center justify-between p-3 bg-blueprint-bg-hover cursor-pointer"
          onClick={() => toggleSection("nsxEdge")}
        >
          <div className="flex items-center gap-3">
            <Shield size={18} className="text-blueprint-text-dim" />
            <div>
              <span className="font-medium text-blueprint-white">NSX Edge Nodes</span>
              <span className="text-xs text-blueprint-text-dim ml-2">NSX-T data plane</span>
              <span className="text-xs text-blueprint-cyan ml-2">({edges.length} nodes)</span>
            </div>
            <span className="text-xs bg-red-500/20 text-red-400 px-1.5 py-0.5 rounded-sm border border-red-500/30">
              Required
            </span>
          </div>
          <div className="flex items-center gap-2">
            {edges.filter((edge) => edge.ipAddress).length > 0 && (
              <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded-sm border border-green-500/30">
                {edges.filter((edge) => edge.ipAddress).length} configured
              </span>
            )}
            {expanded ? (
              <ChevronUp size={18} className="text-blueprint-text-dim" />
            ) : (
              <ChevronDown size={18} className="text-blueprint-text-dim" />
            )}
          </div>
        </div>
        {expanded && (
          <div className="p-4 bg-blueprint-bg-card space-y-3">
            {edges.map((edge, index) => (
              <div className="grid grid-cols-1 md:grid-cols-6 gap-3 items-end" key={index}>
                <div className="md:col-span-1 flex items-center gap-2">
                  <span className="text-sm font-medium text-blueprint-text-secondary">Edge {index + 1}</span>
                  {edges.length > 2 && (
                    <button onClick={() => removeEdge(index)} className="text-xs text-red-400 hover:text-red-300">
                      Remove
                    </button>
                  )}
                </div>
                <div>
                  <label className="block text-xs text-blueprint-text-dim mb-1">Hostname</label>
                  <input
                    type="text"
                    value={edge.hostname}
                    onChange={(event) => updateEdge(index, "hostname", event.target.value)}
                    placeholder={`nsx-edge-${index + 1}.${domainName}`}
                    className="bp-input w-full text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-blueprint-text-dim mb-1">IP Address</label>
                  <input
                    type="text"
                    value={edge.ipAddress}
                    onChange={(event) => updateEdge(index, "ipAddress", event.target.value)}
                    placeholder={`10.0.100.${60 + index}`}
                    className="bp-input w-full text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-blueprint-text-dim mb-1">Subnet</label>
                  <select
                    value={edge.subnetMask}
                    onChange={(event) => updateEdge(index, "subnetMask", event.target.value)}
                    className="bp-input w-full text-sm"
                  >
                    {edge.subnetMask && !NODE_SUBNET_MASK_VALUES.includes(edge.subnetMask) && (
                      <option value={edge.subnetMask}>{edge.subnetMask} (imported)</option>
                    )}
                    {NODE_SUBNET_MASKS.map(({ mask, label }) => (
                      <option value={mask} key={mask}>
                        {label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-blueprint-text-dim mb-1">Gateway</label>
                  <input
                    type="text"
                    value={edge.gateway}
                    onChange={(event) => updateEdge(index, "gateway", event.target.value)}
                    placeholder="10.0.100.1"
                    className="bp-input w-full text-sm"
                  />
                </div>
              </div>
            ))}
            <button onClick={addEdge} className="text-sm text-blueprint-cyan hover:text-blueprint-cyan/80">
              + Add Edge Node
            </button>
          </div>
        )}
      </div>
    );
  };
  const setManagementServicesField = React.useCallback(
    (field, value) => {
      onUpdate({
        ...applianceIPs,
        vcfManagementServices: {
          ...(applianceIPs == null ? undefined : applianceIPs.vcfManagementServices),
          [field]: value,
        },
      });
    },
    [applianceIPs, onUpdate],
  );
  const setIdentityBroker = (field, value) =>
    onUpdate({
      ...applianceIPs,
      identityBroker: {
        ...(applianceIPs == null ? undefined : applianceIPs.identityBroker),
        [field]: value.trim(),
      },
    });
  const setAutomation = (field, value) =>
    onUpdate({
      ...applianceIPs,
      vcfAutomation: {
        ...(applianceIPs == null ? undefined : applianceIPs.vcfAutomation),
        [field]: value.trim(),
      },
    });
  const setExcludedAddresses = React.useCallback(
    (text) => {
      const addresses = text
        .split(",")
        .map((address) => address.trim())
        .filter(Boolean);
      onUpdate({
        ...applianceIPs,
        vcfManagementServices: {
          ...(applianceIPs == null ? undefined : applianceIPs.vcfManagementServices),
          excludedAddresses: addresses,
        },
      });
    },
    [applianceIPs, onUpdate],
  );
  const setLicenseServerField = React.useCallback(
    (field, value) => {
      const current = (applianceIPs == null ? undefined : applianceIPs.licenseServer) ?? {
        hostname: "",
        ipAddress: "",
        subnetMask: networkSubnetMask,
        gateway: networkGateway,
      };
      onUpdate({
        ...applianceIPs,
        licenseServer: {
          ...current,
          [field]: value,
        },
      });
    },
    [applianceIPs, onUpdate, networkSubnetMask, networkGateway],
  );
  const renderManagementServices = () => {
    var excludedAddresses;
    const services = applianceIPs == null ? undefined : applianceIPs.vcfManagementServices;
    const licenseServer = applianceIPs == null ? undefined : applianceIPs.licenseServer;
    const servicesExpanded = expandedSections.has("vcfManagementServices");
    const licenseExpanded = expandedSections.has("licenseServer");
    return (
      <div className="space-y-3 pt-4 border-t border-blueprint-border">
        <div className="flex items-center gap-2">
          <h4 className="text-sm font-medium text-blueprint-text-secondary">VCF 9.1 Management Services</h4>
          <span className="text-xs bg-red-500/20 text-red-400 px-1.5 py-0.5 rounded-sm border border-red-500/30">
            Required
          </span>
        </div>
        <div className="border border-blueprint-border rounded-lg overflow-hidden">
          <div
            className="flex items-center justify-between p-3 bg-blueprint-bg-hover cursor-pointer"
            onClick={() => toggleSection("vcfManagementServices")}
          >
            <div className="flex items-center gap-3">
              <Layers size={18} className="text-blueprint-text-dim" />
              <div>
                <span className="font-medium text-blueprint-white">VCF Management Services (VCFMS)</span>
                <span className="text-xs text-blueprint-text-dim ml-2">
                  CIDR range — 12 IPs (/28) min, 30 (/27) scale-out; non-contiguous OK. VCF Automation range: 5 IPs
                </span>
              </div>
              <span className="text-xs bg-blueprint-cyan/20 text-blueprint-cyan px-1.5 py-0.5 rounded-sm border border-blueprint-cyan/30">
                9.1
              </span>
            </div>
            <div className="flex items-center gap-2">
              {(services == null ? undefined : services.cidr) && (
                <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded-sm border border-green-500/30">
                  {services.cidr}
                </span>
              )}
              {servicesExpanded ? (
                <ChevronUp size={18} className="text-blueprint-text-dim" />
              ) : (
                <ChevronDown size={18} className="text-blueprint-text-dim" />
              )}
            </div>
          </div>
          {servicesExpanded && (
            <div className="p-4 bg-blueprint-bg-card grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-blueprint-text-dim mb-1">IP Range (CIDR)</label>
                <input
                  type="text"
                  value={(services == null ? undefined : services.cidr) || ""}
                  onChange={(event) => setManagementServicesField("cidr", event.target.value)}
                  placeholder="10.0.100.64/28"
                  className="bp-input w-full text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-blueprint-text-dim mb-1">
                  Excluded Addresses (comma-separated)
                </label>
                <input
                  type="text"
                  value={
                    ((excludedAddresses = services == null ? undefined : services.excludedAddresses) == null
                      ? undefined
                      : excludedAddresses.join(", ")) || ""
                  }
                  onChange={(event) => setExcludedAddresses(event.target.value)}
                  placeholder="10.0.100.90, 10.0.100.91"
                  className="bp-input w-full text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-blueprint-text-dim mb-1">Fleet FQDN</label>
                <input
                  type="text"
                  value={(services == null ? undefined : services.fleetFqdn) || ""}
                  onChange={(event) => setManagementServicesField("fleetFqdn", event.target.value)}
                  placeholder={`fleet.${domainName}`}
                  className="bp-input w-full text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-blueprint-text-dim mb-1">Instance FQDN</label>
                <input
                  type="text"
                  value={(services == null ? undefined : services.instanceFqdn) || ""}
                  onChange={(event) => setManagementServicesField("instanceFqdn", event.target.value)}
                  placeholder={`instance.${domainName}`}
                  className="bp-input w-full text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-blueprint-text-dim mb-1">Runtime FQDN</label>
                <input
                  type="text"
                  value={(services == null ? undefined : services.runtimeFqdn) || ""}
                  onChange={(event) => setManagementServicesField("runtimeFqdn", event.target.value)}
                  placeholder={`runtime.${domainName}`}
                  className="bp-input w-full text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-blueprint-text-dim mb-1">Identity Broker FQDN</label>
                <input
                  type="text"
                  data-testid="identity-broker-fqdn"
                  value={(applianceIPs && applianceIPs.identityBroker && applianceIPs.identityBroker.vipHostname) || ""}
                  onChange={(event) => setIdentityBroker("vipHostname", event.target.value)}
                  placeholder={`id-broker.${domainName}`}
                  className="bp-input w-full text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-blueprint-text-dim mb-1">Identity Broker IP</label>
                <input
                  type="text"
                  data-testid="identity-broker-ip"
                  value={(applianceIPs && applianceIPs.identityBroker && applianceIPs.identityBroker.vip) || ""}
                  onChange={(event) => setIdentityBroker("vip", event.target.value)}
                  placeholder="10.0.100.23"
                  className="bp-input w-full text-sm"
                />
              </div>
              <div className="md:col-span-2 text-xs text-blueprint-text-dim" data-testid="vcfms-pool-size">
                {vcfmsPoolSize({ managementDomain: { applianceIPs } }) === null
                  ? `No range set: the bring-up JSON falls back to 10 addresses (.80-.89), below the minimum of ${VCFMS_MIN_IPS}.`
                  : `${vcfmsPoolSize({ managementDomain: { applianceIPs } })} addresses after exclusions (minimum ${VCFMS_MIN_IPS}, ${VCFMS_RECOMMENDED_IPS} for scale-out).`}
              </div>
              <div>
                <label className="block text-xs text-blueprint-text-dim mb-1">VCF Automation IP range start</label>
                <input
                  type="text"
                  value={(applianceIPs && applianceIPs.vcfAutomation && applianceIPs.vcfAutomation.ipRangeStart) || ""}
                  onChange={(event) => setAutomation("ipRangeStart", event.target.value)}
                  placeholder="10.0.100.96"
                  data-testid="automation-range-start"
                  className="bp-input w-full text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-blueprint-text-dim mb-1">VCF Automation IP range end</label>
                <input
                  type="text"
                  value={(applianceIPs && applianceIPs.vcfAutomation && applianceIPs.vcfAutomation.ipRangeEnd) || ""}
                  onChange={(event) => setAutomation("ipRangeEnd", event.target.value)}
                  placeholder="10.0.100.100"
                  data-testid="automation-range-end"
                  className="bp-input w-full text-sm"
                />
              </div>
              <div className="md:col-span-2 text-xs text-blueprint-text-dim" data-testid="automation-range-size">
                {(() => {
                  const range = automationRange({ managementDomain: { applianceIPs } });
                  if (!range)
                    return `No VCF Automation range set: the bring-up JSON falls back to placeholder addresses (.50-.54). The range needs ${AUTOMATION_MIN_IPS} addresses: 4 active nodes and 1 for rolling upgrades.`;
                  if (range.error) return `VCF Automation range: ${range.error}.`;
                  return `${range.size} addresses for VCF Automation (minimum ${AUTOMATION_MIN_IPS}: 4 active nodes and 1 for rolling upgrades).`;
                })()}
              </div>
              <div>
                <label className="block text-xs text-blueprint-text-dim mb-1">
                  Internal cluster CIDR (VCF Management Services)
                </label>
                <select
                  value={(services == null ? undefined : services.internalClusterCidr) || DEFAULT_VCFMS_INTERNAL_CIDR}
                  onChange={(event) => setManagementServicesField("internalClusterCidr", event.target.value)}
                  data-testid="vcfms-internal-cidr"
                  className="bp-input w-full text-sm"
                >
                  {INTERNAL_CIDRS.map((cidr) => (
                    <option key={cidr} value={cidr}>
                      {cidr}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs text-blueprint-text-dim mb-1">
                  Internal cluster CIDR (VCF Automation)
                </label>
                <select
                  value={
                    (services == null ? undefined : services.automationInternalClusterCidr) ||
                    DEFAULT_AUTOMATION_INTERNAL_CIDR
                  }
                  onChange={(event) => setManagementServicesField("automationInternalClusterCidr", event.target.value)}
                  data-testid="automation-internal-cidr"
                  className="bp-input w-full text-sm"
                >
                  {INTERNAL_CIDRS.map((cidr) => (
                    <option key={cidr} value={cidr}>
                      {cidr}
                    </option>
                  ))}
                </select>
              </div>
              <p className="md:col-span-2 text-xs text-blueprint-text-dim">
                The internal cluster CIDRs must not be used anywhere in the environment. Change them only when the
                default overlaps a network you use.
              </p>
            </div>
          )}
        </div>
        <div className="border border-blueprint-border rounded-lg overflow-hidden">
          <div
            className="flex items-center justify-between p-3 bg-blueprint-bg-hover cursor-pointer"
            onClick={() => toggleSection("licenseServer")}
          >
            <div className="flex items-center gap-3">
              <Key size={18} className="text-blueprint-text-dim" />
              <div>
                <span className="font-medium text-blueprint-white">License Server</span>
                <span className="text-xs text-blueprint-text-dim ml-2">Single self-managed VM (1 IP + FQDN)</span>
              </div>
              <span className="text-xs bg-blueprint-cyan/20 text-blueprint-cyan px-1.5 py-0.5 rounded-sm border border-blueprint-cyan/30">
                9.1
              </span>
            </div>
            <div className="flex items-center gap-2">
              {(licenseServer == null ? undefined : licenseServer.ipAddress) && (
                <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded-sm border border-green-500/30">
                  {licenseServer.ipAddress}
                </span>
              )}
              {licenseExpanded ? (
                <ChevronUp size={18} className="text-blueprint-text-dim" />
              ) : (
                <ChevronDown size={18} className="text-blueprint-text-dim" />
              )}
            </div>
          </div>
          {licenseExpanded && (
            <div className="p-4 bg-blueprint-bg-card grid grid-cols-1 md:grid-cols-4 gap-3">
              <div>
                <label className="block text-xs text-blueprint-text-dim mb-1">Hostname</label>
                <input
                  type="text"
                  value={(licenseServer == null ? undefined : licenseServer.hostname) || ""}
                  onChange={(event) => setLicenseServerField("hostname", event.target.value)}
                  placeholder={`license.${domainName}`}
                  className="bp-input w-full text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-blueprint-text-dim mb-1">IP Address</label>
                <input
                  type="text"
                  value={(licenseServer == null ? undefined : licenseServer.ipAddress) || ""}
                  onChange={(event) => setLicenseServerField("ipAddress", event.target.value)}
                  placeholder="10.0.100.60"
                  className="bp-input w-full text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-blueprint-text-dim mb-1">Subnet Mask</label>
                <input
                  type="text"
                  value={(licenseServer == null ? undefined : licenseServer.subnetMask) || ""}
                  onChange={(event) => setLicenseServerField("subnetMask", event.target.value)}
                  placeholder="255.255.255.0"
                  className="bp-input w-full text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-blueprint-text-dim mb-1">Gateway</label>
                <input
                  type="text"
                  value={(licenseServer == null ? undefined : licenseServer.gateway) || ""}
                  onChange={(event) => setLicenseServerField("gateway", event.target.value)}
                  placeholder="10.0.100.1"
                  className="bp-input w-full text-sm"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-blueprint-white">Appliance IP Configuration</h3>
        <div className="flex items-center gap-3">
          {applianceNetwork && (
            <button
              onClick={autoFillIps}
              className="flex items-center gap-2 px-3 py-1.5 text-sm bg-blueprint-cyan/10 text-blueprint-cyan border border-blueprint-cyan/30 rounded-lg hover:bg-blueprint-cyan/20 transition-colors"
              title="Auto-generate sequential IPs for all required appliances"
            >
              <WandSparkles size={14} />
              Auto-fill All IPs
            </button>
          )}
          <span className="text-xs text-blueprint-text-dim">Configure network settings for management appliances</span>
        </div>
      </div>
      <div className="space-y-3">
        <h4 className="text-sm font-medium text-blueprint-text-secondary">Required Appliances</h4>
        {MGMT_APPLIANCES.filter((appliance) => isRequiredAppliance(appliance) && appliance.key !== "nsxEdge").map(
          (appliance) => (appliance.isClustered ? renderClusterAppliance(appliance) : renderSingleAppliance(appliance)),
        )}
        {renderEdgeNodes()}
        {is91 && renderManagementServices()}
      </div>
      {MGMT_APPLIANCES.filter(
        (appliance) =>
          !isRequiredAppliance(appliance) &&
          shownAppliance(appliance) &&
          (isFirstInstance || !isFleetLevelComponent(appliance.key)),
      ).length > 0 && (
        <div className="space-y-3 pt-4 border-t border-blueprint-border">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-medium text-blueprint-text-secondary">Optional Appliances</h4>
            {!isFirstInstance && (
              <span className="text-xs text-blueprint-amber bg-blueprint-amber/10 px-2 py-1 rounded-sm border border-blueprint-amber/30">
                Fleet-wide appliances configured on primary instance only
              </span>
            )}
          </div>
          {MGMT_APPLIANCES.filter(
            (appliance) =>
              !isRequiredAppliance(appliance) &&
              shownAppliance(appliance) &&
              (isFirstInstance || !isFleetLevelComponent(appliance.key)),
          ).map((appliance) =>
            appliance.isClustered ? renderClusterAppliance(appliance) : renderSingleAppliance(appliance),
          )}
        </div>
      )}
    </div>
  );
}
function ManagementVmRequirements({ embedded } = {}) {
  const instance = useActiveInstance();
  const instanceKey = instance.isFleetInstance ? `fleet-${instance.instanceName}` : "primary";
  return <ManagementVmRequirementsPanel embedded={embedded} key={instanceKey} />;
}
function ManagementVmRequirementsPanel({ embedded } = {}) {
  var stretchedForCheck;
  var zonesForCheck;
  var stretchedForPreferred;
  var preferredSite;
  var stretchedForSecondary;
  var secondarySite;
  var nsxAdvancedForDeps;
  var mgmtDomainForDeps;
  var mgmtDomainForAvi;
  var vksForSupervisor;
  var vksForAvi;
  var migrationForAvi;
  var migrationForEdges;
  var networkForGateway;
  var managementNetwork;
  var networkForSubnet;
  var managementForSubnet;
  var networkForMgmtSubnet;
  var managementForMgmtSubnet;
  var networkForApplianceSubnet;
  var applianceNetwork;
  var zonesConfig;
  var nsxAdvancedForEdges;
  const design = useDesignStore(
    useShallow((state) => ({
      version: state.design.version,
      managementVMRequirements: state.design.managementVMRequirements,
      vksConfig: state.design.vksConfig,
      migrationSource: state.design.migrationSource,
    })),
  );
  const setDesign = useDesignStore((state) => state.setDesign);
  const updateApplianceIps = useDesignStore((state) => state.updateActiveInstanceManagementApplianceIPs);
  const updateManagementDomain = useDesignStore((state) => state.updateActiveInstanceManagementDomain);
  const updateNsxAdvancedConfig = useDesignStore((state) => state.updateNSXAdvancedConfig);
  const assignApplianceNodeToSite = useDesignStore((state) => state.assignApplianceNodeToSite);
  const autoDistributeAppliance = useDesignStore((state) => state.autoDistributeAppliance);
  const setApplianceNodePlacement = useDesignStore((state) => state.setApplianceNodePlacement);
  const autoDistributeAppliancePlacement = useDesignStore((state) => state.autoDistributeAppliancePlacement);
  const instance = useActiveInstance();
  const enterpriseConfig = useEnterpriseConfig();
  const fleetEnabled = useFleetEnabled();
  const stretchedClusterEnabled =
    ((stretchedForCheck = enterpriseConfig == null ? undefined : enterpriseConfig.stretchedCluster) != null &&
      !!stretchedForCheck.enabled) ||
    ((zonesForCheck = enterpriseConfig == null ? undefined : enterpriseConfig.availabilityZones) != null &&
      !!zonesForCheck.enabled) ||
    (enterpriseConfig != null && !!enterpriseConfig.multiRackNetwork);
  const preferredSiteName =
    (preferredSite =
      (stretchedForPreferred = enterpriseConfig == null ? undefined : enterpriseConfig.stretchedCluster) == null
        ? undefined
        : stretchedForPreferred.preferredSite) == null
      ? undefined
      : preferredSite.name;
  const secondarySiteName =
    (secondarySite =
      (stretchedForSecondary = enterpriseConfig == null ? undefined : enterpriseConfig.stretchedCluster) == null
        ? undefined
        : stretchedForSecondary.secondarySite) == null
      ? undefined
      : secondarySite.name;
  const mgmtClusters = instance.managementDomain.clusters;
  const hasMultipleClusters = mgmtClusters.length > 1;
  const occupiedIps = React.useMemo(() => {
    const ips = new Set();
    for (const cluster of mgmtClusters) {
      for (const host of cluster.hosts || []) {
        if (host.ipAddress) {
          ips.add(host.ipAddress);
        }
      }
    }
    for (const domain of instance.workloadDomains || []) {
      for (const cluster of domain.clusters || []) {
        for (const host of cluster.hosts || []) {
          if (host.ipAddress) {
            ips.add(host.ipAddress);
          }
        }
      }
    }
    return ips;
  }, [mgmtClusters, instance.workloadDomains]);
  const [activeTab, setActiveTab] = React.useState("sizing");
  const [appliances, setAppliances] = React.useState(() => {
    var mgmtDomain;
    const vmRequirements = design.managementVMRequirements;
    const resolved = resolveApplianceRequirements(vmRequirements, design.version);
    const initial = {};
    for (const key of applianceKeysFor(design.version)) {
      const definition = APPLIANCE_DEFINITIONS[key];
      const requirement = resolved[key];
      if (!definition || !requirement) {
        continue;
      }
      const requirementsKey = vmRequirementsKeyFor(key);
      const stored = vmRequirements == null ? undefined : vmRequirements[requirementsKey];
      const formFactor =
        stored && typeof stored == "object" && "formFactor" in stored
          ? stored.formFactor
          : definition.formFactors
            ? "medium"
            : undefined;
      if (key === "aviServiceEngine") {
        const aviSeConfig = (mgmtDomain = instance.managementDomain) == null ? undefined : mgmtDomain.aviSeConfig;
        const instanceCount = aviSeConfig
          ? (aviSeConfig.seGroups ?? 1) * (aviSeConfig.sesPerGroup ?? 2)
          : definition.instanceCount;
        const enabled = (aviSeConfig == null ? undefined : aviSeConfig.enabled) ?? requirement.enabled;
        initial[key] = {
          ...requirement,
          formFactor,
          instanceCount,
          enabled,
        };
        continue;
      }
      initial[key] = {
        ...requirement,
        formFactor,
        ...(key === "vCenterServer" ? { storageSize: vcenterStorageSize(stored) } : {}),
      };
    }
    return initial;
  });
  React.useEffect(() => {
    const vmRequirements = design.managementVMRequirements;
    if (!vmRequirements) {
      return;
    }
    const resolved = resolveApplianceRequirements(vmRequirements, design.version);
    setAppliances((previous) => {
      let changed = false;
      const next = {
        ...previous,
      };
      for (const key of applianceKeysFor(design.version)) {
        if (key === "aviServiceEngine") {
          continue;
        }
        const requirement = resolved[key];
        if (!!requirement && !!previous[key]) {
          if (
            requirement.enabled !== previous[key].enabled ||
            requirement.instanceCount !== previous[key].instanceCount
          ) {
            next[key] = {
              ...previous[key],
              enabled: requirement.enabled,
              instanceCount: requirement.instanceCount,
            };
            changed = true;
          }
        }
      }
      if (changed) {
        return next;
      } else {
        return previous;
      }
    });
  }, [design.managementVMRequirements]);
  React.useEffect(() => {
    var nsxAdvanced;
    var currentEdge;
    var mgmtDomainForIps;
    var applianceIpsForEdges;
    var mgmtDomainForClear;
    var networkConfig;
    var mgmtDomainForUpdate;
    const edgeCount = (
      ((nsxAdvanced = enterpriseConfig == null ? undefined : enterpriseConfig.nsxAdvanced) == null
        ? undefined
        : nsxAdvanced.edgeClusters) || []
    ).reduce((sum, edgeCluster) => sum + (edgeCluster.memberCount || 0), 0);
    if (edgeCount > 0 && appliances.nsxEdge) {
      if (!appliances.nsxEdge.enabled || appliances.nsxEdge.instanceCount !== edgeCount) {
        setAppliances((previous) => ({
          ...previous,
          nsxEdge: {
            ...previous.nsxEdge,
            enabled: true,
            instanceCount: edgeCount,
          },
        }));
      }
    } else if (edgeCount === 0 && (currentEdge = appliances.nsxEdge) != null && currentEdge.enabled) {
      setAppliances((previous) => ({
        ...previous,
        nsxEdge: {
          ...previous.nsxEdge,
          enabled: false,
        },
      }));
    }
    const edgeIps =
      ((applianceIpsForEdges =
        (mgmtDomainForIps = instance.managementDomain) == null ? undefined : mgmtDomainForIps.applianceIPs) == null
        ? undefined
        : applianceIpsForEdges.nsxEdge) || [];
    const currentCount = edgeIps.length;
    if (edgeCount === 0 && currentCount > 0) {
      updateApplianceIps({
        ...((mgmtDomainForClear = instance.managementDomain) == null ? undefined : mgmtDomainForClear.applianceIPs),
        nsxEdge: [],
      });
    } else if (edgeCount > 0 && currentCount !== edgeCount) {
      const managementNetwork = (networkConfig = instance.networkConfig) == null ? undefined : networkConfig.management;
      const gateway = (managementNetwork == null ? undefined : managementNetwork.gateway) || "";
      const subnetMask = "255.255.255.0";
      const dnsDomain = dnsDomainOf(instance.networkConfig);
      let nextEdgeIps = [...edgeIps];
      if (edgeCount > currentCount) {
        for (let index = currentCount; index < edgeCount; index++) {
          nextEdgeIps.push({
            hostname: `nsx-edge-${String(index + 1).padStart(2, "0")}.${dnsDomain}`,
            ipAddress: "",
            subnetMask,
            gateway,
          });
        }
      } else {
        nextEdgeIps = nextEdgeIps.slice(0, edgeCount);
      }
      updateApplianceIps({
        ...((mgmtDomainForUpdate = instance.managementDomain) == null ? undefined : mgmtDomainForUpdate.applianceIPs),
        nsxEdge: nextEdgeIps,
      });
    }
  }, [
    (nsxAdvancedForDeps = enterpriseConfig == null ? undefined : enterpriseConfig.nsxAdvanced) == null
      ? undefined
      : nsxAdvancedForDeps.edgeClusters,
    appliances.nsxEdge,
    (mgmtDomainForDeps = instance.managementDomain) == null ? undefined : mgmtDomainForDeps.applianceIPs,
    instance.networkConfig,
    updateApplianceIps,
  ]);
  const aviSeConfig = (mgmtDomainForAvi = instance.managementDomain) == null ? undefined : mgmtDomainForAvi.aviSeConfig;
  React.useEffect(() => {
    if (!aviSeConfig) {
      return;
    }
    const instanceCount = (aviSeConfig.seGroups ?? 1) * (aviSeConfig.sesPerGroup ?? 2);
    setAppliances((previous) => {
      const current = previous.aviServiceEngine;
      if (!current) {
        return previous;
      }
      const countChanged = current.instanceCount !== instanceCount;
      const enabledChanged = current.enabled !== aviSeConfig.enabled;
      if (!countChanged && !enabledChanged) {
        return previous;
      } else {
        return {
          ...previous,
          aviServiceEngine: {
            ...current,
            enabled: aviSeConfig.enabled,
            instanceCount,
          },
        };
      }
    });
  }, [
    aviSeConfig == null ? undefined : aviSeConfig.enabled,
    aviSeConfig == null ? undefined : aviSeConfig.seGroups,
    aviSeConfig == null ? undefined : aviSeConfig.sesPerGroup,
  ]);
  const vksEnabled = ((vksForSupervisor = design.vksConfig) == null ? undefined : vksForSupervisor.enabled) ?? false;
  const supervisorEnabled = ((vksForAvi = design.vksConfig) == null ? undefined : vksForAvi.enabled) ?? false;
  const aviRequired = supervisorEnabled;
  const migratedAvi =
    !instance.isFleetInstance &&
    (((migrationForAvi = design.migrationSource) == null ? undefined : migrationForAvi.detectedAviSECount) ?? 0) > 0;
  const migratedEdges =
    !instance.isFleetInstance &&
    (((migrationForEdges = design.migrationSource) == null ? undefined : migrationForEdges.detectedNsxEdgeCount) ?? 0) >
      0;
  const effectiveAppliances = React.useMemo(() => {
    var migrationForAvi;
    var migrationForEdges;
    const effective = {
      ...appliances,
    };
    if (vksEnabled) {
      if (supervisorEnabled && effective.supervisorControlPlane) {
        effective.supervisorControlPlane = {
          ...effective.supervisorControlPlane,
          enabled: true,
        };
      }
      if (aviRequired && effective.aviLoadBalancer) {
        effective.aviLoadBalancer = {
          ...effective.aviLoadBalancer,
          enabled: true,
        };
      }
      if (aviRequired && effective.aviServiceEngine) {
        effective.aviServiceEngine = {
          ...effective.aviServiceEngine,
          enabled: true,
        };
      }
    }
    if (migratedAvi) {
      effective.aviLoadBalancer &&= {
        ...effective.aviLoadBalancer,
        enabled: true,
      };
      effective.aviServiceEngine &&= {
        ...effective.aviServiceEngine,
        enabled: true,
        instanceCount:
          ((migrationForAvi = design.migrationSource) == null ? undefined : migrationForAvi.detectedAviSECount) ??
          effective.aviServiceEngine.instanceCount,
      };
    }
    if (migratedEdges && effective.nsxEdge) {
      effective.nsxEdge = {
        ...effective.nsxEdge,
        enabled: true,
        instanceCount:
          ((migrationForEdges = design.migrationSource) == null ? undefined : migrationForEdges.detectedNsxEdgeCount) ??
          effective.nsxEdge.instanceCount,
      };
    }
    return effective;
  }, [appliances, vksEnabled, supervisorEnabled, aviRequired, migratedAvi, migratedEdges, design.migrationSource]);
  const [expandedRows, setExpandedRows] = React.useState(new Set());
  const toggleRow = (key) => {
    setExpandedRows((previous) => {
      const next = new Set(previous);
      if (next.has(key)) {
        next.delete(key);
      } else {
        next.add(key);
      }
      return next;
    });
  };
  const updateAppliance = (key, changes) => {
    var nsxAdvanced;
    var mgmtDomain;
    var currentAviForEnabled;
    var currentAviForCount;
    if (key === "nsxEdge" && "enabled" in changes) {
      const edgeClusters =
        ((nsxAdvanced = enterpriseConfig == null ? undefined : enterpriseConfig.nsxAdvanced) == null
          ? undefined
          : nsxAdvanced.edgeClusters) || [];
      if (changes.enabled && edgeClusters.length === 0) {
        updateNsxAdvancedConfig({
          edgeClusters: [
            {
              id: generateId(),
              name: "edge-cluster-1",
              memberCount: 2,
              formFactor: "medium",
              edgeNodes: [],
            },
          ],
        });
      } else if (!changes.enabled && edgeClusters.length > 0) {
        updateNsxAdvancedConfig({
          edgeClusters: [],
        });
      }
    }
    if (key === "aviServiceEngine") {
      const aviSeConfig = (mgmtDomain = instance.managementDomain) == null ? undefined : mgmtDomain.aviSeConfig;
      const enabled =
        changes.enabled ??
        ((currentAviForEnabled = appliances.aviServiceEngine) == null ? undefined : currentAviForEnabled.enabled) ??
        false;
      const instanceCount =
        changes.instanceCount ??
        ((currentAviForCount = appliances.aviServiceEngine) == null ? undefined : currentAviForCount.instanceCount) ??
        2;
      const vcpusPerSe = (aviSeConfig == null ? undefined : aviSeConfig.vcpusPerSe) ?? 4;
      const seGroups = (aviSeConfig == null ? undefined : aviSeConfig.seGroups) ?? 1;
      updateManagementDomain({
        aviSeConfig: {
          enabled,
          seGroups,
          sesPerGroup: Math.max(1, Math.round(instanceCount / seGroups)),
          vcpusPerSe,
        },
      });
    }
    setAppliances((previous) => {
      const next = {
        ...previous,
        [key]: {
          ...previous[key],
          ...changes,
        },
      };
      if (changes.formFactor) {
        const definition = APPLIANCE_DEFINITIONS[key];
        if (definition != null && definition.formFactors) {
          const formFactor = definition.formFactors[changes.formFactor];
          if (formFactor) {
            next[key] = {
              ...next[key],
              vcpu: formFactor.vcpu,
              memoryGB: formFactor.memoryGB,
              storageGB: formFactor.storageGB,
            };
          }
        }
      }
      if (key === "vCenterServer" && (changes.formFactor || changes.storageSize))
        next[key] = { ...next[key], storageGB: vcenterStorageGB(next[key]) };
      const currentDesign = useDesignStore.getState().design;
      const stored = currentDesign.managementVMRequirements;
      const empty = {
        vcpu: 0,
        memoryGB: 0,
        storageGB: 0,
        instanceCount: 0,
      };
      const toRequirement = (appliance, fallback, optional) =>
        appliance
          ? {
              vcpu: appliance.vcpu,
              memoryGB: appliance.memoryGB,
              storageGB: appliance.storageGB,
              instanceCount: optional && !appliance.enabled ? 0 : appliance.instanceCount,
            }
          : (fallback ?? empty);
      const nsxManager = next.nsxManager;
      const nsxEdge = next.nsxEdge;
      const vmRequirements = {
        sddcManager: toRequirement(next.sddcManager, stored == null ? undefined : stored.sddcManager, false),
        vSphereClusterServices: toRequirement(
          next.vSphereClusterServices,
          stored == null ? undefined : stored.vSphereClusterServices,
          true,
        ),
        vCenterServer: next.vCenterServer
          ? {
              ...toRequirement(next.vCenterServer, stored == null ? undefined : stored.vCenterServer, false),
              formFactor: next.vCenterServer.formFactor || "medium",
              storageSize: vcenterStorageSize(next.vCenterServer),
            }
          : toRequirement(next.vCenterServer, stored == null ? undefined : stored.vCenterServer, false),
        nsxManagers: nsxManager
          ? {
              ...toRequirement(nsxManager, stored == null ? undefined : stored.nsxManagers, false),
              formFactor: nsxManager.formFactor || "medium",
              clusterSize: nsxManager.instanceCount === 1 ? 1 : 3,
            }
          : ((stored == null ? undefined : stored.nsxManagers) ?? {
              ...empty,
              formFactor: "medium",
              clusterSize: 3,
            }),
        nsxEdges: nsxEdge
          ? {
              ...toRequirement(nsxEdge, stored == null ? undefined : stored.nsxEdges, true),
              formFactor: nsxEdge.formFactor || "large",
              edgeClusterSize: nsxEdge.instanceCount,
              uplinkSpeed: 25,
            }
          : ((stored == null ? undefined : stored.nsxEdges) ?? {
              ...empty,
              formFactor: "large",
              edgeClusterSize: 0,
              uplinkSpeed: 25,
            }),
        aviLoadBalancer: toRequirement(next.aviLoadBalancer, stored == null ? undefined : stored.aviLoadBalancer, true),
        securityServicesPlatform: toRequirement(
          next.securityServicesPlatform,
          stored == null ? undefined : stored.securityServicesPlatform,
          true,
        ),
      };
      setDesign({
        ...currentDesign,
        managementVMRequirements: vmRequirements,
        updatedAt: new Date(),
      });
      return next;
    });
  };
  const totals = applianceKeysFor(design.version).reduce(
    (sum, key) => {
      const appliance = effectiveAppliances[key];
      if (appliance != null && appliance.enabled) {
        const count = appliance.instanceCount;
        sum.vcpu += appliance.vcpu * count;
        sum.memoryGB += appliance.memoryGB * count;
        sum.storageGB += appliance.storageGB * count;
      }
      return sum;
    },
    {
      vcpu: 0,
      memoryGB: 0,
      storageGB: 0,
    },
  );
  const statusClass = (enabled, required) =>
    enabled
      ? required
        ? "bg-green-500/20 text-green-400 border-green-500/30"
        : "bg-blueprint-cyan/20 text-blueprint-cyan border-blueprint-cyan/30"
      : "bg-blueprint-bg-hover text-blueprint-text-dim border-blueprint-border";
  return (
    <div className={embedded ? "" : "p-8"}>
      {!embedded && (
        <jsxRuntime.Fragment>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl font-bold text-blueprint-white">Management Domain VM Requirements</h1>
            {fleetEnabled && (
              <div className="flex items-center gap-2 px-3 py-1 bg-blueprint-cyan/10 border border-blueprint-cyan/30 rounded-full">
                <Cloud size={16} className="text-blueprint-cyan" />
                <span className="text-sm text-blueprint-cyan font-medium">
                  {instance.instanceName}
                  {!instance.isFleetInstance && " (Primary)"}
                </span>
              </div>
            )}
          </div>
          <p className="text-blueprint-text-dim mb-6 bp-mono text-sm">
            Configure the core infrastructure VMs required for the VCF {design.version} Management Domain. These
            resources are separate from VCF Operations & Automation appliances.
          </p>
        </jsxRuntime.Fragment>
      )}
      <div className="flex gap-1 mb-6 border-b border-blueprint-border">
        <button
          onClick={() => setActiveTab("sizing")}
          className={`flex items-center gap-2 px-4 py-2 text-sm font-medium border-b-2 transition-colors ${activeTab === "sizing" ? "border-blueprint-cyan text-blueprint-cyan" : "border-transparent text-blueprint-text-dim hover:text-blueprint-text-secondary hover:border-blueprint-border"}`}
        >
          <Cloud size={16} />
          VM Sizing & Resources
        </button>
        <button
          onClick={() => setActiveTab("ips")}
          className={`flex items-center gap-2 px-4 py-2 text-sm font-medium border-b-2 transition-colors ${activeTab === "ips" ? "border-blueprint-cyan text-blueprint-cyan" : "border-transparent text-blueprint-text-dim hover:text-blueprint-text-secondary hover:border-blueprint-border"}`}
        >
          <Network size={16} />
          Appliance IP Configuration
        </button>
      </div>
      {activeTab === "sizing" && (
        <jsxRuntime.Fragment>
          {isVcf91(design.version) && (
            <div className="mb-6 p-4 rounded-lg bg-blueprint-cyan/10 border border-blueprint-cyan/30">
              <p className="text-sm text-blueprint-text-secondary">
                <strong className="text-blueprint-white">Core infrastructure appliances.</strong> In VCF 9.1 these
                (vCenter, NSX, SDDC Manager, Avi) stay standalone — VCF Management Services (VCFMS: Fleet Lifecycle,
                Identity Broker, log management) is a separate services layer, shown in the Operations & Automation
                section. VCFMS sits alongside the infrastructure, it does not absorb it.
              </p>
            </div>
          )}
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="bp-card p-4">
              <p className="text-sm text-blueprint-text-dim">Total vCPU</p>
              <p className="text-2xl font-bold text-blueprint-white">{totals.vcpu}</p>
            </div>
            <div className="bp-card p-4">
              <p className="text-sm text-blueprint-text-dim">Total Memory</p>
              <p className="text-2xl font-bold text-blueprint-white">{totals.memoryGB} GB</p>
            </div>
            <div className="bp-card p-4">
              <p className="text-sm text-blueprint-text-dim">Total Storage</p>
              <p className="text-2xl font-bold text-blueprint-white">{(totals.storageGB / 1000).toFixed(1)} TB</p>
            </div>
          </div>
          <div className="bp-card overflow-hidden">
            <table className="w-full">
              <thead className="bg-blueprint-bg-hover border-b border-blueprint-border">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-blueprint-cyan uppercase tracking-wider w-8" />
                  <th className="px-6 py-4 text-left text-sm font-semibold text-blueprint-cyan uppercase tracking-wider">
                    Component
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-blueprint-cyan uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-blueprint-cyan uppercase tracking-wider">
                    Instances
                  </th>
                  {hasMultipleClusters && (
                    <th className="px-6 py-4 text-center text-sm font-semibold text-blueprint-cyan uppercase tracking-wider">
                      Cluster
                    </th>
                  )}
                  <th className="px-6 py-4 text-right text-sm font-semibold text-blueprint-cyan uppercase tracking-wider">
                    vCPU
                  </th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-blueprint-cyan uppercase tracking-wider">
                    RAM (GB)
                  </th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-blueprint-cyan uppercase tracking-wider">
                    Storage (GB)
                  </th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-blueprint-cyan uppercase tracking-wider">
                    Total Storage
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-blueprint-border/50">
                {applianceKeysFor(design.version).map((key) => {
                  var vksForRow;
                  var selectedAppliance;
                  var formFactorForCpu;
                  var formFactorForRam;
                  var formFactorForStorage;
                  const definition = APPLIANCE_DEFINITIONS[key];
                  const appliance = effectiveAppliances[key];
                  if (!definition || !appliance) {
                    return null;
                  }
                  const vksEnabled = ((vksForRow = design.vksConfig) == null ? undefined : vksForRow.enabled) ?? false;
                  if (definition.supervisorRequired && !vksEnabled) {
                    return null;
                  }
                  const expanded = expandedRows.has(key);
                  const totalStorage = appliance.enabled ? appliance.storageGB * appliance.instanceCount : 0;
                  return (
                    <ReactDefault.Fragment key={key}>
                      <tr className="hover:bg-blueprint-bg-hover/50">
                        <td className="px-6 py-4">
                          {(definition.formFactors || definition.notes) && (
                            <button
                              onClick={() => toggleRow(key)}
                              className="text-blueprint-text-dim hover:text-blueprint-white"
                            >
                              {expanded ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                            </button>
                          )}
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1 min-w-0">
                              <p className="font-medium text-blueprint-white">{definition.displayName}</p>
                              <p className="text-sm text-blueprint-text-dim">{definition.description}</p>
                            </div>
                            {definition.supervisorRequired && (
                              <span className="text-xs bg-emerald-500/20 text-emerald-400 px-2 py-1 rounded-sm shrink-0">
                                Supervisor
                              </span>
                            )}
                            {definition.isRequired && (
                              <span className="text-xs bg-red-500/20 text-red-400 px-2 py-1 rounded-sm shrink-0">
                                Required
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4 text-center">
                          {definition.isRequired ? (
                            <span
                              className={`inline-block px-3 py-1.5 rounded-lg border text-sm font-medium ${statusClass(true, true)}`}
                            >
                              Enabled
                            </span>
                          ) : appliance.enabled &&
                            ((selectedAppliance = appliances[key]) == null || !selectedAppliance.enabled) ? (
                            <span
                              className="inline-block px-3 py-1.5 rounded-lg border text-sm font-medium bg-emerald-500/20 text-emerald-400 border-emerald-500/30 cursor-default"
                              title="Enabled by Supervisor/VKS configuration"
                            >
                              Auto
                            </span>
                          ) : (
                            <button
                              onClick={() =>
                                updateAppliance(key, {
                                  enabled: !appliance.enabled,
                                })
                              }
                              className={`px-3 py-1.5 rounded-lg border text-sm font-medium transition-colors ${statusClass(appliance.enabled, definition.isRequired)}`}
                            >
                              {appliance.enabled ? "Enabled" : "Disabled"}
                            </button>
                          )}
                        </td>
                        <td className="px-6 py-4 text-center">
                          {appliance.enabled ? (
                            definition.clusterOptions ? (
                              <select
                                value={appliance.instanceCount}
                                onChange={(event) =>
                                  updateAppliance(key, {
                                    instanceCount: parseInt(event.target.value),
                                  })
                                }
                                className="bp-input px-2 py-1 text-center w-16"
                              >
                                <CustomValueNote value={appliance.instanceCount} presets={definition.clusterOptions} />
                                {definition.clusterOptions.map((option) => (
                                  <option value={option} key={option}>
                                    {option}
                                  </option>
                                ))}
                              </select>
                            ) : (
                              <input
                                type="number"
                                min="1"
                                max="10"
                                value={appliance.instanceCount}
                                onChange={(event) =>
                                  updateAppliance(key, {
                                    instanceCount: Math.max(1, parseInt(event.target.value) || 1),
                                  })
                                }
                                className="bp-input px-2 py-1 text-center w-16"
                              />
                            )
                          ) : (
                            <span className="text-blueprint-text-dim">—</span>
                          )}
                        </td>
                        {hasMultipleClusters && (
                          <td className="px-6 py-4 text-center">
                            {appliance.enabled ? (
                              <select
                                value={(() => {
                                  var vmRequirementsForCluster;
                                  const requirementsKey = vmRequirementsKeyFor(key);
                                  const stored =
                                    (vmRequirementsForCluster = design.managementVMRequirements) == null
                                      ? undefined
                                      : vmRequirementsForCluster[requirementsKey];
                                  if (stored && typeof stored == "object" && "clusterId" in stored) {
                                    return stored.clusterId;
                                  } else {
                                    return mgmtClusters[0].id;
                                  }
                                })()}
                                onChange={(event) => {
                                  var vmRequirementsForChange;
                                  const requirementsKey = vmRequirementsKeyFor(key);
                                  const stored =
                                    (vmRequirementsForChange = design.managementVMRequirements) == null
                                      ? undefined
                                      : vmRequirementsForChange[requirementsKey];
                                  const current = stored && typeof stored == "object" ? stored : {};
                                  setDesign({
                                    ...design,
                                    managementVMRequirements: {
                                      ...design.managementVMRequirements,
                                      [requirementsKey]: {
                                        ...current,
                                        clusterId: event.target.value,
                                      },
                                    },
                                    updatedAt: new Date(),
                                  });
                                }}
                                className="px-2 py-1 rounded-sm border border-blueprint-border bg-blueprint-bg-hover text-blueprint-white text-xs font-medium focus:ring-2 focus:ring-blueprint-cyan focus:border-transparent"
                              >
                                {mgmtClusters.map((cluster) => (
                                  <option value={cluster.id} key={cluster.id}>
                                    {cluster.name}
                                  </option>
                                ))}
                              </select>
                            ) : (
                              <span className="text-blueprint-text-dim">—</span>
                            )}
                          </td>
                        )}
                        <td className="px-6 py-4 text-right bp-mono text-blueprint-text-secondary">
                          {appliance.enabled ? appliance.vcpu : "—"}
                        </td>
                        <td className="px-6 py-4 text-right bp-mono text-blueprint-text-secondary">
                          {appliance.enabled ? appliance.memoryGB : "—"}
                        </td>
                        <td className="px-6 py-4 text-right bp-mono text-blueprint-text-secondary">
                          {appliance.enabled ? appliance.storageGB : "—"}
                        </td>
                        <td className="px-6 py-4 text-right bp-mono text-blueprint-text-secondary">
                          {appliance.enabled ? totalStorage : "—"}
                        </td>
                      </tr>
                      {expanded && (definition.formFactors || definition.notes) && (
                        <tr className="bg-blueprint-bg-hover/50" key={`${key}-details`}>
                          <td colSpan={hasMultipleClusters ? 9 : 8} className="px-6 py-4">
                            <div className="ml-8 space-y-3">
                              {definition.formFactors && appliance.enabled && (
                                <div className="flex items-center gap-4">
                                  <label className="text-sm font-medium text-blueprint-text-secondary">
                                    Form Factor:
                                  </label>
                                  <select
                                    value={appliance.formFactor || "medium"}
                                    onChange={(event) =>
                                      updateAppliance(key, {
                                        formFactor: event.target.value,
                                      })
                                    }
                                    className="bp-input px-3 py-1.5 text-sm"
                                  >
                                    {Object.keys(definition.formFactors).map((formFactor) => (
                                      <option value={formFactor} key={formFactor}>
                                        {formFactor.charAt(0).toUpperCase() + formFactor.slice(1)}
                                      </option>
                                    ))}
                                  </select>
                                  {key === "vCenterServer" && (
                                    <>
                                      <label className="text-sm font-medium text-blueprint-text-secondary">
                                        Storage Size:
                                      </label>
                                      <select
                                        value={vcenterStorageSize(appliance)}
                                        onChange={(event) =>
                                          updateAppliance(key, {
                                            storageSize: event.target.value,
                                          })
                                        }
                                        data-testid="vcenter-storage-size"
                                        className="bp-input px-3 py-1.5 text-sm"
                                      >
                                        {VCENTER_STORAGE_SIZES.map((size) => (
                                          <option value={size.id} key={size.id}>
                                            {size.label}
                                          </option>
                                        ))}
                                      </select>
                                    </>
                                  )}
                                  {definition.formFactors && appliance.formFactor && (
                                    <span className="text-sm text-blueprint-text-dim">
                                      {(formFactorForCpu = definition.formFactors[appliance.formFactor]) == null
                                        ? undefined
                                        : formFactorForCpu.vcpu}{" "}
                                      vCPU,{" "}
                                      {(formFactorForRam = definition.formFactors[appliance.formFactor]) == null
                                        ? undefined
                                        : formFactorForRam.memoryGB}{" "}
                                      GB RAM,{" "}
                                      {key === "vCenterServer"
                                        ? vcenterStorageGB(appliance)
                                        : (formFactorForStorage = definition.formFactors[appliance.formFactor]) == null
                                          ? undefined
                                          : formFactorForStorage.storageGB}{" "}
                                      GB Storage
                                    </span>
                                  )}
                                </div>
                              )}
                              {definition.notes && (
                                <div className="flex items-start gap-2 text-sm text-blueprint-text-secondary">
                                  <Info size={16} className="text-blueprint-cyan mt-0.5 shrink-0" />
                                  <span>{definition.notes}</span>
                                </div>
                              )}
                            </div>
                          </td>
                        </tr>
                      )}
                    </ReactDefault.Fragment>
                  );
                })}
              </tbody>
              <tfoot className="bg-blueprint-cyan/20 border-t border-blueprint-cyan/30">
                <tr>
                  <td className="px-6 py-4 font-semibold text-blueprint-cyan" colSpan={hasMultipleClusters ? 5 : 4}>
                    Total Management VM Resources
                  </td>
                  <td className="px-6 py-4 text-right bp-mono font-semibold text-blueprint-white">{totals.vcpu}</td>
                  <td className="px-6 py-4 text-right bp-mono font-semibold text-blueprint-white">{totals.memoryGB}</td>
                  <td className="px-6 py-4 text-right bp-mono font-semibold text-blueprint-white">—</td>
                  <td className="px-6 py-4 text-right bp-mono font-semibold text-blueprint-white">
                    {totals.storageGB}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
          <div className="mt-6 p-4 bg-blueprint-cyan/10 rounded-lg border border-blueprint-cyan/30">
            <h3 className="font-semibold text-blueprint-cyan mb-2">Management VM Sizing Guidelines</h3>
            <ul className="text-sm text-blueprint-text-secondary space-y-1">
              <li>
                <strong className="text-blueprint-white">SDDC Manager:</strong> Always deployed, manages VCF lifecycle
                operations
              </li>
              <li>
                <strong className="text-blueprint-white">vCenter Server:</strong> Size based on number of managed hosts
                and VMs (medium for up to 400 hosts)
              </li>
              <li>
                <strong className="text-blueprint-white">NSX Manager:</strong> Deploy 3 nodes for production HA, 1 for
                lab environments
              </li>
              <li>
                <strong className="text-blueprint-white">NSX Edge:</strong> Minimum 2 for HA. Large form factor
                recommended for production workloads
              </li>
              <li>
                <strong className="text-blueprint-white">Avi Load Balancer:</strong> Optional in VCF 9.0. Deploy 3
                controllers for HA if using advanced load balancing
              </li>
            </ul>
          </div>
          <div className="mt-6 p-4 bg-blueprint-amber/10 rounded-lg border border-blueprint-amber/30">
            <h3 className="font-semibold text-blueprint-amber mb-2">Available vs Required Resources</h3>
            <div className="text-sm text-blueprint-text-secondary">
              {(() => {
                var mgmtDomain;
                const clusters =
                  ((mgmtDomain = instance.managementDomain) == null ? undefined : mgmtDomain.clusters) || [];
                if (clusters.length === 0) {
                  return (
                    <p className="text-amber-400">
                      No Management Domain hosts configured. Add hosts in the Domains section or import a Management
                      Domain.
                    </p>
                  );
                }
                const hostCount = clusters.reduce((sum, cluster) => sum + cluster.hostCount, 0);
                const hostSpec = clusters[0].hostSpec;
                const coresPerHost = hostSpec.cpuSockets * hostSpec.coresPerSocket;
                const totalCores = hostCount * coresPerHost;
                const totalRamGB = hostCount * hostSpec.ramGB;
                return (
                  <jsxRuntime.Fragment>
                    <p>
                      Your Management Domain has{" "}
                      <strong className="text-blueprint-white">
                        {hostCount} hosts × {coresPerHost} cores = {totalCores} total cores
                      </strong>{" "}
                      and <strong className="text-blueprint-white">{totalRamGB} GB RAM</strong>.
                    </p>
                    <p className="mt-1">
                      Management VMs require <strong className="text-blueprint-white">{totals.vcpu} vCPU</strong> and{" "}
                      <strong className="text-blueprint-white">{totals.memoryGB} GB RAM</strong>.
                      {totals.vcpu > totalCores ? (
                        <span className="text-red-400 font-medium ml-1">
                          Warning: vCPU requirement exceeds available cores!
                        </span>
                      ) : totals.memoryGB > totalRamGB ? (
                        <span className="text-red-400 font-medium ml-1">
                          Warning: Memory requirement exceeds available RAM!
                        </span>
                      ) : (
                        <span className="text-green-400 font-medium ml-1">Resources are sufficient.</span>
                      )}
                    </p>
                  </jsxRuntime.Fragment>
                );
              })()}
            </div>
          </div>
        </jsxRuntime.Fragment>
      )}
      {activeTab === "ips" && (
        <div className="bp-card p-6">
          <ManagementApplianceIps
            applianceIPs={instance.managementDomain.applianceIPs}
            onUpdate={updateApplianceIps}
            version={design.version}
            networkGateway={
              ((managementNetwork =
                (networkForGateway = instance.networkConfig) == null ? undefined : networkForGateway.management) == null
                ? undefined
                : managementNetwork.gateway) ||
              ((managementForSubnet =
                (networkForSubnet = instance.networkConfig) == null ? undefined : networkForSubnet.management) !=
                null && managementForSubnet.subnet
                ? suggestHostIp(instance.networkConfig.management.subnet).gateway
                : "")
            }
            networkSubnetMask="255.255.255.0"
            managementSubnet={
              (managementForMgmtSubnet =
                (networkForMgmtSubnet = instance.networkConfig) == null
                  ? undefined
                  : networkForMgmtSubnet.management) == null
                ? undefined
                : managementForMgmtSubnet.subnet
            }
            applianceSubnet={
              (applianceNetwork =
                (networkForApplianceSubnet = instance.networkConfig) == null
                  ? undefined
                  : networkForApplianceSubnet.applianceManagement) == null
                ? undefined
                : applianceNetwork.subnet
            }
            domainName={dnsDomainOf(instance.networkConfig)}
            isFirstInstance={instance.isFirstInstance}
            stretchedClusterEnabled={stretchedClusterEnabled}
            preferredSiteName={preferredSiteName}
            secondarySiteName={secondarySiteName}
            onNodeSiteChange={assignApplianceNodeToSite}
            onAutoDistribute={autoDistributeAppliance}
            availabilityZones={
              ((zonesConfig = enterpriseConfig == null ? undefined : enterpriseConfig.availabilityZones) == null
                ? undefined
                : zonesConfig.zones) || []
            }
            onNodePlacementChange={setApplianceNodePlacement}
            onAutoDistributePlacement={autoDistributeAppliancePlacement}
            edgeNodeCount={(
              ((nsxAdvancedForEdges = enterpriseConfig == null ? undefined : enterpriseConfig.nsxAdvanced) == null
                ? undefined
                : nsxAdvancedForEdges.edgeClusters) || []
            ).reduce((sum, edgeCluster) => sum + (edgeCluster.memberCount || 0), 0)}
            occupiedIPs={occupiedIps}
          />
        </div>
      )}
    </div>
  );
}
function ManagementComponents() {
  var appliancesForCpu;
  var appliancesForRam;
  var appliancesForStorage;
  var vmsForCpu;
  var vmsForRam;
  var vmsForStorage;
  var appliancesSizing;
  var applianceBreakdown;
  var vmsSizing;
  var vmBreakdown;
  const [activeTab, setActiveTab] = React.useState("appliances");
  const instance = useActiveInstance();
  const fleetEnabled = useFleetEnabled();
  const sizing = useDesignStore((state) => state.sizing);
  const applianceVcpu =
    ((appliancesForCpu = sizing == null ? undefined : sizing.appliances) == null ? undefined : appliancesForCpu.vcpu) ??
    0;
  const applianceRamGB =
    ((appliancesForRam = sizing == null ? undefined : sizing.appliances) == null
      ? undefined
      : appliancesForRam.ramGB) ?? 0;
  const applianceStorageGB =
    ((appliancesForStorage = sizing == null ? undefined : sizing.appliances) == null
      ? undefined
      : appliancesForStorage.storageGB) ?? 0;
  const vmVcpu =
    ((vmsForCpu = sizing == null ? undefined : sizing.managementVMs) == null ? undefined : vmsForCpu.vcpu) ?? 0;
  const vmRamGB =
    ((vmsForRam = sizing == null ? undefined : sizing.managementVMs) == null ? undefined : vmsForRam.ramGB) ?? 0;
  const vmStorageGB =
    ((vmsForStorage = sizing == null ? undefined : sizing.managementVMs) == null
      ? undefined
      : vmsForStorage.storageGB) ?? 0;
  const applianceCount =
    ((applianceBreakdown =
      (appliancesSizing = sizing == null ? undefined : sizing.appliances) == null
        ? undefined
        : appliancesSizing.breakdown) == null
      ? undefined
      : applianceBreakdown.filter((row) => row.mode !== "exclude").length) ?? 0;
  const vmCount =
    ((vmBreakdown =
      (vmsSizing = sizing == null ? undefined : sizing.managementVMs) == null ? undefined : vmsSizing.breakdown) == null
      ? undefined
      : vmBreakdown.filter((row) => row.enabled).length) ?? 0;
  return (
    <div className="p-8">
      <div className="flex items-center gap-3 mb-2">
        <h1 className="text-3xl font-bold text-blueprint-white">Management Components</h1>
        {fleetEnabled && (
          <div className="flex items-center gap-2 px-3 py-1 bg-blueprint-cyan/10 border border-blueprint-cyan/30 rounded-full">
            <Cloud size={16} className="text-blueprint-cyan" />
            <span className="text-sm text-blueprint-cyan font-medium">
              {instance.instanceName}
              {!instance.isFleetInstance && " (Primary)"}
            </span>
          </div>
        )}
      </div>
      <p className="text-blueprint-text-dim mb-6 bp-mono text-sm">
        Configure VCF appliances and management domain VM requirements.
      </p>
      <div className="mb-6 p-4 bg-blueprint-bg-card rounded-lg border border-blueprint-border">
        <div className="grid grid-cols-4 gap-4 text-center">
          <div>
            <p className="text-xs text-blueprint-text-dim uppercase tracking-wider mb-1">Components</p>
            <p className="text-lg font-semibold bp-mono text-blueprint-white">
              {applianceCount + vmCount}
              <span className="text-xs text-blueprint-text-dim ml-1">
                ({applianceCount} ops + {vmCount} infra)
              </span>
            </p>
          </div>
          <div>
            <p className="text-xs text-blueprint-text-dim uppercase tracking-wider mb-1">Total vCPU</p>
            <p className="text-lg font-semibold bp-mono text-blueprint-cyan">{applianceVcpu + vmVcpu}</p>
          </div>
          <div>
            <p className="text-xs text-blueprint-text-dim uppercase tracking-wider mb-1">Total RAM (GB)</p>
            <p className="text-lg font-semibold bp-mono text-blueprint-cyan">{applianceRamGB + vmRamGB}</p>
          </div>
          <div>
            <p className="text-xs text-blueprint-text-dim uppercase tracking-wider mb-1">Total Storage (GB)</p>
            <p className="text-lg font-semibold bp-mono text-blueprint-cyan">{applianceStorageGB + vmStorageGB}</p>
          </div>
        </div>
      </div>
      <div className="flex gap-1 mb-6 border-b border-blueprint-border">
        <button
          onClick={() => setActiveTab("appliances")}
          className={`flex items-center gap-2 px-4 py-2 text-sm font-medium border-b-2 transition-colors ${activeTab === "appliances" ? "border-blueprint-cyan text-blueprint-cyan" : "border-transparent text-blueprint-text-dim hover:text-blueprint-text-secondary hover:border-blueprint-border"}`}
        >
          <Server size={16} />
          Operations & Automation
          <span className="ml-1 px-1.5 py-0.5 text-xs rounded-sm bg-blueprint-bg-hover text-blueprint-text-dim">
            {applianceCount}
          </span>
        </button>
        <button
          onClick={() => setActiveTab("vms")}
          className={`flex items-center gap-2 px-4 py-2 text-sm font-medium border-b-2 transition-colors ${activeTab === "vms" ? "border-blueprint-cyan text-blueprint-cyan" : "border-transparent text-blueprint-text-dim hover:text-blueprint-text-secondary hover:border-blueprint-border"}`}
        >
          <Cpu size={16} />
          Management VMs
          <span className="ml-1 px-1.5 py-0.5 text-xs rounded-sm bg-blueprint-bg-hover text-blueprint-text-dim">
            {vmCount}
          </span>
        </button>
      </div>
      {activeTab === "appliances" ? (
        <OperationsAndAutomation embedded={true} />
      ) : (
        <ManagementVmRequirements embedded={true} />
      )}
    </div>
  );
}
export { ManagementComponents as default };
