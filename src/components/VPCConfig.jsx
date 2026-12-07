import { j as e } from "../vendor/reactflow.js";
import {
  r as c,
  w as X,
  d as Z,
  af as _,
  e as E,
  g as _Component3,
  C as _Component4,
  $ as _Component5,
} from "../vendor/icons.js";
import { f as se, h as re, j as ae, a as L, L as _Component2 } from "../main.jsx";
import { D as _Component } from "./DomainSelector.jsx";
import "../vendor/cjs-helpers.js";
function C() {
  return crypto.randomUUID();
}
function F() {
  return {
    tier0Gateways: [],
    tier1Gateways: [],
    edgeClusters: [],
  };
}
function be() {
  var D;
  var B;
  const w = se();
  const W = re();
  const k = ae();
  const S = L((t) => t.updateNSXAdvancedConfig);
  const I = L((t) => t.updateWorkloadDomainNSXConfig);
  const V = w.workloadDomains || [];
  const [h, T] = c.useState("management");
  const u = h === "management";
  const b = u ? null : V.find((t) => t.id === h);
  c.useEffect(() => {
    if (!u && !b) {
      T("management");
    }
  }, [u, b]);
  const a = u ? (k == null ? undefined : k.nsxAdvanced) || F() : (b == null ? undefined : b.nsxAdvanced) || F();
  const l = c.useCallback(
    (t) => {
      if (u) {
        S(t);
      } else {
        I(h, t);
      }
    },
    [u, h, S, I],
  );
  const z = a.networkingModel ?? "segment";
  const P = z === "vpc" || z === "both";
  const f = u ? "" : `${((b == null ? undefined : b.name) || "").replace(/\s+/g, "-").toLowerCase()}-`;
  const M = c.useCallback(() => {
    var r;
    var s;
    const t = {
      id: C(),
      name: `${f}transit-gw-${(((r = a.transitGateways) == null ? undefined : r.length) ?? 0) + 1}`,
      type: "distributed",
      providerGatewayId: ((s = a.tier0Gateways[0]) == null ? undefined : s.id) || "",
      natEnabled: true,
      firewallEnabled: false,
    };
    l({
      transitGateways: [...(a.transitGateways ?? []), t],
    });
  }, [a.transitGateways, a.tier0Gateways, l, f]);
  const p = c.useCallback(
    (t, r) => {
      l({
        transitGateways: (a.transitGateways ?? []).map((s) =>
          s.id === t
            ? {
                ...s,
                ...r,
              }
            : s,
        ),
      });
    },
    [a.transitGateways, l],
  );
  const R = c.useCallback(
    (t) => {
      l({
        transitGateways: (a.transitGateways ?? []).filter((r) => r.id !== t),
      });
    },
    [a.transitGateways, l],
  );
  const H = c.useCallback(() => {
    var r;
    var s;
    var n;
    const t = {
      id: C(),
      name: `${f}project-${(((r = a.projects) == null ? undefined : r.length) ?? 0) + 1}`,
      transitGatewayId: ((n = (s = a.transitGateways) == null ? undefined : s[0]) == null ? undefined : n.id) || "",
      vpcs: [],
    };
    l({
      projects: [...(a.projects ?? []), t],
    });
  }, [a.projects, a.transitGateways, l, f]);
  const A = c.useCallback(
    (t, r) => {
      l({
        projects: (a.projects ?? []).map((s) =>
          s.id === t
            ? {
                ...s,
                ...r,
              }
            : s,
        ),
      });
    },
    [a.projects, l],
  );
  const U = c.useCallback(
    (t) => {
      l({
        projects: (a.projects ?? []).filter((r) => r.id !== t),
      });
    },
    [a.projects, l],
  );
  const q = c.useCallback(
    (t) => {
      const r = (a.projects ?? []).find((o) => o.id === t);
      const s = `${(r == null ? undefined : r.name) || "project"}-vpc-`;
      const n = new Set(((r == null ? undefined : r.vpcs) ?? []).map((o) => o.name));
      let i = ((r == null ? undefined : r.vpcs.length) ?? 0) + 1;
      while (n.has(`${s}${i}`)) {
        i++;
      }
      const x = {
        id: C(),
        name: `${s}${i}`,
        subnets: [],
      };
      l({
        projects: (a.projects ?? []).map((o) =>
          o.id === t
            ? {
                ...o,
                vpcs: [...o.vpcs, x],
              }
            : o,
        ),
      });
    },
    [a.projects, l],
  );
  const g = c.useCallback(
    (t, r, s) => {
      l({
        projects: (a.projects ?? []).map((n) =>
          n.id === t
            ? {
                ...n,
                vpcs: n.vpcs.map((i) =>
                  i.id === r
                    ? {
                        ...i,
                        ...s,
                      }
                    : i,
                ),
              }
            : n,
        ),
      });
    },
    [a.projects, l],
  );
  const J = c.useCallback(
    (t, r) => {
      l({
        projects: (a.projects ?? []).map((s) =>
          s.id === t
            ? {
                ...s,
                vpcs: s.vpcs.filter((n) => n.id !== r),
              }
            : s,
        ),
      });
    },
    [a.projects, l],
  );
  const K = c.useCallback(
    (t, r) => {
      const s = {
        id: C(),
        name: `subnet-${Date.now().toString(36).slice(-4)}`,
        type: "private-vpc",
        cidr: "10.0.0.0/24",
        dhcpEnabled: true,
      };
      l({
        projects: (a.projects ?? []).map((n) =>
          n.id === t
            ? {
                ...n,
                vpcs: n.vpcs.map((i) =>
                  i.id === r
                    ? {
                        ...i,
                        subnets: [...i.subnets, s],
                      }
                    : i,
                ),
              }
            : n,
        ),
      });
    },
    [a.projects, l],
  );
  const v = c.useCallback(
    (t, r, s, n) => {
      l({
        projects: (a.projects ?? []).map((i) =>
          i.id === t
            ? {
                ...i,
                vpcs: i.vpcs.map((x) =>
                  x.id === r
                    ? {
                        ...x,
                        subnets: x.subnets.map((o) =>
                          o.id === s
                            ? {
                                ...o,
                                ...n,
                              }
                            : o,
                        ),
                      }
                    : x,
                ),
              }
            : i,
        ),
      });
    },
    [a.projects, l],
  );
  const O = c.useCallback(
    (t, r, s) => {
      l({
        projects: (a.projects ?? []).map((n) =>
          n.id === t
            ? {
                ...n,
                vpcs: n.vpcs.map((i) =>
                  i.id === r
                    ? {
                        ...i,
                        subnets: i.subnets.filter((x) => x.id !== s),
                      }
                    : i,
                ),
              }
            : n,
        ),
      });
    },
    [a.projects, l],
  );
  const N = ((D = a.transitGateways) == null ? undefined : D.length) ?? 0;
  const j = ((B = a.projects) == null ? undefined : B.length) ?? 0;
  const G = (a.projects ?? []).reduce((t, r) => t + r.vpcs.length, 0);
  const [$, Q] = c.useState(new Set());
  const Y = (t) => {
    Q((r) => {
      const s = new Set(r);
      if (s.has(t)) {
        s.delete(t);
      } else {
        s.add(t);
      }
      return s;
    });
  };
  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-linear-to-br from-purple-500/20 to-indigo-500/20 rounded-lg">
            <X className="text-purple-400" size={28} />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-blueprint-white">VPC Networking</h1>
            <p className="text-blueprint-text-secondary">Transit gateways, projects, VPCs, and subnets</p>
          </div>
          {W && (
            <div className="flex items-center gap-2 px-3 py-1 bg-blueprint-cyan/10 border border-blueprint-cyan/30 rounded-full ml-4">
              <Z size={16} className="text-blueprint-cyan" />
              <span className="text-sm text-blueprint-cyan font-medium">
                {w.instanceName}
                {!w.isFleetInstance && " (Primary)"}
              </span>
            </div>
          )}
        </div>
        {P && (N > 0 || j > 0) && (
          <div className="flex items-center gap-2 px-4 py-2 bg-purple-500/10 border border-purple-500/30 rounded-lg">
            <X className="text-purple-400" size={18} />
            <span className="text-purple-400 font-medium">
              {[N > 0 && `${N} TGW`, j > 0 && `${j} Project${j > 1 ? "s" : ""}`, G > 0 && `${G} VPC${G > 1 ? "s" : ""}`]
                .filter(Boolean)
                .join(" / ")}
            </span>
          </div>
        )}
      </div>
      <_Component
        domains={V.map((t) => ({
          id: t.id,
          name: t.name,
        }))}
        selectedId={h}
        onSelect={T}
      />
      {!P && (
        <div className="bg-blueprint-bg-card rounded-xl border-2 border-dashed border-blueprint-border p-8 text-center">
          <_ size={32} className="mx-auto text-blueprint-text-dim mb-3" />
          <p className="text-blueprint-text-dim mb-2">
            VPC networking is not enabled. The current networking model is set to{" "}
            <strong className="text-blueprint-white">Segment</strong>.
          </p>
          <p className="text-blueprint-text-dim mb-4 text-sm">
            Change the networking model to <strong className="text-blueprint-white">VPC</strong> or{" "}
            <strong className="text-blueprint-white">Both</strong> on the{" "}
            <_Component2 to="/nsx" className="text-blueprint-cyan hover:underline">
              NSX Networking
            </_Component2>{" "}
            page to enable VPC configuration.
          </p>
        </div>
      )}
      {P && (
        <div className="bg-blueprint-bg-card rounded-xl border border-blueprint-border p-6 space-y-8">
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-blueprint-white">Transit Gateways</h3>
              <button
                onClick={M}
                className="flex items-center gap-2 px-3 py-1.5 bg-purple-500/20 text-purple-400 rounded-lg hover:bg-purple-500/30 transition-colors"
              >
                <E size={16} /> Add Transit Gateway
              </button>
            </div>
            {N === 0 ? (
              <p className="text-blueprint-text-dim text-sm">No transit gateways. Add one to enable VPC networking.</p>
            ) : (
              <div className="space-y-3">
                {(a.transitGateways ?? []).map((t) => (
                  <div className="p-4 bg-blueprint-bg rounded-lg border border-purple-500/30" key={t.id}>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <input
                        value={t.name}
                        title={t.name}
                        onChange={(r) =>
                          p(t.id, {
                            name: r.target.value,
                          })
                        }
                        className="flex-1 min-w-0 truncate bg-transparent text-blueprint-white font-medium border-b border-transparent hover:border-blueprint-border focus:border-purple-500 outline-hidden"
                      />
                      <button onClick={() => R(t.id)} className="text-red-400 hover:text-red-300">
                        <_Component3 size={16} />
                      </button>
                    </div>
                    <div className="grid grid-cols-4 gap-4">
                      <div>
                        <label className="text-xs text-blueprint-text-dim block mb-1">Type</label>
                        <select
                          value={t.type}
                          onChange={(r) =>
                            p(t.id, {
                              type: r.target.value,
                              firewallEnabled: r.target.value === "distributed" ? false : t.firewallEnabled,
                            })
                          }
                          className="w-full bg-blueprint-bg-card text-blueprint-white border border-blueprint-border rounded-sm px-2 py-1 text-sm"
                        >
                          <option value="centralized">Centralized</option>
                          <option value="distributed">Distributed (Edge-less)</option>
                        </select>
                      </div>
                      {t.type === "centralized" ? (
                        <div>
                          <label className="text-xs text-blueprint-text-dim block mb-1">Provider Gateway (T0)</label>
                          <select
                            value={t.providerGatewayId}
                            onChange={(r) =>
                              p(t.id, {
                                providerGatewayId: r.target.value,
                              })
                            }
                            className="w-full bg-blueprint-bg-card text-blueprint-white border border-blueprint-border rounded-sm px-2 py-1 text-sm"
                          >
                            <option value="">Select T0...</option>
                            {a.tier0Gateways.map((r) => (
                              <option value={r.id} key={r.id}>
                                {r.name}
                              </option>
                            ))}
                          </select>
                        </div>
                      ) : (
                        <div>
                          <label className="text-xs text-blueprint-text-dim block mb-1">Physical VLAN ID</label>
                          <input
                            type="number"
                            value={t.physicalVlanId ?? ""}
                            onChange={(r) =>
                              p(t.id, {
                                physicalVlanId: r.target.value ? Number(r.target.value) : undefined,
                              })
                            }
                            placeholder="e.g. 100"
                            className="w-full bg-blueprint-bg-card text-blueprint-white border border-blueprint-border rounded-sm px-2 py-1 text-sm"
                          />
                        </div>
                      )}
                      {t.type === "centralized" && (
                        <div>
                          <label className="text-xs text-blueprint-text-dim block mb-1">Edge Cluster</label>
                          <select
                            value={t.edgeClusterId ?? ""}
                            onChange={(r) =>
                              p(t.id, {
                                edgeClusterId: r.target.value,
                              })
                            }
                            className="w-full bg-blueprint-bg-card text-blueprint-white border border-blueprint-border rounded-sm px-2 py-1 text-sm"
                          >
                            <option value="">Select...</option>
                            {a.edgeClusters.map((r) => (
                              <option value={r.id} key={r.id}>
                                {r.name}
                              </option>
                            ))}
                          </select>
                        </div>
                      )}
                      <div>
                        <label className="text-xs text-blueprint-text-dim block mb-1">External IP Block</label>
                        <input
                          value={t.externalIpBlock ?? ""}
                          onChange={(r) =>
                            p(t.id, {
                              externalIpBlock: r.target.value,
                            })
                          }
                          placeholder="e.g. 192.168.1.0/24"
                          className="w-full bg-blueprint-bg-card text-blueprint-white border border-blueprint-border rounded-sm px-2 py-1 text-sm"
                        />
                      </div>
                    </div>
                    <div className="flex items-center gap-6 mt-3">
                      <label className="flex items-center gap-2 text-sm text-blueprint-text-secondary">
                        <input
                          type="checkbox"
                          checked={t.natEnabled}
                          onChange={(r) =>
                            p(t.id, {
                              natEnabled: r.target.checked,
                            })
                          }
                          className="rounded-sm"
                        />
                        {t.type === "distributed" ? "Reflexive NAT (stateless)" : "NAT Enabled"}
                      </label>
                      {t.type === "centralized" && (
                        <label className="flex items-center gap-2 text-sm text-blueprint-text-secondary">
                          <input
                            type="checkbox"
                            checked={t.firewallEnabled}
                            onChange={(r) =>
                              p(t.id, {
                                firewallEnabled: r.target.checked,
                              })
                            }
                            className="rounded-sm"
                          />
                          N-S Firewall
                        </label>
                      )}
                    </div>
                    {t.type === "distributed" && (
                      <p className="text-xs text-amber-400/70 mt-2">
                        Distributed mode — NSX Edge cluster not required. Traffic is processed on ESX hosts directly via
                        the distributed router.
                      </p>
                    )}
                  </div>
                ))}
              </div>
            )}
          </div>
          <div>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-blueprint-white">Projects & VPCs</h3>
              <button
                onClick={H}
                className="flex items-center gap-2 px-3 py-1.5 bg-indigo-500/20 text-indigo-400 rounded-lg hover:bg-indigo-500/30 transition-colors"
              >
                <E size={16} /> Add Project
              </button>
            </div>
            {j === 0 ? (
              <p className="text-blueprint-text-dim text-sm">
                No projects. Create a transit gateway first, then add a project.
              </p>
            ) : (
              <div className="space-y-4">
                {(a.projects ?? []).map((t) => {
                  var r;
                  return (
                    <div className="border border-indigo-500/30 rounded-lg overflow-hidden" key={t.id}>
                      <div
                        className="flex items-center justify-between gap-2 p-4 bg-indigo-500/10 cursor-pointer"
                        onClick={() => Y(t.id)}
                      >
                        <div className="flex flex-1 min-w-0 items-center gap-3">
                          {$.has(t.id) ? (
                            <_Component4 size={16} className="shrink-0 text-indigo-400" />
                          ) : (
                            <_Component5 size={16} className="shrink-0 text-indigo-400" />
                          )}
                          <input
                            value={t.name}
                            title={t.name}
                            onChange={(s) => {
                              s.stopPropagation();
                              A(t.id, {
                                name: s.target.value,
                              });
                            }}
                            onClick={(s) => s.stopPropagation()}
                            className="flex-1 min-w-0 truncate bg-transparent text-blueprint-white font-medium border-b border-transparent hover:border-blueprint-border focus:border-indigo-500 outline-hidden"
                          />
                          <span className="shrink-0 text-xs text-blueprint-text-dim">
                            TGW:{" "}
                            {((r = (a.transitGateways ?? []).find((s) => s.id === t.transitGatewayId)) == null
                              ? undefined
                              : r.name) ?? "None"}
                          </span>
                          <span className="shrink-0 px-2 py-0.5 text-xs bg-indigo-500/20 text-indigo-400 rounded-sm">
                            {t.vpcs.length} VPC{t.vpcs.length !== 1 ? "s" : ""}
                          </span>
                        </div>
                        <button
                          onClick={(s) => {
                            s.stopPropagation();
                            U(t.id);
                          }}
                          className="shrink-0 text-red-400 hover:text-red-300"
                        >
                          <_Component3 size={16} />
                        </button>
                      </div>
                      {$.has(t.id) && (
                        <div className="p-4 space-y-4">
                          <div className="flex items-center gap-4 mb-2">
                            <label className="text-xs text-blueprint-text-dim">Transit Gateway:</label>
                            <select
                              value={t.transitGatewayId}
                              onChange={(s) =>
                                A(t.id, {
                                  transitGatewayId: s.target.value,
                                })
                              }
                              className="bg-blueprint-bg-card text-blueprint-white border border-blueprint-border rounded-sm px-2 py-1 text-sm"
                            >
                              <option value="">Select...</option>
                              {(a.transitGateways ?? []).map((s) => (
                                <option value={s.id} key={s.id}>
                                  {s.name}
                                </option>
                              ))}
                            </select>
                            <button
                              onClick={() => q(t.id)}
                              className="flex items-center gap-1 px-2 py-1 bg-blue-500/20 text-blue-400 rounded-sm text-xs hover:bg-blue-500/30"
                            >
                              <E size={12} /> Add VPC
                            </button>
                          </div>
                          {t.vpcs.map((s) => {
                            var n;
                            var i;
                            var x;
                            var o;
                            return (
                              <div className="p-3 bg-blueprint-bg rounded-lg border border-blueprint-border" key={s.id}>
                                <div className="flex items-center justify-between gap-2 mb-2">
                                  <input
                                    value={s.name}
                                    title={s.name}
                                    onChange={(d) =>
                                      g(t.id, s.id, {
                                        name: d.target.value,
                                      })
                                    }
                                    aria-label="VPC name"
                                    className="flex-1 min-w-0 truncate bg-transparent text-sm font-medium text-blueprint-white border-b border-transparent hover:border-blueprint-border focus:border-blue-500 outline-hidden"
                                  />
                                  <div className="flex shrink-0 items-center gap-2">
                                    <button
                                      onClick={() => K(t.id, s.id)}
                                      className="text-xs text-teal-400 hover:text-teal-300"
                                    >
                                      + Subnet
                                    </button>
                                    <button onClick={() => J(t.id, s.id)} className="text-red-400 hover:text-red-300">
                                      <_Component3 size={14} />
                                    </button>
                                  </div>
                                </div>
                                <div className="flex flex-wrap gap-3 mb-2 py-1.5 px-2 bg-blueprint-bg-card/50 rounded-sm border border-blueprint-border/50">
                                  <label
                                    className="flex items-center gap-1.5 text-xs text-blueprint-text-secondary cursor-pointer"
                                    title="Enable NAT for outbound/inbound traffic on this VPC"
                                  >
                                    <input
                                      type="checkbox"
                                      checked={((n = s.services) == null ? undefined : n.natEnabled) ?? false}
                                      onChange={(d) =>
                                        g(t.id, s.id, {
                                          services: {
                                            ...s.services,
                                            natEnabled: d.target.checked,
                                          },
                                        })
                                      }
                                      className="rounded-sm border-blueprint-border text-blue-500 focus:ring-blue-500/30"
                                    />
                                    NAT
                                  </label>
                                  <label
                                    className="flex items-center gap-1.5 text-xs text-blueprint-text-secondary cursor-pointer"
                                    title="Enable East-West distributed firewall within this VPC"
                                  >
                                    <input
                                      type="checkbox"
                                      checked={((i = s.services) == null ? undefined : i.eastWestFirewall) ?? false}
                                      onChange={(d) =>
                                        g(t.id, s.id, {
                                          services: {
                                            ...s.services,
                                            eastWestFirewall: d.target.checked,
                                          },
                                        })
                                      }
                                      className="rounded-sm border-blueprint-border text-blue-500 focus:ring-blue-500/30"
                                    />
                                    E-W FW
                                  </label>
                                  <label
                                    className="flex items-center gap-1.5 text-xs text-blueprint-text-secondary cursor-pointer"
                                    title="Enable Avi (NSX ALB) load balancer for this VPC"
                                  >
                                    <input
                                      type="checkbox"
                                      checked={((x = s.services) == null ? undefined : x.aviLoadBalancer) ?? false}
                                      onChange={(d) =>
                                        g(t.id, s.id, {
                                          services: {
                                            ...s.services,
                                            aviLoadBalancer: d.target.checked,
                                          },
                                        })
                                      }
                                      className="rounded-sm border-blueprint-border text-blue-500 focus:ring-blue-500/30"
                                    />
                                    Avi LB
                                  </label>
                                  <label
                                    className="flex items-center gap-1.5 text-xs text-blueprint-text-secondary cursor-pointer"
                                    title="Enable DHCP service on VPC segments"
                                  >
                                    <input
                                      type="checkbox"
                                      checked={((o = s.services) == null ? undefined : o.dhcpService) ?? false}
                                      onChange={(d) =>
                                        g(t.id, s.id, {
                                          services: {
                                            ...s.services,
                                            dhcpService: d.target.checked,
                                          },
                                        })
                                      }
                                      className="rounded-sm border-blueprint-border text-blue-500 focus:ring-blue-500/30"
                                    />
                                    DHCP
                                  </label>
                                </div>
                                {s.subnets.length > 0 && (
                                  <table className="w-full text-xs">
                                    <thead>
                                      <tr className="text-blueprint-text-dim border-b border-blueprint-border">
                                        <th className="text-left py-1 pr-2">Name</th>
                                        <th className="text-left py-1 pr-2">Type</th>
                                        <th className="text-left py-1 pr-2">CIDR</th>
                                        <th className="text-left py-1 pr-2">DHCP</th>
                                        <th className="text-left py-1" />
                                      </tr>
                                    </thead>
                                    <tbody>
                                      {s.subnets.map((d) => (
                                        <tr className="text-blueprint-text-secondary" key={d.id}>
                                          <td className="py-1 pr-2">
                                            <input
                                              type="text"
                                              value={d.name}
                                              onChange={(m) =>
                                                v(t.id, s.id, d.id, {
                                                  name: m.target.value,
                                                })
                                              }
                                              className="w-full bg-transparent border-b border-transparent hover:border-blueprint-border focus:border-blue-500 focus:outline-hidden text-xs text-blueprint-text-secondary px-0.5 py-0.5"
                                            />
                                          </td>
                                          <td className="py-1 pr-2">
                                            <select
                                              value={d.type}
                                              onChange={(m) =>
                                                v(t.id, s.id, d.id, {
                                                  type: m.target.value,
                                                })
                                              }
                                              className={`px-1.5 py-0.5 rounded text-xs border-0 cursor-pointer focus:outline-hidden focus:ring-1 focus:ring-blue-500/30 ${d.type === "public" ? "bg-green-500/20 text-green-400" : d.type === "private-vpc" ? "bg-amber-500/20 text-amber-400" : d.type === "private-tgw" ? "bg-purple-500/20 text-purple-400" : "bg-slate-500/20 text-slate-400"}`}
                                            >
                                              <option value="public">public</option>
                                              <option value="private-vpc">private-vpc</option>
                                              <option value="private-tgw">private-tgw</option>
                                            </select>
                                          </td>
                                          <td className="py-1 pr-2">
                                            <input
                                              type="text"
                                              value={d.cidr}
                                              onChange={(m) =>
                                                v(t.id, s.id, d.id, {
                                                  cidr: m.target.value,
                                                })
                                              }
                                              className="w-full bg-transparent border-b border-transparent hover:border-blueprint-border focus:border-blue-500 focus:outline-hidden text-xs text-blueprint-text-secondary px-0.5 py-0.5 font-mono"
                                              placeholder="10.0.0.0/24"
                                            />
                                          </td>
                                          <td className="py-1 pr-2">
                                            <input
                                              type="checkbox"
                                              checked={d.dhcpEnabled}
                                              onChange={(m) =>
                                                v(t.id, s.id, d.id, {
                                                  dhcpEnabled: m.target.checked,
                                                })
                                              }
                                              className="rounded-sm border-blueprint-border text-blue-500 focus:ring-blue-500/30 cursor-pointer"
                                            />
                                          </td>
                                          <td className="py-1 text-right">
                                            <button
                                              onClick={() => O(t.id, s.id, d.id)}
                                              className="text-red-400 hover:text-red-300"
                                            >
                                              <_Component3 size={12} />
                                            </button>
                                          </td>
                                        </tr>
                                      ))}
                                    </tbody>
                                  </table>
                                )}
                              </div>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
export { be as default };
