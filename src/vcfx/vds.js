/*
 * vSphere Distributed Switch layout for the management domain: profile, up to three vDS,
 * uplink-to-vmnic mapping, LAG (LACP), portgroup and teaming per traffic type, NSX switch mode.
 *
 * Workbook: Deploy Management Domain rows 215-290. VCF Installer API 9.1.1: DvsSpec, LagSpec,
 * TeamingSpec, NsxtSwitchConfig and SddcNetworkSpec (teamingPolicy, activeUplinks, standbyUplinks).
 *
 * Stored as managementDomain.vdsLayout. Everything is optional: a design without vdsLayout
 * resolves to the single vDS the app has always exported (two uplinks, vmnic0/1, all traffic,
 * load-based teaming, NSX Enhanced Datapath Standard), so its bring-up JSON does not change.
 */

export const VDS_PROFILES = [
  { id: "default", label: "Default", switches: 1, storage: 0, nsx: 0, help: "All traffic on one vDS" },
  {
    id: "storage-separation",
    label: "Storage Traffic Separation",
    switches: 2,
    storage: 1,
    nsx: 0,
    help: "vSAN or NFS on a second vDS",
  },
  {
    id: "nsx-separation",
    label: "NSX Traffic Separation",
    switches: 2,
    storage: 0,
    nsx: 1,
    help: "NSX overlay on a second vDS",
  },
  {
    id: "storage-nsx-separation",
    label: "Storage Traffic and NSX Traffic Separation",
    switches: 3,
    storage: 1,
    nsx: 2,
    help: "Storage on a second vDS, NSX on a third",
  },
  { id: "custom", label: "Custom Switch Configuration", help: "Choose the vDS for each traffic type" },
];

/** Traffic types in the order the bring-up JSON lists them in networkSpecs. */
export const TRAFFIC = [
  { key: "vmManagement", type: "VM_MANAGEMENT", label: "VM Management", pg: "vm-mgmt", segment: "management" },
  { key: "management", type: "MANAGEMENT", label: "ESX Management", pg: "mgmt", segment: "management" },
  { key: "vmotion", type: "VMOTION", label: "vMotion", pg: "vmotion", segment: "vmotion", ranges: true },
  { key: "vsan", type: "VSAN", label: "vSAN", pg: "vsan", segment: "vsan", ranges: true, storage: true },
  {
    key: "fleetManagement",
    type: "FLEET_MANAGEMENT",
    label: "VCF Management",
    pg: "fleet-mgmt",
    segment: "applianceManagement",
  },
  { key: "nfs", type: "NFS", label: "NFS", pg: "nfs", segment: "nfs", ranges: true, storage: true },
];

/** Order of dvsSpecs[].networks, as the app has always written it. */
const DVS_NETWORK_ORDER = ["MANAGEMENT", "VMOTION", "VSAN", "VM_MANAGEMENT", "FLEET_MANAGEMENT", "NFS"];

export const PORTGROUP_TEAMING = [
  { id: "loadbalance_loadbased", label: "Route based on physical NIC load" },
  { id: "loadbalance_srcid", label: "Route based on the source of the port ID" },
  { id: "loadbalance_srcmac", label: "Route based on source MAC hash" },
  { id: "loadbalance_ip", label: "Route based on IP hash" },
  { id: "failover_explicit", label: "Use explicit failover order" },
];

export const NSX_TEAMING = [
  { id: "LOADBALANCE_SRCID", label: "Route based on the source of the port ID" },
  { id: "LOADBALANCE_SRC_MAC", label: "Route based on source MAC hash" },
  { id: "FAILOVER_ORDER", label: "Use explicit failover order" },
];

export const NSX_MODES = [
  { id: "STANDARD", label: "Standard" },
  { id: "ENS_INTERRUPT", label: "Enhanced Datapath Standard" },
  { id: "ENS", label: "Enhanced Datapath Dedicated" },
];

export const LAG_LOAD_BALANCING = [
  "SOURCE_MAC",
  "DESTINATION_MAC",
  "SOURCE_AND_DESTINATION_MAC",
  "DESTINATION_IP_AND_VLAN",
  "SOURCE_IP_AND_VLAN",
  "SOURCE_AND_DESTINATION_IP_AND_VLAN",
  "DESTINATION_TCP_UDP_PORT",
  "SOURCE_TCP_UDP_PORT",
  "SOURCE_AND_DESTINATION_TCP_UDP_PORT",
  "DESTINATION_IP_AND_TCP_UDP_PORT",
  "SOURCE_IP_AND_TCP_UDP_PORT",
  "SOURCE_AND_DESTINATION_IP_AND_TCP_UDP_PORT",
  "DESTINATION_IP_AND_TCP_UDP_PORT_AND_VLAN",
  "SOURCE_IP_AND_TCP_UDP_PORT_AND_VLAN",
  "SOURCE_AND_DESTINATION_IP_AND_TCP_UDP_PORT_AND_VLAN",
  "DESTINATION_IP",
  "SOURCE_IP",
  "SOURCE_AND_DESTINATION_IP",
  "VLAN",
  "SOURCE_PORT_ID",
].map((id) => ({
  id,
  label: id
    .toLowerCase()
    .split("_")
    .join(" ")
    .replace(/\b(ip|mac|tcp|udp|vlan)\b/g, (w) => w.toUpperCase())
    .replace("TCP UDP", "TCP/UDP")
    .replace(/^./, (c) => c.toUpperCase()),
}));

