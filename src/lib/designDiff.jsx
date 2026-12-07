const $ = {
  general: "General",
  compute: "Compute",
  storage: "Storage",
  network: "Network",
  workload: "Workload Domains",
  operations: "Operations & Automation",
  enterprise: "Enterprise Features",
  fleet: "Fleet Configuration",
};
function w(t, n, s, o) {
  const e = [];
  c(e, "general", "Design Name", t.name, n.name);
  c(e, "general", "VCF Version", t.version, n.version);
  c(e, "general", "Lab Mode", t.labMode, n.labMode);
  v(e, t, n);
  A(e, t, n);
  b(e, t, n);
  S(e, t, n);
  M(e, t, n);
  T(e, t, n);
  const a = V(e);
  return {
    fromTimestamp: s,
    toTimestamp: o,
    fromName: t.name,
    toName: n.name,
    changes: e,
    summary: a,
  };
}
function c(t, n, s, o, e, a) {
  const i = g(o);
  const p = g(e);
  if (i !== p) {
    if (o == null || o === "") {
      t.push({
        category: n,
        type: "added",
        path: s,
        description: `${s} set to ${p}`,
        newValue: p,
      });
    } else if (e == null || e === "") {
      t.push({
        category: n,
        type: "removed",
        path: s,
        description: `${s} removed (was ${i})`,
        oldValue: i,
      });
    } else {
      t.push({
        category: n,
        type: "changed",
        path: s,
        description: `${s} changed from ${i} to ${p}`,
        oldValue: i,
        newValue: p,
      });
    }
  }
}
function g(t) {
  if (t == null) {
    return "";
  } else if (typeof t == "boolean") {
    if (t) {
      return "Yes";
    } else {
      return "No";
    }
  } else if (typeof t == "number") {
    return t.toLocaleString();
  } else if (typeof t == "string") {
    return t;
  } else if (Array.isArray(t)) {
    return `${t.length} items`;
  } else {
    return JSON.stringify(t);
  }
}
function v(t, n, s) {
  var l;
  var h;
  const o = n.managementDomain;
  const e = s.managementDomain;
  c(
    t,
    "compute",
    "Management Architecture",
    o == null ? undefined : o.architecture,
    e == null ? undefined : e.architecture,
  );
  const a = (o == null ? undefined : o.clusters) || [];
  const i = (e == null ? undefined : e.clusters) || [];
  const p = a.reduce((C, y) => C + y.hostCount, 0);
  const f = i.reduce((C, y) => C + y.hostCount, 0);
  c(t, "compute", "Management Host Count", p, f);
  if (a.length !== i.length) {
    c(t, "compute", "Management Cluster Count", a.length, i.length);
  }
  const r = (l = a[0]) == null ? undefined : l.hostSpec;
  const u = (h = i[0]) == null ? undefined : h.hostSpec;
  if (r && u) {
    c(t, "compute", "Management Host RAM (GB)", r.ramGB, u.ramGB);
    c(t, "compute", "Management Host pCPU Cores", r.cpuSockets * r.coresPerSocket, u.cpuSockets * u.coresPerSocket);
    c(t, "compute", "Management NIC Speed (Gbps)", r.nicSpeedGbps, u.nicSpeedGbps);
  }
  const m = o == null ? undefined : o.storageType;
  const d = e == null ? undefined : e.storageType;
  c(t, "storage", "Management Storage Type", m == null ? undefined : m.type, d == null ? undefined : d.type);
  c(
    t,
    "storage",
    "Management Storage Capacity (TB)",
    m == null ? undefined : m.capacityTB,
    d == null ? undefined : d.capacityTB,
  );
  c(t, "storage", "Management vSAN FTT", m == null ? undefined : m.ftt, d == null ? undefined : d.ftt);
}
function A(t, n, s) {
  var p;
  var f;
  const o = n.workloadDomains || [];
  const e = s.workloadDomains || [];
  if (o.length !== e.length) {
    if (e.length > o.length) {
      const r = e.length - o.length;
      t.push({
        category: "workload",
        type: "added",
        path: "Workload Domains",
        description: `Added ${r} workload domain${r > 1 ? "s" : ""}`,
        oldValue: o.length,
        newValue: e.length,
      });
    } else {
      const r = o.length - e.length;
      t.push({
        category: "workload",
        type: "removed",
        path: "Workload Domains",
        description: `Removed ${r} workload domain${r > 1 ? "s" : ""}`,
        oldValue: o.length,
        newValue: e.length,
      });
    }
  }
  const a = new Map(o.map((r) => [r.id, r]));
  const i = new Map(e.map((r) => [r.id, r]));
  for (const [r, u] of i) {
    const m = a.get(r);
    if (m) {
      if (m.name !== u.name) {
        t.push({
          category: "workload",
          type: "changed",
          path: `Workload Domain ${u.name}`,
          description: `Workload domain renamed from "${m.name}" to "${u.name}"`,
          oldValue: m.name,
          newValue: u.name,
        });
      }
      const d = ((p = m.clusters) == null ? undefined : p.length) || 0;
      const l = ((f = u.clusters) == null ? undefined : f.length) || 0;
      if (d !== l) {
        c(t, "workload", `${u.name} Cluster Count`, d, l);
      }
      const h = (m.clusters || []).reduce((y, k) => y + k.hostCount, 0);
      const C = (u.clusters || []).reduce((y, k) => y + k.hostCount, 0);
      if (h !== C) {
        c(t, "workload", `${u.name} Host Count`, h, C);
      }
    }
  }
  for (const r of e) {
    if (!a.has(r.id) && !o.some((u) => u.name === r.name)) {
      t.push({
        category: "workload",
        type: "added",
        path: `Workload Domain ${r.name}`,
        description: `Added workload domain "${r.name}"`,
        newValue: r.name,
      });
    }
  }
  for (const r of o) {
    if (!i.has(r.id) && !e.some((u) => u.name === r.name)) {
      t.push({
        category: "workload",
        type: "removed",
        path: `Workload Domain ${r.name}`,
        description: `Removed workload domain "${r.name}"`,
        oldValue: r.name,
      });
    }
  }
}
function b(t, n, s) {
  var p;
  var f;
  var r;
  var u;
  var m;
  var d;
  var l;
  var h;
  const o = n.networkConfig;
  const e = s.networkConfig;
  if (!o && !e) {
    return;
  }
  c(
    t,
    "network",
    "Management Network Subnet",
    (p = o == null ? undefined : o.management) == null ? undefined : p.subnet,
    (f = e == null ? undefined : e.management) == null ? undefined : f.subnet,
  );
  c(
    t,
    "network",
    "vMotion Network Subnet",
    (r = o == null ? undefined : o.vmotion) == null ? undefined : r.subnet,
    (u = e == null ? undefined : e.vmotion) == null ? undefined : u.subnet,
  );
  c(
    t,
    "network",
    "vSAN Network Subnet",
    (m = o == null ? undefined : o.vsan) == null ? undefined : m.subnet,
    (d = e == null ? undefined : e.vsan) == null ? undefined : d.subnet,
  );
  const a = ((l = o == null ? undefined : o.vmNetworks) == null ? undefined : l.length) || 0;
  const i = ((h = e == null ? undefined : e.vmNetworks) == null ? undefined : h.length) || 0;
  if (a !== i) {
    c(t, "network", "VM Networks Count", a, i);
  }
}
function S(t, n, s) {
  var a;
  var i;
  var p;
  var f;
  var r;
  var u;
  var m;
  var d;
  const o = (a = n.managementDomain) == null ? undefined : a.operationsAndAutomation;
  const e = (i = s.managementDomain) == null ? undefined : i.operationsAndAutomation;
  if (!!o || !!e) {
    c(
      t,
      "operations",
      "VCF Operations Mode",
      (p = o == null ? undefined : o.vcfOperations) == null ? undefined : p.mode,
      (f = e == null ? undefined : e.vcfOperations) == null ? undefined : f.mode,
    );
    c(
      t,
      "operations",
      "VCF Automation Mode",
      (r = o == null ? undefined : o.vcfAutomation) == null ? undefined : r.mode,
      (u = e == null ? undefined : e.vcfAutomation) == null ? undefined : u.mode,
    );
    c(
      t,
      "operations",
      "Identity Broker Mode",
      (m = o == null ? undefined : o.identityBroker) == null ? undefined : m.mode,
      (d = e == null ? undefined : e.identityBroker) == null ? undefined : d.mode,
    );
  }
}
function M(t, n, s) {
  var r;
  var u;
  var m;
  var d;
  var l;
  var h;
  var C;
  var y;
  const o = n.enterpriseConfig;
  const e = s.enterpriseConfig;
  if (!o && !e) {
    return;
  }
  const a =
    ((u = (r = o == null ? undefined : o.availabilityZones) == null ? undefined : r.zones) == null
      ? undefined
      : u.length) || 0;
  const i =
    ((d = (m = e == null ? undefined : e.availabilityZones) == null ? undefined : m.zones) == null
      ? undefined
      : d.length) || 0;
  if (a !== i) {
    c(t, "enterprise", "Availability Zone Count", a, i);
  }
  const p = o != null && !!o.multiRackNetwork;
  const f = e != null && !!e.multiRackNetwork;
  c(t, "enterprise", "Multi-Rack Network Enabled", p, f);
  c(
    t,
    "enterprise",
    "NSX Federation Enabled",
    (h = (l = o == null ? undefined : o.nsxAdvanced) == null ? undefined : l.federation) == null
      ? undefined
      : h.enabled,
    (y = (C = e == null ? undefined : e.nsxAdvanced) == null ? undefined : C.federation) == null
      ? undefined
      : y.enabled,
  );
}
function T(t, n, s) {
  var p;
  var f;
  const o = n.fleetConfig;
  const e = s.fleetConfig;
  c(t, "fleet", "Fleet Enabled", o == null ? undefined : o.enabled, e == null ? undefined : e.enabled);
  c(t, "fleet", "Deployment Type", o == null ? undefined : o.deploymentType, e == null ? undefined : e.deploymentType);
  const a = ((p = o == null ? undefined : o.vcfInstances) == null ? undefined : p.length) || 0;
  const i = ((f = e == null ? undefined : e.vcfInstances) == null ? undefined : f.length) || 0;
  if (a !== i) {
    c(t, "fleet", "Fleet Instance Count", a, i);
  }
}
function V(t) {
  if (t.length === 0) {
    return "No changes detected";
  }
  const n = t.filter((a) => a.type === "added").length;
  const s = t.filter((a) => a.type === "removed").length;
  const o = t.filter((a) => a.type === "changed").length;
  const e = [];
  if (n > 0) {
    e.push(`${n} added`);
  }
  if (o > 0) {
    e.push(`${o} changed`);
  }
  if (s > 0) {
    e.push(`${s} removed`);
  }
  return e.join(", ");
}
function W(t) {
  const n = [];
  n.push("# Design Changelog");
  n.push(`Generated: ${new Date().toLocaleString()}`);
  n.push("");
  n.push("## Version Comparison");
  n.push(`- From: ${t.fromName} (${new Date(t.fromTimestamp).toLocaleString()})`);
  n.push(`- To: ${t.toName} (${new Date(t.toTimestamp).toLocaleString()})`);
  n.push("");
  n.push("## Summary");
  n.push(t.summary);
  n.push("");
  const s = new Map();
  for (const o of t.changes) {
    const e = s.get(o.category) || [];
    e.push(o);
    s.set(o.category, e);
  }
  for (const [o, e] of s) {
    n.push(`## ${$[o]}`);
    for (const a of e) {
      const i = a.type === "added" ? "+" : a.type === "removed" ? "-" : "~";
      n.push(`${i} ${a.description}`);
    }
    n.push("");
  }
  return n.join(`
`);
}
function B(t) {
  const n = new Map();
  for (const s of t) {
    const o = n.get(s.category) || [];
    o.push(s);
    n.set(s.category, o);
  }
  return n;
}
export { $ as CATEGORY_LABELS, W as exportDiffAsChangelog, w as generateDesignDiff, B as groupChangesByCategory };
