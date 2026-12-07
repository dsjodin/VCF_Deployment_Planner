/*
 * NFS storage network and consolidated architecture: logic the pages call as vcfx.<name>.
 *
 * Added on top of the original app, so it is kept apart from the unminified upstream code.
 * React elements are built with the jsx runtime object the calling component passes in.
 *
 * Reference: Broadcom "VCF 9.1.1/9.1.2 Planning and Preparation Workbook" (sheet + row in comments).
 */

import { vdsIssues } from "./vds.js";
import { wldAsDesign, wldPrefix } from "./wldExport.js";
import { datastoreName, defaultDatastoreName, datastoreNameIssues } from "./datastore.js";
import { vcfServicesIssues } from "./vcfServices.js";

// ---------- storage helpers ----------------------------------------------------------------

// A cluster's storage overrides the domain default (same rule as the app's clusterStorage chunk).
const clusterStorage = (dom, c) => (c && c.storageType) || (dom && dom.storageType) || {};
const clustersOf = (dom) => (dom && Array.isArray(dom.clusters) ? dom.clusters : []);

/** True when any cluster in the domain has NFS as principal storage. */
function principalNfs(dom) {
  if (!dom) return false;
  const cl = clustersOf(dom);
  if (!cl.length) return (dom.storageType || {}).type === "nfs";
  return cl.some((c) => clusterStorage(dom, c).type === "nfs");
}

/** True when NFS is used anywhere in the domain (principal or additional datastore). */
function usesNfs(dom) {
  return (
    principalNfs(dom) || clustersOf(dom).some((c) => (c.additionalStorage || []).some((s) => s && s.type === "nfs"))
  );
}

/** True when vSAN (OSA/ESA) is principal or additional storage anywhere in the domain. */
function usesVsan(dom) {
  if (!dom) return true;
  const isVsan = (s) => !!s && typeof s.type === "string" && s.type.startsWith("vsan");
  const cl = clustersOf(dom);
  if (!cl.length) return isVsan(dom.storageType);
  return cl.some((c) => isVsan(clusterStorage(dom, c)) || (c.additionalStorage || []).some(isVsan));
}

/** Principal storage of the first cluster, which is what VCF Installer deploys at bring-up. */
const firstClusterStorage = (dom) => clusterStorage(dom, clustersOf(dom)[0]);

const hostCountOf = (dom) => clustersOf(dom).reduce((n, c) => n + (c.hostCount || 0), 0);

// ---------- IPv4 helpers -------------------------------------------------------------------

function ipToInt(ip) {
  const m = /^\s*(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})\s*$/.exec(ip || "");
  if (!m) return null;
  const o = m.slice(1).map(Number);
  if (o.some((x) => x > 255)) return null;
  return ((o[0] << 24) >>> 0) + (o[1] << 16) + (o[2] << 8) + o[3];
}

/** Number of addresses in an inclusive start-end range, or null if either end is invalid. */
function rangeSize(start, end) {
  const a = ipToInt(start);
  const b = ipToInt(end);
  return a === null || b === null || b < a ? null : b - a + 1;
}

// ---------- NFS network segment ------------------------------------------------------------

// Defaults follow the app's own numbering (mgmt 100-106, WLD 110-115).
// Workbook: Deploy Management Domain rows 145-150 (NFS Network), MTU 9000.
const NFS_DEFAULTS = {
  management: {
    name: "NFS",
    vlanId: 107,
    subnet: "10.0.107.0/24",
    gateway: "10.0.107.1",
    ipPoolStart: "10.0.107.10",
    ipPoolEnd: "10.0.107.254",
    mtu: 9000,
    bindToVmknic: true,
  },
  workload: {
    name: "NFS",
    vlanId: 116,
    subnet: "10.60.16.0/24",
    gateway: "10.60.16.1",
    ipPoolStart: "10.60.16.10",
    ipPoolEnd: "10.60.16.254",
    mtu: 9000,
    bindToVmknic: true,
  },
};