export const LAG_DEFAULTS = {
  lacpMode: "ACTIVE",
  loadBalancingMode: "SOURCE_AND_DESTINATION_IP_AND_TCP_UDP_PORT_AND_VLAN",
  lacpTimeoutMode: "SLOW",
};

export const VLAN_TZ_DEFAULT = "nsx-vlan-transportzone";
export const MAX_SWITCHES = 3;
export const uplinkNames = (n) => Array.from({ length: n }, (_, i) => `uplink${i + 1}`);

const firstCluster = (dom) => (dom && Array.isArray(dom.clusters) ? dom.clusters[0] : undefined);
const principalType = (dom) => {
  const c = firstCluster(dom);
  return ((c && c.storageType) || (dom && dom.storageType) || {}).type;
};

/**
 * Traffic types this design carries on the management vDS. With { wld: true } the design is a
 * workload domain seen through the same shape ({ managementDomain: wld, networkConfig }).
 */
export function presentTraffic(design, { fleet = false, wld = false } = {}) {
  const nc = design.networkConfig || {};
  const nfsPrincipal = principalType(design.managementDomain) === "nfs";
  return TRAFFIC.filter((t) => {
    if (t.key === "vsan") return !nfsPrincipal;
    if (t.key === "nfs") return nfsPrincipal && !!nc.nfs;
    // A workload domain has no appliance networks: those run in the management domain.
    if (wld && (t.key === "vmManagement" || t.key === "fleetManagement")) return false;
    if (t.key === "fleetManagement") return fleet && !!nc.applianceManagement;
    return true;
  });
}

const profileOf = (id) => VDS_PROFILES.find((p) => p.id === id) || VDS_PROFILES[0];

/**
 * Resolves the stored layout (possibly partial or absent) into a complete one:
 * { profile, switches: [{ index, name, mtu, uplinks, vmnics, lag }], traffic: { key: {...} }, nsx }.
 */
export function resolveLayout(design, prefix = "sddc-m01", opts = {}) {
  const layout = (design.managementDomain && design.managementDomain.vdsLayout) || {};
  const profile = profileOf(layout.profile);
  const stored = Array.isArray(layout.switches) ? layout.switches : [];
  const count = profile.id === "custom" ? Math.min(Math.max(stored.length, 1), MAX_SWITCHES) : profile.switches;
  const nc = design.networkConfig || {};
  const traffic = presentTraffic(design, opts);

  const vdsOf = (t) => {
    const want =
      profile.id === "custom"
        ? (layout.traffic && layout.traffic[t.key] && layout.traffic[t.key].vds) || 0
        : t.storage
          ? profile.storage
          : 0;
    return Math.min(Math.max(want, 0), count - 1);
  };
  const nsxVds = Math.min(
    Math.max(profile.id === "custom" ? (layout.nsx && layout.nsx.vds) || 0 : profile.nsx, 0),
    count - 1,
  );

  let vmnic = 0;
  const switches = [];
  for (let i = 0; i < count; i++) {
    const s = stored[i] || {};
    const uplinkCount = Math.min(Math.max(Math.trunc(s.uplinkCount || 2), 1), 8);
    const uplinks = uplinkNames(uplinkCount);
    const vmnics = uplinks.map((_, u) => (s.vmnics && s.vmnics[u]) || `vmnic${vmnic + u}`);
    vmnic += uplinkCount;
    const name = s.name || `${prefix}-cl01-vds0${i + 1}`;
    const onThis = traffic.filter((t) => vdsOf(t) === i);
    const mtu =
      s.mtu ||
      Math.max(
        9000,
        ...onThis
          .filter((t) => t.key !== "management" && t.key !== "vmManagement" && t.key !== "fleetManagement")
          .map((t) => Math.trunc((nc[t.segment] && nc[t.segment].mtu) || 9000)),
        // the original export sized vds01 from vMotion and vSAN even when vSAN was not exported
        i === 0 ? Math.trunc((nc.vsan && nc.vsan.mtu) || 9000) : 0,
      );
    const lag = s.type === "lag" ? { ...LAG_DEFAULTS, name: `vds0${i + 1}-lag`, ...(s.lag || {}) } : null;
    switches.push({ index: i, name, mtu, uplinks, vmnics, lag });
  }

  const states = (stored, uplinks) => {
    const out = {};
    for (const u of uplinks) out[u] = (stored && stored[u]) || "active";
    return out;
  };
  const resolvedTraffic = {};
  for (const t of traffic) {
    const s = (layout.traffic && layout.traffic[t.key]) || {};
    const sw = switches[vdsOf(t)];
    const seg = nc[t.segment] || {};
    resolvedTraffic[t.key] = {
      ...t,
      vds: sw.index,
      portGroup: s.portGroup || (t.key === "nfs" && seg.portGroupName) || `${sw.name}-pg-${t.pg}`,
      teaming: s.teaming || "loadbalance_loadbased",
      uplinks: states(s.uplinks, sw.uplinks),
    };
  }
  const n = layout.nsx || {};
  const nsx = {
    vds: nsxVds,
    mode: n.mode || "ENS_INTERRUPT",
    teaming: n.teaming || "LOADBALANCE_SRCID",
    uplinks: states(n.uplinks, switches[nsxVds].uplinks),
    // Optional VLAN transport zone on the NSX host switch, as in Broadcom's example02 and the
    // workbook's WLD and cluster sheets (default name nsx-vlan-transportzone). Off by default.
    vlanTransportZone: n.vlanTransportZone ? { name: n.vlanTransportZone.name ?? VLAN_TZ_DEFAULT } : undefined,
  };
  return { profile: profile.id, custom: profile.id === "custom", switches, traffic: resolvedTraffic, nsx };
}

