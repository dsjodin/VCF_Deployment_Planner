import {
  b as Ra,
  aa as ba,
  aP as Wa,
  aQ as Na,
  aR as La,
  aS as Pa,
  aT as Ha,
  aU as _a,
  aV as Ba,
  aW as Ia,
  aX as Oa,
} from "../main.jsx";
import { P as Lt, H as rn, T as Xa, W as Ga } from "../texts/docxLocalized.js";
import { W as bt, e as Wn, d as Ya, b as Va } from "./wordCommon.jsx";
function Ft(e, t, n = 2) {
  const a = e * n;
  const o = t * n;
  let s;
  let r;
  if (typeof OffscreenCanvas !== "undefined") {
    s = new OffscreenCanvas(a, o);
    r = s.getContext("2d");
  } else {
    s = document.createElement("canvas");
    s.width = a;
    s.height = o;
    r = s.getContext("2d");
  }
  r.scale(n, n);
  return {
    canvas: s,
    ctx: r,
    cssWidth: e,
    cssHeight: t,
  };
}
async function St(e) {
  let t;
  if (typeof OffscreenCanvas !== "undefined" && e instanceof OffscreenCanvas) {
    t = await e.convertToBlob({
      type: "image/png",
    });
  } else {
    const n = e;
    t = await new Promise((a, o) => {
      n.toBlob((s) => (s ? a(s) : o(new Error("Canvas toBlob failed"))), "image/png");
    });
  }
  if (typeof t.arrayBuffer == "function") {
    const n = await t.arrayBuffer();
    return new Uint8Array(n);
  }
  return new Promise((n, a) => {
    const o = new FileReader();
    o.onloadend = () => n(new Uint8Array(o.result));
    o.onerror = () => a(new Error("Failed to read blob"));
    o.readAsArrayBuffer(t);
  });
}
const y = {
  background: "#F5F7FA",
  privateCloud: {
    fill: "#FFFFFF",
    stroke: "#1A1A1A",
    text: "#1A1A1A",
  },
  fleet: {
    fill: "#F8F9FA",
    stroke: "#333333",
    text: "#333333",
  },
  instance: {
    fill: "#EBEDF0",
    stroke: "#555555",
    text: "#555555",
  },
  domain: {
    fill: "#E8EAF0",
    stroke: "#1A237E",
    text: "#1A237E",
  },
  cluster: {
    fill: "#1A237E",
    stroke: "#3949AB",
    text: "#FFFFFF",
  },
  vcenter: {
    fill: "#FFFFFF",
    stroke: "#90CAF9",
    text: "#1A237E",
  },
  nsx: {
    fill: "#FFFFFF",
    stroke: "#CE93D8",
    text: "#4A148C",
  },
  shadow: "rgba(0, 0, 0, 0.1)",
  ellipsis: "#999999",
  label: "#666666",
};
const i = {
  title: "bold 16px Arial, sans-serif",
  heading: "bold 13px Arial, sans-serif",
  label: "bold 11px Arial, sans-serif",
  body: "11px Arial, sans-serif",
  small: "10px Arial, sans-serif",
};
const N = {
  padding: 16,
  innerPadding: 12,
  gap: 12,
  labelHeight: 22,
  borderRadius: 8,
  shadowOffset: 2,
  shadowBlur: 4,
};
function F(e, t, n, a, o, s, r) {
  const h = N.borderRadius;
  const l = (r == null ? undefined : r.lineWidth) ?? 1.5;
  if (r != null && r.shadow) {
    e.save();
    e.shadowColor = y.shadow;
    e.shadowOffsetX = N.shadowOffset;
    e.shadowOffsetY = N.shadowOffset;
    e.shadowBlur = N.shadowBlur;
  }
  e.beginPath();
  e.roundRect(t, n, a, o, h);
  e.fillStyle = s.fill;
  e.fill();
  if (r != null && r.shadow) {
    e.restore();
  }
  e.strokeStyle = s.stroke;
  e.lineWidth = l;
  e.stroke();
}
function d(e, t, n, a, o, s) {
  e.font = o;
  e.fillStyle = s;
  e.textBaseline = "top";
  e.fillText(t, n, a);
}
function Ne(e, t, n, a, o) {
  e.font = "bold 14px Arial, sans-serif";
  e.fillStyle = y.ellipsis;
  e.textAlign = "center";
  e.textBaseline = "middle";
  e.fillText("···", t + a / 2, n + o / 2);
  e.textAlign = "start";
}
function ft(e, t, n, a, o, s = "#999999", r = false) {
  e.save();
  e.strokeStyle = s;
  e.lineWidth = 1;
  if (r) {
    e.setLineDash([4, 3]);
  }
  e.beginPath();
  e.moveTo(t, n);
  e.lineTo(a, o);
  e.stroke();
  e.restore();
}
function Ua(e, t, n, a, o, s = "#999999", r = false) {
  e.save();
  e.strokeStyle = s;
  e.lineWidth = 1;
  if (r) {
    e.setLineDash([4, 3]);
  }
  const h = n + (o - n) / 2;
  e.beginPath();
  e.moveTo(t, n);
  e.lineTo(t, h);
  e.lineTo(a, h);
  e.lineTo(a, o);
  e.stroke();
  e.restore();
}
const ot = N.padding;
const ue = N.innerPadding;
const yt = N.gap;
const At = N.labelHeight;
const Dn = 90;
const $n = 40;
const Me = 70;
const ze = 24;
function Gn(e, t, n) {
  const a = Math.min(t, 3);
  const o = t > 3;
  const s = a * Dn + (a - 1) * yt + (o ? yt + 30 : 0);
  const r = Math.max(s, Me + (yt + Me)) + ue * 2;
  const h = Math.max(r, 140);
  const l = At + ze + yt + $n + ue * 3;
  return {
    label: e,
    clusterCount: t,
    hasNsx: n,
    width: h,
    height: l,
  };
}
function Yn(e, t, n) {
  const a =
    n.managementDomain.architecture === "consolidated" ? "Consolidated Domain (Mgmt + Workload)" : "Management Domain";
  const o = Gn(a, n.managementDomain.clusters.length, true);
  const s = n.workloadDomains.map((x) => Gn(`WD: ${x.name}`, x.clusters.length, true));
  const r = s.slice(0, 2);
  const h = s.length > 2;
  const l = [o, ...r];
  const p = l.reduce((x, G) => x + G.width, 0) + (l.length - 1) * yt + (h ? yt + 30 : 0);
  const f = Math.max(...l.map((x) => x.height));
  const u = p + ot * 2;
  const C = At + f + ot * 2;
  return {
    label: `VCF Instance: ${e}`,
    role: t,
    domains: l,
    showWDEllipsis: h,
    width: u,
    height: C,
  };
}
function ja(e, t, n, a) {
  F(e, n, a, t.width, t.height, y.domain, {
    shadow: true,
  });
  d(e, t.label, n + ue, a + 4, i.label, y.domain.text);
  let o = a + At;
  const s = n + ue;
  F(e, s, o, Me, ze, y.vcenter);
  d(e, "vCenter", s + 6, o + 5, i.small, y.vcenter.text);
  if (t.hasNsx) {
    const l = s + Me + yt;
    F(e, l, o, Me, ze, y.nsx);
    d(e, "NSX", l + 6, o + 5, i.small, y.nsx.text);
  }
  o += ze + yt;
  const r = Math.min(t.clusterCount, 3);
  let h = n + ue;
  for (let l = 0; l < r; l++) {
    F(e, h, o, Dn, $n, y.cluster);
    d(e, `Cluster ${l + 1}`, h + 8, o + 12, i.small, y.cluster.text);
    h += Dn + yt;
  }
  if (t.clusterCount > 3) {
    Ne(e, h, o, 30, $n);
  }
}
function Vn(e, t, n, a) {
  F(e, n, a, t.width, t.height, y.instance, {
    shadow: true,
  });
  const o = t.role === "primary" ? " (Primary)" : "";
  d(e, t.label + o, n + ot, a + 4, i.heading, y.instance.text);
  let s = n + ot;
  const r = a + At + ue;
  const h = Math.max(...t.domains.map((l) => l.height));
  for (const l of t.domains) {
    ja(e, l, s, r);
    s += l.width + yt;
  }
  if (t.showWDEllipsis) {
    Ne(e, s, r, 30, h);
  }
}
const za = async (e, t) => {
  var K;
  const n = ((K = e.fleetConfig) == null ? undefined : K.enabled) === true;
  const a = (t == null ? undefined : t.instanceOnly) === true;
  const o = (t == null ? undefined : t.instances) ?? [];
  const s = Yn(e.name, "primary", e);
  const r = o.map((M) => Yn(M.name, M.role, M.design));
  const h = [s, ...r];
  const l = h.slice(0, 4);
  const p = h.length > 4;
  const f = l.reduce((M, $) => M + $.width, 0) + (l.length - 1) * yt + (p ? yt + 40 : 0);
  const u = Math.max(...l.map((M) => M.height));
  let C;
  let x;
  if (a) {
    C = f;
    x = u;
  } else if (n && h.length > 1) {
    const M = f + ot * 2;
    const $ = u + At + ot;
    C = M + ot * 2;
    x = $ + At + ot * 2;
  } else {
    C = f + ot * 2;
    x = u + At + ot * 2;
  }
  const G = C + ot * 2 + 20;
  const L = x + (a ? ot : At + ot * 2) + 20;
  const w = (t == null ? undefined : t.width) ?? (a ? G : Math.max(G, 600));
  const H = (t == null ? undefined : t.height) ?? (a ? L : Math.max(L, 300));
  const Y = (t == null ? undefined : t.pixelRatio) ?? 2;
  const { canvas: V, ctx: S } = Ft(w, H, Y);
  S.fillStyle = (t == null ? undefined : t.backgroundColor) ?? y.background;
  S.fillRect(0, 0, w, H);
  const B = Math.max((w - C) / 2 - ot, 10);
  const T = 10;
  if (a) {
    let M = B;
    for (const $ of l) {
      Vn(S, $, M, T);
      M += $.width + yt;
    }
    if (p) {
      Ne(S, M, T, 40, u);
    }
  } else {
    let M = B;
    let $ = T;
    const st = C + ot * 2;
    const nt = x + At + ot * 2;
    F(S, M, $, st, nt, y.privateCloud, {
      shadow: true,
      lineWidth: 2,
    });
    d(S, "VCF Private Cloud", M + ot, $ + 4, i.title, y.privateCloud.text);
    M += ot;
    $ += At;
    if (n && h.length > 1) {
      const E = f + ot * 2;
      const P = u + At + ot;
      F(S, M, $, E, P, y.fleet, {
        shadow: true,
      });
      d(S, "VCF Fleet", M + ot, $ + 4, i.heading, y.fleet.text);
      M += ot;
      $ += At;
    }
    let q = M;
    for (const E of l) {
      Vn(S, E, q, $);
      q += E.width + yt;
    }
    if (p) {
      Ne(S, q, $, 40, u);
    }
  }
  const j = await St(V);
  const X = h.length;
  const v = h.reduce((M, $) => M + $.domains.length, 0);
  const et = a ? `VCF Instance: ${e.name}` : X > 1 ? "VCF Fleet Architecture Overview" : "VCF Hierarchy Overview";
  const ut = a
    ? `VCF instance ${e.name} with ${e.managementDomain.clusters.length} management cluster(s) and ${e.workloadDomains.length} workload domain(s).`
    : X > 1
      ? `VCF fleet with ${X} instance(s) and ${v} domain(s) total.`
      : `VCF hierarchy showing ${e.name} with ${e.managementDomain.clusters.length} management cluster(s) and ${e.workloadDomains.length} workload domain(s)${n ? " in fleet configuration" : ""}.`;
  return {
    imageData: j,
    width: w,
    height: H,
    type: "vcf-hierarchy",
    title: et,
    description: ut,
  };
};
const gt = N.padding;
const Pe = N.gap;
const Je = N.labelHeight;
const Ka = 60;
const Za = 76;
const Qa = 10;
const qa = 560;
const Ja = 30;
const Un = {
  management: {
    fill: "#E3F2FD",
    stroke: "#1565C0",
    text: "#0D47A1",
  },
  vmotion: {
    fill: "#E8F5E9",
    stroke: "#2E7D32",
    text: "#1B5E20",
  },
  vsan: {
    fill: "#FFF3E0",
    stroke: "#E65100",
    text: "#BF360C",
  },
  nsxOverlay: {
    fill: "#F3E5F5",
    stroke: "#7B1FA2",
    text: "#4A148C",
  },
  edgeUplink: {
    fill: "#FBE9E7",
    stroke: "#BF360C",
    text: "#BF360C",
  },
  edgeTep: {
    fill: "#FCE4EC",
    stroke: "#AD1457",
    text: "#880E4F",
  },
  applianceManagement: {
    fill: "#E8EAF6",
    stroke: "#283593",
    text: "#1A237E",
  },
  vmNetwork: {
    fill: "#F5F5F5",
    stroke: "#757575",
    text: "#424242",
  },
};
function Ht(e, t, n) {
  const a = !!t.ipPoolStart && !!t.ipPoolEnd;
  return {
    label: e,
    segment: t,
    colorKey: n,
    hasPool: a,
    height: a ? Za : Ka,
  };
}
function to(e) {
  const t = e.networkConfig;
  const n = [
    Ht("Management", t.management, "management"),
    Ht("vMotion", t.vmotion, "vmotion"),
    Ht("vSAN", t.vsan, "vsan"),
    Ht("NSX Overlay", t.nsxOverlay, "nsxOverlay"),
  ];
  if (t.edgeUplink) {
    n.push(Ht("Edge Uplink", t.edgeUplink, "edgeUplink"));
  }
  if (t.edgeTep) {
    n.push(Ht("Edge TEP Overlay", t.edgeTep, "edgeTep"));
  }
  if (t.applianceManagement) {
    n.push(Ht("Appliance Management", t.applianceManagement, "applianceManagement"));
  }
  for (const a of t.vmNetworks ?? []) {
    n.push(Ht(`VM: ${a.name}`, a, "vmNetwork"));
  }
  return n;
}
function eo(e, t, n, a, o) {
  const s = Un[t.colorKey] ?? Un.vmNetwork;
  F(e, n, a, o, t.height, s, {
    shadow: true,
  });
  d(e, t.label, n + gt, a + 4, i.heading, s.text);
  const r = t.segment;
  const h = `VLAN ${r.vlanId}  |  ${r.subnet}  |  GW: ${r.gateway}  |  MTU: ${r.mtu}`;
  d(e, h, n + gt, a + Je + 2, i.body, s.text);
  if (t.hasPool) {
    const l = a + Je + 20;
    const p = `Pool: ${r.ipPoolStart} — ${r.ipPoolEnd}`;
    d(e, p, n + gt, l, i.small, s.text);
    const f = l + 14;
    const u = o - gt * 2;
    e.fillStyle = s.stroke + "22";
    e.beginPath();
    e.roundRect(n + gt, f, u, Qa, 3);
    e.fill();
    e.strokeStyle = s.stroke + "55";
    e.lineWidth = 0.5;
    e.stroke();
  }
}
function no(e, t, n, a, o) {
  const s = t.networkConfig.dns;
  const r = t.networkConfig.ntp;
  const h = `DNS: ${s.primary}${s.secondary ? ", " + s.secondary : ""} (${s.domainName})`;
  const l = `NTP: ${r.servers.join(", ")}`;
  const p = `${h}  |  ${l}`;
  d(e, p, n + gt, a + 6, i.body, y.label);
}
const ao = async (e, t) => {
  const n = to(e);
  const a = qa;
  const o = n.reduce((B, T) => B + T.height + Pe, 0) - Pe;
  const s = a + gt * 2;
  const r = Je + o + Pe + Ja + gt * 2;
  const h = (t == null ? undefined : t.width) ?? Math.max(s + gt * 2, 640);
  const l = (t == null ? undefined : t.height) ?? Math.max(r + gt * 2, 300);
  const p = (t == null ? undefined : t.pixelRatio) ?? 2;
  const { canvas: f, ctx: u } = Ft(h, l, p);
  u.fillStyle = (t == null ? undefined : t.backgroundColor) ?? y.background;
  u.fillRect(0, 0, h, l);
  const C = Math.max((h - s) / 2 - gt, 10);
  const x = 10;
  const G = s + gt * 2;
  F(u, C, x, G, r, y.privateCloud, {
    shadow: true,
    lineWidth: 2,
  });
  d(u, "Network Architecture", C + gt, x + 4, i.title, y.privateCloud.text);
  let w = x + Je + gt;
  const H = C + gt;
  for (const B of n) {
    eo(u, B, H, w, a);
    w += B.height + Pe;
  }
  no(u, e, H, w);
  const Y = await St(f);
  const S = `Network topology showing ${n.length} network segment(s): ${n.map((B) => B.label).join(", ")}.`;
  return {
    imageData: Y,
    width: h,
    height: l,
    type: "network-topology",
    title: "Network Architecture",
    description: S,
  };
};
const U = N.padding;
const D = N.gap;
const tn = N.labelHeight;
const se = 260;
const Ce = 50;
const jn = 220;
const zt = 36;
const re = 280;
const be = 50;
const ye = 240;
const dn = 32;
const ve = 220;
const He = 50;
const _e = 200;
const un = 40;
const zn = 160;
const Ae = 44;
const mn = 40;
const gn = 44;
const Kn = 300;
const Zn = 70;
const Fe = 260;
const Be = 50;
const Se = 240;
const Ie = 46;
const Oe = 200;
const fn = 36;
const O = {
  edge: {
    fill: "#E8EAF0",
    stroke: "#1A237E",
    text: "#1A237E",
  },
  edgeNode: {
    fill: "#E8F5E9",
    stroke: "#2E7D32",
    text: "#1B5E20",
  },
  t0: {
    fill: "#E3F2FD",
    stroke: "#1565C0",
    text: "#0D47A1",
  },
  intf: {
    fill: "#FFF3E0",
    stroke: "#E65100",
    text: "#BF360C",
  },
  t1: {
    fill: "#E8F5E9",
    stroke: "#2E7D32",
    text: "#1B5E20",
  },
  segment: {
    fill: "#E0F2F1",
    stroke: "#00695C",
    text: "#004D40",
  },
  bgpPeer: {
    fill: "#FFF3E0",
    stroke: "#E65100",
    text: "#BF360C",
  },
  netBar: {
    fill: "#ECEFF1",
    stroke: "#37474F",
    text: "#263238",
  },
};
const wn = "#D32F2F";
function oo(e) {
  const t = e.trim().split(".");
  if (t.length !== 4) {
    return null;
  }
  let n = "";
  for (const o of t) {
    if (!/^\d{1,3}$/.test(o)) {
      return null;
    }
    const s = Number(o);
    if (s > 255) {
      return null;
    }
    n += s.toString(2).padStart(8, "0");
  }
  if (n.includes("01")) {
    return null;
  }
  const a = n.indexOf("0");
  return `/${a === -1 ? 32 : a}`;
}
function Qn(e, t) {
  const n = oo(t);
  if (n) {
    return `${e}${n}`;
  } else {
    return `${e} (${t})`;
  }
}
const _t = {
  tgw: {
    fill: "#F3E8FF",
    stroke: "#7C3AED",
    text: "#5B21B6",
  },
  vpcGw: {
    fill: "#E0F7FA",
    stroke: "#0D9488",
    text: "#115E59",
  },
  subPublic: {
    fill: "#DCFCE7",
    stroke: "#16A34A",
    text: "#14532D",
  },
  subPrivVpc: {
    fill: "#FEF3C7",
    stroke: "#D97706",
    text: "#78350F",
  },
  subPrivTgw: {
    fill: "#F1F5F9",
    stroke: "#475569",
    text: "#1E293B",
  },
};
async function so(e, t) {
  const n = Kn + U * 4;
  const a = tn + Zn + U * 4;
  const o = (t == null ? undefined : t.width) ?? Math.max(n + 40, 400);
  const s = (t == null ? undefined : t.height) ?? Math.max(a + 40, 200);
  const r = (t == null ? undefined : t.pixelRatio) ?? 2;
  const { canvas: h, ctx: l } = Ft(o, s, r);
  l.fillStyle = (t == null ? undefined : t.backgroundColor) ?? y.background;
  l.fillRect(0, 0, o, s);
  const p = Math.max((o - n) / 2, 10);
  const f = 10;
  F(l, p, f, n, a, y.privateCloud, {
    shadow: true,
    lineWidth: 2,
  });
  d(l, "NSX Architecture", p + U, f + 4, i.title, y.privateCloud.text);
  const u = p + U * 2;
  const C = f + tn + U;
  F(l, u, C, Kn, Zn, O.t0, {
    shadow: true,
  });
  d(l, "NSX Manager", u + U, C + 6, i.heading, O.t0.text);
  d(l, "Standard deployment", u + U, C + 24, i.body, O.t0.text);
  d(l, "Per-domain vCenter integration", u + U, C + 40, i.body, O.t0.text);
  return {
    imageData: await St(h),
    width: o,
    height: s,
    type: "nsx-logical",
    title: "NSX Architecture",
    description: "NSX Manager with standard deployment configuration.",
  };
}
const ro = async (e, t) => {
  var Bn;
  var In;
  var On;
  var Xn;
  const n = (Bn = e.enterpriseConfig) == null ? undefined : Bn.nsxAdvanced;
  const a = e.workloadDomains.map((c) => c.nsxAdvanced).filter((c) => !!c);
  if (!n && a.length === 0) {
    return so(e, t);
  }
  const o = (c) => {
    const m = new Set();
    return c.filter((g) => (m.has(g.id) ? false : (m.add(g.id), true)));
  };
  const s = [...(n ? [n] : []), ...a];
  const r = o(s.flatMap((c) => c.edgeClusters ?? []));
  const h = o(s.flatMap((c) => c.tier0Gateways ?? []));
  const l = o(s.flatMap((c) => c.tier1Gateways ?? []));
  const p =
    (n == null ? undefined : n.securityConfig) ??
    ((In = a.find((c) => c.securityConfig)) == null ? undefined : In.securityConfig);
  const f = e.networkConfig;
  const u = (Xn = (On = e.managementDomain) == null ? undefined : On.applianceIPs) == null ? undefined : Xn.nsxEdge;
  const C = new Set((u ?? []).map((c) => c.hostname.split(".")[0].toLowerCase()));
  const x =
    u == null || !u.length || r.length === 0
      ? null
      : (r.find((m) => (m.edgeNodes ?? []).some((g) => C.has(g.name.split(".")[0].toLowerCase()))) ?? r[0]).id;
  const G = (c) => (c === x ? u : undefined);
  const L = (c) => {
    var g;
    var k;
    const m = Math.max(
      ((g = c.edgeNodes) == null ? undefined : g.length) ?? 0,
      ((k = G(c.id)) == null ? undefined : k.length) ?? 0,
    );
    return Ce + m * (zt + 4) + (m > 0 ? D : 0);
  };
  const w = o(s.flatMap((c) => c.transitGateways ?? []));
  const H = o(s.flatMap((c) => c.projects ?? []));
  const Y = h.flatMap((c) =>
    (c.bgpNeighbors ?? []).map((m) => ({
      t0Name: c.name,
      neighbor: m,
    })),
  );
  const V = new Map();
  const S = s.flatMap((c) => c.segments ?? []);
  l.forEach((c) => {
    c.connectedSegments.forEach((m) => {
      const g = V.get(m) ?? [];
      g.push(c.name);
      V.set(m, g);
    });
  });
  const B = new Map();
  S.forEach((c) => {
    (c.connectedGatewayIds ?? []).forEach((m) => {
      const g = l.find((k) => k.id === m || k.name === m);
      if (g) {
        const k = g.id;
        const I = B.get(k) ?? [];
        if (!I.includes(c.name)) {
          I.push(c.name);
        }
        B.set(k, I);
        if (!V.has(c.name)) {
          V.set(c.name, [g.name]);
        }
      }
    });
  });
  const T = [...V.keys()];
  const j = h.flatMap((c) =>
    (c.externalInterfaces ?? []).map((m) => ({
      t0Name: c.name,
      intf: m,
    })),
  );
  const X =
    (f != null && !!f.nsxOverlay) ||
    (f != null && !!f.edgeUplink) ||
    (f != null && !!f.edgeTep) ||
    (f != null && !!f.applianceManagement);
  const v = r.length * (se + D) - D;
  const et = h.length * (re + D) - D;
  const ut = Y.length > 0 ? D * 2 + zn : 0;
  const K = et + ut;
  const M = l.length * (ve + D) - D;
  const $ = T.length * (_e + D) - D;
  const st = j.length * (ye + D) - D;
  const nt = w.length * (Fe + D) - D;
  const q = H.reduce((c, m) => c + m.vpcs.length, 0);
  const E = q * (Se + D) - D;
  const P = H.reduce((c, m) => c + m.vpcs.reduce((g, k) => g + k.subnets.length, 0), 0);
  const z = P * (Oe + D) - D;
  const rt = Math.max(v, K, M, $, st, nt, E, z, 400);
  let _ = 0;
  const ct = r.length > 0;
  const mt = !ct && ((u == null ? undefined : u.length) ?? 0) > 0;
  const R = h.length > 0;
  const W = j.length > 0;
  const J = l.length > 0;
  const at = T.length > 0;
  const Z = p != null && !!p.dfwEnabled;
  const Q = Math.min(Y.length, 3);
  const lt = Q > 0 ? Q * (Ae + 4) - 4 : 0;
  const dt = Math.max(be, lt) + D * 2;
  if (X) {
    _ += gn + D * 2;
  }
  if (ct) {
    const c = Math.max(...r.map(L), 0);
    _ += c + D * 2;
  } else if (mt) {
    const c = Ce + ((u == null ? undefined : u.length) ?? 0) * (zt + 4) + D;
    _ += c + D * 2;
  }
  if (R) {
    _ += dt;
  }
  if (W) {
    _ += dn + D;
  }
  if (J) {
    _ += He + D * 2;
  }
  if (at) {
    _ += un + D * 2;
  }
  const Et = w.length > 0;
  const Mt = q > 0;
  const Yt = P > 0;
  if (Et) {
    _ += Be + D * 2;
  }
  if (Mt) {
    _ += Ie + D * 2;
  }
  if (Yt) {
    _ += fn + D * 2;
  }
  if (Z) {
    _ += mn + D;
  }
  if (_ === 0) {
    _ = 60;
  }
  const kt = rt + U * 4;
  const Vt = tn + _ + U * 3;
  const Pt = (t == null ? undefined : t.width) ?? Math.max(kt + 40, 640);
  const cn = (t == null ? undefined : t.height) ?? Math.max(Vt + 40, 300);
  const ka = (t == null ? undefined : t.pixelRatio) ?? 2;
  const { canvas: Da, ctx: b } = Ft(Pt, cn, ka);
  b.fillStyle = (t == null ? undefined : t.backgroundColor) ?? y.background;
  b.fillRect(0, 0, Pt, cn);
  const we = Math.max((Pt - kt) / 2, 10);
  const ln = 10;
  F(b, we, ln, kt, Vt, y.privateCloud, {
    shadow: true,
    lineWidth: 2,
  });
  d(b, "NSX Logical Architecture", we + U, ln + 4, i.title, y.privateCloud.text);
  let A = ln + tn + U;
  const it = we + U * 2;
  if (X && f) {
    const c = [];
    if (f.nsxOverlay) {
      const g = f.nsxOverlay;
      c.push(`Overlay TEP: VLAN ${g.vlanId}  |  ${g.subnet}  |  MTU ${g.mtu}`);
    }
    if (f.edgeUplink) {
      const g = f.edgeUplink;
      c.push(`Edge Uplink: VLAN ${g.vlanId}  |  ${g.subnet}  |  MTU ${g.mtu}`);
    }
    if (f.edgeTep) {
      const g = f.edgeTep;
      c.push(`Edge TEP: VLAN ${g.vlanId}  |  ${g.subnet}  |  MTU ${g.mtu}`);
    }
    const m = Math.min(rt, 700);
    F(b, it, A, m, gn, O.netBar, {
      shadow: true,
    });
    d(b, "Network Infrastructure", it + U, A + 4, i.heading, O.netBar.text);
    d(b, c.join("   │   "), it + U, A + 22, i.body, O.netBar.text);
    A += gn + D * 2;
  }
  const hn = [];
  if (ct) {
    let c = it;
    for (const g of r) {
      const k = g.edgeNodes ?? [];
      const I = G(g.id);
      const tt = Math.max(k.length, (I == null ? undefined : I.length) ?? 0);
      const ht = L(g);
      F(b, c, A, se, ht, O.edge, {
        shadow: true,
      });
      d(b, `Edge Cluster: ${g.name}`, c + U, A + 6, i.heading, O.edge.text);
      const vt = `${g.memberCount} nodes  |  ${g.formFactor}`;
      d(b, vt, c + U, A + 24, i.body, O.edge.text);
      let xt = A + Ce + 4;
      for (let jt = 0; jt < tt; jt++) {
        const pe = k[jt];
        const oe = I == null ? undefined : I[jt];
        const Ta = (oe == null ? undefined : oe.hostname) ?? (pe == null ? undefined : pe.name) ?? `Edge ${jt + 1}`;
        const Ma = oe ? Qn(oe.ipAddress, oe.subnetMask) : pe ? `${pe.transportZones.length} TZ` : "";
        F(b, c + 16, xt, jn, zt, O.edgeNode, {
          shadow: false,
        });
        d(b, Ta, c + 24, xt + 4, i.body, O.edgeNode.text);
        d(b, Ma, c + 24, xt + 18, i.small, O.edgeNode.text);
        xt += zt + 4;
      }
      hn.push({
        x: c + se / 2,
        y: A + ht,
        id: g.id,
      });
      c += se + D;
    }
    const m = Math.max(...r.map(L), 0);
    A += m + D * 2;
  } else if (u && u.length > 0) {
    const c = Ce + u.length * (zt + 4) + D;
    F(b, it, A, se, c, O.edge, {
      shadow: true,
    });
    d(b, "NSX Edge Nodes", it + U, A + 6, i.heading, O.edge.text);
    d(b, `${u.length} nodes`, it + U, A + 24, i.body, O.edge.text);
    let m = A + Ce + 4;
    for (const g of u) {
      F(b, it + 16, m, jn, zt, O.edgeNode, {
        shadow: false,
      });
      d(b, g.hostname, it + 24, m + 4, i.body, O.edgeNode.text);
      const k = Qn(g.ipAddress, g.subnetMask);
      d(b, k, it + 24, m + 18, i.small, O.edgeNode.text);
      m += zt + 4;
    }
    hn.push({
      x: it + se / 2,
      y: A + c,
      id: "default",
    });
    A += c + D * 2;
  }
  const Ut = [];
  if (R) {
    let c = it;
    for (const m of h) {
      F(b, c, A, re, be, O.t0, {
        shadow: true,
      });
      d(b, `T0: ${m.name}`, c + U, A + 6, i.heading, O.t0.text);
      const g = m.haMode === "active-active" ? "Active-Active" : "Active-Standby";
      const k = m.bgpEnabled ? `BGP: AS ${m.bgpLocalAS ?? "?"}` : "Static";
      d(b, `${g}  |  ${k}`, c + U, A + 24, i.body, O.t0.text);
      Ut.push({
        x: c + re / 2,
        y: A,
        name: m.name,
        id: m.id,
        edgeClusterId: m.edgeClusterId,
      });
      c += re + D;
    }
    if (Y.length > 0) {
      const m = c + D;
      let g = A;
      for (const k of Y.slice(0, 3)) {
        F(b, m, g, zn, Ae, O.bgpPeer, {
          shadow: true,
        });
        d(b, "BGP Peer", m + 8, g + 4, i.small, O.bgpPeer.text);
        d(b, `${k.neighbor.address}  AS ${k.neighbor.remoteAS}`, m + 8, g + 20, i.body, O.bgpPeer.text);
        const I = Ut.find((tt) => tt.name === k.t0Name);
        if (I) {
          ft(b, m, g + Ae / 2, I.x + re / 2, g + Ae / 2, O.bgpPeer.stroke, true);
        }
        g += Ae + 4;
      }
    }
    for (const m of Ut) {
      const g = hn.find((k) => k.id === m.edgeClusterId);
      if (g) {
        ft(b, g.x, g.y, m.x, A, O.edge.stroke);
      }
    }
    A += dt;
  }
  if (W) {
    const c = (g, k, I) => {
      F(b, g, A, ye, dn, O.intf, {
        shadow: false,
      });
      const tt = I.subnets.map((ht) => `${ht.ipAddress}/${ht.prefixLength}`).join(", ");
      d(b, `${I.name}: ${tt}`, g + 8, A + 4, i.body, O.intf.text);
      d(b, `${I.type}  |  ${k}`, g + 8, A + 18, i.small, O.intf.text);
    };
    let m = it;
    for (const g of Ut) {
      const k = j.filter((I) => I.t0Name === g.name);
      if (k.length !== 0) {
        m = Math.max(m, g.x - re / 2);
        for (const { t0Name: I, intf: tt } of k) {
          c(m, I, tt);
          Ua(b, g.x, g.y + be, m + ye / 2, A, O.intf.stroke);
          m += ye + D;
        }
        m += D;
      }
    }
    for (const { t0Name: g, intf: k } of j.filter((I) => !Ut.some((tt) => tt.name === I.t0Name))) {
      c(m, g, k);
      m += ye + D;
    }
    A += dn + D;
  }
  const Pn = [];
  if (J) {
    let c = it;
    for (const m of l) {
      F(b, c, A, ve, He, O.t1, {
        shadow: true,
      });
      d(b, `T1: ${m.name}`, c + U, A + 6, i.heading, O.t1.text);
      const g = m.connectedSegments;
      const k = B.get(m.id) ?? [];
      const I = [...new Set([...g, ...k])];
      const tt = I.length;
      const ht = I.slice(0, 3).join(", ");
      const vt = tt > 0 ? `Segments: ${tt} (${tt > 3 ? `${ht}...` : ht})` : "Segments: 0";
      d(b, vt, c + U, A + 24, i.body, O.t1.text);
      const xt = Ut.find((jt) => jt.id === m.tier0GatewayId);
      if (xt) {
        ft(b, xt.x, xt.y + be, c + ve / 2, A, O.t0.stroke);
      }
      Pn.push({
        x: c + ve / 2,
        y: A + He,
        name: m.name,
      });
      c += ve + D;
    }
    A += He + D * 2;
  }
  if (at) {
    let c = it;
    for (const m of T) {
      F(b, c, A, _e, un, O.segment, {
        shadow: true,
      });
      d(b, m, c + U, A + 4, i.heading, O.segment.text);
      const g = S.find((tt) => tt.name === m);
      const k = g ? `${g.type.charAt(0).toUpperCase() + g.type.slice(1)} Segment` : "Overlay Segment";
      d(b, k, c + U, A + 20, i.small, O.segment.text);
      const I = V.get(m) ?? [];
      for (const tt of I) {
        const ht = Pn.find((vt) => vt.name === tt);
        if (ht) {
          ft(b, ht.x, ht.y, c + _e / 2, A, O.segment.stroke);
        }
      }
      c += _e + D;
    }
    A += un + D * 2;
  }
  const Hn = [];
  if (Et) {
    let c = it;
    for (const m of w) {
      const g = m.type === "distributed";
      const k = g
        ? {
            fill: "#FEF3C7",
            stroke: "#D97706",
            text: "#92400E",
          }
        : _t.tgw;
      F(b, c, A, Fe, Be, k, {
        shadow: true,
      });
      const I = g ? "Edge-less" : "Centralized";
      d(b, `TGW: ${m.name}`, c + U, A + 6, i.heading, k.text);
      const tt = g ? (m.natEnabled ? "Reflexive NAT" : "No NAT") : m.natEnabled ? "NAT" : "No NAT";
      const ht = `${I}  |  ${tt}${m.firewallEnabled ? "  |  FW" : ""}`;
      d(b, ht, c + U, A + 24, i.body, k.text);
      if (g) {
        if (m.physicalVlanId != null) {
          const vt = `VLAN ${m.physicalVlanId}`;
          d(b, vt, c + U, A - 12, i.small, "#D97706");
        }
      } else {
        const vt = Ut.find((xt) => xt.id === m.providerGatewayId);
        if (vt) {
          ft(b, vt.x, vt.y + be, c + Fe / 2, A, k.stroke);
        }
      }
      Hn.push({
        x: c + Fe / 2,
        y: A + Be,
        id: m.id,
      });
      c += Fe + D;
    }
    A += Be + D * 2;
  }
  const _n = [];
  if (Mt) {
    let c = it;
    for (const m of H) {
      for (const g of m.vpcs) {
        F(b, c, A, Se, Ie, _t.vpcGw, {
          shadow: true,
        });
        d(b, `${m.name} / ${g.name}`, c + U, A + 6, i.heading, _t.vpcGw.text);
        d(b, `${g.subnets.length} subnet(s)`, c + U, A + 24, i.body, _t.vpcGw.text);
        const k = Hn.find((I) => I.id === m.transitGatewayId);
        if (k) {
          ft(b, k.x, k.y, c + Se / 2, A, _t.vpcGw.stroke);
        }
        _n.push({
          x: c + Se / 2,
          y: A + Ie,
          id: g.id,
        });
        c += Se + D;
      }
    }
    A += Ie + D * 2;
  }
  if (Yt) {
    let c = it;
    for (const m of H) {
      for (const g of m.vpcs) {
        for (const k of g.subnets) {
          const I = k.type === "public" ? _t.subPublic : k.type === "private-vpc" ? _t.subPrivVpc : _t.subPrivTgw;
          F(b, c, A, Oe, fn, I, {
            shadow: false,
          });
          d(b, `${k.name}: ${k.cidr}`, c + 8, A + 4, i.body, I.text);
          d(b, k.type, c + 8, A + 20, i.small, I.text);
          const tt = _n.find((ht) => ht.id === g.id);
          if (tt) {
            ft(b, tt.x, tt.y, c + Oe / 2, A, I.stroke, true);
          }
          c += Oe + D;
        }
      }
    }
    A += fn + D * 2;
  }
  if (Z && p) {
    const c = A + mn / 2;
    const m = we + U;
    const g = we + kt - U;
    b.save();
    b.strokeStyle = wn;
    b.lineWidth = 2;
    b.beginPath();
    b.moveTo(m, c - 2);
    b.lineTo(g, c - 2);
    b.moveTo(m, c + 2);
    b.lineTo(g, c + 2);
    b.stroke();
    b.restore();
    const k = `DFW: Enabled (Default: ${p.defaultRule === "drop" ? "Drop" : "Allow"})`;
    d(b, k, m + U, A + 2, i.heading, wn);
    const I = p.sections.reduce((ht, vt) => ht + vt.rules.length, 0);
    const tt = `Security Groups: ${p.securityGroups.length}  |  Rules: ${I}`;
    d(b, tt, m + U, A + mn - 10, i.body, wn);
  }
  const $a = await St(Da);
  const $t = [];
  if (r.length > 0) {
    $t.push(`${r.length} edge cluster(s)`);
  }
  if (h.length > 0) {
    $t.push(`${h.length} Tier-0 gateway(s)`);
  }
  if (j.length > 0) {
    $t.push(`${j.length} external interface(s)`);
  }
  if (l.length > 0) {
    $t.push(`${l.length} Tier-1 gateway(s)`);
  }
  if (T.length > 0) {
    $t.push(`${T.length} segment(s)`);
  }
  if (w.length > 0) {
    $t.push(`${w.length} transit gateway(s)`);
  }
  if (q > 0) {
    $t.push(`${q} VPC(s)`);
  }
  if (P > 0) {
    $t.push(`${P} subnet(s)`);
  }
  if (Z) {
    $t.push("DFW enabled");
  }
  const xa = `NSX logical architecture with ${$t.join(", ")}.`;
  return {
    imageData: $a,
    width: Pt,
    height: cn,
    type: "nsx-logical",
    title: "NSX Logical Architecture",
    description: xa,
  };
};
const Kt = N.padding;
const Gt = N.innerPadding;
const en = N.gap;
const ge = N.labelHeight;
const co = {
  "vsan-esa": {
    fill: "#E3F2FD",
    stroke: "#1565C0",
    text: "#0D47A1",
  },
  "vsan-osa": {
    fill: "#FFF3E0",
    stroke: "#E65100",
    text: "#BF360C",
  },
  "fc-vmfs": {
    fill: "#F3E5F5",
    stroke: "#7B1FA2",
    text: "#4A148C",
  },
  nfs: {
    fill: "#E8F5E9",
    stroke: "#2E7D32",
    text: "#1B5E20",
  },
  iscsi: {
    fill: "#FFF8E1",
    stroke: "#F9A825",
    text: "#F57F17",
  },
  fcoe: {
    fill: "#FCE4EC",
    stroke: "#C62828",
    text: "#B71C1C",
  },
  "nvme-tcp": {
    fill: "#E0F7FA",
    stroke: "#00838F",
    text: "#006064",
  },
  "nvme-fc": {
    fill: "#EDE7F6",
    stroke: "#4527A0",
    text: "#311B92",
  },
};
function nn(e, t) {
  switch (e) {
    case "vsan-esa":
      return "vSAN ESA";
    case "vsan-osa":
      return "vSAN OSA";
    case "fc-vmfs":
      return "FC-VMFS";
    case "nfs":
      if (t === "v4.1") {
        return "NFS v4.1";
      } else {
        return "NFS v3";
      }
    case "iscsi":
      return "iSCSI";
    case "fcoe":
      return "FCoE";
    case "nvme-tcp":
      return "NVMe-oTCP";
    case "nvme-fc":
      return "NVMe-oFC";
  }
}
function lo(e) {
  return e.toUpperCase().replace("RAID", "RAID-");
}
const io = 220;
const ho = 70;
function pn(e, t) {
  const n = t.reduce((s, r) => s + r.hostCount, 0);
  const a = t.length > 0 ? Math.max(...t.map((s) => s.hostSpec.ramGB)) : 0;
  const o = `${n} hosts x ${a} GB`;
  return {
    label: nn(e.type, e.nfsVersion),
    storageType: e.type,
    nfsVersion: e.nfsVersion,
    ftt: e.ftt,
    raidType: lo(e.raidType),
    capacityTB: e.capacityTB,
    hostSummary: o,
    width: io,
    height: ho,
  };
}
function qn(e, t, n) {
  var p;
  const a = n.length > 0 ? (n[0].storageType ?? t) : t;
  const o = pn(a, n);
  const s = [];
  for (const f of n) {
    const u = f.storageType ?? t;
    if (n.indexOf(f) > 0 && u.type !== a.type) {
      s.push({
        ...pn(u, [f]),
        label: `${nn(u.type, u.nfsVersion)} (${f.name})`,
      });
    }
    if ((p = f.additionalStorage) != null && p.length) {
      for (const C of f.additionalStorage) {
        s.push({
          ...pn(C, [f]),
          label: `${nn(C.type, C.nfsVersion)} (${f.name})`,
        });
      }
    }
  }
  const r = 1 + s.length;
  const h = o.width + Gt * 2;
  const l = ge + (o.height + en / 2) * r + Gt * 2 + ge;
  return {
    label: e,
    storageBox: o,
    additionalBoxes: s,
    width: h,
    height: l,
  };
}
function Jn(e, t, n, a) {
  const o = co[t.storageType];
  F(e, n, a, t.width, t.height, o, {
    shadow: true,
  });
  d(e, t.label, n + Gt, a + 6, i.heading, o.text);
  const s = `FTT: ${t.ftt}  |  ${t.raidType}`;
  d(e, s, n + Gt, a + 24, i.body, o.text);
  const r = t.capacityTB > 0 ? `Capacity: ${t.capacityTB} TB` : "Capacity: N/A";
  d(e, r, n + Gt, a + 40, i.body, o.text);
}
function uo(e, t, n, a) {
  F(e, n, a, t.width, t.height, y.domain, {
    shadow: true,
  });
  d(e, t.label, n + Gt, a + 4, i.heading, y.domain.text);
  const o = n + Gt;
  let s = a + ge + Gt;
  Jn(e, t.storageBox, o, s);
  const r = s + t.storageBox.height + 6;
  d(e, t.storageBox.hostSummary, o, r, i.small, y.label);
  s = r + ge;
  for (const h of t.additionalBoxes) {
    Jn(e, h, o, s);
    s += h.height + en / 2;
  }
}
const mo = async (e, t) => {
  const n = qn(
    e.managementDomain.architecture === "consolidated"
      ? "Consolidated Domain (Management + Workload)"
      : "Management Domain",
    e.managementDomain.storageType,
    e.managementDomain.clusters,
  );
  const a = e.workloadDomains.map((T) => qn(`WD: ${T.name}`, T.storageType, T.clusters));
  const o = [n, ...a];
  const s = o.reduce((T, j) => T + j.width, 0) + (o.length - 1) * en;
  const r = Math.max(...o.map((T) => T.height));
  const h = s + Kt * 2;
  const l = r + ge + Kt * 2;
  const p = h + Kt * 2;
  const f = l + Kt * 2;
  const u = (t == null ? undefined : t.width) ?? Math.max(p, 500);
  const C = (t == null ? undefined : t.height) ?? Math.max(f, 250);
  const x = (t == null ? undefined : t.pixelRatio) ?? 2;
  const { canvas: G, ctx: L } = Ft(u, C, x);
  L.fillStyle = (t == null ? undefined : t.backgroundColor) ?? y.background;
  L.fillRect(0, 0, u, C);
  const w = Math.max((u - h) / 2, 10);
  const H = 10;
  F(L, w, H, h, l, y.privateCloud, {
    shadow: true,
    lineWidth: 2,
  });
  d(L, "Storage Architecture", w + Kt, H + 4, i.title, y.privateCloud.text);
  let Y = w + Kt;
  const V = H + ge + Kt;
  for (const T of o) {
    uo(L, T, Y, V);
    Y += T.width + en;
  }
  const S = await St(G);
  const B = new Set([
    e.managementDomain.storageType.type,
    ...e.workloadDomains.map((T) => T.storageType.type),
    ...e.managementDomain.clusters.flatMap((T) => (T.additionalStorage || []).map((j) => j.type)),
    ...e.workloadDomains.flatMap((T) => T.clusters.flatMap((j) => (j.additionalStorage || []).map((X) => X.type))),
  ]);
  return {
    imageData: S,
    width: u,
    height: C,
    type: "storage-architecture",
    title: "Storage Architecture",
    description: `Storage architecture showing ${o.length} domain(s) using ${Array.from(B)
      .map((T) => nn(T))
      .join(", ")}.`,
  };
};
const Zt = N.padding;
const Re = N.innerPadding;
const Xe = N.gap;
const Cn = N.labelHeight;
const go = {
  ha: {
    fill: "#E8F5E9",
    stroke: "#2E7D32",
    text: "#1B5E20",
  },
  simple: {
    fill: "#E3F2FD",
    stroke: "#1565C0",
    text: "#0D47A1",
  },
  exclude: {
    fill: "#F5F5F5",
    stroke: "#BDBDBD",
    text: "#9E9E9E",
  },
};
function fo(e) {
  switch (e) {
    case "ha":
      return "HA";
    case "simple":
      return "Simple";
    case "exclude":
      return "Excluded";
  }
}
const xn = 180;
const Tn = 56;
const Ee = 3;
const ya = {
  vcfOperations: "VCF Operations",
  vcfOperationsCollector: "Ops Collector",
  vcfAutomation: "VCF Automation",
  vcfOperationsForLogs: "Ops for Logs",
  vcfOperationsForNetworks: "Ops for Networks",
  vcfOperationsForNetworksCollector: "Ops Net Collector",
  identityBroker: "Identity Broker",
  vcfOperationsFleetManager: "Fleet Manager",
  vcfManagementServices: "VCF Mgmt Services",
  licenseServer: "License Server",
};
function wo(e, t) {
  return {
    label: e,
    mode: t.mode,
    sizing: t.sizing,
    nodeCount: t.mode === "ha" ? t.nodeCount : undefined,
    width: xn,
    height: Tn,
  };
}
function po(e, t, n, a) {
  const o = go[t.mode];
  F(e, n, a, t.width, t.height, o, {
    shadow: true,
  });
  d(e, t.label, n + Re, a + 6, i.label, o.text);
  const s = t.sizing ? ` | ${t.sizing.charAt(0).toUpperCase() + t.sizing.slice(1)}` : "";
  const r = `${fo(t.mode)}${s}`;
  d(e, r, n + Re, a + 22, i.body, o.text);
  if (t.nodeCount != null && t.nodeCount > 0) {
    d(e, `${t.nodeCount} nodes`, n + Re, a + 36, i.small, o.text);
  }
}
const Co = async (e, t) => {
  const n = e.managementDomain.operationsAndAutomation;
  const a = e.version ?? "";
  const o = Ra(a);
  const s = n;
  const r = ba(a).map(($) => {
    const st = s[$] ?? {
      mode: o ? "simple" : "exclude",
    };
    const nt = ya[$] ?? $;
    return wo(nt, st);
  });
  const h = Math.ceil(r.length / Ee);
  const l = Ee * xn + (Ee - 1) * Xe;
  const p = h * Tn + (h - 1) * Xe;
  const f = Cn + 4;
  const u = l + Zt * 2;
  const C = Cn + p + f + Zt * 2 + Re;
  const x = u + Zt * 2;
  const G = C + Zt * 2;
  const L = (t == null ? undefined : t.width) ?? Math.max(x, 500);
  const w = (t == null ? undefined : t.height) ?? Math.max(G, 250);
  const H = (t == null ? undefined : t.pixelRatio) ?? 2;
  const { canvas: Y, ctx: V } = Ft(L, w, H);
  V.fillStyle = (t == null ? undefined : t.backgroundColor) ?? y.background;
  V.fillRect(0, 0, L, w);
  const S = Math.max((L - u) / 2, 10);
  const B = 10;
  F(V, S, B, u, C, y.privateCloud, {
    shadow: true,
    lineWidth: 2,
  });
  d(V, "Operations & Automation", S + Zt, B + 4, i.title, y.privateCloud.text);
  const T = S + Zt;
  const j = B + Cn + Zt;
  for (let $ = 0; $ < r.length; $++) {
    const st = $ % Ee;
    const nt = Math.floor($ / Ee);
    const q = T + st * (xn + Xe);
    const E = j + nt * (Tn + Xe);
    po(V, r[$], q, E);
  }
  const X = j + p + Re;
  const v = n.deploymentModel.replace("deploy-", "").toUpperCase();
  const et = n.overridePerComponent ? "Per-Component" : "Global";
  d(V, `Deployment Model: ${v}  |  Override: ${et}`, T, X, i.body, y.label);
  const ut = await St(Y);
  const K = r.filter(($) => $.mode === "ha").length;
  const M = r.filter(($) => $.mode === "exclude").length;
  return {
    imageData: ut,
    width: L,
    height: w,
    type: "operations-map",
    title: "Operations & Automation Map",
    description: `Operations map with ${r.length} components: ${K} HA, ${r.length - K - M} simple, ${M} excluded.`,
  };
};
const Qt = N.padding;
const Nt = N.innerPadding;
const Le = N.gap;
const an = N.labelHeight;
const va = 190;
const Nn = 68;
const ta = 4;
function bo(e) {
  const t = e.hostSpec;
  const n = `${t.cpuSockets}x${t.coresPerSocket} cores`;
  const a = t.ramGB >= 1024 ? `${(t.ramGB / 1024).toFixed(t.ramGB % 1024 === 0 ? 0 : 1)} TB` : `${t.ramGB} GB`;
  const o = `${t.nicSpeedGbps} Gbps NIC`;
  return {
    name: e.name,
    hostCount: e.hostCount,
    cpuLabel: n,
    ramLabel: a,
    nicLabel: o,
    haEnabled: e.haEnabled,
    drsEnabled: e.drsEnabled,
    width: va,
    height: Nn,
  };
}
function ea(e, t) {
  const n = t.map(bo);
  const a = n.slice(0, ta);
  const o = n.length > ta;
  const r = a.length * va + (a.length - 1) * Le + (o ? Le + 30 : 0) + Nt * 2;
  const h = Math.max(r, 220);
  const l = an + Nn + Nt * 2;
  return {
    label: e,
    clusters: a,
    showEllipsis: o,
    width: h,
    height: l,
  };
}
function na(e, t, n, a, o) {
  e.font = i.small;
  const r = e.measureText(t).width + 8;
  const h = 14;
  e.fillStyle = o;
  e.beginPath();
  e.roundRect(n, a, r, h, 3);
  e.fill();
  e.fillStyle = "#FFFFFF";
  e.textBaseline = "top";
  e.fillText(t, n + 4, a + 2);
  return r;
}
function yo(e, t, n, a) {
  F(e, n, a, t.width, t.height, y.cluster);
  d(e, t.name, n + Nt, a + 4, i.label, y.cluster.text);
  let o = n + Nt;
  const s = a + 20;
  const r = `${t.hostCount} hosts`;
  d(e, r, o, s, i.small, y.cluster.text);
  o += e.measureText(r).width + 8;
  if (t.haEnabled) {
    const l = na(e, "HA", o, s - 1, "#2E7D32");
    o += l + 4;
  }
  if (t.drsEnabled) {
    na(e, "DRS", o, s - 1, "#1565C0");
  }
  const h = `${t.cpuLabel}  |  ${t.ramLabel}`;
  d(e, h, n + Nt, a + 37, i.small, y.cluster.text);
  d(e, t.nicLabel, n + Nt, a + 51, i.small, y.cluster.text);
}
function vo(e, t, n, a) {
  F(e, n, a, t.width, t.height, y.domain, {
    shadow: true,
  });
  d(e, t.label, n + Nt, a + 4, i.heading, y.domain.text);
  let o = n + Nt;
  const s = a + an + Nt;
  for (const r of t.clusters) {
    yo(e, r, o, s);
    o += r.width + Le;
  }
  if (t.showEllipsis) {
    Ne(e, o, s, 30, Nn);
  }
}
const Ao = async (e, t) => {
  const n =
    e.managementDomain.architecture === "consolidated"
      ? "Consolidated Domain (Management + Workload)"
      : "Management Domain";
  const a = ea(n, e.managementDomain.clusters);
  const o = e.workloadDomains.map((X) => ea(`WD: ${X.name}`, X.clusters));
  const s = [a, ...o];
  const r = Math.max(...s.map((X) => X.width));
  const h = s.reduce((X, v) => X + v.height, 0) + (s.length - 1) * Le;
  const l = r + Qt * 2;
  const p = an + h + Qt * 2;
  const f = l + Qt * 2;
  const u = p + Qt * 2;
  const C = (t == null ? undefined : t.width) ?? Math.max(f, 500);
  const x = (t == null ? undefined : t.height) ?? Math.max(u, 250);
  const G = (t == null ? undefined : t.pixelRatio) ?? 2;
  const { canvas: L, ctx: w } = Ft(C, x, G);
  w.fillStyle = (t == null ? undefined : t.backgroundColor) ?? y.background;
  w.fillRect(0, 0, C, x);
  const H = Math.max((C - l) / 2, 10);
  const Y = 10;
  F(w, H, Y, l, p, y.privateCloud, {
    shadow: true,
    lineWidth: 2,
  });
  d(w, "Compute Architecture", H + Qt, Y + 4, i.title, y.privateCloud.text);
  let V = Y + an + Qt;
  const S = H + Qt;
  for (const X of s) {
    vo(w, X, S, V);
    V += X.height + Le;
  }
  const B = await St(L);
  const T = [...e.managementDomain.clusters, ...e.workloadDomains.flatMap((X) => X.clusters)].reduce(
    (X, v) => X + v.hostCount,
    0,
  );
  const j = e.managementDomain.clusters.length + e.workloadDomains.reduce((X, v) => X + v.clusters.length, 0);
  return {
    imageData: B,
    width: C,
    height: x,
    type: "compute-architecture",
    title: "Compute Architecture",
    description: `Compute architecture with ${j} cluster(s) across ${s.length} domain(s), totaling ${T} hosts.`,
  };
};
const Dt = N.padding;
const fe = N.innerPadding;
const pt = N.gap;
const aa = N.labelHeight;
const Xt = {
  domain: {
    fill: "#E8EAF0",
    stroke: "#1A237E",
    text: "#1A237E",
  },
  component: {
    fill: "#FFFFFF",
    stroke: "#90CAF9",
    text: "#1A237E",
  },
  cluster: {
    fill: "#1A237E",
    stroke: "#3949AB",
    text: "#FFFFFF",
  },
  network: {
    fill: "#FFF3E0",
    stroke: "#E65100",
    text: "#BF360C",
  },
  storage: {
    fill: "#E8F5E9",
    stroke: "#2E7D32",
    text: "#1B5E20",
  },
};
const ee = 140;
const Te = 44;
const ne = 120;
const Ke = 50;
const Mn = 100;
const Aa = 30;
function oa(e, t, n, a, o, s) {
  F(e, a, o, ee, Te, s, {
    shadow: true,
  });
  d(e, t, a + fe, o + 6, i.label, s.text);
  d(e, n, a + fe, o + 24, i.small, s.text);
}
function Fo(e, t, n, a, o) {
  F(e, a, o, ne, Ke, Xt.cluster, {
    shadow: true,
  });
  d(e, t, a + fe, o + 8, i.label, Xt.cluster.text);
  d(e, `${n} hosts`, a + fe, o + 28, i.small, "#B0BEC5");
}
function So(e, t, n, a) {
  F(e, n, a, Mn, Aa, Xt.network);
  d(e, t, n + 8, a + 8, i.small, Xt.network.text);
}
const Eo = async (e, t) => {
  const n = e.managementDomain;
  const a = n.clusters;
  const o = n.architecture === "consolidated" ? "Consolidated" : "Standard";
  const s = n.operationsAndAutomation;
  const r = ba(e.version ?? "").map((R) => {
    var W;
    return {
      label: ya[R] ?? R,
      subtitle: ((W = s == null ? undefined : s[R]) == null ? undefined : W.mode) === "ha" ? "HA" : "Management",
    };
  });
  const h = [
    {
      label: "SDDC Manager",
      subtitle: "Lifecycle Mgmt",
    },
    {
      label: "vCenter Server",
      subtitle: "Compute Mgmt",
    },
    {
      label: "NSX Manager",
      subtitle: "Network Mgmt",
    },
    ...r,
  ];
  const l = 4;
  const p = [];
  for (let R = 0; R < h.length; R += l) {
    p.push(h.slice(R, R + l));
  }
  const f = ["Management", "vMotion", "vSAN", "Host TEP"];
  const u = Math.min(h.length, l);
  const C = u * ee + (u - 1) * pt;
  const x = a.length * ne + (a.length - 1) * pt;
  const G = f.length * Mn + (f.length - 1) * (pt - 4);
  const L = a.length * ee + (a.length - 1) * pt;
  const w = Math.max(C, x, G, L) + fe * 2;
  const H = pt + 4;
  const Y = p.length * Te + (p.length - 1) * (pt - 4);
  const V = aa + Y + H + Ke + H + Te + H + Aa + fe;
  const S = w + Dt * 2;
  const B = V + Dt * 2;
  const T = S + Dt * 2;
  const j = B + Dt * 2;
  const X = (t == null ? undefined : t.width) ?? Math.max(T, 580);
  const v = (t == null ? undefined : t.height) ?? Math.max(j, 340);
  const et = (t == null ? undefined : t.pixelRatio) ?? 2;
  const { canvas: ut, ctx: K } = Ft(X, v, et);
  K.fillStyle = (t == null ? undefined : t.backgroundColor) ?? y.background;
  K.fillRect(0, 0, X, v);
  const M = Math.max((X - S) / 2, 10);
  const $ = 10;
  F(K, M, $, S, B, Xt.domain, {
    shadow: true,
    lineWidth: 2,
  });
  d(K, `Management Domain (${o})`, M + Dt, $ + 4, i.title, Xt.domain.text);
  const st = $ + aa + Dt;
  for (let R = 0; R < p.length; R++) {
    const W = p[R];
    const J = W.length * ee + (W.length - 1) * pt;
    const at = M + Dt + (w - J) / 2;
    const Z = st + R * (Te + (pt - 4));
    for (let Q = 0; Q < W.length; Q++) {
      const lt = at + Q * (ee + pt);
      oa(K, W[Q].label, W[Q].subtitle, lt, Z, Xt.component);
    }
  }
  const nt = st + Y + H;
  const q = M + Dt + (w - x) / 2;
  for (let R = 0; R < a.length; R++) {
    const W = q + R * (ne + pt);
    const J = a[R].hostCount ?? 4;
    Fo(K, a[R].name || `Cluster ${R + 1}`, J, W, nt);
  }
  if (a.length > 0) {
    const R = st + Y;
    const W = M + Dt + w / 2;
    for (let J = 0; J < a.length; J++) {
      const at = q + J * (ne + pt) + ne / 2;
      ft(K, W, R, at, nt, "#90CAF9", true);
    }
  }
  const E = nt + Ke + H;
  const P = n.storageType.type.startsWith("vsan")
    ? n.storageType.type === "vsan-esa"
      ? "vSAN ESA"
      : "vSAN OSA"
    : n.storageType.type.toUpperCase();
  const z = M + Dt + (w - L) / 2;
  for (let R = 0; R < a.length; R++) {
    const W = z + R * (ee + pt);
    oa(K, "Storage", P.trim(), W, E, Xt.storage);
    const J = q + R * (ne + pt) + ne / 2;
    const at = nt + Ke;
    const Z = W + ee / 2;
    ft(K, J, at, Z, E, "#2E7D32", true);
  }
  const rt = E + Te + H;
  const _ = M + Dt + (w - G) / 2;
  for (let R = 0; R < f.length; R++) {
    const W = _ + R * (Mn + pt - 4);
    So(K, f[R], W, rt);
  }
  const ct = await St(ut);
  const mt = a.reduce((R, W) => R + (W.hostCount ?? 4), 0);
  return {
    imageData: ct,
    width: X,
    height: v,
    type: "management-domain",
    title: "Management Domain Architecture",
    description: `${o} management domain with ${a.length} cluster(s), ${mt} hosts, ${P.trim()} storage.`,
  };
};
const ce = N.padding;
const qt = N.gap;
const sa = {
  fill: "#F3E5F5",
  stroke: "#7B1FA2",
  text: "#4A148C",
};
const Ge = {
  fill: "#E0F2F1",
  stroke: "#00695C",
  text: "#004D40",
};
const ra = {
  fill: "#E3F2FD",
  stroke: "#1565C0",
  text: "#0D47A1",
};
const ca = {
  fill: "#FFF3E0",
  stroke: "#E65100",
  text: "#BF360C",
};
const la = {
  fill: "#FAFAFA",
  stroke: "#9E9E9E",
  text: "#616161",
};
const Rt = 140;
const Jt = 45;
const Bt = 120;
const It = 35;
const le = 100;
const ke = 28;
const bn = 70;
function De(e, t, n, a, o, s, r = false) {
  e.save();
  e.strokeStyle = s;
  e.lineWidth = 1.2;
  if (r) {
    e.setLineDash([4, 3]);
  }
  e.beginPath();
  e.moveTo(t, n);
  e.lineTo(a, o);
  e.stroke();
  e.restore();
}
function te(e, t, n, a, o, s) {
  e.save();
  e.font = o;
  e.fillStyle = s;
  e.textAlign = "center";
  e.textBaseline = "middle";
  e.fillText(t, n, a);
  e.restore();
}
const ko = async (e, t) => {
  var v;
  var et;
  var ut;
  var K;
  var M;
  var $;
  var st;
  var nt;
  var q;
  const n = (v = e.enterpriseConfig) == null ? undefined : v.multiRackNetwork;
  const a = (n == null ? undefined : n.topology) === "core-agg-access";
  const o = ((et = n == null ? undefined : n.spineConfig) == null ? undefined : et.switches) ?? [];
  const s = Math.max(o.length, 2);
  const r = [];
  const h = (ut = e.enterpriseConfig) == null ? undefined : ut.availabilityZones;
  if (h != null && h.enabled && h.zones) {
    for (const E of h.zones) {
      if (E.racks) {
        for (const P of E.racks) {
          r.push({
            name: P.name,
            tor1: ((K = P.switchConfig) == null ? undefined : K.tor1) || `${P.name}-tor1`,
            tor2: ((M = P.switchConfig) == null ? undefined : M.tor2) || `${P.name}-tor2`,
            hostCount: P.hostCount,
          });
        }
      }
    }
  }
  if (r.length === 0) {
    const E = ($ = e.enterpriseConfig) == null ? undefined : $.stretchedCluster;
    if (E != null && E.enabled) {
      for (const P of [E.preferredSite, E.secondarySite].filter(Boolean)) {
        if ((st = P == null ? undefined : P.rackInfo) != null && st.length) {
          for (const z of P.rackInfo) {
            r.push({
              name: z.name,
              tor1: ((nt = z.switchConfig) == null ? undefined : nt.tor1) || `${z.name}-tor1`,
              tor2: ((q = z.switchConfig) == null ? undefined : q.tor2) || `${z.name}-tor2`,
              hostCount: z.hostCount,
            });
          }
        }
      }
    }
  }
  if (r.length === 0) {
    let E = 0;
    e.managementDomain.clusters.forEach((_) => {
      E += _.hostCount;
    });
    e.workloadDomains.forEach((_) => {
      _.clusters.forEach((ct) => {
        E += ct.hostCount;
      });
    });
    const z = Math.max(n ? 2 : 1, Math.ceil(E / 12));
    const rt = Math.ceil(E / z);
    for (let _ = 0; _ < z; _++) {
      const ct = Math.min(rt, E - _ * rt);
      if (!(ct <= 0)) {
        r.push({
          name: `Rack ${_ + 1}`,
          tor1: `rack${_ + 1}-tor1`,
          tor2: `rack${_ + 1}-tor2`,
          hostCount: ct,
        });
      }
    }
  }
  if (r.length === 0) {
    r.push({
      name: "Rack 1",
      tor1: "tor1-a",
      tor2: "tor1-b",
      hostCount: 4,
    });
    r.push({
      name: "Rack 2",
      tor1: "tor2-a",
      tor2: "tor2-b",
      hostCount: 4,
    });
  }
  const l = Math.max(Bt * 2 + qt, 280);
  const p = r.length * l + (r.length - 1) * qt * 2;
  const f = s * Rt + (s - 1) * qt * 2;
  const u = Math.max(p, f);
  const C = (t == null ? undefined : t.width) ?? Math.max(u + ce * 4, 600);
  const x = (t == null ? undefined : t.height) ?? (a ? 500 : 420);
  const G = (t == null ? undefined : t.pixelRatio) ?? 2;
  const { canvas: L, ctx: w, cssWidth: H, cssHeight: Y } = Ft(C, x, G);
  w.fillStyle = (t == null ? undefined : t.backgroundColor) ?? y.background;
  w.fillRect(0, 0, C, x);
  const V =
    (n == null ? undefined : n.topology) === "core-agg-access"
      ? "Core/Aggregation/Access Topology"
      : (n == null ? undefined : n.topology) === "l3-leaf-spine"
        ? "Pure L3 Leaf-Spine Topology"
        : "L2 over L3 (VXLAN) Leaf-Spine Topology";
  d(w, V, ce, ce, i.title, y.label);
  let S = ce + 35;
  if (a) {
    const E = C / 2 - Rt / 2;
    F(w, E, S, Rt, Jt, ca, {
      shadow: true,
    });
    te(w, "Core Router", E + Rt / 2, S + Jt / 2, i.label, ca.text);
    S += Jt + bn / 2;
  }
  d(w, a ? "Aggregation" : "Spine Tier", ce, S - 5, i.small, y.label);
  const B = C / 2 - f / 2;
  const T = [];
  for (let E = 0; E < s; E++) {
    const P = o[E];
    const z = B + E * (Rt + qt * 2);
    F(w, z, S, Rt, Jt, sa, {
      shadow: true,
    });
    const rt = (P == null ? undefined : P.name) || `Spine ${E + 1}`;
    const _ = P != null && P.asn ? ` (AS${P.asn})` : "";
    te(w, rt + _, z + Rt / 2, S + Jt / 2, i.label, sa.text);
    T.push({
      cx: z + Rt / 2,
      bottom: S + Jt,
    });
    if (a) {
      De(w, C / 2, S - bn / 2, z + Rt / 2, S, "#E65100");
    }
  }
  S += Jt + bn;
  d(w, a ? "Access" : "Leaf Tier", ce, S - 5, i.small, y.label);
  const j = C / 2 - p / 2;
  r.forEach((E, P) => {
    const z = j + P * (l + qt * 2);
    const rt = S - 10;
    const _ = Math.min(E.hostCount, 3);
    const ct = It + 30 + _ * (ke + 6) + 15;
    F(w, z - 5, rt, l + 10, ct, la);
    d(w, E.name, z, rt + 5, i.small, la.text);
    const mt = rt + 25;
    const R = z + l / 2 - Bt - qt / 2;
    const W = z + l / 2 + qt / 2;
    F(w, R, mt, Bt, It, Ge, {
      shadow: true,
    });
    te(w, E.tor1, R + Bt / 2, mt + It / 2, i.small, Ge.text);
    F(w, W, mt, Bt, It, Ge, {
      shadow: true,
    });
    te(w, E.tor2, W + Bt / 2, mt + It / 2, i.small, Ge.text);
    const J = R + Bt / 2;
    const at = W + Bt / 2;
    for (const dt of T) {
      De(w, dt.cx, dt.bottom, J, mt, "#7B1FA2", true);
      De(w, dt.cx, dt.bottom, at, mt, "#7B1FA2", true);
    }
    const Z = mt + It + 20;
    const Q = Math.min(_, 3) * (le + 6);
    const lt = z + (l - Q) / 2;
    for (let dt = 0; dt < _; dt++) {
      const Et = lt + dt * (le + 6);
      const Mt = Z + dt * (ke + 6);
      F(w, Et, Mt, le, ke, ra);
      te(w, `Host ${dt + 1}`, Et + le / 2, Mt + ke / 2, i.small, ra.text);
      De(w, Et + le / 2, Mt, J, mt + It, "#1565C0");
      De(w, Et + le / 2, Mt, at, mt + It, "#1565C0");
    }
    if (E.hostCount > 3) {
      te(w, `+${E.hostCount - 3} more`, z + l / 2, Z + _ * (ke + 6), i.small, "#999");
    }
  });
  if (n != null && n.routingProtocol) {
    const E = `Routing: ${n.routingProtocol.toUpperCase()}`;
    te(w, E, C / 2, x - 15, i.small, "#666");
  }
  return {
    imageData: await St(L),
    width: H,
    height: Y,
    type: "fabric-topology",
    title: "Fabric Topology",
    description: `Physical network fabric showing ${s} spine switches, ${r.length} racks with leaf/ToR switches and hosts`,
  };
};
const wt = N.padding;
const ae = N.innerPadding;
const Ct = N.gap;
const on = N.labelHeight;
const ia = {
  fill: "#F7F8FB",
  stroke: "#283593",
  text: "#1A237E",
};
const yn = {
  vcenter: {
    fill: "#FFFFFF",
    stroke: "#90CAF9",
    text: "#1A237E",
  },
  nsx: {
    fill: "#FFFFFF",
    stroke: "#CE93D8",
    text: "#4A148C",
  },
  edge: {
    fill: "#FFF3E0",
    stroke: "#EF6C00",
    text: "#BF360C",
  },
};
const ha = {
  fill: "#1A237E",
  stroke: "#3949AB",
  text: "#FFFFFF",
};
const he = 156;
const sn = 48;
const de = 148;
const Ln = 58;
const Do = 4;
function $o(e, t) {
  return (e == null ? undefined : e.storageType) ?? t;
}
function xo(e) {
  switch (e.type) {
    case "vsan-esa":
      return "vSAN ESA";
    case "vsan-osa":
      return "vSAN OSA";
    default:
      return e.type.toUpperCase();
  }
}
function Fa(e, t) {
  return (e == null ? undefined : e.trim()) || t;
}
function To(e) {
  var n;
  var a;
  var o;
  var s;
  var r;
  const t =
    (o =
      (a = (n = e == null ? undefined : e.applianceIPs) == null ? undefined : n.nsxManager) == null
        ? undefined
        : a.nodes) == null
      ? undefined
      : o
          .map((h) => {
            var l;
            if ((l = h.hostname) == null) {
              return undefined;
            } else {
              return l.trim();
            }
          })
          .filter((h) => !!h);
  if (t && t.length > 1) {
    return `${t[0]} +${t.length - 1} more`;
  } else if (t && t.length === 1) {
    return t[0];
  } else {
    return Fa(
      (r = (s = e == null ? undefined : e.applianceIPs) == null ? undefined : s.nsxManager) == null ? undefined : r.vip,
      "NSX Manager cluster",
    );
  }
}
function Mo(e) {
  var a;
  const t = ((a = e == null ? undefined : e.nsxAdvanced) == null ? undefined : a.edgeClusters) ?? [];
  if (t.length === 0) {
    return null;
  }
  if (t.length === 1) {
    const o = t[0];
    return `${o.name} • ${o.memberCount} nodes`;
  }
  const n = t.reduce((o, s) => o + s.memberCount, 0);
  return `${t.length} clusters • ${n} nodes`;
}
function Ro(e) {
  if (!e || e.clusters.length === 0) {
    return [
      {
        name: "Cluster TBD",
        hostLabel: "0 hosts",
        storageLabel: "Storage TBD",
      },
    ];
  } else {
    return e.clusters.map((t) => ({
      name: t.name || "Cluster TBD",
      hostLabel: `${t.hostCount ?? 0} hosts`,
      storageLabel: xo($o(t, e.storageType)),
    }));
  }
}
function vn(e, t) {
  var C;
  var x;
  const n = Ro(e);
  const a = [
    {
      label: "vCenter Server",
      subtitle: Fa(
        (x = (C = e == null ? undefined : e.applianceIPs) == null ? undefined : C.vCenterServer) == null
          ? undefined
          : x.hostname,
        "vCenter hostname TBD",
      ),
      style: yn.vcenter,
    },
    {
      label: "NSX Manager",
      subtitle: To(e),
      style: yn.nsx,
    },
  ];
  const o = Mo(e);
  if (o) {
    a.push({
      label: "Edge Cluster",
      subtitle: o,
      style: yn.edge,
    });
  }
  const s = Math.min(Do, Math.max(n.length, 1));
  const r = Math.max(1, Math.ceil(n.length / s));
  const h = a.length * he + (a.length - 1) * Ct;
  const l = s * de + (s - 1) * Ct;
  const p = Math.max(h, l, 440) + ae * 2;
  const f = r * Ln + (r - 1) * Ct;
  const u = on + sn + Ct + f + ae * 2;
  return {
    id: (e == null ? undefined : e.id) ?? t ?? "missing-workload-domain",
    title: (e == null ? undefined : e.name) ?? `Workload Domain (${t ?? "Unavailable"})`,
    appliances: a,
    clusters: n,
    width: p + wt * 2,
    height: u + wt * 2,
    clusterCols: s,
    clusterRows: r,
  };
}
function Wo(e, t, n, a) {
  F(e, n, a, he, sn, t.style, {
    shadow: true,
  });
  d(e, t.label, n + ae, a + 6, i.label, t.style.text);
  d(e, t.subtitle, n + ae, a + 24, i.small, t.style.text);
}
function No(e, t, n, a) {
  F(e, n, a, de, Ln, ha, {
    shadow: true,
  });
  d(e, t.name, n + ae, a + 8, i.label, ha.text);
  d(e, t.hostLabel, n + ae, a + 28, i.small, "#CFD8DC");
  d(e, t.storageLabel, n + ae, a + 42, i.small, "#CFD8DC");
}
function Lo(e, t, n, a) {
  F(e, n, a, t.width, t.height, ia, {
    shadow: true,
    lineWidth: 2,
  });
  d(e, t.title, n + wt, a + 4, i.title, ia.text);
  const o = t.appliances.length * he + (t.appliances.length - 1) * Ct;
  const s = n + wt + (t.width - wt * 2 - o) / 2;
  const r = a + on + wt;
  t.appliances.forEach((u, C) => {
    Wo(e, u, s + C * (he + Ct), r);
  });
  const h = t.clusterCols * de + (t.clusterCols - 1) * Ct;
  const l = n + wt + (t.width - wt * 2 - h) / 2;
  const p = r + sn + Ct;
  t.clusters.forEach((u, C) => {
    const x = C % t.clusterCols;
    const G = Math.floor(C / t.clusterCols);
    const L = l + x * (de + Ct);
    const w = p + G * (Ln + Ct);
    No(e, u, L, w);
  });
  const f = Math.min(t.clusterCols, t.clusters.length);
  for (let u = 0; u < t.appliances.length && f > 0; u++) {
    const C = Math.min(f - 1, Math.round((u / Math.max(t.appliances.length - 1, 1)) * (f - 1)));
    const x = s + u * (he + Ct) + he / 2;
    const G = r + sn;
    const L = l + C * (de + Ct) + de / 2;
    ft(e, x, G, L, p, "#7986CB", true);
  }
}
const Po = async (e, t) => {
  const n = t != null && t.workloadDomainId ? e.workloadDomains.find((v) => v.id === t.workloadDomainId) : undefined;
  const a =
    t != null && t.workloadDomainId
      ? [vn(n, t.workloadDomainId)]
      : e.workloadDomains.length > 0
        ? e.workloadDomains.map((v) => vn(v))
        : [vn(undefined)];
  const o = Math.max(...a.map((v) => v.width));
  const s = a.reduce((v, et) => v + et.height, 0) + (a.length - 1) * Ct;
  const r = o + wt * 2;
  const h = on + s + wt * 2;
  const l = r + wt * 2;
  const p = h + wt * 2;
  const f = (t == null ? undefined : t.width) ?? Math.max(l, 620);
  const u = (t == null ? undefined : t.height) ?? Math.max(p, 280);
  const C = (t == null ? undefined : t.pixelRatio) ?? 2;
  const { canvas: x, ctx: G, cssWidth: L, cssHeight: w } = Ft(f, u, C);
  G.fillStyle = (t == null ? undefined : t.backgroundColor) ?? y.background;
  G.fillRect(0, 0, f, u);
  const H = Math.max((f - r) / 2, 10);
  const Y = 10;
  F(G, H, Y, r, h, y.privateCloud, {
    shadow: true,
    lineWidth: 2,
  });
  d(G, "Workload Domain Architecture", H + wt, Y + 4, i.title, y.privateCloud.text);
  let V = Y + on + wt;
  for (const v of a) {
    const et = H + wt + (o - v.width) / 2;
    Lo(G, v, et, V);
    V += v.height + Ct;
  }
  const S = await St(x);
  if (t != null && t.workloadDomainId && !n) {
    return {
      imageData: S,
      width: L,
      height: w,
      type: "workload-domain",
      title: `Workload Domain Architecture - ${t.workloadDomainId}`,
      description: `Placeholder workload domain diagram for missing domain ${t.workloadDomainId}; no clusters or hosts available.`,
    };
  }
  const B = t != null && t.workloadDomainId && n ? [n] : e.workloadDomains;
  const T = B.length;
  const j = B.reduce((v, et) => v + et.clusters.reduce((ut, K) => ut + (K.hostCount ?? 0), 0), 0);
  const X = B.reduce((v, et) => v + et.clusters.length, 0);
  return {
    imageData: S,
    width: L,
    height: w,
    type: "workload-domain",
    title: n ? `Workload Domain Architecture - ${n.name}` : "Workload Domain Architecture",
    description: n
      ? `${n.name} workload domain with ${n.clusters.length} cluster(s) and ${j} hosts.`
      : `Workload domain architecture with ${T} domain(s), ${X} cluster(s), and ${j} hosts.`,
  };
};
const ie = N.padding;
const We = N.innerPadding;
const Ye = N.gap;
const da = N.labelHeight;
const ua = {
  fill: "#FFFFFF",
  stroke: "#263238",
  text: "#1A1A1A",
};
const Ho = {
  fill: "#E3F2FD",
  stroke: "#1565C0",
  text: "#0D47A1",
};
const _o = {
  fill: "#F1F8E9",
  stroke: "#558B2F",
  text: "#33691E",
};
const Bo = {
  fill: "#E8EAF0",
  stroke: "#1A237E",
  text: "#1A237E",
};
const Io = {
  fill: "#FAFAFA",
  stroke: "#78909C",
  text: "#37474F",
};
const Ze = 180;
const Qe = 52;
const qe = 180;
const Rn = 68;
const ma = 18;
function ga(e) {
  return (e == null ? undefined : e.startsWith("9.1")) === true;
}
function fa(e) {
  const t = e.managementDomain.clusters.reduce((a, o) => a + (o.hostCount ?? 0), 0);
  const n = e.workloadDomains.reduce((a, o) => a + o.clusters.reduce((s, r) => s + (r.hostCount ?? 0), 0), 0);
  return t + n;
}
function Oo(e, t) {
  return [
    {
      name: e.name,
      role: "primary",
      hostCount: fa(e),
    },
    ...t.map((n) => ({
      name: n.name,
      role: n.role,
      hostCount: fa(n.design),
    })),
  ];
}
function Xo(e, t, n, a, o, s) {
  F(e, a, o, Ze, Qe, s, {
    shadow: true,
  });
  d(e, t, a + We, o + 7, i.label, s.text);
  d(e, n, a + We, o + 27, i.small, s.text);
}
function Go(e, t, n, a) {
  const o = t.role === "primary" ? Bo : Io;
  F(e, n, a, qe, Rn, o, {
    shadow: true,
  });
  d(e, t.name, n + We, a + 8, i.label, o.text);
  d(e, t.role === "primary" ? "Primary instance" : "Secondary instance", n + We, a + 28, i.small, o.text);
  d(e, `${t.hostCount} hosts`, n + We, a + 44, i.small, o.text);
}
const Yo = async (e, t) => {
  var q;
  const n = Oo(e, (t == null ? undefined : t.instances) ?? []);
  const a = Math.min(3, Math.max(1, n.length));
  const o = Math.ceil(n.length / a);
  const s = a * qe + (a - 1) * Ye;
  const r = o * Rn + (o - 1) * ma;
  const h = Math.max(s, Ze) + ie * 2;
  const l = da + Qe + Ye + r + ie * 2;
  const p = h + ie * 2;
  const f = l + ie * 2;
  const u = (t == null ? undefined : t.width) ?? Math.max(p, 620);
  const C = (t == null ? undefined : t.height) ?? Math.max(f, 280);
  const x = (t == null ? undefined : t.pixelRatio) ?? 2;
  const { canvas: G, ctx: L, cssWidth: w, cssHeight: H } = Ft(u, C, x);
  L.fillStyle = (t == null ? undefined : t.backgroundColor) ?? y.background;
  L.fillRect(0, 0, u, C);
  const Y = Math.max((u - h) / 2, 10);
  const V = 10;
  F(L, Y, V, h, l, ua, {
    shadow: true,
    lineWidth: 2,
  });
  d(L, "Fleet Topology", Y + ie, V + 4, i.title, ua.text);
  const S = (q = e.fleetConfig) == null ? undefined : q.fleetManager;
  const B = ga(e.version) || (S == null ? undefined : S.enabled) === false;
  const T = B ? _o : Ho;
  const j = B ? "Fleet" : "Fleet Manager";
  const X = B
    ? ga(e.version)
      ? "VCF 9.1 logical anchor"
      : "Logical fleet anchor"
    : (S == null ? undefined : S.hostname) || "Fleet Manager hostname TBD";
  const v = Y + (h - Ze) / 2;
  const et = V + da + ie;
  Xo(L, j, X, v, et, T);
  const ut = Y + (h - s) / 2;
  const K = et + Qe + Ye;
  const M = v + Ze / 2;
  const $ = et + Qe;
  n.forEach((E, P) => {
    const z = P % a;
    const rt = Math.floor(P / a);
    const _ = ut + z * (qe + Ye);
    const ct = K + rt * (Rn + ma);
    Go(L, E, _, ct);
    ft(L, M, $, _ + qe / 2, ct, "#607D8B", true);
  });
  const st = await St(G);
  const nt = n.reduce((E, P) => E + P.hostCount, 0);
  return {
    imageData: st,
    width: w,
    height: H,
    type: "fleet-topology",
    title: "Fleet Topology",
    description: `Fleet topology with ${n.length} instance(s), ${nt} hosts, connected to the ${B ? "Fleet logical anchor" : "Fleet Manager appliance"}.`,
  };
};
const Ot = N.padding;
const me = N.innerPadding;
const Vo = N.gap;
const Ve = N.labelHeight;
const wa = {
  fill: "#FFFFFF",
  stroke: "#263238",
  text: "#1A1A1A",
};
const pa = {
  fill: "#F8F9FA",
  stroke: "#333333",
  text: "#333333",
};
const An = {
  fill: "#E8EAF0",
  stroke: "#1A237E",
  text: "#1A237E",
};
const Fn = {
  fill: "#FFF8E1",
  stroke: "#F9A825",
  text: "#6D4C00",
};
const Uo = {
  fill: "#FAFAFA",
  stroke: "#78909C",
  text: "#37474F",
};
const $e = "#607D8B";
const Tt = 200;
const Wt = 84;
const xe = 190;
const Sn = 56;
const En = 120;
const kn = 170;
function jo(e) {
  var t;
  var n;
  return (
    ((n = (t = e.enterpriseConfig) == null ? undefined : t.stretchedCluster) == null ? undefined : n.enabled) === true
  );
}
function zo(e) {
  var t;
  return ((t = e.siteProtection) == null ? undefined : t.enabled) === true;
}
function Ko(e) {
  var n;
  const t = (n = e.siteProtection) == null ? undefined : n.protectionType;
  if (t === "both") {
    return "VMware Live Site Recovery + vSphere Replication";
  } else if (t === "srm") {
    return "VMware Live Site Recovery";
  } else if (t === "vsphere-replication") {
    return "vSphere Replication";
  } else {
    return "Site protection";
  }
}
function Zo(e) {
  var n;
  const t = (n = e.siteProtection) == null ? undefined : n.protectionType;
  if (t === "both") {
    return "VLSR + VR";
  } else if (t === "srm") {
    return "VLSR";
  } else if (t === "vsphere-replication") {
    return "vSphere Replication";
  } else {
    return "Protection";
  }
}
function Ue(e, t, n, a, o, s, r) {
  F(e, t, n, Tt, Wt, a, {
    shadow: true,
  });
  d(e, o, t + me, n + 8, i.label, a.text);
  d(e, s, t + me, n + 28, i.small, a.text);
  if (r) {
    d(e, r, t + me, n + 44, i.small, a.text);
  }
}
function Qo(e, t, n, a) {
  e.save();
  e.fillStyle = a;
  e.beginPath();
  e.moveTo(t, n);
  e.lineTo(t - 8, n - 5);
  e.lineTo(t - 8, n + 5);
  e.closePath();
  e.fill();
  e.restore();
}
function je(e, t, n, a, o, s) {
  e.save();
  e.font = o;
  const r = e.measureText(t).width;
  e.restore();
  d(e, t, n - r / 2, a, o, s);
}
const qo = async (e, t) => {
  var z;
  var rt;
  var _;
  var ct;
  var mt;
  var R;
  const n = jo(e);
  const a = zo(e);
  const o = (z = e.enterpriseConfig) == null ? undefined : z.stretchedCluster;
  const s = e.siteProtection;
  const r = n ? (o == null ? undefined : o.witnessHost) : undefined;
  const h = r ? Sn + Vo * 2 : 0;
  const l = n ? Tt * 2 + En : 0;
  const p = n ? h + Wt : 0;
  const f = n && a ? Ot : 0;
  const u = n ? l + f * 2 : 0;
  const C = n ? p + f * (n && a ? 1 : 0) + (n && a ? Ve : 0) : 0;
  const x = n ? u : Tt;
  const G = n ? C : Wt;
  const L = a ? x + kn + Tt : u;
  const w = Math.max(G, a ? Wt : 0);
  const H = L + Ot * 2;
  const Y = Ve + w + Ot * 2;
  const V = H + Ot * 2 + 20;
  const S = Y + Ot * 2 + 20;
  const B = (t == null ? undefined : t.width) ?? V;
  const T = (t == null ? undefined : t.height) ?? S;
  const j = (t == null ? undefined : t.pixelRatio) ?? 2;
  const { canvas: X, ctx: v, cssWidth: et, cssHeight: ut } = Ft(B, T, j);
  v.fillStyle = (t == null ? undefined : t.backgroundColor) ?? y.background;
  v.fillRect(0, 0, B, T);
  const K = Math.max((B - H) / 2, 10);
  const M = 10;
  F(v, K, M, H, Y, wa, {
    shadow: true,
    lineWidth: 2,
  });
  d(v, "Site Topology", K + Ot, M + 4, i.title, wa.text);
  const $ = K + Ot;
  const st = M + Ve + Ot;
  let nt = $;
  let q = st + Wt / 2;
  if (n) {
    let W = $;
    let J = st + (w - G) / 2;
    if (a) {
      F(v, W, J, u, C, pa, {
        lineWidth: 1,
      });
      d(v, "Metro site (stretched)", W + me, J + 4, i.heading, pa.text);
      W += f;
      J += Ve;
    }
    const at = J + h;
    const Z = o == null ? undefined : o.preferredSite;
    const Q = o == null ? undefined : o.secondarySite;
    const lt = o == null ? undefined : o.networkLatency;
    Ue(
      v,
      W,
      at,
      An,
      (Z == null ? undefined : Z.name) || "Preferred Site",
      `Preferred site${Z != null && Z.location ? ` · ${Z.location}` : ""}`,
      typeof (Z == null ? undefined : Z.hostCount) == "number" ? `${Z.hostCount} hosts` : undefined,
    );
    const dt = W + Tt + En;
    Ue(
      v,
      dt,
      at,
      An,
      (Q == null ? undefined : Q.name) || "Secondary Site",
      `Secondary site${Q != null && Q.location ? ` · ${Q.location}` : ""}`,
      typeof (Q == null ? undefined : Q.hostCount) == "number" ? `${Q.hostCount} hosts` : undefined,
    );
    const Et = at + Wt / 2;
    ft(v, W + Tt, Et, dt, Et, $e);
    const Mt = W + Tt + En / 2;
    const Yt = [];
    if (typeof (lt == null ? undefined : lt.maxDataSiteLatencyMs) == "number") {
      Yt.push(`≤${lt.maxDataSiteLatencyMs} ms RTT`);
    }
    if (typeof (lt == null ? undefined : lt.minBandwidthGbps) == "number") {
      Yt.push(`≥${lt.minBandwidthGbps} Gbps`);
    }
    if (Yt.length > 0) {
      je(v, Yt.join(" · "), Mt, Et + 6, i.small, y.label);
    }
    if (r) {
      const kt = W + (l - xe) / 2;
      const Vt = J;
      F(v, kt, Vt, xe, Sn, Fn, {
        shadow: true,
      });
      d(v, "vSAN Witness", kt + me, Vt + 7, i.label, Fn.text);
      d(v, r.location || r.hostname || "Witness site", kt + me, Vt + 27, i.small, Fn.text);
      const Pt = Vt + Sn;
      ft(v, kt + xe / 4, Pt, W + Tt / 2, at, $e, true);
      ft(v, kt + (xe * 3) / 4, Pt, dt + Tt / 2, at, $e, true);
      if (typeof (lt == null ? undefined : lt.maxWitnessLatencyMs) == "number") {
        je(v, `≤${lt.maxWitnessLatencyMs} ms to witness`, kt + xe / 2, Pt + 2, i.small, y.label);
      }
    }
    nt = $ + u;
    q = at + Wt / 2;
    if (a) {
      q = st + (w - G) / 2 + C / 2;
    }
  }
  if (a) {
    const W = (rt = s == null ? undefined : s.recoveryPairing) == null ? undefined : rt.peer;
    const J = $ + x + kn;
    const at = st + (w - Wt) / 2;
    if (!n) {
      Ue(v, $, at, An, e.name || "Protected Site", "Protected site", undefined);
      nt = $ + Tt;
      q = at + Wt / 2;
    }
    Ue(
      v,
      J,
      at,
      Uo,
      (W == null ? undefined : W.name) || "Recovery Site",
      `Recovery site${W != null && W.location ? ` · ${W.location}` : ""}`,
      undefined,
    );
    const Z = q;
    ft(v, nt, Z, J - 2, Z, $e, true);
    Qo(v, J - 2, Z, $e);
    const Q = nt + kn / 2;
    je(v, Zo(e), Q, Z - 18, i.small, y.label);
    if (typeof (s == null ? undefined : s.rpoMinutes) == "number") {
      je(v, `RPO ${s.rpoMinutes} min`, Q, Z + 6, i.small, y.label);
    }
  }
  const E = await St(X);
  const P = [];
  if (n) {
    P.push(
      `Stretched topology across ${((_ = o == null ? undefined : o.preferredSite) == null ? undefined : _.name) || "preferred site"} and ${((ct = o == null ? undefined : o.secondarySite) == null ? undefined : ct.name) || "secondary site"}${r ? ` with vSAN witness in ${r.location || "a third site"}` : ""}`,
    );
  }
  if (a) {
    P.push(
      `${Ko(e)} protection to ${((R = (mt = s == null ? undefined : s.recoveryPairing) == null ? undefined : mt.peer) == null ? undefined : R.name) || "the recovery site"}${typeof (s == null ? undefined : s.rpoMinutes) == "number" ? ` (RPO ${s.rpoMinutes} min)` : ""}`,
    );
  }
  return {
    imageData: E,
    width: et,
    height: ut,
    type: "site-topology",
    title: "Site Topology",
    description: P.join("; ") || "Cross-site topology.",
  };
};
const Sa = {
  "vcf-hierarchy": za,
  "network-topology": ao,
  "nsx-logical": ro,
  "storage-architecture": mo,
  "operations-map": Co,
  "compute-architecture": Ao,
  "management-domain": Eo,
  "fabric-topology": ko,
  "workload-domain": Po,
  "fleet-topology": Yo,
  "site-topology": qo,
};
function Jo(e) {
  return e in Sa;
}
async function Ea(e, t, n) {
  const a = Sa[e];
  if (!a) {
    throw new Error(`No renderer registered for diagram type: ${e}`);
  }
  return a(t, n);
}
const ts = {
  "architecture-overview": [
    {
      filename: "vcf-poster-thumbnail.jpg",
      title: "VMware Cloud Foundation Architecture",
      description:
        "Comprehensive VCF architecture showing Fleet Management, VCF Instance, Management Domain, Workload Domains, VCF Operations, VCF Automation, Storage Options, and network connectivity.",
      width: 620,
      height: 480,
      applicableWhen: {
        hasWorkloadDomains: true,
      },
    },
    {
      filename: "vcf-instance-domains.png",
      title: "VCF Instance Architecture",
      description:
        "VCF Fleet architecture showing VCF Instances with Management Domains and Workload Domains, including vCenter, NSX, and cluster components.",
      width: 600,
      height: 350,
      applicableWhen: {
        hasWorkloadDomains: true,
      },
    },
    {
      filename: "vcf-hierarchy-diagram.png",
      title: "VCF Hierarchy Overview",
      description:
        "High-level VCF hierarchy showing the relationship between VCF Private Cloud, VCF Fleet, VCF Instance, Domains, vCenter, and Clusters.",
      width: 500,
      height: 300,
    },
  ],
  "management-domain": [
    {
      filename: "vcf-management-domain.png",
      title: "Management Domain Architecture",
      description:
        "Detailed view of the Management Domain showing vCenter, VCF Operations, NSX Manager, VIDB, Load Balancer, VCF Automation, and network subnets including Management, vMotion, vSAN, and Host TEP.",
      width: 600,
      height: 300,
    },
  ],
  "workload-domain": [
    {
      filename: "vcf-instance-domains.png",
      title: "Workload Domain Architecture",
      description:
        "VCF architecture showing Management Domain and Workload Domains with dedicated vCenter and NSX instances, compute clusters, and shared infrastructure services.",
      width: 600,
      height: 350,
      applicableWhen: {
        hasWorkloadDomains: true,
      },
    },
  ],
  "network-architecture": [
    {
      filename: "vcf-vpc-architecture.png",
      title: "NSX VPC Network Architecture",
      description:
        "NSX Virtual Private Cloud architecture showing Physical Network, Enterprise Admin boundaries, Project Admin zones, VPC gateways, Transit gateways, and subnet segmentation for workload isolation.",
      width: 580,
      height: 450,
    },
  ],
  "nsx-architecture": [
    {
      filename: "vcf-vpc-architecture.png",
      title: "NSX Network Architecture",
      description:
        "NSX networking architecture with administrative boundaries, VPC configurations, gateway topologies, and network segmentation for multi-tenant environments.",
      width: 580,
      height: 450,
    },
  ],
  "stretched-cluster": [
    {
      filename: "stretched-cluster-nsx-edge.png",
      title: "Stretched Cluster Architecture",
      description:
        "Stretched vSAN cluster spanning two availability zones with NSX Edge cluster, BGP peering, and rack distribution for high availability.",
      width: 550,
      height: 500,
      applicableWhen: {
        stretchedCluster: true,
      },
    },
    {
      filename: "stretched-vsan-availability-zones.png",
      title: "Stretched vSAN Availability Zones",
      description:
        "Stretched vSAN cluster with host groups distributed across availability zones and NSX Edge integration.",
      width: 500,
      height: 400,
      applicableWhen: {
        stretchedCluster: true,
      },
    },
    {
      filename: "stretched-cluster-layer2.png",
      title: "Stretched Cluster Layer 2 Design",
      description:
        "Layer 2 network design for stretched vSphere clusters with NSX Edge nodes spanning availability zones.",
      width: 500,
      height: 400,
      applicableWhen: {
        stretchedCluster: true,
      },
    },
  ],
  "storage-architecture": [],
  "operations-map": [],
  "compute-architecture": [],
  "fabric-topology": [],
  "fleet-topology": [],
  "site-topology": [],
};
function es(e, t) {
  var s;
  var r;
  const n = ts[e];
  if (!n || n.length === 0) {
    return null;
  }
  const a = t.workloadDomains.length > 0;
  const o =
    ((r = (s = t.enterpriseConfig) == null ? undefined : s.stretchedCluster) == null ? undefined : r.enabled) ===
      true ||
    t.workloadDomains.some((h) => {
      var l;
      if ((l = h.stretchedCluster) == null) {
        return undefined;
      } else {
        return l.enabled;
      }
    });
  for (const h of n) {
    const l = h.applicableWhen;
    if (!l) {
      continue;
    }
    let p = true;
    if (l.hasWorkloadDomains !== undefined) {
      p = p && l.hasWorkloadDomains === a;
    }
    if (l.architecture !== undefined) {
      p = p && l.architecture === t.managementDomain.architecture;
    }
    if (l.storageType !== undefined) {
      p = p && l.storageType.includes(t.managementDomain.storageType.type);
    }
    if (l.stretchedCluster !== undefined) {
      p = p && l.stretchedCluster === o;
    }
    if (p) {
      return h;
    }
  }
  return n.find((h) => !h.applicableWhen) || n[0];
}
async function ns(e) {
  try {
    const t = `/images/hld-diagrams/${e}`;
    const n = await fetch(t);
    if (!n.ok) {
      return null;
    }
    const a = await n.arrayBuffer();
    return new Uint8Array(a);
  } catch {
    return null;
  }
}
const as = {
  "architecture-overview": "vcf-hierarchy",
  "workload-domain": "workload-domain",
  "network-architecture": "network-topology",
  "nsx-architecture": "nsx-logical",
  "storage-architecture": "storage-architecture",
  "operations-map": "operations-map",
  "compute-architecture": "compute-architecture",
  "management-domain": "management-domain",
  "fabric-topology": "fabric-topology",
  "fleet-topology": "fleet-topology",
  "stretched-cluster": "site-topology",
  "site-topology": "site-topology",
};
async function os(e, t, n) {
  const a = as[e];
  if (!a || !Jo(a)) {
    return null;
  }
  try {
    const o = await Ea(a, t, n);
    return {
      metadata: {
        filename: `dynamic-${a}.png`,
        title: o.title,
        description: o.description,
        width: o.width,
        height: o.height,
      },
      data: o.imageData,
    };
  } catch {
    return null;
  }
}
async function ds(e) {
  var o;
  var s;
  var r;
  var h;
  const t = new Map();
  const n = [
    "architecture-overview",
    "management-domain",
    "network-architecture",
    "nsx-architecture",
    "storage-architecture",
    "operations-map",
    "compute-architecture",
  ];
  if (e.workloadDomains.length > 0) {
    n.push("workload-domain");
  }
  if ((o = e.enterpriseConfig) != null && o.multiRackNetwork) {
    n.push("fabric-topology");
  }
  if (
    ((r = (s = e.enterpriseConfig) == null ? undefined : s.stretchedCluster) == null ? undefined : r.enabled) ===
      true ||
    e.workloadDomains.some((l) => {
      var p;
      if ((p = l.stretchedCluster) == null) {
        return undefined;
      } else {
        return p.enabled;
      }
    })
  ) {
    n.push("stretched-cluster");
  }
  if (((h = e.siteProtection) == null ? undefined : h.enabled) === true) {
    n.push("site-topology");
  }
  await Promise.all(
    n.map(async (l) => {
      try {
        const p = await os(l, e);
        if (p) {
          t.set(l, p);
          return;
        }
        const f = es(l, e);
        if (f) {
          const u = await ns(f.filename);
          if (u) {
            t.set(l, {
              metadata: f,
              data: u,
            });
          }
        }
      } catch {}
    }),
  );
  return t;
}
async function us(e) {
  const t = new Map();
  if (!(e.workloadDomains.length <= 1)) {
    await Promise.all(
      e.workloadDomains.map(async (n) => {
        try {
          const a = await Ea("workload-domain", e, {
            workloadDomainId: n.id,
          });
          t.set(n.id, {
            metadata: {
              filename: `dynamic-workload-domain-${n.id}.png`,
              title: a.title,
              description: a.description,
              width: a.width,
              height: a.height,
            },
            data: a.imageData,
          });
        } catch {}
      }),
    );
  }
  return t;
}
function ms(e, t = 580) {
  const n = e.height / e.width;
  if (e.width <= t) {
    return {
      width: e.width,
      height: e.height,
    };
  } else {
    return {
      width: t,
      height: Math.round(t * n),
    };
  }
}
function Ca(e, t = false) {
  return Va(e, {
    isHeader: t,
  });
}
function gs(e) {
  if (!Ia(e)) {
    return [];
  }
  const t = Oa(e).map((n) => [n.label, n.value]);
  return [
    new Lt({
      text: "Cyber Recovery (IRE)",
      heading: rn.HEADING_2,
      spacing: {
        before: bt.large,
        after: bt.small,
      },
    }),
    new Lt({
      text: "An Isolated Recovery Environment (IRE) / clean room is a network-restricted environment for ransomware recovery — a clean room disconnected from the production data center for safely powering on, inspecting, and recovering infected workloads. The on-prem VCF IRE runs on an NSX-isolated recovery network in an isolated workload domain, built on a vSAN ESA cluster that holds the replicated virtual machines.",
      spacing: {
        after: bt.medium,
      },
    }),
    Wn(t),
  ];
}
function fs(e) {
  if (!Pa(e)) {
    return [];
  }
  const t = Ha(e);
  const n = [
    Ca(["Protected Segment", "Recovery Segment", "VLAN", "IP Handling", "Recovery Subnet"], true),
    ...t.map((a) => Ca([a.protectedSegment, a.recoverySegment, a.vlan, a.ipMode, a.recoverySubnet])),
  ];
  return [
    new Lt({
      text: "Recovery Network Mapping",
      heading: rn.HEADING_2,
      spacing: {
        before: bt.large,
        after: bt.small,
      },
    }),
    new Lt({
      text: "Failed-over workloads attach to recovery-site networks. Each protected-site network segment maps to a recovery-site segment, with its VLAN and IP handling — the protected-site addresses are preserved (stretched L2) or the workloads are re-IPed onto a recovery subnet.",
      spacing: {
        after: bt.medium,
      },
    }),
    Ya({
      width: {
        size: 100,
        type: Ga.PERCENTAGE,
      },
      rows: n,
    }),
  ];
}
function ws(e) {
  if (!_a(e)) {
    return [];
  }
  const t = Ba(e).map((n) => [n.label, n.value]);
  return [
    new Lt({
      text: "DR Test",
      heading: rn.HEADING_2,
      spacing: {
        before: bt.large,
        after: bt.small,
      },
    }),
    new Lt({
      text: 'A non-disruptive DR test runs the recovery plans in an isolated "test bubble" that does not impact or interact with production site operations. During a test, the recovered virtual machines attach to the isolated test network instead of the recovery network.',
      spacing: {
        after: bt.medium,
      },
    }),
    Wn(t),
  ];
}
function ps(e) {
  if (!Wa(e)) {
    return [];
  }
  const t = Na(e);
  const n = [
    new Lt({
      text: "DR Recovery Runbook",
      heading: rn.HEADING_2,
      spacing: {
        before: bt.large,
        after: bt.small,
      },
    }),
    new Lt({
      text: "A recovery plan is the automated runbook for failover from the protected to the recovery site. The plans below run in the listed order; within a plan, VMware Live Site Recovery powers on virtual machines in priority order (higher priority first).",
      spacing: {
        after: bt.medium,
      },
    }),
  ];
  for (const a of t) {
    n.push(
      new Lt({
        children: [
          new Xa({
            text: `Step ${a.order}: ${a.planName}`,
            bold: true,
          }),
        ],
        spacing: {
          before: bt.medium,
          after: bt.small,
        },
      }),
    );
    const s = [
      ["Protection Groups", a.protectionGroupNames.length > 0 ? a.protectionGroupNames.join(", ") : "None assigned"],
      ["Priority", La(a.priority)],
      ["Target RTO", `${a.rtoMinutes} minutes`],
      ["Automated Failover", a.autoFailover ? "Automatic" : "Manual"],
    ];
    if (a.testNetworkId) {
      s.push(["Test Network", a.testNetworkId]);
    }
    n.push(Wn(s));
  }
  return n;
}
function ss(e, t) {
  var n;
  var a;
  return {
    ...e,
    name: t.name,
    managementDomain: t.managementDomain,
    workloadDomains: t.workloadDomains,
    networkConfig: t.networkConfig,
    fleetConfig: e.fleetConfig
      ? {
          ...e.fleetConfig,
          enabled: false,
        }
      : undefined,
    ...(((a = (n = t.enterpriseConfig) == null ? undefined : n.stretchedCluster) == null ? undefined : a.enabled) ===
    true
      ? {
          enterpriseConfig: t.enterpriseConfig,
        }
      : {}),
  };
}
function rs(e) {
  return {
    id: "current",
    name: e.name,
    role: "primary",
    design: e,
  };
}
function cs(e) {
  var t;
  return (((t = e.fleetConfig) == null ? undefined : t.vcfInstances) || []).map((n) => ({
    id: n.id,
    name: n.name,
    role: n.role,
    design: ss(e, n),
  }));
}
function Cs(e, t) {
  const n = rs(e);
  const a = cs(e);
  if (t === "all-instances") {
    return [n, ...a];
  }
  if (t === "current") {
    return [n];
  }
  const o = a.find((s) => s.id === t);
  if (o) {
    return [o];
  } else {
    return [n];
  }
}
export { Cs as a, us as b, os as c, ps as d, fs as e, ws as f, ms as g, gs as h, ds as p, cs as s };
