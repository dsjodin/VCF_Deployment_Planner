import { vcfx } from "../vcfx/runtime.js";
import { aF as x, b as I, k as D } from "../main.jsx";
import { g as O } from "./clusterStorage.jsx";
import "../vendor/reactflow.js";
import "../vendor/icons.js";
import "../vendor/cjs-helpers.js";
const R = "198.18.0.0/15";
const L = "240.0.0.0/15";
const _ = "<--ENTER-ESX-THUMBPRINT-HERE-->";
const F = "<--ENTER-ESX-PASSWORD-HERE-->";
const V = {
  9.1: "9.1.0.0",
  "9.1.1": "9.1.1.0",
};
const C = ["uplink1", "uplink2"];
const q = "loadbalance_loadbased";
function v(e, n) {
  const t = e
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
  if (t.length > 0) {
    return t;
  } else {
    return n;
  }
}
function u(e, n, t) {
  const o = (e ?? "").trim().toLowerCase();
  if (o.length > 0 && o.includes(".")) {
    return o;
  } else {
    return `${o.length > 0 ? v(o, n) : n}.${t}`;
  }
}
function S(e) {
  if (!e) {
    return false;
  }
  const n = /^(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})$/.exec(e.trim());
  return !!n && n.slice(1).every((t) => Number(t) <= 255);
}
function $(e, n) {
  return `${e.replace(/\/\d+$/, "").replace(/\.\d+$/, "")}.${n}`;
}
function H(e) {
  const n = D(e.networkConfig).trim().toLowerCase();
  if (n.includes(".")) {
    return n.replace(/^\.+|\.+$/g, "");
  } else {
    return `${v(n, "vcf")}.local`;
  }
}
function z(e) {
  const n = e.managementDomain.clusters[0];
  if (n != null && n.name) {
    const t = n.name.replace(/[-_]?(cl|cluster)[-_]?\d*$/i, "");
    const o = v(t, "");
    if (o.length > 0) {
      return o;
    }
  }
  return v(e.name, "sddc-m01");
}
function B(e, n) {
  const t = e.networkConfig.dns;
  const o = [t.primary, t.secondary].filter(S).slice(0, 2);
  if (o.length === 0) {
    o.push($(e.networkConfig.management.subnet, 4));
  }
  return {
    nameservers: o,
    subdomain: n,
  };
}
function U(e) {
  const n = (e.networkConfig.ntp.servers ?? [])
    .map((t) => t.trim())
    .filter((t) => t.length > 0)
    .slice(0, 2);
  if (n.length === 0) {
    n.push($(e.networkConfig.management.subnet, 4));
  }
  return n;
}
function G(e, n, t) {
  var i;
  var p;
  const r =
    (p = (i = e.managementDomain.applianceIPs) == null ? undefined : i.vCenterServer) == null ? undefined : p.hostname;
  return {
    vcenterHostname: u(r, `${n}-vc01`, t),
    vmSize: "small",
    useExistingDeployment: false,
    ssoDomain: "vsphere.local",
    storageSize: "lstorage",
  };
}
function J(e, n) {
  const t = e.type === "vsan-esa";
  const o = {
    datastoreName: `${n}-cl01-ds-vsan01`,
    esaConfig: {
      enabled: t,
    },
  };
  if (!t) {
    o.vsanDedup = true;
    o.failuresToTolerate = Math.trunc(e.ftt ?? 1);
  }
  return {
    vsanSpec: o,
  };
}
function K(e, n, t) {
  var d;
  var g;
  var E;
  var A;
  var w;
  var h;
  const o = e.managementDomain;
  const r = e.networkConfig.nsxOverlay;
  const s = (d = o.applianceIPs) == null ? undefined : d.nsxManager;
  const p =
    (((g = s == null ? undefined : s.nodes) == null ? undefined : g.length) ??
      ((A = (E = e.managementVMRequirements) == null ? undefined : E.nsxManagers) == null
        ? undefined
        : A.clusterSize) ??
      3) >= 3
      ? 3
      : 1;
  const l = ["a", "b", "c"];
  const c = Array.from(
    {
      length: p,
    },
    (M, N) => {
      var y;
      var T;
      return {
        hostname: u(
          (T = (y = s == null ? undefined : s.nodes) == null ? undefined : y[N]) == null ? undefined : T.hostname,
          `${n}-nsx01${l[N]}`,
          t,
        ),
      };
    },
  );
  const m = (
    ((h = (w = e.managementVMRequirements) == null ? undefined : w.nsxManagers) == null ? undefined : h.formFactor) ??
    "medium"
  ).toLowerCase();
  const a =
    S(r.ipPoolStart) && S(r.ipPoolEnd)
      ? {
          name: `${n}-cl01-tep01`,
          description: "ESX Host Overlay TEP IP Pool",
          subnets: [
            {
              cidr: r.subnet,
              gateway: r.gateway,
              ipAddressPoolRanges: [
                {
                  start: r.ipPoolStart,
                  end: r.ipPoolEnd,
                },
              ],
            },
          ],
        }
      : null;
  return {
    nsxtManagerSize: m,
    nsxtManagers: c,
    vipFqdn: u(s == null ? undefined : s.vipHostname, `${n}-nsx01`, t),
    useExistingDeployment: false,
    skipNsxOverlayOverManagementNetwork: true,
    transportVlanId: Math.trunc(r.vlanId ?? 0),
    ipAddressPoolSpec: a,
  };
}
function X(e) {
  const n = e.operationsAndAutomation;
  return n.deploymentModel !== "exclude" && n.vcfOperations.mode !== "exclude";
}
function P(e) {
  const n = e.operationsAndAutomation;
  return n.deploymentModel === "deploy-ha" || n.vcfOperations.mode === "ha";
}
function j(e, n, t) {
  var m;
  const o = e.managementDomain;
  const r = P(o);
  const s = (m = o.applianceIPs) == null ? undefined : m.vcfOperations;
  const i = r ? ["master", "replica", "data"] : ["master"];
  const p = ["a", "b", "c"];
  const c = {
    nodes: i.map((f, a) => {
      var d;
      var g;
      return {
        hostname: u(
          (g = (d = s == null ? undefined : s.nodes) == null ? undefined : d[a]) == null ? undefined : g.hostname,
          `${n}-ops01${p[a]}`,
          t,
        ),
        type: f,
      };
    }),
    applianceSize: (o.operationsAndAutomation.vcfOperations.sizing ?? "medium").toLowerCase(),
    useExistingDeployment: false,
  };
  if (r) {
    c.loadBalancerFqdn = u(s == null ? undefined : s.vipHostname, `${n}-ops01`, t);
  }
  return c;
}
function W(e, n, t) {
  var s;
  const o = e.managementDomain;
  const r = (s = o.applianceIPs) == null ? undefined : s.vcfOperationsCollector;
  return {
    hostname: u(r == null ? undefined : r.hostname, `${n}-opscp01`, t),
    useExistingDeployment: false,
    applianceSize: (o.operationsAndAutomation.vcfOperationsCollector.sizing ?? "small").toLowerCase(),
  };
}
function Y(e, n, t, o) {
  var c;
  var m;
  var f;
  const r = e.managementDomain;
  const s = (c = r.applianceIPs) == null ? undefined : c.vcfAutomation;
  const i = `${n}-auto01`;
  const p = ((s == null ? undefined : s.nodes) ?? []).map((a) => a.ipAddress).filter(S);
  const l =
    p.length >= 5
      ? p.slice(0, 5)
      : Array.from(
          {
            length: 5,
          },
          (a, d) => $(e.networkConfig.management.subnet, 50 + d),
        );
  return {
    hostname: u(
      (s == null ? undefined : s.vipHostname) ??
        ((f = (m = s == null ? undefined : s.nodes) == null ? undefined : m[0]) == null ? undefined : f.hostname),
      i,
      t,
    ),
    nodePrefix: i,
    platformFqdn: o,
    useExistingDeployment: false,
    ipPool: l,
    internalClusterCidr: L,
    size: (r.operationsAndAutomation.vcfAutomation.sizing ?? "medium").toLowerCase(),
  };
}
function Z(e, n, t, o, r) {
  var c;
  const s = e.managementDomain;
  const i = (c = s.applianceIPs) == null ? undefined : c.vcfManagementServices;
  const p = P(s) ? "medium" : "small";
  const l = ((i == null ? undefined : i.fleetFqdn) ?? "").includes(".")
    ? i.fleetFqdn.toLowerCase()
    : `${n}-vspfc01.${t}`;
  return {
    platformFqdn: o,
    instanceFqdn: r,
    fleetFqdn: l,
    size: p,
    internalClusterCidrIpv4: R,
    ipv4Pool: {
      ipRange: {
        startIpAddress: $(e.networkConfig.management.subnet, 80),
        endIpAddress: $(e.networkConfig.management.subnet, 89),
      },
    },
  };
}
function Q(e, n, t) {
  const o = e.managementDomain.clusters[0];
  const r = (o == null ? undefined : o.hosts) ?? [];
  const s = Math.max((o == null ? undefined : o.hostCount) ?? r.length ?? 4, 4);
  const i = [];
  for (let p = 0; p < s; p++) {
    const l = r[p];
    const c = String(p + 1).padStart(2, "0");
    i.push({
      hostname: u(l == null ? undefined : l.hostname, `${n}-esx${c}`, t),
      credentials: {
        username: "root",
        password: F,
      },
      sslThumbprint: _,
    });
  }
  return i;
}
function b({ networkType: e, segment: n, portGroupKey: t, includeRanges: o }) {
  const r =
    o && S(n.ipPoolStart) && S(n.ipPoolEnd)
      ? [
          {
            startIpAddress: n.ipPoolStart,
            endIpAddress: n.ipPoolEnd,
          },
        ]
      : null;
  return {
    networkType: e,
    subnet: n.subnet,
    gateway: n.gateway,
    subnetMask: null,
    includeIpAddress: null,
    includeIpAddressRanges: r,
    vlanId: Math.trunc(n.vlanId ?? 0),
    mtu: Math.trunc(n.mtu ?? 1500),
    teamingPolicy: q,
    activeUplinks: [...C],
    standbyUplinks: null,
    portGroupKey: t,
  };
}
function k(e) {
  return I(e.version) && !!e.networkConfig.applianceManagement;
}
function ee(e, n) {
  const t = e.networkConfig;
  const o = `${n}-cl01-vds01-pg`;
  const r = [
    b({
      networkType: "VM_MANAGEMENT",
      segment: t.management,
      portGroupKey: `${o}-vm-mgmt`,
      includeRanges: false,
    }),
    b({
      networkType: "MANAGEMENT",
      segment: t.management,
      portGroupKey: `${o}-mgmt`,
      includeRanges: false,
    }),
    b({
      networkType: "VMOTION",
      segment: t.vmotion,
      portGroupKey: `${o}-vmotion`,
      includeRanges: true,
    }),
    b({
      networkType: "VSAN",
      segment: t.vsan,
      portGroupKey: `${o}-vsan`,
      includeRanges: true,
    }),
  ];
  if (k(e) && t.applianceManagement) {
    r.push(
      b({
        networkType: "FLEET_MANAGEMENT",
        segment: t.applianceManagement,
        portGroupKey: `${o}-fleet-mgmt`,
        includeRanges: false,
      }),
    );
  }
  return r;
}
function ne(e, n) {
  var l;
  const t = e.managementDomain.clusters[0];
  const o = Math.max(((l = t == null ? undefined : t.hostSpec) == null ? undefined : l.nicCount) ?? 2, 2);
  const r = Math.min(o, 2);
  const s = Array.from(
    {
      length: r,
    },
    (c, m) => ({
      id: `vmnic${m}`,
      uplink: C[m],
    }),
  );
  const i = ["MANAGEMENT", "VMOTION", "VSAN", "VM_MANAGEMENT"];
  if (k(e)) {
    i.push("FLEET_MANAGEMENT");
  }
  const p = Math.max(e.networkConfig.vmotion.mtu ?? 9000, e.networkConfig.vsan.mtu ?? 9000, 9000);
  return [
    {
      dvsName: `${n}-cl01-vds01`,
      networks: i,
      mtu: p,
      vmnicsToUplinks: s,
      nsxtSwitchConfig: {
        transportZones: [
          {
            name: `overlay-tz-${n}-nsx01`,
            transportType: "OVERLAY",
          },
        ],
        hostSwitchOperationalMode: "ENS_INTERRUPT",
      },
      nsxTeamings: [
        {
          policy: "LOADBALANCE_SRCID",
          standByUplinks: [],
          activeUplinks: [...C],
        },
      ],
    },
  ];
}
function te(e) {
  var d;
  var g;
  var E;
  var A;
  var w;
  var h;
  var M;
  var N;
  var y;
  if (!I(e.version)) {
    throw new Error(`Day-0 bringup JSON export is gated to 9.1 designs; received version "${e.version}".`);
  }
  const n = e.managementDomain;
  const t = z(e);
  const o = H(e);
  const r = V[e.version] ?? e.version;
  const i = ((d = e.fleetConfig) == null ? undefined : d.deploymentType) === "existing-fleet" ? "VCF_EXTEND" : "VCF";
  const p = X(n);
  const l = n.operationsAndAutomation.vcfAutomation.mode === "exclude";
  const c = (g = n.applianceIPs) == null ? undefined : g.vcfManagementServices;
  const m = ((c == null ? undefined : c.runtimeFqdn) ?? "").includes(".")
    ? c.runtimeFqdn.toLowerCase()
    : `${t}-vsp01.${o}`;
  const f = ((c == null ? undefined : c.instanceFqdn) ?? "").includes(".")
    ? c.instanceFqdn.toLowerCase()
    : `${t}-vspic01.${o}`;
  const a = {};
  a.sddcId = `${t}`;
  a.vcfInstanceName = v(e.name, `${t}-vcf01`);
  a.workflowType = i;
  a.version = r;
  a.ceipEnabled = "True";
  a.managementPoolName = `${t}-np01`;
  a.dnsSpec = B(e, o);
  a.ntpServers = U(e);
  a.vcenterSpec = G(e, t, o);
  a.clusterSpec = {
    clusterName: ((E = n.clusters[0]) == null ? undefined : E.name) ?? `${t}-cl01`,
    datacenterName: `${t}-dc01`,
  };
  a.datastoreSpec = vcfx.bringupDatastoreSpec(O(n.clusters[0], n.storageType), t, e, J);
  a.nsxtSpec = K(e, t, o);
  if (p) {
    a.vcfOperationsSpec = j(e, t, o);
    a.vcfOperationsCollectorSpec = W(e, t, o);
    if (!l) {
      a.vcfAutomationSpec = Y(e, t, o, m);
    }
  }
  a.vspClusterSpec = Z(e, t, o, m, f);
  a.sddcLcmSpec = {
    hostname: f,
  };
  a.saltSpec = {};
  a.telemetryAcceptorSpec = {};
  a.vidbSpec = {
    hostname: u(
      (w = (A = n.applianceIPs) == null ? undefined : A.identityBroker) == null ? undefined : w.vipHostname,
      `${t}-vidb01`,
      o,
    ),
  };
  if (p) {
    a.licenseServerSpec = {
      hostname: u(
        (M = (h = n.applianceIPs) == null ? undefined : h.licenseServer) == null ? undefined : M.hostname,
        `${t}-lic01`,
        o,
      ),
    };
  }
  a.saltRaasSpec = {};
  a.fleetDepotSpec = {};
  a.hostSpecs = Q(e, t, o);
  a.networkSpecs = vcfx.bringupNetworkSpecs(e, ee(e, t), b, `${t}-cl01-vds01-pg`);
  a.dvsSpecs = vcfx.bringupDvsSpecs(e, ne(e, t));
  a.sddcManagerSpec = {
    hostname: u(
      (y = (N = n.applianceIPs) == null ? undefined : N.sddcManager) == null ? undefined : y.hostname,
      a.vcfInstanceName,
      o,
    ),
    useExistingDeployment: false,
  };
  return a;
}
function oe(e) {
  return JSON.stringify(te(e), null, 2);
}
function pe(e) {
  const n = oe(e);
  if (typeof window === "undefined" || typeof document === "undefined") {
    throw new Error("Bringup JSON export requires a browser download environment.");
  }
  const t = new Blob([n], {
    type: "application/json",
  });
  const r = `${v(e.name, "vcf-design")}-bringup-91.json`;
  try {
    x.saveAs(t, r);
  } catch (s) {
    const i = s instanceof Error ? s.message : "Unknown download error";
    throw new Error(`Bringup JSON export failed: ${i}`);
  }
}
export { pe as downloadBringupJson, te as generateBringupJson, oe as generateBringupJsonString };
