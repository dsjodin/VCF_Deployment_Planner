import { j as e } from "../vendor/reactflow.js";
import { T as n } from "../lib/getFirewallRules.jsx";
import "../main.jsx";
const a = {
  inbound: "Inbound",
  outbound: "Outbound",
  bidirectional: "Bidirectional",
  unspecified: "—",
};
function _Component({ tag: r, active: t = true }) {
  return (
    <span
      className={`inline-block px-2 py-0.5 text-[10px] font-medium rounded-full border whitespace-nowrap ${t ? "bg-blueprint-amber/10 text-blueprint-amber border-blueprint-amber/30" : "bg-blueprint-border/10 text-blueprint-text-dim border-blueprint-border/40 opacity-60"}`}
    >
      {n[r]}
    </span>
  );
}
function x({ rules: r }) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="border-b border-t border-blueprint-border">
          <tr>
            <th className="px-4 py-2 text-left text-xs font-semibold text-blueprint-cyan uppercase tracking-wider">
              Service
            </th>
            <th className="px-4 py-2 text-left text-xs font-semibold text-blueprint-cyan uppercase tracking-wider">
              Port
            </th>
            <th className="px-4 py-2 text-left text-xs font-semibold text-blueprint-cyan uppercase tracking-wider">
              Protocol
            </th>
            <th className="px-4 py-2 text-left text-xs font-semibold text-blueprint-cyan uppercase tracking-wider">
              Direction
            </th>
            <th className="px-4 py-2 text-left text-xs font-semibold text-blueprint-cyan uppercase tracking-wider">
              Source → Destination
            </th>
          </tr>
        </thead>
        <tbody>
          {r.map((t) => {
            const s = t.topologies.filter((i) => i !== "base" && i !== "internal");
            return (
              <tr className="border-b border-blueprint-border/50 align-top" key={t.id}>
                <td className="px-4 py-2 text-blueprint-white" title={t.description}>
                  {t.service || t.description}
                  {s.length > 0 && (
                    <span className="ml-2 inline-flex gap-1">
                      {s.map((i) => (
                        <_Component tag={i} key={i} />
                      ))}
                    </span>
                  )}
                </td>
                <td className="px-4 py-2 bp-mono text-blueprint-white whitespace-nowrap">{t.port}</td>
                <td className="px-4 py-2 bp-mono text-blueprint-text-dim whitespace-nowrap">{t.protocol}</td>
                <td className="px-4 py-2 text-blueprint-text-dim whitespace-nowrap">{a[t.direction]}</td>
                <td className="px-4 py-2 text-blueprint-text-dim">
                  {t.source} <span className="text-blueprint-cyan">→</span> {t.destination}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
export { x as F, _Component as T };
