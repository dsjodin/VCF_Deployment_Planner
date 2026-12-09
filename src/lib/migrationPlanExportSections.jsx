import { H as p, P as f, W as w } from "../texts/docxLocalized.js";
import { c as C, a as c, W as i, b as u, d as b } from "./wordCommon.jsx";
const M = {
  cold: "Cold",
  bulk: "Bulk",
  vmotion: "vMotion",
  rav: "Replication Assisted vMotion (RAV)",
};
function l(e) {
  return M[e] ?? e;
}
function r(e) {
  return e.granularity === "vm";
}
function h(e, n) {
  if (n.units.length === 0) {
    return "(none)";
  }
  if (r(e)) {
    const t = new Map();
    const o = [];
    for (const a of n.units) {
      const s = a.cluster ?? "(no cluster)";
      if (!t.has(s)) {
        o.push(s);
      }
      t.set(s, (t.get(s) ?? 0) + 1);
    }
    return o.map((a) => `${a}: ${t.get(a)} VM${t.get(a) === 1 ? "" : "s"}`).join("; ");
  }
  return n.units
    .map((t) => {
      const o = t.sourceDomain === "management" ? "mgmt" : "workload";
      return `${t.name} (${t.hostCount} hosts, ${o})`;
    })
    .join("; ");
}
function g(e) {
  return `${e.hcxRequirement.appliances.map((t) => t.name).join(" + ") || "HCX Manager"}; ≤ ${e.hcxRequirement.concurrencyCeiling} concurrent relocations/Manager`;
}
const T =
  "GROUNDED (Broadcom HCX user guide): the 50-concurrent-relocations-per-HCX-Manager ceiling, the HCX migration-type set (Bulk / vMotion / RAV / Cold), and the HCX appliance footprint. PRODUCT (VCF Deployment Planner planning heuristics): wave ordering (management-adjacent source clusters first, then workload clusters) and batch sizing. Waves are batched at CLUSTER granularity (by host count): this import did not persist per-VM inventory onto the design, so the planner batches on the finest available unit (source clusters with host counts) rather than fabricating per-VM data. Provide per-VM inventory to bound each wave directly by the 50/Manager VM-relocation ceiling.";
const V =
  "GROUNDED (Broadcom HCX user guide): the 50-concurrent-relocations-per-HCX-Manager ceiling, the HCX migration-type set (Bulk / vMotion / RAV / Cold), and the HCX appliance footprint. Waves are batched at VM granularity: each wave holds up to the grounded 50-relocations-per-HCX-Manager ceiling of VMs, so the wave bound is Broadcom-grounded rather than a heuristic. PRODUCT (VCF Deployment Planner planning heuristics): wave ordering — VMs are grouped by source cluster (keeping each cluster contiguous) and sequenced top-to-bottom.";
function d(e) {
  if (r(e)) {
    return V;
  } else {
    return T;
  }
}
const H =
  "The migration proceeds in the ordered waves below. Wave number is the cutover step: management-adjacent source clusters migrate first (infrastructure foundation), then the workload fleet. Each wave lists its source workloads, host count, the chosen HCX migration type, and the HCX appliances the moves rely on.";
const R =
  "The migration proceeds in the ordered waves below. Wave number is the cutover step: source VMs are grouped by cluster and batched into waves of up to the grounded 50-relocations-per-HCX-Manager ceiling. Each wave lists its VM breakdown, VM count, the chosen HCX migration type, and the HCX appliances the moves rely on.";
function y(e) {
  if (r(e)) {
    return R;
  } else {
    return H;
  }
}
function E(e) {
  var n;
  if (e.waves.length === 0) {
    return "No source estate has been imported yet, so the plan contains no waves. Import an RVTools brownfield estate to generate migration waves.";
  }
  if (r(e)) {
    const t = e.totalVMs ?? e.totalUnits;
    const o = e.maxVMsPerWave ?? ((n = e.waves[0]) == null ? undefined : n.hcxRequirement.concurrencyCeiling) ?? 50;
    return `The imported estate resolves to ${t} migratable source VM${t === 1 ? "" : "s"}, grouped into ${e.waves.length} migration wave${e.waves.length === 1 ? "" : "s"} of up to ${o} VM${o === 1 ? "" : "s"} each (the grounded 50-relocations-per-HCX-Manager ceiling).`;
  }
  return `The imported estate resolves to ${e.totalUnits} source cluster${e.totalUnits === 1 ? "" : "s"} totalling ${e.totalHosts} host${e.totalHosts === 1 ? "" : "s"}, grouped into ${e.waves.length} migration wave${e.waves.length === 1 ? "" : "s"} of up to ${e.maxHostsPerWave} hosts each.`;
}
const $ = ["Wave", "Cutover step", "Source workloads", "Hosts", "Migration type", "HCX requirement"];
const S = ["Wave", "Cutover step", "Source VMs", "VMs", "Migration type", "HCX requirement"];
function m(e) {
  if (r(e)) {
    return S;
  } else {
    return $;
  }
}
function v(e, n) {
  if (r(e)) {
    return String(n.vmCount ?? n.units.length);
  } else {
    return String(n.hostCount);
  }
}
function _(e, n) {
  const t = e.migrationPlan;
  if (!t) {
    return [];
  }
  const o = [
    C(
      "Migration Plan",
      (n == null ? undefined : n.headingLevel) ?? p.HEADING_2,
      (n == null ? undefined : n.pageBreakBefore) ?? false,
    ),
    c(E(t), {
      after: i.small,
    }),
  ];
  if (t.waves.length > 0) {
    o.push(
      c(y(t), {
        after: i.small,
      }),
    );
    o.push(N(t));
  }
  o.push(
    new f({
      text: d(t),
      spacing: {
        before: i.medium,
        after: i.medium,
      },
    }),
  );
  return o;
}
function N(e) {
  const n = [
    u(m(e), {
      isHeader: true,
    }),
    ...e.waves.map((t, o) =>
      u(
        [
          `Wave ${t.waveNumber}${t.oversized ? " *" : ""}`,
          String(t.waveNumber),
          h(e, t),
          v(e, t),
          l(t.migrationType),
          g(t),
        ],
        {
          rowIndex: o,
        },
      ),
    ),
  ];
  return b({
    width: {
      size: 100,
      type: w.PERCENTAGE,
    },
    rows: n,
  });
}
function A(e) {
  const n = [m(e).slice()];
  if (e.waves.length === 0) {
    n.push(["(no waves — import an RVTools brownfield estate to generate the plan)", "", "", "", "", ""]);
  } else {
    for (const t of e.waves) {
      n.push([
        `Wave ${t.waveNumber}${t.oversized ? " *" : ""}`,
        String(t.waveNumber),
        h(e, t),
        v(e, t),
        l(t.migrationType),
        g(t),
      ]);
    }
  }
  n.push(["", "", "", "", "", ""]);
  n.push([d(e), "", "", "", "", ""]);
  return n;
}
export { A as b, _ as c, l as m };
