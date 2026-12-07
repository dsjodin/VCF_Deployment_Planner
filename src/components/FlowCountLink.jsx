import { j as e } from "../vendor/reactflow.js";
import { L as _Component2 } from "../main.jsx";
import { T as s } from "../lib/getFirewallRules.jsx";
import { c as a } from "../lib/topologyModel.jsx";
import { b0 as _Component } from "../vendor/icons.js";
function x({ design: r, tag: o, feature: i }) {
  const t = a(r, o);
  if (t <= 0) {
    return null;
  }
  const n = i ?? s[o];
  return (
    <_Component2
      to="/architecture?view=topology"
      data-testid={`flow-count-link-${o}`}
      className="inline-flex items-center gap-1.5 text-sm text-blueprint-cyan hover:underline"
      title="Open the Network Topology & Flows diagram"
    >
      <_Component size={14} />
      {t} firewall flow{t === 1 ? "" : "s"} active for {n} → view topology
    </_Component2>
  );
}
export { x as F };
