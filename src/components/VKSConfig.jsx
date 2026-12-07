import { vcfx } from "../vcfx/runtime.js";
import { j as e } from "../vendor/reactflow.js";
import { f as w, a as N, b as y, L as _Component } from "../main.jsx";
import {
  I as S,
  $ as _Component2,
  q as C,
  ai as P,
  N as _Component3,
  T as D,
  aS as V,
  aK as R,
} from "../vendor/icons.js";
import "../vendor/cjs-helpers.js";
function Z() {
  const o = vcfx.vksDomains(w());
  const p = N((t) => t.design.vksConfig);
  const j = N((t) => t.design.version);
  const u = y(j);
  const c = o.filter((t) =>
    t.clusters.some((s) => {
      var r;
      if ((r = s.supervisorCluster) == null) {
        return undefined;
      } else {
        return r.enabled;
      }
    }),
  );
  const g = (p == null ? undefined : p.vksClusters) || [];
  const f = c.reduce((t, s) => {
    var r;
    var i;
    var a;
    return (
      t +
      (((a =
        (i =
          (r = s.clusters.find((n) => {
            var d;
            if ((d = n.supervisorCluster) == null) {
              return undefined;
            } else {
              return d.enabled;
            }
          })) == null
            ? undefined
            : r.supervisorCluster) == null
          ? undefined
          : i.namespaces) == null
        ? undefined
        : a.length) || 0)
    );
  }, 0);
  return (
    <div className="p-8 space-y-6">
      <div>
        <h1 className="text-3xl font-bold text-blueprint-white">Supervisor & VKS</h1>
        <p className="mt-1 text-sm text-blueprint-text-secondary">
          vSphere Supervisor and vSphere Kubernetes Service (VKS) configuration across workload domains.
        </p>
      </div>
      {u && (
        <div className="p-3 rounded-lg border bg-blueprint-cyan/10 border-blueprint-cyan/30">
          <div className="flex items-center gap-2 mb-1">
            <span className="px-1.5 py-0.5 text-[10px] font-medium bg-blueprint-cyan/15 text-blueprint-cyan border border-blueprint-cyan/30 rounded-sm bp-mono">
              VCF 9.1
            </span>
            <span className="text-xs font-semibold text-blueprint-cyan">
              Supervisor & VKS capabilities in this release
            </span>
          </div>
          <ul className="text-xs text-blueprint-text-secondary space-y-0.5 list-disc list-inside">
            <li>
              <span className="text-blueprint-white">Multi-cluster vSphere Zones</span> — zones can span multiple ESX
              clusters, so per-zone capacity grows without changing zone objects.
            </li>
            <li>
              <span className="text-blueprint-white">Container Service</span> — deploy individual containers on the
              Supervisor without a full VKS cluster (toggle per Supervisor on the Domains page).
            </li>
          </ul>
        </div>
      )}
      <div className="grid grid-cols-5 gap-4">
        <div className="bp-card p-4">
          <div className="text-purple-400 text-xs font-medium uppercase tracking-wider mb-1">Supervisors</div>
          <div className="text-2xl font-bold text-blueprint-white bp-mono">{c.length}</div>
          <div className="text-xs text-blueprint-text-dim mt-1">
            across {o.length} workload domain{o.length !== 1 ? "s" : ""}
          </div>
        </div>
        <div className="bp-card p-4">
          <div className="text-purple-400 text-xs font-medium uppercase tracking-wider mb-1">Namespaces</div>
          <div className="text-2xl font-bold text-blueprint-white bp-mono">{f}</div>
          <div className="text-xs text-blueprint-text-dim mt-1">workload isolation boundaries</div>
        </div>
        <div className="bp-card p-4">
          <div className="text-purple-400 text-xs font-medium uppercase tracking-wider mb-1">VKS Clusters</div>
          <div className="text-2xl font-bold text-blueprint-white bp-mono">{g.length}</div>
          <div className="text-xs text-blueprint-text-dim mt-1">Kubernetes clusters</div>
        </div>
        <div className="bp-card p-4">
          <div className="text-purple-400 text-xs font-medium uppercase tracking-wider mb-1">CP Nodes</div>
          <div className="text-2xl font-bold text-blueprint-white bp-mono">
            {c.reduce((t, s) => {
              var r;
              var i;
              return (
                t +
                (((i =
                  (r = s.clusters.find((a) => {
                    var n;
                    if ((n = a.supervisorCluster) == null) {
                      return undefined;
                    } else {
                      return n.enabled;
                    }
                  })) == null
                    ? undefined
                    : r.supervisorCluster) == null
                  ? undefined
                  : i.controlPlaneNodes) || 0)
              );
            }, 0)}
          </div>
          <div className="text-xs text-blueprint-text-dim mt-1">Supervisor control plane VMs</div>
        </div>
        <div className="bp-card p-4">
          <div className="text-purple-400 text-xs font-medium uppercase tracking-wider mb-1">Total vCPU</div>
          <div className="text-2xl font-bold text-blueprint-white bp-mono">
            {c.reduce((t, s) => {
              var i;
              const r =
                (i = s.clusters.find((a) => {
                  var n;
                  if ((n = a.supervisorCluster) == null) {
                    return undefined;
                  } else {
                    return n.enabled;
                  }
                })) == null
                  ? undefined
                  : i.supervisorCluster;
              return t + r.controlPlaneNodes * r.controlPlaneResources.vcpuPerNode;
            }, 0)}
          </div>
          <div className="text-xs text-blueprint-text-dim mt-1">for Supervisor CP</div>
        </div>
      </div>
      {c.length === 0 ? (
        <div className="bp-card p-8 text-center">
          <S className="h-12 w-12 text-blueprint-text-dim mx-auto mb-4" />
          <h3 className="text-lg font-medium text-blueprint-white">No Supervisors Enabled</h3>
          <p className="mt-2 text-sm text-blueprint-text-secondary max-w-md mx-auto">
            Enable vSphere Supervisor on a workload domain (or on a management cluster in a consolidated design) from
            the{" "}
            <_Component to="/domains" className="text-blueprint-cyan hover:underline">
              Domains & Clusters
            </_Component>{" "}
            page. Each workload domain has a Supervisor toggle in its configuration.
          </p>
        </div>
      ) : (
        <div className="space-y-4">
          <h2 className="text-lg font-semibold text-blueprint-white">Supervisor Domains</h2>
          {c.map((t) => {
            var a;
            var n;
            var d;
            const s =
              (a = t.clusters.find((l) => {
                var x;
                if ((x = l.supervisorCluster) == null) {
                  return undefined;
                } else {
                  return x.enabled;
                }
              })) == null
                ? undefined
                : a.supervisorCluster;
            const i = s.zoneConfiguration === "multi-zone" && t.clusters.length < 3;
            return (
              <div className="bp-card p-5" key={t.id}>
                <div className="flex items-center justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 bg-purple-400 rounded-full shadow-[0_0_8px_rgba(168,85,247,0.5)]" />
                    <h3 className="text-lg font-semibold text-blueprint-white">{t.name}</h3>
                    <span className="px-2 py-0.5 text-[10px] font-medium bg-purple-500/20 text-purple-300 rounded-full uppercase">
                      {s.model === "high-availability" ? "HA" : "Simple"}
                    </span>
                    <span className="px-2 py-0.5 text-[10px] font-medium bg-blueprint-bg-hover text-blueprint-text-secondary rounded-full uppercase">
                      {s.zoneConfiguration === "multi-zone" ? "Multi-Zone" : "Single-Zone"}
                    </span>
                    {u && ((n = s.enabledRuntimes) == null ? undefined : n.includes("container-service")) && (
                      <span className="px-2 py-0.5 text-[10px] font-medium bg-blueprint-cyan/15 text-blueprint-cyan border border-blueprint-cyan/30 rounded-full uppercase">
                        Container Service
                      </span>
                    )}
                  </div>
                  <_Component
                    to="/domains"
                    className="flex items-center gap-1 text-xs text-blueprint-cyan hover:text-blueprint-white transition-colors"
                  >
                    Configure
                    <_Component2 size={14} />
                  </_Component>
                </div>
                <div className="grid grid-cols-5 gap-4 text-sm">
                  <div className="flex items-center gap-2">
                    <C size={14} className="text-purple-400" />
                    <div>
                      <div className="text-[10px] text-blueprint-text-dim uppercase">CP Nodes</div>
                      <div className="text-blueprint-white font-medium">{s.controlPlaneNodes}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <P size={14} className="text-purple-400" />
                    <div>
                      <div className="text-[10px] text-blueprint-text-dim uppercase">CP Size</div>
                      <div className="text-blueprint-white font-medium capitalize">{s.controlPlaneResources.size}</div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <_Component3 size={14} className="text-purple-400" />
                    <div>
                      <div className="text-[10px] text-blueprint-text-dim uppercase">Network</div>
                      <div className="text-blueprint-white font-medium">
                        {s.networkingStack === "nsx-vpc"
                          ? "NSX VPC"
                          : s.networkingStack === "nsx-classic"
                            ? "NSX Classic"
                            : "VDS"}
                      </div>
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] text-blueprint-text-dim uppercase">Resources (Total)</div>
                    <div className="text-blueprint-white font-medium">
                      {s.controlPlaneNodes * s.controlPlaneResources.vcpuPerNode} vCPU ·{" "}
                      {s.controlPlaneNodes * s.controlPlaneResources.memoryGBPerNode} GB
                    </div>
                  </div>
                  <div>
                    <div className="text-[10px] text-blueprint-text-dim uppercase">VM Service</div>
                    <div
                      className={`font-medium ${s.vmServiceEnabled ? "text-emerald-400" : "text-blueprint-text-dim"}`}
                    >
                      {s.vmServiceEnabled ? "Enabled" : "Disabled"}
                    </div>
                  </div>
                </div>
                {i && (
                  <div className="flex items-start gap-2 mt-3 p-2 rounded bg-blueprint-amber/10 border border-blueprint-amber/30">
                    <D size={14} className="text-blueprint-amber mt-0.5 shrink-0" />
                    <p className="text-xs text-blueprint-amber">
                      Multi-zone requires <strong>3 clusters</strong>. This domain has {t.clusters.length}.
                    </p>
                  </div>
                )}
                <div className="mt-4 pt-4 border-t border-blueprint-border/30">
                  <div className="flex items-center gap-2 mb-3">
                    <V size={14} className="text-purple-300" />
                    <span className="text-xs font-semibold text-blueprint-text-secondary uppercase tracking-wider">
                      Namespaces
                    </span>
                    <span className="px-1.5 py-0.5 text-[10px] font-medium bg-purple-500/10 text-purple-300 rounded-full">
                      {((d = s.namespaces) == null ? undefined : d.length) || 0}
                    </span>
                  </div>
                  {!s.namespaces || s.namespaces.length === 0 ? (
                    <div className="p-3 rounded bg-blueprint-bg-hover border border-blueprint-border/20 text-center">
                      <p className="text-xs text-blueprint-text-dim">
                        No namespaces configured.{" "}
                        <_Component to="/domains" className="text-blueprint-cyan hover:underline">
                          Add namespaces
                        </_Component>{" "}
                        from the Domains & Clusters page.
                      </p>
                    </div>
                  ) : (
                    <div className="overflow-hidden rounded border border-blueprint-border/30">
                      <table className="w-full text-xs">
                        <thead>
                          <tr className="bg-blueprint-bg-hover/50">
                            <th className="text-left px-3 py-2 text-blueprint-text-dim font-medium uppercase tracking-wider">
                              Name
                            </th>
                            <th className="text-left px-3 py-2 text-blueprint-text-dim font-medium uppercase tracking-wider">
                              Network
                            </th>
                            <th className="text-left px-3 py-2 text-blueprint-text-dim font-medium uppercase tracking-wider">
                              Storage Classes
                            </th>
                            <th className="text-left px-3 py-2 text-blueprint-text-dim font-medium uppercase tracking-wider">
                              VM Classes
                            </th>
                            {s.networkingStack === "nsx-vpc" && (
                              <e.Fragment>
                                <th className="text-left px-3 py-2 text-blueprint-text-dim font-medium uppercase tracking-wider">
                                  Ingress CIDR
                                </th>
                                <th className="text-left px-3 py-2 text-blueprint-text-dim font-medium uppercase tracking-wider">
                                  Egress CIDR
                                </th>
                              </e.Fragment>
                            )}
                          </tr>
                        </thead>
                        <tbody>
                          {s.namespaces.map((l) => {
                            var x;
                            var h;
                            var b;
                            var v;
                            return (
                              <tr
                                className="border-t border-blueprint-border/20 hover:bg-blueprint-bg-hover/30"
                                key={l.id}
                              >
                                <td className="px-3 py-2">
                                  <div className="flex items-center gap-1.5">
                                    <R size={12} className="text-purple-300 shrink-0" />
                                    <span className="text-blueprint-white font-medium">{l.name}</span>
                                  </div>
                                </td>
                                <td className="px-3 py-2">
                                  <span
                                    className={`px-1.5 py-0.5 rounded text-[10px] font-medium ${s.networkingStack === "nsx-vpc" ? "bg-blue-500/10 text-blue-300" : s.networkingStack === "nsx-classic" ? "bg-cyan-500/10 text-cyan-300" : "bg-slate-500/10 text-slate-300"}`}
                                  >
                                    {s.networkingStack === "nsx-vpc"
                                      ? "VPC"
                                      : s.networkingStack === "nsx-classic"
                                        ? "T1 Gateway"
                                        : "Port Group"}
                                  </span>
                                </td>
                                <td className="px-3 py-2 text-blueprint-text-secondary">
                                  {((x = l.storageClasses) == null ? undefined : x.length) > 0 ? (
                                    l.storageClasses.join(", ")
                                  ) : (
                                    <span className="text-blueprint-text-dim">—</span>
                                  )}
                                </td>
                                <td className="px-3 py-2 text-blueprint-text-secondary">
                                  {((h = l.vmClasses) == null ? undefined : h.length) > 0 ? (
                                    l.vmClasses.join(", ")
                                  ) : (
                                    <span className="text-blueprint-text-dim">—</span>
                                  )}
                                </td>
                                {s.networkingStack === "nsx-vpc" && (
                                  <e.Fragment>
                                    <td className="px-3 py-2 text-blueprint-text-secondary font-mono text-xs">
                                      {((b = l.networkConfig) == null ? undefined : b.ingressCidr) || (
                                        <span className="text-blueprint-text-dim">—</span>
                                      )}
                                    </td>
                                    <td className="px-3 py-2 text-blueprint-text-secondary font-mono text-xs">
                                      {((v = l.networkConfig) == null ? undefined : v.egressCidr) || (
                                        <span className="text-blueprint-text-dim">—</span>
                                      )}
                                    </td>
                                  </e.Fragment>
                                )}
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
export { Z as default };
