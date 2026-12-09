const __vite__mapDeps = (
  i,
  m = __vite__mapDeps,
  d = (m.f ||= [
    "assets/draftWatermark-CCVBq7oK.js",
    "assets/vendor-docx-C2jjhcct.js",
    "assets/wordCommon-CNAQ_pH0.js",
  ]),
) => i.map((i) => d[i]);
import {
  aH as re,
  aI as xt,
  aJ as Gt,
  K as Re,
  b as X,
  ax as It,
  aF as Mt,
  aK as Pt,
  aL as Rt,
  aM as Oe,
  aa as Vt,
  ab as Ht,
  am as Bt,
  ap as Ft,
  al as $t,
  aN as Lt,
  aO as _t,
} from "../main.jsx";
import {
  P as s,
  H as h,
  W as k,
  T,
  h as z,
  i as oe,
  B as fe,
  S as he,
  j as je,
  k as Ze,
  E as Ot,
} from "../texts/docxLocalized.js";
import { c as zt } from "./nsxHelpers.jsx";
import { a as le, g as ae } from "./clusterStorage.jsx";
import {
  W as n,
  d as x,
  b as E,
  c as B,
  e as $,
  s as d,
  f as b,
  g as Z,
  h as be,
  i as F,
  j as W,
  k as Q,
  l as Ke,
  m as Ye,
  n as Qe,
  o as Je,
  p as Ut,
  q as Wt,
  r as qt,
  t as ze,
  u as Ue,
  a as L,
  v as Ve,
} from "./wordCommon.jsx";
import { S as te, a as Xt, b as U, E as et, M as jt, c as Zt, d as Kt, D as ne } from "./hldContent.jsx";
import {
  g as K,
  a as tt,
  p as ge,
  b as we,
  c as Te,
  d as Yt,
  e as Qt,
  f as Jt,
  h as en,
} from "./instanceForExport.jsx";
import { c as tn, a as nn, b as We } from "./upgradePlanExportSections.jsx";
import { c as an } from "./hcxExportSections.jsx";
import { c as on } from "./migrationPlanExportSections.jsx";
import {
  b as He,
  d as Be,
  n as Fe,
  u as nt,
  V as $e,
  s as Le,
  A as J,
  h as rn,
  g as sn,
  L as cn,
  p as ln,
  q as un,
} from "./licensing.jsx";
import "../vendor/reactflow.js";
import "../vendor/icons.js";
import "../vendor/cjs-helpers.js";
import "./getFirewallRules.jsx";
import { g as generateDesignDecisions } from "./designDecisionGenerator.jsx";
import { localizeDecisions } from "../texts/decisions.js";
import { label, setDocumentLanguage } from "../texts/documentLabels.js";
import { markLocalized } from "../texts/documentTranslate.js";
function mn(e) {
  var u;
  const t = e.networkConfig;
  const a = (u = le(e.managementDomain)) == null ? undefined : u.hostSpec;
  const o = [];
  const r = [t.management.vlanId, t.vmotion.vlanId, t.vsan.vlanId, t.nsxOverlay.vlanId];
  if (t.edgeUplink) {
    r.push(t.edgeUplink.vlanId);
  }
  if (t.edgeTep) {
    r.push(t.edgeTep.vlanId);
  }
  if (t.applianceManagement) {
    r.push(t.applianceManagement.vlanId);
  }
  o.push(`Configure trunk ports on ToR switches allowing VLANs: ${r.join(", ")}`);
  const c = [t.vmotion, t.vsan, t.nsxOverlay];
  if (t.edgeUplink) {
    c.push(t.edgeUplink);
  }
  if (t.edgeTep) {
    c.push(t.edgeTep);
  }
  const i = c.filter((m) => m.mtu === 9000).map((m) => m.name);
  if (i.length > 0) {
    o.push(`Set MTU 9216 on all ports carrying ${i.join(", ")} traffic`);
  }
  o.push("Enable LLDP on all host-facing ports");
  if (a && a.nicCount >= 2) {
    o.push("Configure port-channel/LAG for NIC redundancy");
  }
  return o;
}
function dn(e) {
  const t = mn(e);
  const a = [
    new s({
      text: "Physical Switch Prerequisites",
      heading: h.HEADING_2,
      spacing: {
        before: n.medium,
        after: n.small,
      },
    }),
    new s({
      text: "The following physical switch configurations must be completed prior to VCF deployment:",
      spacing: {
        after: n.small,
      },
    }),
  ];
  t.forEach((o) => {
    a.push(
      new s({
        text: `• ${o}`,
        spacing: {
          after: n.small,
        },
      }),
    );
  });
  return a;
}
function pn(e) {
  var c;
  var i;
  const t = e.networkConfig;
  const o =
    (((i = (c = le(e.managementDomain)) == null ? undefined : c.hostSpec) == null ? undefined : i.nicCount) ?? 0) >= 2
      ? "vmnic0 + vmnic1 (Active-Active)"
      : "vmnic0 (Active)";
  const r = [
    {
      trafficType: "Management",
      portGroup: t.management.name,
      uplinkAssignment: o,
      teamingPolicy: "Route based on originating port",
    },
    {
      trafficType: "vMotion",
      portGroup: t.vmotion.name,
      uplinkAssignment: o,
      teamingPolicy: "Route based on originating port",
    },
    {
      trafficType: "vSAN",
      portGroup: t.vsan.name,
      uplinkAssignment: o,
      teamingPolicy: "Load-Based",
    },
    {
      trafficType: "NSX Overlay",
      portGroup: t.nsxOverlay.name,
      uplinkAssignment: o,
      teamingPolicy: "Load-Based",
    },
  ];
  if (t.edgeUplink) {
    r.push({
      trafficType: "Edge Uplink",
      portGroup: t.edgeUplink.name,
      uplinkAssignment: o,
      teamingPolicy: "Route based on originating port",
    });
  }
  if (t.edgeTep) {
    r.push({
      trafficType: "Edge TEP Overlay",
      portGroup: t.edgeTep.name,
      uplinkAssignment: o,
      teamingPolicy: "Load-Based",
    });
  }
  if (t.applianceManagement) {
    r.push({
      trafficType: "Appliance Management",
      portGroup: t.applianceManagement.name,
      uplinkAssignment: o,
      teamingPolicy: "Route based on originating port",
    });
  }
  return r;
}
function fn(e) {
  const t = pn(e);
  return [
    new s({
      text: "VDS Uplink Profile",
      heading: h.HEADING_2,
      spacing: {
        before: n.medium,
        after: n.small,
      },
    }),
    new s({
      text: "The following table defines the Virtual Distributed Switch uplink configuration for each traffic type:",
      spacing: {
        after: n.small,
      },
    }),
    x({
      width: {
        size: 100,
        type: k.PERCENTAGE,
      },
      rows: [
        E(["Traffic Type", "VDS Port Group", "Uplink Assignment", "Teaming Policy"], {
          isHeader: true,
        }),
        ...t.map((o) =>
          E([o.trafficType, o.portGroup, o.uplinkAssignment, o.teamingPolicy], {
            isHeader: false,
          }),
        ),
      ],
    }),
  ];
}
function ve(e) {
  var t;
  var a;
  return (
    ((a = (t = e.enterpriseConfig) == null ? undefined : t.stretchedCluster) == null ? undefined : a.enabled) === true
  );
}
function De(e) {
  var t;
  var a;
  return (
    ((a = (t = e.enterpriseConfig) == null ? undefined : t.availabilityZones) == null ? undefined : a.enabled) === true
  );
}
function ye(e) {
  var t;
  return ((t = e.enterpriseConfig) == null ? undefined : t.multiRackNetwork) !== undefined;
}
function _e(e) {
  return ve(e) || De(e) || ye(e);
}
function Ae(e, t, a) {
  const o = t == null ? undefined : t.get(a);
  if (!o) {
    return;
  }
  const r = K(o.metadata);
  e.push(...Z(o.data, o.metadata.title, o.metadata.description, r.width, r.height));
}
function at(e, t) {
  if (!_e(e)) {
    return {
      properties: {},
      children: [],
    };
  }
  const a = e.enterpriseConfig.stretchedCluster;
  const o = e.enterpriseConfig.availabilityZones;
  const r = e.enterpriseConfig.multiRackNetwork;
  const c = [
    B("Enterprise Resilience Architecture", h.HEADING_1, true),
    new s({
      text: te.enterpriseResilience,
      spacing: {
        after: n.medium,
      },
    }),
  ];
  const i = [];
  if (a != null && a.enabled) {
    i.push("stretched vSAN clustering");
  }
  if (o != null && o.enabled) {
    i.push(`${o.zones.length} availability zones`);
  }
  if (r) {
    const m =
      r.topology === "core-agg-access"
        ? "Core/Agg/Access"
        : r.topology === "l3-leaf-spine"
          ? "L3 Leaf-Spine"
          : "L2 over L3 (VXLAN)";
    i.push(`${m} multi-rack networking`);
  }
  c.push(
    new s({
      text: `This deployment implements ${i.join(", ")} to deliver enhanced resilience and fault isolation across the infrastructure.`,
      spacing: {
        after: n.medium,
      },
    }),
  );
  if (a != null && a.enabled) {
    c.push(...hn(a, e, t));
  }
  const u = e.enterpriseConfig.faultDomains;
  if (o != null && o.enabled) {
    c.push(...gn(o, u, t));
  }
  if (u != null && u.enabled && u.domains.length > 0) {
    c.push(...wn(u));
  }
  if (r) {
    c.push(...vn(r, t));
  }
  return {
    properties: {},
    children: c,
  };
}
function hn(e, t, a) {
  var m;
  var p;
  var g;
  var w;
  var l;
  var f;
  const o = [
    b(n.medium),
    new s({
      text: "Stretched vSAN Cluster",
      heading: h.HEADING_2,
      spacing: {
        before: n.medium,
        after: n.small,
      },
    }),
    new s({
      text: te.stretchedCluster,
      spacing: {
        after: n.medium,
      },
    }),
  ];
  Ae(o, a, "stretched-cluster");
  o.push(
    new s({
      text: "Site Configuration",
      heading: h.HEADING_3,
      spacing: {
        before: n.medium,
        after: n.small,
      },
    }),
    x({
      width: {
        size: 100,
        type: k.PERCENTAGE,
      },
      rows: [
        E(["Property", "Preferred Site", "Secondary Site"], {
          isHeader: true,
        }),
        E(["Site Name", e.preferredSite.name, e.secondarySite.name], {
          isHeader: false,
        }),
        E(["Location", e.preferredSite.location, e.secondarySite.location], {
          isHeader: false,
        }),
        E(["Host Group", e.preferredSite.hostGroup, e.secondarySite.hostGroup], {
          isHeader: false,
        }),
        E(["Fault Domain", e.preferredSite.faultDomainName, e.secondarySite.faultDomainName], {
          isHeader: false,
        }),
        E(["Host Count", d(e.preferredSite.hostCount), d(e.secondarySite.hostCount)], {
          isHeader: false,
        }),
      ],
    }),
    b(n.medium),
  );
  const r = e.witnessHost;
  o.push(
    new s({
      text: "Witness Host Configuration",
      heading: h.HEADING_3,
      spacing: {
        before: n.medium,
        after: n.small,
      },
    }),
    new s({
      text: te.witnessHost,
      spacing: {
        after: n.small,
      },
    }),
    $([
      ["Hostname", r.hostname],
      ["IP Address", r.ipAddress],
      ["Location", r.location],
      ["Form Factor", r.formFactor],
      ["vCPU", d(r.vcpu)],
      ["Memory (GB)", d(r.memoryGB)],
      ["Storage (GB)", d(r.storageGB)],
    ]),
    b(n.medium),
  );
  o.push(
    new s({
      text: "Witness Network Configuration",
      heading: h.HEADING_3,
      spacing: {
        before: n.medium,
        after: n.small,
      },
    }),
    $([
      ["Management VLAN", d((m = r.managementNetwork) == null ? undefined : m.vlanId)],
      ["Management Subnet", ((p = r.managementNetwork) == null ? undefined : p.subnet) ?? "-"],
      ["Management Gateway", ((g = r.managementNetwork) == null ? undefined : g.gateway) ?? "-"],
      ["Witness Traffic VLAN", d((w = r.witnessTrafficNetwork) == null ? undefined : w.vlanId)],
      ["Witness Traffic Subnet", r.witnessTrafficNetwork.subnet],
      ["Witness Traffic Gateway", r.witnessTrafficNetwork.gateway],
    ]),
    b(n.medium),
  );
  const c = e.networkLatency;
  o.push(
    new s({
      text: "Network Latency Requirements",
      heading: h.HEADING_3,
      spacing: {
        before: n.medium,
        after: n.small,
      },
    }),
    new s({
      text: te.networkLatency,
      spacing: {
        after: n.small,
      },
    }),
    $([
      ["Max Data Site Latency (ms)", d(c.maxDataSiteLatencyMs)],
      ["Max Witness Latency (ms)", d(c.maxWitnessLatencyMs)],
      ["Min Bandwidth (Gbps)", d(c.minBandwidthGbps)],
      ["Recommended MTU", d(c.recommendedMTU)],
    ]),
    b(n.medium),
  );
  const i = e.stretchedStoragePolicy;
  o.push(
    new s({
      text: "Stretched Storage Policy",
      heading: h.HEADING_3,
      spacing: {
        before: n.medium,
        after: n.small,
      },
    }),
    new s({
      text: te.stretchedStorage,
      spacing: {
        after: n.small,
      },
    }),
    $([
      ["Policy Name", i.name],
      ["Primary FTT (PFTT)", d(i.pftt)],
      ["Secondary FTT (SFTT)", d(i.sftt)],
      ["Site Affinity", i.siteAffinity || "None"],
      ["Force Provisioning", i.forceProvisioning ? "Yes" : "No"],
      ["Object Space Reservation", `${i.objectSpaceReservation ?? 0}%`],
    ]),
    b(n.medium),
  );
  const u = [];
  for (const y of t.managementDomain.clusters) {
    if ((l = y.stretchedCluster) != null && l.enabled && y.stretchedCluster.witnessHost) {
      u.push({
        domainName: "Management Domain",
        clusterName: y.name,
        witness: y.stretchedCluster.witnessHost,
        policy: y.stretchedCluster.storagePolicy,
      });
    }
  }
  for (const y of t.workloadDomains) {
    for (const v of y.clusters) {
      if ((f = v.stretchedCluster) != null && f.enabled && v.stretchedCluster.witnessHost) {
        u.push({
          domainName: y.name,
          clusterName: v.name,
          witness: v.stretchedCluster.witnessHost,
          policy: v.stretchedCluster.storagePolicy,
        });
      }
    }
  }
  if (u.length > 0) {
    o.push(
      new s({
        text: "Per-Cluster Stretched Configuration",
        heading: h.HEADING_3,
        spacing: {
          before: n.medium,
          after: n.small,
        },
      }),
      new s({
        text: "The following clusters have per-cluster witness host and storage policy overrides:",
        spacing: {
          after: n.small,
        },
      }),
    );
    for (const y of u) {
      o.push(
        new s({
          children: [
            new T({
              text: `${y.domainName} — ${y.clusterName}`,
              bold: true,
            }),
          ],
          spacing: {
            before: n.small,
            after: n.small,
          },
        }),
        $([
          ["Witness Hostname", y.witness.hostname],
          ["Witness IP", y.witness.ipAddress],
          ["Witness Location", y.witness.location],
          ["Witness Form Factor", y.witness.formFactor],
          ...(y.policy
            ? [
                ["Storage Policy", y.policy.name],
                ["SFTT", d(y.policy.sftt)],
              ]
            : []),
        ]),
        b(n.small),
      );
    }
  }
  return o;
}
function gn(e, t, a) {
  var r;
  const o = [
    b(n.medium),
    new s({
      text: "Availability Zones",
      heading: h.HEADING_2,
      spacing: {
        before: n.medium,
        after: n.small,
      },
    }),
    new s({
      text: te.availabilityZones,
      spacing: {
        after: n.medium,
      },
    }),
  ];
  Ae(o, a, "stretched-cluster");
  o.push(
    $([
      ["Zone Type", e.zoneType.replace("-", " ").replace(/\b\w/g, (c) => c.toUpperCase())],
      ["Zone Count", d((r = e.zones) == null ? undefined : r.length)],
      ["VM Placement Strategy", e.zonePolicy.vmPlacement.replace(/-/g, " ")],
      ["Data Redundancy Policy", e.zonePolicy.dataRedundancy.replace(/-/g, " ")],
    ]),
    b(n.medium),
  );
  o.push(
    x({
      width: {
        size: 100,
        type: k.PERCENTAGE,
      },
      rows: [
        E(["Zone Name", "Type", "Location", "Fault Domain", "Racks", "Hosts", "Latency (ms)", "Uplink (Gbps)"], {
          isHeader: true,
        }),
        ...e.zones.map((c) => {
          var u;
          var m;
          const i =
            (c.faultDomainId &&
              ((m =
                (u = t == null ? undefined : t.domains) == null
                  ? undefined
                  : u.find((p) => p.id === c.faultDomainId)) == null
                ? undefined
                : m.name)) ||
            "";
          return E(
            [
              c.name,
              c.type,
              c.location,
              i,
              d(c.rackCount),
              d(c.hostCount),
              d(c.networkLatencyToOtherZonesMs),
              d(c.uplinkBandwidthGbps),
            ],
            {
              isHeader: false,
            },
          );
        }),
      ],
    }),
    b(n.medium),
  );
  if (e.zonePolicy.failoverPriority.length > 0) {
    o.push(
      new s({
        text: "Failover Priority",
        heading: h.HEADING_3,
        spacing: {
          before: n.medium,
          after: n.small,
        },
      }),
      new s({
        text: "Zones are prioritized in the following failover order:",
        spacing: {
          after: n.small,
        },
      }),
    );
    e.zonePolicy.failoverPriority.forEach((c, i) => {
      const u = e.zones.find((m) => m.id === c);
      o.push(
        new s({
          text: `${i + 1}. ${(u == null ? undefined : u.name) ?? c}`,
          spacing: {
            after: n.small,
          },
        }),
      );
    });
    o.push(b(n.medium));
  }
  return o;
}
function wn(e) {
  const t = [
    b(n.medium),
    new s({
      text: "Fault Domains",
      heading: h.HEADING_2,
      spacing: {
        before: n.medium,
        after: n.small,
      },
    }),
    new s({
      text: `Fault domains define failure containment boundaries. Mode: ${e.mode.replace(/-/g, " ")}.`,
      spacing: {
        after: n.medium,
      },
    }),
  ];
  t.push(
    x({
      width: {
        size: 100,
        type: k.PERCENTAGE,
      },
      rows: [
        E(["Domain Name", "Type", "Derived", "Rack IDs"], {
          isHeader: true,
        }),
        ...e.domains.map((a) => {
          var o;
          return E(
            [a.name, a.type, a.derived ? "Yes" : "No", ((o = a.rackIds) == null ? undefined : o.join(", ")) || "—"],
            {
              isHeader: false,
            },
          );
        }),
      ],
    }),
    b(n.medium),
  );
  return t;
}
function vn(e, t) {
  var o;
  var r;
  var c;
  var i;
  var u;
  var m;
  var p;
  var g;
  var w;
  var l;
  var f;
  var y;
  var v;
  var D;
  var V;
  var R;
  var P;
  var H;
  const a = [
    b(n.medium),
    new s({
      text: "Multi-Rack Network Design",
      heading: h.HEADING_2,
      spacing: {
        before: n.medium,
        after: n.small,
      },
    }),
    new s({
      text: te.multiRackNetwork,
      spacing: {
        after: n.medium,
      },
    }),
  ];
  Ae(a, t, "fabric-topology");
  a.push(
    $([
      [
        "Topology",
        e.topology === "core-agg-access"
          ? "Core/Aggregation/Access"
          : e.topology === "l3-leaf-spine"
            ? "Pure L3 Leaf-Spine"
            : "L2 over L3 (VXLAN)",
      ],
      ["Routing Protocol", ((o = e.routingProtocol) == null ? undefined : o.toUpperCase()) ?? "N/A"],
      ...(e.spineConfig && e.spineConfig.switches.length > 0
        ? [["Spine Switches", `${e.spineConfig.count} (${e.spineConfig.switches.map((C) => C.name).join(", ")})`]]
        : []),
    ]),
    b(n.medium),
  );
  if (e.topology !== "core-agg-access" && e.bgpConfig) {
    const C = e.bgpConfig;
    a.push(
      new s({
        text: "BGP Configuration",
        heading: h.HEADING_3,
        spacing: {
          before: n.medium,
          after: n.small,
        },
      }),
      $([
        ["Local AS", d(C.localAS)],
        ["Remote AS", d(C.remoteAS)],
        ["Address Families", C.addressFamilies.join(", ")],
      ]),
      b(n.small),
    );
    if (C.neighbors.length > 0) {
      const A = (O) => (O.type === "ibgp" || (C.localAS != null && O.remoteAS === C.localAS) ? "ibgp" : "ebgp");
      const G = C.neighbors.filter((O) => A(O) === "ebgp");
      const ee = C.neighbors.filter((O) => A(O) === "ibgp");
      const N = ["Address", "Remote AS", "Source Address", "BFD", "Keepalive", "Hold Time"];
      const _ = (O) =>
        E(
          [
            O.address,
            d(O.remoteAS),
            O.sourceAddress || "—",
            O.bfdEnabled ? "Yes" : "No",
            `${O.keepalive ?? 0}s`,
            `${O.holdtime ?? 0}s`,
          ],
          {
            isHeader: false,
          },
        );
      if (G.length > 0) {
        a.push(
          new s({
            spacing: {
              before: n.small,
              after: n.small,
            },
            children: [
              new T({
                text: "External BGP Neighbors (eBGP)",
                bold: true,
              }),
            ],
          }),
          x({
            width: {
              size: 100,
              type: k.PERCENTAGE,
            },
            rows: [
              E(N, {
                isHeader: true,
              }),
              ...G.map(_),
            ],
          }),
        );
      }
      if (ee.length > 0) {
        a.push(
          new s({
            spacing: {
              before: n.small,
              after: n.small,
            },
            children: [
              new T({
                text: "Local BGP Neighbors (iBGP)",
                bold: true,
              }),
            ],
          }),
          x({
            width: {
              size: 100,
              type: k.PERCENTAGE,
            },
            rows: [
              E(N, {
                isHeader: true,
              }),
              ...ee.map(_),
            ],
          }),
        );
      }
      a.push(b(n.medium));
    }
  }
  if ((r = e.vxlanConfig) != null && r.enabled) {
    const C = e.vxlanConfig;
    a.push(
      new s({
        text: "VXLAN Configuration",
        heading: h.HEADING_3,
        spacing: {
          before: n.medium,
          after: n.small,
        },
      }),
      $([
        ["VNI", d(C.vni)],
        ["Multicast Group", C.multicastGroup ?? "N/A"],
        ["VTEP Count", d(C.vtepCount)],
      ]),
      b(n.medium),
    );
  }
  a.push(
    new s({
      text: "Cross-Rack VLAN Configuration",
      heading: h.HEADING_3,
      spacing: {
        before: n.medium,
        after: n.small,
      },
    }),
    x({
      width: {
        size: 100,
        type: k.PERCENTAGE,
      },
      rows: [
        E(["Network", "VLAN ID", "Stretched Across Racks", "Routed at ToR", "Anycast Gateway"], {
          isHeader: true,
        }),
        E(
          [
            "Management",
            d((c = e.managementVlan) == null ? undefined : c.vlanId),
            (i = e.managementVlan) != null && i.stretchedAcrossRacks ? "Yes" : "No",
            (u = e.managementVlan) != null && u.routedAtTor ? "Yes" : "No",
            ((m = e.managementVlan) == null ? undefined : m.anycastGateway) ?? "-",
          ],
          {
            isHeader: false,
          },
        ),
        E(
          [
            "vMotion",
            d((p = e.vmotionVlan) == null ? undefined : p.vlanId),
            (g = e.vmotionVlan) != null && g.stretchedAcrossRacks ? "Yes" : "No",
            (w = e.vmotionVlan) != null && w.routedAtTor ? "Yes" : "No",
            ((l = e.vmotionVlan) == null ? undefined : l.anycastGateway) ?? "-",
          ],
          {
            isHeader: false,
          },
        ),
        E(
          [
            "vSAN",
            d((f = e.vsanVlan) == null ? undefined : f.vlanId),
            (y = e.vsanVlan) != null && y.stretchedAcrossRacks ? "Yes" : "No",
            (v = e.vsanVlan) != null && v.routedAtTor ? "Yes" : "No",
            ((D = e.vsanVlan) == null ? undefined : D.anycastGateway) ?? "-",
          ],
          {
            isHeader: false,
          },
        ),
        E(
          [
            "NSX Overlay",
            d((V = e.nsxOverlayVlan) == null ? undefined : V.vlanId),
            (R = e.nsxOverlayVlan) != null && R.stretchedAcrossRacks ? "Yes" : "No",
            (P = e.nsxOverlayVlan) != null && P.routedAtTor ? "Yes" : "No",
            ((H = e.nsxOverlayVlan) == null ? undefined : H.anycastGateway) ?? "-",
          ],
          {
            isHeader: false,
          },
        ),
      ],
    }),
    b(n.medium),
  );
  return a;
}
function yn(e, t) {
  if (!ve(e)) {
    return [];
  }
  const o = e.enterpriseConfig.stretchedCluster.stretchedStoragePolicy;
  const r = [
    new s({
      text: "Stretched vSAN Storage",
      heading: h.HEADING_2,
      pageBreakBefore: true,
      spacing: {
        before: n.medium,
        after: n.small,
      },
    }),
    new s({
      text: "This deployment uses stretched vSAN clustering to replicate data across two sites for site-level resilience. The stretched storage policy ensures data availability during a complete site failure.",
      spacing: {
        after: n.medium,
      },
    }),
  ];
  Ae(r, t, "stretched-cluster");
  r.push(
    $([
      ["Primary FTT (PFTT)", d(o.pftt)],
      ["Secondary FTT (SFTT)", d(o.sftt)],
      ["Site Affinity", o.siteAffinity || "None"],
    ]),
    b(n.small),
    new s({
      children: [
        new T({
          text: "For complete stretched cluster configuration including site details, witness host, and network latency requirements, see the ",
          size: 20,
        }),
        new T({
          text: "Enterprise Resilience Architecture",
          bold: true,
          size: 20,
        }),
        new T({
          text: " section.",
          size: 20,
        }),
      ],
      spacing: {
        after: n.medium,
      },
    }),
  );
  return r;
}
function Sn(e) {
  var o;
  var r;
  var c;
  var i;
  var u;
  var m;
  var p;
  var g;
  var w;
  var l;
  var f;
  var y;
  var v;
  if (!ye(e)) {
    return [];
  }
  const t = e.enterpriseConfig.multiRackNetwork;
  const a = [
    b(n.medium),
    new s({
      text: "Multi-Rack Networking",
      heading: h.HEADING_2,
      spacing: {
        before: n.medium,
        after: n.small,
      },
    }),
    new s({
      text: `This deployment implements a ${t.topology === "core-agg-access" ? "Core/Aggregation/Access" : t.topology === "l3-leaf-spine" ? "Pure L3 Leaf-Spine" : "L2 over L3 (VXLAN)"} multi-rack network topology to connect hosts distributed across multiple racks.`,
      spacing: {
        after: n.medium,
      },
    }),
  ];
  a.push(
    $([
      [
        "Topology",
        t.topology === "core-agg-access"
          ? "Core/Aggregation/Access"
          : t.topology === "l3-leaf-spine"
            ? "Pure L3 Leaf-Spine"
            : "L2 over L3 (VXLAN)",
      ],
      ["Routing Protocol", ((o = t.routingProtocol) == null ? undefined : o.toUpperCase()) ?? "N/A"],
    ]),
    b(n.small),
  );
  a.push(
    x({
      width: {
        size: 100,
        type: k.PERCENTAGE,
      },
      rows: [
        E(["Network", "VLAN ID", "Stretched", "Routed at ToR"], {
          isHeader: true,
        }),
        E(
          [
            "Management",
            d((r = t.managementVlan) == null ? undefined : r.vlanId),
            (c = t.managementVlan) != null && c.stretchedAcrossRacks ? "Yes" : "No",
            (i = t.managementVlan) != null && i.routedAtTor ? "Yes" : "No",
          ],
          {
            isHeader: false,
          },
        ),
        E(
          [
            "vMotion",
            d((u = t.vmotionVlan) == null ? undefined : u.vlanId),
            (m = t.vmotionVlan) != null && m.stretchedAcrossRacks ? "Yes" : "No",
            (p = t.vmotionVlan) != null && p.routedAtTor ? "Yes" : "No",
          ],
          {
            isHeader: false,
          },
        ),
        E(
          [
            "vSAN",
            d((g = t.vsanVlan) == null ? undefined : g.vlanId),
            (w = t.vsanVlan) != null && w.stretchedAcrossRacks ? "Yes" : "No",
            (l = t.vsanVlan) != null && l.routedAtTor ? "Yes" : "No",
          ],
          {
            isHeader: false,
          },
        ),
        E(
          [
            "NSX Overlay",
            d((f = t.nsxOverlayVlan) == null ? undefined : f.vlanId),
            (y = t.nsxOverlayVlan) != null && y.stretchedAcrossRacks ? "Yes" : "No",
            (v = t.nsxOverlayVlan) != null && v.routedAtTor ? "Yes" : "No",
          ],
          {
            isHeader: false,
          },
        ),
      ],
    }),
    b(n.small),
    new s({
      children: [
        new T({
          text: "For full BGP/VXLAN configuration details, see the ",
          size: 20,
        }),
        new T({
          text: "Enterprise Resilience Architecture",
          bold: true,
          size: 20,
        }),
        new T({
          text: " section.",
          size: 20,
        }),
      ],
      spacing: {
        after: n.medium,
      },
    }),
  );
  return a;
}
function Cn(e) {
  const t = [];
  if (ve(e)) {
    t.push("Implement stretched vSAN clustering across availability zones for site-level resilience");
  }
  if (De(e)) {
    const a = e.enterpriseConfig.availabilityZones.zones.length;
    t.push(`Distribute workloads across ${a} availability zones for fault isolation`);
  }
  if (ye(e)) {
    t.push("Deploy multi-rack networking for cross-rack host connectivity and redundancy");
  }
  return t;
}
function bn(e) {
  var a;
  var o;
  var r;
  const t = [];
  if (ve(e)) {
    t.push(["Stretched Cluster", "Enabled"]);
    t.push(["Data Sites", "2 (Preferred + Secondary)"]);
  } else {
    t.push(["Stretched Cluster", "Disabled"]);
  }
  if (De(e)) {
    t.push([
      "Availability Zones",
      d(
        ((r = (o = (a = e.enterpriseConfig) == null ? undefined : a.availabilityZones) == null ? undefined : o.zones) ==
        null
          ? undefined
          : r.length) ?? 0,
      ),
    ]);
  }
  if (ye(e)) {
    const c = e.enterpriseConfig.multiRackNetwork;
    t.push([
      "Multi-Rack Topology",
      c.topology === "core-agg-access"
        ? "Core/Agg/Access"
        : c.topology === "l3-leaf-spine"
          ? "L3 Leaf-Spine"
          : "L2 over L3 (VXLAN)",
    ]);
  }
  return t;
}
function Dn(e) {
  const t = [];
  if (ve(e)) {
    t.push(
      "PFTT - Primary Failures to Tolerate: Number of site-level failures a stretched vSAN policy can sustain (always 1)",
    );
    t.push(
      "SFTT - Secondary Failures to Tolerate: Number of component failures within each site that the policy can sustain",
    );
    t.push(
      "Witness Host - A lightweight ESX appliance deployed at a third site to provide quorum for stretched clusters",
    );
  }
  if (De(e)) {
    t.push(
      "Availability Zone - An isolated failure domain within the infrastructure, typically aligned with physical racks, rooms, or sites",
    );
  }
  if (ye(e) && e.enterpriseConfig.multiRackNetwork.topology !== "core-agg-access") {
    t.push(
      "Leaf-Spine - A two-tier network topology where every leaf switch connects to every spine switch, providing predictable latency and bandwidth",
    );
  }
  return t;
}
const An = {
  architecture: {
    prefix: "The architecture approach",
    connector: "enables the organisation to",
  },
  compute: {
    prefix: "The compute configuration",
    connector: "delivers business value by",
  },
  storage: {
    prefix: "The storage strategy",
    connector: "supports business continuity through",
  },
  network: {
    prefix: "The network design",
    connector: "reduces operational risk by",
  },
  security: {
    prefix: "The security posture",
    connector: "protects the business by",
  },
  operations: {
    prefix: "The operational model",
    connector: "improves efficiency through",
  },
};
function Nn(e) {
  const t = [
    new s({
      children: [
        new T({
          text: label("decisions.heading"),
          bold: true,
          font: Q.default,
          size: W.subtitle,
          color: F.primary,
        }),
      ],
      spacing: {
        after: n.small,
      },
    }),
  ];
  for (const o of e) {
    t.push(
      new s({
        children: [
          new T({
            text: `${o.id}: `,
            bold: true,
            font: Q.default,
            size: W.small,
            color: F.secondary,
          }),
          new T({
            text: o.decision,
            font: Q.default,
            size: W.small,
            color: F.body,
          }),
        ],
        spacing: {
          after: 60,
        },
      }),
      new s({
        children: [
          new T({
            text: label("decisions.justification-prefix"),
            bold: true,
            italics: true,
            font: Q.default,
            size: W.small,
            color: F.muted,
          }),
          new T({
            text: o.rationale,
            italics: true,
            font: Q.default,
            size: W.small,
            color: F.muted,
          }),
        ],
        spacing: {
          after: n.small,
        },
      }),
    );
  }
  const a = {
    style: fe.NONE,
    size: 0,
    color: "FFFFFF",
  };
  return x({
    width: {
      size: 100,
      type: k.PERCENTAGE,
    },
    rows: [
      new z({
        children: [
          new oe({
            width: {
              size: 100,
              type: k.PERCENTAGE,
            },
            shading: {
              type: he.CLEAR,
              fill: "F0F4F8",
              color: "auto",
            },
            borders: {
              top: {
                style: fe.SINGLE,
                size: 1,
                color: F.border,
              },
              bottom: {
                style: fe.SINGLE,
                size: 1,
                color: F.border,
              },
              right: a,
              left: a,
            },
            children: t,
          }),
        ],
      }),
    ],
  });
}
function Tn(e) {
  const t = {
    type: he.CLEAR,
    fill: F.primary,
    color: "auto",
  };
  const a = {
    style: fe.SINGLE,
    size: 1,
    color: F.border,
  };
  const o = new z({
    cantSplit: true,
    children: [label("decisions.col.id"), label("decisions.col.decision"), label("decisions.col.justification")].map(
      (c, i) =>
        new oe({
          width: {
            size: [15, 40, 45][i],
            type: k.PERCENTAGE,
          },
          shading: t,
          borders: {
            top: a,
            bottom: a,
            left: a,
            right: a,
          },
          children: [
            new s({
              children: [
                new T({
                  text: c,
                  bold: true,
                  font: Q.default,
                  size: W.small,
                  color: F.headerText,
                }),
              ],
            }),
          ],
        }),
    ),
  });
  const r = e.map(
    (c, i) =>
      new z({
        cantSplit: true,
        children: [c.id, c.decision, c.rationale].map(
          (u, m) =>
            new oe({
              width: {
                size: [15, 40, 45][m],
                type: k.PERCENTAGE,
              },
              shading:
                i % 2 === 1
                  ? {
                      type: he.CLEAR,
                      fill: F.light,
                      color: "auto",
                    }
                  : undefined,
              borders: {
                top: a,
                bottom: a,
                left: a,
                right: a,
              },
              children: [
                new s({
                  children: [
                    new T({
                      text: u,
                      font: Q.default,
                      size: W.small,
                    }),
                  ],
                }),
              ],
            }),
        ),
      }),
  );
  return [
    new s({
      children: [
        new T({
          text: label("decisions.heading"),
          bold: true,
          font: Q.default,
          size: W.normal,
          color: F.secondary,
        }),
      ],
      heading: h.HEADING_3,
      spacing: {
        before: n.medium,
        after: n.small,
      },
    }),
    x({
      width: {
        size: 100,
        type: k.PERCENTAGE,
      },
      rows: [o, ...r],
    }),
  ];
}
function ue(e, t = "callout") {
  if (e.length === 0) {
    return [];
  } else if (t === "table") {
    return Tn(e);
  } else {
    return [
      new s({
        spacing: {
          before: n.medium,
        },
      }),
      Nn(e),
    ];
  }
}
function En(e) {
  const t = An[e.category];
  const a = e.rationale.endsWith(".") ? e.rationale : `${e.rationale}.`;
  return new s({
    children: [
      new T({
        text: label("decisions.summary-line", {
          id: e.id,
          prefix: label(`decisions.summary.${e.category}`, undefined, t.prefix),
        }),
        bold: true,
        font: Q.default,
        size: W.small,
        color: F.secondary,
      }),
      new T({
        text: a,
        font: Q.default,
        size: W.small,
        color: F.body,
      }),
    ],
    spacing: {
      before: 60,
      after: 60,
    },
  });
}
function Se(e, t) {
  const a = re(e, t);
  if (a.length === 0) {
    return [];
  } else {
    return a.map((o) => En(o));
  }
}
function kn(e) {
  const t = xt(e);
  if (t.length === 0) {
    return null;
  }
  const a = new Map();
  for (const i of t) {
    const u = [];
    if (i.relatedRequirements) {
      for (const m of i.relatedRequirements) {
        for (const p of Gt) {
          if (m.toLowerCase().includes(p.toLowerCase()) && !u.includes(p)) {
            u.push(p);
          }
        }
      }
    }
    if (u.length === 0 && i.category === "security") {
      u.push("General Security");
    }
    for (const m of u) {
      const p = a.get(m) || [];
      p.push(i);
      a.set(m, p);
    }
  }
  const o = [
    be(),
    new s({
      text: label("compliance.heading"),
      heading: h.HEADING_2,
      spacing: {
        before: n.medium,
        after: n.small,
      },
    }),
    new s({
      text: label("compliance.intro"),
      spacing: {
        after: n.medium,
      },
    }),
  ];
  const r = {
    style: fe.SINGLE,
    size: 1,
    color: F.border,
  };
  const c = {
    type: he.CLEAR,
    fill: F.primary,
    color: "auto",
  };
  for (const [i, u] of a) {
    o.push(
      new s({
        text: i,
        heading: h.HEADING_3,
        spacing: {
          before: n.medium,
          after: n.small,
        },
      }),
    );
    const m = new z({
      cantSplit: true,
      children: [
        label("compliance.col.id"),
        label("compliance.col.decision"),
        label("compliance.col.justification"),
        label("compliance.col.implication"),
      ].map(
        (g, w) =>
          new oe({
            width: {
              size: [10, 30, 30, 30][w],
              type: k.PERCENTAGE,
            },
            shading: c,
            borders: {
              top: r,
              bottom: r,
              left: r,
              right: r,
            },
            children: [
              new s({
                children: [
                  new T({
                    text: g,
                    bold: true,
                    font: Q.default,
                    size: W.small,
                    color: F.headerText,
                  }),
                ],
              }),
            ],
          }),
      ),
    });
    const p = u.map(
      (g, w) =>
        new z({
          cantSplit: true,
          children: [g.id, g.decision, g.rationale, g.implications || "-"].map(
            (l, f) =>
              new oe({
                width: {
                  size: [10, 30, 30, 30][f],
                  type: k.PERCENTAGE,
                },
                shading:
                  w % 2 === 1
                    ? {
                        type: he.CLEAR,
                        fill: F.light,
                        color: "auto",
                      }
                    : undefined,
                borders: {
                  top: r,
                  bottom: r,
                  left: r,
                  right: r,
                },
                children: [
                  new s({
                    children: [
                      new T({
                        text: l,
                        font: Q.default,
                        size: W.small,
                      }),
                    ],
                  }),
                ],
              }),
          ),
        }),
    );
    o.push(
      x({
        width: {
          size: 100,
          type: k.PERCENTAGE,
        },
        rows: [m, ...p],
      }),
    );
  }
  return {
    properties: {},
    children: o,
  };
}
function j(e) {
  if (e === 0) {
    return "$0";
  } else if (e >= 1000000) {
    return `$${(e / 1000000).toFixed(1)}M`;
  } else if (e >= 1000) {
    return `$${Math.round(e / 1000).toLocaleString()}K`;
  } else {
    return `$${e.toLocaleString()}`;
  }
}
function Y(e, t = n.medium) {
  return new s({
    children: [
      new T({
        text: e,
        font: "Calibri",
        size: W.small,
        color: F.body,
      }),
    ],
    spacing: {
      after: t,
      line: 276,
    },
  });
}
function ce(e) {
  return new s({
    text: e,
    heading: h.HEADING_2,
    spacing: {
      before: n.medium,
      after: n.small,
    },
  });
}
const pe = {
  firewall:
    "Enables Distributed Firewall (DFW) for micro-segmentation and Zero Trust lateral traffic control within and between workload domains.",
  "firewall-atp":
    "Adds Advanced Threat Protection to the DFW tier: Intrusion Detection/Prevention System (IDS/IPS), network sandbox detonation, and Network Detection and Response (NDR).",
  avi: "NSX Advanced Load Balancer provides Layer 4–7 load balancing and Kubernetes ingress. Required for VKS deployments using NSX VPC topology.",
  tanzuPlatform:
    "Supervisor & VKS with Tanzu Application Platform (TAP) delivers developer self-service portals, supply-chain security guardrails, and workload policy management. Supervisor is a first-class VCF 9 component — VKS base is bundled with VCF; Avi and NSX licences are required when Supervisor is enabled.",
  vlsr: "VMware Live Recovery (formerly SRM) orchestrates DR workflows across sites, manages RPO/RTO SLA compliance, and replaces per-protected-VM perpetual licensing with the VCF subscription model.",
  acc: "Advanced Cyber Compliance (GA November 2025) provides continuous regulatory posture assessment and audit evidence for frameworks including NIST, ISO 27001, and CIS Benchmarks.",
};
function xn(e, t) {
  var f;
  var y;
  const a = t || "the organisation";
  const o = ((f = e.licensingConfig) == null ? undefined : f.addons) ?? Re.addons;
  const r = (y = e.licensingConfig) == null ? undefined : y.pricing;
  const c = {
    managementDomain: e.managementDomain,
    workloadDomains: e.workloadDomains,
  };
  const i = He(c);
  const u = Be(i, o, c, r);
  const m = Fe(c);
  const p = [];
  if (o.vdefendTier === "firewall") {
    p.push("vDefend Firewall (micro-segmentation and Zero Trust lateral traffic control)");
  }
  if (o.vdefendTier === "firewall-atp") {
    p.push("vDefend Firewall + Advanced Threat Protection (IDS/IPS, sandboxing, network detection and response)");
  }
  if (o.avi) {
    p.push("NSX Advanced Load Balancer (application load balancing and Kubernetes ingress)");
  }
  if (o.tanzuPlatform) {
    p.push(
      "Supervisor & VKS with Tanzu Platform (developer self-service, supply chain security, and Kubernetes workload management)",
    );
  }
  if (o.vlsr) {
    p.push("VMware Live Recovery (DR orchestration and workload protection)");
  }
  if (o.acc) {
    p.push("Advanced Cyber Compliance (regulatory posture management)");
  }
  const g =
    m.overageTiB > 0
      ? ` Additional vSAN storage capacity (${m.overageTiB} TiB beyond the base entitlement) requires a capacity add-on at an estimated additional investment of ${j(u.vsanAddon)} per year.`
      : ` vSAN storage capacity is fully covered within the base subscription (${m.entitlementTiB} TiB bundled entitlement, ${m.totalTiB} TiB configured — no additional capacity licences required).`;
  const w =
    p.length > 0
      ? `

Capability add-ons selected for this design include: ${p.join("; ")}.`
      : "";
  return {
    title: "Licensing Rationalisation",
    content: `The VCF 9 subscription model consolidates networking (NSX), software-defined storage (vSAN), Kubernetes platform (VKS), monitoring (VCF Operations), and automation (VCF Automation) into a single per-core subscription for ${a}, replacing multiple standalone product licences and eliminating associated procurement and compliance overhead.

This design licenses approximately ${i.toLocaleString()} cores of VMware Cloud Foundation 9, with an estimated annual subscription investment of approximately ${j(u.customerTotal)}.${g}${w}

All cost figures are indicative estimates for planning purposes only. Actual pricing requires a Broadcom Enterprise Licence Agreement (ELA) negotiation. Costs vary significantly based on contract terms, discount tiers, and support level.`,
  };
}
function ot(e) {
  var g;
  var w;
  const t = ((g = e.licensingConfig) == null ? undefined : g.addons) ?? Re.addons;
  const a = (w = e.licensingConfig) == null ? undefined : w.pricing;
  const o = {
    managementDomain: e.managementDomain,
    workloadDomains: e.workloadDomains,
  };
  const r = He(o);
  const c = Be(r, t, o, a);
  const i = Fe(o);
  const u = nt(a);
  const m = [];
  m.push(["VCF 9 Base Subscription", `${r.toLocaleString()} cores`, j(c.base)]);
  if (t.vdefendTier !== "none") {
    const l = $e[t.vdefendTier];
    const f = t.vdefendTier === "firewall-atp" ? u.vdefendFirewallAtp : u.vdefendFirewall;
    m.push([l, "Per-core add-on", j(r * f)]);
  }
  if (t.avi) {
    const l = Le(o);
    m.push([J.avi, `${l} service units`, j(l * u.aviPerSu)]);
  }
  if (t.tanzuPlatform) {
    m.push([J.tanzuPlatform, "Per-core add-on", j(r * u.tanzuPlatform)]);
  }
  if (t.vlsr) {
    m.push([J.vlsr, "Per-core add-on", j(r * u.vlsr)]);
  }
  if (t.acc) {
    m.push([J.acc, "Per-core add-on", j(r * u.acc)]);
  }
  if (i.overageTiB > 0) {
    m.push(["vSAN Capacity Add-on", `${i.overageTiB} TiB overage`, j(c.vsanAddon)]);
  }
  const p = [
    B("Licensing Cost Summary", h.HEADING_1, true),
    Y(
      "The following table summarises the estimated annual VMware Cloud Foundation 9 licensing investment for this design. The VCF subscription consolidates compute virtualisation, software-defined storage, networking, Kubernetes, monitoring, and automation into a single per-core licence.",
    ),
    x({
      width: {
        size: 100,
        type: k.PERCENTAGE,
      },
      rows: [
        E(["Component", "Basis", "Est. Annual Cost"], {
          isHeader: true,
        }),
        ...m.map((l, f) =>
          E(l, {
            rowIndex: f,
          }),
        ),
        E(["Estimated Annual Total", `${r.toLocaleString()} licensed cores`, j(c.customerTotal)], {
          isHeader: true,
        }),
      ],
    }),
    Y(
      "All cost figures are indicative estimates for planning purposes only. Actual pricing requires a Broadcom Enterprise Licence Agreement (ELA) negotiation. Costs vary significantly based on contract terms, discount tiers, and support level.",
    ),
  ];
  return {
    properties: {},
    children: p,
  };
}
function rt(e) {
  var m;
  var p;
  const t = ((m = e.licensingConfig) == null ? undefined : m.addons) ?? Re.addons;
  const a = (p = e.licensingConfig) == null ? undefined : p.pricing;
  const o = {
    managementDomain: e.managementDomain,
    workloadDomains: e.workloadDomains,
  };
  const r = He(o);
  const c = Be(r, t, o, a);
  const i = Fe(o);
  const u = [
    B("Licensing Architecture", h.HEADING_1, true),
    Y(
      "This section describes the VMware Cloud Foundation 9 licensing model applied to this design, including the licensed core count methodology, vSAN storage capacity entitlement, and selected add-on licences with their architectural rationale.",
    ),
    ce("VCF 9 Licensing Model"),
    Y(
      "VMware Cloud Foundation 9 is licensed per physical CPU core across all ESX hosts in all domains. Broadcom enforces a minimum of 16 cores per CPU socket for licensing purposes, regardless of the physical core count or BIOS configuration. Each licensed core delivers the full VCF stack: vSphere (compute virtualisation), vSAN (software-defined storage at 1 TiB/core, pooled), NSX (base networking), Supervisor & VKS (Kubernetes), VCF Operations (Operations, Automation, Log Insight), and VMware HCX for workload mobility. Legacy standalone editions of vSAN, NSX, and VCF Operations are no longer available for new contracts under Broadcom's consolidated portfolio.",
      n.small,
    ),
    Y(
      "vSAN storage capacity is included at 1 TiB per licensed core, pooled across all clusters and domains. Dedicated storage-only cluster hosts (vSAN Max / disaggregated architecture) also require VCF licences — their cores contribute to both the licensed core count and the vSAN TiB entitlement pool. Where total raw vSAN capacity exceeds the bundled entitlement, a vSAN Add-on by TiB licence is required (minimum 8 TiB per CPU socket, then 1 TiB increments).",
    ),
    ...Gn(e),
    ce("Licensed Core Count"),
    Y(
      `Formula applied: licensed_cores = max(cores_per_socket, 16) × cpu_sockets × host_count. Total licensed cores for this design: ${r.toLocaleString()}.`,
      n.small,
    ),
    In(e),
    b(n.medium),
    ce("vSAN Storage Capacity Entitlement"),
    Y(
      `The table below compares the bundled vSAN TiB entitlement against the total raw vSAN capacity configured across compute clusters (HCI) and dedicated storage-only clusters. Bundled entitlement: ${i.entitlementTiB} TiB (1 TiB × ${r} licensed cores).`,
      n.small,
    ),
    Mn(i),
    Y(
      i.overageTiB > 0
        ? `Note: This design requires a vSAN Add-on by TiB for the ${i.overageTiB} TiB capacity overage. Minimum purchase is 8 TiB per CPU socket; above the minimum, licences are sold in 1 TiB increments. Estimated additional annual cost: ${j(c.vsanAddon)}.`
        : "All vSAN capacity in this design is covered within the bundled entitlement. No additional vSAN capacity licences are required.",
      n.medium,
    ),
    ...Pn(t, r, o),
    ce("Estimated Annual Licence Cost"),
    Y(
      "The following indicative figures use Broadcom list pricing as of 2025-2026. Actual costs are determined through ELA negotiation and vary based on discount tier, contract term, and support level. These estimates are provided for budgeting and programme planning purposes only.",
      n.small,
    ),
    Rn(t, r, c, i, o, a),
    Y(
      "Pricing shown reflects configured list prices. Actual costs depend on your agreement with Broadcom/VMware.",
      n.small,
    ),
  ];
  return {
    properties: {},
    children: u,
  };
}
function Gn(e) {
  if (!X(e.version ?? "")) {
    return [];
  }
  const t = rn(e.licensingConfig);
  const a = sn(e.version ?? "");
  return [
    ce("Licensing Infrastructure (VCF 9.1)"),
    ...a.map((o) => Y(`${o.displayName} — ${o.description} ${o.detail}`, n.small)),
    Y(
      `Licensing mode: ${cn[t]}. ${ln[t]} The registration mode is a customer decision — confirm connectivity constraints with the platform security team before bring-up.`,
    ),
  ];
}
function In(e) {
  var c;
  var i;
  var u;
  const t = [];
  (((c = e.managementDomain) == null ? undefined : c.clusters) ?? []).forEach((m) => {
    var l;
    var f;
    const p = ((l = m.hostSpec) == null ? undefined : l.coresPerSocket) ?? 0;
    const g = ((f = m.hostSpec) == null ? undefined : f.cpuSockets) ?? 1;
    const w = Math.max(p, 16) * g * m.hostCount;
    t.push(["Management Domain", m.name, String(m.hostCount), String(g), String(p), String(w)]);
  });
  (e.workloadDomains ?? []).forEach((m) => {
    m.clusters.forEach((p) => {
      var f;
      var y;
      const g = ((f = p.hostSpec) == null ? undefined : f.coresPerSocket) ?? 0;
      const w = ((y = p.hostSpec) == null ? undefined : y.cpuSockets) ?? 1;
      const l = Math.max(g, 16) * w * p.hostCount;
      t.push([m.name ?? "Workload Domain", p.name, String(p.hostCount), String(w), String(g), String(l)]);
    });
  });
  [
    ...(((i = e.managementDomain) == null ? undefined : i.storageClusters) ?? []),
    ...(((u = e.workloadDomains) == null ? undefined : u.flatMap((m) => m.storageClusters ?? [])) ?? []),
  ].forEach((m) => {
    var l;
    var f;
    const p = ((l = m.hostSpec) == null ? undefined : l.coresPerSocket) ?? 0;
    const g = ((f = m.hostSpec) == null ? undefined : f.cpuSockets) ?? 1;
    const w = Math.max(p, 16) * g * m.hostCount;
    t.push(["Storage Cluster", m.name, String(m.hostCount), String(g), String(p), String(w)]);
  });
  const r = t.reduce((m, p) => m + parseInt(p[5] ?? "0", 10), 0);
  return x({
    width: {
      size: 100,
      type: k.PERCENTAGE,
    },
    rows: [
      E(["Domain / Cluster Type", "Cluster", "Hosts", "Sockets", "Cores/Socket", "Licensed Cores"], {
        isHeader: true,
      }),
      ...t.map((m, p) =>
        E(m, {
          rowIndex: p,
        }),
      ),
      E(["", "TOTAL", "", "", "", String(r)], {
        isHeader: true,
      }),
    ],
  });
}
function Mn(e) {
  const t = [];
  if (e.computeTiB > 0) {
    t.push(["Compute Clusters (HCI)", "vSAN", `${e.computeTiB} TiB`, "Bundled with licensed cores"]);
  }
  e.storageClusters.forEach((a) => {
    t.push([
      `Storage Cluster: ${a.name}`,
      a.type.toUpperCase(),
      `${a.capacityTiB} TiB`,
      `${a.cores} cores → ${a.cores} TiB added to entitlement pool`,
    ]);
  });
  t.push(["Bundled Entitlement (1 TiB/core)", "—", `${e.entitlementTiB} TiB`, "All licensed vSphere hosts"]);
  t.push([
    "Total Raw vSAN Capacity",
    "—",
    `${e.totalTiB} TiB`,
    e.overageTiB > 0
      ? `⚠  ${e.overageTiB} TiB overage — add-on required`
      : `✓  Covered (${e.entitlementTiB - e.totalTiB} TiB headroom)`,
  ]);
  return x({
    width: {
      size: 100,
      type: k.PERCENTAGE,
    },
    rows: [
      E(["Component", "Type", "Capacity", "Notes"], {
        isHeader: true,
      }),
      ...t.map((a, o) =>
        E(a, {
          rowIndex: o,
        }),
      ),
    ],
  });
}
function Pn(e, t, a) {
  const o = [];
  if (e.vdefendTier !== "none") {
    const r = $e[e.vdefendTier];
    const c = pe[e.vdefendTier] ?? un[e.vdefendTier];
    o.push([r, "Enabled", `Tier: ${e.vdefendTier}`, c]);
  }
  if (e.avi) {
    const r = Le(a);
    o.push([J.avi, "Enabled", `${r} Service Units`, pe.avi]);
  }
  if (e.tanzuPlatform) {
    o.push([J.tanzuPlatform, "Enabled", "Full TAP stack", pe.tanzuPlatform]);
  }
  if (e.vlsr) {
    o.push([J.vlsr, "Enabled", "All workloads", pe.vlsr]);
  }
  if (e.acc) {
    o.push([J.acc, "Enabled", "—", pe.acc]);
  }
  if (o.length === 0) {
    return [];
  } else {
    return [
      ce("Add-on Licences"),
      Y(
        "The following add-on licences have been selected for this design. Each entry includes the architectural rationale that drove the selection decision.",
        n.small,
      ),
      x({
        width: {
          size: 100,
          type: k.PERCENTAGE,
        },
        rows: [
          E(["Add-on", "Status", "Configuration", "Architectural Rationale"], {
            isHeader: true,
          }),
          ...o.map((r, c) =>
            E(r, {
              rowIndex: c,
            }),
          ),
        ],
      }),
      b(n.medium),
    ];
  }
}
function Rn(e, t, a, o, r, c) {
  const i = nt(c);
  const u = [];
  u.push(["Base VCF 9 Bundle", `${t.toLocaleString()} cores × ~$${i.basePerCore}/core/yr`, j(a.base)]);
  if (e.vdefendTier !== "none") {
    const m = $e[e.vdefendTier];
    const p = e.vdefendTier === "firewall-atp" ? i.vdefendFirewallAtp : i.vdefendFirewall;
    u.push([m, `${t.toLocaleString()} cores × ~$${p}/core/yr`, "(see total)"]);
  }
  if (e.avi) {
    const m = Le(r);
    u.push([J.avi, `${m} SU × ~$${i.aviPerSu.toLocaleString()}/SU/yr`, j(m * i.aviPerSu)]);
  }
  if (e.tanzuPlatform) {
    u.push([J.tanzuPlatform, `${t.toLocaleString()} cores × ~$${i.tanzuPlatform}/core/yr`, "(see total)"]);
  }
  if (e.vlsr) {
    u.push([J.vlsr, `${t.toLocaleString()} cores × ~$${i.vlsr}/core/yr`, "(see total)"]);
  }
  if (e.acc) {
    u.push([J.acc, `${t.toLocaleString()} cores × ~$${i.acc}/core/yr`, "(see total)"]);
  }
  if (a.vsanAddon > 0) {
    u.push(["vSAN Add-on by TiB", `${o.overageTiB} TiB × ~$${i.vsanPerTiB}/TiB/yr`, j(a.vsanAddon)]);
  }
  u.push(["Estimated Annual Total", `${t.toLocaleString()} licensed cores`, j(a.customerTotal)]);
  return x({
    width: {
      size: 100,
      type: k.PERCENTAGE,
    },
    rows: [
      E(["Component", "Basis", "Est. Annual Cost"], {
        isHeader: true,
      }),
      ...u.slice(0, -1).map((m, p) =>
        E(m, {
          rowIndex: p,
        }),
      ),
      E(u[u.length - 1], {
        isHeader: true,
      }),
    ],
  });
}
function Vn(e, t, a) {
  var v;
  var D;
  var V;
  var R;
  const o = a || "the organisation";
  const r = e.managementDomain.clusters.reduce((P, H) => P + H.hostCount, 0);
  const c = e.workloadDomains.reduce((P, H) => P + H.clusters.reduce((C, A) => C + A.hostCount, 0), 0);
  const i = r + c;
  const u = e.managementDomain.architecture === "consolidated" ? "Consolidated" : "Standard";
  const m = ((v = t == null ? undefined : t.totals.totalStorageTB) == null ? undefined : v.toFixed(1)) || "N/A";
  const p = d(t == null ? undefined : t.totals.totalRamGB, "N/A");
  const g = d(t == null ? undefined : t.totals.totalCpu, "N/A");
  const w = `This document presents the design for a modern private cloud platform based on VMware Cloud Foundation ${e.version} for ${o}. The proposed architecture consolidates compute, storage, networking, and security into a unified, software-defined platform — reducing infrastructure complexity while enabling cloud-like agility within ${o}'s own data centres.

VMware's 2025 TCO analysis demonstrates that VCF deployments achieve 51% lower total cost of ownership compared to traditional three-tier infrastructure. IDC's Business Value study (2024, Doc #US52312224) further reports a 564% three-year return on investment with payback within 10 months, alongside 34% lower infrastructure costs and 53% improvement in infrastructure team efficiency. The design detailed in this document delivers ${m} TB of usable storage, ${p} GB of compute memory, and ${g} CPU cores across ${i} hosts — with built-in capacity for growth.

The ${u.toLowerCase()} architecture model ${e.managementDomain.architecture === "consolidated" ? "optimises hardware investment by sharing management and workload resources — ideal for cost-efficient deployments" : "separates management infrastructure from business workloads for maximum stability and security isolation — the recommended approach for enterprise production environments"}.`;
  const l = (((V = (D = e.fleetConfig) == null ? undefined : D.vcfInstances) == null ? undefined : V.length) ?? 0) > 0;
  const f = l ? e.fleetConfig.vcfInstances.length + 1 : 1;
  const y = [
    ...(l ? [["VCF Instances", d(f)]] : []),
    ["Total Hosts", d(i)],
    ["Usable Storage", `${m} TB`],
    ["Compute Memory", `${p} GB`],
    ["CPU Cores", g],
    ["Management Domains", d(f)],
    ["Workload Domains", d(((R = e.workloadDomains) == null ? undefined : R.length) ?? 0)],
    ["Estimated 3-Year ROI", "564% (IDC, 2024)"],
    ["Estimated Payback Period", "10 months (IDC, 2024)"],
  ];
  return {
    overview: w,
    metricsTable: y,
  };
}
function Hn(e, t, a) {
  var u;
  var m;
  const o = a || "the organisation";
  const r =
    e.managementDomain.clusters.reduce((p, g) => p + g.hostCount, 0) +
    e.workloadDomains.reduce((p, g) => p + g.clusters.reduce((w, l) => w + l.hostCount, 0), 0);
  const c = e.managementDomain.clusters.some((p) => {
    var g;
    if ((g = p.stretchedCluster) == null) {
      return undefined;
    } else {
      return g.enabled;
    }
  });
  const i = (((m = (u = e.fleetConfig) == null ? undefined : u.vcfInstances) == null ? undefined : m.length) ?? 0) > 0;
  return [
    {
      title: "Reducing Operational Complexity",
      content: `Modern enterprises face a growing infrastructure management challenge. Disparate tools, fragmented vendor relationships, and manual operational processes consume disproportionate IT staff time. According to Forrester's Total Economic Impact study on VCF Automation (2024), organisations reduced infrastructure-related IT tickets by 60% through automated self-service provisioning. This design consolidates ${o}'s infrastructure into a single platform with unified lifecycle management.`,
    },
    {
      title: "Controlling Infrastructure Costs",
      content: `Infrastructure spending continues to grow at 5–8% annually while budgets remain flat. A unified platform approach consolidates licensing, reduces hardware sprawl, and optimises resource utilisation. VMware's 2025 TCO analysis shows VCF delivers 51% lower total cost of ownership versus traditional infrastructure, while IDC's 2024 Business Value study found 42% lower three-year cost of operations. The proposed ${r}-host design maximises resource utilisation through software-defined pooling.`,
    },
    {
      title: "Addressing the Skills Gap",
      content: `With infrastructure engineers increasingly difficult to recruit and retain, automation is essential. This design incorporates lifecycle automation that significantly reduces the operational effort required to manage ${r} hosts — allowing skilled staff to focus on higher-value activities rather than routine maintenance and patching.`,
    },
    {
      title: "Hybrid Cloud Readiness",
      content: `This design positions ${o} for a hybrid operating model. VMware Cloud Foundation provides consistent infrastructure and operations across on-premises and public cloud environments, enabling workload portability without application refactoring. ${i ? "The fleet architecture further enables centralised management across multiple sites and instances. " : ""}${c ? "The stretched cluster design provides site-level resilience while maintaining this hybrid-ready posture." : "Licence portability ensures workloads can move between private and public cloud based on cost, performance, or compliance requirements."}`,
    },
  ];
}
function Bn(e, t, a) {
  const o = a || "the organisation";
  return {
    intro: `The following cost reduction categories have been validated against industry benchmarks from IDC and Forrester studies of VMware Cloud Foundation deployments. Financial projections should be refined during engagement scoping based on ${o}'s specific cost structure.`,
    categories: [
      {
        title: "Infrastructure Cost Reduction (34–55%)",
        content:
          "Consolidation through higher resource utilisation reduces capital expenditure. IDC's 2024 Business Value study found VCF deployments achieve 34% lower infrastructure costs with savings of approximately $800 per VM through server consolidation and elimination of standalone storage arrays. VMware's 2025 TCO analysis reports up to 55% infrastructure cost reduction when including hardware, networking, and storage consolidation benefits.",
      },
      {
        title: "Operational Efficiency Gains (53–77%)",
        content:
          "Automated lifecycle management, self-service provisioning, and unified monitoring reduce manual operational tasks. IDC (2024) reports 53% improvement in infrastructure team efficiency. Forrester's VCF Automation study (2024) found 50% faster VM deployment, 60% reduction in infrastructure-related support tickets, and provisioning staff requirements reduced from six personnel to zero through self-service automation. Forrester's VCF Operations study (2024) reports 77% average operational efficiency gains across upgrade, chargeback, and reporting workflows.",
      },
      {
        title: "Downtime Cost Avoidance",
        content: `IDC's 2024 Business Value study found that VCF deployments experience 98% less unplanned downtime. Forrester's VCF Automation study (2024) separately reports 73% reduction in unplanned downtime. This represents significant risk-adjusted savings proportional to ${o}'s hourly downtime cost.`,
      },
      xn(e, a),
    ],
    benchmarkTable: [
      ["3-Year ROI", "171% (Forrester, 2022)", "564% (IDC, 2024)", "610% (IDC NSX study)"],
      ["Payback Period", "12 months (ESG, 2024)", "10 months (IDC, 2024)", "9 months (Forrester, 2022)"],
      ["Infrastructure Cost Reduction", "34% (IDC, 2024)", "47% (ESG, 2024)", "55% (VMware TCO, 2025)"],
      ["Operational Cost Reduction", "42% (IDC, 2024)", "53% (IDC, 2024)", "77% (Forrester Ops, 2024)"],
    ],
    financialNote: `Sources: VMware by Broadcom, "VCF Total Cost of Ownership" (2025); IDC, "The Business Value of VMware Cloud Foundation," Doc #US52312224 (2024); Forrester Consulting, "Total Economic Impact of VCF Automation" (2024); Forrester Consulting, "Total Economic Impact of VCF Operations" (2024); ESG/Omdia, "Analyzing the Economic Benefits of VCF" (2024). All studies commissioned by VMware/Broadcom. Actual results will vary based on ${o}'s specific environment and operational practices.`,
  };
}
function Fn(e, t) {
  const a = t || "the organisation";
  const o =
    e.managementDomain.clusters.reduce((u, m) => u + m.hostCount, 0) +
    e.workloadDomains.reduce((u, m) => u + m.clusters.reduce((p, g) => p + g.hostCount, 0), 0);
  const r = e.managementDomain.clusters.some((u) => {
    var m;
    if ((m = u.stretchedCluster) == null) {
      return undefined;
    } else {
      return m.enabled;
    }
  });
  const c = e.managementDomain.storageType.ftt;
  return [
    {
      title: "Automated Lifecycle Management",
      content: X(e.version ?? "")
        ? `One of the most significant risk vectors in enterprise infrastructure is unpatched or inconsistently patched systems. In VCF 9.1, fleet lifecycle and SDDC lifecycle run inside the VCF Management Services (VCFMS) cluster on the primary instance, alongside identity, log management, LCM, and Depot services. This design applies that lifecycle-services model across all ${o} hosts, reducing the manual coordination and extended maintenance windows traditionally required for infrastructure updates.`
        : `One of the most significant risk vectors in enterprise infrastructure is unpatched or inconsistently patched systems. VMware Cloud Foundation's SDDC Manager automates the entire update lifecycle across compute, storage, networking, and management components with validated, pre-tested update bundles. This design implements automated lifecycle management for all ${o} hosts, eliminating the manual coordination and extended maintenance windows traditionally required for infrastructure updates.`,
    },
    {
      title: "Zero-Trust Security Architecture",
      content:
        "NSX provides distributed firewall and micro-segmentation capabilities that enforce security policies at the individual workload level. Unlike perimeter-only security models, this approach prevents lateral movement between compromised workloads by default. The design includes distributed firewall policies applied to every virtual machine, micro-segmentation between application tiers, encrypted east-west traffic within the data centre, and intrusion detection at the hypervisor level.",
    },
    {
      title: "Business Continuity",
      content: r
        ? `The design implements stretched clustering across two sites with automated failover, providing near-zero RPO and RTO for business-critical workloads. This ensures ${a}'s critical services remain available even during a complete site failure.`
        : `The design implements host-level high availability with automated VM restart, vSphere HA admission control, and FTT=${c} component failure tolerance in the storage tier. This ensures ${a}'s workloads are automatically recovered from hardware failures without manual intervention.`,
    },
    {
      title: "Compliance and Audit Readiness",
      content: `VMware's compliance capabilities provide continuous compliance monitoring with automated drift detection and remediation. The platform monitors the environment against defined security baselines and automatically corrects configuration deviations — ensuring that ${a}'s infrastructure remains audit-ready at all times rather than requiring periodic remediation efforts before assessments.`,
    },
  ];
}
function $n() {
  return {
    intro:
      "The most visible operational transformation is provisioning speed. Current infrastructure provisioning typically requires 3–5 business days involving multiple teams. VMware Cloud Foundation Automation reduces this to under 30 minutes through a self-service catalogue with pre-approved templates.",
    comparisonTable: [
      ["VM Provisioning", "3–5 business days", "< 30 minutes"],
      ["New Environment Setup", "2–4 weeks", "1–2 hours"],
      ["Infrastructure Patching", "2–4 weeks per cycle", "Automated, rolling"],
      ["Capacity Reporting", "Manual, monthly", "Real-time dashboard"],
      ["Incident Detection", "Reactive (user-reported)", "Proactive (AI-driven)"],
      ["Compliance Audit Prep", "2–3 weeks per audit", "Continuous, automated"],
    ],
    selfServiceContent:
      "VCF Automation provides a governance-controlled service catalogue where development teams request infrastructure resources without raising tickets. Standardised blueprints enforce organisational policies (sizing, security, tagging) while eliminating the bottleneck of manual provisioning queues.",
    predictiveOpsContent:
      "VCF Operations applies machine learning to infrastructure telemetry, identifying performance anomalies and capacity constraints before they impact services. This shifts the operations model from reactive incident response to proactive optimisation. IDC's 2024 Business Value study found VCF deployments experience 98% less unplanned downtime, while Forrester's VCF Operations study (2024) reports a fivefold reduction in relative downtime.",
  };
}
function Ln(e, t) {
  var f;
  var y;
  var v;
  var D;
  var V;
  var R;
  var P;
  var H;
  var C;
  const a = e.managementDomain.clusters.reduce((A, G) => A + G.hostCount, 0);
  const o = a + e.workloadDomains.reduce((A, G) => A + G.clusters.reduce((ee, N) => ee + N.hostCount, 0), 0);
  const r = e.managementDomain.architecture === "consolidated" ? "Consolidated" : "Standard";
  const c = e.managementDomain.storageType.type.toUpperCase();
  const i = e.managementDomain.clusters.some((A) => {
    var G;
    if ((G = A.stretchedCluster) == null) {
      return undefined;
    } else {
      return G.enabled;
    }
  });
  const u = (((y = (f = e.fleetConfig) == null ? undefined : f.vcfInstances) == null ? undefined : y.length) ?? 0) > 0;
  const m = X(e.version ?? "");
  const p = u
    ? (((D = (v = e.fleetConfig) == null ? undefined : v.vcfInstances) == null ? undefined : D.length) ?? 0) + 1
    : 1;
  const g = [
    ["VCF Version", e.version],
    ["Architecture Model", r],
    ...(u ? [["VCF Instances", d(p)]] : []),
    ["Management Domains", d(p)],
    ["Management Hosts", d(a)],
    ["Workload Domains", d(((V = e.workloadDomains) == null ? undefined : V.length) ?? 0)],
    ["Total ESX Hosts", d(o)],
    ["Storage Platform", c === "VSAN-ESA" ? "vSAN Express Storage Architecture" : c === "VSAN" ? "vSAN" : c],
    ["Usable Storage Capacity", t ? `${t.totals.totalStorageTB.toFixed(1)} TB` : "See sizing document"],
    [
      "Data Protection Level",
      `Survives ${e.managementDomain.storageType.ftt} simultaneous hardware failure${e.managementDomain.storageType.ftt === 1 ? "" : "s"} without data loss`,
    ],
    ["Network Virtualisation", "NSX"],
  ];
  const w = e.workloadDomains.filter((A) =>
    A.clusters.some((G) => {
      var ee;
      if ((ee = G.supervisorCluster) == null) {
        return undefined;
      } else {
        return ee.enabled;
      }
    }),
  );
  if (w.length > 0) {
    g.push(["Kubernetes Supervisor", `Enabled on ${w.length} workload domain${w.length !== 1 ? "s" : ""}`]);
  }
  const l = [];
  if (i) {
    l.push(
      "The design includes stretched vSAN clustering across two data sites with an independent witness host, providing site-level failover capability for mission-critical workloads.",
    );
  }
  if (u) {
    const A =
      (((P = (R = e.fleetConfig) == null ? undefined : R.vcfInstances) == null ? undefined : P.length) ?? 0) + 1;
    l.push(
      m
        ? `This is a fleet deployment managed through the VCF Management Services (VCFMS) cluster on the primary instance, encompassing ${A} VCF instances with centralised fleet lifecycle, SDDC lifecycle, identity, and log-management services.`
        : `This is a fleet deployment managed by VCF Fleet Manager, encompassing ${A} VCF instances with centralised lifecycle management, identity services, and certificate administration.`,
    );
  }
  if (w.length > 0) {
    const A = ((C = (H = e.vksConfig) == null ? undefined : H.vksClusters) == null ? undefined : C.length) || 0;
    l.push(
      "The design includes vSphere Supervisor for Kubernetes workload management, providing developer self-service through namespaces, VM classes, and declarative cluster provisioning." +
        (A > 0 ? ` ${A} VKS cluster${A !== 1 ? "s" : ""} are pre-configured for container workloads.` : ""),
    );
  }
  return {
    intro: `The proposed architecture deploys VMware Cloud Foundation ${e.version} using a ${r.toLowerCase()} deployment model across ${o} hosts.`,
    designTable: g,
    additionalNotes: l,
  };
}
function _n(e) {
  var v;
  var D;
  var V;
  var R;
  const t = e
    ? e.managementDomain.clusters.reduce((P, H) => P + H.hostCount, 0) +
      e.workloadDomains.reduce((P, H) => P + H.clusters.reduce((C, A) => C + A.hostCount, 0), 0)
    : 30;
  const a = e
    ? (((D = (v = e.fleetConfig) == null ? undefined : v.vcfInstances) == null ? undefined : D.length) ?? 0) > 0
    : false;
  const o = e
    ? (((R = (V = e.fleetConfig) == null ? undefined : V.vcfInstances) == null ? undefined : R.length) ?? 0)
    : 0;
  const r = e ? e.workloadDomains.length > 0 : true;
  const c = e
    ? e.managementDomain.clusters.some((P) => {
        var H;
        if ((H = P.stretchedCluster) == null) {
          return undefined;
        } else {
          return H.enabled;
        }
      }) ||
      e.workloadDomains.some((P) =>
        P.clusters.some((H) => {
          var C;
          if ((C = H.stretchedCluster) == null) {
            return undefined;
          } else {
            return C.enabled;
          }
        }),
      )
    : false;
  let i;
  let u;
  let m;
  let p;
  let g;
  if (t <= 16) {
    i = "1–2 weeks";
    u = "4–8 weeks";
    m = "1–2 weeks";
    p = "2–4 weeks";
    g = "1–2 weeks";
  } else if (t <= 50) {
    i = "2–3 weeks";
    u = "4–8 weeks";
    m = "3–5 weeks";
    p = "4–8 weeks";
    g = "2–3 weeks";
  } else if (t <= 100) {
    i = "3–4 weeks";
    u = "6–12 weeks";
    m = "6–10 weeks";
    p = "6–12 weeks";
    g = "2–4 weeks";
  } else {
    i = "4–6 weeks";
    u = "8–16 weeks";
    m = "10–16 weeks";
    p = "8–16 weeks";
    g = "3–6 weeks";
  }
  let w = "";
  if (a && o > 0) {
    const P = o * 2;
    const H = o * 4;
    w = ` (includes +${P}–${H} weeks for ${o + 1}-instance fleet integration)`;
  }
  let l = "";
  if (c) {
    l = a
      ? ", stretched cluster commissioning"
      : " (includes +1–2 weeks for stretched cluster and witness site commissioning)";
  }
  const f = [
    "Hardware installation, VCF deployment",
    a ? "fleet manager integration, identity federation, certificate administration" : "",
    c ? "witness site commissioning, cross-site validation" : "",
    "platform validation",
  ]
    .filter(Boolean)
    .join(", ");
  const y = [
    [
      "1. Design Validation",
      i,
      "Detailed design review, site readiness assessment, network preparation",
      "Design sign-off",
    ],
    [
      "2. Hardware Procurement",
      `${u} (parallel with Phase 1)`,
      "Server, storage, and network hardware ordering and delivery",
      "Hardware on-site",
    ],
    ["3. Infrastructure Build", `${m}${w}${l}`, f, "Platform operational"],
  ];
  if (r) {
    y.push([
      `${y.length + 1}. Workload Migration`,
      p,
      "Phased workload migration, testing, cutover",
      "Migration complete",
    ]);
  }
  y.push([`${y.length + 1}. Optimisation`, g, "Performance tuning, monitoring, knowledge transfer", "Handover"]);
  return y;
}
function On(e, t) {
  const a = t || "the organisation";
  return {
    recommendation: `Based on the analysis presented in this document, we recommend that ${a} proceed with the VMware Cloud Foundation ${e.version} deployment as designed. The proposed architecture addresses ${a}'s requirements for infrastructure modernisation, operational efficiency, and security compliance, and aligns with industry best practices as validated by independent research from IDC and Forrester.`,
    nextSteps: [
      "Executive approval of the infrastructure investment",
      "Hardware procurement based on the Bill of Materials (provided separately)",
      "Network and facility preparation per the pre-requisites checklist",
      "Project kick-off and implementation scheduling",
    ],
    closingNote:
      "The accompanying High-Level Design and Low-Level Design documents provide the complete technical specifications required for implementation planning.",
  };
}
function zn() {
  return [
    ["Private Cloud", "Organisation-owned infrastructure operated with cloud-like automation and self-service"],
    ["Software-Defined", "Hardware capabilities managed through software, enabling automation and flexibility"],
    ["Micro-segmentation", "Security that protects individual applications rather than just the network perimeter"],
    ["Lifecycle Management", "Automated process for keeping all infrastructure software current and secure"],
    ["Workload Domain", "An isolated resource pool dedicated to a specific set of business applications"],
    ["High Availability", "Automatic recovery from hardware failures without manual intervention"],
    ["Fleet Management", "Centralised management of multiple infrastructure environments from a single console"],
    ["Stretched Cluster", "A resource pool spanning two physical sites for disaster resilience"],
    ["vSAN", "Software-defined storage that uses local disks in servers instead of external storage arrays"],
    ["NSX", "Software-defined networking providing virtual networks and built-in security"],
  ];
}
function Un() {
  return [
    {
      title: "VMware Cloud Foundation Total Cost of Ownership",
      publisher: "VMware by Broadcom",
      date: "September 2025",
      url: "https://www.vmware.com/content/dam/digitalmarketing/vmware/en/pdf/docs/vmw-vcf-tco-whitepaper.pdf",
      notes: "51% TCO savings versus traditional three-tier infrastructure; 55% infrastructure cost reduction.",
    },
    {
      title: "The Total Economic Impact of VMware Cloud Foundation Automation",
      publisher: "Forrester Consulting, commissioned by Broadcom",
      date: "July 2024 (Spotlight update October 2025)",
      url: "https://tei.forrester.com/go/vmware/cloudfoundationautomation/",
      notes:
        "50% faster VM deployment; 60% reduction in infrastructure-related support tickets; 73% reduction in unplanned downtime.",
    },
    {
      title: "The Total Economic Impact of VMware Cloud Foundation Operations",
      publisher: "Forrester Consulting, commissioned by Broadcom",
      date: "April 2024",
      url: "https://tei.forrester.com/go/VMware/CloudFoundationOperations/",
      notes: "77% average operational efficiency gain; fivefold reduction in relative downtime.",
    },
    {
      title: "The Business Value of VMware Cloud Foundation",
      publisher: "IDC, Doc #US52312224",
      date: "August 2024",
      url: "https://www.vmware.com/docs/vmw-white-paper-business-value-of-cloud-foundation",
      notes:
        "564% three-year ROI; 10-month payback; 34% lower infrastructure costs; 42% lower cost of operations; 53% infrastructure team efficiency; 98% less unplanned downtime.",
    },
    {
      title: "The Total Economic Impact of VMware Cloud Foundation",
      publisher: "Forrester Consulting, commissioned by VMware",
      date: "March 2022",
      url: "https://www.vmware.com/docs/vmware-vcf-tei-final",
      notes:
        "171% ROI; $4.8M security benefit; $2.6M compute and storage efficiency benefit. Based on 7 customer interviews.",
    },
    {
      title: "Analyzing the Economic Benefits of VMware Cloud Foundation",
      publisher: "ESG (now Omdia/Informa), commissioned by Broadcom",
      date: "2024",
      url: "https://www.vmware.com/docs/analyzing-the-economic-benefits-of-vmware-cloud-foundation",
      notes: "114% five-year ROI; 47% reduction in capital expenditure; 17.6% reduction in TCO.",
    },
  ];
}
function it(e, t) {
  var o;
  var r;
  var c;
  const a =
    (c = (r = (o = e.enterpriseConfig) == null ? undefined : o.availabilityZones) == null ? undefined : r.zones) == null
      ? undefined
      : c.find((i) => i.id === t);
  return (a == null ? undefined : a.name) || t;
}
function st(e, t) {
  var o;
  var r;
  var c;
  const a =
    (c = (r = (o = e.enterpriseConfig) == null ? undefined : o.faultDomains) == null ? undefined : r.domains) == null
      ? undefined
      : c.find((i) => i.id === t);
  return (a == null ? undefined : a.name) || t;
}
// Sets the document language for label() and renders the generated decisions in it.
function prepareDocumentLanguage(design, metadata, decisions) {
  const lang = (metadata && metadata.documentLanguage) || "en";
  setDocumentLanguage(lang);
  if (lang === "en") return decisions;
  let generated = [];
  try {
    generated = generateDesignDecisions(design);
  } catch {
    // A design the generator cannot read still exports; decisions without a template stay as written.
  }
  const localized = localizeDecisions(decisions, lang, generated);
  for (const d of localized || [])
    for (const field of ["decision", "rationale", "implications"]) markLocalized(d[field]);
  return localized;
}
async function Wn(e, t, a, o, r, c = "standard-hld", i = "all-instances", u = "callout", m) {
  var p;
  var g;
  try {
    r = prepareDocumentLanguage(e, o, r);
    const w = tt(e, i);
    const l = w.length > 1;
    let f;
    if (l) {
      const R = await ge(e);
      const P = await we(e);
      f = await ct(e, w, t, a, o, r, c, R, P, u);
    } else {
      const R = w[0];
      const P = await ge(R.design);
      const H = await we(R.design);
      f = await lt(R.design, t, a, o, r, c, P, H, R.role, u);
    }
    if (m && m > 0 && f.length > 0) {
      const { createDraftWatermarkParagraph: R } = await It(
        async () => {
          const { createDraftWatermarkParagraph: P } = await import("./draftWatermark.jsx");
          return {
            createDraftWatermarkParagraph: P,
          };
        },
        __vite__mapDeps([0, 1, 2]),
      );
      f[0].children.unshift(R(m));
    }
    const y = new je({
      features: {
        updateFields: true,
      },
      styles: {
        paragraphStyles: Ke(),
      },
      sections: f,
    });
    const v = c === "standard-hld" ? "hld" : c === "technical-summary" ? "tech" : "exec";
    const D = l
      ? "-fleet"
      : ((p = w[0]) == null ? undefined : p.name) !== e.name
        ? `-${(g = w[0]) == null ? undefined : g.name.replace(/\s+/g, "-").toLowerCase()}`
        : "";
    const V = await Ze.toBlob(y);
    Mt.saveAs(V, `${e.name.replace(/\s+/g, "-").toLowerCase()}-${v}${D}.docx`);
  } catch (w) {
    throw new Error(`Failed to generate Word document: ${w instanceof Error ? w.message : "Unknown error"}`);
  } finally {
    setDocumentLanguage("en");
  }
}
async function La(e, t, a, o, r, c = "standard-hld", i = "all-instances", u = "callout") {
  r = prepareDocumentLanguage(e, o, r);
  try {
    return await buildWordBlob(e, t, a, o, r, c, i, u);
  } finally {
    setDocumentLanguage("en");
  }
}
async function buildWordBlob(e, t, a, o, r, c, i, u) {
  const m = tt(e, i);
  const p = m.length > 1;
  let g;
  if (p) {
    const l = await ge(e);
    const f = await we(e);
    g = await ct(e, m, t, a, o, r, c, l, f, u);
  } else {
    const l = m[0];
    const f = await ge(l.design);
    const y = await we(l.design);
    g = await lt(l.design, t, a, o, r, c, f, y, l.role, u);
  }
  const w = new je({
    features: {
      updateFields: true,
    },
    styles: {
      paragraphStyles: Ke(),
    },
    sections: g,
  });
  return Ze.toBlob(w);
}
function qn(e, t) {
  const a = t.filter((p) => p.role !== "primary").map((p) => Pt(p.design, false));
  const o = [e, ...a];
  const r = o.reduce(
    (p, g) => ({
      totalHosts: p.totalHosts + g.totals.totalHosts,
      totalCpu: p.totalCpu + g.totals.totalCpu,
      totalRamGB: p.totalRamGB + g.totals.totalRamGB,
      totalStorageTB: p.totalStorageTB + g.totals.totalStorageTB,
      totalDomains: p.totalDomains + g.totals.totalDomains,
      totalClusters: p.totalClusters + g.totals.totalClusters,
      totalWdInfraVMVcpu: (p.totalWdInfraVMVcpu ?? 0) + (g.totals.totalWdInfraVMVcpu ?? 0),
      totalWdInfraVMRamGB: (p.totalWdInfraVMRamGB ?? 0) + (g.totals.totalWdInfraVMRamGB ?? 0),
      totalWdInfraVMStorageGB: (p.totalWdInfraVMStorageGB ?? 0) + (g.totals.totalWdInfraVMStorageGB ?? 0),
    }),
    {
      totalHosts: 0,
      totalCpu: 0,
      totalRamGB: 0,
      totalStorageTB: 0,
      totalDomains: 0,
      totalClusters: 0,
      totalWdInfraVMVcpu: 0,
      totalWdInfraVMRamGB: 0,
      totalWdInfraVMStorageGB: 0,
    },
  );
  const c = o.flatMap((p) => p.workloadDomains);
  const i = o.flatMap((p) => p.appliances.breakdown);
  const u = {
    vcpu: o.reduce((p, g) => p + g.appliances.vcpu, 0),
    ramGB: o.reduce((p, g) => p + g.appliances.ramGB, 0),
    storageGB: o.reduce((p, g) => p + g.appliances.storageGB, 0),
    breakdown: i,
    siteBreakdown: e.appliances.siteBreakdown,
  };
  const m = {
    vcpu: o.reduce((p, g) => p + g.managementVMs.vcpu, 0),
    ramGB: o.reduce((p, g) => p + g.managementVMs.ramGB, 0),
    storageGB: o.reduce((p, g) => p + g.managementVMs.storageGB, 0),
    breakdown: o.flatMap((p) => p.managementVMs.breakdown),
  };
  return {
    managementDomain: e.managementDomain,
    workloadDomains: c,
    totals: r,
    appliances: u,
    managementVMs: m,
  };
}
async function qe(e, t, a) {
  const o = a.get(e.id);
  if (o) {
    return o;
  }
  const r =
    e.role === "primary" && t
      ? t
      : {
          hldImages: await ge(e.design),
          workloadDomainImages: await we(e.design),
        };
  a.set(e.id, r);
  return r;
}
async function ct(e, t, a, o, r, c, i = "standard-hld", u, m, p = "callout") {
  var C;
  var A;
  var G;
  var ee;
  const g = a ? qn(a, t) : null;
  const w = await mt(e, o, r);
  const l =
    t.length > 1
      ? {
          ...e,
          managementDomain: {
            ...e.managementDomain,
            clusters: t.flatMap((N) => {
              var _;
              return ((_ = N.design.managementDomain) == null ? undefined : _.clusters) ?? [];
            }),
            storageClusters: t.flatMap((N) => {
              var _;
              return ((_ = N.design.managementDomain) == null ? undefined : _.storageClusters) ?? [];
            }),
          },
          workloadDomains: t.flatMap((N) => N.design.workloadDomains ?? []),
        }
      : e;
  const f = [];
  if (i === "standard-hld") {
    const N = ut(r);
    if (N.children) {
      f.push(...N.children);
    }
    const _ = Ye();
    if (_.children) {
      f.push(..._.children);
    }
  }
  if (i === "executive-brief") {
    const N = pt(l, g, r);
    if (N.children) {
      f.push(...N.children);
    }
  } else {
    const N = dt(e, g, r);
    if (N.children) {
      f.push(...N.children);
    }
  }
  f.push(B("Fleet Architecture Overview", h.HEADING_1, true));
  const y = t
    .filter((N) => N.role !== "primary")
    .map((N) => ({
      name: N.name,
      role: N.role,
      design: N.design,
    }));
  const v = await Te("architecture-overview", e, {
    instances: y,
  });
  if (v) {
    const N = K(v.metadata);
    f.push(...Z(v.data, v.metadata.title, v.metadata.description, N.width, N.height));
  }
  const D = await Te("fleet-topology", e, {
    instances: y,
  });
  if (D) {
    const N = K(D.metadata);
    f.push(...Z(D.data, D.metadata.title, D.metadata.description, N.width, N.height));
  }
  const V = (C = e.fleetConfig) != null && C.fleetName ? ` "${e.fleetConfig.fleetName}"` : "";
  f.push(
    new s({
      text: `This VCF fleet deployment${V} comprises ${t.length} VCF instance(s) operating as a unified private cloud infrastructure. The fleet architecture enables centralized operations management while providing distributed compute and storage resources across multiple sites or organizational units.`,
      keepNext: true,
      spacing: {
        after: n.medium,
      },
    }),
    new s({
      text: "Fleet Composition",
      heading: h.HEADING_2,
      spacing: {
        before: n.medium,
        after: n.small,
      },
    }),
    new s({
      text: "The following table summarizes each VCF instance in this fleet deployment:",
      spacing: {
        after: n.small,
      },
    }),
  );
  f.push(
    x({
      width: {
        size: 100,
        type: k.PERCENTAGE,
      },
      rows: [
        E(["Instance Name", "Role", "Management Hosts", "Workload Hosts", "Workload Domains"], {
          isHeader: true,
        }),
        ...t.map((N) => {
          var me;
          var de;
          const _ = N.design.managementDomain.clusters.reduce((ie, se) => ie + se.hostCount, 0);
          const O = N.design.workloadDomains.reduce(
            (ie, se) => ie + se.clusters.reduce((q, Ne) => q + Ne.hostCount, 0),
            0,
          );
          return E(
            [
              N.name,
              N.role === "primary" ? "Primary (Fleet Controller)" : "Secondary",
              d(_),
              d(O),
              d((de = (me = N.design) == null ? undefined : me.workloadDomains) == null ? undefined : de.length),
            ],
            {
              isHeader: false,
            },
          );
        }),
      ],
    }),
  );
  f.push(
    b(n.medium),
    new s({
      text: "Fleet Management Model",
      heading: h.HEADING_2,
      spacing: {
        before: n.medium,
        after: n.small,
      },
    }),
    new s({
      text: `In this fleet deployment, the primary instance hosts all fleet-wide Operations & Automation components (${Et(e.version)}). Secondary instances operate autonomously for compute and storage workloads but report to the centralized operations platform on the primary instance.`,
      spacing: {
        after: n.medium,
      },
    }),
  );
  if (i === "standard-hld") {
    const N = rt(l);
    if (N.children) {
      f.push(...N.children);
    }
  }
  const R = t.find((N) => N.role === "primary") || t[0];
  const P = new Map();
  if (i === "executive-brief") {
    const N = [
      ft(l, g, r, c),
      ht(l, g, r, c),
      ot(l),
      gt(l, r, c),
      wt(c),
      vt(l, g, t.length > 1 ? undefined : u, c),
      yt(l),
      St(l, r),
      Ct(),
      bt(),
    ];
    for (const _ of N) {
      if (_.children) {
        f.push(..._.children);
      }
    }
  } else {
    if (i === "standard-hld") {
      f.push(
        B("Fleet Operations & Automation", h.HEADING_1, true),
        new s({
          text: `Fleet-wide Operations & Automation components are deployed on the primary instance (${R.name}) and provide centralized observability, automation, and identity services for all instances in the fleet.`,
          spacing: {
            after: n.medium,
          },
        }),
      );
      const N = await qe(
        R,
        u
          ? {
              hldImages: u,
              workloadDomainImages: m ?? new Map(),
            }
          : undefined,
        P,
      );
      const _ = Dt(R.design, "primary", N.hldImages);
      if (_.children) {
        const O = _.children;
        f.push(...O.slice(2));
      }
    }
    for (const N of t) {
      f.push(
        be(),
        new s({
          children: [
            new T({
              text: `INSTANCE: ${N.name.toUpperCase()}`,
              bold: true,
              size: 32,
              color: F.primary.replace("#", ""),
            }),
          ],
          spacing: {
            before: n.large,
            after: n.small,
          },
          border: {
            bottom: {
              style: "single",
              size: 12,
              color: F.primary.replace("#", ""),
            },
          },
        }),
        new s({
          children: [
            new T({
              text: "Role: ",
              bold: true,
            }),
            new T({
              text: N.role === "primary" ? "Primary Instance (Fleet Controller)" : "Secondary Instance",
            }),
            new T({
              text: "  |  ",
            }),
            new T({
              text: "Management Hosts: ",
              bold: true,
            }),
            new T({
              text: d(
                (ee = (G = (A = N.design) == null ? undefined : A.managementDomain) == null ? undefined : G.clusters) ==
                  null
                  ? undefined
                  : ee.reduce((q, Ne) => q + Ne.hostCount, 0),
              ),
            }),
          ],
          spacing: {
            after: n.medium,
          },
        }),
      );
      const _ = await Te("architecture-overview", N.design, {
        instanceOnly: true,
      });
      const O = await qe(
        N,
        u
          ? {
              hldImages: u,
              workloadDomainImages: m ?? new Map(),
            }
          : undefined,
        P,
      );
      if (_) {
        const q = K(_.metadata);
        f.push(...Z(_.data, _.metadata.title, _.metadata.description, q.width, q.height));
      }
      const me = ke(N.design, O.hldImages);
      if (me.children) {
        const q = me.children;
        f.push(...q.slice(1));
      }
      const de = xe(N.design, O.hldImages);
      if (de.children) {
        f.push(...de.children);
      }
      const ie = Ge(N.design, O.hldImages);
      if (ie.children) {
        f.push(...ie.children);
      }
      const se = Ie(N.design, O.hldImages, undefined, "callout", i === "standard-hld");
      if (se.children) {
        f.push(...se.children);
      }
      if (_e(N.design)) {
        const q = at(N.design, O.hldImages);
        if (q.children) {
          f.push(...q.children);
        }
      }
      if (N.design.workloadDomains.length > 0) {
        const q = At(N.design, O.hldImages, O.workloadDomainImages);
        if (q.children) {
          f.push(...q.children);
        }
      }
      if (Nt(N.design)) {
        const q = Tt(N.design);
        if (q.children) {
          f.push(...q.children);
        }
      }
    }
    if (g) {
      const N = Me(g);
      if (N.children) {
        f.push(...N.children);
      }
    }
    if (i === "standard-hld") {
      const N = Pe(R.design, true);
      if (N.children) {
        f.push(...N.children);
      }
    }
  }
  const H = {
    properties: {
      page: {
        margin: {
          top: 1440,
          bottom: 1440,
          left: 1440,
          right: 1440,
        },
      },
    },
    headers: {
      default: await Je(o, `${e.name} - Fleet ${i === "executive-brief" ? "Executive Brief" : "HLD"}`, r),
    },
    footers: {
      default: Qe(r),
    },
    children: f,
  };
  return [w, H];
}
async function lt(e, t, a, o, r, c = "standard-hld", i, u, m = "primary", p = "callout") {
  const g = Xn(e, t, o, r, c, i, u, m, p);
  const w = [];
  g.forEach((f) => {
    if (f.children) {
      w.push(...f.children);
    }
  });
  const l = {
    properties: {
      page: {
        margin: {
          top: 1440,
          bottom: 1440,
          left: 1440,
          right: 1440,
        },
      },
    },
    headers: {
      default: await Je(a, `${e.name} - HLD`, o),
    },
    footers: {
      default: Qe(o),
    },
    children: w,
  };
  return [await mt(e, a, o), l];
}
function Xn(e, t, a, o, r = "standard-hld", c, i, u = "primary", m = "callout") {
  var p;
  var g;
  var w;
  switch (r) {
    case "executive-brief":
      return [
        pt(e, t, a),
        ft(e, t, a, o),
        ht(e, t, a, o),
        ot(e),
        gt(e, a, o),
        wt(o),
        vt(e, t, c, o),
        yt(e),
        St(e, a),
        Ct(),
        bt(),
      ];
    case "technical-summary":
      return [
        Xe(e, undefined, c),
        ke(e, c),
        xe(e, c),
        Ge(e, c),
        Ie(e, c),
        ...(Oe(e.version, e.posture) ? [We(e)] : []),
        ...(t ? [Me(t)] : []),
        Pe(e),
      ];
    case "standard-hld":
    default: {
      const l = kn(o);
      return [
        ut(a),
        Ye(),
        dt(e, t, a),
        Yn(e, t, a),
        Xe(e, o, c),
        ke(e, c, o, m),
        xe(e, c, o, m),
        Ge(e, c, o, m),
        Ie(e, c, o, m, true),
        ...(_e(e) ? [at(e, c)] : []),
        ...((w =
          (g = (p = e.enterpriseConfig) == null ? undefined : p.nsxAdvanced) == null ? undefined : g.securityConfig) !=
          null && w.dfwEnabled
          ? [ta(e, o, m)]
          : []),
        Dt(e, u, c, o, m),
        ...(e.workloadDomains.length > 0 ? [At(e, c, i)] : []),
        ...(Nt(e) ? [Tt(e)] : []),
        ...(t ? [Me(t)] : []),
        ...(Rt(e) ? [Zn(e, c)] : []),
        ...(Oe(e.version, e.posture) ? [We(e)] : []),
        rt(e),
        ...(l ? [l] : []),
        Pe(e, true),
      ];
    }
  }
}
function jn(e) {
  const t = e == null ? undefined : e.get("site-topology");
  if (!t) {
    return [];
  }
  const a = K(t.metadata);
  return Z(t.data, t.metadata.title, t.metadata.description, a.width, a.height);
}
function Zn(e, t) {
  const a = e.siteProtection;
  const o =
    a.protectionType === "both"
      ? "VMware Live Site Recovery + vSphere Replication"
      : a.protectionType === "srm"
        ? "VMware Live Site Recovery (orchestration)"
        : "vSphere Replication only";
  const r = Lt(e) || "Not specified";
  const c = _t(e);
  const i = [
    ["Protection Type", o],
    ["Recovery Site", r],
  ];
  if (c) {
    i.push(["Recovery Site Location", c]);
  }
  i.push(["Target RPO", typeof a.rpoMinutes == "number" ? `${a.rpoMinutes} minutes` : "Not set"]);
  i.push(["Target RTO", typeof a.rtoMinutes == "number" ? `${a.rtoMinutes} minutes` : "Not set"]);
  return {
    children: [
      B("Disaster Recovery", h.HEADING_1, true),
      new s({
        text: "Site protection through VMware Live Recovery — VMware Live Site Recovery orchestration (formerly SRM) over vSphere Replication, with a paired recovery site.",
        spacing: {
          after: n.medium,
        },
      }),
      ...jn(t),
      $(i),
      new s({
        text: "VCF 9.1 extends vSAN Replication to workloads on any source storage when the replication target is vSAN ESA. Standard vSphere Replication minimum RPO is 5 minutes.",
        spacing: {
          before: n.medium,
          after: n.medium,
        },
      }),
      ...Yt(e),
      ...Qt(e),
      ...Jt(e),
      ...en(e),
    ],
  };
}
function ut(e) {
  return {
    children: [
      B("Document Control", h.HEADING_1, true),
      new s({
        text: "Version History",
        heading: h.HEADING_2,
        spacing: {
          before: n.large,
          after: n.medium,
        },
      }),
      wa((e == null ? undefined : e.versionHistory) || []),
      b(n.large),
      new s({
        text: "Document Approval",
        heading: h.HEADING_2,
        spacing: {
          after: n.medium,
        },
      }),
      new s({
        text: "The following stakeholders have reviewed and approved this document:",
        spacing: {
          after: n.small,
        },
      }),
      va(),
      b(n.large),
      new s({
        text: "Distribution List",
        heading: h.HEADING_2,
        spacing: {
          after: n.medium,
        },
      }),
      new s({
        text: "This document is distributed to the following recipients:",
        spacing: {
          after: n.small,
        },
      }),
      ya(),
    ],
  };
}
async function _a(e, t) {
  return Wn(e, t);
}
async function mt(e, t, a) {
  const { topElements: o, bottomElements: r } = await Ut(e.name, e.version, t, a);
  const c = [...o, Wt("High-Level Design Document"), qt(e.version), ...r];
  return {
    properties: {
      titlePage: true,
      page: {
        margin: {
          top: 1440,
          bottom: 1440,
          left: 1440,
          right: 1440,
        },
      },
    },
    headers: {
      default: Ue(),
      first: Ue(),
    },
    footers: {
      default: ze(),
      first: ze(),
    },
    children: c,
  };
}
function dt(e, t, a) {
  const o = Xt(e, t, a == null ? undefined : a.clientName);
  const r = [B("Executive Summary", h.HEADING_1, true)];
  if (e.labMode) {
    r.push(
      new s({
        children: [
          new T({
            text: "LAB/HOMELAB DISCLAIMER: ",
            bold: true,
            color: "FF0000",
            size: W.small,
          }),
          new T({
            text: "This design is configured for LAB/HOMELAB use and does not meet production requirements.",
            color: "FF0000",
            size: W.small,
          }),
        ],
        spacing: {
          after: n.medium,
        },
        border: {
          top: {
            style: "single",
            size: 6,
            color: "FF0000",
          },
          bottom: {
            style: "single",
            size: 6,
            color: "FF0000",
          },
          left: {
            style: "single",
            size: 6,
            color: "FF0000",
          },
          right: {
            style: "single",
            size: 6,
            color: "FF0000",
          },
        },
        shading: {
          fill: "FFF0F0",
        },
      }),
    );
  }
  r.push(
    new s({
      text: o.overview,
      keepNext: true,
      spacing: {
        after: n.medium,
      },
    }),
    new s({
      text: "Project Scope",
      heading: h.HEADING_2,
      spacing: {
        before: n.medium,
        after: n.small,
      },
    }),
    new s({
      text: o.scope,
      keepNext: true,
      spacing: {
        after: n.medium,
      },
    }),
    new s({
      text: "Deployment Objectives",
      heading: h.HEADING_2,
      spacing: {
        before: n.medium,
        after: n.small,
      },
    }),
  );
  o.objectives.forEach((i) => {
    r.push(
      new s({
        text: `• ${i}`,
        spacing: {
          after: n.small,
        },
      }),
    );
  });
  Cn(e).forEach((i) => {
    r.push(
      new s({
        text: `• ${i}`,
        spacing: {
          after: n.small,
        },
      }),
    );
  });
  if (t) {
    r.push(
      new s({
        text: "Key Metrics",
        heading: h.HEADING_2,
        spacing: {
          before: n.medium,
          after: n.small,
        },
      }),
    );
    const i = e.managementDomain.clusters.reduce((u, m) => u + m.hostCount, 0);
    r.push(Kn(e, t, i));
  }
  r.push(
    new s({
      text: "Critical Success Factors",
      heading: h.HEADING_2,
      spacing: {
        before: n.medium,
        after: n.small,
      },
    }),
  );
  o.successFactors.forEach((i, u) => {
    r.push(
      new s({
        text: `• ${i}`,
        keepNext: u < o.successFactors.length - 1,
        spacing: {
          after: n.small,
        },
      }),
    );
  });
  return {
    properties: {},
    children: r,
  };
}
function Kn(e, t, a) {
  var r;
  const o = bn(e);
  return x({
    width: {
      size: 100,
      type: k.PERCENTAGE,
    },
    rows: [
      S(["Metric", "Value"], true),
      S(["VCF Version", e.version]),
      S(["Architecture Model", e.managementDomain.architecture === "consolidated" ? "Consolidated" : "Standard"]),
      S(["Management Domain Hosts", d(a)]),
      S(["Workload Domains", d((r = e.workloadDomains) == null ? undefined : r.length)]),
      S(["Total Hosts", d(t.totals.totalHosts)]),
      S(["Total pCPU Capacity (Physical Cores)", d(t.totals.totalCpu)]),
      S(["Total Memory (GB)", d(t.totals.totalRamGB)]),
      S(["Total Storage (TB)", (t.totals.totalStorageTB ?? 0).toFixed(1)]),
      S([
        "Primary Storage Type",
        ae(e.managementDomain.clusters[0], e.managementDomain.storageType).type.toUpperCase(),
      ]),
      ...o.map(([c, i]) => S([c, i])),
    ],
  });
}
function pt(e, t, a) {
  const o = Vn(e, t, a == null ? undefined : a.clientName);
  const r = [B("Executive Summary", h.HEADING_1, true)];
  o.overview
    .split(
      `

`,
    )
    .forEach((c) => {
      r.push(
        new s({
          text: c,
          spacing: {
            after: n.medium,
          },
        }),
      );
    });
  r.push(
    new s({
      text: "Key Metrics at a Glance",
      heading: h.HEADING_2,
      spacing: {
        before: n.medium,
        after: n.small,
      },
    }),
    $(o.metricsTable),
  );
  return {
    properties: {},
    children: r,
  };
}
function ft(e, t, a, o) {
  const r = Hn(e, t, a == null ? undefined : a.clientName);
  const c = [B("Business Drivers and Strategic Context", h.HEADING_1, true)];
  r.forEach((i) => {
    c.push(
      new s({
        text: i.title,
        heading: h.HEADING_2,
        spacing: {
          before: n.medium,
          after: n.small,
        },
      }),
      new s({
        text: i.content,
        spacing: {
          after: n.medium,
        },
      }),
    );
  });
  c.push(...Se(o, "createBusinessDriversSection"));
  return {
    properties: {},
    children: c,
  };
}
function ht(e, t, a, o) {
  const r = Bn(e, t, a == null ? undefined : a.clientName);
  const c = [
    B("Financial Impact and ROI Analysis", h.HEADING_1, true),
    new s({
      text: r.intro,
      spacing: {
        after: n.medium,
      },
    }),
  ];
  r.categories.forEach((i) => {
    c.push(
      new s({
        text: i.title,
        heading: h.HEADING_2,
        spacing: {
          before: n.medium,
          after: n.small,
        },
      }),
      new s({
        text: i.content,
        spacing: {
          after: n.medium,
        },
      }),
    );
  });
  c.push(
    new s({
      text: "Industry Benchmark Ranges",
      heading: h.HEADING_2,
      spacing: {
        before: n.medium,
        after: n.small,
      },
    }),
    x({
      width: {
        size: 100,
        type: k.PERCENTAGE,
      },
      rows: [
        E(["Metric", "Conservative", "Expected", "Optimistic"], {
          isHeader: true,
        }),
        ...r.benchmarkTable.map(([i, u, m, p], g) =>
          E([i, u, m, p], {
            rowIndex: g,
          }),
        ),
      ],
    }),
    new s({
      children: [
        new T({
          text: r.financialNote,
          italics: true,
          color: F.muted,
          size: W.small,
        }),
      ],
      spacing: {
        before: n.small,
        after: n.medium,
      },
    }),
  );
  c.push(...Se(o, "createFinancialImpactSection"));
  return {
    properties: {},
    children: c,
  };
}
function gt(e, t, a) {
  const o = Fn(e, t == null ? undefined : t.clientName);
  const r = [B("Risk Reduction and Compliance", h.HEADING_1, true)];
  o.forEach((c) => {
    r.push(
      new s({
        text: c.title,
        heading: h.HEADING_2,
        spacing: {
          before: n.medium,
          after: n.small,
        },
      }),
      new s({
        text: c.content,
        spacing: {
          after: n.medium,
        },
      }),
    );
  });
  r.push(...Se(a, "createRiskReductionSection"));
  return {
    properties: {},
    children: r,
  };
}
function wt(e) {
  const t = $n();
  const a = [
    B("Operational Transformation", h.HEADING_1, true),
    new s({
      text: t.intro,
      spacing: {
        after: n.medium,
      },
    }),
  ];
  a.push(
    x({
      width: {
        size: 100,
        type: k.PERCENTAGE,
      },
      rows: [
        E(["Operational Metric", "Current State (Typical)", "With VCF"], {
          isHeader: true,
        }),
        ...t.comparisonTable.map(([o, r, c], i) =>
          E([o, r, c], {
            rowIndex: i,
          }),
        ),
      ],
    }),
  );
  a.push(
    new s({
      text: "Developer Self-Service",
      heading: h.HEADING_2,
      spacing: {
        before: n.medium,
        after: n.small,
      },
    }),
    new s({
      text: t.selfServiceContent,
      spacing: {
        after: n.medium,
      },
    }),
    new s({
      text: "Predictive Operations",
      heading: h.HEADING_2,
      spacing: {
        before: n.medium,
        after: n.small,
      },
    }),
    new s({
      text: t.predictiveOpsContent,
      spacing: {
        after: n.medium,
      },
    }),
  );
  a.push(...Se(e, "createOperationalTransformationSection"));
  return {
    properties: {},
    children: a,
  };
}
function vt(e, t, a, o) {
  const r = Ln(e, t);
  const c = [
    B("Design Summary", h.HEADING_1, true),
    new s({
      text: r.intro,
      spacing: {
        after: n.medium,
      },
    }),
    $(r.designTable),
  ];
  const i = a == null ? undefined : a.get("architecture-overview");
  if (i) {
    const u = K(i.metadata);
    c.push(...Z(i.data, i.metadata.title, i.metadata.description, u.width, u.height));
  }
  r.additionalNotes.forEach((u) => {
    c.push(
      new s({
        text: u,
        spacing: {
          after: n.medium,
        },
      }),
    );
  });
  c.push(
    new s({
      children: [
        new T({
          text: "A detailed technical design document (High-Level Design) accompanies this executive overview and provides the complete specifications required for implementation.",
          italics: true,
          color: F.muted,
        }),
      ],
      spacing: {
        before: n.small,
        after: n.medium,
      },
    }),
  );
  c.push(...Se(o, "createExecutiveDesignSummarySection"));
  return {
    properties: {},
    children: c,
  };
}
function yt(e) {
  const t = _n(e);
  const a = t.map(([, i]) => {
    const u = i.match(/(\d+)–(\d+)/);
    if (u) {
      return [parseInt(u[1]), parseInt(u[2])];
    } else {
      return [0, 0];
    }
  });
  const o = a.reduce((i, [u]) => i + u, 0);
  const r = a.reduce((i, [, u]) => i + u, 0);
  const c = [
    B("Implementation Roadmap", h.HEADING_1, true),
    new s({
      text: "The following high-level roadmap outlines the key phases and milestones for the infrastructure deployment. Durations are indicative estimates that should be validated during project scoping.",
      keepNext: true,
      spacing: {
        after: n.medium,
      },
    }),
    x({
      width: {
        size: 100,
        type: k.PERCENTAGE,
      },
      rows: [
        E(["Phase", "Duration", "Key Activities", "Milestone"], {
          isHeader: true,
        }),
        ...t.map(([i, u, m, p], g) =>
          E([i, u, m, p], {
            rowIndex: g,
          }),
        ),
      ],
    }),
    new s({
      text: `Total estimated duration: ${o}–${r} weeks from procurement to full operational capability.`,
      spacing: {
        before: n.medium,
        after: n.medium,
      },
    }),
  ];
  return {
    properties: {},
    children: c,
  };
}
function St(e, t) {
  const a = On(e, t == null ? undefined : t.clientName);
  const o = [
    B("Recommendations and Next Steps", h.HEADING_1, true),
    new s({
      text: a.recommendation,
      spacing: {
        after: n.medium,
      },
    }),
    new s({
      text: "Recommended Next Steps",
      heading: h.HEADING_2,
      spacing: {
        before: n.medium,
        after: n.small,
      },
    }),
  ];
  a.nextSteps.forEach((r, c) => {
    o.push(
      new s({
        text: `${c + 1}. ${r}`,
        spacing: {
          after: n.small,
        },
      }),
    );
  });
  o.push(
    new s({
      text: a.closingNote,
      spacing: {
        before: n.medium,
        after: n.medium,
      },
    }),
  );
  return {
    properties: {},
    children: o,
  };
}
function Ct() {
  const e = zn();
  const t = [
    B("Glossary of Terms", h.HEADING_1, true),
    new s({
      text: "The following terms are used throughout this document. Definitions are provided in business context for non-technical readers.",
      keepNext: true,
      spacing: {
        after: n.medium,
      },
    }),
    x({
      width: {
        size: 100,
        type: k.PERCENTAGE,
      },
      rows: [
        E(["Term", "Definition"], {
          isHeader: true,
        }),
        ...e.map(([a, o], r) =>
          E([a, o], {
            rowIndex: r,
          }),
        ),
      ],
    }),
  ];
  return {
    properties: {},
    children: t,
  };
}
function bt() {
  const e = Un();
  const t = [
    B("Sources and References", h.HEADING_1, true),
    new s({
      text: "The financial benchmarks and industry statistics cited in this document are drawn from the following published analyst studies. All studies were commissioned by VMware or Broadcom.",
      keepNext: true,
      spacing: {
        after: n.medium,
      },
    }),
  ];
  e.forEach((a, o) => {
    t.push(
      new s({
        children: [
          new T({
            text: `${o + 1}. `,
            bold: true,
            size: W.normal,
          }),
          new T({
            text: a.title,
            bold: true,
            italics: true,
            size: W.normal,
          }),
        ],
        spacing: {
          before: n.small,
          after: 40,
        },
      }),
      new s({
        children: [
          new T({
            text: `${a.publisher}, ${a.date}`,
            size: W.normal,
            color: F.muted,
          }),
        ],
        spacing: {
          after: 40,
        },
      }),
      new s({
        children: [
          new T({
            text: "Key findings: ",
            bold: true,
            size: W.small,
            color: F.muted,
          }),
          new T({
            text: a.notes,
            size: W.small,
            color: F.muted,
          }),
        ],
        spacing: {
          after: 40,
        },
      }),
      new s({
        children: [
          new Ot({
            children: [
              new T({
                text: a.url,
                size: W.small,
                color: "1E3A8A",
                underline: {
                  type: "single",
                },
              }),
            ],
            link: a.url,
          }),
        ],
        spacing: {
          after: n.small,
        },
      }),
    );
  });
  return {
    properties: {},
    children: t,
  };
}
function Yn(e, t, a) {
  const o = Kt(e, t, a == null ? undefined : a.clientName);
  const r = [
    B("Requirements", h.HEADING_1, true),
    new s({
      text: "This section documents the requirements that drive the VCF design decisions. Requirements are categorized as Business, Technical, and Solution-specific.",
      keepNext: true,
      spacing: {
        after: n.medium,
      },
    }),
    new s({
      text: "Business Requirements",
      heading: h.HEADING_2,
      spacing: {
        before: n.medium,
        after: n.small,
      },
    }),
    new s({
      text: "Business requirements define the organizational objectives and drivers for the VCF deployment.",
      keepNext: true,
      spacing: {
        after: n.small,
      },
    }),
    Ee(o.businessRequirements),
    b(n.medium),
    new s({
      text: "Technical Requirements",
      heading: h.HEADING_2,
      spacing: {
        before: n.medium,
        after: n.small,
      },
    }),
    new s({
      text: "Technical requirements specify the infrastructure capabilities needed to support business objectives.",
      keepNext: true,
      spacing: {
        after: n.small,
      },
    }),
    Ee(o.technicalRequirements),
    b(n.medium),
    new s({
      text: "Solution Requirements",
      heading: h.HEADING_2,
      spacing: {
        before: n.medium,
        after: n.small,
      },
    }),
    new s({
      text: "Solution requirements define the specific VMware Cloud Foundation configuration parameters.",
      keepNext: true,
      spacing: {
        after: n.small,
      },
    }),
    Ee(o.solutionRequirements),
  ];
  return {
    properties: {},
    children: r,
  };
}
function Ee(e) {
  return x({
    width: {
      size: 100,
      type: k.PERCENTAGE,
    },
    rows: [S(["ID", "Requirement", "Priority"], true), ...e.map((t) => S([t.id, t.requirement, t.priority]))],
  });
}
function Xe(e, t, a) {
  const o = [B("Design Overview", h.HEADING_1, true)];
  const r = a == null ? undefined : a.get("architecture-overview");
  if (r) {
    const c = K(r.metadata);
    o.push(...Z(r.data, r.metadata.title, r.metadata.description, c.width, c.height));
  }
  o.push(
    new s({
      text: "Design Objectives",
      heading: h.HEADING_2,
      spacing: {
        before: n.medium,
        after: n.small,
      },
    }),
    new s({
      text: ne.objectivesIntro,
      spacing: {
        after: n.medium,
      },
    }),
  );
  ne.objectives.forEach((c) => {
    o.push(
      new s({
        children: [
          new T({
            text: `• ${c.title}: `,
            bold: true,
          }),
          new T({
            text: c.description,
          }),
        ],
        spacing: {
          after: n.small,
        },
      }),
    );
  });
  o.push(
    new s({
      text: "Design Assumptions",
      heading: h.HEADING_2,
      spacing: {
        before: n.medium,
        after: n.small,
      },
    }),
  );
  o.push(
    new s({
      text: ne.assumptionsIntro,
      spacing: {
        after: n.medium,
      },
    }),
  );
  ne.assumptions.forEach((c, i) => {
    o.push(
      new s({
        text: `• ${c}`,
        keepNext: i < ne.assumptions.length - 1,
        spacing: {
          after: n.small,
        },
      }),
    );
  });
  o.push(
    new s({
      text: "Design Constraints",
      heading: h.HEADING_2,
      spacing: {
        before: n.medium,
        after: n.small,
      },
    }),
  );
  o.push(
    new s({
      text: `• VCF Version: ${e.version}`,
      spacing: {
        after: n.small,
      },
    }),
  );
  o.push(
    new s({
      text: `• Architecture Model: ${e.managementDomain.architecture === "consolidated" ? "Consolidated" : "Standard"}`,
      spacing: {
        after: n.small,
      },
    }),
  );
  o.push(
    new s({
      text: `• Primary Storage Type: ${ae(e.managementDomain.clusters[0], e.managementDomain.storageType).type.toUpperCase()}`,
      spacing: {
        after: n.small,
      },
    }),
  );
  ne.constraints.forEach((c, i) => {
    o.push(
      new s({
        text: `• ${c}`,
        keepNext: i < ne.constraints.length - 1,
        spacing: {
          after: n.small,
        },
      }),
    );
  });
  if (t && t.length > 0) {
    o.push(be());
    o.push(
      new s({
        text: label("decisions.heading"),
        heading: h.HEADING_2,
        spacing: {
          after: n.small,
        },
      }),
    );
    o.push(
      new s({
        text: label("decisions.intro"),
        keepNext: true,
        spacing: {
          after: n.small,
        },
      }),
    );
    o.push(na(t));
  }
  return {
    properties: {},
    children: o,
  };
}
function ke(e, t, a, o = "callout") {
  var g;
  const r = e.managementDomain;
  const c = le(r);
  const i = (r.clusters ?? []).reduce((w, l) => w + l.hostCount, 0);
  const u = [
    B("Management Domain Design", h.HEADING_1, true),
    L(U(e.version, "managementDomain"), {
      after: n.medium,
    }),
  ];
  const m = t == null ? undefined : t.get("management-domain");
  if (m) {
    const w = K(m.metadata);
    u.push(...Z(m.data, m.metadata.title, undefined, w.width, w.height));
  }
  u.push(
    new s({
      text: "Management Domain Configuration",
      heading: h.HEADING_2,
      spacing: {
        before: n.medium,
        after: n.small,
      },
    }),
    L(U(e.version, "managementConfig"), {
      after: n.small,
    }),
    $([
      ["Cluster Count", d((g = r.clusters) == null ? undefined : g.length)],
      ["Architecture Model", r.architecture === "consolidated" ? "Consolidated" : "Standard"],
      ["Total Host Count", d(i)],
      ["HA Enabled", c ? (c.haEnabled ? "Yes" : "No") : d(undefined)],
      ["DRS Enabled", c ? (c.drsEnabled ? "Yes" : "No") : d(undefined)],
    ]),
    b(n.medium),
    new s({
      text: "vCenter Server Design",
      heading: h.HEADING_2,
      spacing: {
        before: n.medium,
        after: n.small,
      },
    }),
    L(U(e.version, "vcenter"), {
      after: n.medium,
    }),
    new s({
      text: "NSX Manager Design",
      heading: h.HEADING_2,
      spacing: {
        before: n.medium,
        after: n.small,
      },
    }),
    L(U(e.version, "nsx"), {
      after: n.medium,
    }),
  );
  const p = re(a, "createManagementDesignSection");
  if (p.length > 0) {
    u.push(...ue(p, o));
  }
  return {
    properties: {},
    children: u,
  };
}
function Qn(e) {
  const t = [
    ...e.managementDomain.clusters.map((o) => ({
      cluster: o,
      domainLabel: "Management Domain",
    })),
    ...e.workloadDomains.flatMap((o) =>
      o.clusters.map((r) => ({
        cluster: r,
        domainLabel: `Workload Domain ${o.name}`,
      })),
    ),
  ];
  const a = t.reduce((o, { cluster: r }) => {
    o.set(r.name, (o.get(r.name) ?? 0) + 1);
    return o;
  }, new Map());
  return t.flatMap(({ cluster: o, domainLabel: r }) => {
    const c = o.hostSpec.memoryTiering;
    if ((c == null ? undefined : c.enabled) !== true) {
      return [];
    }
    const i = c.dramNvmeRatio;
    const u = $t(i);
    return [
      {
        clusterName: (a.get(o.name) ?? 0) > 1 ? `${r} / ${o.name}` : o.name,
        hostCount: o.hostCount,
        ramGB: o.hostSpec.ramGB,
        tierSize: `${Ft(i)}% (1:${u} DRAM:NVMe)`,
        nvmeTierGB: Bt(o.hostSpec.ramGB, i),
        effectiveMemoryPerHostGB: o.hostSpec.ramGB * (1 + u),
      },
    ];
  });
}
function Jn(e) {
  return x({
    width: {
      size: 100,
      type: k.PERCENTAGE,
    },
    rows: [
      S(
        [
          "Cluster",
          "Hosts",
          "DRAM per Host (GB)",
          "Tier Size (tier_size_pct)",
          "NVMe Tier per Host (GB)",
          `Effective Memory per Host (GB) ${et}`,
        ],
        true,
      ),
      ...e.map((t) =>
        S([t.clusterName, d(t.hostCount), d(t.ramGB), t.tierSize, d(t.nvmeTierGB), d(t.effectiveMemoryPerHostGB)]),
      ),
    ],
  });
}
function xe(e, t, a, o = "callout") {
  var g;
  var w;
  var l;
  const r = (g = le(e.managementDomain)) == null ? undefined : g.hostSpec;
  const c = (e.managementDomain.clusters ?? []).reduce((f, y) => f + y.hostCount, 0);
  const i = Qn(e);
  const u = [
    B("Compute Architecture", h.HEADING_1, true),
    L(U(e.version, "compute"), {
      after: n.medium,
    }),
  ];
  const m = t == null ? undefined : t.get("compute-architecture");
  if (m) {
    const f = K(m.metadata);
    u.push(...Z(m.data, m.metadata.title, undefined, f.width, f.height));
  }
  u.push(
    new s({
      text: "Host Hardware Specifications",
      heading: h.HEADING_2,
      spacing: {
        before: n.medium,
        after: n.small,
      },
    }),
    L(U(e.version, "hostHardware"), {
      after: n.small,
    }),
    $([
      ["pCPU Sockets", d(r == null ? undefined : r.cpuSockets)],
      ["Cores per Socket", d(r == null ? undefined : r.coresPerSocket)],
      [
        "Total Cores per Host",
        d(r != null && r.cpuSockets && r != null && r.coresPerSocket ? r.cpuSockets * r.coresPerSocket : undefined),
      ],
      ["RAM per Host (GB)", d(r == null ? undefined : r.ramGB)],
      ["NIC Count", d(r == null ? undefined : r.nicCount)],
      ["NIC Speed (Gbps)", d(r == null ? undefined : r.nicSpeedGbps)],
    ]),
    b(n.medium),
    new s({
      text: "Cluster Configuration",
      heading: h.HEADING_2,
      spacing: {
        before: n.medium,
        after: n.small,
      },
    }),
    L(U(e.version, "cluster"), {
      after: n.small,
    }),
    new s({
      text: `This design deploys ${c} ESX hosts across ${e.managementDomain.clusters.length} cluster(s) in the management domain. The cluster configuration below defines the resource management behavior.`,
      keepNext: true,
      spacing: {
        after: n.small,
      },
    }),
    new s({
      text: "HA/DRS Settings",
      heading: h.HEADING_3,
      spacing: {
        before: n.small,
        after: n.small,
      },
    }),
    $([
      ["vSphere HA", (w = le(e.managementDomain)) != null && w.haEnabled ? "Enabled" : "Disabled"],
      ["vSphere DRS", (l = le(e.managementDomain)) != null && l.drsEnabled ? "Enabled" : "Disabled"],
      ["DRS Automation Level", "Fully Automated"],
      ["HA Admission Control", "Enabled"],
      ["Host Failures to Tolerate", "1"],
    ]),
  );
  if (i.length > 0) {
    u.push(
      b(n.small),
      new s({
        text: "NVMe Memory Tiering",
        heading: h.HEADING_3,
        spacing: {
          before: n.small,
          after: n.small,
        },
      }),
      new s({
        text: `The following clusters enable NVMe memory tiering. Effective memory figures are reported as DRAM plus NVMe tier ${et}.`,
        keepNext: true,
        spacing: {
          after: n.small,
        },
      }),
      Jn(i),
      new s({
        text: `Per VMware documentation, ${jt}.`,
        spacing: {
          before: n.small,
          after: n.small,
        },
      }),
    );
  }
  const p = re(a, "createComputeDesignSection");
  if (p.length > 0) {
    u.push(...ue(p, o));
  }
  return {
    properties: {},
    children: u,
  };
}
function Ge(e, t, a, o = "callout") {
  var l;
  var f;
  var y;
  var v;
  var D;
  var V;
  var R;
  var P;
  var H;
  const r = ae(e.managementDomain.clusters[0], e.managementDomain.storageType);
  const c = Zt(r.type, r.nfsVersion, r.nfsKerberosEnabled);
  const i = [
    B("Storage Architecture", h.HEADING_1, true),
    L(U(e.version, "storage"), {
      after: n.medium,
    }),
  ];
  const u = t == null ? undefined : t.get("storage-architecture");
  if (u) {
    const C = K(u.metadata);
    i.push(...Z(u.data, u.metadata.title, undefined, C.width, C.height));
  }
  i.push(
    new s({
      text: "Storage Overview",
      heading: h.HEADING_2,
      spacing: {
        before: n.medium,
        after: n.small,
      },
    }),
    new s({
      text: c,
      keepNext: true,
      spacing: {
        after: n.medium,
      },
    }),
    new s({
      text: "Storage Configuration",
      heading: h.HEADING_2,
      spacing: {
        before: n.medium,
        after: n.small,
      },
    }),
    L(U(e.version, "storageConfig"), {
      after: n.small,
    }),
  );
  for (const C of e.managementDomain.clusters) {
    const A = ae(C, e.managementDomain.storageType);
    i.push(
      new s({
        text: `Management Domain — ${C.name}`,
        heading: h.HEADING_3,
        spacing: {
          before: n.small,
          after: n.small,
        },
      }),
      $([
        ["Storage Type", A.type.toUpperCase()],
        ["Capacity (TB)", d(A.capacityTB)],
        ["Failures to Tolerate (FTT)", d(A.ftt)],
        ["RAID Type", A.raidType.toUpperCase()],
        ["Deduplication & Compression", A.type === "vsan-esa" ? "Enabled (ESA default)" : "Optional"],
        ...(A.type === "nfs"
          ? [["NFS Version", A.nfsVersion || "v3"], ...(A.nfsServer ? [["NFS Server", A.nfsServer]] : [])]
          : []),
        ...(A.type === "fc-vmfs" && A.fcDatastoreName ? [["FC Datastore", A.fcDatastoreName]] : []),
      ]),
    );
    const G = (l = C.hostSpec) == null ? undefined : l.storageDevices;
    if (G && (A.type === "vsan-esa" || A.type === "vsan-osa")) {
      i.push(
        $(
          A.type === "vsan-esa"
            ? [
                ["Architecture", "vSAN Express Storage Architecture (ESA)"],
                ["NVMe Devices per Host", d(G.nvmeDevices ?? 4)],
                [
                  "NVMe Device Size",
                  `${(G.nvmeDeviceSizeGB ?? 1600) >= 1000 ? ((G.nvmeDeviceSizeGB ?? 1600) / 1024).toFixed(1) + " TB" : (G.nvmeDeviceSizeGB ?? 1600) + " GB"}`,
                ],
                [
                  "Raw Storage per Host",
                  `${(((G.nvmeDevices ?? 4) * (G.nvmeDeviceSizeGB ?? 1600)) / 1024).toFixed(2)} TB`,
                ],
                [
                  "Total Raw Capacity",
                  `${(((G.nvmeDevices ?? 4) * (G.nvmeDeviceSizeGB ?? 1600) * C.hostCount) / 1024).toFixed(2)} TB`,
                ],
              ]
            : [
                ["Architecture", "vSAN Original Storage Architecture (OSA)"],
                ["Disk Groups per Host", d(G.diskGroups ?? 1)],
                ["Capacity Disks per Group", d(G.capacityDisksPerGroup ?? 6)],
                [
                  "Capacity Disk Size",
                  `${(G.capacityDiskSizeGB ?? 1600) >= 1000 ? ((G.capacityDiskSizeGB ?? 1600) / 1024).toFixed(1) + " TB" : (G.capacityDiskSizeGB ?? 1600) + " GB"}`,
                ],
                ...(G.cacheDisksPerGroup
                  ? [
                      ["Cache Disks per Group", d(G.cacheDisksPerGroup)],
                      ["Cache Disk Size", `${G.cacheDiskSizeGB ?? 400} GB`],
                    ]
                  : []),
                [
                  "Raw Capacity per Host",
                  `${(((G.diskGroups ?? 1) * (G.capacityDisksPerGroup ?? 6) * (G.capacityDiskSizeGB ?? 1600)) / 1024).toFixed(2)} TB`,
                ],
                [
                  "Total Raw Capacity",
                  `${(((G.diskGroups ?? 1) * (G.capacityDisksPerGroup ?? 6) * (G.capacityDiskSizeGB ?? 1600) * C.hostCount) / 1024).toFixed(2)} TB`,
                ],
              ],
        ),
      );
    }
    i.push(b(n.small));
  }
  for (const C of e.workloadDomains) {
    for (const A of C.clusters) {
      const G = ae(A, C.storageType);
      i.push(
        new s({
          text: `${C.name} — ${A.name}`,
          heading: h.HEADING_3,
          spacing: {
            before: n.small,
            after: n.small,
          },
        }),
        $([
          ["Storage Type", G.type.toUpperCase()],
          ["Capacity (TB)", d(G.capacityTB)],
          ["Failures to Tolerate (FTT)", d(G.ftt)],
          ["RAID Type", G.raidType.toUpperCase()],
          ["Deduplication & Compression", G.type === "vsan-esa" ? "Enabled (ESA default)" : "Optional"],
          ...(G.type === "nfs"
            ? [["NFS Version", G.nfsVersion || "v3"], ...(G.nfsServer ? [["NFS Server", G.nfsServer]] : [])]
            : []),
          ...(G.type === "fc-vmfs" && G.fcDatastoreName ? [["FC Datastore", G.fcDatastoreName]] : []),
        ]),
        b(n.small),
      );
    }
  }
  i.push(b(n.medium));
  const m = [];
  for (const C of e.managementDomain.clusters) {
    if ((f = C.additionalStorage) != null && f.length) {
      for (const A of C.additionalStorage) {
        m.push({
          domainName: "Management Domain",
          clusterName: C.name,
          storage: A,
        });
      }
    }
  }
  for (const C of e.workloadDomains) {
    for (const A of C.clusters) {
      if ((y = A.additionalStorage) != null && y.length) {
        for (const G of A.additionalStorage) {
          m.push({
            domainName: C.name,
            clusterName: A.name,
            storage: G,
          });
        }
      }
    }
  }
  if (m.length > 0) {
    i.push(
      new s({
        text: "Additional Storage by Cluster",
        heading: h.HEADING_2,
        spacing: {
          before: n.medium,
          after: n.small,
        },
      }),
      new s({
        text: "The following clusters have additional storage configurations beyond their primary storage.",
        spacing: {
          after: n.small,
        },
      }),
    );
    for (const C of m) {
      i.push(
        new s({
          text: `${C.domainName} — ${C.clusterName}`,
          heading: h.HEADING_3,
          spacing: {
            before: n.small,
            after: n.small,
          },
        }),
        $([
          ["Storage Type", C.storage.type.toUpperCase()],
          ["Capacity (TB)", d((v = C.storage) == null ? undefined : v.capacityTB)],
          ["Failures to Tolerate (FTT)", d((D = C.storage) == null ? undefined : D.ftt)],
          ["RAID Type", C.storage.raidType.toUpperCase()],
          ...(C.storage.type === "nfs" && C.storage.nfsServer ? [["NFS Server", C.storage.nfsServer]] : []),
          ...(C.storage.type === "fc-vmfs" && C.storage.fcDatastoreName
            ? [["FC Datastore", C.storage.fcDatastoreName]]
            : []),
        ]),
        b(n.small),
      );
    }
  }
  const p = [];
  const g = e.managementDomain.storageModel ?? "hci";
  if (g !== "hci" && (V = e.managementDomain.storageClusters) != null && V.length) {
    p.push({
      domainName: "Management Domain",
      model: g,
      clusters: e.managementDomain.storageClusters,
    });
  }
  for (const C of e.workloadDomains) {
    const A = C.storageModel ?? "hci";
    if (A !== "hci" && (R = C.storageClusters) != null && R.length) {
      p.push({
        domainName: C.name,
        model: A,
        clusters: C.storageClusters,
      });
    }
  }
  if (p.length > 0) {
    i.push(
      new s({
        text: "Disaggregated Storage (vSAN HCI Mesh)",
        heading: h.HEADING_2,
        spacing: {
          before: n.medium,
          after: n.small,
        },
      }),
      new s({
        text: "The following domains use disaggregated or mixed storage models. Dedicated storage clusters provide vSAN capacity to compute clusters via HCI Mesh. HCI Mesh is a zero-appliance vSAN feature — no additional VMs are deployed.",
        spacing: {
          after: n.small,
        },
      }),
    );
    for (const C of p) {
      i.push(
        new s({
          text: `${C.domainName} — ${C.model === "disaggregated" ? "Disaggregated" : "Mixed"} Storage`,
          heading: h.HEADING_3,
          spacing: {
            before: n.small,
            after: n.small,
          },
        }),
      );
      for (const A of C.clusters) {
        i.push(
          new s({
            children: [
              new T({
                text: A.name,
                bold: true,
              }),
              new T({
                text: ` — ${A.hostCount} hosts`,
              }),
            ],
            spacing: {
              before: n.small,
              after: n.small,
            },
          }),
          $([
            ["vSAN Type", A.storageType.type.toUpperCase()],
            ["Host Count", d(A.hostCount)],
            ["Capacity (TB)", d((P = A.storageType) == null ? undefined : P.capacityTB)],
            ["FTT", d((H = A.storageType) == null ? undefined : H.ftt)],
            ["RAID Type", A.storageType.raidType.toUpperCase()],
            ["CPU", `${A.hostSpec.cpuSockets}S x ${A.hostSpec.coresPerSocket}C`],
            ["RAM/Host", `${A.hostSpec.ramGB} GB`],
            ...(A.availabilityZoneId ? [["Availability Zone", it(e, A.availabilityZoneId)]] : []),
            ...(A.faultDomainId ? [["Fault Domain", st(e, A.faultDomainId)]] : []),
          ]),
          b(n.small),
        );
      }
    }
  }
  i.push(
    new s({
      text: "Storage Policies",
      heading: h.HEADING_2,
      spacing: {
        before: n.medium,
        after: n.small,
      },
    }),
    L(U(e.version, "storagePolicies"), {
      after: n.medium,
    }),
  );
  i.push(...yn(e, t));
  const w = re(a, "createStorageDesignSection");
  if (w.length > 0) {
    i.push(...ue(w, o));
  }
  return {
    properties: {},
    children: i,
  };
}
function Ie(e, t, a, o = "callout", r = false) {
  var g;
  const c = e.networkConfig;
  const i = [
    B("Network Architecture", h.HEADING_1, true),
    L(U(e.version, "network"), {
      after: n.medium,
    }),
  ];
  const u = t == null ? undefined : t.get("network-architecture");
  if (u) {
    const w = K(u.metadata);
    i.push(...Z(u.data, u.metadata.title, undefined, w.width, w.height));
  }
  if (r) {
    i.push(
      new s({
        text: "VLAN Configuration",
        heading: h.HEADING_2,
        spacing: {
          before: n.medium,
          after: n.small,
        },
      }),
      L(U(e.version, "vlanConfig"), {
        after: n.small,
      }),
      kt(e),
      b(n.medium),
      new s({
        text: "IP Addressing",
        heading: h.HEADING_2,
        spacing: {
          before: n.medium,
          after: n.small,
        },
      }),
      L(U(e.version, "ipAddressing"), {
        after: n.small,
      }),
      b(n.medium),
      new s({
        text: "DNS Configuration",
        heading: h.HEADING_2,
        spacing: {
          before: n.medium,
          after: n.small,
        },
      }),
      L(U(e.version, "dnsConfig"), {
        after: n.small,
      }),
      b(n.medium),
      new s({
        text: "NTP Configuration",
        heading: h.HEADING_2,
        spacing: {
          before: n.medium,
          after: n.small,
        },
      }),
      L(U(e.version, "ntpConfig"), {
        after: n.small,
      }),
      new s({
        text: "Specific VLAN assignments, subnet allocations, IP address pools, DNS server addresses, and NTP server addresses are documented in the accompanying Low-Level Design (LLD) document.",
        spacing: {
          after: n.medium,
        },
      }),
    );
  } else {
    i.push(
      new s({
        text: "VLAN Configuration",
        heading: h.HEADING_2,
        spacing: {
          before: n.medium,
          after: n.small,
        },
      }),
      L(U(e.version, "vlanConfig"), {
        after: n.small,
      }),
      ma(e),
      b(n.medium),
      new s({
        text: "IP Addressing",
        heading: h.HEADING_2,
        spacing: {
          before: n.medium,
          after: n.small,
        },
      }),
      L(U(e.version, "ipAddressing"), {
        after: n.small,
      }),
      da(e),
      b(n.medium),
      new s({
        text: "DNS Configuration",
        heading: h.HEADING_2,
        spacing: {
          before: n.medium,
          after: n.small,
        },
      }),
      L(U(e.version, "dnsConfig"), {
        after: n.small,
      }),
      $([
        ["Primary DNS", c.dns.primary],
        ["Secondary DNS", c.dns.secondary || "Not configured"],
        ["Search Domains", c.dns.searchDomains.join(", ")],
      ]),
      b(n.medium),
      new s({
        text: "NTP Configuration",
        heading: h.HEADING_2,
        spacing: {
          before: n.medium,
          after: n.small,
        },
      }),
      L(U(e.version, "ntpConfig"), {
        after: n.small,
      }),
      new s({
        text: `NTP Servers: ${c.ntp.servers.join(", ")}`,
        spacing: {
          after: n.medium,
        },
      }),
    );
  }
  const m = (g = e.enterpriseConfig) == null ? undefined : g.nsxAdvanced;
  if (m) {
    const w = t == null ? undefined : t.get("nsx-architecture");
    if (w) {
      const l = K(w.metadata);
      i.push(...Z(w.data, w.metadata.title, undefined, l.width, l.height));
    }
    i.push(...ea(m));
  }
  i.push(...dn(e));
  i.push(...fn(e));
  i.push(...Sn(e));
  if (X(e.version ?? "")) {
    i.push(...tn(e));
  }
  if (X(e.version ?? "")) {
    i.push(...nn(e));
  }
  if (X(e.version ?? "") && e.hcx) {
    i.push(...an(e));
  }
  if (X(e.version ?? "") && e.migrationPlan && e.hcx) {
    i.push(...on(e));
  }
  const p = re(a, "createNetworkDesignSection");
  if (p.length > 0) {
    i.push(...ue(p, o));
  }
  return {
    properties: {},
    children: i,
  };
}
function ea(e) {
  var w;
  const t = [
    b(n.medium),
    new s({
      text: "NSX Logical Topology",
      heading: h.HEADING_2,
      spacing: {
        before: n.medium,
        after: n.small,
      },
    }),
    new s({
      text: "The following section describes the NSX logical networking topology including Tier-0 and Tier-1 gateways, edge clusters, BGP peering, VPC networking, and federation configuration.",
      keepNext: true,
      spacing: {
        after: n.medium,
      },
    }),
  ];
  if (e.networkingModel && e.networkingModel !== "segment") {
    t.push(
      new s({
        children: [
          new T({
            text: "Networking Model: ",
            bold: true,
          }),
          new T({
            text: e.networkingModel === "vpc" ? "VPC Networking" : "VPC + Segment Networking",
          }),
        ],
        spacing: {
          after: n.small,
        },
      }),
    );
  }
  if (e.tier0Gateways.length > 0) {
    t.push(
      new s({
        text: "Tier-0 Gateways",
        heading: h.HEADING_3,
        spacing: {
          before: n.medium,
          after: n.small,
        },
      }),
      x({
        width: {
          size: 100,
          type: k.PERCENTAGE,
        },
        rows: [
          new z({
            cantSplit: true,
            children: [
              I("Name", 20),
              I("HA Mode", 15),
              I("Edge Cluster", 20),
              I("BGP Enabled", 15),
              I("BGP Local AS", 15),
              I("External Interfaces", 15),
            ],
          }),
          ...e.tier0Gateways.map((l) => {
            var f;
            return new z({
              cantSplit: true,
              children: [
                M(l.name),
                M(l.haMode),
                M(l.edgeClusterId),
                M(l.bgpEnabled ? "Yes" : "No"),
                M(d(l.bgpLocalAS)),
                M(d((f = l.externalInterfaces) == null ? undefined : f.length)),
              ],
            });
          }),
        ],
      }),
    );
  }
  if (e.tier1Gateways.length > 0) {
    t.push(
      b(n.small),
      new s({
        text: "Tier-1 Gateways",
        heading: h.HEADING_3,
        spacing: {
          before: n.medium,
          after: n.small,
        },
      }),
      x({
        width: {
          size: 100,
          type: k.PERCENTAGE,
        },
        rows: [
          new z({
            cantSplit: true,
            children: [
              I("Name", 18),
              I("HA Mode", 14),
              I("Connected Tier-0", 18),
              I("Connected Segments", 14),
              I("Static Routes", 12),
              I("NAT IPs", 12),
              I("LB VIPs", 12),
            ],
          }),
          ...e.tier1Gateways.map(
            (l) =>
              new z({
                cantSplit: true,
                children: [
                  M(l.name),
                  M(l.haMode),
                  M(l.tier0GatewayId),
                  M(l.routeAdvertisement.connectedSegments ? "Yes" : "No"),
                  M(l.routeAdvertisement.staticRoutes ? "Yes" : "No"),
                  M(l.routeAdvertisement.natIps ? "Yes" : "No"),
                  M(l.routeAdvertisement.lbVips ? "Yes" : "No"),
                ],
              }),
          ),
        ],
      }),
    );
  }
  if (e.edgeClusters.length > 0) {
    t.push(
      b(n.small),
      new s({
        text: "Edge Clusters",
        heading: h.HEADING_3,
        spacing: {
          before: n.medium,
          after: n.small,
        },
      }),
      x({
        width: {
          size: 100,
          type: k.PERCENTAGE,
        },
        rows: [
          new z({
            cantSplit: true,
            children: [I("Name", 40), I("Member Count", 30), I("Form Factor", 30)],
          }),
          ...e.edgeClusters.map(
            (l) =>
              new z({
                cantSplit: true,
                children: [M(l.name), M(d(l.memberCount)), M(l.formFactor)],
              }),
          ),
        ],
      }),
    );
  }
  const a = e.segments ?? [];
  if (a.length > 0) {
    t.push(
      b(n.small),
      new s({
        text: "Network Segments",
        heading: h.HEADING_3,
        spacing: {
          before: n.medium,
          after: n.small,
        },
      }),
      x({
        width: {
          size: 100,
          type: k.PERCENTAGE,
        },
        rows: [
          new z({
            cantSplit: true,
            children: [
              I("Name", 20),
              I("Type", 12),
              I("VLAN ID", 10),
              I("Subnet", 18),
              I("Gateway", 15),
              I("Transport Zone", 15),
              I("Connected Gateways", 10),
            ],
          }),
          ...a.map((l) => {
            var f;
            return new z({
              cantSplit: true,
              children: [
                M(l.name),
                M(l.type),
                M(d(l.vlanId)),
                M(l.subnet ?? "-"),
                M(l.gateway ?? "-"),
                M(l.transportZoneName ?? "-"),
                M(d((f = l.connectedGatewayIds) == null ? undefined : f.length)),
              ],
            });
          }),
        ],
      }),
    );
  }
  const o = e.tier0Gateways
    .filter((l) => l.bgpEnabled && l.bgpNeighbors && l.bgpNeighbors.length > 0)
    .flatMap((l) =>
      (l.bgpNeighbors ?? []).map((f) => ({
        ...f,
        gatewayName: l.name,
        localAS: l.bgpLocalAS,
      })),
    );
  const r = (l) => (l.type === "ibgp" || (l.localAS != null && l.remoteAS === l.localAS) ? "ibgp" : "ebgp");
  const c = o.filter((l) => r(l) === "ebgp");
  const i = o.filter((l) => r(l) === "ibgp");
  const u = (l) =>
    x({
      width: {
        size: 100,
        type: k.PERCENTAGE,
      },
      rows: [
        new z({
          cantSplit: true,
          children: [
            I("Tier-0 Gateway", 16),
            I("Neighbor Address", 20),
            I("Remote AS", 12),
            I("Source Address", 16),
            I("BFD", 8),
            I("Keepalive (s)", 14),
            I("Hold Time (s)", 14),
          ],
        }),
        ...l.map(
          (f) =>
            new z({
              cantSplit: true,
              children: [
                M(f.gatewayName),
                M(f.address),
                M(d(f.remoteAS)),
                M(f.sourceAddress || "—"),
                M(f.bfdEnabled ? "Yes" : "No"),
                M(d(f.keepalive)),
                M(d(f.holdtime)),
              ],
            }),
        ),
      ],
    });
  if (c.length > 0) {
    t.push(
      b(n.small),
      new s({
        text: "External BGP Neighbors (eBGP)",
        heading: h.HEADING_3,
        spacing: {
          before: n.medium,
          after: n.small,
        },
      }),
      u(c),
    );
  }
  if (i.length > 0) {
    t.push(
      b(n.small),
      new s({
        text: "Local BGP Neighbors (iBGP)",
        heading: h.HEADING_3,
        spacing: {
          before: n.medium,
          after: n.small,
        },
      }),
      u(i),
    );
  }
  const m = e.transitGateways ?? [];
  if (m.length > 0) {
    t.push(
      b(n.small),
      new s({
        text: "Transit Gateways",
        heading: h.HEADING_3,
        spacing: {
          before: n.medium,
          after: n.small,
        },
      }),
      x({
        width: {
          size: 100,
          type: k.PERCENTAGE,
        },
        rows: [
          new z({
            cantSplit: true,
            children: [
              I("Name", 20),
              I("Type", 15),
              I("Provider Gateway", 20),
              I("Edge Cluster", 15),
              I("NAT", 10),
              I("Firewall", 10),
              I("External IP Block", 10),
            ],
          }),
          ...m.map(
            (l) =>
              new z({
                cantSplit: true,
                children: [
                  M(l.name),
                  M(l.type),
                  M(l.providerGatewayId),
                  M(l.edgeClusterId ?? "-"),
                  M(l.natEnabled ? "Yes" : "No"),
                  M(l.firewallEnabled ? "Yes" : "No"),
                  M(l.externalIpBlock ?? "-"),
                ],
              }),
          ),
        ],
      }),
    );
  }
  const p = e.projects ?? [];
  if (p.length > 0) {
    t.push(
      b(n.small),
      new s({
        text: "VPC Projects & Subnets",
        heading: h.HEADING_3,
        spacing: {
          before: n.medium,
          after: n.small,
        },
      }),
    );
    for (const l of p) {
      t.push(
        new s({
          children: [
            new T({
              text: `Project: ${l.name}`,
              bold: true,
            }),
            new T({
              text: `  |  Transit Gateway: ${l.transitGatewayId}`,
            }),
          ],
          spacing: {
            before: n.small,
            after: n.small,
          },
        }),
      );
      for (const f of l.vpcs) {
        t.push(
          new s({
            text: `VPC: ${f.name}${f.shortId ? ` (${f.shortId})` : ""}`,
            heading: h.HEADING_4,
            spacing: {
              before: n.small,
              after: n.small,
            },
          }),
        );
        const y = f.services;
        if (y) {
          const v = [];
          if (y.natEnabled) {
            v.push("NAT");
          }
          if (y.eastWestFirewall) {
            v.push("East-West Firewall");
          }
          if (y.aviLoadBalancer) {
            v.push("Avi Load Balancer");
          }
          if (y.dhcpService) {
            v.push("DHCP Service");
          }
          if (v.length > 0) {
            t.push(
              new s({
                children: [
                  new T({
                    text: "Enabled Services: ",
                    bold: true,
                  }),
                  new T({
                    text: v.join(", "),
                  }),
                ],
                spacing: {
                  after: n.small,
                },
              }),
            );
          }
        }
        if (f.subnets.length > 0) {
          t.push(
            x({
              width: {
                size: 100,
                type: k.PERCENTAGE,
              },
              rows: [
                new z({
                  cantSplit: true,
                  children: [
                    I("Subnet Name", 20),
                    I("Type", 15),
                    I("CIDR", 18),
                    I("Gateway IP", 15),
                    I("DHCP", 10),
                    I("Access Mode", 12),
                  ],
                }),
                ...f.subnets.map(
                  (v) =>
                    new z({
                      cantSplit: true,
                      children: [
                        M(v.name),
                        M(v.type),
                        M(v.cidr),
                        M(v.gatewayIp ?? "-"),
                        M(v.dhcpEnabled ? "Yes" : "No"),
                        M(v.accessMode ?? "-"),
                      ],
                    }),
                ),
              ],
            }),
          );
        }
      }
    }
  }
  const g = e.federation;
  if (g != null && g.enabled) {
    t.push(
      b(n.small),
      new s({
        text: "NSX Federation",
        heading: h.HEADING_3,
        spacing: {
          before: n.medium,
          after: n.small,
        },
      }),
      $([
        ["Global Manager Mode", g.globalManagerMode],
        ["Global Manager Cluster Size", d(g.globalManagerClusterSize)],
        ["Local Managers Registered", d((w = g.localManagerRegistration) == null ? undefined : w.length)],
      ]),
    );
    if (g.localManagerRegistration.length > 0) {
      t.push(
        b(n.small),
        new s({
          text: "Local Manager Registrations",
          heading: h.HEADING_4,
          spacing: {
            before: n.small,
            after: n.small,
          },
        }),
        x({
          width: {
            size: 100,
            type: k.PERCENTAGE,
          },
          rows: [
            new z({
              cantSplit: true,
              children: [I("Instance ID", 50), I("Local Manager IP", 50)],
            }),
            ...g.localManagerRegistration.map(
              (l) =>
                new z({
                  cantSplit: true,
                  children: [M(l.instanceId), M(l.localManagerIp)],
                }),
            ),
          ],
        }),
      );
    }
    if (g.stretchedSegments.length > 0) {
      t.push(
        b(n.small),
        new s({
          text: "Stretched Network Segments",
          heading: h.HEADING_4,
          spacing: {
            before: n.small,
            after: n.small,
          },
        }),
        x({
          width: {
            size: 100,
            type: k.PERCENTAGE,
          },
          rows: [
            new z({
              cantSplit: true,
              children: [I("Segment Name", 34), I("VNI", 33), I("Spanning Locations", 33)],
            }),
            ...g.stretchedSegments.map(
              (l) =>
                new z({
                  cantSplit: true,
                  children: [M(l.name), M(d(l.vni)), M(l.spanningLocations.join(", "))],
                }),
            ),
          ],
        }),
      );
    }
  }
  return t;
}
function Dt(e, t = "primary", a, o, r = "callout") {
  const c = e.managementDomain.operationsAndAutomation;
  const i = [B("Operations & Automation", h.HEADING_1, true)];
  const u = a == null ? undefined : a.get("operations-map");
  if (u) {
    const l = K(u.metadata);
    i.push(...Z(u.data, u.metadata.title, undefined, l.width, l.height));
  }
  if (t === "secondary") {
    i.push(
      new s({
        children: [
          new T({
            text: "Fleet-Controlled Operations",
            bold: true,
            color: F.primary.replace("#", ""),
          }),
        ],
        spacing: {
          after: n.small,
        },
      }),
      new s({
        text: `This VCF instance operates as a secondary instance within a fleet deployment. Operations & Automation components (${Et(e.version)}) are managed centrally by the fleet primary instance and are not deployed locally to this instance.`,
        spacing: {
          after: n.medium,
        },
      }),
      new s({
        text: "This architecture provides centralized observability and automation across the entire fleet while reducing management overhead and appliance footprint on secondary instances.",
        spacing: {
          after: n.medium,
        },
      }),
      new s({
        children: [
          new T({
            text: "Local Components: ",
            bold: true,
          }),
          new T({
            text: aa(e.version),
          }),
        ],
        spacing: {
          after: n.medium,
        },
      }),
    );
    return {
      properties: {},
      children: i,
    };
  }
  i.push(
    L(U(e.version, "operations"), {
      after: n.medium,
    }),
    new s({
      text: "Deployment Model",
      heading: h.HEADING_2,
      spacing: {
        before: n.medium,
        after: n.small,
      },
    }),
    L(U(e.version, "deploymentModel"), {
      after: n.small,
    }),
    new s({
      text: `This design deploys operations components using the ${c.deploymentModel} deployment model, which has been selected based on the scale and redundancy requirements of the environment.`,
      keepNext: true,
      spacing: {
        after: n.medium,
      },
    }),
    new s({
      text: "Operations Appliances",
      heading: h.HEADING_2,
      spacing: {
        before: n.medium,
        after: n.small,
      },
    }),
    new s({
      text: "The following table summarizes the operations appliances deployed as part of this design. Each appliance is sized according to VMware recommendations for the selected deployment model.",
      keepNext: true,
      spacing: {
        after: n.small,
      },
    }),
    fa(e),
    b(n.medium),
  );
  const m = ha(e);
  if (m) {
    i.push(
      new s({
        text: "DRS Affinity Rules",
        heading: h.HEADING_2,
        spacing: {
          before: n.medium,
          after: n.small,
        },
      }),
      new s({
        text: "The following DRS affinity rules are configured to control appliance VM placement on specific hosts or host groups:",
        spacing: {
          after: n.small,
        },
      }),
      m,
      b(n.medium),
    );
  }
  i.push(
    new s({
      text: "VCF Operations",
      heading: h.HEADING_2,
      spacing: {
        before: n.medium,
        after: n.small,
      },
    }),
    L(U(e.version, "vcfOperations"), {
      after: n.medium,
    }),
    new s({
      text: "VCF Automation",
      heading: h.HEADING_2,
      spacing: {
        before: n.medium,
        after: n.small,
      },
    }),
    L(U(e.version, "vcfAutomation"), {
      after: n.medium,
    }),
  );
  i.push(
    new s({
      text: "VCF Automation Use Cases",
      heading: h.HEADING_2,
      spacing: {
        before: n.medium,
        after: n.small,
      },
    }),
  );
  const p = {
    "cloud-templates":
      "Cloud Templates - Infrastructure-as-code blueprints for consistent multi-tier application deployments",
    "abx-extensibility": "ABX Extensibility - Custom action-based extensibility scripts triggered by lifecycle events",
    "catalog-items": "Service Catalog Items - Self-service catalog entries for developer and operator consumption",
    "custom-resources":
      "Custom Resources - Third-party resource types managed through the VCF Automation resource lifecycle",
    "event-broker": "Event Broker - Event-driven automation triggered by infrastructure and application state changes",
    pipelines: "Pipelines - CI/CD-style automation pipelines for infrastructure provisioning and day-2 operations",
  };
  const g = c.automationUseCases;
  if (g && g.length > 0) {
    i.push(
      new s({
        text: "The following VCF Automation use cases have been identified for this deployment:",
        spacing: {
          after: n.small,
        },
      }),
    );
    for (const l of g) {
      i.push(
        new s({
          children: [
            new T({
              text: "• ",
            }),
            new T({
              text: p[l] || l,
            }),
          ],
          spacing: {
            after: n.small,
          },
          indent: {
            left: 360,
          },
        }),
      );
    }
  } else {
    i.push(
      new s({
        text: "Automation use cases to be defined during detailed design phase.",
        spacing: {
          after: n.medium,
        },
        style: "aside",
      }),
    );
  }
  const w = re(o, "createOperationsSection");
  if (w.length > 0) {
    i.push(...ue(w, r));
  }
  return {
    properties: {},
    children: i,
  };
}
function At(e, t, a) {
  const o = [
    B("Workload Domains", h.HEADING_1, true),
    L(U(e.version, "workloadDomains"), {
      after: n.medium,
    }),
  ];
  const r = e.workloadDomains.length > 1;
  const c = t == null ? undefined : t.get("workload-domain");
  if (!r && c) {
    const i = K(c.metadata);
    o.push(...Z(c.data, c.metadata.title, undefined, i.width, i.height));
  }
  if (e.workloadDomains.length === 0) {
    o.push(
      new s({
        text: oa(e.version),
        spacing: {
          after: n.medium,
        },
      }),
    );
  } else {
    o.push(
      new s({
        text: `This design includes ${e.workloadDomains.length} workload domain(s) to support production workloads with the configurations detailed below.`,
        spacing: {
          after: n.medium,
        },
      }),
    );
    e.workloadDomains.forEach((i) => {
      var w;
      var l;
      var f;
      var y;
      o.push(
        new s({
          text: i.name,
          heading: h.HEADING_2,
          spacing: {
            before: n.medium,
            after: n.small,
          },
        }),
      );
      const u = a == null ? undefined : a.get(i.id);
      if (r && u) {
        const v = K(u.metadata);
        o.push(...Z(u.data, u.metadata.title, undefined, v.width, v.height));
      }
      const m = i.storageModel ?? "hci";
      const p = i.clusters.reduce((v, D) => v + D.hostCount, 0);
      const g = i.clusters.some((v) => {
        var D;
        if ((D = v.stretchedCluster) == null) {
          return undefined;
        } else {
          return D.enabled;
        }
      });
      o.push(
        $([
          ["Domain Name", i.name],
          ["Clusters", d((w = i.clusters) == null ? undefined : w.length)],
          ["Total Hosts", d(p)],
          [
            "Storage Model",
            m === "hci"
              ? "HCI (Integrated)"
              : m === "disaggregated"
                ? "Disaggregated (HCI Mesh)"
                : "Mixed (HCI + HCI Mesh)",
          ],
          ["Primary Storage", ae(i.clusters[0], i.storageType).type.toUpperCase()],
          ...(g ? [["Stretched vSAN", "Enabled"]] : []),
          ...((l = i.storageClusters) != null && l.length ? [["Storage Clusters", d(i.storageClusters.length)]] : []),
        ]),
      );
      i.clusters.forEach((v) => {
        var H;
        o.push(
          new s({
            text: v.name,
            heading: h.HEADING_3,
            spacing: {
              before: n.medium,
              after: n.small,
            },
          }),
        );
        const D = v.hostSpec;
        const V = ae(v, i.storageType);
        const R = [
          ["Host Count", d(v.hostCount)],
          ["CPU", `${D.cpuSockets} Socket(s) x ${D.coresPerSocket} Cores`],
          ["RAM per Host", `${D.ramGB} GB`],
          ["Network", `${D.nicCount} x ${D.nicSpeedGbps} Gbps NICs`],
          ["Storage Type", V.type.toUpperCase()],
          ["Storage Capacity (TB)", d(V.capacityTB)],
          ["HA Enabled", v.haEnabled ? "Yes" : "No"],
          ["DRS Enabled", v.drsEnabled ? "Yes" : "No"],
        ];
        const P = D.storageDevices;
        if (P) {
          if (P.nvmeDevices) {
            R.push(["Storage (ESA)", `${P.nvmeDevices} x ${P.nvmeDeviceSizeGB ?? 0} GB NVMe`]);
          } else if (P.diskGroups) {
            R.push(["Disk Groups", d(P.diskGroups)]);
            if (P.cacheDiskSizeGB) {
              R.push(["Cache Disk", `${P.cacheDiskSizeGB} GB`]);
            }
            if (P.capacityDisksPerGroup && P.capacityDiskSizeGB) {
              R.push(["Capacity Disks", `${P.capacityDisksPerGroup} x ${P.capacityDiskSizeGB} GB per group`]);
            }
          }
        }
        if ((H = v.stretchedCluster) != null && H.enabled) {
          R.push(["Stretched vSAN", "Enabled"]);
          const C = v.stretchedCluster.witnessHost;
          if (C) {
            R.push(["Witness Host", C.hostname || C.ipAddress || "Configured"]);
          }
          const A = v.stretchedCluster.storagePolicy;
          if (A) {
            R.push(["PFTT", d(A.pftt)]);
            R.push(["SFTT", d(A.sftt)]);
          }
        }
        o.push($(R));
        o.push(b(n.small));
      });
      if (i.storageClusters && i.storageClusters.length > 0) {
        o.push(
          new s({
            text: "Storage Clusters",
            heading: h.HEADING_3,
            spacing: {
              before: n.medium,
              after: n.small,
            },
          }),
          new s({
            text: "Dedicated storage clusters provide vSAN capacity to compute clusters via HCI Mesh.",
            spacing: {
              after: n.small,
            },
          }),
        );
        for (const v of i.storageClusters) {
          o.push(
            new s({
              children: [
                new T({
                  text: v.name,
                  bold: true,
                }),
                new T({
                  text: ` — ${v.hostCount} hosts`,
                }),
              ],
              spacing: {
                before: n.small,
                after: n.small,
              },
            }),
            $([
              ["vSAN Type", v.storageType.type.toUpperCase()],
              ["Host Count", d(v.hostCount)],
              ["Capacity (TB)", d((f = v.storageType) == null ? undefined : f.capacityTB)],
              ["FTT", d((y = v.storageType) == null ? undefined : y.ftt)],
              ["RAID Type", v.storageType.raidType.toUpperCase()],
              ["CPU", `${v.hostSpec.cpuSockets}S x ${v.hostSpec.coresPerSocket}C`],
              ["RAM/Host", `${v.hostSpec.ramGB} GB`],
              ...(v.availabilityZoneId ? [["Availability Zone", it(e, v.availabilityZoneId)]] : []),
              ...(v.faultDomainId ? [["Fault Domain", st(e, v.faultDomainId)]] : []),
            ]),
            b(n.small),
          );
        }
      }
      o.push(b(n.medium));
    });
  }
  return {
    properties: {},
    children: o,
  };
}
function Nt(e) {
  return e.workloadDomains.some((t) =>
    t.clusters.some((a) => {
      var o;
      if ((o = a.supervisorCluster) == null) {
        return undefined;
      } else {
        return o.enabled;
      }
    }),
  );
}
function Tt(e) {
  const t = e.workloadDomains.filter((o) =>
    o.clusters.some((r) => {
      var c;
      if ((c = r.supervisorCluster) == null) {
        return undefined;
      } else {
        return c.enabled;
      }
    }),
  );
  const a = [
    B("Supervisor & Kubernetes Platform", h.HEADING_1, true),
    new s({
      text: "The vSphere Supervisor provides a Kubernetes control plane embedded in vSphere, enabling declarative management of VMs, containers, and Kubernetes clusters. This section details the Supervisor configuration for each workload domain where it is enabled.",
      spacing: {
        after: n.medium,
      },
    }),
    new s({
      text: "Supervisor Overview",
      heading: h.HEADING_2,
      spacing: {
        before: n.medium,
        after: n.small,
      },
    }),
    new s({
      text: "The following table summarizes the Supervisor configuration across all enabled workload domains:",
      spacing: {
        after: n.small,
      },
    }),
    x({
      width: {
        size: 100,
        type: k.PERCENTAGE,
      },
      rows: [
        E(["Workload Domain", "Model", "Zone Config", "Networking", "CP Size", "CP Nodes"], {
          isHeader: true,
        }),
        ...t.map((o) => {
          const r = o.clusters.find((c) => {
            var i;
            if ((i = c.supervisorCluster) == null) {
              return undefined;
            } else {
              return i.enabled;
            }
          }).supervisorCluster;
          return E(
            [
              o.name,
              r.model === "high-availability" ? "HA" : "Simple",
              r.zoneConfiguration === "multi-zone" ? "Multi-Zone" : "Single-Zone",
              r.networkingStack === "nsx-vpc" ? "NSX VPC" : r.networkingStack === "nsx-classic" ? "NSX Classic" : "VDS",
              r.controlPlaneResources.size.charAt(0).toUpperCase() + r.controlPlaneResources.size.slice(1),
              d(r.controlPlaneNodes),
            ],
            {
              isHeader: false,
            },
          );
        }),
      ],
    }),
    b(n.medium),
  ];
  t.forEach((o) => {
    var p;
    var g;
    const r = o.clusters.find((w) => {
      var l;
      if ((l = w.supervisorCluster) == null) {
        return undefined;
      } else {
        return l.enabled;
      }
    }).supervisorCluster;
    a.push(
      new s({
        text: `${o.name} — Supervisor Detail`,
        heading: h.HEADING_2,
        spacing: {
          before: n.medium,
          after: n.small,
        },
      }),
      new s({
        text: "Control Plane Resources",
        heading: h.HEADING_3,
        spacing: {
          before: n.small,
          after: n.small,
        },
      }),
      $([
        ["Deployment Model", r.model === "high-availability" ? "High Availability (3 nodes)" : "Simple (1 node)"],
        [
          "Zone Configuration",
          r.zoneConfiguration === "multi-zone" ? "Multi-Zone (3 vSphere clusters)" : "Single-Zone",
        ],
        [
          "Networking Stack",
          r.networkingStack === "nsx-vpc"
            ? "NSX VPC (Recommended)"
            : r.networkingStack === "nsx-classic"
              ? "NSX Classic"
              : "VDS",
        ],
        [
          "Control Plane Size",
          r.controlPlaneResources.size.charAt(0).toUpperCase() + r.controlPlaneResources.size.slice(1),
        ],
        ["vCPU per CP Node", d((p = r.controlPlaneResources) == null ? undefined : p.vcpuPerNode)],
        ["Memory per CP Node", `${r.controlPlaneResources.memoryGBPerNode} GB`],
        ["Storage per CP Node", `${r.controlPlaneResources.storageGBPerNode} GB`],
        ["Control Plane Nodes", d(r.controlPlaneNodes)],
        ...(r.version ? [["Supervisor Version", r.version]] : []),
      ]),
      b(n.small),
      new s({
        text: "VM Service",
        heading: h.HEADING_3,
        spacing: {
          before: n.small,
          after: n.small,
        },
      }),
      new s({
        text: r.vmServiceEnabled
          ? "VM Service is enabled on this Supervisor, allowing declarative VM lifecycle management through the Kubernetes API. Platform teams can define VM classes and publish them to namespaces for developer self-service."
          : "VM Service is not enabled on this Supervisor. VMs are managed through traditional vSphere workflows.",
        spacing: {
          after: n.small,
        },
      }),
      new s({
        text: "Namespaces",
        heading: h.HEADING_3,
        spacing: {
          before: n.small,
          after: n.small,
        },
      }),
      new s({
        text:
          r.namespaces.length > 0
            ? `This Supervisor has ${r.namespaces.length} namespace(s) configured for workload isolation and resource governance.`
            : "No namespaces have been pre-configured. Namespaces will be created post-deployment based on workload requirements.",
        spacing: {
          after: n.small,
        },
      }),
    );
    const c = r.networkingStack === "nsx-vpc";
    if (r.namespaces.length > 0) {
      const w = ["Namespace", "Storage Classes", "CPU Quota", "Memory Quota", "Storage Quota", "VM Classes"];
      if (c) {
        w.push("Ingress CIDR", "Egress CIDR");
      }
      a.push(
        x({
          width: {
            size: 100,
            type: k.PERCENTAGE,
          },
          rows: [
            E(w, {
              isHeader: true,
            }),
            ...r.namespaces.map((l) => {
              var y;
              var v;
              var D;
              var V;
              const f = [
                l.name,
                ((y = l.storageClasses) == null ? undefined : y.length) > 0 ? l.storageClasses.join(", ") : "-",
                l.resourceQuota ? `${l.resourceQuota.cpuLimitCores} cores` : "Unlimited",
                l.resourceQuota ? `${l.resourceQuota.memoryLimitGB} GB` : "Unlimited",
                l.resourceQuota ? `${l.resourceQuota.storageLimitGB} GB` : "Unlimited",
                ((v = l.vmClasses) == null ? undefined : v.length) > 0 ? d(l.vmClasses.length) : "-",
              ];
              if (c) {
                f.push(((D = l.networkConfig) == null ? undefined : D.ingressCidr) || "-");
                f.push(((V = l.networkConfig) == null ? undefined : V.egressCidr) || "-");
              }
              return E(f, {
                isHeader: false,
              });
            }),
          ],
        }),
        b(n.small),
      );
    }
    const i = new Set(r.namespaces.map((w) => w.id));
    const u = (((g = e.vksConfig) == null ? undefined : g.vksClusters) || []).filter((w) => i.has(w.namespaceId));
    if (u.length > 0) {
      a.push(
        new s({
          text: "VKS Clusters",
          heading: h.HEADING_3,
          spacing: {
            before: n.small,
            after: n.small,
          },
        }),
        new s({
          text: `${u.length} VKS cluster(s) are provisioned on this Supervisor:`,
          spacing: {
            after: n.small,
          },
        }),
        x({
          width: {
            size: 100,
            type: k.PERCENTAGE,
          },
          rows: [
            E(["Cluster Name", "K8s Version", "CP Nodes", "Worker Nodes", "CNI", "Namespace"], {
              isHeader: true,
            }),
            ...u.map((w) => {
              const l = r.namespaces.find((f) => f.id === w.namespaceId);
              return E(
                [
                  w.name,
                  w.kubernetesVersion,
                  d(w.controlPlaneCount),
                  d(w.workerNodeCount),
                  w.cni || "antrea",
                  (l == null ? undefined : l.name) || w.namespaceId,
                ],
                {
                  isHeader: false,
                },
              );
            }),
          ],
        }),
        b(n.small),
      );
    }
    const m = r.supervisorServices.filter((w) => w.enabled);
    if (m.length > 0) {
      a.push(
        new s({
          text: "Supervisor Services",
          heading: h.HEADING_3,
          spacing: {
            before: n.small,
            after: n.small,
          },
        }),
        new s({
          text: `${m.length} Supervisor Service(s) are enabled, providing certified Kubernetes operators for infrastructure and application services:`,
          spacing: {
            after: n.small,
          },
        }),
        x({
          width: {
            size: 100,
            type: k.PERCENTAGE,
          },
          rows: [
            E(["Service", "Version"], {
              isHeader: true,
            }),
            ...m.map((w) =>
              E([w.displayName, w.version || "-"], {
                isHeader: false,
              }),
            ),
          ],
        }),
        b(n.small),
      );
    }
    a.push(b(n.medium));
  });
  return {
    properties: {},
    children: a,
  };
}
function Me(e) {
  var t;
  return {
    properties: {},
    children: [
      B("Resource Sizing Summary", h.HEADING_1, true),
      L(te.sizingSummary, {
        after: n.medium,
      }),
      new s({
        text: "Total Resource Requirements",
        heading: h.HEADING_2,
        spacing: {
          before: n.medium,
          after: n.small,
        },
      }),
      new s({
        text: "The following table presents the aggregate resource requirements across all domains and management components. These figures represent the minimum infrastructure requirements to support the designed configuration.",
        spacing: {
          after: n.small,
        },
      }),
      ga(e),
      ...(e.appliances && e.managementVMs
        ? [
            b(n.medium),
            new s({
              text: "Combined Management Resource Summary",
              heading: h.HEADING_3,
              spacing: {
                before: n.small,
                after: n.small,
              },
            }),
            new s({
              text: "The following table summarises the combined resource requirements for all management appliances and infrastructure management VMs. This represents the total management plane overhead.",
              keepNext: true,
              spacing: {
                after: n.small,
              },
            }),
            ba(e.appliances, e.managementVMs),
          ]
        : []),
      b(n.medium),
      ...((t = e.appliances) != null && t.breakdown
        ? [
            new s({
              text: "Appliance Resources",
              heading: h.HEADING_2,
              spacing: {
                before: n.medium,
                after: n.small,
              },
            }),
            new s({
              text: "The table below details the resource requirements for each management appliance. These resources are consumed from the management domain capacity and must be factored into host sizing calculations.",
              spacing: {
                after: n.small,
              },
            }),
            Da(e.appliances.breakdown),
          ]
        : []),
      ...(e.workloadDomains.some((a) => a.infrastructureVMs)
        ? [
            be(),
            new s({
              text: "Workload Domain Infrastructure VMs",
              heading: h.HEADING_2,
              spacing: {
                before: n.medium,
                after: n.small,
              },
            }),
            new s({
              text: "Each workload domain deploys its own infrastructure VMs (vCenter Server, NSX Manager cluster, and optionally Edge nodes, Avi Load Balancer, and Security Services). These resources are consumed from the workload domain cluster capacity.",
              spacing: {
                after: n.small,
              },
            }),
            ...e.workloadDomains
              .filter((a) => a.infrastructureVMs)
              .flatMap((a) => [
                new s({
                  text: a.domainName,
                  heading: h.HEADING_3,
                  spacing: {
                    before: n.small,
                    after: n.small,
                  },
                }),
                Aa(a.infrastructureVMs),
              ]),
          ]
        : []),
    ],
  };
}
function Pe(e, t = false) {
  return {
    properties: {},
    children: [
      B("Appendices", h.HEADING_1, true),
      L(U(e.version, "appendices"), {
        after: n.medium,
      }),
      ...(t
        ? []
        : [
            new s({
              text: "Appendix A: IP Address Allocation",
              heading: h.HEADING_2,
              spacing: {
                before: n.medium,
                after: n.small,
              },
            }),
            new s({
              text: "The following table documents all IP address allocations for VCF management components. These addresses should be reserved in organizational IPAM systems and configured in DNS prior to deployment.",
              spacing: {
                after: n.small,
              },
            }),
            Ca(e),
            b(n.medium),
          ]),
      new s({
        text: t ? "Appendix A: Network Segment Overview" : "Appendix B: VLAN Assignment",
        heading: h.HEADING_2,
        spacing: {
          before: n.medium,
          after: n.small,
        },
      }),
      new s({
        text: t
          ? "The following table describes the network segments used in this design. Specific VLAN IDs, subnets, and gateway addresses are documented in the Low-Level Design (LLD) document."
          : "The following table documents VLAN assignments for all VCF network segments. Physical switch configurations must align with these assignments prior to deployment.",
        spacing: {
          after: n.small,
        },
      }),
      t ? kt(e) : Sa(e),
      b(n.medium),
      new s({
        text: "Appendix C: Glossary",
        heading: h.HEADING_2,
        spacing: {
          before: n.medium,
          after: n.small,
        },
      }),
      new s({
        text: "The following terminology is used throughout this document:",
        spacing: {
          after: n.small,
        },
      }),
      ...[
        "VCF - VMware Cloud Foundation: The integrated software platform for private cloud",
        "SDDC - Software-Defined Data Center: Virtualized compute, storage, and networking infrastructure",
        "vSAN - VMware Virtual SAN: Software-defined storage using local host drives",
        "vSAN ESA - vSAN Express Storage Architecture: Next-generation vSAN with enhanced performance",
        "NSX - VMware NSX: Network virtualization and security platform",
        "FTT - Failures to Tolerate: Number of simultaneous failures a vSAN policy can sustain",
        "HA - High Availability: vSphere feature providing VM restart on host failure",
        "DRS - Distributed Resource Scheduler: vSphere feature for automated workload balancing",
        "HCL - Hardware Compatibility List: VMware-certified hardware for VCF deployment",
        ...Dn(e),
      ].map(
        (a) =>
          new s({
            text: `• ${a}`,
            spacing: {
              after: n.small,
            },
          }),
      ),
    ],
  };
}
function ta(e, t, a = "callout") {
  var u;
  var m;
  var p;
  var g;
  var w;
  const o = (m = (u = e.enterpriseConfig) == null ? undefined : u.nsxAdvanced) == null ? undefined : m.securityConfig;
  if (!o) {
    return {
      properties: {},
      children: [],
    };
  }
  const r = [
    B("NSX Security Policy", h.HEADING_1, true),
    new s({
      text: "This section documents the NSX Distributed Firewall (DFW) configuration including security groups and firewall rule sections used for micro-segmentation.",
      keepNext: true,
      spacing: {
        after: n.medium,
      },
    }),
    new s({
      text: "DFW Configuration",
      heading: h.HEADING_2,
      spacing: {
        before: n.medium,
        after: n.small,
      },
    }),
    $([
      ["DFW Enabled", o.dfwEnabled ? "Yes" : "No"],
      ["Default Rule", o.defaultRule === "allow" ? "Allow" : "Drop"],
      ["Security Groups", d((p = o.securityGroups) == null ? undefined : p.length)],
      ["DFW Sections", d((g = o.sections) == null ? undefined : g.length)],
      ["Total Rules", d((w = o.sections) == null ? undefined : w.reduce((l, f) => l + f.rules.length, 0))],
    ]),
    b(n.medium),
  ];
  if (o.securityGroups.length > 0 && o.sections.some((l) => l.rules.length > 0)) {
    const { labels: l, cells: f } = zt(o.sections, o.securityGroups, o.defaultRule);
    const y = (v) => {
      switch (v) {
        case "allow":
          return "Allow";
        case "drop":
          return "Drop";
        case "reject":
          return "Reject";
        default:
          if (o.defaultRule === "allow") {
            return "Allow";
          } else {
            return "Drop";
          }
      }
    };
    r.push(
      new s({
        text: "Policy Matrix",
        heading: h.HEADING_2,
        spacing: {
          before: n.medium,
          after: n.small,
        },
      }),
      new s({
        text: "Source groups (rows) vs destination groups (columns). Cell shows the effective action based on first-match rule evaluation.",
        keepNext: true,
        spacing: {
          after: n.small,
        },
      }),
      x({
        width: {
          size: 100,
          type: k.PERCENTAGE,
        },
        rows: [
          E(["Src ↓ / Dst →", ...l], {
            isHeader: true,
          }),
          ...l.map((v, D) =>
            E([v, ...f[D].map((V) => y(V.action))], {
              isHeader: false,
            }),
          ),
        ],
      }),
      b(n.medium),
    );
  }
  if (o.securityGroups.length > 0) {
    r.push(
      new s({
        text: "Security Groups",
        heading: h.HEADING_2,
        spacing: {
          before: n.medium,
          after: n.small,
        },
      }),
      new s({
        text: "The following security groups are defined for use in DFW rules:",
        spacing: {
          after: n.small,
        },
      }),
      x({
        width: {
          size: 100,
          type: k.PERCENTAGE,
        },
        rows: [
          E(["Group Name", "Type", "Criteria"], {
            isHeader: true,
          }),
          ...o.securityGroups.map((l) =>
            E([l.name, l.type.charAt(0).toUpperCase() + l.type.slice(1), l.criteria || "-"], {
              isHeader: false,
            }),
          ),
        ],
      }),
      b(n.medium),
    );
  }
  o.sections.forEach((l) => {
    var f;
    r.push(
      new s({
        text: `DFW Section: ${l.name}`,
        heading: h.HEADING_2,
        spacing: {
          before: n.medium,
          after: n.small,
        },
      }),
      new s({
        children: [
          new T({
            text: "Category: ",
            bold: true,
          }),
          new T({
            text: l.category.charAt(0).toUpperCase() + l.category.slice(1),
          }),
          new T({
            text: "  |  ",
          }),
          new T({
            text: "Scope: ",
            bold: true,
          }),
          new T({
            text: l.scope === "project" ? "Project" : l.scope === "vpc" ? "VPC" : "Default Space",
          }),
          new T({
            text: "  |  ",
          }),
          new T({
            text: "Rules: ",
            bold: true,
          }),
          new T({
            text: d((f = l.rules) == null ? undefined : f.length),
          }),
        ],
        spacing: {
          after: n.small,
        },
      }),
    );
    if (l.rules.length > 0) {
      const y = new Map(o.securityGroups.map((D) => [D.id, D.name]));
      const v = (D) => (D.length === 0 ? "Any" : D.map((V) => y.get(V) || V).join(", "));
      r.push(
        x({
          width: {
            size: 100,
            type: k.PERCENTAGE,
          },
          rows: [
            E(["Rule Name", "Source", "Destination", "Service", "Action", "Compliance"], {
              isHeader: true,
            }),
            ...l.rules.map((D) =>
              E(
                [
                  D.name,
                  v(D.sourceGroups),
                  v(D.destinationGroups),
                  D.services.join(", "),
                  D.action.charAt(0).toUpperCase() + D.action.slice(1),
                  (D.complianceTags || []).join(", ") || "-",
                ],
                {
                  isHeader: false,
                },
              ),
            ),
          ],
        }),
        b(n.medium),
      );
    }
  });
  const c = [];
  o.sections.forEach((l) => {
    l.rules.forEach((f) => {
      (f.complianceTags || []).forEach((y) => {
        c.push({
          tag: y,
          ruleName: f.name,
          sectionName: l.name,
        });
      });
    });
  });
  if (c.length > 0) {
    const l = new Map();
    for (const f of c) {
      const y = f.tag.includes(":") ? f.tag.split(":")[0].trim() : f.tag;
      const v = l.get(y) || [];
      v.push(f);
      l.set(y, v);
    }
    r.push(
      new s({
        text: "Compliance Summary",
        heading: h.HEADING_2,
        spacing: {
          before: n.medium,
          after: n.small,
        },
      }),
      new s({
        text: "DFW rules tagged with compliance framework references:",
        keepNext: true,
        spacing: {
          after: n.small,
        },
      }),
      x({
        width: {
          size: 100,
          type: k.PERCENTAGE,
        },
        rows: [
          E(["Framework", "Tag", "Rule", "Section"], {
            isHeader: true,
          }),
          ...c.map((f) => {
            const y = f.tag.includes(":") ? f.tag.split(":")[0].trim() : f.tag;
            return E([y, f.tag, f.ruleName, f.sectionName], {
              isHeader: false,
            });
          }),
        ],
      }),
      b(n.medium),
    );
  }
  const i = re(t, "createNSXSecuritySection");
  if (i.length > 0) {
    r.push(...ue(i, a));
  }
  return {
    properties: {},
    children: r,
  };
}
function S(e, t = false) {
  return E(e, {
    isHeader: t,
  });
}
function na(e) {
  const t = e.toSorted((a, o) => {
    const r = ["architecture", "compute", "storage", "network", "security", "operations"];
    return r.indexOf(a.category) - r.indexOf(o.category);
  });
  return x({
    width: {
      size: 100,
      type: k.PERCENTAGE,
    },
    rows: [
      new z({
        cantSplit: true,
        children: [
          I(label("decisions.col.id"), 12),
          I(label("decisions.col.decision"), 25),
          I(label("decisions.col.justification"), 25),
          I(label("decisions.col.implication"), 25),
          I(label("decisions.col.type"), 13),
        ],
      }),
      ...t.map(
        (a) =>
          new z({
            cantSplit: true,
            children: [
              M(a.id),
              M(a.decision),
              M(a.rationale),
              M(a.implications || "-"),
              M(label(`decisions.type.${a.decisionType || "Recommendation"}`, undefined, a.decisionType)),
            ],
          }),
      ),
    ],
  });
}
function I(e, t) {
  return new oe({
    width: {
      size: t,
      type: k.PERCENTAGE,
    },
    shading: {
      fill: F.primary,
    },
    children: [
      new s({
        children: [
          new T({
            text: e,
            bold: true,
            color: F.headerText,
            size: W.small,
          }),
        ],
      }),
    ],
  });
}
function M(e) {
  return new oe({
    children: [
      new s({
        children: [
          new T({
            text: e,
            size: W.small,
          }),
        ],
      }),
    ],
  });
}
function Et(e) {
  if (X(e ?? "")) {
    return "VCF Operations, VCF Automation, VCF Operations for Networks, VCF Management Services, and License Server";
  } else {
    return "VCF Operations, VCF Automation, VCF Operations for Logs, VCF Operations for Networks, and Identity Broker";
  }
}
function aa(e) {
  if (X(e ?? "")) {
    return "vCenter Server, NSX Manager, and NSX Edge are deployed locally to this instance for autonomous workload management. Fleet Lifecycle and SDDC Lifecycle services remain on the primary instance in the VCF Management Services (VCFMS) cluster.";
  } else {
    return "SDDC Manager, vCenter Server, NSX Manager, and NSX Edge are deployed locally to this instance for autonomous workload management.";
  }
}
function oa(e) {
  if (X(e ?? "")) {
    return "No workload domains are included in this initial design. Workload domains can be added post-deployment through the SDDC Lifecycle services in VCF Management Services (VCFMS) to accommodate production workloads as requirements are finalized.";
  } else {
    return "No workload domains are included in this initial design. Workload domains can be added post-deployment through SDDC Manager to accommodate production workloads as requirements are finalized.";
  }
}
function ra(e) {
  if (X(e ?? "")) {
    return "Management — vCenter, NSX Manager, host management";
  } else {
    return "Management — SDDC Manager, vCenter, NSX Manager, host management";
  }
}
function ia(e) {
  if (X(e ?? "")) {
    return "Appliance Management — vCenter Server, VCF Management Services (VCFMS), License Server dedicated management";
  } else {
    return "Appliance Management — vCenter Server, SDDC Manager dedicated management";
  }
}
function sa(e) {
  if (X(e ?? "")) {
    return "Management appliance traffic (vCenter, VCF Management Services (VCFMS), License Server)";
  } else {
    return "Management appliance traffic (vCenter, SDDC Manager)";
  }
}
function ca(e) {
  var t;
  return ((t = e.networkConfig.applianceManagement) == null ? undefined : t.name) ?? e.networkConfig.management.name;
}
function la(e) {
  const t = [
    e != null && e.fleetFqdn ? `Fleet: ${e.fleetFqdn}` : null,
    e != null && e.instanceFqdn ? `Instance: ${e.instanceFqdn}` : null,
    e != null && e.runtimeFqdn ? `Runtime: ${e.runtimeFqdn}` : null,
  ].filter((a) => a !== null);
  if (t.length > 0) {
    return t.join("; ");
  } else {
    return "TBD";
  }
}
function ua(e) {
  const t = (e == null ? undefined : e.cidr) || "TBD";
  if (e != null && e.excludedAddresses && e.excludedAddresses.length > 0) {
    return `${t} (Excluded: ${e.excludedAddresses.join(", ")})`;
  } else {
    return t;
  }
}
function kt(e) {
  const t = e.networkConfig;
  const a = [
    S(["Network Segment", "Purpose"], true),
    S([t.management.name, ra(e.version)]),
    S([t.vmotion.name, "vMotion — live VM migration traffic"]),
    S([t.vsan.name, "vSAN — storage traffic and replication"]),
    S([t.nsxOverlay.name, "NSX Overlay — TEP transport for GENEVE encapsulation"]),
  ];
  if (t.edgeUplink) {
    a.push(S([t.edgeUplink.name, "NSX Edge Uplink — north/south routing via edge nodes"]));
  }
  if (t.edgeTep) {
    a.push(S([t.edgeTep.name, "NSX Edge TEP — edge overlay transport"]));
  }
  if (t.applianceManagement) {
    a.push(S([t.applianceManagement.name, ia(e.version)]));
  }
  return x({
    width: {
      size: 100,
      type: k.PERCENTAGE,
    },
    rows: a,
  });
}
function ma(e) {
  const t = e.networkConfig;
  const a = [
    S(["Network", "VLAN", "Subnet", "Gateway", "MTU"], true),
    S([t.management.name, d(t.management.vlanId), t.management.subnet, t.management.gateway, d(t.management.mtu)]),
    S([t.vmotion.name, d(t.vmotion.vlanId), t.vmotion.subnet, t.vmotion.gateway, d(t.vmotion.mtu)]),
    S([t.vsan.name, d(t.vsan.vlanId), t.vsan.subnet, t.vsan.gateway, d(t.vsan.mtu)]),
    S([t.nsxOverlay.name, d(t.nsxOverlay.vlanId), t.nsxOverlay.subnet, t.nsxOverlay.gateway, d(t.nsxOverlay.mtu)]),
  ];
  if (t.edgeUplink) {
    a.push(
      S([t.edgeUplink.name, d(t.edgeUplink.vlanId), t.edgeUplink.subnet, t.edgeUplink.gateway, d(t.edgeUplink.mtu)]),
    );
  }
  if (t.edgeTep) {
    a.push(S([t.edgeTep.name, d(t.edgeTep.vlanId), t.edgeTep.subnet, t.edgeTep.gateway, d(t.edgeTep.mtu)]));
  }
  if (t.applianceManagement) {
    a.push(
      S([
        t.applianceManagement.name,
        d(t.applianceManagement.vlanId),
        t.applianceManagement.subnet,
        t.applianceManagement.gateway,
        d(t.applianceManagement.mtu),
      ]),
    );
  }
  return x({
    width: {
      size: 100,
      type: k.PERCENTAGE,
    },
    rows: a,
  });
}
function da(e) {
  const t = e.networkConfig;
  const a = [
    S(["Network", "IP Pool Start", "IP Pool End"], true),
    S([t.management.name, t.management.ipPoolStart, t.management.ipPoolEnd]),
    S([t.vmotion.name, t.vmotion.ipPoolStart, t.vmotion.ipPoolEnd]),
    S([t.vsan.name, t.vsan.ipPoolStart, t.vsan.ipPoolEnd]),
    S([t.nsxOverlay.name, t.nsxOverlay.ipPoolStart, t.nsxOverlay.ipPoolEnd]),
  ];
  if (t.edgeUplink) {
    a.push(S([t.edgeUplink.name, t.edgeUplink.ipPoolStart, t.edgeUplink.ipPoolEnd]));
  }
  if (t.edgeTep) {
    a.push(S([t.edgeTep.name, t.edgeTep.ipPoolStart, t.edgeTep.ipPoolEnd]));
  }
  if (t.applianceManagement) {
    a.push(S([t.applianceManagement.name, t.applianceManagement.ipPoolStart, t.applianceManagement.ipPoolEnd]));
  }
  return x({
    width: {
      size: 100,
      type: k.PERCENTAGE,
    },
    rows: a,
  });
}
function pa(e) {
  const t = e == null ? undefined : e.placement;
  if (!t) {
    const o = e == null ? undefined : e.siteId;
    if (o === "preferred") {
      return "Preferred";
    } else if (o === "secondary") {
      return "Secondary";
    } else {
      return "—";
    }
  }
  const a = [];
  if (t.siteId) {
    a.push(t.siteId === "preferred" ? "Preferred" : "Secondary");
  }
  if (t.availabilityZoneId) {
    a.push(t.availabilityZoneId);
  }
  if (t.rackId) {
    a.push(t.rackId);
  }
  if (a.length > 0) {
    return a.join(" / ");
  } else {
    return "—";
  }
}
function Ce(e) {
  if (e == null || !e.length) {
    return "—";
  }
  const t = e.map((r) => pa(r));
  const a = [...new Set(t)];
  if (a.length === 1) {
    return a[0];
  }
  const o = {};
  for (const r of t) {
    o[r] = (o[r] || 0) + 1;
  }
  return Object.entries(o)
    .map(([r, c]) => `${c}×${r}`)
    .join(" + ");
}
function fa(e) {
  var p;
  var g;
  var w;
  const t = e.managementDomain.operationsAndAutomation;
  const a = e.managementDomain.applianceIPs;
  const o = e.managementDomain.clusters;
  const r = o.length > 1;
  const c = e.version ?? "";
  const i = (l) => {
    var v;
    var D;
    var V;
    var R;
    var P;
    var H;
    if (!r) {
      return "";
    }
    const f = a == null ? undefined : a[l];
    let y;
    if (
      f &&
      "nodes" in f &&
      (V = (D = (v = f.nodes) == null ? undefined : v[0]) == null ? undefined : D.placement) != null &&
      V.clusterId
    ) {
      y = f.nodes[0].placement.clusterId;
    } else if (f && !Array.isArray(f) && "placement" in f && (R = f.placement) != null && R.clusterId) {
      y = f.placement.clusterId;
    }
    if (y) {
      return ((H = o.find((C) => C.id === y)) == null ? undefined : H.name) || "—";
    } else {
      return ((P = o[0]) == null ? undefined : P.name) || "—";
    }
  };
  const u = r ? ["Appliance", "Deployment Mode", "Cluster", "Site"] : ["Appliance", "Deployment Mode", "Site"];
  const m = (l, f, y, v) => S(r ? [l, f, i(y), v] : [l, f, v]);
  if (X(c)) {
    const l = t;
    const f = [S(u, true)];
    for (const y of Vt(c)) {
      const v = Ht(c, y);
      if (!v) {
        continue;
      }
      const D = l[y] ?? {
        mode: "simple",
      };
      const V = a == null ? undefined : a[y];
      const R = V && "nodes" in V ? Ce(V.nodes || []) : "—";
      f.push(m(v.displayName, D.mode.toUpperCase(), y, R));
    }
    return x({
      width: {
        size: 100,
        type: k.PERCENTAGE,
      },
      rows: f,
    });
  }
  return x({
    width: {
      size: 100,
      type: k.PERCENTAGE,
    },
    rows: [
      S(u, true),
      m(
        "VCF Operations",
        t.vcfOperations.mode.toUpperCase(),
        "vcfOperations",
        Ce(((p = a == null ? undefined : a.vcfOperations) == null ? undefined : p.nodes) || []),
      ),
      m("VCF Operations Collector", t.vcfOperationsCollector.mode.toUpperCase(), "vcfOperationsCollector", "—"),
      m(
        "VCF Automation",
        t.vcfAutomation.mode.toUpperCase(),
        "vcfAutomation",
        Ce(((g = a == null ? undefined : a.vcfAutomation) == null ? undefined : g.nodes) || []),
      ),
      m("VCF Operations for Logs", t.vcfOperationsForLogs.mode.toUpperCase(), "vcfOperationsForLogs", "—"),
      m("VCF Operations for Networks", t.vcfOperationsForNetworks.mode.toUpperCase(), "vcfOperationsForNetworks", "—"),
      m(
        "Identity Broker",
        t.identityBroker.mode.toUpperCase(),
        "identityBroker",
        Ce(((w = a == null ? undefined : a.identityBroker) == null ? undefined : w.nodes) || []),
      ),
    ],
  });
}
function ha(e) {
  const t = e.managementDomain.applianceIPs;
  if (!t) {
    return null;
  }
  const a = [];
  const o = e.version ?? "";
  const r = X(o)
    ? ["nsxManager", "vcfOperations", "vcfAutomation"]
    : ["nsxManager", "vcfOperations", "vcfAutomation", "identityBroker"];
  const c = X(o)
    ? {
        nsxManager: "NSX Manager",
        vcfOperations: "VCF Operations",
        vcfAutomation: "VCF Automation",
      }
    : {
        nsxManager: "NSX Manager",
        vcfOperations: "VCF Operations",
        vcfAutomation: "VCF Automation",
        identityBroker: "Identity Broker",
      };
  for (const i of r) {
    const u = t[i];
    if (!u || !("nodes" in u)) {
      continue;
    }
    const m = u.nodes;
    if (m) {
      m.forEach((p, g) => {
        var w;
        var l;
        if ((l = (w = p.placement) == null ? undefined : w.hostAffinity) != null && l.hostId) {
          const f = p.placement.hostAffinity;
          a.push({
            name: `${c[i] || i}-Node${g + 1}-Affinity`,
            type: f.rule || "should",
            vmGroup: `${c[i] || i}-VMs`,
            hostGroup: f.hostGroupName || `${p.placement.siteId || ""}-${p.placement.availabilityZoneId || ""}-Hosts`,
            scope: "Management Cluster",
          });
        }
      });
    }
  }
  if (a.length === 0) {
    return null;
  } else {
    return x({
      width: {
        size: 100,
        type: k.PERCENTAGE,
      },
      rows: [
        S(["Rule Name", "Rule Type", "VM Group", "Host Group", "Scope"], true),
        ...a.map((i) => S([i.name, i.type, i.vmGroup, i.hostGroup, i.scope])),
      ],
    });
  }
}
function ga(e) {
  return x({
    width: {
      size: 100,
      type: k.PERCENTAGE,
    },
    rows: [
      S(["Resource", "Management Domain", "Workload Domains", "Total"], true),
      S([
        "Total Hosts",
        d(e.managementDomain.totalHosts),
        d(e.workloadDomains.reduce((t, a) => t + (a.totalHosts ?? 0), 0)),
        d(e.totals.totalHosts),
      ]),
      S([
        "Total pCPUs",
        d(e.managementDomain.totalCpu),
        d(e.workloadDomains.reduce((t, a) => t + (a.totalCpu ?? 0), 0)),
        d(e.totals.totalCpu),
      ]),
      S([
        "Total RAM (GB)",
        d(e.managementDomain.totalRamGB),
        d(e.workloadDomains.reduce((t, a) => t + (a.totalRamGB ?? 0), 0)),
        d(e.totals.totalRamGB),
      ]),
      S([
        "Total Storage (TB)",
        (e.managementDomain.totalStorageTB ?? 0).toFixed(1),
        e.workloadDomains.reduce((t, a) => t + (a.totalStorageTB ?? 0), 0).toFixed(1),
        (e.totals.totalStorageTB ?? 0).toFixed(1),
      ]),
    ],
  });
}
function wa(e) {
  return x({
    width: {
      size: 100,
      type: k.PERCENTAGE,
    },
    columnWidths: Ve([12, 16, 22, 50]),
    rows: [
      S(["Version", "Date", "Author", "Changes"], true),
      ...e.map((t) => S([t.version, t.date, t.author || "-", t.changes])),
    ],
  });
}
function va() {
  return x({
    width: {
      size: 100,
      type: k.PERCENTAGE,
    },
    columnWidths: Ve([28, 28, 28, 16]),
    rows: [
      S(["Role", "Name", "Signature", "Date"], true),
      S(["Technical Lead", "", "", ""]),
      S(["Project Manager", "", "", ""]),
      S(["Customer Sponsor", "", "", ""]),
    ],
  });
}
function ya() {
  return x({
    width: {
      size: 100,
      type: k.PERCENTAGE,
    },
    columnWidths: Ve([1, 1, 1]),
    rows: [
      S(["Name", "Role", "Organization"], true),
      S(["", "Technical Lead", ""]),
      S(["", "Project Manager", ""]),
      S(["", "Customer Contact", ""]),
    ],
  });
}
function Sa(e) {
  const t = e.networkConfig;
  const a = [
    S(["VLAN ID", "Name", "Purpose"], true),
    S([d(t.management.vlanId), t.management.name, "Management traffic"]),
    S([d(t.vmotion.vlanId), t.vmotion.name, "vMotion traffic"]),
    S([d(t.vsan.vlanId), t.vsan.name, "vSAN storage traffic"]),
    S([d(t.nsxOverlay.vlanId), t.nsxOverlay.name, "NSX overlay transport"]),
  ];
  if (t.edgeUplink) {
    a.push(S([d(t.edgeUplink.vlanId), t.edgeUplink.name, "NSX Edge uplink traffic"]));
  }
  if (t.edgeTep) {
    a.push(S([d(t.edgeTep.vlanId), t.edgeTep.name, "NSX Edge TEP overlay traffic"]));
  }
  if (t.applianceManagement) {
    a.push(S([d(t.applianceManagement.vlanId), t.applianceManagement.name, sa(e.version)]));
  }
  return x({
    width: {
      size: 100,
      type: k.PERCENTAGE,
    },
    rows: a,
  });
}
function Ca(e) {
  var u;
  var m;
  var p;
  var g;
  var w;
  var l;
  var f;
  var y;
  const t = e.networkConfig;
  const a = e.managementDomain.applianceIPs;
  const o = ca(e);
  const r = [
    S(["Component", "Hostname", "IP Address", "Network"], true),
    ...(X(e.version ?? "")
      ? [
          S([
            "VCF Management Services (VCFMS)",
            la(a == null ? undefined : a.vcfManagementServices),
            ua(a == null ? undefined : a.vcfManagementServices),
            o,
          ]),
          S([
            "License Server",
            ((u = a == null ? undefined : a.licenseServer) == null ? undefined : u.hostname) || "TBD",
            ((m = a == null ? undefined : a.licenseServer) == null ? undefined : m.ipAddress) || "TBD",
            o,
          ]),
        ]
      : [
          S([
            "SDDC Manager",
            ((p = a == null ? undefined : a.sddcManager) == null ? undefined : p.hostname) || "TBD",
            ((g = a == null ? undefined : a.sddcManager) == null ? undefined : g.ipAddress) || "TBD",
            t.management.name,
          ]),
        ]),
    S([
      "vCenter Server",
      ((w = a == null ? undefined : a.vCenterServer) == null ? undefined : w.hostname) || "TBD",
      ((l = a == null ? undefined : a.vCenterServer) == null ? undefined : l.ipAddress) || "TBD",
      t.management.name,
    ]),
  ];
  if ((f = a == null ? undefined : a.nsxManager) != null && f.vip) {
    r.push(S(["NSX Manager VIP", "", a.nsxManager.vip, t.management.name]));
  }
  const c = ((y = a == null ? undefined : a.nsxManager) == null ? undefined : y.nodes) || [];
  for (let v = 0; v < Math.max(3, c.length); v++) {
    const D = c[v];
    r.push(
      S([
        `NSX Manager ${v + 1}`,
        (D == null ? undefined : D.hostname) || "TBD",
        (D == null ? undefined : D.ipAddress) || "TBD",
        t.management.name,
      ]),
    );
  }
  const i = (a == null ? undefined : a.nsxEdge) || [];
  if (i.length > 0) {
    i.forEach((v, D) => {
      r.push(S([`NSX Edge ${D + 1}`, v.hostname || "TBD", v.ipAddress || "TBD", t.management.name]));
    });
  } else {
    r.push(S(["NSX Edge 1", "TBD", "TBD", t.management.name]));
    r.push(S(["NSX Edge 2", "TBD", "TBD", t.management.name]));
  }
  if (a != null && a.vcfOperations) {
    if (a.vcfOperations.vip) {
      r.push(S(["VCF Operations VIP", "", a.vcfOperations.vip, t.management.name]));
    }
    a.vcfOperations.nodes.forEach((v, D) => {
      r.push(S([`VCF Operations ${D + 1}`, v.hostname || "TBD", v.ipAddress || "TBD", t.management.name]));
    });
  }
  if (a != null && a.vcfAutomation) {
    if (a.vcfAutomation.vip) {
      r.push(S(["VCF Automation VIP", "", a.vcfAutomation.vip, t.management.name]));
    }
    a.vcfAutomation.nodes.forEach((v, D) => {
      r.push(S([`VCF Automation ${D + 1}`, v.hostname || "TBD", v.ipAddress || "TBD", t.management.name]));
    });
  }
  return x({
    width: {
      size: 100,
      type: k.PERCENTAGE,
    },
    rows: r,
  });
}
function ba(e, t) {
  const a = e.vcpu + t.vcpu;
  const o = e.ramGB + t.ramGB;
  const r = e.storageGB + t.storageGB;
  return x({
    width: {
      size: 100,
      type: k.PERCENTAGE,
    },
    rows: [
      S(["Category", "vCPU", "RAM (GB)", "Storage (GB)"], true),
      S(["Management Appliances", d(e.vcpu), d(e.ramGB), d(e.storageGB)]),
      S(["Management VMs", d(t.vcpu), d(t.ramGB), d(t.storageGB)]),
      S(["Combined Total", d(a), d(o), d(r)]),
    ],
  });
}
function Da(e) {
  return x({
    width: {
      size: 100,
      type: k.PERCENTAGE,
    },
    rows: [
      S(["Appliance", "vCPU", "RAM (GB)", "Storage (GB)"], true),
      ...e.map((t) => S([t.name, d(t.vcpu), d(t.ramGB), d(t.storageGB)])),
    ],
  });
}
function Aa(e) {
  return x({
    width: {
      size: 100,
      type: k.PERCENTAGE,
    },
    rows: [
      S(["Component", "Instances", "vCPU", "RAM (GB)", "Storage (GB)"], true),
      ...e.breakdown
        .filter((t) => t.enabled)
        .map((t) => S([t.name, d(t.instanceCount), d(t.vcpu), d(t.ramGB), d(t.storageGB)])),
      S(["Total", "", d(e.vcpu), d(e.ramGB), d(e.storageGB)]),
    ],
  });
}
export { ea as createNSXLogicalTopologyElements, Wn as exportToWord, La as exportToWordBlob, _a as exportToWordLegacy };