/** Missing required fields on an NFS segment (VLAN 0 is allowed: untagged). */
function nfsSegmentGaps(seg) {
  const gaps = [];
  if (!seg) return ["segment"];
  if (seg.vlanId === undefined || seg.vlanId === null || seg.vlanId === "") gaps.push("VLAN ID");
  if (!seg.subnet) gaps.push("subnet");
  if (!seg.gateway) gaps.push("gateway");
  if (!seg.ipPoolStart || !seg.ipPoolEnd) gaps.push("IP range");
  return gaps;
}

const LABEL = "block text-sm font-medium text-blueprint-text-secondary mb-1";

/**
 * The NFS card on the Network (management) and WLD Network pages.
 * opts: { jsx, Grid, RemoveIcon, AddIcon, segment, update(partial), enable(), remove(), needed, principal, scope, portGroupHint }
 */
function nfsCard(opts) {
  const {
    jsx: e,
    Grid,
    RemoveIcon,
    AddIcon,
    segment,
    update,
    enable,
    remove,
    needed,
    principal,
    scope,
    portGroupHint,
  } = opts;
  const title = "NFS Storage Network";
  const why = principal
    ? `Required: NFS is principal storage in this ${scope}. VCF creates an NFS VMkernel adapter on every host.`
    : `NFS datastores are mounted in this ${scope}. A dedicated NFS VMkernel network is recommended.`;

  if (!segment) {
    if (!needed) return null;
    return e.jsx("div", {
      className: `border border-dashed rounded-lg p-5 bg-blueprint-bg-lighter ${principal ? "border-blueprint-amber" : "border-blueprint-border"}`,
      "data-testid": "nfs-network-card-empty",
      children: e.jsxs("div", {
        className: "flex items-center justify-between gap-4",
        children: [
          e.jsxs("div", {
            children: [
              e.jsx("h3", { className: "font-semibold text-blueprint-white", children: title }),
              e.jsx("p", {
                className: `text-sm ${principal ? "text-blueprint-amber" : "text-blueprint-text-dim"}`,
                children: why,
              }),
            ],
          }),
          e.jsxs("button", {
            onClick: enable,
            className: "bp-btn-primary shrink-0",
            children: [e.jsx(AddIcon, { size: 16 }), "Enable NFS Network"],
          }),
        ],
      }),
    });
  }

  const mtuNote =
    segment.mtu && segment.mtu < 9000
      ? e.jsx("p", {
          className: "text-xs text-blueprint-amber mt-2",
          children: `MTU ${segment.mtu}: the workbook uses 9000 for NFS. Make sure the physical network and the NFS array agree.`,
        })
      : null;
  const notNeeded = !needed
    ? e.jsx("p", {
        className: "text-xs text-blueprint-amber mt-2",
        children: `No cluster in this ${scope} uses NFS, so this network is not required.`,
      })
    : null;

  return e.jsxs("div", {
    className: "border border-blueprint-border rounded-lg p-5 bg-blueprint-bg-lighter",
    "data-testid": "nfs-network-card",
    children: [
      e.jsxs("div", {
        className: "flex items-center justify-between mb-4",
        children: [
          e.jsxs("div", {
            children: [
              e.jsx("h3", { className: "font-semibold text-blueprint-white", children: title }),
              e.jsx("p", {
                className: "text-sm text-blueprint-text-dim",
                children: "VMkernel network for NFS datastore traffic (VLAN, MTU, gateway, IP range per host)",
              }),
            ],
          }),
          e.jsx("button", {
            onClick: remove,
            className: "p-2 text-blueprint-text-dim hover:text-blueprint-amber transition-colors",
            title: "Remove NFS Network",
            children: e.jsx(RemoveIcon, { size: 20 }),
          }),
        ],
      }),
      e.jsx(Grid, { segment, onChange: update, networkType: "nfs" }),
      e.jsxs("div", {
        className: "grid grid-cols-1 md:grid-cols-2 gap-4 mt-4",
        children: [
          e.jsxs("div", {
            children: [
              e.jsx("label", { className: LABEL, children: "Distributed PortGroup Name" }),
              e.jsx("input", {
                type: "text",
                value: segment.portGroupName || "",
                placeholder: portGroupHint || "cl01-vds01-pg-nfs",
                onChange: (ev) => update({ portGroupName: ev.target.value }),
                className: "bp-input w-full",
                "data-testid": "nfs-portgroup",
              }),
            ],
          }),
          e.jsxs("label", {
            className: "flex items-center gap-2 text-sm text-blueprint-text-secondary cursor-pointer md:mt-6",
            children: [
              e.jsx("input", {
                type: "checkbox",
                checked: segment.bindToVmknic !== false,
                onChange: (ev) => update({ bindToVmknic: ev.target.checked }),
                className: "rounded-sm border-blueprint-border text-blueprint-cyan focus:ring-blueprint-cyan",
                "data-testid": "nfs-bind-vmknic",
              }),
              "Bind NFS datastore to the NFS VMkernel adapter (vmknic)",
            ],
          }),
        ],
      }),
      mtuNote,
      notNeeded,
    ],
  });
}

