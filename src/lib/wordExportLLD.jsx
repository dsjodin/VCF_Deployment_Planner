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
  ax as ze,
  aF as Ye,
  aK as ye,
  b as Y,
  k as Xe,
  aa as je,
  ab as Ze,
  ap as Ke,
  al as pe,
  am as qe,
} from "../main.jsx";
import { j as we, k as Ae, P as C, T as G, W as E, H as p } from "../texts/docxLocalized.js";
import { withDocumentLanguage } from "../texts/documentLabels.js";
import { g as ne } from "./clusterStorage.jsx";
import {
  n as Se,
  o as Ce,
  w as Ee,
  m as ue,
  g as P,
  c as l,
  p as Qe,
  q as Je,
  r as et,
  W as h,
  i as tt,
  j as De,
  k as ot,
  e as S,
  s as i,
  f as v,
  d as D,
  b as at,
} from "./wordCommon.jsx";
import {
  s as se,
  p as ve,
  b as Ge,
  a as rt,
  c as be,
  g as T,
  d as nt,
  e as st,
  f as it,
  h as ct,
} from "./instanceForExport.jsx";
import { c as pt } from "./hcxExportSections.jsx";
import { c as ut } from "./migrationPlanExportSections.jsx";
import { E as Q } from "./hldContent.jsx";
import "../vendor/reactflow.js";
import "../vendor/icons.js";
import "../vendor/cjs-helpers.js";
async function vt(e, o, t, r, a = "all-instances", s) {
  return withDocumentLanguage(r, () => buildAndSaveLLD(e, o, t, r, a, s));
}
async function buildAndSaveLLD(e, o, t, r, a, s) {
  try {
    const c = await He(e, o, a);
    const f = await Me(e, t, r);
    if (s && s > 0) {
      const { createDraftWatermarkParagraph: n } = await ze(
        async () => {
          const { createDraftWatermarkParagraph: d } = await import("./draftWatermark.jsx");
          return {
            createDraftWatermarkParagraph: d,
          };
        },
        __vite__mapDeps([0, 1, 2]),
      );
      f.children.unshift(n(s));
    }
    const u = new we({
      features: {
        updateFields: true,
      },
      styles: {
        paragraphStyles: Ee(),
      },
      sections: [
        f,
        {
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
            default: await Ce(t, `${e.name} - LLD`, r),
          },
          footers: {
            default: Se(r),
          },
          children: c,
        },
      ],
    });
    const w = await Ae.toBlob(u);
    Ye.saveAs(w, `${e.name.replace(/\s+/g, "-").toLowerCase()}-lld.docx`);
  } catch (c) {
    throw new Error(`Failed to generate Word LLD document: ${c instanceof Error ? c.message : "Unknown error"}`);
  }
}
async function Gt(e, o, t, r, a = "all-instances") {
  return withDocumentLanguage(r, () => buildLLDBlob(e, o, t, r, a));
}
async function buildLLDBlob(e, o, t, r, a) {
  const s = await He(e, o, a);
  const c = new we({
    features: {
      updateFields: true,
    },
    styles: {
      paragraphStyles: Ee(),
    },
    sections: [
      await Me(e, t, r),
      {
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
          default: await Ce(t, `${e.name} - LLD`),
        },
        footers: {
          default: Se(r),
        },
        children: s,
      },
    ],
  });
  return Ae.toBlob(c);
}
function x(e) {
  const o = [];
  e.forEach((t) => {
    if (t.children) {
      o.push(...t.children);
    }
  });
  return o;
}
function Pe(e) {
  var o;
  return ((o = e.enterpriseConfig) != null && !!o.nsxAdvanced) || !!e.workloadDomains.some((t) => t.nsxAdvanced);
}
function J(e) {
  return Y(e.version ?? "") && !!e.hcx;
}
function Te(e) {
  return {
    properties: {},
    children: pt(e, {
      headingLevel: p.HEADING_1,
      pageBreakBefore: true,
    }),
  };
}
function ke(e) {
  return {
    properties: {},
    children: ut(e, {
      headingLevel: p.HEADING_1,
      pageBreakBefore: true,
    }),
  };
}
function le(e, o, t, r) {
  var u;
  var w;
  var n;
  var d;
  var y;
  const a = Pe(e);
  const s = (w = (u = e.enterpriseConfig) == null ? undefined : u.stretchedCluster) != null && !!w.enabled;
  const c = (d = (n = e.enterpriseConfig) == null ? undefined : n.availabilityZones) != null && !!d.enabled;
  const f = (y = e.enterpriseConfig) != null && !!y.multiRackNetwork;
  return [
    Re(e, o, r == null || !r.suppressFirstPageBreak),
    Ie(e, o),
    ...(e.workloadDomains.length > 0 ? [xe(e, o, t)] : []),
    Fe(e, o),
    _e(e, o),
    Be(e, o),
    ...(a ? [Le(e)] : []),
    ...(J(e) ? [Te(e)] : []),
    ...(J(e) && e.migrationPlan ? [ke(e)] : []),
    ...(s ? [Ve(e, o)] : []),
    ...(c ? [$e(e)] : []),
    ...(f ? [Oe(e)] : []),
  ];
}
async function te(e, o, t) {
  const r = t.get(e.id);
  if (r) {
    return r;
  }
  const a =
    e.role === "primary" && o
      ? o
      : {
          hldImages: await ve(e.design),
          workloadDomainImages: await Ge(e.design),
        };
  t.set(e.id, a);
  return a;
}
function lt(e) {
  return se(e).map((o) => ({
    name: o.name,
    role: o.role,
    design: o.design,
  }));
}
async function me(e) {
  var o;
  if (((o = e.fleetConfig) == null ? undefined : o.enabled) !== true) {
    return null;
  } else {
    return be("fleet-topology", e, {
      instances: lt(e),
    });
  }
}
async function He(e, o, t) {
  var y;
  var A;
  var g;
  var m;
  var M;
  var $;
  var O;
  var b;
  var k;
  var I;
  var U;
  var ie;
  var ce;
  const r = ((y = e.fleetConfig) == null ? undefined : y.enabled) === true && se(e).length > 0;
  if (!r) {
    const H = await ve(e);
    const W = await Ge(e);
    const ee = r || ((A = e.fleetConfig) != null && A.enabled) ? await me(e) : null;
    const B = Pe(e);
    const X = (m = (g = e.enterpriseConfig) == null ? undefined : g.stretchedCluster) != null && !!m.enabled;
    const F = ($ = (M = e.enterpriseConfig) == null ? undefined : M.availabilityZones) != null && !!$.enabled;
    const j = (O = e.enterpriseConfig) != null && !!O.multiRackNetwork;
    const Z = (b = e.fleetConfig) != null && !!b.enabled;
    const Ue = (k = e.siteProtection) != null && !!k.enabled;
    const We = [
      ue(),
      oe(e, H),
      Re(e, H),
      Ie(e, H),
      ...(e.workloadDomains.length > 0 ? [xe(e, H, W)] : []),
      Fe(e, H),
      _e(e, H),
      Be(e, H),
      ...(B ? [Le(e)] : []),
      ...(J(e) ? [Te(e)] : []),
      ...(J(e) && e.migrationPlan ? [ke(e)] : []),
      ...(X ? [Ve(e, H)] : []),
      ...(F ? [$e(e)] : []),
      ...(j ? [Oe(e)] : []),
      ...(Z ? [ge(e, ee ?? undefined)] : []),
      ...(Ue ? [Ne(e, H)] : []),
      ae(e),
      ...(o ? [re(e, o)] : []),
    ];
    return x(We);
  }
  const a = rt(e, t);
  const s = {
    id: "current",
    name: e.name,
    role: "primary",
    design: e,
  };
  const c = new Map();
  const f = x([ue()]);
  if (t === "all-instances" && a.length > 1) {
    const H = (I = e.siteProtection) != null && !!I.enabled;
    const W = await te(s, undefined, c);
    const ee = (U = e.fleetConfig) != null && U.enabled ? await me(e) : null;
    f.push(
      ...x([
        oe(e, W.hldImages),
        ...((ie = e.fleetConfig) != null && ie.enabled ? [ge(e, ee ?? undefined)] : []),
        ...(H ? [Ne(e, W.hldImages)] : []),
        ae(e),
        ...(o ? [re(e, o)] : []),
      ]),
    );
    for (const B of a) {
      const X = await te(B, W, c);
      const F = await be("architecture-overview", B.design, {
        instanceOnly: true,
      });
      const j = [];
      if (F) {
        const Z = T(F.metadata);
        j.push(...P(F.data, F.metadata.title, F.metadata.description, Z.width, Z.height));
      }
      f.push(
        l(`Instance: ${B.name} (${B.role === "primary" ? "Primary" : "Secondary"})`, p.HEADING_1, true),
        ...j,
        ...x(
          le(B.design, X.hldImages, X.workloadDomainImages, {
            suppressFirstPageBreak: true,
          }),
        ),
      );
    }
    return f;
  }
  const u = a[0] ?? s;
  const w = await te(u, undefined, c);
  const n = u.role === "primary" ? o : ye(u.design, false);
  const d =
    ((ce = u.design.fleetConfig) == null ? undefined : ce.enabled) === true
      ? {
          ...u.design,
          fleetConfig: {
            ...u.design.fleetConfig,
            enabled: false,
          },
        }
      : u.design;
  f.push(
    ...x([oe(d, w.hldImages)]),
    ...x(le(u.design, w.hldImages, w.workloadDomainImages)),
    ...x([ae(u.design)]),
    ...(n ? x([re(d, n)]) : []),
  );
  return f;
}
async function Me(e, o, t) {
  const { topElements: r, bottomElements: a } = await Qe(e.name, e.version, o, t);
  const s = [
    ...r,
    Je("Low-Level Design Document"),
    new C({
      alignment: "center",
      spacing: {
        after: h.xlarge,
      },
      children: [
        new G({
          text: "IP Allocations & Deployment Specifications",
          font: ot.default,
          size: De.subtitle,
          italics: true,
          color: tt.muted,
        }),
      ],
    }),
    et(e.version),
    ...a,
  ];
  return {
    properties: {},
    children: s,
  };
}
function oe(e, o) {
  var c;
  var f;
  var u;
  const t = e.managementDomain.clusters.reduce((w, n) => w + n.hostCount, 0);
  const r = e.workloadDomains.reduce((w, n) => w + n.clusters.reduce((d, y) => d + y.hostCount, 0), 0);
  const a = [
    l("Document Overview", p.HEADING_1, true),
    new C({
      text: "This Low-Level Design (LLD) document provides the implementation details for the VCF deployment including IP address allocations, hostname configurations, and network specifications required for deployment.",
      keepNext: true,
      spacing: {
        after: h.xlarge,
      },
    }),
  ];
  const s = o == null ? undefined : o.get("architecture-overview");
  if (s) {
    const w = T(s.metadata);
    a.push(...P(s.data, s.metadata.title, s.metadata.description, w.width, w.height));
  }
  a.push(
    l("Deployment Summary", p.HEADING_2),
    S([
      ["VCF Version", e.version],
      [
        "Management Domain Clusters",
        i((f = (c = e.managementDomain) == null ? undefined : c.clusters) == null ? undefined : f.length),
      ],
      ["Management Domain Hosts", i(t)],
      ["Workload Domains", i((u = e.workloadDomains) == null ? undefined : u.length)],
      ["Workload Domain Hosts", i(r)],
      ["Total Hosts", i(t + r)],
      ["Primary Storage", ne(e.managementDomain.clusters[0], e.managementDomain.storageType).type.toUpperCase()],
    ]),
  );
  return {
    properties: {},
    children: a,
  };
}
function Re(e, o, t = true) {
  const r = [
    l("ESX Host Configuration", p.HEADING_1, t),
    new C({
      text: "This section details the hostname and IP address configuration for all ESX hosts in the deployment.",
      keepNext: true,
      spacing: {
        after: h.xlarge,
      },
    }),
  ];
  const a = o == null ? undefined : o.get("compute-architecture");
  if (a) {
    const c = T(a.metadata);
    r.push(...P(a.data, a.metadata.title, undefined, c.width, c.height));
  }
  const s = o == null ? undefined : o.get("fabric-topology");
  if (s) {
    const c = T(s.metadata);
    r.push(...P(s.data, s.metadata.title, undefined, c.width, c.height));
  }
  r.push(l("Management Domain Hosts", p.HEADING_2));
  e.managementDomain.clusters.forEach((c) => {
    r.push(l(`Cluster: ${c.name}`, p.HEADING_3));
    r.push(de(c));
    r.push(v(h.medium));
    if (c.hosts && c.hosts.length > 0) {
      r.push(q(c.hosts));
    } else {
      const f = Array.from(
        {
          length: c.hostCount,
        },
        (u, w) => ({
          id: `host-${w}`,
          hostname: `[Host ${w + 1} FQDN]`,
          ipAddress: "[Management IP]",
          subnetMask: "[Subnet]",
          gateway: "[Gateway]",
          vmotionIp: "[vMotion IP]",
          vsanIp: "[vSAN IP]",
          vtepIp: "[VTEP IP]",
        }),
      );
      r.push(q(f));
    }
    r.push(v(h.medium));
  });
  if (e.workloadDomains.length > 0) {
    r.push(l("Workload Domain Hosts", p.HEADING_2, true));
    e.workloadDomains.forEach((c) => {
      r.push(l(`Workload Domain: ${c.name}`, p.HEADING_3));
      c.clusters.forEach((f) => {
        r.push(
          new C({
            children: [
              new G({
                text: `Cluster: ${f.name}`,
                bold: true,
              }),
            ],
            spacing: {
              before: h.medium,
              after: h.small,
            },
          }),
        );
        r.push(de(f));
        r.push(v(h.medium));
        if (f.hosts && f.hosts.length > 0) {
          r.push(q(f.hosts));
        } else {
          const u = Array.from(
            {
              length: f.hostCount,
            },
            (w, n) => ({
              id: `host-${n}`,
              hostname: `[Host ${n + 1} FQDN]`,
              ipAddress: "[Management IP]",
              subnetMask: "[Subnet]",
              gateway: "[Gateway]",
              vmotionIp: "[vMotion IP]",
              vsanIp: "[vSAN IP]",
              vtepIp: "[VTEP IP]",
            }),
          );
          r.push(q(u));
        }
        r.push(v(h.medium));
      });
    });
  }
  return {
    properties: {},
    children: r,
  };
}
function Ie(e, o) {
  const t = [
    l("Management Domain Appliances", p.HEADING_1, true),
    new C({
      text: "This section details the IP address and hostname configuration for all VCF management appliances.",
      keepNext: true,
      spacing: {
        after: h.xlarge,
      },
    }),
  ];
  const r = o == null ? undefined : o.get("management-domain");
  if (r) {
    const u = T(r.metadata);
    t.push(...P(r.data, r.metadata.title, undefined, u.width, u.height));
  }
  const a = e.managementDomain.applianceIPs;
  t.push(l("SDDC Manager", p.HEADING_2));
  if (a != null && a.sddcManager) {
    t.push(L([a.sddcManager]));
  } else {
    t.push(R(1, "SDDC Manager"));
  }
  t.push(l("vCenter Server", p.HEADING_2));
  if (a != null && a.vCenterServer) {
    t.push(L([a.vCenterServer]));
  } else {
    t.push(R(1, "vCenter Server"));
  }
  t.push(l("NSX Manager Cluster", p.HEADING_2));
  if (a != null && a.nsxManager) {
    t.push(V(a.nsxManager.nodes, a.nsxManager.vip));
  } else {
    t.push(R(3, "NSX Manager", true));
  }
  t.push(l("NSX Edge Nodes", p.HEADING_2));
  if (a != null && a.nsxEdge && a.nsxEdge.length > 0) {
    t.push(L(a.nsxEdge));
  } else {
    t.push(R(2, "NSX Edge"));
  }
  const s = e.managementDomain.operationsAndAutomation.vcfOperations;
  if (s.mode !== "exclude") {
    t.push(l("VCF Operations", p.HEADING_2));
    const u = s.mode === "ha" ? 3 : 1;
    if (a != null && a.vcfOperations) {
      t.push(V(a.vcfOperations.nodes, a.vcfOperations.vip));
    } else {
      t.push(R(u, "VCF Operations", s.mode === "ha"));
    }
  }
  const c = e.managementDomain.operationsAndAutomation.vcfAutomation;
  if (c.mode !== "exclude") {
    t.push(l("VCF Automation", p.HEADING_2));
    const u = c.mode === "ha" ? 3 : 1;
    if (a != null && a.vcfAutomation) {
      t.push(V(a.vcfAutomation.nodes, a.vcfAutomation.vip));
    } else {
      t.push(R(u, "VCF Automation", c.mode === "ha"));
    }
  }
  const f = e.managementDomain.operationsAndAutomation.identityBroker;
  if (!Y(e.version ?? "") && f.mode !== "exclude") {
    t.push(l("Identity Broker", p.HEADING_2));
    if (a != null && a.identityBroker) {
      t.push(V(a.identityBroker.nodes, a.identityBroker.vip));
    } else {
      t.push(R(1, "Identity Broker"));
    }
  }
  if (Y(e.version ?? "")) {
    const u = a == null ? undefined : a.vcfManagementServices;
    t.push(l("VCF Management Services", p.HEADING_2));
    t.push(
      S([
        ["IP Range (CIDR)", (u == null ? undefined : u.cidr) || "(allocate /28 — 12 IPs min, /27 for 30)"],
        ...(u != null && u.excludedAddresses && u.excludedAddresses.length > 0
          ? [["Excluded Addresses", u.excludedAddresses.join(", ")]]
          : []),
        ["Fleet FQDN", (u == null ? undefined : u.fleetFqdn) || "TBD"],
        ["Instance FQDN", (u == null ? undefined : u.instanceFqdn) || "TBD"],
        ["Runtime FQDN", (u == null ? undefined : u.runtimeFqdn) || "TBD"],
      ]),
    );
    t.push(l("License Server", p.HEADING_2));
    if (a != null && a.licenseServer) {
      t.push(L([a.licenseServer]));
    } else {
      t.push(R(1, "License Server"));
    }
  }
  return {
    properties: {},
    children: t,
  };
}
function xe(e, o, t) {
  const r = [
    l("Workload Domain Appliances", p.HEADING_1, true),
    new C({
      text: "This section details the IP address configuration for appliances in each workload domain.",
      keepNext: true,
      spacing: {
        after: h.xlarge,
      },
    }),
  ];
  const a = e.workloadDomains.length > 1;
  const s = o == null ? undefined : o.get("workload-domain");
  if (!a && s) {
    const c = T(s.metadata);
    r.push(...P(s.data, s.metadata.title, undefined, c.width, c.height));
  }
  e.workloadDomains.forEach((c) => {
    var n;
    r.push(l(c.name, p.HEADING_2));
    const f = t == null ? undefined : t.get(c.id);
    if (a && f) {
      const d = T(f.metadata);
      r.push(...P(f.data, f.metadata.title, undefined, d.width, d.height));
    }
    const u = c.applianceIPs;
    r.push(l("vCenter Server", p.HEADING_3));
    if (u != null && u.vCenterServer) {
      r.push(L([u.vCenterServer]));
    } else {
      r.push(R(1, "vCenter Server"));
    }
    r.push(l("NSX Manager Cluster", p.HEADING_3));
    if (u != null && u.nsxManager) {
      r.push(V(u.nsxManager.nodes, u.nsxManager.vip));
    } else {
      r.push(R(3, "NSX Manager", true));
    }
    if (u != null && u.nsxEdge && u.nsxEdge.length > 0) {
      r.push(l("NSX Edge Nodes", p.HEADING_3));
      r.push(L(u.nsxEdge));
    }
    if (u != null && u.aviLoadBalancer) {
      r.push(l("AVI Load Balancer", p.HEADING_3));
      r.push(V(u.aviLoadBalancer.nodes, u.aviLoadBalancer.vip));
    }
    const w =
      (n = c.clusters.find((d) => {
        var y;
        if ((y = d.supervisorCluster) == null) {
          return undefined;
        } else {
          return y.enabled;
        }
      })) == null
        ? undefined
        : n.supervisorCluster;
    if (w != null && w.enabled) {
      const d = w.model === "high-availability" ? 3 : 1;
      const y = (c.name ?? "workload").replace(/\s+/g, "-").toLowerCase();
      const A = Xe(e.networkConfig);
      r.push(l("Supervisor Control Plane", p.HEADING_3));
      const g = [];
      for (let m = 1; m <= d; m++) {
        const M = String(m).padStart(2, "0");
        g.push({
          hostname: `${y}-supervisor-cp-${M}.${A}`,
          ipAddress: "<Allocated by Supervisor>",
          subnetMask: "",
          gateway: "",
        });
      }
      r.push(L(g));
      r.push(
        new C({
          children: [
            new G({
              text: `Model: ${w.model === "high-availability" ? "High Availability (3 CP nodes)" : "Simple (1 CP node)"}`,
              italics: true,
            }),
            new G({
              text: ` | Size: ${w.controlPlaneResources.size} (${w.controlPlaneResources.vcpuPerNode} vCPU, ${w.controlPlaneResources.memoryGBPerNode} GB RAM)`,
              italics: true,
            }),
          ],
          spacing: {
            after: h.small,
          },
        }),
      );
    }
    r.push(v(h.medium));
  });
  return {
    properties: {},
    children: r,
  };
}
function Be(e, o) {
  const t = e.networkConfig;
  const r = [
    l("Network Configuration", p.HEADING_1, true),
    new C({
      text: "Detailed network segment configuration for the VCF deployment.",
      keepNext: true,
      spacing: {
        after: h.xlarge,
      },
    }),
  ];
  const a = o == null ? undefined : o.get("network-architecture");
  if (a) {
    const c = T(a.metadata);
    r.push(...P(a.data, a.metadata.title, undefined, c.width, c.height));
  }
  const s = o == null ? undefined : o.get("nsx-architecture");
  if (s) {
    const c = T(s.metadata);
    r.push(...P(s.data, s.metadata.title, undefined, c.width, c.height));
  }
  r.push(
    l("Management Network", p.HEADING_2),
    _(t.management),
    l("vMotion Network", p.HEADING_2),
    _(t.vmotion),
    l("vSAN Network", p.HEADING_2),
    _(t.vsan),
    l("NSX Overlay (TEP) Network", p.HEADING_2),
    _(t.nsxOverlay),
    ...(t.edgeUplink ? [l("Edge Uplink Network", p.HEADING_2), _(t.edgeUplink)] : []),
    ...(t.edgeTep ? [l("Edge TEP Network", p.HEADING_2), _(t.edgeTep)] : []),
    ...(t.vmNetworks.length > 0
      ? [l("VM Networks", p.HEADING_2), ...t.vmNetworks.flatMap((c) => [l(c.name, p.HEADING_3), _(c)])]
      : []),
  );
  return {
    properties: {},
    children: r,
  };
}
function ae(e) {
  const o = e.networkConfig;
  return {
    properties: {},
    children: [
      l("DNS & NTP Configuration", p.HEADING_1, true),
      l("DNS Configuration", p.HEADING_2),
      S([
        ["Primary DNS Server", o.dns.primary],
        ["Secondary DNS Server", o.dns.secondary || "Not configured"],
        ["Search Domains", o.dns.searchDomains.join(", ") || "Not configured"],
      ]),
      v(h.xlarge),
      l("NTP Configuration", p.HEADING_2),
      S([
        ["NTP Server 1", o.ntp.servers[0] || "Not configured"],
        ["NTP Server 2", o.ntp.servers[1] || "Not configured"],
        ["NTP Server 3", o.ntp.servers[2] || "Not configured"],
      ]),
    ],
  };
}
const mt = `Effective Memory (GB) ${Q}`;
function z(e, o = mt) {
  if (e === undefined) {
    return [];
  } else {
    return [[o, i(e)]];
  }
}
function re(e, o) {
  var n;
  const t = [l("Resource Summary", p.HEADING_1, true)];
  const a = (n = e.fleetConfig) != null && !!n.enabled ? se(e) : [];
  const s = a.length > 0;
  const c = [];
  if (s) {
    c.push({
      name: e.name,
      role: "primary",
      sizing: o,
    });
    for (const d of a) {
      c.push({
        name: d.name,
        role: d.role,
        sizing: ye(d.design, false),
      });
    }
  }
  if (s && c.length > 1) {
    t.push(l("Per-Instance Resource Summary", p.HEADING_2));
    for (const g of c) {
      t.push(
        new C({
          children: [
            new G({
              text: `${g.name} (${g.role})`,
              bold: true,
            }),
          ],
          spacing: {
            before: h.medium,
            after: h.small,
          },
        }),
      );
      t.push(
        S([
          ["Hosts", i(g.sizing.totals.totalHosts)],
          ["pCPUs", i(g.sizing.totals.totalCpu)],
          ["RAM (GB)", i(g.sizing.totals.totalRamGB)],
          ...z(g.sizing.totals.totalEffectiveMemoryGB),
          ["Usable Storage (TB)", (g.sizing.totals.totalStorageTB ?? 0).toFixed(1)],
        ]),
      );
      t.push(v(h.small));
    }
    const d = c.reduce(
      (g, m) => ({
        hosts: g.hosts + (m.sizing.totals.totalHosts ?? 0),
        cpu: g.cpu + (m.sizing.totals.totalCpu ?? 0),
        ram: g.ram + (m.sizing.totals.totalRamGB ?? 0),
        storage: g.storage + (m.sizing.totals.totalStorageTB ?? 0),
      }),
      {
        hosts: 0,
        cpu: 0,
        ram: 0,
        storage: 0,
      },
    );
    const A = c.some((g) => g.sizing.totals.totalEffectiveMemoryGB !== undefined)
      ? c.reduce((g, m) => g + (m.sizing.totals.totalEffectiveMemoryGB ?? m.sizing.totals.totalRamGB ?? 0), 0)
      : undefined;
    t.push(l("Fleet Totals", p.HEADING_2));
    t.push(
      S([
        ["Total Hosts (Fleet)", i(d.hosts)],
        ["Total pCPUs (Fleet)", i(d.cpu)],
        ["Total RAM (GB) (Fleet)", i(d.ram)],
        ...z(A, `Total Effective Memory (GB) ${Q} (Fleet)`),
        ["Total Usable Storage (TB) (Fleet)", d.storage.toFixed(1)],
      ]),
    );
  } else {
    t.push(l("Total Resource Requirements", p.HEADING_2));
    t.push(
      S([
        ["Total Hosts", i(o.totals.totalHosts)],
        ["Total pCPUs", i(o.totals.totalCpu)],
        ["Total RAM (GB)", i(o.totals.totalRamGB)],
        ...z(o.totals.totalEffectiveMemoryGB, `Total Effective Memory (GB) ${Q}`),
        ["Total Usable Storage (TB)", (o.totals.totalStorageTB ?? 0).toFixed(1)],
      ]),
    );
  }
  t.push(v(h.xlarge));
  const f = o;
  t.push(l("Per-Domain Resource Breakdown", p.HEADING_2));
  t.push(
    new C({
      children: [
        new G({
          text: "Management Domain",
          bold: true,
        }),
      ],
      spacing: {
        before: h.medium,
        after: h.small,
      },
    }),
  );
  const u = f.managementDomain.clusters.reduce((d, y) => d + (y.storageCapacityTB || 0), 0);
  const w = f.managementDomain.clusters.reduce((d, y) => d + (y.usableStorageTB || 0), 0);
  t.push(
    S([
      ["Hosts", i(f.managementDomain.totalHosts)],
      ["pCPUs", i(f.managementDomain.totalCpu)],
      ["RAM (GB)", i(f.managementDomain.totalRamGB)],
      ...z(f.managementDomain.totalEffectiveMemoryGB),
      ["Raw Storage (TB)", u.toFixed(1)],
      ["Usable Storage (TB)", w.toFixed(1)],
    ]),
  );
  for (const d of f.workloadDomains) {
    t.push(
      new C({
        children: [
          new G({
            text: d.domainName || "Workload Domain",
            bold: true,
          }),
        ],
        spacing: {
          before: h.medium,
          after: h.small,
        },
      }),
    );
    const y = d.clusters.reduce((g, m) => g + (m.storageCapacityTB || 0), 0);
    const A = d.clusters.reduce((g, m) => g + (m.usableStorageTB || 0), 0);
    t.push(
      S([
        ["Hosts", i(d.totalHosts)],
        ["pCPUs", i(d.totalCpu)],
        ["RAM (GB)", i(d.totalRamGB)],
        ...z(d.totalEffectiveMemoryGB),
        ["Raw Storage (TB)", y.toFixed(1)],
        ["Usable Storage (TB)", A.toFixed(1)],
      ]),
    );
  }
  t.push(v(h.xlarge));
  t.push(l("Appliance Resource Requirements", p.HEADING_2));
  t.push(
    S([
      ["Appliance vCPU", i(f.appliances.vcpu)],
      ["Appliance RAM (GB)", i(f.appliances.ramGB)],
      ["Appliance Storage (GB)", i(f.appliances.storageGB)],
    ]),
  );
  if (f.appliances.breakdown && f.appliances.breakdown.length > 0) {
    t.push(l("Appliance Breakdown", p.HEADING_3));
    t.push(
      D({
        width: {
          size: 100,
          type: E.PERCENTAGE,
        },
        rows: [
          N(["Appliance", "vCPU", "RAM (GB)", "Storage (GB)"], true),
          ...f.appliances.breakdown.map((d) => N([d.name, i(d.vcpu), i(d.ramGB), i(d.storageGB)])),
        ],
      }),
    );
  }
  return {
    properties: {},
    children: t,
  };
}
function de(e) {
  var s;
  const o = e.hostSpec;
  const t = o.cpuSockets * o.coresPerSocket;
  const r = [
    ["CPU Sockets", i(o == null ? undefined : o.cpuSockets)],
    ["Cores per Socket", i(o == null ? undefined : o.coresPerSocket)],
    ["Total Cores", i(t)],
    ["RAM (GB)", i(o == null ? undefined : o.ramGB)],
    ...(((s = o == null ? undefined : o.memoryTiering) == null ? undefined : s.enabled) === true
      ? [
          [
            "Tier Size (tier_size_pct)",
            `${Ke(o.memoryTiering.dramNvmeRatio)}% (1:${pe(o.memoryTiering.dramNvmeRatio)} DRAM:NVMe)`,
          ],
          ["NVMe Tier (GB)", i(qe(o.ramGB, o.memoryTiering.dramNvmeRatio))],
          [`Effective Memory per Host (GB) ${Q}`, i(o.ramGB * (1 + pe(o.memoryTiering.dramNvmeRatio)))],
          ...(o.memoryTiering.nvmeDwpd !== undefined ? [["NVMe Endurance (DWPD)", i(o.memoryTiering.nvmeDwpd)]] : []),
        ]
      : []),
    ["NIC Count", i(o == null ? undefined : o.nicCount)],
    ["NIC Speed (Gbps)", i(o == null ? undefined : o.nicSpeedGbps)],
    ["HA Enabled", e.haEnabled ? "Yes" : "No"],
    ["DRS Enabled", e.drsEnabled ? "Yes" : "No"],
  ];
  const a = o.storageDevices;
  if (a) {
    if (a.nvmeDevices) {
      r.push(["Storage Devices", `${a.nvmeDevices} × NVMe`]);
      if (a.nvmeDeviceSizeGB) {
        r.push(["NVMe Device Size (GB)", i(a.nvmeDeviceSizeGB)]);
        const c = a.nvmeDevices * a.nvmeDeviceSizeGB;
        r.push(["Raw Storage per Host (TB)", (c / 1024).toFixed(2)]);
      }
    } else if (a.diskGroups) {
      r.push(["Disk Groups", i(a.diskGroups)]);
      if (a.cacheDisksPerGroup && a.cacheDiskSizeGB) {
        r.push(["Cache Disks per Group", `${a.cacheDisksPerGroup} × ${a.cacheDiskSizeGB} GB`]);
      }
      if (a.capacityDisksPerGroup && a.capacityDiskSizeGB) {
        r.push(["Capacity Disks per Group", `${a.capacityDisksPerGroup} × ${a.capacityDiskSizeGB} GB`]);
        const c = a.diskGroups * a.capacityDisksPerGroup * a.capacityDiskSizeGB;
        r.push(["Raw Capacity per Host (TB)", (c / 1024).toFixed(2)]);
      }
    } else if (a.externalCapacityTB) {
      r.push(["External Storage (TB)", i(a.externalCapacityTB)]);
    }
  }
  return S(r);
}
function Fe(e, o) {
  const t = e.managementDomain.operationsAndAutomation;
  if (!t) {
    return {
      properties: {},
      children: [],
    };
  }
  const r = e.version ?? "";
  const a = [
    l("Operations & Automation", p.HEADING_1, true),
    new C({
      text: "Overview of VCF Operations and Automation components, their deployment modes, and resource footprint.",
      keepNext: true,
      spacing: {
        after: h.xlarge,
      },
    }),
  ];
  const s = o == null ? undefined : o.get("operations-map");
  if (s) {
    const u = T(s.metadata);
    a.push(...P(s.data, s.metadata.title, undefined, u.width, u.height));
  }
  const c = (u) => {
    if (!u) {
      return "Not Configured";
    }
    switch (u.mode) {
      case "ha":
        return "HA (High Availability)";
      case "simple":
        return "Standard";
      case "exclude":
        return "Excluded";
      default:
        return u.mode;
    }
  };
  a.push(l("Deployment Model", p.HEADING_2));
  a.push(
    S([
      [
        "Global Model",
        t.deploymentModel === "deploy-ha" ? "HA" : t.deploymentModel === "deploy-simple" ? "Standard" : "Excluded",
      ],
      ["Per-Component Override", t.overridePerComponent ? "Yes" : "No"],
    ]),
  );
  a.push(l("Component Status", p.HEADING_2));
  const f = Y(r)
    ? (() => {
        const u = t;
        const w = [];
        for (const n of je(r)) {
          const d = Ze(r, n);
          if (!d) {
            continue;
          }
          const y = u[n] ?? {
            mode: "simple",
          };
          w.push([d.displayName, c(y)]);
        }
        return w;
      })()
    : [
        ["VCF Operations", c(t.vcfOperations)],
        ["VCF Operations Collector", c(t.vcfOperationsCollector)],
        ["VCF Operations for Logs", c(t.vcfOperationsForLogs)],
        ["VCF Operations for Networks", c(t.vcfOperationsForNetworks)],
        ["VCF Operations for Networks Collector", c(t.vcfOperationsForNetworksCollector)],
        ["VCF Automation", c(t.vcfAutomation)],
        ["Identity Broker", c(t.identityBroker)],
        ["VCF Operations Fleet Manager", c(t.vcfOperationsFleetManager)],
      ];
  a.push(S(f));
  if (t.automationUseCases && t.automationUseCases.length > 0) {
    a.push(l("Automation Use Cases", p.HEADING_2));
    a.push(S([["Configured Use Cases", t.automationUseCases.join(", ")]]));
  }
  return {
    properties: {},
    children: a,
  };
}
function _e(e, o) {
  const t = [
    l("Storage Configuration", p.HEADING_1, true),
    new C({
      text: "Detailed storage configuration for all clusters in the deployment.",
      keepNext: true,
      spacing: {
        after: h.xlarge,
      },
    }),
  ];
  const r = o == null ? undefined : o.get("storage-architecture");
  if (r) {
    const a = T(r.metadata);
    t.push(...P(r.data, r.metadata.title, undefined, a.width, a.height));
  }
  t.push(l("Management Domain Storage", p.HEADING_2));
  e.managementDomain.clusters.forEach((a) => {
    const s = ne(a, e.managementDomain.storageType);
    t.push(
      new C({
        children: [
          new G({
            text: a.name,
            bold: true,
          }),
        ],
        spacing: {
          before: h.small,
          after: h.small,
        },
      }),
    );
    t.push(K(s));
  });
  if (
    (e.managementDomain.storageModel === "disaggregated" || e.managementDomain.storageModel === "mixed") &&
    e.managementDomain.storageClusters &&
    e.managementDomain.storageClusters.length > 0
  ) {
    t.push(l("Disaggregated Storage Clusters", p.HEADING_3));
    e.managementDomain.storageClusters.forEach((a) => {
      var s;
      var c;
      t.push(
        new C({
          children: [
            new G({
              text: `Storage Cluster: ${a.name}`,
              bold: true,
            }),
          ],
          spacing: {
            before: h.medium,
            after: h.small,
          },
        }),
      );
      t.push(
        S([
          ["Host Count", i(a == null ? undefined : a.hostCount)],
          ["CPU Sockets", i((s = a == null ? undefined : a.hostSpec) == null ? undefined : s.cpuSockets)],
          ["RAM (GB)", i((c = a == null ? undefined : a.hostSpec) == null ? undefined : c.ramGB)],
        ]),
      );
      t.push(K(a.storageType));
      t.push(v(h.medium));
    });
  }
  e.workloadDomains.forEach((a) => {
    t.push(l(`${a.name} Storage`, p.HEADING_2));
    a.clusters.forEach((s) => {
      const c = ne(s, a.storageType);
      t.push(
        new C({
          children: [
            new G({
              text: s.name,
              bold: true,
            }),
          ],
          spacing: {
            before: h.small,
            after: h.small,
          },
        }),
      );
      t.push(K(c));
    });
    if (
      (a.storageModel === "disaggregated" || a.storageModel === "mixed") &&
      a.storageClusters &&
      a.storageClusters.length > 0
    ) {
      t.push(l("Disaggregated Storage Clusters", p.HEADING_3));
      a.storageClusters.forEach((s) => {
        t.push(
          new C({
            children: [
              new G({
                text: `Storage Cluster: ${s.name}`,
                bold: true,
              }),
            ],
            spacing: {
              before: h.medium,
              after: h.small,
            },
          }),
        );
        t.push(S([["Host Count", i(s == null ? undefined : s.hostCount)]]));
        t.push(K(s.storageType));
        t.push(v(h.medium));
      });
    }
    t.push(v(h.medium));
  });
  return {
    properties: {},
    children: t,
  };
}
function K(e) {
  const o = [
    ["Storage Type", e.type.toUpperCase()],
    ["Capacity (TB)", i(e == null ? undefined : e.capacityTB)],
    ["Failures to Tolerate (FTT)", i(e == null ? undefined : e.ftt)],
    ["RAID Type", e.raidType.toUpperCase()],
  ];
  e.type;
  if (e.type === "nfs") {
    o.push(["NFS Server", e.nfsServer || "Not configured"]);
    o.push(["NFS Export Path", e.nfsExportPath || "Not configured"]);
    o.push(["NFS Version", e.nfsVersion || "v3"]);
    if (e.nfsKerberosEnabled) {
      o.push(["Kerberos", "Enabled"]);
      o.push(["Kerberos Realm", e.nfsKerberosRealm || "Not configured"]);
      o.push(["Kerberos KDC", e.nfsKerberosKdc || "Not configured"]);
    }
  }
  if (e.type === "fc-vmfs") {
    o.push(["Datastore Name", e.fcDatastoreName || "Not configured"]);
    o.push(["FC WWN", e.fcWwn || "Not configured"]);
  }
  return S(o);
}
function Le(e) {
  var r;
  const o = [
    l("NSX Advanced Networking", p.HEADING_1, true),
    new C({
      text: "Advanced NSX networking configuration including gateways, edge clusters, VPCs, and security policies.",
      keepNext: true,
      spacing: {
        after: h.xlarge,
      },
    }),
  ];
  const t = (r = e.enterpriseConfig) == null ? undefined : r.nsxAdvanced;
  if (t) {
    he(o, t);
  }
  e.workloadDomains.forEach((a) => {
    if (a.nsxAdvanced) {
      o.push(l(`${a.name} NSX Configuration`, p.HEADING_2));
      he(o, a.nsxAdvanced, a.name);
    }
  });
  return {
    properties: {},
    children: o,
  };
}
function he(e, o, t) {
  var w;
  const r = new Map(o.edgeClusters.map((n) => [n.id, n.name]));
  const a = new Map(o.tier0Gateways.map((n) => [n.id, n.name]));
  const s = new Map((o.transitGateways || []).map((n) => [n.id, n.name]));
  const c = new Map((((w = o.securityConfig) == null ? undefined : w.securityGroups) || []).map((n) => [n.id, n.name]));
  const f = (n, d) => n.get(d) || d;
  if (o.edgeClusters.length > 0) {
    e.push(l("Edge Clusters", p.HEADING_2));
    o.edgeClusters.forEach((n) => {
      e.push(l(n.name, p.HEADING_3));
      e.push(
        S([
          ["Member Count", i(n == null ? undefined : n.memberCount)],
          ["Form Factor", n.formFactor],
        ]),
      );
      if (n.edgeNodes.length > 0) {
        e.push(
          new C({
            children: [
              new G({
                text: "Edge Nodes",
                bold: true,
              }),
            ],
            spacing: {
              before: h.medium,
              after: h.small,
            },
          }),
        );
        e.push(
          D({
            width: {
              size: 100,
              type: E.PERCENTAGE,
            },
            rows: [
              N(["Name", "Transport Zones"], true),
              ...n.edgeNodes.map((d) => N([d.name, d.transportZones.join(", ")])),
            ],
          }),
        );
      }
      e.push(v(h.medium));
    });
  }
  if (o.tier0Gateways.length > 0) {
    e.push(l("Tier-0 Gateways", p.HEADING_2));
    o.tier0Gateways.forEach((n) => {
      e.push(l(n.name, p.HEADING_3));
      const d = [
        ["HA Mode", n.haMode],
        ["Failover Mode", n.failoverMode || "N/A"],
        ["Edge Cluster", f(r, n.edgeClusterId)],
        ["BGP Enabled", n.bgpEnabled ? "Yes" : "No"],
      ];
      if (n.bgpEnabled && n.bgpLocalAS) {
        d.push(["BGP Local AS", i(n.bgpLocalAS)]);
      }
      e.push(S(d));
      if (n.bgpNeighbors && n.bgpNeighbors.length > 0) {
        const y = (m) => (m.type === "ibgp" || (n.bgpLocalAS != null && m.remoteAS === n.bgpLocalAS) ? "ibgp" : "ebgp");
        const A = n.bgpNeighbors.filter((m) => y(m) === "ebgp");
        const g = n.bgpNeighbors.filter((m) => y(m) === "ibgp");
        if (A.length > 0) {
          e.push(
            new C({
              children: [
                new G({
                  text: "External BGP Neighbors (eBGP)",
                  bold: true,
                }),
              ],
              spacing: {
                before: h.medium,
                after: h.small,
              },
            }),
          );
          e.push(
            D({
              width: {
                size: 100,
                type: E.PERCENTAGE,
              },
              rows: [
                N(["Address", "Remote AS", "Source Address", "BFD", "Keepalive", "Hold Time"], true),
                ...A.map((m) =>
                  N([
                    m.address,
                    i(m.remoteAS),
                    m.sourceAddress || "—",
                    m.bfdEnabled ? "Yes" : "No",
                    i(m.keepalive),
                    i(m.holdtime),
                  ]),
                ),
              ],
            }),
          );
        }
        if (g.length > 0) {
          e.push(
            new C({
              children: [
                new G({
                  text: "Local BGP Neighbors (iBGP)",
                  bold: true,
                }),
              ],
              spacing: {
                before: h.medium,
                after: h.small,
              },
            }),
          );
          e.push(
            D({
              width: {
                size: 100,
                type: E.PERCENTAGE,
              },
              rows: [
                N(["Address", "Remote AS", "Source Address", "BFD", "Keepalive", "Hold Time"], true),
                ...g.map((m) =>
                  N([
                    m.address,
                    i(m.remoteAS),
                    m.sourceAddress || "—",
                    m.bfdEnabled ? "Yes" : "No",
                    i(m.keepalive),
                    i(m.holdtime),
                  ]),
                ),
              ],
            }),
          );
        }
      }
      if (n.externalInterfaces.length > 0) {
        e.push(
          new C({
            children: [
              new G({
                text: "External Interfaces",
                bold: true,
              }),
            ],
            spacing: {
              before: h.medium,
              after: h.small,
            },
          }),
        );
        e.push(
          D({
            width: {
              size: 100,
              type: E.PERCENTAGE,
            },
            rows: [
              N(["Name", "Type", "Subnets"], true),
              ...n.externalInterfaces.map((y) =>
                N([y.name, y.type, y.subnets.map((A) => `${A.ipAddress}/${A.prefixLength}`).join(", ")]),
              ),
            ],
          }),
        );
      }
      if (n.staticRoutes && n.staticRoutes.length > 0) {
        e.push(
          new C({
            children: [
              new G({
                text: "Static Routes",
                bold: true,
              }),
            ],
            spacing: {
              before: h.medium,
              after: h.small,
            },
          }),
        );
        e.push(
          D({
            width: {
              size: 100,
              type: E.PERCENTAGE,
            },
            rows: [
              N(["Network", "Next Hops"], true),
              ...n.staticRoutes.map((y) => N([y.network, y.nextHops.map((A) => A.ipAddress).join(", ")])),
            ],
          }),
        );
      }
      e.push(v(h.medium));
    });
  }
  if (o.tier1Gateways.length > 0) {
    e.push(l("Tier-1 Gateways", p.HEADING_2));
    o.tier1Gateways.forEach((n) => {
      e.push(l(n.name, p.HEADING_3));
      e.push(
        S([
          ["Tier-0 Gateway", f(a, n.tier0GatewayId)],
          ["HA Mode", n.haMode],
          ["Failover Mode", n.failoverMode || "N/A"],
          ["Advertise Connected Segments", n.routeAdvertisement.connectedSegments ? "Yes" : "No"],
          ["Advertise Static Routes", n.routeAdvertisement.staticRoutes ? "Yes" : "No"],
          ["Advertise NAT IPs", n.routeAdvertisement.natIps ? "Yes" : "No"],
          ["Advertise LB VIPs", n.routeAdvertisement.lbVips ? "Yes" : "No"],
          ["Connected Segments", n.connectedSegments.join(", ") || "None"],
        ]),
      );
      if (n.natRules && n.natRules.length > 0) {
        e.push(
          new C({
            children: [
              new G({
                text: "NAT Rules",
                bold: true,
              }),
            ],
            spacing: {
              before: h.medium,
              after: h.small,
            },
          }),
        );
        e.push(
          D({
            width: {
              size: 100,
              type: E.PERCENTAGE,
            },
            rows: [
              N(["Name", "Action", "Source", "Destination", "Translated"], true),
              ...n.natRules.map((d) =>
                N([d.name, d.action, d.sourceNetwork || "Any", d.destinationNetwork || "Any", d.translatedNetwork]),
              ),
            ],
          }),
        );
      }
      if (n.staticRoutes && n.staticRoutes.length > 0) {
        e.push(
          new C({
            children: [
              new G({
                text: "Static Routes",
                bold: true,
              }),
            ],
            spacing: {
              before: h.medium,
              after: h.small,
            },
          }),
        );
        e.push(
          D({
            width: {
              size: 100,
              type: E.PERCENTAGE,
            },
            rows: [
              N(["Network", "Next Hops"], true),
              ...n.staticRoutes.map((d) => N([d.network, d.nextHops.map((y) => y.ipAddress).join(", ")])),
            ],
          }),
        );
      }
      e.push(v(h.medium));
    });
  }
  if (o.segments && o.segments.length > 0) {
    e.push(l("NSX Segments", p.HEADING_2));
    e.push(
      D({
        width: {
          size: 100,
          type: E.PERCENTAGE,
        },
        rows: [
          N(["Name", "Type", "VLAN ID", "Subnet", "Gateway", "Transport Zone"], true),
          ...o.segments.map((n) =>
            N([
              n.name,
              n.type,
              i(n == null ? undefined : n.vlanId, "N/A"),
              n.subnet || "N/A",
              n.gateway || "N/A",
              n.transportZoneName || "N/A",
            ]),
          ),
        ],
      }),
    );
    e.push(v(h.medium));
  }
  if (o.transitGateways && o.transitGateways.length > 0) {
    e.push(l("Transit Gateways", p.HEADING_2));
    e.push(
      D({
        width: {
          size: 100,
          type: E.PERCENTAGE,
        },
        rows: [
          N(["Name", "Type", "Provider Gateway", "NAT", "Firewall", "External IP Block"], true),
          ...o.transitGateways.map((n) =>
            N([
              n.name,
              n.type,
              f(a, n.providerGatewayId),
              n.natEnabled ? "Yes" : "No",
              n.firewallEnabled ? "Yes" : "No",
              n.externalIpBlock || "N/A",
            ]),
          ),
        ],
      }),
    );
    e.push(v(h.medium));
  }
  if (o.projects && o.projects.length > 0) {
    e.push(l("VPC Projects", p.HEADING_2));
    o.projects.forEach((n) => {
      var d;
      e.push(l(`Project: ${n.name}`, p.HEADING_3));
      e.push(
        S([
          ["Transit Gateway", f(s, n.transitGatewayId)],
          ["VPC Count", i((d = n == null ? undefined : n.vpcs) == null ? undefined : d.length)],
        ]),
      );
      n.vpcs.forEach((y) => {
        e.push(
          new C({
            children: [
              new G({
                text: `VPC: ${y.name}`,
                bold: true,
              }),
            ],
            spacing: {
              before: h.medium,
              after: h.small,
            },
          }),
        );
        if (y.services) {
          const A = [];
          if (y.services.natEnabled) {
            A.push("NAT");
          }
          if (y.services.eastWestFirewall) {
            A.push("E-W Firewall");
          }
          if (y.services.aviLoadBalancer) {
            A.push("Avi LB");
          }
          if (y.services.dhcpService) {
            A.push("DHCP");
          }
          if (A.length > 0) {
            e.push(S([["Services", A.join(", ")]]));
          }
        }
        if (y.subnets.length > 0) {
          e.push(
            D({
              width: {
                size: 100,
                type: E.PERCENTAGE,
              },
              rows: [
                N(["Subnet Name", "Type", "CIDR", "Gateway", "DHCP", "Access Mode"], true),
                ...y.subnets.map((A) =>
                  N([
                    A.name,
                    A.type,
                    A.cidr,
                    A.gatewayIp || "N/A",
                    A.dhcpEnabled ? "Yes" : "No",
                    A.accessMode || "N/A",
                  ]),
                ),
              ],
            }),
          );
        }
        e.push(v(h.small));
      });
      e.push(v(h.medium));
    });
  }
  const u = o.securityConfig;
  if (u) {
    e.push(l("Distributed Firewall (DFW)", p.HEADING_2));
    e.push(
      S([
        ["DFW Enabled", u.dfwEnabled ? "Yes" : "No"],
        ["Default Rule", u.defaultRule.toUpperCase()],
      ]),
    );
    if (u.sections.length > 0) {
      u.sections.forEach((n) => {
        e.push(
          new C({
            children: [
              new G({
                text: `Section: ${n.name} (${n.category})`,
                bold: true,
              }),
            ],
            spacing: {
              before: h.medium,
              after: h.small,
            },
          }),
        );
        if (n.rules.length > 0) {
          e.push(
            D({
              width: {
                size: 100,
                type: E.PERCENTAGE,
              },
              rows: [
                N(["Rule", "Source", "Destination", "Services", "Action", "Direction", "Logged"], true),
                ...n.rules.map((d) =>
                  N([
                    d.name,
                    d.sourceGroups.map((y) => f(c, y)).join(", ") || "Any",
                    d.destinationGroups.map((y) => f(c, y)).join(", ") || "Any",
                    d.services.join(", ") || "Any",
                    d.action.toUpperCase(),
                    d.direction,
                    d.logged ? "Yes" : "No",
                  ]),
                ),
              ],
            }),
          );
        }
      });
    }
    if (u.securityGroups.length > 0) {
      e.push(l("Security Groups", p.HEADING_3));
      e.push(
        D({
          width: {
            size: 100,
            type: E.PERCENTAGE,
          },
          rows: [
            N(["Name", "Type", "Criteria", "Members"], true),
            ...u.securityGroups.map((n) =>
              N([n.name, n.type, n.criteria || "N/A", i(n == null ? undefined : n.memberCount, "N/A")]),
            ),
          ],
        }),
      );
    }
    e.push(v(h.medium));
  }
}
function Ve(e, o) {
  var f;
  var u;
  var w;
  var n;
  var d;
  var y;
  var A;
  var g;
  var m;
  var M;
  var $;
  var O;
  const t = e.enterpriseConfig.stretchedCluster;
  const r = [
    l("Stretched vSAN Cluster", p.HEADING_1, true),
    new C({
      text: "Configuration for stretched vSAN clusters spanning multiple sites with witness host.",
      keepNext: true,
      spacing: {
        after: h.xlarge,
      },
    }),
  ];
  const a = o == null ? undefined : o.get("stretched-cluster");
  if (a) {
    const b = T(a.metadata);
    r.push(...P(a.data, a.metadata.title, a.metadata.description, b.width, b.height));
  }
  const s = [
    `Compute and storage span ${((f = t.preferredSite) == null ? undefined : f.name) || "the preferred site"}${(u = t.preferredSite) != null && u.location ? ` (${t.preferredSite.location})` : ""} and ${((w = t.secondarySite) == null ? undefined : w.name) || "the secondary site"}${(n = t.secondarySite) != null && n.location ? ` (${t.secondarySite.location})` : ""} as a single stretched vSAN cluster`,
  ];
  if (t.witnessHost) {
    s.push(`the vSAN witness runs in ${t.witnessHost.location || "a third failure domain"}`);
  }
  if (typeof ((d = t.networkLatency) == null ? undefined : d.maxDataSiteLatencyMs) == "number") {
    s.push(
      `the inter-site link must sustain ≤${t.networkLatency.maxDataSiteLatencyMs} ms RTT${typeof ((y = t.networkLatency) == null ? undefined : y.minBandwidthGbps) == "number" ? ` at ≥${t.networkLatency.minBandwidthGbps} Gbps` : ""}`,
    );
  }
  r.push(
    new C({
      text: `${s.join("; ")}.`,
      spacing: {
        after: h.xlarge,
      },
    }),
  );
  r.push(l("Preferred Site", p.HEADING_2));
  r.push(fe(t.preferredSite));
  r.push(l("Secondary Site", p.HEADING_2));
  r.push(fe(t.secondarySite));
  r.push(l("Witness Host", p.HEADING_2));
  r.push(dt(t.witnessHost));
  r.push(l("Stretched Storage Policy", p.HEADING_2));
  r.push(
    S([
      ["Policy Name", t.stretchedStoragePolicy.name],
      ["Primary FTT (PFTT)", i((A = t.stretchedStoragePolicy) == null ? undefined : A.pftt)],
      ["Secondary FTT (SFTT)", i((g = t.stretchedStoragePolicy) == null ? undefined : g.sftt)],
      ["Site Affinity", t.stretchedStoragePolicy.siteAffinity || "None"],
      ["Force Provisioning", t.stretchedStoragePolicy.forceProvisioning ? "Yes" : "No"],
      ["Object Space Reservation", `${t.stretchedStoragePolicy.objectSpaceReservation}%`],
    ]),
  );
  r.push(l("Network Latency Requirements", p.HEADING_2));
  r.push(
    S([
      ["Max Data Site Latency (ms)", i((m = t.networkLatency) == null ? undefined : m.maxDataSiteLatencyMs)],
      ["Max Witness Latency (ms)", i((M = t.networkLatency) == null ? undefined : M.maxWitnessLatencyMs)],
      ["Min Bandwidth (Gbps)", i(($ = t.networkLatency) == null ? undefined : $.minBandwidthGbps)],
      ["Recommended MTU", i((O = t.networkLatency) == null ? undefined : O.recommendedMTU)],
    ]),
  );
  const c = [
    ...e.managementDomain.clusters.filter((b) => {
      var k;
      if ((k = b.stretchedCluster) == null) {
        return undefined;
      } else {
        return k.enabled;
      }
    }),
    ...e.workloadDomains.flatMap((b) =>
      b.clusters.filter((k) => {
        var I;
        if ((I = k.stretchedCluster) == null) {
          return undefined;
        } else {
          return I.enabled;
        }
      }),
    ),
  ];
  if (c.length > 0) {
    r.push(l("Per-Cluster Stretch Configuration", p.HEADING_2));
    c.forEach((b) => {
      var I;
      var U;
      const k = [
        ["Cluster", b.name],
        ["Stretched", "Yes"],
      ];
      if ((I = b.stretchedCluster) != null && I.witnessHost) {
        k.push(["Witness Override", b.stretchedCluster.witnessHost.hostname]);
      }
      if ((U = b.stretchedCluster) != null && U.storagePolicy) {
        k.push(["Storage Policy", b.stretchedCluster.storagePolicy.name]);
      }
      r.push(S(k));
      r.push(v(h.small));
    });
  }
  return {
    properties: {},
    children: r,
  };
}
function fe(e) {
  return S([
    ["Site Name", e.name],
    ["Location", e.location],
    ["Host Group", e.hostGroup],
    ["Fault Domain", e.faultDomainName],
    ["Host Count", i(e == null ? undefined : e.hostCount)],
  ]);
}
function dt(e) {
  var o;
  var t;
  return S([
    ["Hostname", e.hostname],
    ["IP Address", e.ipAddress],
    ["Location", e.location],
    ["Form Factor", e.formFactor],
    ["vCPU", i(e == null ? undefined : e.vcpu)],
    ["RAM (GB)", i(e == null ? undefined : e.memoryGB)],
    ["Storage (GB)", i(e == null ? undefined : e.storageGB)],
    ["Mgmt VLAN", i((o = e.managementNetwork) == null ? undefined : o.vlanId)],
    ["Mgmt Subnet", e.managementNetwork.subnet],
    ["Mgmt Gateway", e.managementNetwork.gateway],
    ["Witness Traffic VLAN", i((t = e.witnessTrafficNetwork) == null ? undefined : t.vlanId)],
    ["Witness Traffic Subnet", e.witnessTrafficNetwork.subnet],
    ["Witness Traffic Gateway", e.witnessTrafficNetwork.gateway],
  ]);
}
function $e(e) {
  const o = e.enterpriseConfig.availabilityZones;
  const t = [
    l("Availability Zones", p.HEADING_1, true),
    new C({
      text: "Availability zone configuration for workload distribution and fault isolation.",
      keepNext: true,
      spacing: {
        after: h.xlarge,
      },
    }),
  ];
  t.push(l("Zone Distribution Policy", p.HEADING_2));
  t.push(
    S([
      ["Zone Type", o.zoneType],
      ["VM Placement", o.zonePolicy.vmPlacement],
      ["Data Redundancy", o.zonePolicy.dataRedundancy],
      ["Failover Priority", o.zonePolicy.failoverPriority.join(" → ") || "Not configured"],
    ]),
  );
  o.zones.forEach((r) => {
    t.push(l(`Zone: ${r.name}`, p.HEADING_2));
    t.push(
      S([
        ["Type", r.type],
        ["Location", r.location],
        ["Rack Count", i(r == null ? undefined : r.rackCount)],
        ["Host Count", i(r == null ? undefined : r.hostCount)],
        ["Network Latency to Other Zones (ms)", i(r == null ? undefined : r.networkLatencyToOtherZonesMs)],
        ["Uplink Bandwidth (Gbps)", i(r == null ? undefined : r.uplinkBandwidthGbps)],
      ]),
    );
    if (r.racks && r.racks.length > 0) {
      t.push(l("Racks", p.HEADING_3));
      r.racks.forEach((a) => {
        var c;
        const s = [
          ["Rack Name", a.name],
          ["Location", a.location],
          ["Host Count", i(a == null ? undefined : a.hostCount)],
        ];
        if (a.rowPosition) {
          s.push(["Row Position", a.rowPosition]);
        }
        if (a.powerCircuit) {
          s.push(["Power Circuit", a.powerCircuit]);
        }
        if (a.switchConfig) {
          s.push(["ToR Switch 1", a.switchConfig.tor1]);
          s.push(["ToR Switch 2", a.switchConfig.tor2]);
          s.push(["Uplink Speed (Gbps)", i((c = a.switchConfig) == null ? undefined : c.uplinkSpeed)]);
        }
        t.push(S(s));
        t.push(v(h.small));
      });
    }
    t.push(v(h.medium));
  });
  return {
    properties: {},
    children: t,
  };
}
function Oe(e) {
  var s;
  var c;
  var f;
  var u;
  var w;
  const o = e.enterpriseConfig.multiRackNetwork;
  const t = [
    l("Multi-Rack Network Design", p.HEADING_1, true),
    new C({
      text: "Physical network topology and cross-rack interconnect configuration.",
      keepNext: true,
      spacing: {
        after: h.xlarge,
      },
    }),
  ];
  const r = [["Topology Type", o.topology]];
  if (o.routingProtocol) {
    r.push(["Routing Protocol", o.routingProtocol.toUpperCase()]);
  }
  t.push(S(r));
  if (o.spineConfig && o.spineConfig.switches.length > 0) {
    t.push(l("Spine Switches", p.HEADING_2));
    t.push(
      D({
        width: {
          size: 100,
          type: E.PERCENTAGE,
        },
        rows: [
          N(["Name", "Management IP", "ASN", "Uplink Speed (Gbps)"], true),
          ...o.spineConfig.switches.map((n) =>
            N([
              n.name,
              n.mgmtIp || "N/A",
              i(n == null ? undefined : n.asn, "N/A"),
              i(n == null ? undefined : n.uplinkSpeedGbps),
            ]),
          ),
        ],
      }),
    );
  }
  if (
    o.bgpConfig &&
    (t.push(l("BGP Configuration", p.HEADING_2)),
    t.push(
      S([
        ["Local AS", i((s = o.bgpConfig) == null ? undefined : s.localAS)],
        ["Remote AS", i((c = o.bgpConfig) == null ? undefined : c.remoteAS, "N/A")],
        ["Address Families", o.bgpConfig.addressFamilies.join(", ")],
      ]),
    ),
    o.bgpConfig.neighbors.length > 0)
  ) {
    const n = (m) =>
      m.type === "ibgp" || (o.bgpConfig.localAS != null && m.remoteAS === o.bgpConfig.localAS) ? "ibgp" : "ebgp";
    const d = o.bgpConfig.neighbors.filter((m) => n(m) === "ebgp");
    const y = o.bgpConfig.neighbors.filter((m) => n(m) === "ibgp");
    const A = ["Address", "Remote AS", "Source Address", "BFD", "Keepalive", "Hold Time"];
    const g = (m) =>
      N([m.address, i(m.remoteAS), m.sourceAddress || "—", m.bfdEnabled ? "Yes" : "No", i(m.keepalive), i(m.holdtime)]);
    if (d.length > 0) {
      t.push(
        new C({
          children: [
            new G({
              text: "External BGP Neighbors (eBGP)",
              bold: true,
            }),
          ],
          spacing: {
            before: h.medium,
            after: h.small,
          },
        }),
      );
      t.push(
        D({
          width: {
            size: 100,
            type: E.PERCENTAGE,
          },
          rows: [N(A, true), ...d.map(g)],
        }),
      );
    }
    if (y.length > 0) {
      t.push(
        new C({
          children: [
            new G({
              text: "Local BGP Neighbors (iBGP)",
              bold: true,
            }),
          ],
          spacing: {
            before: h.medium,
            after: h.small,
          },
        }),
      );
      t.push(
        D({
          width: {
            size: 100,
            type: E.PERCENTAGE,
          },
          rows: [N(A, true), ...y.map(g)],
        }),
      );
    }
  }
  if ((f = o.vxlanConfig) != null && f.enabled) {
    t.push(l("VXLAN Configuration", p.HEADING_2));
    t.push(
      S([
        ["VNI", i((u = o.vxlanConfig) == null ? undefined : u.vni)],
        ["Multicast Group", o.vxlanConfig.multicastGroup || "N/A"],
        ["VTEP Count", i((w = o.vxlanConfig) == null ? undefined : w.vtepCount)],
      ]),
    );
  }
  t.push(l("Cross-Rack VLANs", p.HEADING_2));
  const a = [
    {
      name: "Management",
      vlan: o.managementVlan,
    },
    {
      name: "vMotion",
      vlan: o.vmotionVlan,
    },
    {
      name: "vSAN",
      vlan: o.vsanVlan,
    },
    {
      name: "NSX Overlay",
      vlan: o.nsxOverlayVlan,
    },
  ];
  t.push(
    D({
      width: {
        size: 100,
        type: E.PERCENTAGE,
      },
      rows: [
        N(["Network", "VLAN ID", "Stretched", "Routed at ToR", "Anycast Gateway"], true),
        ...a.map((n) => {
          var d;
          return N([
            n.name,
            i((d = n.vlan) == null ? undefined : d.vlanId),
            n.vlan.stretchedAcrossRacks ? "Yes" : "No",
            n.vlan.routedAtTor ? "Yes" : "No",
            n.vlan.anycastGateway || "N/A",
          ]);
        }),
      ],
    }),
  );
  return {
    properties: {},
    children: t,
  };
}
function ge(e, o) {
  var c;
  var f;
  var u;
  var w;
  var n;
  var d;
  var y;
  var A;
  const t = e.fleetConfig;
  const r = e.version ?? "";
  const a = Y(r);
  const s = [
    l("Fleet Topology", p.HEADING_1, true),
    new C({
      text: a
        ? "VCF fleet configuration and all VCF instances."
        : "VCF fleet configuration including fleet manager and all VCF instances.",
      keepNext: true,
      spacing: {
        after: h.xlarge,
      },
    }),
  ];
  if (o) {
    const g = T(o.metadata);
    s.push(...P(o.data, o.metadata.title, undefined, g.width, g.height));
  }
  if (!a) {
    s.push(l("Fleet Manager", p.HEADING_2));
    s.push(
      S([
        ["Hostname", i((c = t.fleetManager) == null ? undefined : c.hostname)],
        ["IP Address", i((f = t.fleetManager) == null ? undefined : f.ipAddress)],
        ["vCPU", i((u = t.fleetManager) == null ? undefined : u.vcpu)],
        ["RAM (GB)", i((w = t.fleetManager) == null ? undefined : w.memoryGB)],
        ["Storage (GB)", i((n = t.fleetManager) == null ? undefined : n.storageGB)],
        ["Placement", i((d = t.fleetManager) == null ? undefined : d.placement)],
        ["Site Affinity", i(((y = t.fleetManager) == null ? undefined : y.siteAffinity) ?? "none")],
      ]),
    );
  }
  if (t.vcfInstances.length > 0) {
    s.push(l("VCF Instances", p.HEADING_2));
    s.push(
      D({
        width: {
          size: 100,
          type: E.PERCENTAGE,
        },
        rows: [
          N(["Name", "Location", "Role", "SDDC FQDN", "VCF Version", "Topology"], true),
          ...t.vcfInstances.map((g) => {
            var m;
            var M;
            return N([
              g.name,
              g.location,
              g.role,
              g.sddcManagerFqdn,
              g.vcfVersion,
              ((M = (m = g.enterpriseConfig) == null ? undefined : m.stretchedCluster) == null
                ? undefined
                : M.enabled) === true
                ? "Stretched (2 sites + witness)"
                : "Single site",
            ]);
          }),
        ],
      }),
    );
  }
  if ((A = t.nsxFederation) != null && A.enabled) {
    s.push(l("NSX Federation", p.HEADING_2));
    if (t.nsxFederation.globalManagers.length > 0) {
      s.push(l("Global Managers", p.HEADING_3));
      s.push(
        D({
          width: {
            size: 100,
            type: E.PERCENTAGE,
          },
          rows: [
            N(["Hostname", "Location", "Primary", "vCPU", "RAM (GB)"], true),
            ...t.nsxFederation.globalManagers.map((g) =>
              N([
                g.hostname,
                g.location,
                g.isPrimary ? "Yes" : "No",
                i(g == null ? undefined : g.vcpu),
                i(g == null ? undefined : g.memoryGB),
              ]),
            ),
          ],
        }),
      );
    }
    if (t.nsxFederation.localManagers.length > 0) {
      s.push(l("Local Managers", p.HEADING_3));
      s.push(
        D({
          width: {
            size: 100,
            type: E.PERCENTAGE,
          },
          rows: [
            N(["Hostname", "VCF Instance", "Registered"], true),
            ...t.nsxFederation.localManagers.map((g) =>
              N([g.hostname, g.vcfInstanceId, g.registeredWithGlobal ? "Yes" : "No"]),
            ),
          ],
        }),
      );
    }
    if (t.nsxFederation.stretchedNetworks.length > 0) {
      s.push(l("Stretched Networks", p.HEADING_3));
      s.push(
        D({
          width: {
            size: 100,
            type: E.PERCENTAGE,
          },
          rows: [
            N(["Name", "Type", "Spanning Locations"], true),
            ...t.nsxFederation.stretchedNetworks.map((g) => N([g.name, g.type, g.spanningLocations.join(", ")])),
          ],
        }),
      );
    }
  }
  return {
    properties: {},
    children: s,
  };
}
function Ne(e, o) {
  var n;
  var d;
  var y;
  var A;
  var g;
  const t = e.siteProtection;
  const r = [
    l("Site Protection & Disaster Recovery", p.HEADING_1, true),
    new C({
      text: "Disaster recovery configuration including replication, protection groups, and recovery plans.",
      keepNext: true,
      spacing: {
        after: h.xlarge,
      },
    }),
  ];
  const a = o == null ? undefined : o.get("site-topology");
  if (a) {
    const m = T(a.metadata);
    r.push(...P(a.data, a.metadata.title, a.metadata.description, m.width, m.height));
  }
  const s = (n = t.recoveryPairing) == null ? undefined : n.peer;
  const c = [
    `Workloads are protected from ${e.name || "the protected site"} to ${(s == null ? undefined : s.name) || "the recovery site"}${s != null && s.location ? ` (${s.location})` : ""}`,
  ];
  if (typeof t.rpoMinutes == "number") {
    c.push(`the replication target RPO is ${t.rpoMinutes} minutes`);
  }
  r.push(
    new C({
      text: `${c.join("; ")}.`,
      spacing: {
        after: h.xlarge,
      },
    }),
  );
  r.push(l("Protection Overview", p.HEADING_2));
  const f = [["Protection Type", t.protectionType.toUpperCase()]];
  const u = (y = (d = t.recoveryPairing) == null ? undefined : d.peer) == null ? undefined : y.name;
  if (u) {
    f.push(["Recovery Site", u]);
  }
  const w = (g = (A = t.recoveryPairing) == null ? undefined : A.peer) == null ? undefined : g.location;
  if (w) {
    f.push(["Recovery Site Location", w]);
  }
  if (typeof t.rpoMinutes == "number") {
    f.push(["Target RPO", `${t.rpoMinutes} minutes`]);
  }
  if (typeof t.rtoMinutes == "number") {
    f.push(["Target RTO", `${t.rtoMinutes} minutes`]);
  }
  r.push(S(f));
  if (t.vsphereReplication) {
    const m = t.vsphereReplication;
    r.push(l("vSphere Replication", p.HEADING_2));
    r.push(
      S([
        ["Replication Servers", i(m == null ? undefined : m.replicationServerCount)],
        ["RPO (minutes)", i(m == null ? undefined : m.rpoMinutes)],
        ["Multiple Points in Time (MPIT)", m.mpit ? "Yes" : "No"],
        ["Network Compression", m.networkCompression ? "Yes" : "No"],
        ["Encryption", m.encryptionEnabled ? "Yes" : "No"],
      ]),
    );
  }
  if (t.protectionGroups.length > 0) {
    r.push(l("Protection Groups", p.HEADING_2));
    r.push(
      D({
        width: {
          size: 100,
          type: E.PERCENTAGE,
        },
        rows: [
          N(["Name", "Type", "Members", "RPO (min)", "Target Site"], true),
          ...t.protectionGroups.map((m) =>
            N([
              m.name,
              m.type,
              i(m == null ? undefined : m.memberCount),
              i(m == null ? undefined : m.rpoMinutes),
              m.targetSite,
            ]),
          ),
        ],
      }),
    );
  }
  if (t.recoveryPlans.length > 0) {
    r.push(l("Recovery Plans", p.HEADING_2));
    r.push(
      D({
        width: {
          size: 100,
          type: E.PERCENTAGE,
        },
        rows: [
          N(["Name", "RTO (min)", "Priority", "Auto-Failover", "Protection Groups"], true),
          ...t.recoveryPlans.map((m) =>
            N([
              m.name,
              i(m == null ? undefined : m.rtoMinutes),
              m.priority,
              m.autoFailover ? "Yes" : "No",
              m.protectionGroupIds.join(", "),
            ]),
          ),
        ],
      }),
    );
  }
  r.push(...nt(e), ...st(e), ...it(e), ...ct(e));
  return {
    properties: {},
    children: r,
  };
}
function N(e, o = false) {
  return at(e, {
    isHeader: o,
    fontSize: De.compact,
  });
}
function q(e) {
  return D({
    width: {
      size: 100,
      type: E.PERCENTAGE,
    },
    rows: [
      N(["Hostname", "Mgmt IP", "Subnet", "Gateway", "vMotion IP", "vSAN IP", "VTEP IP"], true),
      ...e.map((o) =>
        N([
          o.hostname || "",
          o.ipAddress || "",
          o.subnetMask || "",
          o.gateway || "",
          o.vmotionIp || "",
          o.vsanIp || "",
          o.vtepIp || "",
        ]),
      ),
    ],
  });
}
function L(e) {
  return D({
    width: {
      size: 100,
      type: E.PERCENTAGE,
    },
    rows: [
      N(["Hostname", "IP Address", "Subnet Mask", "Gateway"], true),
      ...e.map((o) => N([o.hostname || "", o.ipAddress || "", o.subnetMask || "", o.gateway || ""])),
    ],
  });
}
function V(e, o) {
  const t = [
    N(["Node", "Hostname", "IP Address", "Subnet Mask", "Gateway"], true),
    ...e.map((r, a) => N([`Node ${a + 1}`, r.hostname || "", r.ipAddress || "", r.subnetMask || "", r.gateway || ""])),
  ];
  if (o) {
    t.push(N(["VIP", "-", o, "-", "-"]));
  }
  return D({
    width: {
      size: 100,
      type: E.PERCENTAGE,
    },
    rows: t,
  });
}
function R(e, o, t = false) {
  const r = [
    N(["Node", "Hostname", "IP Address", "Subnet Mask", "Gateway"], true),
    ...Array.from(
      {
        length: e,
      },
      (a, s) => N([`Node ${s + 1}`, `[${o} ${s + 1} FQDN]`, "[IP]", "[Subnet]", "[Gateway]"]),
    ),
  ];
  if (t) {
    r.push(N(["VIP", "-", "[VIP]", "-", "-"]));
  }
  return D({
    width: {
      size: 100,
      type: E.PERCENTAGE,
    },
    rows: r,
  });
}
function _(e) {
  return D({
    width: {
      size: 100,
      type: E.PERCENTAGE,
    },
    rows: [
      N(["Property", "Value"], true),
      N(["Network Name", e.name]),
      N(["VLAN ID", i(e == null ? undefined : e.vlanId)]),
      N(["Subnet", e.subnet]),
      N(["Gateway", e.gateway]),
      N(["IP Pool Start", e.ipPoolStart]),
      N(["IP Pool End", e.ipPoolEnd]),
      N(["MTU", i(e == null ? undefined : e.mtu)]),
    ],
  });
}
export { vt as exportToWordLLD, Gt as exportToWordLLDBlob };
