import { b as ee, ab as oe, aE as _, O as ne } from "../main.jsx";
function M(e) {
  var a;
  var m;
  var c;
  var u;
  const t = [
    ...(((a = e.managementDomain) == null ? undefined : a.clusters) ?? []),
    ...(((m = e.workloadDomains) == null ? undefined : m.flatMap((i) => i.clusters)) ?? []),
  ].reduce((i, d) => {
    var v;
    var f;
    const h = ((v = d.hostSpec) == null ? undefined : v.coresPerSocket) ?? 0;
    const p = ((f = d.hostSpec) == null ? undefined : f.cpuSockets) ?? 1;
    const D = d.hostCount ?? 0;
    return i + Math.max(h, 16) * p * D;
  }, 0);
  const r = [
    ...(((c = e.managementDomain) == null ? undefined : c.storageClusters) ?? []),
    ...(((u = e.workloadDomains) == null ? undefined : u.flatMap((i) => i.storageClusters ?? [])) ?? []),
  ].reduce((i, d) => i + Math.max(d.hostSpec.coresPerSocket, 16) * d.hostSpec.cpuSockets * d.hostCount, 0);
  return t + r;
}
function Y(e) {
  return (e == null ? undefined : e.listPrices) ?? ne;
}
function J(e) {
  return {
    none: 0,
    firewall: e.vdefendFirewall,
    "firewall-atp": e.vdefendFirewallAtp,
  };
}
function Z(e) {
  return {
    avi: 0,
    tanzuPlatform: e.tanzuPlatform,
    vlsr: 0,
    acc: e.acc,
  };
}
function V(e) {
  var v;
  var f;
  var C;
  var A;
  const o = M(e);
  const t = [
    ...(((v = e.managementDomain) == null ? undefined : v.storageClusters) ?? []),
    ...(((f = e.workloadDomains) == null ? undefined : f.flatMap((g) => g.storageClusters ?? [])) ?? []),
  ];
  const n = o;
  const r = (C = e.managementDomain) == null ? undefined : C.storageType;
  const a = ((A = e.managementDomain) == null ? undefined : A.clusters) ?? [];
  const c = a.some((g) => {
    var w;
    const y = ((w = g.storageType) == null ? undefined : w.type) ?? (r == null ? undefined : r.type);
    return y === "vsan-osa" || y === "vsan-esa";
  })
    ? _(a, (r == null ? undefined : r.type) ?? "vsan-esa", (r == null ? undefined : r.capacityTB) ?? 0)
    : 0;
  const u = (e.workloadDomains ?? []).reduce((g, y) => {
    const w = y.storageType;
    if (
      y.clusters.some((b) => {
        var T;
        const k = ((T = b.storageType) == null ? undefined : T.type) ?? (w == null ? undefined : w.type);
        return k === "vsan-osa" || k === "vsan-esa";
      })
    ) {
      return g + _(y.clusters ?? [], w.type, w.capacityTB ?? 0);
    } else {
      return g;
    }
  }, 0);
  const i = c + u;
  const d = t
    .filter((g) => g.storageType.type === "vsan-osa" || g.storageType.type === "vsan-esa")
    .map((g) => ({
      name: g.name,
      capacityTiB: g.storageType.capacityTB,
      type: g.storageType.type,
      cores: Math.max(g.hostSpec.coresPerSocket, 16) * g.hostSpec.cpuSockets * g.hostCount,
    }));
  const h = d.reduce((g, y) => g + y.capacityTiB, 0);
  const p = i + h;
  const D = Math.max(0, p - n);
  return {
    entitlementTiB: n,
    computeTiB: i,
    storageTiB: h,
    totalTiB: p,
    overageTiB: D,
    storageClusters: d,
    hasStorageClusters: t.length > 0,
  };
}
function te(e) {
  var i;
  var d;
  const o = V({
    managementDomain: e.managementDomain,
    workloadDomains: e.workloadDomains,
  });
  if ((i = e.fleetConfig) == null || !i.enabled || (d = e.fleetConfig.vcfInstances) == null || !d.length) {
    return o;
  }
  let t = o.entitlementTiB;
  let n = o.computeTiB;
  let r = o.storageTiB;
  const a = [...o.storageClusters];
  let m = o.hasStorageClusters;
  for (const h of e.fleetConfig.vcfInstances) {
    const p = V({
      managementDomain: h.managementDomain,
      workloadDomains: h.workloadDomains,
    });
    t += p.entitlementTiB;
    n += p.computeTiB;
    r += p.storageTiB;
    a.push(
      ...p.storageClusters.map((D) => ({
        ...D,
        name: `${h.name}: ${D.name}`,
      })),
    );
    if (p.hasStorageClusters) {
      m = true;
    }
  }
  const c = n + r;
  const u = Math.max(0, c - t);
  return {
    entitlementTiB: t,
    computeTiB: n,
    storageTiB: r,
    totalTiB: c,
    overageTiB: u,
    storageClusters: a,
    hasStorageClusters: m,
  };
}
function W(e) {
  if (e == null || !e.enabled) {
    return 0;
  }
  const o = e.seGroups ?? 1;
  const t = e.sesPerGroup ?? 2;
  const n = e.vcpusPerSe ?? 4;
  return o * t * n;
}
function E(e) {
  var n;
  const o = W((n = e.managementDomain) == null ? undefined : n.aviSeConfig);
  const t = (e.workloadDomains ?? []).reduce((r, a) => r + W(a.aviSeConfig), 0);
  return o + t;
}
function ae(e) {
  var n;
  var r;
  const o = E({
    managementDomain: e.managementDomain,
    workloadDomains: e.workloadDomains,
  });
  if ((n = e.fleetConfig) == null || !n.enabled || (r = e.fleetConfig.vcfInstances) == null || !r.length) {
    return o;
  }
  const t = e.fleetConfig.vcfInstances.reduce(
    (a, m) =>
      a +
      E({
        managementDomain: m.managementDomain,
        workloadDomains: m.workloadDomains,
      }),
    0,
  );
  return o + t;
}
function j(e, o, t, n, r = 0) {
  const a = Y(n);
  const m = J(a);
  const c = Z(a);
  const u = e * a.basePerCore;
  const i = e * m[o.vdefendTier];
  const d = Object.keys(c)
    .filter((k) => o[k])
    .reduce((k, T) => k + e * c[T], 0);
  const h = o.avi ? E(t ?? {}) * a.aviPerSu : 0;
  const p = o.vlsr ? Math.max(0, r) * a.vlsr : 0;
  const D = V(t ?? {});
  const v = D.overageTiB > 0 ? Math.ceil(D.overageTiB) * a.vsanPerTiB : 0;
  const f = i + d + h + p + v;
  const C = u + f;
  const A = e > 0 ? C / e : 0;
  const g = (C * ((n == null ? undefined : n.discountPercent) ?? 0)) / 100;
  const y = C - g;
  const w = (y * ((n == null ? undefined : n.marginPercent) ?? 0)) / 100;
  const P = y + w;
  const b = e > 0 ? P / e : 0;
  return {
    base: u,
    addonTotal: f,
    total: C,
    perCore: A,
    vsanAddon: v,
    customerTotal: P,
    customerPerCore: b,
    discountAmount: g,
    marginAmount: w,
  };
}
function ce(e, o, t, n, r = 0) {
  const a = Y(n);
  const m = J(a);
  const c = Z(a);
  const u = e * a.basePerCore;
  const i = e * m[o.vdefendTier];
  const d = Object.keys(c)
    .filter((k) => o[k])
    .reduce((k, T) => k + e * c[T], 0);
  const h = o.avi ? ae(t) * a.aviPerSu : 0;
  const p = o.vlsr ? Math.max(0, r) * a.vlsr : 0;
  const D = te(t);
  const v = D.overageTiB > 0 ? Math.ceil(D.overageTiB) * a.vsanPerTiB : 0;
  const f = i + d + h + p + v;
  const C = u + f;
  const A = e > 0 ? C / e : 0;
  const g = (C * ((n == null ? undefined : n.discountPercent) ?? 0)) / 100;
  const y = C - g;
  const w = (y * ((n == null ? undefined : n.marginPercent) ?? 0)) / 100;
  const P = y + w;
  const b = e > 0 ? P / e : 0;
  return {
    base: u,
    addonTotal: f,
    total: C,
    perCore: A,
    vsanAddon: v,
    customerTotal: P,
    customerPerCore: b,
    discountAmount: g,
    marginAmount: w,
  };
}
function ie(e, o, t) {
  var u;
  const n = M({
    managementDomain: o.managementDomain,
    workloadDomains: o.workloadDomains,
  });
  const r = j(
    n,
    e,
    {
      managementDomain: o.managementDomain,
      workloadDomains: o.workloadDomains,
    },
    t,
  );
  const a = V({
    managementDomain: o.managementDomain,
    workloadDomains: o.workloadDomains,
  });
  let m = r.total;
  let c = Math.max(0, a.overageTiB);
  for (const i of ((u = o.fleetConfig) == null ? undefined : u.vcfInstances) ?? []) {
    const d = M({
      managementDomain: i.managementDomain,
      workloadDomains: i.workloadDomains,
    });
    const h = j(
      d,
      e,
      {
        managementDomain: i.managementDomain,
        workloadDomains: i.workloadDomains,
      },
      t,
    );
    const p = V({
      managementDomain: i.managementDomain,
      workloadDomains: i.workloadDomains,
    });
    m += h.total;
    c += Math.max(0, p.overageTiB);
  }
  return {
    total: m,
    vsanOverageTiB: c,
  };
}
const se = ["avi", "tanzuPlatform", "vlsr", "acc"];
function me(e) {
  const o = e.vdefendTier !== "none" ? 1 : 0;
  const t = se.filter((n) => e[n]).length;
  return o + t;
}
const le = {
  none: "None",
  firewall: "vDefend Firewall",
  "firewall-atp": "vDefend Firewall + ATP",
};
const ue = {
  none: "No vDefend security add-on",
  firewall: "Distributed firewall, micro-segmentation, L7 visibility — SKU: vDefend Firewall (Core)",
  "firewall-atp": "Firewall + IDS/IPS, network sandboxing, NTA/NDR — SKU: vDefend Firewall with ATP (Core)",
};
const de = {
  avi: "NSX Advanced Load Balancer (Avi)",
  tanzuPlatform: "Tanzu Platform (TAP) — Supervisor & VKS",
  vlsr: "VMware Live Recovery (VLSR)",
  acc: "Advanced Cyber Compliance (ACC)",
};
function fe(e) {
  return (e == null ? undefined : e.licensingMode) ?? "connected";
}
const ge = {
  connected: "Connected",
  disconnected: "Disconnected",
};
const ve = {
  connected:
    "Preferred. The fleet registers with the VCF Business Services console and reports licence usage automatically.",
  disconnected:
    "For restricted environments: manual file round-trips with the VCF Business Services console (registration file → verification file → confirmation file), then the licence file is imported and assigned.",
};
function Ce(e) {
  if (!e || !ee(e)) {
    return [];
  }
  const o = oe(e, "licenseServer");
  return [
    {
      key: "licenseServer",
      displayName: (o == null ? undefined : o.displayName) ?? "License Server",
      description:
        "Centralised licensing service for the fleet — deploys from the VCF Management Services (VCFMS) workflow as its own separate self-managed VM (1 IP + FQDN), but is not part of the VCFMS cluster. Relicensing assigns a primary VCF licence plus the vSAN add-on to each vCenter.",
      detail:
        "Included in the base subscription — no separate licence. Its footprint is counted in the Management VM appliance layer (see Management VMs / Sizing), not here.",
    },
  ];
}
const pe = {
  avi: "Service Unit model: 1 SU per SE vCPU (active + standby both count). Controllers are FREE. Configure SE sizing below. ~$11,000/SU/yr indicative.",
  tanzuPlatform:
    "Full TAP stack for Supervisor & VKS platform teams — Supervisor is a first-class VCF 9 component requiring Avi and NSX licences (VKS base included in VCF bundle)",
  vlsr: "Cross-site VM replication and failover — priced per protected VM ($400/VM/yr list). Set the protected-VM count in Licensing to estimate cost.",
  acc: "Compliance posture management — GA November 2025, no public list price yet",
};
function De(e) {
  var n;
  var r;
  const o = M({
    managementDomain: e.managementDomain,
    workloadDomains: e.workloadDomains,
  });
  if ((n = e.fleetConfig) == null || !n.enabled || (r = e.fleetConfig.vcfInstances) == null || !r.length) {
    return o;
  }
  const t = e.fleetConfig.vcfInstances.reduce(
    (a, m) =>
      a +
      M({
        managementDomain: m.managementDomain,
        workloadDomains: m.workloadDomains,
      }),
    0,
  );
  return o + t;
}
function he(e) {
  var n;
  var r;
  var a;
  var m;
  var c;
  var u;
  var i;
  var d;
  var h;
  var p;
  var D;
  var v;
  const o =
    (((r = (n = e.managementDomain) == null ? undefined : n.clusters) == null ? undefined : r.length) ?? 0) +
    (((m = (a = e.managementDomain) == null ? undefined : a.storageClusters) == null ? undefined : m.length) ?? 0) +
    (((c = e.workloadDomains) == null
      ? undefined
      : c.reduce((f, C) => {
          var A;
          return f + C.clusters.length + (((A = C.storageClusters) == null ? undefined : A.length) ?? 0);
        }, 0)) ?? 0);
  const t = [
    {
      id: "primary",
      name: "Primary Instance",
      role: "primary",
      location: "—",
      cores: M({
        managementDomain: e.managementDomain,
        workloadDomains: e.workloadDomains,
      }),
      clusterCount: o,
    },
  ];
  if ((u = e.fleetConfig) != null && u.enabled && (i = e.fleetConfig.vcfInstances) != null && i.length) {
    for (const f of e.fleetConfig.vcfInstances) {
      const C =
        (((h = (d = f.managementDomain) == null ? undefined : d.clusters) == null ? undefined : h.length) ?? 0) +
        (((D = (p = f.managementDomain) == null ? undefined : p.storageClusters) == null ? undefined : D.length) ?? 0) +
        (((v = f.workloadDomains) == null
          ? undefined
          : v.reduce((A, g) => {
              var y;
              return A + g.clusters.length + (((y = g.storageClusters) == null ? undefined : y.length) ?? 0);
            }, 0)) ?? 0);
      t.push({
        id: f.id,
        name: f.name,
        role: f.role,
        location: f.location,
        cores: M({
          managementDomain: f.managementDomain,
          workloadDomains: f.workloadDomains,
        }),
        clusterCount: C,
      });
    }
  }
  return {
    instances: t,
    totalCores: t.reduce((f, C) => f + C.cores, 0),
  };
}
function X(e, o) {
  var t;
  if ((t = e == null ? undefined : e.edgeClusters) != null && t.length) {
    return e.edgeClusters.map((n) => ({
      domain: o,
      clusterName: n.name,
      memberCount: n.memberCount,
      formFactor: n.formFactor,
    }));
  } else {
    return [];
  }
}
function H(e) {
  var c;
  var u;
  var i;
  var d;
  var h;
  var p;
  const o = [];
  const t = [];
  const n = [];
  const r = (c = e.enterpriseConfig) == null ? undefined : c.nsxAdvanced;
  if (r) {
    if ((u = r.securityConfig) != null && u.dfwEnabled) {
      o.push("Management Domain");
    }
    t.push(...X(r, "Management"));
  }
  const a = (i = e.managementVMRequirements) == null ? undefined : i.aviLoadBalancer;
  if (a && a.instanceCount > 0) {
    n.push(`Management Domain (${a.instanceCount} controller${a.instanceCount !== 1 ? "s" : ""})`);
  }
  const m = (d = e.managementVMRequirements) == null ? undefined : d.nsxEdges;
  if (m && m.edgeClusterSize > 0 && t.length === 0) {
    t.push({
      domain: "Management",
      clusterName: "Management Edge Cluster",
      memberCount: m.edgeClusterSize,
      formFactor: m.formFactor,
    });
  }
  for (const D of e.workloadDomains ?? []) {
    const v = D.name ?? "Workload";
    if (D.nsxAdvanced) {
      if ((h = D.nsxAdvanced.securityConfig) != null && h.dfwEnabled) {
        o.push(v);
      }
      t.push(...X(D.nsxAdvanced, v));
    }
    const f = (p = D.vmRequirements) == null ? undefined : p.aviLoadBalancer;
    if (f && (f.instanceCount ?? 0) > 0) {
      const C = f.instanceCount;
      n.push(`${v} (${C} instance${C !== 1 ? "s" : ""})`);
    }
  }
  return {
    dfwEnabledAnywhere: o.length > 0,
    dfwDomains: o,
    edgeClusters: t,
    aviConfigured: n.length > 0,
    aviSources: n,
  };
}
function Se(e) {
  var a;
  var m;
  const o = H({
    workloadDomains: e.workloadDomains,
    enterpriseConfig: e.enterpriseConfig,
    managementVMRequirements: e.managementVMRequirements,
  });
  const t = o.edgeClusters.map((c) => ({
    ...c,
    instance: "Primary",
  }));
  const n = [...o.dfwDomains];
  const r = [...o.aviSources];
  if ((a = e.fleetConfig) != null && a.enabled && (m = e.fleetConfig.vcfInstances) != null && m.length) {
    for (const c of e.fleetConfig.vcfInstances) {
      const u = H({
        managementDomain: c.managementDomain,
        workloadDomains: c.workloadDomains,
        enterpriseConfig: c.enterpriseConfig,
        managementVMRequirements: undefined,
      });
      t.push(
        ...u.edgeClusters.map((i) => ({
          ...i,
          instance: c.name,
        })),
      );
      n.push(...u.dfwDomains.map((i) => `${c.name}: ${i}`));
      r.push(...u.aviSources.map((i) => `${c.name}: ${i}`));
    }
  }
  return {
    dfwEnabledAnywhere: n.length > 0,
    dfwDomains: n,
    edgeClusters: t,
    aviConfigured: r.length > 0,
    aviSources: r,
  };
}
function Q(e) {
  var y;
  var w;
  var P;
  var b;
  var k;
  var T;
  var B;
  var F;
  var I;
  var N;
  var L;
  var q;
  var R;
  var x;
  var K;
  var O;
  var z;
  var G;
  var U;
  const o = [];
  const t = "Management Domain";
  const n = [];
  if (e.managementDomain) {
    n.push(t);
  }
  for (const s of e.workloadDomains ?? []) {
    n.push(s.name ?? "Workload");
  }
  if (n.length > 0) {
    o.push({
      product: "vCenter Server",
      category: "base",
      count: n.length,
      sources: n,
      requiresAddon: false,
    });
  }
  if (e.managementDomain) {
    o.push({
      product: "SDDC Manager",
      category: "base",
      count: 1,
      sources: [t],
      requiresAddon: false,
    });
  }
  const r = [];
  if (e.managementDomain) {
    r.push(t);
  }
  for (const s of e.workloadDomains ?? []) {
    r.push(s.name ?? "Workload");
  }
  if (r.length > 0) {
    o.push({
      product: "NSX Manager Cluster",
      category: "base",
      count: r.length,
      sources: r.map((s) => `${s} (3 nodes)`),
      requiresAddon: false,
    });
  }
  const a = [];
  let m = 0;
  const c = (y = e.enterpriseConfig) == null ? undefined : y.nsxAdvanced;
  if ((w = c == null ? undefined : c.edgeClusters) != null && w.length) {
    for (const s of c.edgeClusters) {
      const l = s.memberCount ?? 0;
      m += l;
      a.push(`${t} — ${s.name} (${l})`);
    }
  }
  if (m === 0 && (b = (P = e.managementVMRequirements) == null ? undefined : P.nsxEdges) != null && b.edgeClusterSize) {
    const s = e.managementVMRequirements.nsxEdges.edgeClusterSize;
    m += s;
    a.push(`${t} (${s})`);
  }
  for (const s of e.workloadDomains ?? []) {
    const l = s.name ?? "Workload";
    if ((T = (k = s.nsxAdvanced) == null ? undefined : k.edgeClusters) != null && T.length) {
      for (const S of s.nsxAdvanced.edgeClusters) {
        const $ = S.memberCount ?? 0;
        m += $;
        a.push(`${l} — ${S.name} (${$})`);
      }
    }
  }
  if (m > 0) {
    o.push({
      product: "NSX Edge Node",
      category: "base",
      count: m,
      sources: a,
      requiresAddon: false,
    });
  }
  const u = ((B = e.addons) == null ? undefined : B.avi) !== false;
  const i = [];
  let d = 0;
  const h = (F = e.managementVMRequirements) == null ? undefined : F.aviLoadBalancer;
  if (u && h && h.instanceCount > 0) {
    d += h.instanceCount;
    i.push(`${t} (${h.instanceCount})`);
  }
  for (const s of e.workloadDomains ?? []) {
    const l = (I = s.vmRequirements) == null ? undefined : I.aviLoadBalancer;
    if (u && l && l.instanceCount > 0) {
      d += l.instanceCount;
      i.push(`${s.name ?? "Workload"} (${l.instanceCount})`);
    }
  }
  if (u && d === 0 && e.managementDomain) {
    d = 1;
    i.push(`${t} (1)`);
  }
  if (d > 0) {
    o.push({
      product: "Avi Controller Cluster",
      category: "addon",
      count: d,
      sources: i.map((s) => `${s} — 3-node cluster, FREE`),
      requiresAddon: false,
      addonKey: undefined,
    });
  }
  const p = [];
  let D = 0;
  const v = (N = e.managementDomain) == null ? undefined : N.aviSeConfig;
  if (u && v != null && v.enabled) {
    const s = (v.seGroups ?? 1) * (v.sesPerGroup ?? 2);
    D += s;
    p.push(`${t} (${s} SE${s !== 1 ? "s" : ""}, ${v.seGroups ?? 1}×${v.sesPerGroup ?? 2}×${v.vcpusPerSe ?? 4} vCPU)`);
  }
  for (const s of e.workloadDomains ?? []) {
    const l = s.aviSeConfig;
    if (u && l != null && l.enabled) {
      const S = (l.seGroups ?? 1) * (l.sesPerGroup ?? 2);
      D += S;
      p.push(
        `${s.name ?? "Workload"} (${S} SE${S !== 1 ? "s" : ""}, ${l.seGroups ?? 1}×${l.sesPerGroup ?? 2}×${l.vcpusPerSe ?? 4} vCPU)`,
      );
    }
  }
  if (D > 0) {
    o.push({
      product: "Avi Service Engine",
      category: "addon",
      count: D,
      sources: p,
      requiresAddon: true,
      addonKey: "avi",
    });
  }
  if (e.managementDomain) {
    o.push({
      product: "VCF Operations",
      category: "base",
      count: 1,
      sources: [`${t} (3-node cluster)`],
      requiresAddon: false,
    });
  }
  if (e.managementDomain) {
    o.push({
      product: "VCF Automation",
      category: "base",
      count: 1,
      sources: [`${t} (3-node cluster)`],
      requiresAddon: false,
    });
  }
  if (e.managementDomain) {
    o.push({
      product: "Identity Broker",
      category: "base",
      count: 1,
      sources: [`${t} (3-node cluster)`],
      requiresAddon: false,
    });
  }
  if (e.managementDomain) {
    o.push({
      product: "Security Services Platform",
      category: "base",
      count: 1,
      sources: [t],
      requiresAddon: false,
    });
  }
  if (e.addons ? e.addons.vdefendTier !== "none" : true) {
    const s = [];
    if ((L = c == null ? undefined : c.securityConfig) != null && L.dfwEnabled) {
      s.push(t);
    }
    for (const S of e.workloadDomains ?? []) {
      if ((R = (q = S.nsxAdvanced) == null ? undefined : q.securityConfig) != null && R.dfwEnabled) {
        s.push(S.name ?? "Workload");
      }
    }
    const l = ((x = e.addons) == null ? undefined : x.vdefendTier) === "firewall-atp" ? "Firewall + ATP" : "Firewall";
    o.push({
      product: `vDefend ${l}`,
      category: "addon",
      count: Math.max(s.length, 1),
      sources:
        s.length > 0
          ? s.map((S) => `DFW enabled: ${S}`)
          : ["Per-core license — configure DFW in Enterprise settings to deploy"],
      requiresAddon: true,
      addonKey: "vdefend",
    });
  }
  const C = [];
  let A = 0;
  for (const s of e.workloadDomains ?? []) {
    for (const l of s.clusters) {
      const S = l.supervisorCluster;
      if (S != null && S.enabled) {
        const $ = S.controlPlaneNodes || 1;
        A += $;
        C.push(`${s.name ?? "Workload"}/${l.name} (${$} nodes)`);
      }
    }
  }
  if (C.length > 0) {
    o.push({
      product: "Supervisor Control Plane",
      category: "base",
      count: A,
      sources: C,
      requiresAddon: false,
    });
    const s = (e.workloadDomains ?? [])
      .flatMap((l) => l.clusters)
      .filter((l) => {
        var S;
        if ((S = l.supervisorCluster) == null) {
          return undefined;
        } else {
          return S.enabled;
        }
      })
      .map((l) => l.supervisorCluster.version || "Latest")
      .filter((l, S, $) => $.indexOf(l) === S);
    o.push({
      product: "vSphere Supervisor",
      category: "base",
      count: C.length,
      sources: s.map((l) => `Version: ${l}`),
      requiresAddon: false,
    });
  }
  const g = [
    ...(((K = e.managementDomain) == null ? undefined : K.storageClusters) ?? []),
    ...(((O = e.workloadDomains) == null ? undefined : O.flatMap((s) => s.storageClusters ?? [])) ?? []),
  ];
  for (const s of g) {
    if (s.storageType.type === "vsan-osa" || s.storageType.type === "vsan-esa") {
      const l = Math.max(s.hostSpec.coresPerSocket, 16) * s.hostSpec.cpuSockets * s.hostCount;
      o.push({
        product: `vSAN Storage Cluster — ${s.name}`,
        category: "base",
        count: s.hostCount,
        sources: [
          `${s.hostCount} host${s.hostCount !== 1 ? "s" : ""}, ${s.storageType.capacityTB} TiB raw (${s.storageType.type.toUpperCase()})`,
          `${l} licensed cores → ${l} TiB vSAN entitlement from storage nodes`,
        ],
        requiresAddon: false,
        addonKey: undefined,
      });
    }
  }
  if ((z = e.addons) != null && z.vlsr) {
    o.push({
      product: "VMware Live Recovery (VLSR)",
      category: "addon",
      count: 1,
      sources: ["Per protected VM licence ($400/VM/yr list) — cross-site VM replication and failover"],
      requiresAddon: true,
      addonKey: "vlsr",
    });
  }
  if ((G = e.addons) != null && G.acc) {
    o.push({
      product: "Advanced Cyber Compliance (ACC)",
      category: "addon",
      count: 1,
      sources: ["Per-core license — compliance posture management"],
      requiresAddon: true,
      addonKey: "acc",
    });
  }
  if ((U = e.addons) != null && U.tanzuPlatform) {
    o.push({
      product: "Supervisor & VKS — Tanzu Platform (TAP)",
      category: "addon",
      count: 1,
      sources: ["Per-core licence — Supervisor & VKS with full TAP stack (VKS base is bundled with VCF)"],
      requiresAddon: true,
      addonKey: "tanzuPlatform",
    });
  }
  o.sort((s, l) => (s.category === l.category ? 0 : s.category === "base" ? -1 : 1));
  return o;
}
function ye(e) {
  var n;
  var r;
  const o = Q({
    managementDomain: e.managementDomain,
    workloadDomains: e.workloadDomains,
    enterpriseConfig: e.enterpriseConfig,
    managementVMRequirements: e.managementVMRequirements,
    addons: e.addons,
  });
  if ((n = e.fleetConfig) == null || !n.enabled || (r = e.fleetConfig.vcfInstances) == null || !r.length) {
    return o;
  }
  const t = new Map();
  for (const a of o) {
    t.set(a.product, {
      ...a,
      sources: a.sources.map((m) => `Primary: ${m}`),
    });
  }
  for (const a of e.fleetConfig.vcfInstances) {
    const m = Q({
      managementDomain: a.managementDomain,
      workloadDomains: a.workloadDomains,
      enterpriseConfig: a.enterpriseConfig,
      managementVMRequirements: undefined,
      addons: e.addons,
    });
    for (const c of m) {
      const u = t.get(c.product);
      if (u) {
        u.count += c.count;
        u.sources.push(...c.sources.map((i) => `${a.name}: ${i}`));
      } else {
        t.set(c.product, {
          ...c,
          sources: c.sources.map((i) => `${a.name}: ${i}`),
        });
      }
    }
  }
  return Array.from(t.values());
}
export {
  de as A,
  ge as L,
  le as V,
  De as a,
  M as b,
  me as c,
  j as d,
  ce as e,
  he as f,
  Ce as g,
  fe as h,
  ye as i,
  Q as j,
  Se as k,
  H as l,
  te as m,
  V as n,
  ie as o,
  ve as p,
  ue as q,
  ae as r,
  E as s,
  pe as t,
  Y as u,
};
