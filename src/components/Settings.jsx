import { j as e } from "../vendor/reactflow.js";
import {
  r as b,
  a9 as K,
  T as W,
  af as Y,
  n as q,
  M as Q,
  o as X,
  F as H,
  w as Z,
  aM as _Component,
  s as _Component2,
  g as _Component3,
  c as O,
  G as _Component4,
  aF as _Component5,
  aG as _Component6,
  aI as _Component7,
} from "../vendor/icons.js";
import {
  s as V,
  t as T,
  v as J,
  a as C,
  x as ae,
  r as le,
  y as G,
  z as oe,
  B as ce,
  E as de,
  G as me,
  H as xe,
  I as pe,
  J as be,
  f as ue,
  m as he,
  K as ge,
  M as je,
  O as U,
  P as ye,
  Q as ve,
} from "../main.jsx";
import { g as $, a as fe } from "../lib/designDecisionGenerator.jsx";
import { DOCUMENT_LANGUAGES } from "../texts/render.js";
import { c as Ne, a as we, b as Ce, e as Se, d as _, f as ke } from "../lib/licensing.jsx";
import "../vendor/cjs-helpers.js";
import "../lib/hldContent.jsx";
function Le() {
  const n = b.useRef(null);
  const { branding: c, updateBranding: l, setLogo: o, clearLogo: d, clearBranding: u } = V();
  const x = (t) => {
    var v;
    const a = (v = t.target.files) == null ? undefined : v[0];
    if (!a) {
      return;
    }
    if (a.size > 2097152) {
      T.error("Logo file must be less than 2MB");
      return;
    }
    if (!["image/png", "image/jpeg", "image/svg+xml"].includes(a.type)) {
      T.error("Logo must be PNG, JPG, or SVG format");
      return;
    }
    const r = new FileReader();
    r.onload = async (M) => {
      var N;
      const m = ((N = M.target) == null ? undefined : N.result).split(",")[1];
      const h = await J(m, a.type);
      o(h.base64, h.mimeType);
    };
    r.readAsDataURL(a);
  };
  return (
    <div className="bp-card p-6 space-y-6">
      <h2 className="bp-section-title">Company Branding</h2>
      <p className="text-sm text-blueprint-text-dim">
        Upload your company logo and details to brand exported documents.
      </p>
      <div className="space-y-4">
        <label className="block text-sm font-medium text-blueprint-text-secondary">Company Logo</label>
        <div className="flex items-start gap-6">
          <div className="w-48 h-32 border-2 border-dashed border-blueprint-border rounded-lg flex items-center justify-center bg-blueprint-bg-hover">
            {c.logoBase64 && c.logoMimeType ? (
              <img
                src={`data:${c.logoMimeType};base64,${c.logoBase64}`}
                alt="Company Logo"
                className="max-w-full max-h-full object-contain p-2"
              />
            ) : (
              <span className="text-blueprint-text-dim text-sm">No logo uploaded</span>
            )}
          </div>
          <div className="space-y-2">
            <input ref={n} type="file" accept="image/png,image/jpeg,image/svg+xml" onChange={x} className="hidden" />
            <button
              onClick={() => {
                var t;
                if ((t = n.current) == null) {
                  return undefined;
                } else {
                  return t.click();
                }
              }}
              className="bp-btn-primary"
            >
              Upload Logo
            </button>
            {c.logoBase64 && (
              <button
                onClick={d}
                className="ml-2 px-4 py-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-colors text-sm"
              >
                Remove
              </button>
            )}
            <p className="text-xs text-blueprint-text-dim">PNG, JPG, or SVG. Max 2MB.</p>
          </div>
        </div>
      </div>
      <div>
        <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">Company Name</label>
        <input
          type="text"
          value={c.companyName || ""}
          onChange={(t) =>
            l({
              companyName: t.target.value,
            })
          }
          placeholder="Your Company Name"
          className="bp-input w-full max-w-xl"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">Tagline (Optional)</label>
        <input
          type="text"
          value={c.tagline || ""}
          onChange={(t) =>
            l({
              tagline: t.target.value,
            })
          }
          placeholder="Your company tagline or description"
          className="bp-input w-full max-w-xl"
        />
      </div>
      <div>
        <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">Website (Optional)</label>
        <input
          type="url"
          value={c.website || ""}
          onChange={(t) =>
            l({
              website: t.target.value,
            })
          }
          placeholder="https://www.yourcompany.com"
          className="bp-input w-full max-w-xl"
        />
      </div>
      <div className="flex items-center gap-2">
        <input
          type="checkbox"
          id="showLogoInHeader"
          checked={c.showLogoInHeader}
          onChange={(t) =>
            l({
              showLogoInHeader: t.target.checked,
            })
          }
          className="w-4 h-4 text-blueprint-cyan bg-blueprint-bg-hover border-blueprint-border rounded-sm focus:ring-blueprint-cyan"
        />
        <label htmlFor="showLogoInHeader" className="text-sm text-blueprint-text-secondary">
          Show logo in document header (on each page)
        </label>
      </div>
      <div className="pt-4 border-t border-blueprint-border">
        <button
          onClick={u}
          className="px-4 py-2 text-red-400 border border-red-500/30 rounded-lg hover:bg-red-500/10 transition-colors text-sm"
        >
          Clear All Branding
        </button>
      </div>
    </div>
  );
}
const Pe = [
  {
    value: "internal",
    label: "Internal",
  },
  {
    value: "confidential",
    label: "Confidential",
  },
  {
    value: "public",
    label: "Public",
  },
];
function Ae() {
  const n = b.useRef(null);
  const c = C((r) => r.design.version);
  const l = C((r) => r.updateVcfVersion);
  const { documentMetadata: o, updateDocumentMetadata: d, setClientLogo: u, clearClientLogo: x } = V();
  const t = b.useMemo(() => ae(c), [c]);
  const a = b.useMemo(() => le(), []);
  const S = (r) => {
    var m;
    const v = (m = r.target.files) == null ? undefined : m[0];
    if (!v) {
      return;
    }
    if (v.size > 2097152) {
      T.error("Logo file must be less than 2MB");
      return;
    }
    if (!["image/png", "image/jpeg", "image/svg+xml"].includes(v.type)) {
      T.error("Logo must be PNG, JPG, or SVG format");
      return;
    }
    const j = new FileReader();
    j.onload = async (h) => {
      var L;
      const P = ((L = h.target) == null ? undefined : L.result).split(",")[1];
      const I = await J(P, v.type);
      u(I.base64, I.mimeType);
    };
    j.readAsDataURL(v);
  };
  return (
    <div className="bp-card p-6 space-y-6">
      <h2 className="bp-section-title">Client Information</h2>
      <p className="text-sm text-blueprint-text-dim">
        Enter client-specific details for this design engagement. This information is specific to each design.
      </p>
      <div className="space-y-4">
        <label className="block text-sm font-medium text-blueprint-text-secondary">Client Logo</label>
        <div className="flex items-start gap-6">
          <div className="w-48 h-32 border-2 border-dashed border-blueprint-border rounded-lg flex items-center justify-center bg-blueprint-bg-hover">
            {o.clientLogoBase64 && o.clientLogoMimeType ? (
              <img
                src={`data:${o.clientLogoMimeType};base64,${o.clientLogoBase64}`}
                alt="Client Logo"
                className="max-w-full max-h-full object-contain p-2"
              />
            ) : (
              <span className="text-blueprint-text-dim text-sm">No logo uploaded</span>
            )}
          </div>
          <div className="space-y-2">
            <input ref={n} type="file" accept="image/png,image/jpeg,image/svg+xml" onChange={S} className="hidden" />
            <button
              onClick={() => {
                var r;
                if ((r = n.current) == null) {
                  return undefined;
                } else {
                  return r.click();
                }
              }}
              className="bp-btn-primary"
            >
              Upload Client Logo
            </button>
            {o.clientLogoBase64 && (
              <button
                onClick={x}
                className="ml-2 px-4 py-2 bg-red-500/20 text-red-400 rounded-lg hover:bg-red-500/30 transition-colors text-sm"
              >
                Remove
              </button>
            )}
            <p className="text-xs text-blueprint-text-dim">PNG, JPG, or SVG. Max 2MB.</p>
          </div>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">Client Name</label>
          <input
            type="text"
            value={o.clientName || ""}
            onChange={(r) =>
              d({
                clientName: r.target.value,
              })
            }
            placeholder="Client Company Name"
            className="bp-input w-full"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">
            Client Contact (Optional)
          </label>
          <input
            type="text"
            value={o.clientContact || ""}
            onChange={(r) =>
              d({
                clientContact: r.target.value,
              })
            }
            placeholder="Primary contact name"
            className="bp-input w-full"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">
            Engagement Reference (Optional)
          </label>
          <input
            type="text"
            value={o.engagementRef || ""}
            onChange={(r) =>
              d({
                engagementRef: r.target.value,
              })
            }
            placeholder="e.g., ENG-2026-001"
            className="bp-input w-full"
          />
        </div>
      </div>
      <div className="pt-4 border-t border-blueprint-border">
        <h3 className="text-sm font-medium text-blueprint-text-secondary mb-3">VCF Version</h3>
        <div className="space-y-3">
          <select value={c} onChange={(r) => l(r.target.value)} className="bp-input w-full">
            {a.map((r) => (
              <option value={r.version} key={r.version}>
                {r.displayName}
              </option>
            ))}
          </select>
          {t && (
            <div
              className={`p-4 rounded-lg border ${t.status === "current" ? "border-green-500/30 bg-green-500/5" : t.status === "deprecated" ? "border-amber-500/30 bg-amber-500/5" : "border-blueprint-border bg-blueprint-bg-hover"}`}
            >
              <div className="flex items-center gap-2 mb-3">
                {t.status === "current" ? (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-sm text-xs font-medium bg-green-500/20 text-green-400">
                    <K size={12} />
                    Latest Release
                  </span>
                ) : t.status === "deprecated" ? (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-sm text-xs font-medium bg-amber-500/20 text-amber-400">
                    <W size={12} />
                    Legacy Version
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-sm text-xs font-medium bg-blue-500/20 text-blue-400">
                    <Y size={12} />
                    Supported
                  </span>
                )}
                <span className="text-xs text-blueprint-text-dim">Released {t.releaseDate}</span>
                {t.endOfGeneralSupport && (
                  <span className="text-xs text-amber-400">· Support ends {t.endOfGeneralSupport}</span>
                )}
              </div>
              <div className="space-y-2">
                <p className="text-xs font-medium text-blueprint-text-secondary">Key Features:</p>
                <ul className="space-y-1">
                  {t.features.map((r) => (
                    <li className="text-xs text-blueprint-text-dim flex items-start gap-2" key={r}>
                      <span className="text-blueprint-cyan mt-0.5">•</span>
                      {r}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="flex flex-wrap gap-2 mt-3 pt-3 border-t border-blueprint-border/50">
                {t.vsanEsaSupported && (
                  <span className="px-2 py-0.5 rounded-sm text-xs bg-blueprint-cyan/10 text-blueprint-cyan">
                    vSAN ESA
                  </span>
                )}
                {t.nsxFederationSupported && (
                  <span className="px-2 py-0.5 rounded-sm text-xs bg-purple-500/10 text-purple-400">
                    NSX Federation
                  </span>
                )}
                {t.vksSupported && (
                  <span className="px-2 py-0.5 rounded-sm text-xs bg-teal-500/10 text-teal-400">Supervisor & VKS</span>
                )}
                <span className="px-2 py-0.5 rounded-sm text-xs bg-blueprint-border text-blueprint-text-dim">
                  Min {t.minimumHosts} hosts
                </span>
              </div>
            </div>
          )}
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">
            Target Deployment Date (Optional)
          </label>
          <input
            type="date"
            value={o.targetDeploymentDate || ""}
            onChange={(r) =>
              d({
                targetDeploymentDate: r.target.value,
              })
            }
            className="bp-input w-full"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">Document Author</label>
          <input
            type="text"
            value={o.author || ""}
            onChange={(r) =>
              d({
                author: r.target.value,
              })
            }
            placeholder="Your name"
            className="bp-input w-full"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">
            Document Classification
          </label>
          <select
            value={o.documentClassification}
            onChange={(r) =>
              d({
                documentClassification: r.target.value,
              })
            }
            className="bp-input w-full"
          >
            {Pe.map((r) => (
              <option value={r.value} key={r.value}>
                {r.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">Document Language</label>
          <select
            value={o.documentLanguage || "en"}
            onChange={(r) =>
              d({
                documentLanguage: r.target.value,
              })
            }
            data-testid="document-language"
            className="bp-input w-full"
          >
            {DOCUMENT_LANGUAGES.map((r) => (
              <option value={r.value} key={r.value}>
                {r.label}
              </option>
            ))}
          </select>
          <p className="text-xs text-blueprint-text-dim mt-1">
            Applies to the Word documents: Standard HLD, Technical Summary, Executive Brief and Operations Runbook.
            Names and values from the design, and decisions you edited, are exported as written.
          </p>
        </div>
      </div>
      <div className="pt-4 border-t border-blueprint-border">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h3 className="text-sm font-medium text-blueprint-text-secondary">Document Version</h3>
            <p className="text-2xl font-bold text-blueprint-cyan">{o.documentVersion}</p>
          </div>
        </div>
        {o.versionHistory.length > 0 && (
          <div>
            <h4 className="text-sm font-medium text-blueprint-text-secondary mb-2">Version History</h4>
            <div className="border border-blueprint-border rounded-lg overflow-hidden">
              <table className="min-w-full divide-y divide-blueprint-border">
                <thead className="bg-blueprint-bg-hover">
                  <tr>
                    <th className="px-4 py-2 text-left text-xs font-medium text-blueprint-text-dim uppercase">
                      Version
                    </th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-blueprint-text-dim uppercase">Date</th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-blueprint-text-dim uppercase">
                      Author
                    </th>
                    <th className="px-4 py-2 text-left text-xs font-medium text-blueprint-text-dim uppercase">
                      Changes
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-blueprint-bg-card divide-y divide-blueprint-border">
                  {o.versionHistory.map((r) => (
                    <tr key={`${r.version}-${r.date}`}>
                      <td className="px-4 py-2 text-sm text-blueprint-white">{r.version}</td>
                      <td className="px-4 py-2 text-sm text-blueprint-text-secondary">{r.date}</td>
                      <td className="px-4 py-2 text-sm text-blueprint-text-secondary">{r.author || "-"}</td>
                      <td className="px-4 py-2 text-sm text-blueprint-text-secondary">{r.changes}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
const Me = [
  {
    value: "architecture",
    label: "Architecture",
  },
  {
    value: "compute",
    label: "Compute",
  },
  {
    value: "storage",
    label: "Storage",
  },
  {
    value: "network",
    label: "Network",
  },
  {
    value: "security",
    label: "Security",
  },
  {
    value: "operations",
    label: "Operations",
  },
];
const Ie = [
  {
    value: "Fixed",
    label: "Fixed",
    description: "Non-negotiable requirement",
  },
  {
    value: "Recommendation",
    label: "Recommendation",
    description: "Best practice recommendation",
  },
  {
    value: "Customer-Provided",
    label: "Customer-Provided",
    description: "Customer-specified requirement",
  },
];
function Re() {
  const [n, c] = b.useState(false);
  const [l, o] = b.useState(null);
  const [d, u] = b.useState(false);
  const [x, t] = b.useState([]);
  const a = C((s) => s.design.designDecisions);
  const { designDecisions: S, addDesignDecision: r, updateDesignDecision: v, removeDesignDecision: M } = V();
  const j = b.useMemo(() => {
    const s = a || [];
    const p = new Set(S.map((y) => y.decision));
    const g = [...S];
    for (const y of s) {
      if (!p.has(y.decision)) {
        g.push(y);
      }
    }
    return g;
  }, [S, a]);
  b.useEffect(() => {
    if (j.length === 0) {
      const s = C.getState().design;
      $(s).forEach((g) => {
        r({
          category: g.category,
          decision: g.decision,
          rationale: g.rationale,
          implications: g.implications,
          templateId: g.templateId,
          params: g.params,
        });
      });
    }
  }, [j.length, r]);
  const [m, h] = b.useState({
    category: "architecture",
    decision: "",
    rationale: "",
    implications: "",
    decisionType: "Recommendation",
  });
  const N = () => {
    if (l) {
      v(l.id, m);
      o(null);
    } else {
      r(m);
    }
    h({
      category: "architecture",
      decision: "",
      rationale: "",
      implications: "",
      decisionType: "Recommendation",
    });
    c(false);
  };
  const P = (s) => {
    o(s);
    h({
      category: s.category,
      decision: s.decision,
      rationale: s.rationale,
      implications: s.implications,
      decisionType: s.decisionType || "Recommendation",
    });
    c(true);
  };
  const I = () => {
    const s = C.getState().design;
    const p = $(s);
    const g = j.map((f) => f.decision.toLowerCase());
    const y = p.filter((f) => !g.some((E) => E.includes(f.decision.toLowerCase().slice(0, 30))));
    t(
      y.map((f) => ({
        ...f,
        selected: true,
      })),
    );
    u(true);
  };
  const L = (s) => {
    t((p) =>
      p.map((g, y) =>
        y === s
          ? {
              ...g,
              selected: !g.selected,
            }
          : g,
      ),
    );
  };
  const w = () => {
    x.filter((p) => p.selected).forEach((p) => {
      r({
        category: p.category,
        decision: p.decision,
        rationale: p.rationale,
        implications: p.implications,
        templateId: p.templateId,
        params: p.params,
      });
    });
    u(false);
    t([]);
  };
  return (
    <e.Fragment>
      <div className="bp-card p-6 space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="bp-section-title">Design Decisions</h2>
            <p className="text-sm text-blueprint-text-dim">
              Document key design decisions and their rationale for the HLD.
            </p>
          </div>
          <div className="flex gap-3">
            <button
              onClick={I}
              className="px-4 py-2 bg-blueprint-bg-hover text-blueprint-cyan border border-blueprint-cyan/30 rounded-lg hover:bg-blueprint-cyan/10 transition-colors text-sm"
            >
              Generate Suggestions
            </button>
            <button
              onClick={() => {
                o(null);
                h({
                  category: "architecture",
                  decision: "",
                  rationale: "",
                  implications: "",
                  decisionType: "Recommendation",
                });
                c(true);
              }}
              className="bp-btn-primary"
            >
              + Add Decision
            </button>
          </div>
        </div>
        {n && (
          <div className="border border-blueprint-cyan/30 bg-blueprint-cyan/10 rounded-lg p-6 space-y-4">
            <h3 className="font-medium text-blueprint-white">{l ? `Edit Decision ${l.id}` : "New Design Decision"}</h3>
            <div>
              <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">Category</label>
              <select
                value={m.category}
                onChange={(s) =>
                  h({
                    ...m,
                    category: s.target.value,
                  })
                }
                className="bp-input w-full max-w-xs"
              >
                {Me.map((s) => (
                  <option value={s.value} key={s.value}>
                    {s.label}
                  </option>
                ))}
              </select>
            </div>
            <div>
              <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">Decision Statement</label>
              <input
                type="text"
                value={m.decision}
                onChange={(s) =>
                  h({
                    ...m,
                    decision: s.target.value,
                  })
                }
                placeholder="e.g., Deploy vSAN ESA with RAID-1 for management domain"
                className="bp-input w-full"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">Rationale</label>
              <textarea
                value={m.rationale}
                onChange={(s) =>
                  h({
                    ...m,
                    rationale: s.target.value,
                  })
                }
                placeholder="Why was this decision made?"
                rows={3}
                className="bp-input w-full resize-y"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">Implications</label>
              <textarea
                value={m.implications}
                onChange={(s) =>
                  h({
                    ...m,
                    implications: s.target.value,
                  })
                }
                placeholder="What are the implications of this decision?"
                rows={3}
                className="bp-input w-full resize-y"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">Decision Type</label>
              <select
                value={m.decisionType || "Recommendation"}
                onChange={(s) =>
                  h({
                    ...m,
                    decisionType: s.target.value,
                  })
                }
                className="bp-input w-full max-w-xs"
              >
                {Ie.map((s) => (
                  <option value={s.value} key={s.value}>
                    {s.label} - {s.description}
                  </option>
                ))}
              </select>
            </div>
            <div className="flex gap-3 pt-2">
              <button
                onClick={N}
                disabled={!m.decision || !m.rationale}
                className="bp-btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {l ? "Update Decision" : "Add Decision"}
              </button>
              <button
                onClick={() => {
                  c(false);
                  o(null);
                }}
                className="px-4 py-2 bg-blueprint-bg-hover text-blueprint-text-secondary rounded-lg hover:bg-blueprint-border transition-colors text-sm"
              >
                Cancel
              </button>
            </div>
          </div>
        )}
        {j.length === 0 ? (
          <div className="text-center py-12 text-blueprint-text-dim">
            <p>No design decisions documented yet.</p>
            <p className="text-sm mt-1">Add decisions to include them in your HLD exports.</p>
          </div>
        ) : (
          <div className="space-y-4">
            {j.map((s) => (
              <div className="border border-blueprint-border rounded-lg p-4 bg-blueprint-bg-hover" key={s.id}>
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-xs font-mono bg-blueprint-bg-card px-2 py-0.5 rounded-sm text-blueprint-text-dim">
                        {s.id}
                      </span>
                      <span className="text-xs bg-blueprint-cyan/20 text-blueprint-cyan px-2 py-0.5 rounded-sm capitalize">
                        {s.category}
                      </span>
                    </div>
                    <h4 className="font-medium text-blueprint-white">{s.decision}</h4>
                    <p className="text-sm text-blueprint-text-secondary mt-1">
                      <strong className="text-blueprint-text-dim">Rationale:</strong> {s.rationale}
                    </p>
                    <p className="text-sm text-blueprint-text-secondary mt-1">
                      <strong className="text-blueprint-text-dim">Implications:</strong> {s.implications}
                    </p>
                  </div>
                  <div className="flex gap-2 ml-4">
                    <button onClick={() => P(s)} className="text-blueprint-cyan hover:text-blueprint-white text-sm">
                      Edit
                    </button>
                    <button onClick={() => M(s.id)} className="text-red-400 hover:text-red-300 text-sm">
                      Delete
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
      {d && (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50 p-4">
          <div className="bg-blueprint-bg-card border border-blueprint-border rounded-xl max-w-4xl w-full max-h-[80vh] flex flex-col">
            <div className="flex items-center justify-between p-6 border-b border-blueprint-border">
              <div>
                <h2 className="text-xl font-bold text-blueprint-white">Suggested Design Decisions</h2>
                <p className="text-sm text-blueprint-text-dim mt-1">
                  Based on your current design configuration. Select which decisions to add.
                </p>
              </div>
              <button onClick={() => u(false)} className="text-blueprint-text-dim hover:text-blueprint-white text-2xl">
                ×
              </button>
            </div>
            <div className="flex-1 overflow-y-auto p-6">
              {x.length === 0 ? (
                <div className="text-center py-12 text-blueprint-text-dim">
                  <p>No new suggestions available.</p>
                  <p className="text-sm mt-1">All common decisions for your configuration have already been added.</p>
                </div>
              ) : (
                <div className="space-y-4">
                  {x.map((s, p) => (
                    <div
                      className={`border rounded-lg p-4 cursor-pointer transition-colors ${s.selected ? "border-blueprint-cyan bg-blueprint-cyan/10" : "border-blueprint-border bg-blueprint-bg-hover opacity-60"}`}
                      onClick={() => L(p)}
                      key={p}
                    >
                      <div className="flex items-start gap-3">
                        <input
                          type="checkbox"
                          checked={s.selected}
                          onChange={() => L(p)}
                          className="mt-1 w-4 h-4 text-blueprint-cyan bg-blueprint-bg-hover border-blueprint-border rounded-sm focus:ring-blueprint-cyan"
                        />
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <span className="text-xs bg-blueprint-cyan/20 text-blueprint-cyan px-2 py-0.5 rounded-sm capitalize">
                              {fe(s.category)}
                            </span>
                          </div>
                          <h4 className="font-medium text-blueprint-white">{s.decision}</h4>
                          <p className="text-sm text-blueprint-text-secondary mt-2">
                            <strong className="text-blueprint-text-dim">Rationale:</strong> {s.rationale}
                          </p>
                          <p className="text-sm text-blueprint-text-secondary mt-1">
                            <strong className="text-blueprint-text-dim">Implications:</strong> {s.implications}
                          </p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
            <div className="flex items-center justify-between p-6 border-t border-blueprint-border">
              <div className="text-sm text-blueprint-text-dim">
                {x.filter((s) => s.selected).length} of {x.length} selected
              </div>
              <div className="flex gap-3">
                <button
                  onClick={() => u(false)}
                  className="px-4 py-2 bg-blueprint-bg-hover text-blueprint-text-secondary rounded-lg hover:bg-blueprint-border transition-colors text-sm"
                >
                  Cancel
                </button>
                <button
                  onClick={w}
                  disabled={x.filter((s) => s.selected).length === 0}
                  className="bp-btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  Add {x.filter((s) => s.selected).length} Decision{x.filter((s) => s.selected).length !== 1 ? "s" : ""}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </e.Fragment>
  );
}
const Ee = [
  {
    value: "standard-hld",
    label: "Standard HLD",
    description: "Full VMware design document structure",
  },
  {
    value: "technical-summary",
    label: "Technical Summary",
    description: "Condensed technical focus",
  },
  {
    value: "executive-brief",
    label: "Executive Brief",
    description: "High-level, non-technical",
  },
];
function Fe() {
  const n = V((l) => l.lastUsedTemplate);
  const c = V((l) => l.setLastUsedTemplate);
  return (
    <div className="bp-card p-6 space-y-6">
      <h2 className="bp-section-title">Export Preferences</h2>
      <p className="text-sm text-blueprint-text-dim">Configure default settings for document exports.</p>
      <div>
        <label className="block text-sm font-medium text-blueprint-text-secondary mb-3">Default Export Template</label>
        <div className="space-y-3">
          {Ee.map((l) => (
            <label
              className={`flex items-start p-4 border rounded-lg cursor-pointer transition-colors ${n === l.value ? "border-blueprint-cyan bg-blueprint-cyan/10" : "border-blueprint-border hover:border-blueprint-text-dim bg-blueprint-bg-hover"}`}
              key={l.value}
            >
              <input
                type="radio"
                name="template"
                value={l.value}
                checked={n === l.value}
                onChange={(o) => c(o.target.value)}
                className="mt-1 mr-3"
              />
              <div>
                <span className="font-medium text-blueprint-white">{l.label}</span>
                <p className="text-sm text-blueprint-text-dim">{l.description}</p>
              </div>
            </label>
          ))}
        </div>
      </div>
      <div className="pt-4 border-t border-blueprint-border">
        <h3 className="text-sm font-medium text-blueprint-text-secondary mb-2">Template Sections Preview</h3>
        {n === "standard-hld" && (
          <ul className="text-sm text-blueprint-text-secondary space-y-1 list-disc list-inside">
            <li>Cover Page with Company Branding</li>
            <li>Document Control & Version History</li>
            <li>Table of Contents</li>
            <li>Executive Summary</li>
            <li>Design Overview & Decisions</li>
            <li>Management Domain Design</li>
            <li>Compute, Storage, Network Design</li>
            <li>Operations & Monitoring</li>
            <li>Workload Domains</li>
            <li>Resource Sizing Summary</li>
            <li>Validation Report</li>
            <li>Appendices (IPs, VLANs, BoM)</li>
          </ul>
        )}
        {n === "technical-summary" && (
          <ul className="text-sm text-blueprint-text-secondary space-y-1 list-disc list-inside">
            <li>Technical Summary Header</li>
            <li>Architecture Overview</li>
            <li>Compute & Storage Configuration</li>
            <li>Network Configuration Tables</li>
            <li>Resource Sizing</li>
            <li>Validation Status</li>
          </ul>
        )}
        {n === "executive-brief" && (
          <ul className="text-sm text-blueprint-text-secondary space-y-1 list-disc list-inside">
            <li>Executive Summary</li>
            <li>Key Highlights</li>
            <li>Resource Overview</li>
            <li>Next Steps</li>
          </ul>
        )}
      </div>
    </div>
  );
}
function Ve() {
  const n = G((t) => t.mode);
  const c = G((t) => t.setMode);
  const l = C((t) => t.design.labMode);
  const o = C((t) => t.setLabMode);
  const [, d] = b.useState(0);
  const [u, x] = b.useState(false);
  return (
    <div className="bp-card p-6 space-y-6">
      <h2 className="bp-section-title">Appearance</h2>
      <p className="text-sm text-blueprint-text-dim">Customize the visual appearance of VCF Deployment Planner.</p>
      <div>
        <label className="block text-sm font-medium text-blueprint-text-secondary mb-3">Theme</label>
        <div className="space-y-3">
          {[
            {
              value: "light",
              label: "Light",
              description: "Light background with dark text",
              icon: q,
            },
            {
              value: "dark",
              label: "Dark",
              description: "Dark background with light text (Blueprint theme)",
              icon: Q,
            },
            {
              value: "system",
              label: "System",
              description: "Automatically match your operating system preference",
              icon: X,
            },
          ].map((t) => (
            <label
              className={`flex items-start p-4 border rounded-lg cursor-pointer transition-colors ${n === t.value ? "border-blueprint-cyan bg-blueprint-cyan/10" : "border-blueprint-border hover:border-blueprint-text-dim bg-blueprint-bg-hover"}`}
              key={t.value}
            >
              <input
                type="radio"
                name="theme"
                value={t.value}
                checked={n === t.value}
                onChange={() => c(t.value)}
                className="mt-1 mr-3"
              />
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <t.icon size={18} className="text-blueprint-cyan" />
                  <span className="font-medium text-blueprint-white">{t.label}</span>
                </div>
                <p className="text-sm text-blueprint-text-dim mt-1">{t.description}</p>
              </div>
            </label>
          ))}
        </div>
      </div>
      <div className="pt-4 border-t border-blueprint-border">
        <label className="block text-sm font-medium text-blueprint-text-secondary mb-3">Lab / Homelab Mode</label>
        <label
          className={`flex items-start p-4 border rounded-lg cursor-pointer transition-colors ${l ? "border-amber-500 bg-amber-500/10" : "border-blueprint-border hover:border-blueprint-text-dim bg-blueprint-bg-hover"}`}
        >
          <input
            type="checkbox"
            checked={l ?? false}
            onChange={(t) => {
              if (t.target.checked) {
                x(true);
              } else {
                o(false);
              }
            }}
            className="mt-1 mr-3 w-4 h-4 text-amber-500 bg-blueprint-bg-hover border-blueprint-border rounded-sm focus:ring-amber-500"
          />
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <H size={18} className="text-amber-500" />
              <span className="font-medium text-blueprint-white">Enable Lab/Homelab Mode</span>
            </div>
            <p className="text-sm text-blueprint-text-dim mt-1">
              Relaxes production constraints for nested/homelab environments: minimum 2 management hosts (instead of 4),
              minimum 2 vSAN hosts (instead of 3), and skips HCL hardware warnings. Exported documents will include a
              lab disclaimer banner.
            </p>
          </div>
        </label>
      </div>
      <div className="pt-4 border-t border-blueprint-border">
        <label className="block text-sm font-medium text-blueprint-text-secondary mb-3">Export Preferences</label>
        <label
          className={`flex items-start p-4 border rounded-lg cursor-pointer transition-colors ${localStorage.getItem("vcf-git-friendly-export") === "true" ? "border-cyan-500 bg-cyan-500/10" : "border-blueprint-border hover:border-blueprint-text-dim bg-blueprint-bg-hover"}`}
        >
          <input
            type="checkbox"
            checked={localStorage.getItem("vcf-git-friendly-export") === "true"}
            onChange={(t) => {
              localStorage.setItem("vcf-git-friendly-export", t.target.checked ? "true" : "false");
              d((a) => a + 1);
            }}
            className="mt-1 mr-3 w-4 h-4 text-cyan-500 bg-blueprint-bg-hover border-blueprint-border rounded-sm focus:ring-cyan-500"
          />
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <Z size={18} className="text-cyan-500" />
              <span className="font-medium text-blueprint-white">Git-Friendly Export</span>
            </div>
            <p className="text-sm text-blueprint-text-dim mt-1">
              Produces deterministic .vcfdesign files: sorted keys, frozen timestamps, and stable filenames. Repeated
              saves of the same design produce identical output for clean Git diffs.
            </p>
          </div>
        </label>
      </div>
      <div className="pt-4 border-t border-blueprint-border">
        <h3 className="text-sm font-medium text-blueprint-text-secondary mb-3">Preview</h3>
        <div className="grid grid-cols-2 gap-4">
          <div
            className={`p-4 rounded-lg border-2 ${n === "light" || (n === "system" && !window.matchMedia("(prefers-color-scheme: dark)").matches) ? "border-blueprint-cyan" : "border-transparent"}`}
            style={{
              backgroundColor: "#f8fafc",
            }}
          >
            <div
              className="text-sm font-medium mb-2"
              style={{
                color: "#1e293b",
              }}
            >
              Light Mode
            </div>
            <div className="space-y-2">
              <div
                className="h-2 rounded-sm"
                style={{
                  backgroundColor: "#0891b2",
                  width: "60%",
                }}
              />
              <div
                className="h-2 rounded-sm"
                style={{
                  backgroundColor: "#d1d5db",
                  width: "80%",
                }}
              />
              <div
                className="h-2 rounded-sm"
                style={{
                  backgroundColor: "#d1d5db",
                  width: "40%",
                }}
              />
            </div>
          </div>
          <div
            className={`p-4 rounded-lg border-2 ${n === "dark" || (n === "system" && window.matchMedia("(prefers-color-scheme: dark)").matches) ? "border-blueprint-cyan" : "border-transparent"}`}
            style={{
              backgroundColor: "#1E272E",
            }}
          >
            <div
              className="text-sm font-medium mb-2"
              style={{
                color: "#F5F5F5",
              }}
            >
              Dark Mode
            </div>
            <div className="space-y-2">
              <div
                className="h-2 rounded-sm"
                style={{
                  backgroundColor: "#00CED1",
                  width: "60%",
                }}
              />
              <div
                className="h-2 rounded-sm"
                style={{
                  backgroundColor: "#4A5568",
                  width: "80%",
                }}
              />
              <div
                className="h-2 rounded-sm"
                style={{
                  backgroundColor: "#4A5568",
                  width: "40%",
                }}
              />
            </div>
          </div>
        </div>
      </div>
      <div className="pt-4 border-t border-blueprint-border">
        <label className="block text-sm font-medium text-blueprint-text-secondary mb-3">Product Tour</label>
        <p className="text-sm text-blueprint-text-dim mb-3">
          Re-run the guided walkthrough that highlights key UI elements.
        </p>
        <button
          onClick={() => {
            const { resetTour: t, markTourCompleted: a } = oe.getState();
            t();
            ce(a);
          }}
          className="bp-btn-secondary flex items-center gap-2"
        >
          <_Component size={16} />
          Restart Product Tour
        </button>
      </div>
      {u && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center"
          role="dialog"
          aria-modal="true"
          aria-labelledby="lab-warning-title"
        >
          <div className="absolute inset-0 bg-black/70" onClick={() => x(false)} />
          <div className="relative bp-card w-full max-w-md mx-4 border border-amber-500/50 p-6 space-y-4">
            <div className="flex items-center gap-3">
              <H size={22} className="text-amber-500" />
              <h2 id="lab-warning-title" className="text-base font-semibold text-blueprint-white">
                Enable Lab / Homelab Mode?
              </h2>
            </div>
            <p className="text-sm text-blueprint-text-dim">
              Lab/Homelab Mode relaxes production constraints for nested and homelab environments. Outputs generated in
              this mode are <strong className="text-amber-400">not suitable for production deployments</strong>.
              Exported documents will include a lab disclaimer banner.
            </p>
            <p className="text-sm text-blueprint-text-dim">
              Lab Mode permits configurations below supported production minimums. Review lab-mode outputs before using
              them in production.
            </p>
            <div className="flex justify-end gap-3 pt-2">
              <button
                onClick={() => x(false)}
                className="px-4 py-2 text-blueprint-text-secondary hover:bg-blueprint-bg-hover rounded-lg transition-colors text-sm"
              >
                Cancel
              </button>
              <button
                onClick={() => {
                  o(true);
                  x(false);
                }}
                className="px-4 py-2 bg-amber-600 hover:bg-amber-500 text-white rounded-lg transition-colors text-sm font-medium"
              >
                Enable Lab Mode
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
function Be() {
  const [n, c] = b.useState([]);
  const [l, o] = b.useState(false);
  const d = b.useCallback(async () => {
    o(true);
    try {
      const t = await de();
      c(t);
    } catch {
      T.error("Failed to load version history");
    } finally {
      o(false);
    }
  }, []);
  b.useEffect(() => {
    d();
  }, [d]);
  const u = async () => {
    if (confirm("Are you sure you want to clear all version history? This cannot be undone.")) {
      try {
        await pe();
        c([]);
        T.success("Version history cleared");
      } catch {
        T.error("Failed to clear version history");
      }
    }
  };
  const x = async () => {
    try {
      const t = C.getState().design;
      await be(t, "Manual snapshot from Settings");
      await d();
      T.success("Version snapshot saved");
    } catch {
      T.error("Failed to save version snapshot");
    }
  };
  return (
    <div className="bp-card p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="bp-section-title">Version History</h2>
          <p className="text-sm text-blueprint-text-dim">
            Track changes between design iterations. Snapshots are saved automatically on export.
          </p>
        </div>
        <div className="flex gap-3">
          <button
            onClick={x}
            className="flex items-center gap-2 px-4 py-2 bg-blueprint-bg-hover text-blueprint-cyan border border-blueprint-cyan/30 rounded-lg hover:bg-blueprint-cyan/10 transition-colors text-sm"
          >
            <_Component2 size={16} />
            Save Snapshot Now
          </button>
          {n.length > 0 && (
            <button
              onClick={u}
              className="flex items-center gap-2 px-4 py-2 bg-red-500/10 text-red-400 border border-red-500/30 rounded-lg hover:bg-red-500/20 transition-colors text-sm"
            >
              <_Component3 size={16} />
              Clear History
            </button>
          )}
        </div>
      </div>
      {l ? (
        <div className="flex items-center justify-center py-12">
          <O className="animate-spin text-blueprint-cyan" size={32} />
        </div>
      ) : n.length === 0 ? (
        <div className="text-center py-12 border border-blueprint-border rounded-lg bg-blueprint-bg-hover">
          <_Component2 className="mx-auto text-blueprint-text-dim mb-4" size={48} />
          <h3 className="text-lg font-medium text-blueprint-white mb-2">No Version History</h3>
          <p className="text-blueprint-text-dim">
            Version snapshots are saved automatically when you export.
            <br />
            Use the button above to manually save the current state.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex items-center justify-between text-sm text-blueprint-text-dim">
            <span>
              Showing last {n.length} version{n.length !== 1 ? "s" : ""}
            </span>
            <button onClick={d} className="flex items-center gap-1 hover:text-blueprint-cyan transition-colors">
              <O size={14} />
              Refresh
            </button>
          </div>
          <div className="border border-blueprint-border rounded-lg overflow-hidden divide-y divide-blueprint-border">
            {n.map((t, a) => (
              <div
                className="flex items-center justify-between p-4 bg-blueprint-bg-hover hover:bg-blueprint-border/50 transition-colors"
                key={t.id}
              >
                <div className="flex items-start gap-4">
                  <div className="shrink-0 w-8 h-8 rounded-full bg-blueprint-cyan/20 flex items-center justify-center text-blueprint-cyan font-mono text-sm">
                    {n.length - a}
                  </div>
                  <div>
                    <div className="font-medium text-blueprint-white">{t.designName}</div>
                    <div className="text-sm text-blueprint-text-dim">
                      {me(t.timestamp)}
                      <span className="mx-2">·</span>
                      {xe(t.timestamp)}
                    </div>
                    {t.changeSummary && (
                      <div className="text-xs text-blueprint-text-dim mt-1 italic">{t.changeSummary}</div>
                    )}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-xs text-blueprint-text-dim font-mono">{t.id.slice(0, 12)}</span>
                </div>
              </div>
            ))}
          </div>
          <div className="text-center pt-4">
            <p className="text-sm text-blueprint-text-dim">
              Use the <_Component4 className="inline w-4 h-4 mx-1" /> Compare button in the header to see what changed
              between versions.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
const R = (n) =>
  n.toLocaleString("en-US", {
    style: "currency",
    currency: "USD",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });
function He() {
  var B;
  const { managementDomain: n, workloadDomains: c, isFleetInstance: l } = ue();
  const { licensingConfig: o, fleetConfig: d } = C(
    he((i) => ({
      licensingConfig: i.design.licensingConfig,
      fleetConfig: i.design.fleetConfig,
    })),
  );
  const u = C((i) => i.updatePricingConfig);
  const x = C((i) => i.resetPricingConfig);
  const t = (o == null ? undefined : o.addons) ?? ge.addons;
  const a = o == null ? undefined : o.pricing;
  const S = Ne(t);
  const r = (a == null ? undefined : a.servicesRateCard) ?? je.servicesRateCard;
  const v = (i, k) => {
    const D = k.trim();
    const A = D === "" ? undefined : Math.max(0, Number(D));
    u({
      servicesRateCard: {
        currency: r.currency,
        rates: {
          [i]: {
            dayRate: A,
          },
        },
      },
    });
  };
  const M = (i) => {
    u({
      servicesRateCard: {
        currency: i || "USD",
        rates: {},
      },
    });
  };
  const j = !l && (((B = d == null ? undefined : d.vcfInstances) == null ? undefined : B.length) ?? 0) > 0;
  const [m, h] = b.useState(j);
  const N = !l && m && j;
  const [P, I] = b.useState("primary");
  const L = (d == null ? undefined : d.vcfInstances) ?? [];
  const w = P !== "primary" ? L.find((i) => i.id === P) : null;
  const s = (w == null ? undefined : w.managementDomain) ?? n;
  const p = (w == null ? undefined : w.workloadDomains) ?? c;
  const g = (w == null ? undefined : w.name) ?? "Primary Instance";
  const y = N
    ? we({
        managementDomain: n,
        workloadDomains: c,
        fleetConfig: d,
      })
    : Ce({
        managementDomain: s,
        workloadDomains: p,
      });
  const f = N
    ? Se(
        y,
        t,
        {
          managementDomain: n,
          workloadDomains: c,
          fleetConfig: d,
        },
        a,
      )
    : _(
        y,
        t,
        {
          managementDomain: s,
          workloadDomains: p,
        },
        a,
      );
  const E = N
    ? ke({
        managementDomain: n,
        workloadDomains: c,
        fleetConfig: d,
      })
    : null;
  return (
    <div className="bp-card p-6 space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="bp-section-title">Pricing Configuration</h2>
          <p className="text-sm text-blueprint-text-dim mt-1">
            Adjust list prices, deal discount, and consultant margin. These settings apply fleet-wide and are not shown
            on the Licensing page or in exported documents — with one exception: the{" "}
            <span className="text-blueprint-text-secondary">professional-services rate card</span> below{" "}
            <span className="text-blueprint-text-secondary">does</span> appear in the exported Statement of Work.
          </p>
        </div>
        {j && (
          <div className="flex items-center gap-2 shrink-0 ml-4">
            <button
              onClick={() => h(!m)}
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer ${m ? "bg-blueprint-cyan/20 text-blueprint-cyan border border-blueprint-cyan/30" : "bg-blueprint-bg-hover text-blueprint-text-secondary border border-blueprint-border"}`}
            >
              {m ? <_Component5 size={18} /> : <_Component6 size={18} />}
              {m ? "Fleet Total" : "Per Instance"}
            </button>
            {!m && (
              <select
                value={P}
                onChange={(i) => I(i.target.value)}
                className="bg-blueprint-bg border border-blueprint-border rounded-sm px-3 py-2 text-sm text-blueprint-white bp-mono cursor-pointer"
              >
                <option value="primary">Primary Instance</option>
                {L.map((i) => (
                  <option value={i.id} key={i.id}>
                    {i.name}
                  </option>
                ))}
              </select>
            )}
          </div>
        )}
      </div>
      <div className="flex items-start gap-3 p-4 rounded-lg border border-red-500/40 bg-red-500/10">
        <W size={18} className="text-red-400 mt-0.5 shrink-0" />
        <p className="text-sm text-red-300">
          <span className="font-semibold">Estimates only.</span> All prices shown are based on VMware by Broadcom VCSP
          list prices and are for planning purposes only. Actual pricing requires an Enterprise License Agreement (ELA)
          negotiation and may differ significantly based on contract terms, volume, and discount tier.
        </p>
      </div>
      <div className="grid grid-cols-2 gap-4">
        <div>
          <label className="block text-sm font-medium text-blueprint-white mb-1">Deal Discount (%)</label>
          <input
            type="number"
            min={0}
            max={100}
            step={1}
            value={(a == null ? undefined : a.discountPercent) ?? 0}
            onChange={(i) =>
              u({
                discountPercent: Math.max(0, Math.min(100, Number(i.target.value))),
              })
            }
            className="w-full bg-blueprint-bg border border-blueprint-border rounded-sm px-3 py-2 text-sm text-blueprint-white bp-mono"
            placeholder="0"
          />
          <p className="text-xs text-blueprint-text-dim mt-1">Broadcom/VMware enterprise discount</p>
        </div>
        <div>
          <label className="block text-sm font-medium text-blueprint-white mb-1">Consultant Margin (%)</label>
          <input
            type="number"
            min={0}
            max={100}
            step={1}
            value={(a == null ? undefined : a.marginPercent) ?? 0}
            onChange={(i) =>
              u({
                marginPercent: Math.max(0, Math.min(100, Number(i.target.value))),
              })
            }
            className="w-full bg-blueprint-bg border border-blueprint-border rounded-sm px-3 py-2 text-sm text-blueprint-white bp-mono"
            placeholder="0"
          />
          <p className="text-xs text-blueprint-text-dim mt-1">Your markup on discounted price</p>
        </div>
      </div>
      <div className="bg-blueprint-bg-hover/30 border border-blueprint-border/30 rounded-lg p-4">
        <p className="text-xs text-blueprint-text-dim bp-mono">
          Customer Price = List Total × (1 − Discount%) × (1 + Margin%)
        </p>
      </div>
      <div>
        <p className="text-sm font-semibold text-blueprint-white mb-3">Component List Prices</p>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {[
            {
              key: "basePerCore",
              label: "VCF 9 Base",
              unit: "/core/yr",
            },
            {
              key: "vdefendFirewall",
              label: "vDefend Firewall",
              unit: "/core/yr",
            },
            {
              key: "vdefendFirewallAtp",
              label: "vDefend FW + ATP",
              unit: "/core/yr",
            },
            {
              key: "tanzuPlatform",
              label: "VKS / Tanzu Platform",
              unit: "/core/yr",
            },
            {
              key: "vlsr",
              label: "VLSR",
              unit: "/VM/yr",
            },
            {
              key: "acc",
              label: "ACC",
              unit: "/core/yr",
            },
            {
              key: "aviPerSu",
              label: "Avi Load Balancer",
              unit: "/SU/yr",
            },
            {
              key: "vsanPerTiB",
              label: "vSAN Add-on",
              unit: "/TiB/yr",
            },
          ].map(({ key: i, label: k, unit: D }) => {
            var A;
            return (
              <div className="bg-blueprint-bg-hover/30 rounded-lg px-3 py-2 border border-blueprint-border/30" key={i}>
                <label className="block text-xs text-blueprint-text-dim mb-1">{k}</label>
                <div className="flex items-center gap-1">
                  <span className="text-xs text-blueprint-text-dim">$</span>
                  <input
                    type="number"
                    min={0}
                    step={1}
                    value={((A = a == null ? undefined : a.listPrices) == null ? undefined : A[i]) ?? U[i]}
                    onChange={(F) =>
                      u({
                        listPrices: {
                          ...((a == null ? undefined : a.listPrices) ?? U),
                          [i]: Math.max(0, Number(F.target.value)),
                        },
                      })
                    }
                    className="w-full bg-blueprint-bg border border-blueprint-border rounded-sm px-2 py-1 text-xs text-blueprint-white bp-mono"
                  />
                  <span className="text-xs text-blueprint-text-dim whitespace-nowrap">{D}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      <div>
        <div className="flex items-center justify-between mb-1">
          <p className="text-sm font-semibold text-blueprint-white">
            Professional-Services Rate Card (Statement of Work)
          </p>
          <div className="flex items-center gap-2">
            <label className="text-xs text-blueprint-text-dim">Currency</label>
            <input
              type="text"
              maxLength={4}
              value={r.currency}
              onChange={(i) => M(i.target.value.toUpperCase())}
              className="w-16 bg-blueprint-bg border border-blueprint-border rounded-sm px-2 py-1 text-xs text-blueprint-white bp-mono uppercase"
            />
          </div>
        </div>
        <p className="text-xs text-blueprint-text-dim mb-3">
          Day rates that feed the exported Statement of Work. Leave a role blank to render it as{" "}
          <span className="bp-mono">[rate TBD]</span> — no rate is ever assumed for you.
        </p>
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
          {ye.map((i) => {
            var k;
            return (
              <div className="bg-blueprint-bg-hover/30 rounded-lg px-3 py-2 border border-blueprint-border/30" key={i}>
                <label className="block text-xs text-blueprint-text-dim mb-1">{ve[i]}</label>
                <div className="flex items-center gap-1">
                  <span className="text-xs text-blueprint-text-dim bp-mono">{r.currency}</span>
                  <input
                    type="number"
                    min={0}
                    step={1}
                    value={((k = r.rates[i]) == null ? undefined : k.dayRate) ?? ""}
                    placeholder="TBD"
                    onChange={(D) => v(i, D.target.value)}
                    className="w-full bg-blueprint-bg border border-blueprint-border rounded-sm px-2 py-1 text-xs text-blueprint-white bp-mono"
                  />
                  <span className="text-xs text-blueprint-text-dim whitespace-nowrap">/day</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {y > 0 && (
        <div className="bg-blueprint-bg-hover/30 border border-blueprint-border/30 rounded-lg p-4 space-y-3">
          <p className="text-sm font-semibold text-blueprint-white">
            Live Preview {N ? "(Fleet Total)" : j ? `(${g})` : ""}
          </p>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
            <div>
              <p className="text-xs text-blueprint-text-dim">Cores</p>
              <p className="text-sm font-semibold text-blueprint-white bp-mono">{y.toLocaleString()}</p>
            </div>
            <div>
              <p className="text-xs text-blueprint-text-dim">List Total</p>
              <p className="text-sm font-semibold text-blueprint-white bp-mono">{R(f.total)}</p>
            </div>
            {f.discountAmount > 0 && (
              <div>
                <p className="text-xs text-blueprint-text-dim">
                  Discount ({a == null ? undefined : a.discountPercent}%)
                </p>
                <p className="text-sm font-semibold text-emerald-400 bp-mono">−{R(f.discountAmount)}</p>
              </div>
            )}
            {f.marginAmount > 0 && (
              <div>
                <p className="text-xs text-blueprint-text-dim">Margin ({a == null ? undefined : a.marginPercent}%)</p>
                <p className="text-sm font-semibold text-blueprint-amber bp-mono">+{R(f.marginAmount)}</p>
              </div>
            )}
            <div>
              <p className="text-xs text-blueprint-text-dim">Customer Price</p>
              <p className="text-sm font-semibold text-blueprint-cyan bp-mono">{R(f.customerTotal)}</p>
            </div>
          </div>
          <p className="text-xs text-blueprint-text-dim">
            {S} add-on{S !== 1 ? "s" : ""} enabled
          </p>
          {N && E && E.instances.length > 1 && (
            <div className="border-t border-blueprint-border/30 pt-3 mt-3">
              <p className="text-xs font-semibold text-blueprint-text-secondary mb-2">Per-Instance Breakdown</p>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-blueprint-border/30">
                      <th className="text-left text-xs text-blueprint-text-dim py-1 pr-3">Instance</th>
                      <th className="text-right text-xs text-blueprint-text-dim py-1 px-3">Cores</th>
                      <th className="text-right text-xs text-blueprint-text-dim py-1 px-3">List Total</th>
                      <th className="text-right text-xs text-blueprint-text-dim py-1 pl-3">Customer Price</th>
                    </tr>
                  </thead>
                  <tbody>
                    {E.instances.map((i) => {
                      var D;
                      var A;
                      const k = _(
                        i.cores,
                        t,
                        i.id === "primary"
                          ? {
                              managementDomain: n,
                              workloadDomains: c,
                            }
                          : {
                              managementDomain:
                                ((D = d.vcfInstances.find((F) => F.id === i.id)) == null
                                  ? undefined
                                  : D.managementDomain) ?? n,
                              workloadDomains:
                                ((A = d.vcfInstances.find((F) => F.id === i.id)) == null
                                  ? undefined
                                  : A.workloadDomains) ?? [],
                            },
                        a,
                      );
                      return (
                        <tr className="border-b border-blueprint-border/20" key={i.id}>
                          <td className="text-xs text-blueprint-white py-1.5 pr-3">{i.name}</td>
                          <td className="text-right text-xs text-blueprint-text-secondary py-1.5 px-3 bp-mono">
                            {i.cores.toLocaleString()}
                          </td>
                          <td className="text-right text-xs text-blueprint-text-secondary py-1.5 px-3 bp-mono">
                            {R(k.total)}
                          </td>
                          <td className="text-right text-xs text-blueprint-cyan py-1.5 pl-3 bp-mono">
                            {R(k.customerTotal)}
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      )}
      <button
        onClick={x}
        className="flex items-center gap-2 px-3 py-1.5 rounded-sm border border-blueprint-border text-xs text-blueprint-text-secondary hover:text-blueprint-white hover:border-blueprint-border/80 transition-colors cursor-pointer"
      >
        <_Component7 size={12} />
        Reset to Defaults
      </button>
    </div>
  );
}
const ze = [
  {
    id: "branding",
    label: "Company Branding",
  },
  {
    id: "client",
    label: "Client Information",
  },
  {
    id: "decisions",
    label: "Design Decisions",
  },
  {
    id: "export",
    label: "Export Preferences",
  },
  {
    id: "pricing",
    label: "Pricing",
  },
  {
    id: "appearance",
    label: "Appearance",
  },
  {
    id: "history",
    label: "Version History",
  },
];
function qe() {
  const [n, c] = b.useState("branding");
  return (
    <div className="p-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-blueprint-white">Settings</h1>
        <p className="text-blueprint-text-dim mt-1 bp-mono text-sm">
          Configure branding, client information, and export preferences
        </p>
      </div>
      <div className="border-b border-blueprint-border">
        <nav className="-mb-px flex space-x-8">
          {ze.map((l) => (
            <button
              onClick={() => c(l.id)}
              className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors ${n === l.id ? "border-blueprint-cyan text-blueprint-cyan" : "border-transparent text-blueprint-text-dim hover:text-blueprint-text-secondary hover:border-blueprint-border"}`}
              key={l.id}
            >
              {l.label}
            </button>
          ))}
        </nav>
      </div>
      {n === "branding" && <Le />}
      {n === "client" && <Ae />}
      {n === "decisions" && <Re />}
      {n === "export" && <Fe />}
      {n === "pricing" && <He />}
      {n === "appearance" && <Ve />}
      {n === "history" && <Be />}
    </div>
  );
}
export { qe as default };