// ---------- validation ---------------------------------------------------------------------

/** Extra validation findings, appended to the app's storage checks. `t` is the design/instance. */
function storageNetworkIssues(t) {
  const out = [];
  if (!t || !t.managementDomain) return out;
  const mgmt = t.managementDomain;
  const nc = t.networkConfig || {};

  if (usesNfs(mgmt)) {
    const principal = principalNfs(mgmt);
    const seg = nc.nfs;
    const link = { path: "/network", label: "Network Config" };
    if (!seg) {
      out.push({
        id: "nfs-network-missing-mgmt",
        severity: principal ? "error" : "warning",
        category: "storage",
        message: principal
          ? "Management domain uses NFS as principal storage but no NFS network is configured (VLAN, MTU, gateway, IP range)"
          : "Management domain mounts NFS datastores but no NFS network is configured",
        link,
      });
    } else {
      const gaps = nfsSegmentGaps(seg);
      if (gaps.length) {
        out.push({
          id: "nfs-network-incomplete-mgmt",
          severity: principal ? "error" : "warning",
          category: "storage",
          message: `Management NFS network is missing: ${gaps.join(", ")}`,
          link,
        });
      }
      const size = rangeSize(seg.ipPoolStart, seg.ipPoolEnd);
      const hosts = hostCountOf(mgmt);
      if (size !== null && size < hosts) {
        out.push({
          id: "nfs-network-pool-too-small-mgmt",
          severity: "error",
          category: "storage",
          message: `Management NFS IP range has ${size} addresses but the domain has ${hosts} hosts (one NFS VMkernel IP per host)`,
          link,
        });
      }
    }
  }

  for (const wd of t.workloadDomains || []) {
    if (!usesNfs(wd)) continue;
    const seg = wd.networkConfig && wd.networkConfig.nfs;
    const link = { path: "/wld-network", label: "WLD Network" };
    if (!seg) {
      out.push({
        id: `nfs-network-missing-wd-${wd.id}`,
        severity: "warning",
        category: "storage",
        message: `WD: ${wd.name} uses NFS but has no NFS network (needed for the network pool when commissioning hosts)`,
        link,
      });
    } else {
      const gaps = nfsSegmentGaps(seg);
      if (gaps.length)
        out.push({
          id: `nfs-network-incomplete-wd-${wd.id}`,
          severity: "warning",
          category: "storage",
          message: `WD: ${wd.name} NFS network is missing: ${gaps.join(", ")}`,
          link,
        });
      const size = rangeSize(seg.ipPoolStart, seg.ipPoolEnd);
      const hosts = hostCountOf(wd);
      if (size !== null && size < hosts)
        out.push({
          id: `nfs-network-pool-too-small-wd-${wd.id}`,
          severity: "error",
          category: "storage",
          message: `WD: ${wd.name} NFS IP range has ${size} addresses but the domain has ${hosts} hosts`,
          link,
        });
    }
  }
  return out;
}

// ---------- bring-up JSON (VCF Installer) ------------------------------------------------------
// Shapes follow the VCF Installer spec for NFS principal storage:
//   datastoreSpec.nfsDatastoreSpec { datastoreName, nasVolume { serverName[], path, readOnly, enableBindToVmknic } }
//   networkSpecs[] entry with networkType "NFS", and "NFS" in dvsSpecs[].networks.

