const d = [
  {
    name: "SDDC Manager",
    vcpus: 4,
    ramGB: 16,
    storageGB: 931,
    count: 1,
  },
  {
    name: "vCenter Server",
    vcpus: 8,
    ramGB: 28,
    storageGB: 915,
    count: 1,
  },
  {
    name: "NSX Manager",
    vcpus: 6,
    ramGB: 24,
    storageGB: 300,
    count: 3,
  },
  {
    name: "NSX Edge (Medium)",
    vcpus: 4,
    ramGB: 8,
    storageGB: 200,
    count: 2,
  },
  {
    name: "VCF Operations",
    vcpus: 8,
    ramGB: 32,
    storageGB: 500,
    count: 1,
  },
  {
    name: "VCF Automation",
    vcpus: 24,
    ramGB: 96,
    storageGB: 246,
    count: 1,
  },
];
const v = [
  {
    name: "VCF Operations for Logs",
    vcpus: 8,
    ramGB: 16,
    storageGB: 530,
    count: 1,
    optional: true,
  },
];
const V = [
  {
    name: "NSX Edge (Medium)",
    vcpus: 4,
    ramGB: 8,
    storageGB: 200,
    count: 2,
  },
];
function f(e) {
  return [];
}
function S(e) {
  return e.reduce(
    (r, o) => ({
      vcpus: r.vcpus + o.vcpus * o.count,
      ramGB: r.ramGB + o.ramGB * o.count,
      storageGB: r.storageGB + o.storageGB * o.count,
    }),
    {
      vcpus: 0,
      ramGB: 0,
      storageGB: 0,
    },
  );
}
function C(e, r = false, o) {
  let t;
  if (e === "management-domain") {
    t = [...d];
    if (r) {
      t = [...t, ...v];
    }
  } else {
    t = [...V];
    t = [...t, ...f()];
  }
  const a = S(t);
  return {
    mode: e,
    appliances: t,
    totalVcpus: a.vcpus,
    totalRamGB: a.ramGB,
    totalStorageGB: a.storageGB,
  };
}
function R(e) {
  const r = e.parsedHosts.reduce((n, s) => n + s.totalCores * 2, 0);
  const o = e.parsedHosts.reduce((n, s) => n + s.ramGB, 0);
  const t = e.parsedDatastores.reduce((n, s) => n + s.capacityTB, 0);
  const a = e.infrastructureSummary;
  const u = (a == null ? undefined : a.totalVCPUs) || 0;
  const l = Math.round(((a == null ? undefined : a.totalMemoryMB) || 0) / 1024);
  const i = e.parsedDatastores.reduce((n, s) => n + (s.capacityTB - s.freeTB), 0);
  return {
    totalVcpus: r,
    totalRamGB: o,
    totalStorageTB: t,
    usedVcpus: u,
    usedRamGB: l,
    usedStorageTB: i,
    availableVcpus: r - u,
    availableRamGB: o - l,
    availableStorageTB: t - i,
  };
}
function h(e, r, o = false) {
  const t = R(e);
  const a = C(r, o);
  const u = t.availableVcpus - a.totalVcpus;
  const l = t.availableRamGB - a.totalRamGB;
  const i = t.availableStorageTB - a.totalStorageGB / 1024;
  const n = 0.1;
  const s = u >= t.totalVcpus * n;
  const B = l >= t.totalRamGB * n;
  const p = i >= t.totalStorageTB * n;
  const G = t.totalVcpus > 0 ? Math.round(((t.usedVcpus + a.totalVcpus) / t.totalVcpus) * 100) : 0;
  const m = t.totalRamGB > 0 ? Math.round(((t.usedRamGB + a.totalRamGB) / t.totalRamGB) * 100) : 0;
  const g =
    t.totalStorageTB > 0 ? Math.round(((t.usedStorageTB + a.totalStorageGB / 1024) / t.totalStorageTB) * 100) : 0;
  const c = [];
  if (!s) {
    c.push(`Insufficient vCPU capacity: need ${a.totalVcpus} vCPUs, only ${Math.round(t.availableVcpus)} available`);
  }
  if (!B) {
    c.push(`Insufficient RAM: need ${a.totalRamGB} GB, only ${Math.round(t.availableRamGB)} GB available`);
  }
  if (!p) {
    c.push(
      `Insufficient storage: need ${(a.totalStorageGB / 1024).toFixed(1)} TB, only ${t.availableStorageTB.toFixed(1)} TB available`,
    );
  }
  if (m > 80) {
    c.push(`High projected RAM utilization: ${m}% after VCF deployment`);
  }
  if (G > 80) {
    c.push(`High projected vCPU utilization: ${G}% after VCF deployment`);
  }
  return {
    mode: r,
    resources: t,
    requirements: a,
    hasEnoughVcpus: s,
    hasEnoughRam: B,
    hasEnoughStorage: p,
    isValid: s && B && p,
    vcpuHeadroom: u,
    ramHeadroomGB: l,
    storageHeadroomTB: i,
    projectedVcpuUtilization: G,
    projectedRamUtilization: m,
    projectedStorageUtilization: g,
    warnings: c,
  };
}
export { C as g, h as v };
