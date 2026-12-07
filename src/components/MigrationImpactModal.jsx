import { j as e } from "../vendor/reactflow.js";
import { g as G } from "../lib/capacityValidation.jsx";
import {
  X as V,
  c as _Component3,
  a1 as M,
  e as _Component4,
  q as T,
  ar as F,
  N as S,
  bk as U,
  ah as B,
  a9 as _Component2,
  T as $,
  aq as O,
  a3 as P,
} from "../vendor/icons.js";
import "../vendor/cjs-helpers.js";
function H(a) {
  var y;
  var w;
  var C;
  const t = a.importedBaseline;
  if (!t) {
    return {
      hasBaseline: false,
      summary: {
        totalChanges: 0,
        added: 0,
        modified: 0,
        removed: 0,
      },
      compute: [],
      storage: [],
      network: [],
      operations: [],
      workloads: [],
      newCapabilities: [],
    };
  }
  const n = [];
  const s = [];
  const i = [];
  const c = [];
  const u = [];
  const r = [];
  const m = a.managementDomain.clusters.reduce((x, A) => x + A.hostCount, 0);
  const l = (y = a.managementDomain.clusters[0]) == null ? undefined : y.hostSpec;
  const p = m * ((l == null ? undefined : l.ramGB) || 0);
  const h = m * ((l == null ? undefined : l.cpuSockets) || 0) * ((l == null ? undefined : l.coresPerSocket) || 0);
  if (t.hostCount !== m) {
    n.push({
      field: "Management Hosts",
      category: "compute",
      oldValue: t.hostCount,
      newValue: m,
      changeType: "modified",
      impact: m > t.hostCount ? "positive" : "neutral",
    });
  }
  if (t.totalRamGB !== p) {
    n.push({
      field: "Total RAM",
      category: "compute",
      oldValue: `${t.totalRamGB} GB`,
      newValue: `${p} GB`,
      changeType: "modified",
      impact: p > t.totalRamGB ? "positive" : "neutral",
    });
  }
  if (t.totalCores !== h) {
    n.push({
      field: "Total pCPU Cores",
      category: "compute",
      oldValue: t.totalCores,
      newValue: h,
      changeType: "modified",
      impact: h > t.totalCores ? "positive" : "neutral",
    });
  }
  const d = a.managementDomain.storageType.type;
  if (t.storageType !== d) {
    s.push({
      field: "Storage Type",
      category: "storage",
      oldValue: t.storageType || "Unknown",
      newValue: d,
      changeType: "modified",
      impact: "positive",
    });
  }
  if (!t.hasVsan && (d === "vsan-esa" || d === "vsan-osa")) {
    r.push("vSAN Hyperconverged Storage");
  }
  const f = ((C = (w = t.networkConfig) == null ? undefined : w.vmNetworks) == null ? undefined : C.length) || 0;
  const g = a.networkConfig.vmNetworks.length;
  if (f !== g) {
    i.push({
      field: "VM Networks",
      category: "network",
      oldValue: f,
      newValue: g,
      changeType: "modified",
      impact: "neutral",
    });
  }
  if (!t.hasNsx) {
    r.push("NSX-T Software-Defined Networking");
    r.push("NSX Microsegmentation");
  }
  const o = a.managementDomain.operationsAndAutomation;
  if (o.vcfOperations.mode !== "exclude") {
    r.push("VCF Operations (Monitoring & Analytics)");
  }
  if (o.vcfAutomation.mode !== "exclude") {
    r.push("VCF Automation (Infrastructure as Code)");
  }
  if (o.vcfOperationsForLogs.mode !== "exclude") {
    r.push("VCF Operations for Logs");
  }
  const j = t.workloadDomains.length;
  const N = a.workloadDomains.length;
  if (j !== N) {
    u.push({
      field: "Workload Domains",
      category: "workload",
      oldValue: j,
      newValue: N,
      changeType: N > j ? "added" : "removed",
      impact: N > j ? "positive" : "neutral",
    });
  }
  const v = [...n, ...s, ...i, ...c, ...u];
  const R = {
    totalChanges: v.length + r.length,
    added: v.filter((x) => x.changeType === "added").length + r.length,
    modified: v.filter((x) => x.changeType === "modified").length,
    removed: v.filter((x) => x.changeType === "removed").length,
  };
  return {
    hasBaseline: true,
    baselineDate: t.capturedAt,
    sourceFile: t.sourceFileName,
    summary: R,
    compute: n,
    storage: s,
    network: i,
    operations: c,
    workloads: u,
    newCapabilities: r,
  };
}
function D(a) {
  if (typeof a == "boolean") {
    if (a) {
      return "Yes";
    } else {
      return "No";
    }
  } else if (typeof a == "number") {
    return a.toLocaleString();
  } else {
    return a;
  }
}
function L({ item: a }) {
  const t = a.changeType === "added" ? "text-green-400" : a.changeType === "removed" ? "text-red-400" : "text-blue-400";
  return (
    <div className="flex items-center justify-between py-2 border-b border-blueprint-border/50 last:border-0">
      <span className="text-blueprint-text-secondary">{a.field}</span>
      <div className="flex items-center gap-2">
        <span className="text-blueprint-text-dim">{D(a.oldValue)}</span>
        <P size={14} className={t} />
        <span className="text-blueprint-white font-medium">{D(a.newValue)}</span>
      </div>
    </div>
  );
}
function _Component5({ title: a, icon: _Component, items: n, iconColor: s = "text-blueprint-cyan" }) {
  if (n.length === 0) {
    return null;
  } else {
    return (
      <div className="mb-4">
        <h4 className="flex items-center gap-2 text-sm font-medium text-blueprint-white mb-2">
          <_Component size={16} className={s} />
          {a}
        </h4>
        <div className="bg-blueprint-bg-hover rounded-lg p-3">
          {n.map((i) => (
            <L item={i} key={i.field} />
          ))}
        </div>
      </div>
    );
  }
}
function W({ design: a }) {
  const t = a.importedBaseline;
  if (!t) {
    return null;
  }
  const n = t.importMode || "management-domain";
  const s = G(n);
  const i = t.totalCores * 2;
  const c = t.totalRamGB;
  const u = Math.round(i * 0.5);
  const r = Math.round(c * 0.5);
  const m = i - u;
  const l = c - r;
  const p = m >= s.totalVcpus;
  const h = l >= s.totalRamGB;
  const d = p && h;
  const f = Math.round(((u + s.totalVcpus) / i) * 100);
  const g = Math.round(((r + s.totalRamGB) / c) * 100);
  return (
    <div className="mb-4">
      <h4 className="flex items-center gap-2 text-sm font-medium text-blueprint-white mb-2">
        <B size={16} className="text-orange-400" />
        Capacity Analysis
      </h4>
      <div
        className={`rounded-lg p-4 border ${d ? "bg-green-500/10 border-green-500/30" : "bg-amber-500/10 border-amber-500/30"}`}
      >
        <div className="flex items-center gap-2 mb-3">
          {d ? <_Component2 size={18} className="text-green-400" /> : <$ size={18} className="text-amber-400" />}
          <span className={`font-medium ${d ? "text-green-300" : "text-amber-300"}`}>
            {d ? "Sufficient capacity for VCF deployment" : "Capacity may be constrained"}
          </span>
        </div>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="bg-blueprint-bg/50 p-3 rounded-sm">
            <div className="flex items-center gap-1 text-blueprint-text-dim text-xs mb-2">
              <B size={12} />
              <span>vCPU Capacity</span>
            </div>
            <div className="space-y-1">
              <div className="flex justify-between">
                <span className="text-blueprint-text-secondary">Total:</span>
                <span className="font-mono text-blueprint-white">{i}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-blueprint-text-secondary">Available:</span>
                <span className={`font-mono ${p ? "text-green-400" : "text-amber-400"}`}>{m}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-blueprint-text-secondary">VCF Needs:</span>
                <span className="font-mono text-blueprint-cyan">{s.totalVcpus}</span>
              </div>
              <div className="text-xs text-blueprint-text-dim mt-1">{f}% utilization after VCF</div>
            </div>
          </div>
          <div className="bg-blueprint-bg/50 p-3 rounded-sm">
            <div className="flex items-center gap-1 text-blueprint-text-dim text-xs mb-2">
              <O size={12} />
              <span>RAM Capacity</span>
            </div>
            <div className="space-y-1">
              <div className="flex justify-between">
                <span className="text-blueprint-text-secondary">Total:</span>
                <span className="font-mono text-blueprint-white">{c} GB</span>
              </div>
              <div className="flex justify-between">
                <span className="text-blueprint-text-secondary">Available:</span>
                <span className={`font-mono ${h ? "text-green-400" : "text-amber-400"}`}>{l} GB</span>
              </div>
              <div className="flex justify-between">
                <span className="text-blueprint-text-secondary">VCF Needs:</span>
                <span className="font-mono text-blueprint-cyan">{s.totalRamGB} GB</span>
              </div>
              <div className="text-xs text-blueprint-text-dim mt-1">{g}% utilization after VCF</div>
            </div>
          </div>
        </div>
        <details className="mt-3">
          <summary className="text-xs text-blueprint-text-dim cursor-pointer hover:text-blueprint-text-secondary">
            VCF appliance requirements breakdown
          </summary>
          <div className="mt-2 text-xs space-y-1 pl-3 border-l border-blueprint-border">
            {s.appliances.map((o) => (
              <div className="flex justify-between text-blueprint-text-dim" key={o.name}>
                <span>
                  {o.count}x {o.name}
                </span>
                <span className="font-mono">
                  {o.vcpus * o.count} vCPU, {o.ramGB * o.count} GB
                </span>
              </div>
            ))}
          </div>
        </details>
      </div>
    </div>
  );
}
function J({ isOpen: a, onClose: t, design: n }) {
  if (!a) {
    return null;
  }
  const s = H(n);
  if (!s.hasBaseline) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center">
        <div className="absolute inset-0 bg-black/70" onClick={t} />
        <div className="relative bp-card w-full max-w-md mx-4 p-6">
          <button
            onClick={t}
            className="absolute top-4 right-4 p-2 hover:bg-blueprint-bg-hover rounded-lg transition-colors text-blueprint-text-dim hover:text-blueprint-white"
          >
            <V size={20} />
          </button>
          <div className="text-center py-8">
            <_Component3 size={48} className="mx-auto text-blueprint-text-dim mb-4" />
            <h3 className="text-lg font-semibold text-blueprint-white mb-2">No Baseline Available</h3>
            <p className="text-blueprint-text-secondary">
              Migration impact analysis requires a baseline from an imported environment (e.g., RVTools).
            </p>
            <p className="text-blueprint-text-dim text-sm mt-4">This design was created from scratch (greenfield).</p>
          </div>
        </div>
      </div>
    );
  }
  const i = s.baselineDate ? new Date(s.baselineDate).toLocaleDateString() : "Unknown";
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/70" onClick={t} />
      <div className="relative bp-card w-full max-w-2xl mx-4 max-h-[90vh] overflow-hidden flex flex-col">
        <div className="flex items-center justify-between p-4 border-b border-blueprint-border shrink-0">
          <div>
            <h2 className="text-lg font-semibold text-blueprint-white flex items-center gap-2">
              <_Component3 className="text-blueprint-cyan" size={20} />
              Migration Impact Analysis
            </h2>
            <p className="text-sm text-blueprint-text-dim mt-1">
              Baseline: {s.sourceFile} ({i})
            </p>
          </div>
          <button
            onClick={t}
            className="p-2 hover:bg-blueprint-bg-hover rounded-lg transition-colors text-blueprint-text-dim hover:text-blueprint-white"
          >
            <V size={20} />
          </button>
        </div>
        <div className="grid grid-cols-3 gap-4 p-4 bg-blueprint-bg-hover border-b border-blueprint-border">
          <div className="text-center">
            <div className="text-2xl font-bold text-green-400">{s.summary.added}</div>
            <div className="text-xs text-blueprint-text-dim">Added</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blue-400">{s.summary.modified}</div>
            <div className="text-xs text-blueprint-text-dim">Modified</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-blueprint-text-secondary">{s.summary.totalChanges}</div>
            <div className="text-xs text-blueprint-text-dim">Total Changes</div>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-4">
          {s.newCapabilities.length > 0 && (
            <div className="mb-6">
              <h4 className="flex items-center gap-2 text-sm font-medium text-blueprint-white mb-2">
                <M size={16} className="text-amber-400" />
                New Capabilities with VCF
              </h4>
              <div className="bg-linear-to-r from-amber-500/10 to-transparent rounded-lg p-3 border border-amber-500/30">
                <ul className="space-y-2">
                  {s.newCapabilities.map((c) => (
                    <li className="flex items-center gap-2 text-sm" key={c}>
                      <_Component4 size={14} className="text-green-400 shrink-0" />
                      <span className="text-blueprint-white">{c}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}
          <_Component5 title="Compute" icon={T} items={s.compute} />
          <_Component5 title="Storage" icon={F} items={s.storage} iconColor="text-green-400" />
          <_Component5 title="Network" icon={S} items={s.network} iconColor="text-purple-400" />
          <_Component5 title="Operations" icon={U} items={s.operations} iconColor="text-amber-400" />
          {s.workloads.length > 0 && (
            <_Component5 title="Workload Domains" icon={T} items={s.workloads} iconColor="text-blue-400" />
          )}
          <W design={n} />
          <div className="mt-6 p-4 border border-dashed border-blueprint-border rounded-lg text-center">
            <p className="text-blueprint-text-dim text-sm">
              Visual side-by-side architecture comparison is not yet available
            </p>
          </div>
        </div>
        <div className="p-4 border-t border-blueprint-border bg-blueprint-bg-hover shrink-0">
          <button
            onClick={t}
            className="w-full px-4 py-2 bg-blueprint-cyan hover:bg-blueprint-cyan/90 text-white rounded-lg transition-colors font-medium"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
export { J as MigrationImpactModal, J as default };
