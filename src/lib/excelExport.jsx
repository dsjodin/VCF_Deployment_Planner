import { vcfx } from "../vcfx/runtime.js";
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
  b as D,
  aM as I,
  aL as B,
  aP as H,
  aW as x,
  aS as L,
  aU as W,
  ax as V,
  aO as G,
  aN as $,
  aQ as O,
  aR as U,
  aX as _,
  aT as X,
  aV as j,
} from "../main.jsx";
import { E as q } from "../vendor/xlsx.js";
import { g as Q } from "./clusterStorage.jsx";
import { d as Z, f as J, e as Y, g as K } from "./upgradePlanExportSections.jsx";
import { b as z } from "./hcxExportSections.jsx";
import { b as oo } from "./migrationPlanExportSections.jsx";
import { E as to } from "./hldContent.jsx";
import "../vendor/reactflow.js";
import "../vendor/icons.js";
import "../vendor/cjs-helpers.js";
import "../vendor/docx.js";
import "./getFirewallRules.jsx";
import "./wordCommon.jsx";
const P = `Total Effective Memory (GB) ${to}`;
const b = {
  primary: "1E3A8A",
  headerText: "FFFFFF",
  alternateRow: "F8FAFC",
  titleBg: "EFF6FF",
  warningBg: "FEF3C7",
  borderColor: "CBD5E1",
};
const A = {
  title: {
    name: "Calibri",
    size: 16,
    bold: true,
    color: {
      argb: b.primary,
    },
  },
  sectionHeader: {
    name: "Calibri",
    size: 12,
    bold: true,
    color: {
      argb: b.primary,
    },
  },
  tableHeader: {
    name: "Calibri",
    size: 10,
    bold: true,
    color: {
      argb: b.headerText,
    },
  },
  normal: {
    name: "Calibri",
    size: 10,
  },
};
function p(a, e) {
  a.height = 24;
  a.eachCell(
    {
      includeEmpty: true,
    },
    (o, t) => {
      if (t <= e) {
        o.fill = {
          type: "pattern",
          pattern: "solid",
          fgColor: {
            argb: b.primary,
          },
        };
        o.font = A.tableHeader;
        o.alignment = {
          vertical: "middle",
          horizontal: "center",
          wrapText: true,
        };
        o.border = {
          top: {
            style: "thin",
            color: {
              argb: b.borderColor,
            },
          },
          left: {
            style: "thin",
            color: {
              argb: b.borderColor,
            },
          },
          bottom: {
            style: "thin",
            color: {
              argb: b.borderColor,
            },
          },
          right: {
            style: "thin",
            color: {
              argb: b.borderColor,
            },
          },
        };
      }
    },
  );
}
function f(a, e, o, t) {
  for (let r = e; r <= o; r++) {
    const w = a.getRow(r);
    if ((r - e) % 2 === 1) {
      w.eachCell(
        {
          includeEmpty: true,
        },
        (c, l) => {
          if (l <= t) {
            c.fill = {
              type: "pattern",
              pattern: "solid",
              fgColor: {
                argb: b.alternateRow,
              },
            };
          }
        },
      );
    }
    w.eachCell(
      {
        includeEmpty: true,
      },
      (c, l) => {
        if (l <= t) {
          c.border = {
            top: {
              style: "thin",
              color: {
                argb: b.borderColor,
              },
            },
            left: {
              style: "thin",
              color: {
                argb: b.borderColor,
              },
            },
            bottom: {
              style: "thin",
              color: {
                argb: b.borderColor,
              },
            },
            right: {
              style: "thin",
              color: {
                argb: b.borderColor,
              },
            },
          };
          c.alignment = {
            vertical: "middle",
            wrapText: true,
          };
        }
      },
    );
  }
}
function E(a, e) {
  a.views = [
    {
      state: "frozen",
      xSplit: 0,
      ySplit: e,
      topLeftCell: `A${e + 1}`,
      activeCell: `A${e + 1}`,
    },
  ];
}
function T(a, e, o, t) {
  a.autoFilter = {
    from: {
      row: e,
      column: o.charCodeAt(0) - 64,
    },
    to: {
      row: e,
      column: t.charCodeAt(0) - 64,
    },
  };
}
function S(a, e) {
  a.pageSetup = {
    paperSize: 9,
    orientation: "landscape",
    fitToPage: true,
    fitToWidth: 1,
    fitToHeight: 0,
    printTitlesRow: `${e}:${e}`,
    margins: {
      left: 0.5,
      right: 0.5,
      top: 0.75,
      bottom: 0.75,
      header: 0.3,
      footer: 0.3,
    },
  };
}
function y(a, e) {
  a.height = 28;
  const o = a.getCell(1);
  o.font = A.title;
  o.alignment = {
    vertical: "middle",
  };
  if (e > 1) {
    a.worksheet.mergeCells(a.number, 1, a.number, e);
  }
  a.eachCell(
    {
      includeEmpty: true,
    },
    (t, r) => {
      if (r <= e) {
        t.fill = {
          type: "pattern",
          pattern: "solid",
          fgColor: {
            argb: b.titleBg,
          },
        };
      }
    },
  );
}
function F(a, e, o) {
  a.eachRow(
    {
      includeEmpty: false,
    },
    (t, r) => {
      if (r >= e) {
        o.forEach((w) => {
          var n;
          const c = t.getCell(w);
          const l = ((n = c.value) == null ? undefined : n.toString().trim()) || "";
          if (l === "" || l.startsWith("[")) {
            c.fill = {
              type: "pattern",
              pattern: "solid",
              fgColor: {
                argb: b.warningBg,
              },
            };
          }
        });
      }
    },
  );
}
async function eo(a, e, o) {
  const t = new q.Workbook();
  t.creator = "VCF Deployment Planner";
  t.created = new Date();
  ao(t, a, e);
  wo(t, a);
  lo(t, a);
  Ro(t, a);
  mo(t, a);
  uo(t, a);
  if (D(a.version ?? "")) {
    po(t, a);
  }
  if (D(a.version ?? "")) {
    fo(t, a);
  }
  if (D(a.version ?? "") && a.hcx) {
    Co(t, a);
  }
  if (D(a.version ?? "") && a.migrationPlan && a.hcx) {
    So(t, a);
  }
  if (I(a.version, a.posture)) {
    yo(t, a);
  }
  if (e) {
    ho(t, e, a.version);
  }
  if (B(a)) {
    no(t, a);
  }
  if (H(a)) {
    ro(t, a);
  }
  if (x(a)) {
    so(t, a);
  }
  if (L(a)) {
    io(t, a);
  }
  if (W(a)) {
    co(t, a);
  }
  if (o && o > 0) {
    const { draftWatermarkText: r } = await V(
      async () => {
        const { draftWatermarkText: c } = await import("./draftWatermark.jsx");
        return {
          draftWatermarkText: c,
        };
      },
      __vite__mapDeps([0, 1, 2]),
    );
    const w = t.getWorksheet("Summary");
    if (w) {
      w.addRow([]);
      const c = w.addRow([r(o)]);
      c.getCell(1).style = {
        font: {
          bold: true,
          color: {
            argb: "FFC00000",
          },
        },
      };
    }
  }
  return t;
}
async function Bo(a, e, o = "all-instances", t) {
  const r = await eo(a, e, t);
  const w = new Date().toISOString().split("T")[0];
  const c = `${a.name.replace(/[^a-zA-Z0-9]/g, "_")}_${w}.xlsx`;
  const l = await r.xlsx.writeBuffer();
  const n = new Blob([l], {
    type: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
  });
  const s = URL.createObjectURL(n);
  const R = document.createElement("a");
  R.href = s;
  R.download = c;
  R.click();
  URL.revokeObjectURL(s);
}
function ao(a, e, o) {
  var C;
  var i;
  var d;
  const t = a.addWorksheet("Summary");
  const r = 2;
  const w = t.addRow(["VCF Design Summary"]);
  y(w, r);
  t.addRow([]);
  t.addRow(["Design Information", ""]);
  const c = t.lastRow;
  p(c, r);
  [
    ["Design Name", e.name],
    ["VCF Version", e.version],
    ["Created", new Date().toLocaleDateString()],
  ].forEach((m) => t.addRow(m));
  t.addRow([]);
  t.addRow(["Infrastructure Overview", ""]);
  const n = t.lastRow;
  p(n, r);
  [
    ["Management Domain Clusters", e.managementDomain.clusters.length],
    ["Management Domain Hosts", e.managementDomain.clusters.reduce((m, h) => m + h.hostCount, 0)],
    ["Workload Domains", e.workloadDomains.length],
    [
      "Total Workload Domain Hosts",
      e.workloadDomains.reduce((m, h) => m + h.clusters.reduce((v, k) => v + k.hostCount, 0), 0),
    ],
  ].forEach((m) => t.addRow(m));
  t.addRow([]);
  t.addRow(["Resource Totals", ""]);
  const R = t.lastRow;
  p(R, r);
  const u = o == null ? undefined : o.totals.totalEffectiveMemoryGB;
  [
    ["Total Hosts", (o == null ? undefined : o.totals.totalHosts) ?? "N/A"],
    ["Total pCPUs", (o == null ? undefined : o.totals.totalCpu) ?? "N/A"],
    ["Total RAM (GB)", (o == null ? undefined : o.totals.totalRamGB) ?? "N/A"],
    ...(u !== undefined ? [[P, u]] : []),
    [
      "Total Storage (TB)",
      ((C = o == null ? undefined : o.totals.totalStorageTB) == null ? undefined : C.toFixed(1)) ?? "N/A",
    ],
  ].forEach((m) => t.addRow(m));
  if ((i = e.fleetConfig) != null && i.deploymentType) {
    t.addRow([]);
    t.addRow(["Fleet Configuration", ""]);
    const m = t.lastRow;
    p(m, r);
    if (e.fleetConfig.fleetName) {
      t.addRow(["Fleet Name", e.fleetConfig.fleetName]);
    }
    t.addRow(["Deployment Type", e.fleetConfig.deploymentType]);
    t.addRow(["Fleet Instances", (((d = e.fleetConfig.vcfInstances) == null ? undefined : d.length) ?? 0) + 1]);
  }
  f(t, 4, t.rowCount, r);
  t.columns = [
    {
      width: 35,
    },
    {
      width: 45,
    },
  ];
  S(t, 1);
}
function no(a, e) {
  const o = a.addWorksheet("Disaster Recovery");
  const t = 2;
  const r = o.addRow(["Disaster Recovery"]);
  y(r, t);
  o.addRow([]);
  const w = o.addRow(["Setting", "Value"]);
  p(w, t);
  const c = w.number + 1;
  const l = e.siteProtection;
  const n =
    l.protectionType === "both"
      ? "VMware Live Site Recovery + vSphere Replication"
      : l.protectionType === "srm"
        ? "VMware Live Site Recovery (orchestration)"
        : "vSphere Replication only";
  const s = G(e);
  o.addRow(["Protection Type", n]);
  o.addRow(["Recovery Site", $(e) || "Not specified"]);
  if (s) {
    o.addRow(["Recovery Site Location", s]);
  }
  o.addRow(["Target RPO (minutes)", typeof l.rpoMinutes == "number" ? l.rpoMinutes : "Not set"]);
  o.addRow(["Target RTO (minutes)", typeof l.rtoMinutes == "number" ? l.rtoMinutes : "Not set"]);
  const R = o.rowCount;
  f(o, c, R, t);
  o.columns = [
    {
      width: 28,
    },
    {
      width: 44,
    },
  ];
  E(o, 3);
  S(o, 3);
}
function ro(a, e) {
  const o = a.addWorksheet("Recovery Runbook");
  const t = 6;
  const r = o.addRow(["Recovery Runbook"]);
  y(r, t);
  o.addRow([]);
  const w = o.addRow(["Order", "Recovery Plan", "Protection Groups", "Priority", "Target RTO (minutes)", "Failover"]);
  p(w, t);
  const c = w.number + 1;
  const l = O(e);
  for (const s of l) {
    const R = s.protectionGroupNames.length > 0 ? s.protectionGroupNames.join(", ") : "None assigned";
    o.addRow([
      s.order,
      s.testNetworkId ? `${s.planName} (test net: ${s.testNetworkId})` : s.planName,
      R,
      U(s.priority),
      s.rtoMinutes,
      s.autoFailover ? "Automatic" : "Manual",
    ]);
  }
  const n = o.rowCount;
  f(o, c, n, t);
  o.columns = [
    {
      width: 8,
    },
    {
      width: 34,
    },
    {
      width: 32,
    },
    {
      width: 12,
    },
    {
      width: 20,
    },
    {
      width: 12,
    },
  ];
  E(o, 3);
  S(o, 3);
}
function so(a, e) {
  const o = a.addWorksheet("Cyber Recovery");
  const t = 2;
  const r = o.addRow(["Cyber Recovery (IRE)"]);
  y(r, t);
  o.addRow([]);
  const w = o.addRow(["Setting", "Value"]);
  p(w, t);
  const c = w.number + 1;
  for (const n of _(e)) {
    o.addRow([n.label, n.value]);
  }
  const l = o.rowCount;
  f(o, c, l, t);
  o.columns = [
    {
      width: 32,
    },
    {
      width: 44,
    },
  ];
  E(o, 3);
  S(o, 3);
}
function io(a, e) {
  const o = a.addWorksheet("Recovery Network Mapping");
  const t = 5;
  const r = o.addRow(["Recovery Network Mapping"]);
  y(r, t);
  o.addRow([]);
  const w = o.addRow(["Protected Segment", "Recovery Segment", "Recovery VLAN", "IP Handling", "Recovery Subnet"]);
  p(w, t);
  const c = w.number + 1;
  for (const n of X(e)) {
    o.addRow([n.protectedSegment, n.recoverySegment, n.vlan, n.ipMode, n.recoverySubnet]);
  }
  const l = o.rowCount;
  f(o, c, l, t);
  o.columns = [
    {
      width: 26,
    },
    {
      width: 26,
    },
    {
      width: 14,
    },
    {
      width: 18,
    },
    {
      width: 22,
    },
  ];
  E(o, 3);
  S(o, 3);
}
function co(a, e) {
  const o = a.addWorksheet("DR Test");
  const t = 2;
  const r = o.addRow(["DR Test"]);
  y(r, t);
  o.addRow([]);
  const w = o.addRow(["Setting", "Value"]);
  p(w, t);
  const c = w.number + 1;
  for (const n of j(e)) {
    o.addRow([n.label, n.value]);
  }
  const l = o.rowCount;
  f(o, c, l, t);
  o.columns = [
    {
      width: 28,
    },
    {
      width: 44,
    },
  ];
  E(o, 3);
  S(o, 3);
}
function wo(a, e) {
  const o = a.addWorksheet("Management Domain");
  const t = 6;
  const r = 2;
  const w = o.addRow(["Management Domain Configuration"]);
  y(w, t);
  o.addRow([]);
  const c = o.addRow(["Cluster Name", "Host Count", "pCPU Sockets", "Cores/Socket", "RAM (GB)", "vSAN Ready Node"]);
  p(c, t);
  const l = c.number + 1;
  e.managementDomain.clusters.forEach((C) => {
    o.addRow([C.name, C.hostCount, C.hostSpec.cpuSockets, C.hostSpec.coresPerSocket, C.hostSpec.ramGB, "vSAN Ready"]);
  });
  const n = o.rowCount;
  f(o, l, n, t);
  o.addRow([]);
  o.addRow([]);
  o.addRow(["Storage Configuration", ""]);
  const s = o.lastRow;
  p(s, r);
  const R = s.number + 1;
  const u = Q(e.managementDomain.clusters[0], e.managementDomain.storageType);
  o.addRow(["Storage Type", u.type]);
  o.addRow(["Capacity (TB)", u.capacityTB]);
  o.addRow(["Failures to Tolerate", u.ftt]);
  const g = o.rowCount;
  f(o, R, g, r);
  o.columns = [
    {
      width: 25,
    },
    {
      width: 15,
    },
    {
      width: 15,
    },
    {
      width: 15,
    },
    {
      width: 15,
    },
    {
      width: 20,
    },
  ];
  E(o, 3);
  T(o, 3, "A", "F");
  S(o, 3);
}
function lo(a, e) {
  const o = a.addWorksheet("Workload Domains");
  const t = 6;
  const r = o.addRow(["Workload Domains Configuration"]);
  y(r, t);
  o.addRow([]);
  if (e.workloadDomains.length === 0) {
    o.addRow(["No workload domains configured"]);
  } else {
    e.workloadDomains.forEach((w, c) => {
      if (c > 0) {
        o.addRow([]);
        o.addRow([]);
      }
      const l = o.addRow([`Workload Domain: ${w.name}`]);
      l.getCell(1).font = A.sectionHeader;
      o.addRow([]);
      const n = o.addRow(["Cluster Name", "Host Count", "pCPU Sockets", "Cores/Socket", "RAM (GB)", "Storage Type"]);
      p(n, t);
      const s = n.number + 1;
      w.clusters.forEach((u) => {
        var C;
        const g = ((C = u.storageType) == null ? undefined : C.type) ?? w.storageType.type;
        o.addRow([u.name, u.hostCount, u.hostSpec.cpuSockets, u.hostSpec.coresPerSocket, u.hostSpec.ramGB, g]);
      });
      const R = o.rowCount;
      f(o, s, R, t);
    });
  }
  o.columns = [
    {
      width: 25,
    },
    {
      width: 15,
    },
    {
      width: 15,
    },
    {
      width: 15,
    },
    {
      width: 15,
    },
    {
      width: 15,
    },
  ];
  S(o, 1);
}
function Ro(a, e) {
  const o = a.addWorksheet("Network");
  const t = 5;
  const r = 2;
  const w = o.addRow(["Network Configuration"]);
  y(w, t);
  o.addRow([]);
  const c = o.addRow(["Segment Name", "VLAN ID", "Subnet", "Gateway", "MTU"]);
  p(c, t);
  const l = c.number + 1;
  [
    {
      name: "Management",
      segment: e.networkConfig.management,
    },
    {
      name: "vMotion",
      segment: e.networkConfig.vmotion,
    },
    ...(vcfx.usesVsan(e.managementDomain)
      ? [
          {
            name: "vSAN",
            segment: e.networkConfig.vsan,
          },
        ]
      : []),
    {
      name: "NSX Overlay",
      segment: e.networkConfig.nsxOverlay,
    },
    ...vcfx.excelExtraSegments(e),
  ].forEach(({ name: i, segment: d }) => {
    o.addRow([i, d.vlanId, d.subnet, d.gateway, d.mtu]);
  });
  e.networkConfig.vmNetworks.forEach((i) => {
    o.addRow([i.name, i.vlanId, i.subnet, i.gateway, i.mtu]);
  });
  const s = o.rowCount;
  f(o, l, s, t);
  o.addRow([]);
  o.addRow([]);
  o.addRow(["DNS Configuration", ""]);
  const R = o.lastRow;
  p(R, r);
  const u = R.number + 1;
  o.addRow(["Primary DNS", e.networkConfig.dns.primary || "Not configured"]);
  o.addRow(["Secondary DNS", e.networkConfig.dns.secondary || "Not configured"]);
  o.addRow(["Search Domains", e.networkConfig.dns.searchDomains.join(", ") || "Not configured"]);
  const g = o.rowCount;
  f(o, u, g, r);
  o.addRow([]);
  o.addRow(["NTP Configuration", ""]);
  const C = o.lastRow;
  p(C, r);
  o.addRow(["NTP Servers", e.networkConfig.ntp.servers.join(", ") || "Not configured"]);
  f(o, C.number + 1, o.rowCount, r);
  o.columns = [
    {
      width: 25,
    },
    {
      width: 12,
    },
    {
      width: 20,
    },
    {
      width: 18,
    },
    {
      width: 10,
    },
  ];
  E(o, 3);
  T(o, 3, "A", "E");
  S(o, 3);
}
function mo(a, e) {
  const o = a.addWorksheet("ESX Host IPs");
  const t = 9;
  const r = o.addRow(["ESX Host IP Allocation"]);
  y(r, t);
  o.addRow([]);
  const w = o.addRow([
    "Domain",
    "Cluster",
    "Hostname",
    "Management IP",
    "Subnet Mask",
    "Gateway",
    "vMotion IP",
    "vSAN IP",
    "VTEP IP",
  ]);
  p(w, t);
  const c = w.number + 1;
  e.managementDomain.clusters.forEach((n) => {
    if (n.hosts && n.hosts.length > 0) {
      n.hosts.forEach((s) => {
        o.addRow([
          "Management Domain",
          n.name,
          s.hostname || "",
          s.ipAddress || "",
          s.subnetMask || "",
          s.gateway || "",
          s.vmotionIp || "",
          s.vsanIp || "",
          s.vtepIp || "",
        ]);
      });
    } else {
      for (let s = 0; s < n.hostCount; s++) {
        o.addRow(["Management Domain", n.name, `[Host ${s + 1}]`, "", "", "", "", "", ""]);
      }
    }
  });
  e.workloadDomains.forEach((n) => {
    n.clusters.forEach((s) => {
      if (s.hosts && s.hosts.length > 0) {
        s.hosts.forEach((R) => {
          o.addRow([
            n.name,
            s.name,
            R.hostname || "",
            R.ipAddress || "",
            R.subnetMask || "",
            R.gateway || "",
            R.vmotionIp || "",
            R.vsanIp || "",
            R.vtepIp || "",
          ]);
        });
      } else {
        for (let R = 0; R < s.hostCount; R++) {
          o.addRow([n.name, s.name, `[Host ${R + 1}]`, "", "", "", "", "", ""]);
        }
      }
    });
  });
  const l = o.rowCount;
  f(o, c, l, t);
  F(o, c, [4, 5, 6, 7, 8, 9]);
  o.columns = [
    {
      width: 20,
    },
    {
      width: 20,
    },
    {
      width: 30,
    },
    {
      width: 18,
    },
    {
      width: 18,
    },
    {
      width: 18,
    },
    {
      width: 18,
    },
    {
      width: 18,
    },
    {
      width: 18,
    },
  ];
  E(o, 3);
  T(o, 3, "A", "I");
  S(o, 3);
}
function uo(a, e) {
  var C;
  const o = a.addWorksheet("Appliance IPs");
  const t = 10;
  const r = e.managementDomain.clusters;
  const w = o.addRow(["Appliance IP Allocation"]);
  y(w, t);
  o.addRow([]);
  const c = o.addRow([
    "Domain",
    "Cluster",
    "Appliance Type",
    "Node",
    "Hostname",
    "IP Address",
    "Subnet Mask",
    "Gateway",
    "VIP",
    "Site",
  ]);
  p(c, t);
  const l = c.number + 1;
  const n = e.managementDomain.applianceIPs;
  const s = (i) => {
    var h;
    const d = i == null ? undefined : i.placement;
    if (!d) {
      return (i == null ? undefined : i.siteId) || "";
    }
    const m = [];
    if (d.siteId) {
      m.push(d.siteId === "preferred" ? "P" : "S");
    }
    if (d.availabilityZoneId) {
      m.push(d.availabilityZoneId);
    }
    if (d.rackId) {
      m.push(d.rackId);
    }
    if ((h = d.hostAffinity) != null && h.hostId) {
      m.push(`→${d.hostAffinity.hostId}`);
    }
    return m.join("/") || "";
  };
  const R = (i) => {
    var m;
    var h;
    var v;
    var k;
    const d = (m = i == null ? undefined : i.placement) == null ? undefined : m.clusterId;
    if (d) {
      return (
        ((v = r.find((M) => M.id === d)) == null ? undefined : v.name) ||
        ((k = r[0]) == null ? undefined : k.name) ||
        ""
      );
    } else {
      return ((h = r[0]) == null ? undefined : h.name) || "";
    }
  };
  const u = (i, d, m, h, v, k, M) => {
    var N;
    o.addRow([
      i,
      M || ((N = r[0]) == null ? undefined : N.name) || "",
      d,
      m,
      (h == null ? undefined : h.hostname) || "",
      (h == null ? undefined : h.ipAddress) || "",
      (h == null ? undefined : h.subnetMask) || "",
      (h == null ? undefined : h.gateway) || "",
      v || "",
      k || "",
    ]);
  };
  if (
    n &&
    (n.sddcManager &&
      u("Management Domain", "SDDC Manager", "1", n.sddcManager, "", s(n.sddcManager), R(n.sddcManager)),
    n.vCenterServer &&
      u("Management Domain", "vCenter Server", "1", n.vCenterServer, "", s(n.vCenterServer), R(n.vCenterServer)),
    n.nsxManager &&
      n.nsxManager.nodes.forEach((i, d) => {
        var m;
        u(
          "Management Domain",
          "NSX Manager",
          `${d + 1}`,
          i,
          d === 0 ? ((m = n.nsxManager) == null ? undefined : m.vip) : "",
          s(i),
          R(i),
        );
      }),
    n.nsxEdge &&
      n.nsxEdge.forEach((i, d) => {
        u("Management Domain", "NSX Edge", `${d + 1}`, i, "", s(i), R(i));
      }),
    n.vcfOperations &&
      n.vcfOperations.nodes.forEach((i, d) => {
        var m;
        u(
          "Management Domain",
          "VCF Operations",
          `${d + 1}`,
          i,
          d === 0 ? ((m = n.vcfOperations) == null ? undefined : m.vip) : "",
          s(i),
          R(i),
        );
      }),
    n.vcfAutomation &&
      n.vcfAutomation.nodes.forEach((i, d) => {
        var m;
        u(
          "Management Domain",
          "VCF Automation",
          `${d + 1}`,
          i,
          d === 0 ? ((m = n.vcfAutomation) == null ? undefined : m.vip) : "",
          s(i),
          R(i),
        );
      }),
    !D(e.version ?? "") &&
      n.identityBroker &&
      n.identityBroker.nodes.forEach((i, d) => {
        var m;
        u(
          "Management Domain",
          "Identity Broker",
          `${d + 1}`,
          i,
          d === 0 ? ((m = n.identityBroker) == null ? undefined : m.vip) : "",
          s(i),
          R(i),
        );
      }),
    D(e.version ?? ""))
  ) {
    const i = ((C = r[0]) == null ? undefined : C.name) || "";
    const d = n.vcfManagementServices;
    o.addRow([
      "Management Domain",
      i,
      "VCF Management Services",
      "IP Range",
      "",
      (d == null ? undefined : d.cidr) || "(allocate /28 — 12 IPs min, /27 for 30)",
      "",
      "",
      "",
      "",
    ]);
    if (d != null && d.excludedAddresses && d.excludedAddresses.length > 0) {
      o.addRow([
        "Management Domain",
        i,
        "VCF Management Services",
        "Excluded",
        "",
        d.excludedAddresses.join(", "),
        "",
        "",
        "",
        "",
      ]);
    }
    o.addRow([
      "Management Domain",
      i,
      "VCF Management Services",
      "Fleet FQDN",
      (d == null ? undefined : d.fleetFqdn) || "",
      "",
      "",
      "",
      "",
      "",
    ]);
    o.addRow([
      "Management Domain",
      i,
      "VCF Management Services",
      "Instance FQDN",
      (d == null ? undefined : d.instanceFqdn) || "",
      "",
      "",
      "",
      "",
      "",
    ]);
    o.addRow([
      "Management Domain",
      i,
      "VCF Management Services",
      "Runtime FQDN",
      (d == null ? undefined : d.runtimeFqdn) || "",
      "",
      "",
      "",
      "",
      "",
    ]);
    u("Management Domain", "License Server", "1", n.licenseServer, "", n.licenseServer ? s(n.licenseServer) : "", i);
  }
  e.workloadDomains.forEach((i) => {
    var h;
    const d = i.applianceIPs;
    const m = ((h = i.clusters[0]) == null ? undefined : h.name) || "";
    if (d) {
      if (d.vCenterServer) {
        u(i.name, "vCenter Server", "1", d.vCenterServer, "", s(d.vCenterServer), m);
      }
      if (d.nsxManager) {
        d.nsxManager.nodes.forEach((v, k) => {
          var M;
          u(
            i.name,
            "NSX Manager",
            `${k + 1}`,
            v,
            k === 0 ? ((M = d.nsxManager) == null ? undefined : M.vip) : "",
            s(v),
            m,
          );
        });
      }
      if (d.nsxEdge) {
        d.nsxEdge.forEach((v, k) => {
          u(i.name, "NSX Edge", `${k + 1}`, v, "", s(v), m);
        });
      }
      if (d.aviLoadBalancer) {
        d.aviLoadBalancer.nodes.forEach((v, k) => {
          var M;
          u(
            i.name,
            "AVI Load Balancer",
            `${k + 1}`,
            v,
            k === 0 ? ((M = d.aviLoadBalancer) == null ? undefined : M.vip) : "",
            s(v),
            m,
          );
        });
      }
    }
  });
  const g = o.rowCount;
  f(o, l, g, t);
  F(o, l, [6, 7, 8]);
  o.columns = [
    {
      width: 20,
    },
    {
      width: 20,
    },
    {
      width: 18,
    },
    {
      width: 8,
    },
    {
      width: 35,
    },
    {
      width: 18,
    },
    {
      width: 18,
    },
    {
      width: 18,
    },
    {
      width: 18,
    },
    {
      width: 12,
    },
  ];
  E(o, 3);
  T(o, 3, "A", "J");
  S(o, 3);
}
function ho(a, e, o) {
  const t = a.addWorksheet("Sizing");
  const r = 2;
  const w = o ?? "";
  const c = t.addRow(["Resource Sizing Summary"]);
  y(c, r);
  t.addRow([]);
  const l = t.addRow(["Category", "Value"]);
  p(l, r);
  const n = l.number + 1;
  t.addRow([]);
  const s = t.addRow(["Host Resources", ""]);
  s.getCell(1).font = A.sectionHeader;
  t.addRow(["Total Hosts", e.totals.totalHosts]);
  t.addRow(["Total pCPUs", e.totals.totalCpu]);
  t.addRow(["Total RAM (GB)", e.totals.totalRamGB]);
  if (e.totals.totalEffectiveMemoryGB !== undefined) {
    t.addRow([P, e.totals.totalEffectiveMemoryGB]);
  }
  t.addRow(["Total Storage (TB)", e.totals.totalStorageTB.toFixed(1)]);
  t.addRow([]);
  const R = t.addRow(["Appliance Resources", ""]);
  R.getCell(1).font = A.sectionHeader;
  t.addRow(["Appliance vCPU", e.appliances.vcpu]);
  t.addRow(["Appliance RAM (GB)", e.appliances.ramGB]);
  t.addRow(["Appliance Storage (GB)", e.appliances.storageGB]);
  if (D(w)) {
    for (const g of e.appliances.breakdown) {
      t.addRow([g.name, `${g.vcpu} vCPU / ${g.ramGB} GB RAM / ${g.storageGB} GB Storage`]);
    }
  }
  const u = t.rowCount;
  f(t, n, u, r);
  t.columns = [
    {
      width: 30,
    },
    {
      width: 25,
    },
  ];
  S(t, 3);
}
function po(a, e) {
  const o = a.addWorksheet("Firewall Rules");
  const t = Z(e);
  const r = t[0].length;
  const w = o.addRow(["Firewall Requirements"]);
  y(w, r);
  o.addRow([]);
  const c = o.addRow(t[0]);
  p(c, r);
  const l = c.number + 1;
  for (const R of t.slice(1)) {
    o.addRow(R);
  }
  const n = o.rowCount;
  f(o, l, n, r);
  o.addRow([]);
  const s = o.addRow([J(e)]);
  s.getCell(1).font = {
    ...A.normal,
    italic: true,
  };
  o.columns = [
    {
      width: 24,
    },
    {
      width: 32,
    },
    {
      width: 12,
    },
    {
      width: 10,
    },
    {
      width: 13,
    },
    {
      width: 38,
    },
    {
      width: 38,
    },
    {
      width: 22,
    },
  ];
  E(o, 3);
  T(o, 3, "A", "H");
  S(o, 3);
}
function fo(a, e) {
  const o = a.addWorksheet("Fleet Latency");
  const t = Y(e);
  const r = t[0].length;
  const w = o.addRow(["Fleet Latency Requirements"]);
  y(w, r);
  o.addRow([]);
  const c = o.addRow(t[0]);
  p(c, r);
  const l = c.number + 1;
  for (const s of t.slice(1)) {
    o.addRow(s);
  }
  const n = o.rowCount;
  f(o, l, n, r);
  o.columns = [
    {
      width: 64,
    },
    {
      width: 16,
    },
  ];
  E(o, 3);
  T(o, 3, "A", "B");
  S(o, 3);
}
function Co(a, e) {
  if (!e.hcx) {
    return;
  }
  const o = a.addWorksheet("HCX");
  const t = z(e.hcx);
  const r = 2;
  const w = o.addRow(["HCX Workload Mobility"]);
  y(w, r);
  o.addRow([]);
  const c = o.addRow(t[0]);
  p(c, r);
  const l = c.number + 1;
  for (const n of t.slice(1)) {
    o.addRow(n);
  }
  f(o, l, o.rowCount, r);
  o.columns = [
    {
      width: 32,
    },
    {
      width: 60,
    },
  ];
  E(o, 3);
  S(o, 3);
}
function So(a, e) {
  if (!e.migrationPlan) {
    return;
  }
  const o = a.addWorksheet("Migration Plan");
  const t = oo(e.migrationPlan);
  const r = 6;
  const w = o.addRow(["Migration Plan"]);
  y(w, r);
  o.addRow([]);
  const c = o.addRow(t[0]);
  p(c, r);
  const l = c.number + 1;
  for (const n of t.slice(1)) {
    o.addRow(n);
  }
  f(o, l, o.rowCount, r);
  o.columns = [
    {
      width: 12,
    },
    {
      width: 12,
    },
    {
      width: 52,
    },
    {
      width: 10,
    },
    {
      width: 32,
    },
    {
      width: 44,
    },
  ];
  E(o, 3);
  S(o, 3);
}
function yo(a, e) {
  const o = a.addWorksheet("Upgrade Plan");
  const t = K(e);
  const r = 3;
  const w = o.addRow(["Upgrade Plan (VCF 9.0->9.1)"]);
  y(w, r);
  o.addRow([]);
  const c = o.addRow(t[0]);
  p(c, r);
  const l = c.number + 1;
  for (const n of t.slice(1)) {
    o.addRow(n);
  }
  f(o, l, o.rowCount, r);
  o.columns = [
    {
      width: 26,
    },
    {
      width: 34,
    },
    {
      width: 80,
    },
  ];
  E(o, 3);
  S(o, 3);
}
export { eo as buildExcelWorkbook, Bo as exportToExcel };
