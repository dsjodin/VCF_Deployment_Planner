import { j as e } from "../vendor/reactflow.js";
import {
  r as o,
  G as _Component,
  X as E,
  c as _Component2,
  s as L,
  $ as T,
  D as $,
  al as F,
  e as U,
} from "../vendor/icons.js";
import { E as A, t as d, G as N, H as y } from "../main.jsx";
import {
  groupChangesByCategory as B,
  CATEGORY_LABELS as G,
  generateDesignDiff as O,
  exportDiffAsChangelog as H,
} from "../lib/designDiff.jsx";
import "../vendor/cjs-helpers.js";
function q({ isOpen: t, onClose: c, currentDesign: p }) {
  const [l, w] = o.useState([]);
  const [C, h] = o.useState(true);
  const [x, f] = o.useState("");
  const [u, V] = o.useState("current");
  const [n, k] = o.useState(null);
  const [j, g] = o.useState(false);
  o.useEffect(() => {
    if (t) {
      S();
    }
  }, [t]);
  const S = async () => {
    h(true);
    try {
      const s = await A();
      w(s);
      if (s.length > 0) {
        f(s[0].id);
      }
    } catch {
      d.error("Failed to load version history");
    } finally {
      h(false);
    }
  };
  const z = async () => {
    if (!x) {
      d.error("Please select a version to compare");
      return;
    }
    g(true);
    try {
      const s = l.find((m) => m.id === x);
      if (!s) {
        d.error("Selected version not found");
        return;
      }
      let i;
      let r;
      if (u === "current") {
        i = p;
        r = Date.now();
      } else {
        const m = l.find((D) => D.id === u);
        if (!m) {
          d.error("Selected version not found");
          return;
        }
        i = m.design;
        r = m.timestamp;
      }
      const a = O(s.design, i, s.timestamp, r);
      k(a);
    } catch {
      d.error("Failed to compare versions");
    } finally {
      g(false);
    }
  };
  const R = () => {
    if (!n) {
      return;
    }
    const s = H(n);
    const i = new Blob([s], {
      type: "text/markdown",
    });
    const r = URL.createObjectURL(i);
    const a = document.createElement("a");
    a.href = r;
    a.download = `design-changelog-${Date.now()}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(r);
    d.success("Changelog exported");
  };
  if (t) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center">
        <div className="absolute inset-0 bg-black/70" onClick={c} />
        <div className="relative bp-card w-full max-w-4xl mx-4 border border-blueprint-border max-h-[90vh] overflow-hidden flex flex-col">
          <div className="flex items-center justify-between p-4 border-b border-blueprint-border shrink-0">
            <div className="flex items-center gap-3">
              <_Component className="text-blueprint-cyan" size={24} />
              <div>
                <h2 className="text-lg font-semibold text-blueprint-white">Compare Versions</h2>
                <p className="text-sm text-blueprint-text-dim">See what changed between design iterations</p>
              </div>
            </div>
            <button
              onClick={c}
              className="p-2 hover:bg-blueprint-bg-hover rounded-lg transition-colors text-blueprint-text-dim hover:text-blueprint-white"
            >
              <E size={20} />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-4 space-y-6">
            {C ? (
              <div className="flex items-center justify-center py-12">
                <_Component2 className="animate-spin text-blueprint-cyan" size={32} />
              </div>
            ) : l.length === 0 ? (
              <div className="text-center py-12">
                <L className="mx-auto text-blueprint-text-dim mb-4" size={48} />
                <h3 className="text-lg font-medium text-blueprint-white mb-2">No Version History</h3>
                <p className="text-blueprint-text-dim">
                  Version snapshots are saved automatically as you work.
                  <br />
                  Make some changes and come back to compare versions.
                </p>
              </div>
            ) : (
              <e.Fragment>
                <div className="grid grid-cols-1 md:grid-cols-[1fr_auto_1fr] gap-4 items-end">
                  <div>
                    <label className="block text-sm font-medium text-blueprint-text-secondary mb-2">
                      Compare From (Older)
                    </label>
                    <select value={x} onChange={(s) => f(s.target.value)} className="bp-input w-full">
                      <option value="">Select a version...</option>
                      {l.map((s) => (
                        <option value={s.id} key={s.id}>
                          {N(s.timestamp)} - {s.designName}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div className="flex justify-center py-2">
                    <T className="text-blueprint-text-dim" size={24} />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-blueprint-text-secondary mb-2">
                      Compare To (Newer)
                    </label>
                    <select value={u} onChange={(s) => V(s.target.value)} className="bp-input w-full">
                      <option value="current">Current (Unsaved)</option>
                      {l.map((s) => (
                        <option value={s.id} key={s.id}>
                          {N(s.timestamp)} - {s.designName}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>
                <div className="flex justify-center">
                  <button
                    onClick={z}
                    disabled={!x || j}
                    className="bp-btn-primary flex items-center gap-2 disabled:opacity-50"
                  >
                    {j ? <_Component2 className="animate-spin" size={18} /> : <_Component size={18} />}Compare Versions
                  </button>
                </div>
                {n && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between bg-blueprint-bg-hover p-4 rounded-lg border border-blueprint-border">
                      <div>
                        <h3 className="font-medium text-blueprint-white">Comparison Results</h3>
                        <p className="text-sm text-blueprint-text-dim mt-1">
                          {y(n.fromTimestamp)} → {y(n.toTimestamp)}
                        </p>
                      </div>
                      <div className="flex items-center gap-4">
                        <span className="text-sm text-blueprint-text-secondary">{n.summary}</span>
                        <button
                          onClick={R}
                          className="flex items-center gap-2 px-3 py-1.5 bg-blueprint-cyan/20 text-blueprint-cyan rounded-sm hover:bg-blueprint-cyan/30 transition-colors text-sm"
                        >
                          <$ size={16} />
                          Export Changelog
                        </button>
                      </div>
                    </div>
                    {n.changes.length === 0 ? (
                      <div className="text-center py-8 text-blueprint-text-dim">
                        <p>No changes detected between these versions.</p>
                      </div>
                    ) : (
                      <div className="space-y-4">
                        {Array.from(B(n.changes)).map(([s, i]) => (
                          <div className="border border-blueprint-border rounded-lg overflow-hidden" key={s}>
                            <div className="bg-blueprint-bg-hover px-4 py-2 border-b border-blueprint-border">
                              <h4 className="font-medium text-blueprint-white">
                                {G[s]}
                                <span className="ml-2 text-sm text-blueprint-text-dim">
                                  ({i.length} change{i.length !== 1 ? "s" : ""})
                                </span>
                              </h4>
                            </div>
                            <div className="divide-y divide-blueprint-border">
                              {i.map((r) => (
                                <_ change={r} key={`${r.path}-${r.oldValue}-${r.newValue}`} />
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </e.Fragment>
            )}
          </div>
          <div className="flex justify-between items-center p-4 border-t border-blueprint-border bg-blueprint-bg-hover shrink-0">
            <p className="text-xs text-blueprint-text-dim">
              Last {l.length} version{l.length !== 1 ? "s" : ""} stored
            </p>
            <button
              onClick={c}
              className="px-4 py-2 text-blueprint-text-secondary hover:bg-blueprint-bg-card rounded-lg transition-colors"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    );
  } else {
    return null;
  }
}
function _({ change: t }) {
  const c = () => {
    switch (t.type) {
      case "added":
        return <U className="text-green-400" size={16} />;
      case "removed":
        return <F className="text-red-400" size={16} />;
      case "changed":
        return <_Component2 className="text-amber-400" size={16} />;
    }
  };
  const p = () => {
    switch (t.type) {
      case "added":
        return "bg-green-500/5";
      case "removed":
        return "bg-red-500/5";
      case "changed":
        return "bg-amber-500/5";
    }
  };
  return (
    <div className={`flex items-start gap-3 px-4 py-3 ${p()}`}>
      <div className="shrink-0 mt-0.5">{c()}</div>
      <div className="flex-1 min-w-0">
        <p className="text-sm text-blueprint-white">{t.description}</p>
        {(t.oldValue !== undefined || t.newValue !== undefined) && (
          <div className="flex items-center gap-2 mt-1 text-xs text-blueprint-text-dim font-mono">
            {t.oldValue !== undefined && (
              <span className="bg-red-500/20 text-red-300 px-1.5 py-0.5 rounded-sm">{String(t.oldValue)}</span>
            )}
            {t.oldValue !== undefined && t.newValue !== undefined && <span>→</span>}
            {t.newValue !== undefined && (
              <span className="bg-green-500/20 text-green-300 px-1.5 py-0.5 rounded-sm">{String(t.newValue)}</span>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
export { q as default };
