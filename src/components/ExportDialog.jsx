import { j as e } from "../vendor/reactflow.js";
import {
  r,
  be as $,
  at as M,
  K as H,
  z as F,
  aL as q,
  bf as K,
  bg as G,
  k as J,
  aS as U,
  bh as V,
  an as X,
  D as P,
  X as Y,
  d as Z,
  q as Q,
  x as _Component2,
  h as _Component3,
  bi as _Component4,
  bj as _Component5,
} from "../vendor/icons.js";
import "../vendor/cjs-helpers.js";
const T = {
  hld: {
    format: "word",
    template: "standard-hld",
  },
  lld: {
    format: "word-lld",
    template: "technical-summary",
  },
  executive: {
    format: "word",
    template: "executive-brief",
  },
  runbook: {
    format: "word-runbook",
    template: "standard-hld",
  },
  adoption: {
    format: "word-adoption",
    template: "standard-hld",
  },
  "document-pack": {
    format: "word-pack",
    template: "standard-hld",
  },
  sow: {
    format: "sow",
    template: "standard-hld",
  },
  excel: {
    format: "excel",
    template: "standard-hld",
  },
  drawio: {
    format: "drawio",
    template: "standard-hld",
  },
  json: {
    format: "json",
    template: "standard-hld",
  },
  "bringup-json": {
    format: "bringup-json",
    template: "standard-hld",
  },
  "wld-json": {
    format: "wld-json",
    template: "standard-hld",
  },
};
const ne = [
  {
    id: "document-pack",
    name: "Document Pack",
    description: "Complete bundle: HLD + LLD + Executive Brief in one ZIP download",
    icon: $,
    color: "text-emerald-400",
    sections: [
      "HLD — Full High-Level Design",
      "LLD — IP Allocations & Deployment Specs",
      "Executive Brief — Stakeholder Summary",
    ],
  },
  {
    id: "hld",
    name: "Standard HLD",
    description: "Complete high-level design with all sections",
    icon: M,
    color: "text-blue-400",
    sections: [
      "Cover Page",
      "Document Control",
      "Table of Contents",
      "Executive Summary",
      "Design Overview",
      "Management Domain",
      "Compute Design",
      "Storage Design",
      "Network Design",
      "Operations & Automation",
      "Workload Domains",
      "Resource Sizing",
      "Appendices",
      "Glossary",
    ],
  },
  {
    id: "lld",
    name: "Technical Summary",
    description: "Detailed IP allocations, hostnames, and deployment specs",
    icon: H,
    color: "text-purple-400",
    sections: [
      "Document Overview",
      "ESX Host Configuration",
      "Management Appliances",
      "Workload Appliances",
      "Network Configuration",
      "DNS & NTP",
      "Resource Summary",
    ],
  },
  {
    id: "executive",
    name: "Executive Brief",
    description: "High-level overview for stakeholders and decision makers",
    icon: F,
    color: "text-cyan-400",
    sections: ["Executive Summary", "Key Design Highlights", "Resource Overview"],
  },
  {
    id: "runbook",
    name: "Operations Runbook",
    description: "Day-2 operations guide for infrastructure teams",
    icon: q,
    color: "text-amber-400",
    sections: [
      "Operational Overview",
      "Day-2 Procedures",
      "Monitoring & Alerting",
      "Backup & Recovery",
      "Troubleshooting",
    ],
  },
];
const ie = {
  id: "sow",
  name: "Statement of Work",
  description: "Client-ready SOW: scope, deliverables, timeline, resources, and pricing (Enterprise · 9.1)",
  icon: K,
  color: "text-rose-400",
  sections: [
    "Scope of Work",
    "Deliverables",
    "Timeline & Phase Estimates",
    "Resource Requirements",
    "Pricing",
    "Assumptions & Exclusions",
  ],
};
const ae = {
  id: "adoption",
  name: "Adoption Plan",
  description: "Phased rollout plan: waves, pilot, go-live criteria, training & readiness",
  icon: G,
  color: "text-teal-400",
  sections: [
    "Adoption Approach",
    "Phased Rollout / Migration Waves",
    "Workload Prioritisation",
    "Pilot Scope",
    "Go-Live Criteria",
    "Training Requirements",
    "Operational Readiness Checklist",
    "Dependency Mapping",
    "Indicative Timeline",
  ],
};
const A = [
  {
    id: "excel",
    name: "Excel",
    icon: J,
    color: "text-green-400",
    description: "Spreadsheet data",
  },
  {
    id: "drawio",
    name: "draw.io",
    icon: U,
    color: "text-orange-400",
    description: "Architecture diagram",
  },
  {
    id: "json",
    name: "JSON",
    icon: V,
    color: "text-cyan-400",
    description: "Backup & restore",
  },
];
const le = {
  id: "bringup-json",
  name: "VCF Bringup JSON (9.1)",
  icon: X,
  color: "text-blueprint-cyan",
  description: "VCF 9.1 Installer Day-0 bringup",
};
const wldJson = {
  id: "wld-json",
  name: "VCF Workload Domain JSON (9.1)",
  icon: X,
  color: "text-blueprint-cyan",
  description: "SDDC Manager API: network pool, host commission and domain specs",
};
const L = "vcf_deployment_planner_last_export_option";
function me({
  isOpen: l,
  onClose: i,
  onExport: I,
  designName: R,
  isFleetMode: x = false,
  instances: o = [],
  activeInstanceId: u = "current",
  hasDecisions: v = false,
  showBringupJson: y = false,
  showSow: N = false,
  showAdoptionPlan: k = false,
}) {
  const w = y ? [...A, le, wldJson] : A;
  const b = [...ne, ...(N ? [ie] : []), ...(k ? [ae] : [])];
  const [s, S] = r.useState(() => {
    const t = localStorage.getItem(L);
    if (((t === "bringup-json" || t === "wld-json") && !y) || (t === "sow" && !N) || (t === "adoption" && !k)) {
      return "hld";
    } else if (t && t in T) {
      return t;
    } else {
      return "hld";
    }
  });
  const [d, B] = r.useState(false);
  const [p, z] = r.useState(false);
  const [a, D] = r.useState("callout");
  const [h, O] = r.useState(false);
  const C = x && o.length > 1;
  const [c, m] = r.useState(C ? "all-instances" : u);
  r.useEffect(() => {
    if (x && o.length > 1) {
      m("all-instances");
    } else {
      m(u);
    }
  }, [x, o.length, u]);
  r.useEffect(() => {
    localStorage.setItem(L, s);
  }, [s]);
  r.useEffect(() => {
    O(false);
  }, [s]);
  const g = r.useRef(null);
  r.useEffect(() => {
    if (l && g.current) {
      g.current.focus();
    }
  }, [l]);
  r.useEffect(() => {
    if (!l) {
      return;
    }
    const t = (n) => {
      if (n.key === "Escape") {
        i();
      }
    };
    document.addEventListener("keydown", t);
    return () => document.removeEventListener("keydown", t);
  }, [l, i]);
  if (!l) {
    return null;
  }
  const f = ["hld", "lld", "executive", "runbook", "document-pack", "sow", "adoption"].includes(s);
  const E = b.find((t) => t.id === s);
  const j = [...b, ...w].find((t) => t.id === s);
  const _ = (j == null ? undefined : j.name) || "Export";
  const W = () => {
    const t = T[s];
    const n = t.format === "word" || t.format === "word-lld" || t.format === "word-runbook";
    I(t.format, t.template, c, n && v ? a : undefined);
    i();
  };
  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center"
      role="dialog"
      aria-modal="true"
      aria-labelledby="export-dialog-title"
    >
      <div className="absolute inset-0 bg-black/70" onClick={i} />
      <div className="relative bp-card w-full max-w-2xl mx-4 border border-blueprint-border max-h-[90vh] overflow-hidden flex flex-col">
        <div className="flex items-center justify-between p-4 border-b border-blueprint-border shrink-0">
          <div className="flex items-center gap-3">
            <P className="text-blueprint-cyan" size={24} />
            <div>
              <h2 id="export-dialog-title" className="text-lg font-semibold text-blueprint-white">
                Export Design
              </h2>
              <p className="text-sm text-blueprint-text-dim">{R}</p>
            </div>
          </div>
          <button
            onClick={i}
            className="p-2 hover:bg-blueprint-bg-hover rounded-lg transition-colors text-blueprint-text-dim hover:text-blueprint-white"
          >
            <Y size={20} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto p-4 space-y-6">
          <div>
            <label className="block text-sm font-medium text-blueprint-text-secondary mb-3">Documents</label>
            <div className="space-y-2">
              {b.map((t) => {
                const _Component = t.icon;
                return (
                  <label
                    className={`flex items-start gap-3 p-3 border rounded-lg cursor-pointer transition-colors ${s === t.id ? "border-blueprint-cyan/50 bg-blueprint-cyan/10" : "border-blueprint-border hover:border-blueprint-text-dim"}`}
                    key={t.id}
                  >
                    <input
                      type="radio"
                      name="exportOption"
                      value={t.id}
                      checked={s === t.id}
                      onChange={() => S(t.id)}
                      className="mt-1 accent-blueprint-cyan"
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <_Component size={18} className={t.color} />
                          <span className="font-medium text-blueprint-white">{t.name}</span>
                        </div>
                        <span className="text-xs bg-blueprint-bg-hover text-blueprint-text-dim px-2 py-1 rounded-sm">
                          {t.sections.length} sections
                        </span>
                      </div>
                      <p className="text-sm text-blueprint-text-dim mt-1">{t.description}</p>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>
          {C && (
            <div>
              <label className="block text-sm font-medium text-blueprint-text-secondary mb-3">Export Scope</label>
              <div className="space-y-2">
                <label
                  className={`flex items-start gap-3 p-3 border rounded-lg cursor-pointer transition-colors ${c === "all-instances" ? "border-blueprint-cyan/50 bg-blueprint-cyan/10" : "border-blueprint-border hover:border-blueprint-text-dim"}`}
                >
                  <input
                    type="radio"
                    name="exportScope"
                    value="all-instances"
                    checked={c === "all-instances"}
                    onChange={() => m("all-instances")}
                    className="mt-1 accent-blueprint-cyan"
                  />
                  <div className="flex-1">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Z size={18} className="text-blueprint-cyan" />
                        <span className="font-medium text-blueprint-white">All Instances (Fleet Document)</span>
                      </div>
                      <span className="text-xs bg-blueprint-bg-hover text-blueprint-text-dim px-2 py-1 rounded-sm">
                        {o.length} instances
                      </span>
                    </div>
                    <p className="text-sm text-blueprint-text-dim mt-1">
                      Complete fleet documentation with shared infrastructure first, then instance-specific sections.
                    </p>
                  </div>
                </label>
                <div className="flex items-center gap-3 py-2">
                  <div className="flex-1 h-px bg-blueprint-border" />
                  <span className="text-xs text-blueprint-text-dim">or export individual instance</span>
                  <div className="flex-1 h-px bg-blueprint-border" />
                </div>
                {o.map((t) => (
                  <label
                    className={`flex items-start gap-3 p-3 border rounded-lg cursor-pointer transition-colors ${c === t.id ? "border-blueprint-cyan/50 bg-blueprint-cyan/10" : "border-blueprint-border hover:border-blueprint-text-dim"}`}
                    key={t.id}
                  >
                    <input
                      type="radio"
                      name="exportScope"
                      value={t.id}
                      checked={c === t.id}
                      onChange={() => m(t.id)}
                      className="mt-1 accent-blueprint-cyan"
                    />
                    <div className="flex-1">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          {t.role === "primary" ? (
                            <Q size={18} className="text-blueprint-cyan" />
                          ) : (
                            <_Component2 size={18} className="text-blueprint-amber" />
                          )}
                          <span className="font-medium text-blueprint-white">{t.name}</span>
                          <span
                            className={`text-xs px-1.5 py-0.5 rounded ${t.role === "primary" ? "bg-blueprint-cyan/20 text-blueprint-cyan" : "bg-blueprint-amber/20 text-blueprint-amber"}`}
                          >
                            {t.role === "primary" ? "Primary" : "Secondary"}
                          </span>
                        </div>
                        <span className="text-xs text-blueprint-text-dim">{t.hostCount} hosts</span>
                      </div>
                      <p className="text-sm text-blueprint-text-dim mt-1">
                        {t.role === "primary"
                          ? "Full documentation including Operations & Automation components."
                          : "Instance-specific documentation. Operations & Automation managed by fleet primary."}
                      </p>
                    </div>
                  </label>
                ))}
              </div>
            </div>
          )}
          {E && (
            <div>
              <button
                onClick={() => B(!d)}
                className="flex items-center gap-2 text-sm text-blueprint-text-secondary hover:text-blueprint-cyan transition-colors"
              >
                <span>{d ? "Hide" : "Show"} included sections</span>
                <svg
                  className={`w-4 h-4 transition-transform ${d ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {d && (
                <div className="mt-3 p-3 bg-blueprint-bg-hover rounded-lg border border-blueprint-border">
                  <ul className="grid grid-cols-2 gap-2">
                    {E.sections.map((t) => (
                      <li className="flex items-center gap-2 text-sm text-blueprint-text-secondary" key={t}>
                        <_Component3 size={14} className="text-green-400 shrink-0" />
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
          {v && (s === "hld" || s === "executive" || s === "document-pack") && (
            <div>
              <button
                onClick={() => z(!p)}
                className="flex items-center gap-2 text-sm text-blueprint-text-secondary hover:text-blueprint-cyan transition-colors"
              >
                <span>Decision rendering style{!p && a === "table" ? " (Section Table)" : ""}</span>
                <svg
                  className={`w-4 h-4 transition-transform ${p ? "rotate-180" : ""}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </button>
              {p && (
                <div className="grid grid-cols-2 gap-2 mt-3">
                  <label
                    className={`flex items-center gap-3 p-3 border rounded-lg cursor-pointer transition-colors ${a === "callout" ? "border-blueprint-cyan/50 bg-blueprint-cyan/10" : "border-blueprint-border hover:border-blueprint-text-dim"}`}
                  >
                    <input
                      type="radio"
                      name="decisionStyle"
                      value="callout"
                      checked={a === "callout"}
                      onChange={() => D("callout")}
                      className="accent-blueprint-cyan"
                    />
                    <_Component4 size={18} className="text-blueprint-cyan shrink-0" />
                    <div>
                      <span className="font-medium text-blueprint-white text-sm">Inline Callout</span>
                      <p className="text-xs text-blueprint-text-dim">Shaded box in each section</p>
                    </div>
                  </label>
                  <label
                    className={`flex items-center gap-3 p-3 border rounded-lg cursor-pointer transition-colors ${a === "table" ? "border-blueprint-cyan/50 bg-blueprint-cyan/10" : "border-blueprint-border hover:border-blueprint-text-dim"}`}
                  >
                    <input
                      type="radio"
                      name="decisionStyle"
                      value="table"
                      checked={a === "table"}
                      onChange={() => D("table")}
                      className="accent-blueprint-cyan"
                    />
                    <_Component5 size={18} className="text-blueprint-cyan shrink-0" />
                    <div>
                      <span className="font-medium text-blueprint-white text-sm">Section Table</span>
                      <p className="text-xs text-blueprint-text-dim">Compact table per section</p>
                    </div>
                  </label>
                </div>
              )}
            </div>
          )}
          <div>
            <label className="block text-sm font-medium text-blueprint-text-secondary mb-3">Data Exports</label>
            <div className="grid grid-cols-3 gap-2">
              {w.map((t) => {
                const _Component6 = t.icon;
                return (
                  <label
                    className={`flex items-center gap-3 p-3 border rounded-lg cursor-pointer transition-colors ${s === t.id ? "border-blueprint-cyan/50 bg-blueprint-cyan/10" : "border-blueprint-border hover:border-blueprint-text-dim"}`}
                    key={t.id}
                  >
                    <input
                      type="radio"
                      name="exportOption"
                      value={t.id}
                      checked={s === t.id}
                      onChange={() => S(t.id)}
                      className="accent-blueprint-cyan"
                    />
                    <_Component6 size={20} className={t.color} />
                    <div className="flex-1">
                      <span className="font-medium text-blueprint-white text-sm">{t.name}</span>
                      <p className="text-xs text-blueprint-text-dim">{t.description}</p>
                    </div>
                  </label>
                );
              })}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-3 p-4 border-t border-blueprint-border bg-blueprint-bg-hover shrink-0">
          {f && (
            <label className="flex items-start gap-2 text-xs text-blueprint-text-dim mr-auto max-w-xs cursor-pointer select-none">
              <input
                type="checkbox"
                checked={h}
                onChange={(t) => O(t.target.checked)}
                className="mt-0.5 accent-blueprint-cyan shrink-0"
              />
              <span>
                All pricing figures are indicative estimates. I will verify costs with Broadcom or an authorised
                reseller before making procurement decisions.
              </span>
            </label>
          )}
          <div className="flex gap-3 shrink-0 ml-auto">
            <button
              onClick={i}
              className="px-4 py-2 text-blueprint-text-secondary hover:bg-blueprint-bg-card rounded-lg transition-colors"
            >
              Cancel
            </button>
            <button
              ref={g}
              onClick={W}
              disabled={f && !h}
              className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-colors font-medium ${f && !h ? "bg-blueprint-cyan/40 text-white/60 cursor-not-allowed" : "bg-blueprint-cyan hover:bg-blueprint-cyan/90 text-white"}`}
            >
              <P size={18} />
              Export {_}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
export { me as default };
