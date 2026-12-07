import { j as e } from "../vendor/reactflow.js";
import { z as _Component } from "../vendor/icons.js";
function l({ domains: t, selectedId: n, onSelect: a }) {
  if (t.length === 0) {
    return null;
  }
  const i = [
    {
      id: "management",
      name: "Management Domain",
    },
    ...t,
  ];
  return (
    <div className="flex items-center gap-3 mb-6 p-3 bg-blueprint-bg-card rounded-lg border border-blueprint-border">
      <_Component size={16} className="text-blueprint-text-dim shrink-0" />
      <span className="text-sm text-blueprint-text-secondary font-medium shrink-0">Domain:</span>
      <div className="flex gap-1 flex-wrap">
        {i.map((r) => (
          <button
            onClick={() => a(r.id)}
            className={`px-4 py-1.5 rounded-md text-sm font-medium transition-colors ${n === r.id ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/50" : "text-blueprint-text-dim hover:text-blueprint-white border border-transparent hover:border-blueprint-border"}`}
            key={r.id}
          >
            {r.name}
          </button>
        ))}
      </div>
    </div>
  );
}
export { l as D };