export const byState = (uplinks, state) =>
  Object.entries(uplinks)
    .filter(([, s]) => s === state)
    .map(([u]) => u);

/** networkSpecs for the bring-up JSON. buildSpec is the export's own segment-to-spec builder. */
export function bringupNetworkSpecs(design, prefix, buildSpec, opts) {
  const l = resolveLayout(design, prefix, opts);
  const nc = design.networkConfig || {};
  return Object.values(l.traffic).map((t) => {
    const spec = buildSpec({
      networkType: t.type,
      segment: nc[t.segment],
      portGroupKey: t.portGroup,
      includeRanges: !!t.ranges,
    });
    const lag = l.switches[t.vds].lag;
    if (lag) {
      // Broadcom KB 419362: with LACP the portgroups use explicit failover with the LAG active.
      spec.teamingPolicy = "failover_explicit";
      spec.activeUplinks = [lag.name];
      spec.standbyUplinks = null;
    } else {
      const standby = byState(t.uplinks, "standby");
      spec.teamingPolicy = t.teaming;
      spec.activeUplinks = byState(t.uplinks, "active");
      spec.standbyUplinks = standby.length ? standby : null;
    }
    return spec;
  });
}

/** dvsSpecs for the bring-up JSON. */
export function bringupDvsSpecs(design, prefix, opts) {
  const l = resolveLayout(design, prefix, opts);
  return l.switches.map((sw) => {
    const networks = Object.values(l.traffic)
      .filter((t) => t.vds === sw.index)
      .map((t) => t.type)
      .sort((a, b) => DVS_NETWORK_ORDER.indexOf(a) - DVS_NETWORK_ORDER.indexOf(b));
    const spec = { dvsName: sw.name };
    if (networks.length) spec.networks = networks;
    spec.mtu = sw.mtu;
    spec.vmnicsToUplinks = sw.vmnics.map((id, u) => ({ id, uplink: sw.uplinks[u] }));
    if (l.nsx.vds === sw.index) {
      spec.nsxtSwitchConfig = {
        transportZones: [
          ...(l.nsx.vlanTransportZone
            ? [{ name: l.nsx.vlanTransportZone.name.trim() || VLAN_TZ_DEFAULT, transportType: "VLAN" }]
            : []),
          { name: `overlay-tz-${prefix}-nsx01`, transportType: "OVERLAY" },
        ],
        hostSwitchOperationalMode: l.nsx.mode,
      };
      spec.nsxTeamings = sw.lag
        ? [{ policy: "FAILOVER_ORDER", standByUplinks: [], activeUplinks: [sw.lag.name] }]
        : [
            {
              policy: l.nsx.teaming,
              standByUplinks: byState(l.nsx.uplinks, "standby"),
              activeUplinks: byState(l.nsx.uplinks, "active"),
            },
          ];
    }
    if (sw.lag) {
      spec.lagSpecs = [
        {
          name: sw.lag.name,
          uplinksCount: sw.uplinks.length,
          lacpMode: sw.lag.lacpMode,
          loadBalancingMode: sw.lag.loadBalancingMode,
          lacpTimeoutMode: sw.lag.lacpTimeoutMode,
        },
      ];
    }
    return spec;
  });
}