function bringupDatastoreSpec(storage, prefix, design, fallback) {
  if (!storage || storage.type !== "nfs") return fallback(storage, prefix);
  const seg = design && design.networkConfig && design.networkConfig.nfs;
  const servers = String(storage.nfsServer || "")
    .split(/[,\s]+/)
    .filter(Boolean);
  return {
    nfsDatastoreSpec: {
      datastoreName: datastoreName(storage, `${prefix}-cl01`),
      nasVolume: {
        serverName: servers,
        path: storage.nfsExportPath || "",
        readOnly: false,
        enableBindToVmknic: !!seg && seg.bindToVmknic !== false,
      },
    },
  };
}

// ---------- management domain minimum host count -------------------------------------------

// VCF 9.1 with the simple deployment model (single-node VCF Management Services) allows a smaller
// management domain: 2 hosts on NFS or FC, 3 on vSAN. HA and VCF 9.0 need 4. Lab Mode allows 2.
// Workbook: Prerequisite Checklist row 8. The validation rule sddc-min-mgmt-hosts, the host count
// field on the Domains page and the wizard check HC-07 all use this.
function mgmtMinHosts({ version, deploymentModel, labMode, domain }) {
  const is91 = String(version || "").startsWith("9.1");
  const type = clusterStorage(domain, clustersOf(domain)[0]).type;
  const vsan = type === "vsan-osa" || type === "vsan-esa";
  if (labMode) return { min: 2, hint: "Minimum 2 hosts (Lab Mode override)" };
  if (is91 && deploymentModel === "simple") {
    return vsan
      ? { min: 3, hint: "Minimum 3 hosts with vSAN (VCF 9.1 simple deployment model)" }
      : { min: 2, hint: "Minimum 2 hosts with NFS or FC (VCF 9.1 simple deployment model)" };
  }
  return {
    min: 4,
    hint: is91
      ? "Minimum 4 hosts. The simple deployment model allows 2 (NFS/FC) or 3 (vSAN)"
      : "Minimum 4 hosts required",
  };
}

// ---------- consolidated architecture ------------------------------------------------------
// "Consolidated" = management and workloads share the management domain (same vCenter, NSX
// Manager and clusters). Workbook: Prerequisite Checklist row 8 (2 hosts NFS/FC, 3 vSAN in the
// simple model, 4 for HA) and Configure Management Domain rows 88-272 (NSX Edge cluster, VPC
// and Supervisor configured on the management domain).

/** The design or the active fleet instance, the same rule the app's store uses. */
function activeView() {
  const st = api.store && api.store.getState();
  if (!st) return null;
  const id = st.activeInstanceId;
  const d = st.design;
  if (!id || id === "current") return d;
  return ((d.fleetConfig && d.fleetConfig.vcfInstances) || []).find((i) => i.id === id) || d;
}

const isConsolidatedDomain = (dom) => !!dom && dom.architecture === "consolidated";
const isConsolidated = (view) => !!view && isConsolidatedDomain(view.managementDomain);

function setArchitecture(arch) {
  api.store.getState().updateActiveInstanceManagementDomain({ architecture: arch });
}

const PILL =
  "text-xs font-medium px-2 py-0.5 rounded-full bg-blueprint-cyan/15 text-blueprint-cyan border border-blueprint-cyan/30";

/** Heading text of the management domain card. */
function mgmtTitle({ jsx: e, domain }) {
  if (!isConsolidatedDomain(domain)) return "Management Domain";
  return e.jsxs("span", {
    className: "flex items-center gap-2",
    "data-testid": "consolidated-title",
    children: ["Consolidated Domain", e.jsx("span", { className: PILL, children: "Management + Workload" })],
  });
}

/** Standard / Consolidated segmented switch in the management domain header. */
function architectureToggle({ jsx: e, domain }) {
  const current = isConsolidatedDomain(domain) ? "consolidated" : "standard";
  const btn = (value, label, title) =>
    e.jsx(
      "button",
      {
        type: "button",
        title,
        onClick: () => current !== value && setArchitecture(value),
        "data-testid": `arch-${value}`,
        "aria-pressed": current === value,
        className: `px-3 py-1 text-xs font-medium transition-colors ${current === value ? "bg-blueprint-cyan text-blueprint-bg" : "text-blueprint-text-secondary hover:text-blueprint-white"}`,
        children: label,
      },
      value,
    );
  return e.jsxs("div", {
    className: "flex items-center rounded-lg border border-blueprint-border overflow-hidden",
    role: "group",
    "aria-label": "Architecture model",
    children: [
      btn("standard", "Standard", "Dedicated management domain; workloads run in workload domains"),
      btn("consolidated", "Consolidated", "Management and workloads share this domain"),
    ],
  });
}

