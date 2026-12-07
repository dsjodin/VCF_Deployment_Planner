function C() {
  return crypto.randomUUID();
}
const p = ["ethernet", "emergency", "infrastructure", "environment", "application"];
const S = {
  ethernet: {
    label: "Ethernet (L2)",
    color: "text-blue-400",
    bgColor: "bg-blue-500/10",
    borderColor: "border-blue-500/30",
  },
  emergency: {
    label: "Emergency",
    color: "text-red-400",
    bgColor: "bg-red-500/10",
    borderColor: "border-red-500/30",
  },
  infrastructure: {
    label: "Infrastructure",
    color: "text-amber-400",
    bgColor: "bg-amber-500/10",
    borderColor: "border-amber-500/30",
  },
  environment: {
    label: "Environment",
    color: "text-green-400",
    bgColor: "bg-green-500/10",
    borderColor: "border-green-500/30",
  },
  application: {
    label: "Application",
    color: "text-purple-400",
    bgColor: "bg-purple-500/10",
    borderColor: "border-purple-500/30",
  },
};
const y = {
  "default-space": {
    label: "Default Space",
    description: "Global -- applies to all workloads",
  },
  project: {
    label: "Project",
    description: "Scoped to an NSX Project boundary",
  },
  vpc: {
    label: "VPC",
    description: "Scoped to a single VPC",
  },
};
const E = {
  "default-space": ["ethernet", "emergency", "infrastructure", "environment", "application"],
  project: ["infrastructure", "environment", "application"],
  vpc: ["infrastructure", "environment", "application"],
};
function g(c) {
  return c.toSorted((a, l) => {
    const s = p.indexOf(a.category);
    const r = p.indexOf(l.category);
    return s - r;
  });
}
const I = ["PCI-DSS", "HIPAA", "SOX", "FedRAMP", "ISO-27001", "NIST-800-53"];
function O(c, a, l) {
  const s = ["Any", ...a.map((o) => o.name)];
  const r = ["", ...a.map((o) => o.id)];
  const i = r.map(() =>
    r.map(() => ({
      action: l === "allow" ? "allow" : "drop",
    })),
  );
  const b = g(c);
  const d = new Set();
  for (const o of b) {
    for (const t of o.rules) {
      const f =
        t.sourceGroups.length === 0
          ? r.map((e, n) => n)
          : t.sourceGroups.map((e) => r.indexOf(e)).filter((e) => e >= 0);
      const m =
        t.destinationGroups.length === 0
          ? r.map((e, n) => n)
          : t.destinationGroups.map((e) => r.indexOf(e)).filter((e) => e >= 0);
      for (const e of f) {
        for (const n of m) {
          const u = `${e},${n}`;
          if (!d.has(u)) {
            d.add(u);
            i[e][n] = {
              action: t.action,
              ruleName: t.name,
              sectionName: o.name,
            };
          }
        }
      }
    }
  }
  return {
    labels: s,
    cells: i,
  };
}
function x() {
  return {
    tier0Gateways: [],
    tier1Gateways: [],
    edgeClusters: [],
  };
}
function A() {
  return {
    dfwEnabled: false,
    defaultRule: "allow",
    sections: [],
    securityGroups: [],
  };
}
export { I as C, S as D, y as a, E as b, O as c, x as d, A as e, C as g, g as s };