/** Validation issues for the vDS layout (same shape as the app's own validation results). */
export function vdsIssues(design, { wld } = {}) {
  const dom = design && design.managementDomain;
  if (!dom) return [];
  // For a workload domain, design is the domain seen through wldAsDesign and wld names it.
  const l = resolveLayout(design, "sddc-m01", wld ? { wld: true } : { fleet: true });
  const out = [];
  const link = wld
    ? { path: "/wld-network", label: `Distributed Switches (${wld.name})` }
    : { path: "/network", label: "Distributed Switches" };
  const push = (id, severity, message) =>
    out.push({
      id: wld ? `wld-${wld.id}-${id}` : id,
      severity,
      category: "network",
      message: wld ? `${wld.name}: ${message}` : message,
      link,
    });

  const seen = {};
  for (const sw of l.switches)
    for (const v of sw.vmnics) {
      if (seen[v] !== undefined && seen[v] !== sw.index)
        push(`vds-vmnic-duplicate-${v}`, "error", `${v} is mapped on vDS ${seen[v] + 1} and vDS ${sw.index + 1}`);
      seen[v] = sw.index;
    }

  const used = l.switches.reduce((n, sw) => n + sw.uplinks.length, 0);
  const c = firstCluster(dom);
  const nics = c && c.hostSpec && c.hostSpec.nicCount;
  if (nics && used > nics)
    push(
      "vds-nic-count",
      "error",
      `The vDS layout uses ${used} physical NICs per host, but the ${wld ? "domain's first cluster" : "management"} hosts have ${nics}`,
    );

  for (const t of Object.values(l.traffic)) {
    if (l.switches[t.vds].lag) continue;
    if (!byState(t.uplinks, "active").length)
      push(`vds-no-active-uplink-${t.key}`, "error", `${t.label} portgroup has no active uplink`);
  }
  if (!l.switches[l.nsx.vds].lag && !byState(l.nsx.uplinks, "active").length)
    push("vds-no-active-uplink-nsx", "error", "NSX host switch teaming has no active uplink");

  for (const sw of l.switches) {
    const empty = !Object.values(l.traffic).some((t) => t.vds === sw.index) && l.nsx.vds !== sw.index;
    if (empty) push(`vds-empty-${sw.index}`, "warning", `vDS ${sw.index + 1} carries no traffic`);
    if (!sw.lag) continue;
    if (!sw.lag.name || sw.lag.name.length > 16)
      push(`vds-lag-name-${sw.index}`, "error", `LAG name on vDS ${sw.index + 1} must be 1 to 16 characters`);
    if (l.nsx.vds !== sw.index)
      push(
        `vds-lag-without-nsx-${sw.index}`,
        "warning",
        `vDS ${sw.index + 1} uses LACP but NSX runs on vDS ${l.nsx.vds + 1}. VCF Installer validation fails when a LACP vDS does not also carry NSX (Broadcom KB 423327)`,
      );
  }
  if (l.switches.some((sw) => sw.lag))
    push(
      "vds-lag-verify",
      "info",
      `LACP: the ${wld ? "workload domain" : "bring-up"} JSON uses failover_explicit portgroup teaming and FAILOVER_ORDER NSX teaming with the LAG active, as Broadcom KB 419362 requires (written for VCF 9.0). The vmnic-to-uplink mapping with a LAG is not documented there: check it before deployment`,
    );

  // VLAN transport zone: suggested, not required. Workloads on the management cluster
  // (consolidated) often need VLAN-backed NSX segments, and a distributed (Edge-less) transit
  // gateway takes its external traffic on a VLAN on the hosts. Not verified against NSX 9
  // documentation, so this is information only.
  if (!l.nsx.vlanTransportZone) {
    // The VPC Networking page stores the management NSX settings on enterpriseConfig.nsxAdvanced.
    const adv = (design.enterpriseConfig && design.enterpriseConfig.nsxAdvanced) || dom.nsxAdvanced || {};
    const vpc = adv.networkingModel === "vpc" || adv.networkingModel === "both";
    const distributed = vpc && (adv.transitGateways || []).some((t) => t && t.type === "distributed");
    const reasons = [
      dom.architecture === "consolidated" && "workloads run on the management cluster (consolidated)",
      distributed && "a distributed (Edge-less) transit gateway takes its external traffic on a VLAN on the hosts",
    ].filter(Boolean);
    if (reasons.length)
      push(
        "vds-vlan-tz-suggested",
        "info",
        `No VLAN transport zone on the NSX host switch, but ${reasons.join(", and ")}. Consider adding one in the Distributed Switches card, or plan to add it in NSX later (the transport node profile then needs an update)`,
      );
  }
  return out;
}