/** Explanation under the header when the domain is consolidated. */
function consolidatedBanner({ jsx: e, domain }) {
  if (!isConsolidatedDomain(domain)) return null;
  const storage = firstClusterStorage(domain).type || "";
  const minHosts = storage.startsWith("vsan") ? 3 : 2;
  const items = [
    "One vCenter, one NSX Manager and the same clusters serve both management appliances and workloads.",
    "Protect the management appliances with a resource pool (high shares and a reservation) and put workloads in their own pool. See the generated design decisions.",
    "Workload networks go on the Network page (VM networks) or as NSX VPCs on the VPC Networking page. An NSX Edge cluster is configured on this domain.",
    "Running vSphere Supervisor / VKS? Enable it on a cluster below.",
    `Minimum hosts: ${minHosts} with the simple deployment model (${storage.startsWith("vsan") ? "vSAN" : "NFS/FC"}), 4 for high availability. Size for management plus workloads with N+1.`,
  ];
  return e.jsxs("div", {
    className: "mb-4 p-3 bg-blueprint-cyan/10 border border-blueprint-cyan/30 rounded-lg text-sm",
    "data-testid": "consolidated-banner",
    children: [
      e.jsx("p", {
        className: "text-blueprint-cyan font-medium mb-1",
        children: "Consolidated architecture: management and workloads share this domain",
      }),
      e.jsx("ul", {
        className: "list-disc pl-5 space-y-0.5 text-blueprint-text-secondary",
        children: items.map((t, i) => e.jsx("li", { children: t }, i)),
      }),
    ],
  });
}

/** Replaces the Workload Domains empty state in a consolidated design, or notes that WLDs extend it. */
function consolidatedWldNotice({ jsx: e, view }) {
  if (!isConsolidated(view)) return null;
  const n = (view.workloadDomains || []).length;
  const toStandard = e.jsx("button", {
    type: "button",
    onClick: () => setArchitecture("standard"),
    className: "text-blueprint-cyan hover:text-blueprint-white transition-colors text-sm",
    children: "Switch to Standard architecture",
  });
  if (n === 0) {
    return e.jsxs("div", {
      className: "bg-blueprint-bg-card rounded-xl border-2 border-dashed border-blueprint-border p-8 text-center",
      "data-testid": "consolidated-wld-notice",
      children: [
        e.jsx("p", {
          className: "text-blueprint-text-secondary mb-1",
          children: "No VI workload domains yet",
        }),
        e.jsx("p", {
          className: "text-blueprint-text-dim text-sm mb-4",
          children:
            "Workloads run in the Consolidated Domain above. Add clusters there for more capacity, or add a VI workload domain when you need separate lifecycle, isolation or scale.",
        }),
        e.jsx("button", {
          type: "button",
          onClick: () => api.store.getState().addActiveInstanceWorkloadDomain(),
          className: "text-blueprint-cyan hover:text-blueprint-white transition-colors text-sm",
          children: "Add VI workload domain",
        }),
      ],
    });
  }
  return e.jsxs("div", {
    className: "mb-4 p-3 bg-blueprint-cyan/10 border border-blueprint-cyan/30 rounded-lg text-sm",
    "data-testid": "consolidated-wld-info",
    children: [
      e.jsx("p", {
        className: "text-blueprint-cyan font-medium",
        children: `Consolidated management domain with ${n} VI workload domain${n === 1 ? "" : "s"}`,
      }),
      e.jsx("p", {
        className: "text-blueprint-text-secondary mt-1 mb-2",
        children:
          "This is the normal way a consolidated design grows: workloads can stay in the management domain or move to the workload domains below. Switch to Standard when no workloads remain in the management domain.",
      }),
      toStandard,
    ],
  });
}

