import { j as e } from "../vendor/reactflow.js";
import {
  r as o,
  K as O,
  a1 as $,
  e as L,
  aQ as _Component7,
  aj as _Component8,
  aR as _Component9,
  g as _Component0,
  C as _Component1,
  a6 as _Component10,
  a9 as _Component11,
  X as _Component12,
  as as _Component6,
  ai as _Component5,
  N as _Component4,
  aq as _Component3,
  ah as _Component2,
  q as _Component,
} from "../vendor/icons.js";
import { a as f, m as he, s as v, R as je, T as ye, U as A, W as fe, X as _Component13 } from "../main.jsx";
import { a as C, g as Ne } from "../lib/designDecisionGenerator.jsx";
import "../vendor/cjs-helpers.js";
import "../lib/hldContent.jsx";
const M = {
  architecture: {
    bg: "bg-blue-500/10",
    text: "text-blue-400",
    border: "border-blue-500/30",
  },
  compute: {
    bg: "bg-emerald-500/10",
    text: "text-emerald-400",
    border: "border-emerald-500/30",
  },
  storage: {
    bg: "bg-purple-500/10",
    text: "text-purple-400",
    border: "border-purple-500/30",
  },
  network: {
    bg: "bg-amber-500/10",
    text: "text-amber-400",
    border: "border-amber-500/30",
  },
  security: {
    bg: "bg-red-500/10",
    text: "text-red-400",
    border: "border-red-500/30",
  },
  operations: {
    bg: "bg-slate-500/10",
    text: "text-slate-400",
    border: "border-slate-500/30",
  },
};
const W = {
  architecture: <_Component size={14} />,
  compute: <_Component2 size={14} />,
  storage: <_Component3 size={14} />,
  network: <_Component4 size={14} />,
  security: <_Component5 size={14} />,
  operations: <_Component6 size={14} />,
};
const Ce = {
  Fixed: {
    bg: "bg-blue-500/20",
    text: "text-blue-300",
  },
  Recommendation: {
    bg: "bg-emerald-500/20",
    text: "text-emerald-300",
  },
  "Customer-Provided": {
    bg: "bg-amber-500/20",
    text: "text-amber-300",
  },
};
const q = ["architecture", "compute", "storage", "network", "security", "operations"];
const N = {
  category: "architecture",
  decision: "",
  rationale: "",
  implications: "",
  decisionType: "Recommendation",
};
const De = [
  {
    id: "pci-dss",
    label: "PCI-DSS",
    description: "Payment Card Industry Data Security Standard",
  },
  {
    id: "hipaa",
    label: "HIPAA",
    description: "Health Insurance Portability and Accountability Act",
  },
  {
    id: "nist-800-53",
    label: "NIST 800-53",
    description: "NIST SP 800-53 Rev 5 Security & Privacy Controls",
  },
  {
    id: "soc2",
    label: "SOC 2",
    description: "Service Organization Control Type 2",
  },
  {
    id: "fedramp",
    label: "FedRAMP",
    description: "Federal Risk and Authorization Management Program",
  },
  {
    id: "financial",
    label: "Financial Services",
    description: "SEC/FINRA regulatory compliance",
  },
];
function ze() {
  const b = f(
    he((t) => ({
      complianceRequirements: t.design.complianceRequirements,
      designDecisions: t.design.designDecisions,
    })),
  );
  const u = v((t) => t.designDecisions);
  const m = o.useMemo(() => b.complianceRequirements || [], [b.complianceRequirements]);
  const R = f((t) => t.updateComplianceRequirements);
  const c = o.useMemo(() => {
    const t = b.designDecisions || [];
    const r = new Set(u.map((a) => a.decision));
    const l = [...u];
    for (const a of t) {
      if (!r.has(a.decision)) {
        l.push(a);
      }
    }
    return l;
  }, [u, b.designDecisions]);
  const T = v((t) => t.addDesignDecision);
  const _ = v((t) => t.updateDesignDecision);
  const D = v((t) => t.removeDesignDecision);
  const G = v((t) => t.clearDesignDecisions);
  const [p, z] = o.useState("all");
  const [X, g] = o.useState(false);
  const [h, j] = o.useState(null);
  const [s, d] = o.useState(N);
  const [Y, H] = o.useState(new Set());
  const [K, w] = o.useState(null);
  const [U, S] = o.useState(false);
  const k = o.useMemo(() => (p === "all" ? c : c.filter((t) => t.category === p)), [c, p]);
  const V = o.useMemo(() => {
    const t = {
      architecture: [],
      compute: [],
      storage: [],
      network: [],
      security: [],
      operations: [],
    };
    k.forEach((r) => {
      t[r.category].push(r);
    });
    return t;
  }, [k]);
  const E = o.useMemo(() => {
    const t = {
      architecture: 0,
      compute: 0,
      storage: 0,
      network: 0,
      security: 0,
      operations: 0,
    };
    c.forEach((r) => {
      t[r.category]++;
    });
    return t;
  }, [c]);
  const P = () => {
    const t = f.getState().design;
    Ne(t).forEach((l) => {
      if (!c.some((i) => i.category === l.category && i.decision.toLowerCase() === l.decision.toLowerCase())) {
        T(l);
      }
    });
  };
  const I = () => {
    j(null);
    d(N);
    g(true);
  };
  const B = (t) => {
    j(t);
    d({
      category: t.category,
      decision: t.decision,
      rationale: t.rationale,
      implications: t.implications,
      decisionType: t.decisionType || "Recommendation",
    });
    g(true);
  };
  const Q = () => {
    const t = A(s.category);
    if (h) {
      _(h.id, {
        category: s.category,
        decision: s.decision,
        rationale: s.rationale,
        implications: s.implications,
        decisionType: s.decisionType,
        relatedRequirements: t.length > 0 ? t : undefined,
      });
    } else {
      T({
        category: s.category,
        decision: s.decision,
        rationale: s.rationale,
        implications: s.implications,
        decisionType: s.decisionType,
        relatedRequirements: t.length > 0 ? t : undefined,
      });
    }
    g(false);
    j(null);
    d(N);
  };
  const J = (t) => {
    D(t);
    w(null);
  };
  const Z = (t) => {
    H((r) => {
      const l = new Set(r);
      if (l.has(t)) {
        l.delete(t);
      } else {
        l.add(t);
      }
      return l;
    });
  };
  const ee = o.useCallback(
    (t) => {
      const r = m;
      const a = r.includes(t) ? r.filter((n) => n !== t) : [...r, t];
      R(a);
      const y = [...(b.designDecisions || []), ...u]
        .filter(
          (n) =>
            n.category === "security" &&
            (n.decision.startsWith("PCI-DSS:") ||
              n.decision.startsWith("HIPAA:") ||
              n.decision.startsWith("NIST 800-53:") ||
              n.decision.startsWith("SOC 2:") ||
              n.decision.startsWith("FedRAMP:") ||
              n.decision.startsWith("Financial:") ||
              n.decision.startsWith("Multi-framework compliance:")),
        )
        .map((n) => n.id);
      for (const n of y) {
        D(n);
        const x = f.getState().removeDesignDecision;
        x(n);
      }
      if (a.length > 0) {
        const n = je(a);
        const x = ye(n);
        const te = f.getState().addDesignDecision;
        for (const se of x) {
          te(se);
        }
      }
    },
    [m, b.designDecisions, u, R, D],
  );
  const F = s.decision.trim() && s.rationale.trim() && s.implications.trim();
  return (
    <div className="p-6 max-w-6xl mx-auto">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-blueprint-cyan/10 rounded-lg border border-blueprint-cyan/30">
            <O className="text-blueprint-cyan" size={24} />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-blueprint-white">Design Decisions</h1>
            <p className="text-sm text-blueprint-text-dim">
              Document and track architectural decisions for your VCF design
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={P}
            className="flex items-center gap-2 px-4 py-2 text-sm bg-blueprint-bg-hover text-blueprint-text-secondary hover:text-blueprint-white rounded-lg border border-blueprint-border hover:border-blueprint-cyan/50 transition-colors"
          >
            <$ size={16} />
            Generate Suggestions
          </button>
          <button
            onClick={I}
            className="flex items-center gap-2 px-4 py-2 text-sm bg-blueprint-cyan text-blueprint-bg font-medium rounded-lg hover:bg-blueprint-cyan/90 transition-colors"
          >
            <L size={16} />
            Add Decision
          </button>
        </div>
      </div>
      <div className="flex items-center gap-2 mb-6 flex-wrap">
        <div className="flex items-center gap-2 text-sm text-blueprint-text-dim">
          <_Component7 size={14} />
          <span>Filter:</span>
        </div>
        <button
          onClick={() => z("all")}
          className={`px-3 py-1.5 text-sm rounded-lg border transition-colors ${p === "all" ? "bg-blueprint-cyan/10 text-blueprint-cyan border-blueprint-cyan/30" : "text-blueprint-text-secondary border-blueprint-border hover:border-blueprint-text-dim"}`}
        >
          All ({c.length})
        </button>
        {q.map((t) => {
          const r = M[t];
          const l = E[t];
          return (
            <button
              onClick={() => z(t)}
              className={`flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-lg border transition-colors ${p === t ? `${r.bg} ${r.text} ${r.border}` : "text-blueprint-text-secondary border-blueprint-border hover:border-blueprint-text-dim"}`}
              key={t}
            >
              {W[t]}
              <span>{C(t)}</span>
              {l > 0 && <span className="ml-1 px-1.5 py-0.5 text-xs bg-blueprint-bg-hover rounded-sm">{l}</span>}
            </button>
          );
        })}
      </div>
      <div className="mb-6 p-4 bg-blueprint-bg-card rounded-lg border border-blueprint-border">
        <div className="flex items-center gap-2 mb-3">
          <_Component8 size={18} className="text-red-400" />
          <h3 className="text-sm font-semibold text-blueprint-white">Compliance & Regulatory</h3>
          <span className="text-xs text-blueprint-text-dim">
            Toggle frameworks to generate compliance-specific design decisions
          </span>
        </div>
        <div className="flex flex-wrap gap-2">
          {De.map((t) => {
            const r = m.includes(t.id);
            return (
              <button
                onClick={() => ee(t.id)}
                className={`px-3 py-1.5 text-sm rounded-lg border transition-colors ${r ? "bg-red-500/10 text-red-400 border-red-500/30" : "text-blueprint-text-secondary border-blueprint-border hover:border-blueprint-text-dim hover:text-blueprint-text-secondary"}`}
                title={t.description}
                key={t.id}
              >
                {t.label}
              </button>
            );
          })}
        </div>
        {m.length > 0 && (
          <p className="text-xs text-blueprint-text-dim mt-2">
            {m.length} framework{m.length !== 1 ? "s" : ""} active — compliance decisions auto-generated in Security
            category
          </p>
        )}
      </div>
      {c.length === 0 && (
        <div className="text-center py-16 bg-blueprint-bg-card rounded-lg border border-blueprint-border">
          <O size={48} className="mx-auto text-blueprint-text-dim mb-4" />
          <h3 className="text-lg font-medium text-blueprint-white mb-2">No Design Decisions Yet</h3>
          <p className="text-sm text-blueprint-text-dim mb-6 max-w-md mx-auto">
            Design decisions document the key architectural choices and their rationale. Start by generating suggestions
            based on your current configuration.
          </p>
          <div className="flex items-center justify-center gap-3">
            <button
              onClick={P}
              className="flex items-center gap-2 px-4 py-2 text-sm bg-blueprint-cyan text-blueprint-bg font-medium rounded-lg hover:bg-blueprint-cyan/90 transition-colors"
            >
              <$ size={16} />
              Generate Suggestions
            </button>
            <button
              onClick={I}
              className="flex items-center gap-2 px-4 py-2 text-sm bg-blueprint-bg-hover text-blueprint-text-secondary rounded-lg border border-blueprint-border hover:border-blueprint-cyan/50 transition-colors"
            >
              <L size={16} />
              Add Manually
            </button>
          </div>
        </div>
      )}
      {k.length > 0 && (
        <div className="space-y-4">
          {Object.entries(V).map(([t, r]) => {
            if (r.length === 0) {
              return null;
            }
            const l = t;
            const a = M[l];
            return (
              <div className="space-y-2" key={t}>
                {p === "all" && (
                  <div className={`flex items-center gap-2 px-3 py-2 ${a.bg} rounded-lg border ${a.border}`}>
                    <span className={a.text}>{W[l]}</span>
                    <span className={`font-medium ${a.text}`}>{C(l)}</span>
                    <span className="text-xs text-blueprint-text-dim">({r.length})</span>
                  </div>
                )}
                {r.map((i) => {
                  const y = Y.has(i.id);
                  const n = Ce[i.decisionType || "Recommendation"];
                  return (
                    <div
                      className="bg-blueprint-bg-card rounded-lg border border-blueprint-border overflow-hidden"
                      key={i.id}
                    >
                      <div
                        className="flex items-start gap-3 p-4 cursor-pointer hover:bg-blueprint-bg-hover transition-colors"
                        onClick={() => Z(i.id)}
                      >
                        <div
                          className={`shrink-0 px-2 py-1 text-xs font-mono ${a.bg} ${a.text} rounded-sm border ${a.border}`}
                        >
                          {i.id}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <span className={`text-xs px-2 py-0.5 rounded-sm ${n.bg} ${n.text}`}>
                              {i.decisionType || "Recommendation"}
                            </span>
                          </div>
                          <p className="text-sm text-blueprint-white font-medium">{i.decision}</p>
                          {!y && <p className="text-xs text-blueprint-text-dim mt-1 line-clamp-1">{i.rationale}</p>}
                        </div>
                        <div className="flex items-center gap-1 shrink-0">
                          <button
                            onClick={(x) => {
                              x.stopPropagation();
                              B(i);
                            }}
                            className="p-1.5 text-blueprint-text-dim hover:text-blueprint-cyan rounded-sm transition-colors"
                            title="Edit"
                          >
                            <_Component9 size={14} />
                          </button>
                          <button
                            onClick={(x) => {
                              x.stopPropagation();
                              w(i.id);
                            }}
                            className="p-1.5 text-blueprint-text-dim hover:text-red-400 rounded-sm transition-colors"
                            title="Delete"
                          >
                            <_Component0 size={14} />
                          </button>
                          <_Component1
                            size={16}
                            className={`text-blueprint-text-dim transition-transform ${y ? "rotate-180" : ""}`}
                          />
                        </div>
                      </div>
                      {y && (
                        <div className="px-4 pb-4 pt-0 border-t border-blueprint-border/50 space-y-3">
                          <div>
                            <h4 className="text-xs font-medium text-blueprint-text-dim uppercase tracking-wide mb-1">
                              Rationale
                            </h4>
                            <p className="text-sm text-blueprint-text-secondary">{i.rationale}</p>
                          </div>
                          <div>
                            <h4 className="text-xs font-medium text-blueprint-text-dim uppercase tracking-wide mb-1">
                              Implications
                            </h4>
                            <p className="text-sm text-blueprint-text-secondary">{i.implications}</p>
                          </div>
                          <div>
                            <h4 className="text-xs font-medium text-blueprint-text-dim uppercase tracking-wide mb-1">
                              Linked Document Sections
                            </h4>
                            <div className="flex flex-wrap gap-1">
                              {A(i.category).map((x) => (
                                <span
                                  className="px-2 py-0.5 text-xs bg-blueprint-cyan/10 text-blueprint-cyan rounded-sm border border-blueprint-cyan/20"
                                  key={x}
                                >
                                  {x}
                                </span>
                              ))}
                            </div>
                          </div>
                          <div className="text-xs text-blueprint-text-dim pt-2 border-t border-blueprint-border/30">
                            Created: {new Date(i.createdAt).toLocaleDateString()}
                            {i.updatedAt !== i.createdAt && (
                              <e.Fragment> · Updated: {new Date(i.updatedAt).toLocaleDateString()}</e.Fragment>
                            )}
                          </div>
                        </div>
                      )}
                      {K === i.id && (
                        <div className="px-4 py-3 bg-red-500/10 border-t border-red-500/30 flex items-center justify-between">
                          <div className="flex items-center gap-2 text-red-400">
                            <_Component10 size={16} />
                            <span className="text-sm">Delete this decision?</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <button
                              onClick={() => w(null)}
                              className="px-3 py-1 text-xs text-blueprint-text-secondary hover:text-blueprint-white rounded-sm border border-blueprint-border"
                            >
                              Cancel
                            </button>
                            <button
                              onClick={() => J(i.id)}
                              className="px-3 py-1 text-xs text-red-400 hover:text-red-300 rounded-sm border border-red-500/30 bg-red-500/10"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            );
          })}
        </div>
      )}
      {c.length > 0 && (
        <div className="mt-6 p-4 bg-blueprint-bg-card rounded-lg border border-blueprint-border">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-2">
                <_Component11 size={16} className="text-blueprint-cyan" />
                <span className="text-sm text-blueprint-text-secondary">
                  <strong className="text-blueprint-white">{c.length}</strong> decisions documented
                </span>
              </div>
              <div className="text-xs text-blueprint-text-dim">
                {Object.entries(E)
                  .filter(([, t]) => t > 0)
                  .map(([t, r]) => `${C(t)}: ${r}`)
                  .join(" · ")}
              </div>
            </div>
            {c.length > 0 && (
              <button
                onClick={() => S(true)}
                className="text-xs text-blueprint-text-dim hover:text-red-400 transition-colors"
              >
                Clear All
              </button>
            )}
          </div>
        </div>
      )}
      {X && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-blueprint-bg-card border border-blueprint-border rounded-lg w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between p-4 border-b border-blueprint-border">
              <h2 className="text-lg font-semibold text-blueprint-white">{h ? "Edit Decision" : "Add Decision"}</h2>
              <button
                onClick={() => {
                  g(false);
                  j(null);
                  d(N);
                }}
                className="p-1 text-blueprint-text-dim hover:text-blueprint-white rounded-sm"
              >
                <_Component12 size={20} />
              </button>
            </div>
            <div className="p-4 space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">Category *</label>
                  <select
                    value={s.category}
                    onChange={(t) =>
                      d({
                        ...s,
                        category: t.target.value,
                      })
                    }
                    className="w-full px-3 py-2 bg-blueprint-bg border border-blueprint-border rounded-lg text-blueprint-white focus:border-blueprint-cyan focus:outline-hidden"
                  >
                    {q.map((t) => (
                      <option value={t} key={t}>
                        {C(t)}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">
                    Decision Type *
                  </label>
                  <select
                    value={s.decisionType}
                    onChange={(t) =>
                      d({
                        ...s,
                        decisionType: t.target.value,
                      })
                    }
                    className="w-full px-3 py-2 bg-blueprint-bg border border-blueprint-border rounded-lg text-blueprint-white focus:border-blueprint-cyan focus:outline-hidden"
                  >
                    <option value="Recommendation">Recommendation</option>
                    <option value="Fixed">Fixed</option>
                    <option value="Customer-Provided">Customer-Provided</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">
                  Decision Statement *
                </label>
                <textarea
                  value={s.decision}
                  onChange={(t) =>
                    d({
                      ...s,
                      decision: t.target.value,
                    })
                  }
                  placeholder="What is the design decision?"
                  rows={2}
                  className="w-full px-3 py-2 bg-blueprint-bg border border-blueprint-border rounded-lg text-blueprint-white placeholder-blueprint-text-dim focus:border-blueprint-cyan focus:outline-hidden resize-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">Rationale *</label>
                <textarea
                  value={s.rationale}
                  onChange={(t) =>
                    d({
                      ...s,
                      rationale: t.target.value,
                    })
                  }
                  placeholder="Why was this decision made?"
                  rows={3}
                  className="w-full px-3 py-2 bg-blueprint-bg border border-blueprint-border rounded-lg text-blueprint-white placeholder-blueprint-text-dim focus:border-blueprint-cyan focus:outline-hidden resize-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">Implications *</label>
                <textarea
                  value={s.implications}
                  onChange={(t) =>
                    d({
                      ...s,
                      implications: t.target.value,
                    })
                  }
                  placeholder="What are the consequences or considerations?"
                  rows={3}
                  className="w-full px-3 py-2 bg-blueprint-bg border border-blueprint-border rounded-lg text-blueprint-white placeholder-blueprint-text-dim focus:border-blueprint-cyan focus:outline-hidden resize-none"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">
                  Auto-Linked Document Sections
                </label>
                <div className="flex flex-wrap gap-1.5 min-h-[36px] px-3 py-2 bg-blueprint-bg border border-blueprint-border/50 rounded-lg">
                  {A(s.category).map((t) => (
                    <span
                      className="px-2 py-0.5 text-xs bg-blueprint-cyan/10 text-blueprint-cyan rounded-sm border border-blueprint-cyan/20"
                      key={t}
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <p className="text-xs text-blueprint-text-dim mt-1">
                  Sections are auto-mapped based on category. Change the category to update linked sections.
                </p>
              </div>
              {!h && (
                <div className="text-xs text-blueprint-text-dim">
                  Decision ID will be: <span className="font-mono text-blueprint-cyan">{fe[s.category]}-XXX</span>
                </div>
              )}
            </div>
            <div className="flex items-center justify-end gap-3 p-4 border-t border-blueprint-border">
              <button
                onClick={() => {
                  g(false);
                  j(null);
                  d(N);
                }}
                className="px-4 py-2 text-sm text-blueprint-text-secondary hover:text-blueprint-white rounded-lg border border-blueprint-border"
              >
                Cancel
              </button>
              <button
                onClick={Q}
                disabled={!F}
                className={`px-4 py-2 text-sm font-medium rounded-lg transition-colors ${F ? "bg-blueprint-cyan text-blueprint-bg hover:bg-blueprint-cyan/90" : "bg-blueprint-bg-hover text-blueprint-text-dim cursor-not-allowed"}`}
              >
                {h ? "Save Changes" : "Add Decision"}
              </button>
            </div>
          </div>
        </div>
      )}
      <_Component13
        isOpen={U}
        title="Clear All Decisions"
        message="This will permanently delete all design decisions. This action cannot be undone."
        confirmLabel="Clear All"
        cancelLabel="Cancel"
        variant="danger"
        onConfirm={() => {
          G();
          S(false);
        }}
        onCancel={() => S(false)}
      />
    </div>
  );
}
export { ze as default };
