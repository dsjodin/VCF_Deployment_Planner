import { b as A } from "../main.jsx";
import { a as k, g as S, T as F } from "./getFirewallRules.jsx";
const I = [
  {
    label: "vSphere Stretched Cluster Model (mgmt/vMotion per-AZ, vSAN routing)",
    url: "https://techdocs.broadcom.com/us/en/vmware-cis/vcf/vcf-9-0-and-later/9-0/design/design-library/cluster-models/single-instance-multiple-availability-zones.html",
  },
  {
    label: "vSAN Stretched Clusters Network Design (VCF 9.1)",
    url: "https://techdocs.broadcom.com/us/en/vmware-cis/vcf/vcf-9-0-and-later/9-1/vsan-deployment-administration-and-monitoring/vsan-planning-and-deployment/working-with-virtual-san-stretched-cluster/introduction-to-stretched-clusters/vsan-stretched-clusters-networking-design.html",
  },
  {
    label: "Fleet-level components on stretched NSX overlay (RTEP, mgmt VLAN)",
    url: "https://techdocs.broadcom.com/us/en/vmware-cis/vcf/vcf-9-0-and-later/9-1/design/design-library/fleet-level-components-networking-detailed-design/fleet-level-components-on-stretched-nsx-overlay-segment-model.html",
  },
];
const R = ["base", "stretched-witness", "multi-site", "replication", "hcx", "brownfield-import"];
function x(e, t) {
  if (k(e).includes(t)) {
    return S(e).filter((s) => s.topologies.includes(t)).length;
  } else {
    return 0;
  }
}
function T(e) {
  var t;
  if ((t = e.enterpriseConfig) == null) {
    return undefined;
  } else {
    return t.stretchedCluster;
  }
}
function P(e) {
  var p;
  const t = e.fleetConfig;
  if (t == null || !t.enabled) {
    return [];
  }
  const s = t.vcfInstances ?? [];
  if (s.length > 0) {
    return s.map((h, r) => {
      var c;
      return {
        id: `peer-${h.id ?? r}`,
        kind: "peer-instance",
        label: h.name || `Peer Instance ${r + 1}`,
        sublabel: (c = t.nsxFederation) != null && c.enabled ? "NSX Federation" : "Fleet instance",
      };
    });
  } else if ((p = t.nsxFederation) != null && p.enabled) {
    return [
      {
        id: "peer-1",
        kind: "peer-instance",
        label: "Peer Region",
        sublabel: "NSX Federation",
      },
    ];
  } else {
    return [];
  }
}
function g(e) {
  var s;
  const t = (s = e == null ? undefined : e.rackInfo) == null ? undefined : s.length;
  if (t && t > 0) {
    return t;
  } else {
    return undefined;
  }
}
function L(e) {
  var f;
  var b;
  var v;
  var w;
  var y;
  const t = A(e.version ?? "");
  const s = new Set(k(e));
  const p = S(e);
  const h = (f = e.enterpriseConfig) != null && !!f.multiRackNetwork;
  const r = [];
  const c = s.has("stretched-witness") ? T(e) : undefined;
  let a;
  if (c) {
    const n = c.preferredSite;
    const i = c.secondarySite;
    const u = c.witnessHost;
    r.push({
      id: "az1",
      kind: "az",
      label: (n == null ? undefined : n.name) || "Availability Zone 1",
      sublabel: (n == null ? undefined : n.location) || "Preferred site",
      rackCount: g(n),
    });
    r.push({
      id: "az2",
      kind: "az",
      label: (i == null ? undefined : i.name) || "Availability Zone 2",
      sublabel: (i == null ? undefined : i.location) || "Secondary site",
      rackCount: g(i),
    });
    r.push({
      id: "witness",
      kind: "witness",
      label: (u == null ? undefined : u.location) || "Witness Site",
      sublabel: "vSAN witness (third site)",
    });
    a = "az1";
  } else {
    r.push({
      id: "instance-primary",
      kind: "instance",
      label: e.name || "VCF Instance",
      sublabel: "Primary instance",
    });
    a = "instance-primary";
  }
  const m = s.has("multi-site") ? P(e) : [];
  r.push(...m);
  if (s.has("replication")) {
    r.push({
      id: "recovery",
      kind: "recovery",
      label:
        ((w = (v = (b = e.siteProtection) == null ? undefined : b.recoveryPairing) == null ? undefined : v.peer) == null
          ? undefined
          : w.name) || "Recovery Site",
      sublabel:
        ((y = e.siteProtection) == null ? undefined : y.protectionType) === "srm"
          ? "SRM protected"
          : "vSphere Replication",
    });
  }
  if (s.has("brownfield-import")) {
    r.push({
      id: "installer",
      kind: "installer",
      label: "VCF Installer / Cloud Builder",
      sublabel: "Brownfield import",
    });
  }
  const o = new Set(r.map((n) => n.id));
  const C = R.map((n) => {
    const i = s.has(n);
    const u = i ? p.filter((l) => l.topologies.includes(n)) : [];
    const d = [];
    if (i) {
      switch (n) {
        case "stretched-witness": {
          if (o.has("az1") && o.has("az2")) {
            d.push({
              from: "az1",
              to: "az2",
              transport: "mixed",
              note: "AZ ↔ AZ",
            });
          }
          for (const l of ["az1", "az2"]) {
            if (o.has(l) && o.has("witness")) {
              d.push({
                from: l,
                to: "witness",
                transport: "l3-routed",
                note: "vSAN witness",
              });
            }
          }
          break;
        }
        case "multi-site": {
          for (const l of m) {
            if (o.has(a) && o.has(l.id)) {
              d.push({
                from: a,
                to: l.id,
                transport: "l3-routed",
                note: "RTEP / GM↔LM",
              });
            }
          }
          break;
        }
        case "replication": {
          if (o.has(a) && o.has("recovery")) {
            d.push({
              from: a,
              to: "recovery",
              transport: "l3-routed",
              note: "Replication",
            });
          }
          break;
        }
        case "hcx": {
          const l = o.has("recovery") ? "recovery" : m.length > 0 ? m[0].id : undefined;
          if (l && o.has(a)) {
            d.push({
              from: a,
              to: l,
              transport: "l3-routed",
              note: "HCX service mesh",
            });
          }
          break;
        }
        case "brownfield-import": {
          if (o.has("installer") && o.has(a)) {
            d.push({
              from: "installer",
              to: a,
              transport: "unspecified",
              note: "Import",
            });
          }
          break;
        }
      }
    }
    return {
      tag: n,
      label: F[n],
      active: i,
      ruleCount: u.length,
      rules: u,
      edges: d,
    };
  });
  return {
    is91: t,
    sites: r,
    flowGroups: C,
    hasRackDetail: h,
  };
}
export { R as T, I as a, L as b, x as c };