/** Domains listed on the VKS page: the consolidated management domain counts as a workload domain. */
function vksDomains(view) {
  const wlds = (view && view.workloadDomains) || [];
  if (!isConsolidated(view)) return wlds;
  const m = view.managementDomain;
  return [{ ...m, id: "management", name: "Consolidated Domain (Management + Workload)" }, ...wlds];
}

/*
 * Capacity model for the consolidated card, after the workbook tab Management Domain Sizing:
 * CPU and RAM on N-1 hosts, with CPU and memory oversubscription for the management VMs
 * (sizing_cpu_oversubscription and sizing_ram_oversubscription, 1:1 in the workbook example; its
 * guidance calls 2:1 enough for most management domains). Storage: the app's usable capacity
 * already takes off the vSAN protection policy and slack (30 % ESA, 25 % OSA), which stands for the
 * workbook's host rebuild and operations reserve. The demand adds swap files (the VMs' RAM, rows
 * R16-R17) and the estimated growth (sizing_estimated_growth, 10 %), as the workbook does.
 * Stored on managementDomain.consolidatedCapacity.
 */
const CAPACITY_DEFAULTS = { mgmtCpuRatio: 1, mgmtRamRatio: 1, workloadCpuRatio: 4, storageGrowthPct: 10 };
const CAPACITY_LIMITS = {
  mgmtCpuRatio: [1, 10],
  mgmtRamRatio: [1, 4],
  workloadCpuRatio: [1, 20],
  storageGrowthPct: [0, 100],
};

function capacitySettings(domain) {
  const c = (domain && domain.consolidatedCapacity) || {};
  const out = {};
  for (const [k, d] of Object.entries(CAPACITY_DEFAULTS)) {
    const v = Number(c[k]);
    const [lo, hi] = CAPACITY_LIMITS[k];
    out[k] = Number.isFinite(v) && c[k] !== "" && c[k] !== undefined ? Math.min(hi, Math.max(lo, v)) : d;
  }
  return out;
}

function setCapacity(key, value) {
  const v = activeView();
  const cur = (v && v.managementDomain && v.managementDomain.consolidatedCapacity) || {};
  api.store.getState().updateActiveInstanceManagementDomain({ consolidatedCapacity: { ...cur, [key]: value } });
}

/** Workload capacity left in a consolidated management domain, from the sizing result. */
function consolidatedCapacity(sizing, domain) {
  const set = capacitySettings(domain);
  const m = sizing.managementDomain || {};
  const hosts = m.totalHosts || 0;
  const keep = hosts > 1 ? (hosts - 1) / hosts : 0; // N+1: survive one host failure
  const cores = (m.totalCpu || 0) * keep;
  const ram = (m.totalRamGB || 0) * keep;
  const demand = ["appliances", "managementVMs"].reduce(
    (a, k) => ({
      vcpu: a.vcpu + ((sizing[k] && sizing[k].vcpu) || 0),
      ramGB: a.ramGB + ((sizing[k] && sizing[k].ramGB) || 0),
      storageGB: a.storageGB + ((sizing[k] && sizing[k].storageGB) || 0),
    }),
    { vcpu: 0, ramGB: 0, storageGB: 0 },
  );
  const mgmtCores = demand.vcpu / set.mgmtCpuRatio;
  const mgmtRam = demand.ramGB / set.mgmtRamRatio;
  const freeCores = Math.floor(cores - mgmtCores);
  return {
    set,
    hosts,
    cores,
    ram,
    demand,
    mgmtCores,
    mgmtRam,
    freeCores,
    workloadVcpu: Math.max(0, freeCores * set.workloadCpuRatio),
    freeRam: Math.floor(ram - mgmtRam),
    // VM disks plus swap files (RAM), plus estimated growth.
    storageDemandTB: ((demand.storageGB + demand.ramGB) * (1 + set.storageGrowthPct / 100)) / 1024,
    freeTB: (m.totalStorageTB || 0) - ((demand.storageGB + demand.ramGB) * (1 + set.storageGrowthPct / 100)) / 1024,
    totalTB: m.totalStorageTB || 0,
  };
}

/** "Capacity left for workloads" card on the Sizing page for consolidated designs. */
function consolidatedCapacityCard({ jsx: e, sizing }) {
  const view = activeView();
  if (!sizing || !isConsolidated(view)) return null;
  const c = consolidatedCapacity(sizing, view.managementDomain);
  const stored = (view.managementDomain && view.managementDomain.consolidatedCapacity) || {};
  const tone = (free, total) =>
    free <= 0 ? "text-red-400" : free < total * 0.2 ? "text-blueprint-amber" : "text-blueprint-white";
  const stat = (label, value, sub, cls) =>
    e.jsxs(
      "div",
      {
        className: "bp-stat-card p-4",
        children: [
          e.jsx("p", { className: "text-blueprint-text-secondary text-sm", children: label }),
          e.jsx("p", { className: `text-2xl font-bold bp-mono ${cls}`, children: value }),
          e.jsx("p", { className: "text-xs text-blueprint-text-dim mt-1", children: sub }),
        ],
      },
      label,
    );
  const field = (key, label, suffix) =>
    e.jsxs(
      "label",
      {
        className: "block text-xs text-blueprint-text-secondary",
        children: [
          label,
          e.jsxs("span", {
            className: "flex items-center gap-1 mt-1",
            children: [
              e.jsx("input", {
                type: "number",
                min: CAPACITY_LIMITS[key][0],
                max: CAPACITY_LIMITS[key][1],
                step: key === "storageGrowthPct" ? 5 : 0.5,
                value: stored[key] ?? CAPACITY_DEFAULTS[key],
                onChange: (ev) => setCapacity(key, ev.target.value === "" ? "" : Number(ev.target.value)),
                "data-testid": `capacity-${key}`,
                className: "bp-input w-20 text-sm",
              }),
              e.jsx("span", { className: "text-blueprint-text-dim", children: suffix }),
            ],
          }),
        ],
      },
      key,
    );
  const s = c.set;
  return e.jsxs("div", {
    className: "bp-card p-6 mb-6",
    "data-testid": "consolidated-capacity",
    children: [
      e.jsx("h2", {
        className: "text-xl font-semibold mb-1 text-blueprint-white",
        children: "Capacity left for workloads (consolidated)",
      }),
      e.jsx("p", {
        className: "text-sm text-blueprint-text-dim mb-4",
        children: `Management domain after N+1 (${c.hosts > 1 ? `${c.hosts - 1} of ${c.hosts} hosts` : "needs at least 2 hosts"}), minus management VMs and appliances (${c.demand.vcpu} vCPU at ${s.mgmtCpuRatio}:1 = ${Math.ceil(c.mgmtCores)} cores, ${c.demand.ramGB} GB RAM at ${s.mgmtRamRatio}:1, ${c.storageDemandTB.toFixed(1)} TB storage with swap files and ${s.storageGrowthPct} % growth).`,
      }),
      e.jsx("div", {
        className: "flex flex-wrap gap-6 mb-4",
        children: [
          field("mgmtCpuRatio", "Management CPU oversubscription", ": 1"),
          field("mgmtRamRatio", "Management memory oversubscription", ": 1"),
          field("workloadCpuRatio", "Workload vCPU per core", ": 1"),
          field("storageGrowthPct", "Storage growth", "%"),
        ],
      }),
      e.jsx("div", {
        className: "grid grid-cols-1 md:grid-cols-4 gap-4",
        children: [
          stat(
            "Physical cores",
            c.freeCores.toLocaleString(),
            `of ${Math.floor(c.cores)} after N+1`,
            tone(c.freeCores, c.cores),
          ),
          stat(
            `Workload vCPU at ${s.workloadCpuRatio}:1`,
            c.workloadVcpu.toLocaleString(),
            "planning ratio, adjust to your policy",
            tone(c.freeCores, c.cores),
          ),
          stat(
            "RAM",
            `${c.freeRam.toLocaleString()} GB`,
            `of ${Math.floor(c.ram).toLocaleString()} GB after N+1`,
            tone(c.freeRam, c.ram),
          ),
          stat(
            "Storage",
            `${c.freeTB.toFixed(1)} TB`,
            "usable (after vSAN policy and slack), after management VMs",
            tone(c.freeTB, c.totalTB),
          ),
        ],
      }),
      e.jsx("p", {
        className: "text-xs text-blueprint-text-dim mt-3",
        children:
          "Management oversubscription defaults to 1:1, as in the workbook tab Management Domain Sizing. Its guidance calls 2:1 enough for most management domains: monitor and add hosts if management performance suffers. Usable storage already excludes the vSAN protection policy and slack (the workbook's rebuild and operations reserve).",
      }),
    ],
  });
}

/** Extra design decisions for consolidated designs (appended after the architecture decision). */
function consolidatedDecisions(mgmt) {
  if (!isConsolidatedDomain(mgmt)) return [];
  return [
    {
      category: "compute",
      decision: "Separate management and workload capacity in the consolidated cluster with vSphere resource pools",
      rationale:
        "Management appliances (vCenter, NSX Manager, SDDC Manager, VCF Operations, VCF Automation) share hosts with workloads. A management resource pool with high shares and a CPU/memory reservation that matches the management footprint protects the control plane under contention, while workloads run in their own pool.",
      implications:
        "Reservations must be updated when appliances are added or resized. Do not place workload VMs at the cluster root next to the resource pools, since siblings with different share levels give unpredictable results.",
      decisionType: "Recommendation",
    },
    {
      category: "network",
      decision: "Connect workloads through NSX in the management domain (VPCs or segments on an NSX Edge cluster)",
      rationale:
        "In a consolidated design there is no workload domain NSX instance. Workload networking is built on the management domain NSX Manager with an NSX Edge cluster, as in the workbook tab Configure Management Domain (NSX Edge cluster, VPC configuration).",
      implications:
        "Edge sizing and uplink/BGP design must cover workload north-south traffic as well as management. Plan the move to dedicated workload domains if workload networking outgrows the shared Edge cluster.",
      decisionType: "Recommendation",
    },
  ];
}

/** Extra validation findings for consolidated designs. */
function consolidatedIssues(t) {
  const out = [];
  if (!isConsolidated(t)) return out;
  const n = (t.workloadDomains || []).length;
  if (n > 0) {
    out.push({
      id: "consolidated-with-workload-domains",
      severity: "info",
      category: "architecture",
      message: `The consolidated management domain has ${n} VI workload domain${n === 1 ? "" : "s"}. That is supported: workloads can run in both. Switch to Standard when the management domain no longer runs workloads, so the sizing and the bring-up treat it as management only.`,
      link: { path: "/domains", label: "Domain Config" },
    });
  }
  return out;
}

// ---------- exports ------------------------------------------------------------------------

function excelExtraSegments(design) {
  const nc = (design && design.networkConfig) || {};
  return nc.nfs ? [{ name: "NFS", segment: nc.nfs }] : [];
}

const api = {
  store: null, // the design store, set in main.jsx
  activeView,
  isConsolidated,
  mgmtMinHosts,
  isConsolidatedDomain,
  setArchitecture,
  mgmtTitle,
  architectureToggle,
  consolidatedBanner,
  consolidatedWldNotice,
  vksDomains,
  consolidatedCapacityCard,
  consolidatedCapacity,
  consolidatedDecisions,
  validationIssues: (t) => [
    ...storageNetworkIssues(t),
    ...consolidatedIssues(t),
    ...vdsIssues(t),
    ...((t && t.workloadDomains) || []).flatMap((w) => (w.vdsLayout ? vdsIssues(wldAsDesign(w), { wld: w }) : [])),
    ...vcfServicesIssues(t),
    ...datastoreNameIssues(t, {
      mgmtPrefix: (d) => wldPrefix({ clusters: d.managementDomain.clusters, name: d.name || "sddc-m01" }),
      wldPrefix,
    }),
  ],
  datastoreName,
  defaultDatastoreName,
  /** Placeholder for the datastore name field: the name the exports write when it is left empty. */
  datastorePlaceholder: (dom, ci, storage) => {
    const d = defaultDatastoreName(storage, `${wldPrefix(dom || {})}-cl${String(ci + 1).padStart(2, "0")}`);
    return d ? `Auto: ${d}` : "";
  },
  clusterStorage,
  principalNfs,
  usesNfs,
  usesVsan,
  rangeSize,
  NFS_DEFAULTS,
  nfsCard,
  storageNetworkIssues,
  bringupDatastoreSpec,
  excelExtraSegments,
};
export const vcfx = api;
