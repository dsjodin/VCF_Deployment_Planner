import { j as e, r as Le } from "../vendor/reactflow.js";
import {
  e as F,
  q as _Component,
  g as H,
  ah as $e,
  aY as Be,
  aq as _Component2,
  r as S,
  N as _Component3,
  T as Fe,
  C as _Component4,
  $ as _Component5,
  z as _Component6,
  X as _Component7,
  aZ as Ne,
  aQ as He,
  at as We,
  E as xe,
  ar as _e,
  aP as Oe,
  ai as _Component0,
  a_ as _Component1,
  a6 as _Component10,
  d as Ke,
} from "../vendor/icons.js";
import { o as we, k as Pe, f as Ve, h as qe, j as Xe, a as z, _ as Ze } from "../main.jsx";
import { g as Q, c as Qe, s as Ye, D as Se, a as Je, b as Ce, C as de, d as Ge, e as Ue } from "../lib/nsxHelpers.jsx";
import { D as _Component11 } from "./DomainSelector.jsx";
import "../vendor/cjs-helpers.js";
function _Component12({ clusters: i, onAdd: m, onUpdate: G, onRemove: g }) {
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-semibold text-blueprint-white">Edge Clusters</h2>
          <p className="text-sm text-blueprint-text-dim mt-1">
            NSX Edge clusters provide north-south routing services for Tier-0 gateways
          </p>
        </div>
        <button onClick={m} className="bp-btn-primary">
          <F size={16} />
          Add Edge Cluster
        </button>
      </div>
      {i.length === 0 ? (
        <div className="bg-blueprint-bg rounded-xl border-2 border-dashed border-blueprint-border p-12 text-center">
          <_Component className="mx-auto text-blueprint-text-dim mb-4" size={48} />
          <p className="text-blueprint-text-dim mb-4">No edge clusters configured</p>
          <button onClick={m} className="text-blueprint-cyan hover:text-blueprint-white transition-colors">
            Add edge cluster
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {i.map((u) => (
            <div className="border border-blueprint-border rounded-lg p-5 bg-blueprint-bg-lighter" key={u.id}>
              <div className="flex justify-between items-start gap-2 mb-4">
                <div className="flex-1 min-w-0 flex">
                  <input
                    type="text"
                    value={u.name}
                    onChange={(s) =>
                      G(u.id, {
                        name: s.target.value,
                      })
                    }
                    placeholder="Edge Cluster Name"
                    title={u.name || "Click to rename edge cluster"}
                    className="flex-1 min-w-0 truncate text-lg font-medium bg-transparent text-blueprint-white border-b border-dashed border-blueprint-border/50 hover:border-blueprint-border focus:border-blueprint-cyan focus:outline-hidden px-1"
                  />
                </div>
                <button
                  onClick={() => g(u.id)}
                  className="p-2 text-blueprint-text-dim hover:text-blueprint-amber transition-colors"
                  title="Remove edge cluster"
                >
                  <H size={20} />
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">Member Count</label>
                  <input
                    type="range"
                    min={2}
                    max={10}
                    value={u.memberCount}
                    onChange={(s) =>
                      G(u.id, {
                        memberCount: parseInt(s.target.value),
                      })
                    }
                    className="w-full accent-blueprint-cyan"
                  />
                  <div className="flex justify-between text-xs text-blueprint-text-dim mt-1">
                    <span>2</span>
                    <span className="text-blueprint-cyan font-medium">{u.memberCount} nodes</span>
                    <span>10</span>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">Form Factor</label>
                  <select
                    value={u.formFactor}
                    onChange={(s) =>
                      G(u.id, {
                        formFactor: s.target.value,
                      })
                    }
                    className="bp-input w-full"
                  >
                    <option value="small">Small (2 vCPU, 4 GB)</option>
                    <option value="medium">Medium (4 vCPU, 8 GB)</option>
                    <option value="large">Large (8 vCPU, 32 GB)</option>
                    <option value="extra-large">Extra Large (16 vCPU, 64 GB)</option>
                  </select>
                </div>
              </div>
              {(() => {
                const s = we[u.formFactor] || we.large;
                return (
                  <div className="mt-4 pt-4 border-t border-blueprint-border/50">
                    <div className="grid grid-cols-3 gap-4 text-sm">
                      <div className="flex items-center gap-2 text-blueprint-text-secondary">
                        <$e size={14} className="text-blueprint-cyan" />
                        <span>{s.vcpu * u.memberCount} vCPU</span>
                        <span className="text-blueprint-text-dim">
                          ({s.vcpu} x {u.memberCount})
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-blueprint-text-secondary">
                        <Be size={14} className="text-blueprint-cyan" />
                        <span>{s.memoryGB * u.memberCount} GB RAM</span>
                        <span className="text-blueprint-text-dim">
                          ({s.memoryGB} x {u.memberCount})
                        </span>
                      </div>
                      <div className="flex items-center gap-2 text-blueprint-text-secondary">
                        <_Component2 size={14} className="text-blueprint-cyan" />
                        <span>{s.storageGB * u.memberCount} GB Storage</span>
                        <span className="text-blueprint-text-dim">
                          ({s.storageGB} x {u.memberCount})
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })()}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
let ke = 0;
function st() {
  ke += 1;
  return `iface-${Date.now()}-${ke}`;
}
function rt(i, m) {
  if (!i) {
    return "";
  }
  const G = i.match(/^(\d+\.\d+\.\d+)\.\d+\/\d+$/);
  if (G) {
    return `${G[1]}.${m}`;
  } else {
    return "";
  }
}
function _Component13({
  gateways: i,
  edgeClusters: m,
  edgeUplinkSubnet: G,
  networkingModel: g,
  onAdd: u,
  onUpdate: s,
  onRemove: d,
}) {
  const C = g === "vpc" || g === "both";
  const [w, y] = S.useState({});
  const [A, I] = S.useState({});
  const L = (t) => {
    y((r) => ({
      ...r,
      [t]: !r[t],
    }));
  };
  const _ = (t) => {
    I((r) => ({
      ...r,
      [t]: !r[t],
    }));
  };
  const O = (t, r, l) => {
    const o = (l === "external" ? r.externalInterfaces : r.serviceInterfaces || []).length + 1;
    const n = l === "external" ? rt(G, o) : "";
    const c = l === "external" ? (G == null ? undefined : G.match(/\/(\d+)$/)) : null;
    const v = c ? parseInt(c[1], 10) : 24;
    const k = {
      id: st(),
      name: l === "external" ? `Uplink ${o}` : "",
      type: l,
      subnets: [
        {
          ipAddress: n,
          prefixLength: v,
        },
      ],
    };
    if (l === "external") {
      s(t, {
        externalInterfaces: [...r.externalInterfaces, k],
      });
    } else {
      s(t, {
        serviceInterfaces: [...(r.serviceInterfaces || []), k],
      });
    }
  };
  const M = (t, r, l, o, n) => {
    if (l === "external") {
      const c = [...r.externalInterfaces];
      c[o] = {
        ...c[o],
        ...n,
      };
      s(t, {
        externalInterfaces: c,
      });
    } else {
      const c = [...(r.serviceInterfaces || [])];
      c[o] = {
        ...c[o],
        ...n,
      };
      s(t, {
        serviceInterfaces: c,
      });
    }
  };
  const $ = (t, r, l, o) => {
    if (l === "external") {
      const n = [...r.externalInterfaces];
      n.splice(o, 1);
      s(t, {
        externalInterfaces: n,
      });
    } else {
      const n = [...(r.serviceInterfaces || [])];
      n.splice(o, 1);
      s(t, {
        serviceInterfaces: n,
      });
    }
  };
  const j = (t, r, l, o) => {
    const v = [
      ...(l === "external" ? r.externalInterfaces : r.serviceInterfaces || [])[o].subnets,
      {
        ipAddress: "",
        prefixLength: 24,
      },
    ];
    M(t, r, l, o, {
      subnets: v,
    });
  };
  const b = (t, r, l, o, n) => {
    const k = (l === "external" ? r.externalInterfaces : r.serviceInterfaces || [])[o].subnets.filter(
      (X, Y) => Y !== n,
    );
    M(t, r, l, o, {
      subnets:
        k.length > 0
          ? k
          : [
              {
                ipAddress: "",
                prefixLength: 24,
              },
            ],
    });
  };
  const f = (t, r, l, o, n, c, v) => {
    const Y = [...(l === "external" ? r.externalInterfaces : r.serviceInterfaces || [])[o].subnets];
    Y[n] = {
      ...Y[n],
      [c]: v,
    };
    M(t, r, l, o, {
      subnets: Y,
    });
  };
  const E = (t, r, l) => {
    const o = {
      address: "",
      remoteAS: (l === "ibgp" && r.bgpLocalAS) || 65000,
      keepalive: 60,
      holdtime: 180,
      type: l,
    };
    s(t, {
      bgpNeighbors: [...(r.bgpNeighbors || []), o],
    });
  };
  const P = (t, r, l, o) => {
    const n = [...(r.bgpNeighbors || [])];
    n[l] = {
      ...n[l],
      ...o,
    };
    s(t, {
      bgpNeighbors: n,
    });
  };
  const W = (t, r, l) => {
    const o = [...(r.bgpNeighbors || [])];
    o.splice(l, 1);
    s(t, {
      bgpNeighbors: o,
    });
  };
  const h = (t, r) =>
    (t.bgpNeighbors || [])
      .map((o, n) => ({
        neighbor: o,
        originalIndex: n,
      }))
      .filter(({ neighbor: o }) =>
        o.type
          ? o.type === r
          : r === "ibgp"
            ? t.bgpLocalAS != null && o.remoteAS === t.bgpLocalAS
            : t.bgpLocalAS == null || o.remoteAS !== t.bgpLocalAS,
      );
  const B = (t, r, l, o, n) => (
    <div className="border border-blueprint-border/50 rounded-lg p-3 bg-blueprint-bg/50" key={l.id}>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 items-end">
        <div>
          <label className="block text-xs text-blueprint-text-dim mb-1">Name</label>
          <input
            type="text"
            value={l.name}
            onChange={(c) =>
              M(t, r, n, o, {
                name: c.target.value,
              })
            }
            placeholder={n === "external" ? "e.g., uplink-1" : "e.g., service-1"}
            className="bp-input w-full text-sm"
          />
        </div>
        <div>
          <label className="block text-xs text-blueprint-text-dim mb-1">Type</label>
          <select
            value={l.type}
            onChange={(c) =>
              M(t, r, n, o, {
                type: c.target.value,
              })
            }
            className="bp-input w-full text-sm"
          >
            <option value="external">External</option>
            <option value="service">Service</option>
            <option value="loopback">Loopback</option>
          </select>
        </div>
        <div>
          <label className="block text-xs text-blueprint-text-dim mb-1">MTU</label>
          <input
            type="number"
            value={l.mtu || ""}
            onChange={(c) =>
              M(t, r, n, o, {
                mtu: parseInt(c.target.value) || undefined,
              })
            }
            placeholder="Default"
            className="bp-input w-full text-sm"
          />
        </div>
        <div className="flex items-end">
          <button
            onClick={() => $(t, r, n, o)}
            className="p-1.5 text-blueprint-text-dim hover:text-blueprint-amber transition-colors ml-auto"
          >
            <H size={14} />
          </button>
        </div>
      </div>
      <div className="mt-2">
        <div className="flex items-center justify-between mb-1">
          <span className="text-xs text-blueprint-text-dim">Subnets</span>
          <button
            onClick={() => j(t, r, n, o)}
            className="text-xs text-blueprint-cyan hover:text-blueprint-white transition-colors flex items-center gap-0.5"
          >
            <F size={10} /> Add
          </button>
        </div>
        {l.subnets.map((c, v) => (
          <div className="grid grid-cols-[1fr_100px_32px] gap-2 items-end mb-1" key={v}>
            <input
              type="text"
              value={c.ipAddress}
              onChange={(k) => f(t, r, n, o, v, "ipAddress", k.target.value)}
              placeholder="10.0.0.1"
              className="bp-input w-full text-sm"
            />
            <div className="flex items-center gap-1">
              <span className="text-xs text-blueprint-text-dim">/</span>
              <input
                type="number"
                value={c.prefixLength}
                onChange={(k) => f(t, r, n, o, v, "prefixLength", parseInt(k.target.value) || 24)}
                className="bp-input w-full text-sm"
                min={0}
                max={128}
              />
            </div>
            {l.subnets.length > 1 && (
              <button
                onClick={() => b(t, r, n, o, v)}
                className="p-1 text-blueprint-text-dim hover:text-blueprint-amber transition-colors"
              >
                <H size={12} />
              </button>
            )}
          </div>
        ))}
      </div>
    </div>
  );
  const R = (t, r, l) => {
    const o = l === "external" ? r.externalInterfaces : r.serviceInterfaces || [];
    const n = l === "external" ? "External Interfaces" : "Service Interfaces";
    const c =
      l === "external" ? "Uplinks to physical network (ToR/spine switches)" : "Connections to service appliances";
    const v = l === "external" ? "text-blueprint-cyan" : "text-amber-400";
    return (
      <div className="mt-4">
        <div className="flex justify-between items-center mb-2">
          <div>
            <span className={`text-sm font-medium ${v}`}>{n}</span>
            <span className="text-xs text-blueprint-text-dim ml-2">— {c}</span>
          </div>
          <button
            onClick={() => O(t, r, l)}
            className="text-xs text-blueprint-cyan hover:text-blueprint-white transition-colors flex items-center gap-1"
          >
            <F size={12} /> Add {l === "external" ? "External" : "Service"}
          </button>
        </div>
        {o.length === 0 ? (
          <p className="text-xs text-blueprint-text-dim italic pl-2">No {l} interfaces configured</p>
        ) : (
          <div className="space-y-2">{o.map((k, X) => B(t, r, k, X, l))}</div>
        )}
      </div>
    );
  };
  const p = (t, r, l, o, n) => (
    <div className="border border-blueprint-border/50 rounded-lg p-3 bg-blueprint-bg/50" key={o}>
      <div className="grid grid-cols-2 md:grid-cols-5 gap-3 items-end">
        {r.externalInterfaces.length > 0 && (
          <div>
            <label className="block text-xs text-blueprint-text-dim mb-1">Source Uplink</label>
            <select
              value={l.sourceInterface || ""}
              onChange={(c) =>
                P(t, r, o, {
                  sourceInterface: c.target.value || undefined,
                })
              }
              className="bp-input w-full text-sm"
            >
              <option value="">Select uplink...</option>
              {r.externalInterfaces.map((c) => (
                <option value={c.id} key={c.id}>
                  {c.name || c.id}
                </option>
              ))}
            </select>
          </div>
        )}
        <div>
          <label className="block text-xs text-blueprint-text-dim mb-1">Neighbor Address</label>
          <input
            type="text"
            value={l.address}
            onChange={(c) =>
              P(t, r, o, {
                address: c.target.value,
              })
            }
            placeholder="192.168.1.1"
            className="bp-input w-full text-sm"
          />
        </div>
        <div>
          <label className="block text-xs text-blueprint-text-dim mb-1">Remote AS</label>
          <input
            type="number"
            value={l.remoteAS}
            onChange={(c) =>
              P(t, r, o, {
                remoteAS: parseInt(c.target.value) || 0,
              })
            }
            className="bp-input w-full text-sm"
          />
        </div>
        <div>
          <label className="block text-xs text-blueprint-text-dim mb-1">Source Address</label>
          <input
            type="text"
            value={l.sourceAddress || ""}
            onChange={(c) =>
              P(t, r, o, {
                sourceAddress: c.target.value || undefined,
              })
            }
            placeholder="Optional"
            className="bp-input w-full text-sm"
          />
        </div>
        <div className="flex items-end gap-2">
          <label className="flex items-center gap-1.5 text-xs text-blueprint-text-dim cursor-pointer">
            <input
              type="checkbox"
              checked={l.bfdEnabled || false}
              onChange={(c) =>
                P(t, r, o, {
                  bfdEnabled: c.target.checked,
                })
              }
              className="accent-blueprint-cyan"
            />
            BFD
          </label>
          <button
            onClick={() => W(t, r, o)}
            className="p-1.5 text-blueprint-text-dim hover:text-blueprint-amber transition-colors ml-auto"
          >
            <H size={14} />
          </button>
        </div>
      </div>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-3 items-end mt-2">
        <div>
          <label className="block text-xs text-blueprint-text-dim mb-1">Keepalive (s)</label>
          <input
            type="number"
            value={l.keepalive}
            onChange={(c) =>
              P(t, r, o, {
                keepalive: parseInt(c.target.value) || 60,
              })
            }
            className="bp-input w-full text-sm"
          />
        </div>
        <div>
          <label className="block text-xs text-blueprint-text-dim mb-1">Hold Time (s)</label>
          <input
            type="number"
            value={l.holdtime}
            onChange={(c) =>
              P(t, r, o, {
                holdtime: parseInt(c.target.value) || 180,
              })
            }
            className="bp-input w-full text-sm"
          />
        </div>
        <div>
          <label className="block text-xs text-blueprint-text-dim mb-1">In Route Filter</label>
          <input
            type="text"
            value={l.routeFilterIn || ""}
            onChange={(c) =>
              P(t, r, o, {
                routeFilterIn: c.target.value || undefined,
              })
            }
            placeholder="Optional prefix list"
            className="bp-input w-full text-sm"
          />
        </div>
        <div>
          <label className="block text-xs text-blueprint-text-dim mb-1">Out Route Filter</label>
          <input
            type="text"
            value={l.routeFilterOut || ""}
            onChange={(c) =>
              P(t, r, o, {
                routeFilterOut: c.target.value || undefined,
              })
            }
            placeholder="Optional prefix list"
            className="bp-input w-full text-sm"
          />
        </div>
      </div>
      {n === "ebgp" && (
        <div className="mt-2">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 items-end">
            <div>
              <label className="block text-xs text-blueprint-text-dim mb-1">Description</label>
              <input
                type="text"
                value={l.description || ""}
                onChange={(c) =>
                  P(t, r, o, {
                    description: c.target.value || undefined,
                  })
                }
                placeholder="e.g., ToR-Switch-1"
                className="bp-input w-full text-sm"
              />
            </div>
            <div>
              <label className="block text-xs text-blueprint-text-dim mb-1">Password</label>
              <input
                type="password"
                value={l.password || ""}
                onChange={(c) =>
                  P(t, r, o, {
                    password: c.target.value || undefined,
                  })
                }
                placeholder="Optional MD5"
                className="bp-input w-full text-sm"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
  const x = (t, r, l) => {
    const o = h(r, l);
    const n = l === "ebgp" ? "External Neighbors (eBGP)" : "Local Neighbors (iBGP)";
    const c =
      l === "ebgp"
        ? "Peers in a different AS — physical network (ToR switches, upstream routers)"
        : "Peers in the same AS — route distribution between edge nodes";
    const v = l === "ebgp" ? "text-blueprint-cyan" : "text-emerald-400";
    return (
      <div className="mt-4">
        <div className="flex justify-between items-center mb-2">
          <div>
            <span className={`text-sm font-medium ${v}`}>{n}</span>
            <span className="text-xs text-blueprint-text-dim ml-2">— {c}</span>
          </div>
          <button
            onClick={() => E(t, r, l)}
            className="text-xs text-blueprint-cyan hover:text-blueprint-white transition-colors flex items-center gap-1"
          >
            <F size={12} /> Add {l === "ebgp" ? "External" : "Local"}
          </button>
        </div>
        {o.length === 0 ? (
          <p className="text-xs text-blueprint-text-dim italic pl-2">
            No {l === "ebgp" ? "external" : "local"} neighbors configured
          </p>
        ) : (
          <div className="space-y-2">{o.map(({ neighbor: k, originalIndex: X }) => p(t, r, k, X, l))}</div>
        )}
      </div>
    );
  };
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-semibold text-blueprint-white">Tier-0 Gateways</h2>
          <p className="text-sm text-blueprint-text-dim mt-1">
            Provider gateways for north-south traffic with BGP and static routing
          </p>
        </div>
        <button onClick={u} className="bp-btn-primary">
          <F size={16} />
          Add Tier-0 Gateway
        </button>
      </div>
      {m.length === 0 && (
        <div className="flex items-start gap-3 p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg mb-6">
          <span className="text-amber-400 font-medium text-sm">
            Configure at least one Edge Cluster before adding Tier-0 gateways.
          </span>
        </div>
      )}
      {i.length === 0 ? (
        <div className="bg-blueprint-bg rounded-xl border-2 border-dashed border-blueprint-border p-12 text-center">
          <_Component3 className="mx-auto text-blueprint-text-dim mb-4" size={48} />
          <p className="text-blueprint-text-dim mb-4">No Tier-0 gateways configured</p>
          <button onClick={u} className="text-blueprint-cyan hover:text-blueprint-white transition-colors">
            Add Tier-0 gateway
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {i.map((t) => {
            const r = t.externalInterfaces.length;
            const l = (t.serviceInterfaces || []).length;
            const o = r + l;
            return (
              <div className="border border-blueprint-border rounded-lg p-5 bg-blueprint-bg-lighter" key={t.id}>
                <div className="flex justify-between items-start gap-2 mb-4">
                  <input
                    type="text"
                    value={t.name}
                    title={t.name}
                    onChange={(n) =>
                      s(t.id, {
                        name: n.target.value,
                      })
                    }
                    className="flex-1 min-w-0 truncate text-lg font-medium bg-transparent text-blueprint-white border-b border-transparent hover:border-blueprint-border focus:border-blueprint-cyan focus:outline-hidden"
                  />
                  <button
                    onClick={() => d(t.id)}
                    className="p-2 text-blueprint-text-dim hover:text-blueprint-amber transition-colors"
                  >
                    <H size={20} />
                  </button>
                </div>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div>
                    <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">HA Mode</label>
                    <select
                      value={t.haMode}
                      onChange={(n) =>
                        s(t.id, {
                          haMode: n.target.value,
                        })
                      }
                      className="bp-input w-full"
                    >
                      <option value="active-standby">Active-Standby</option>
                      <option value="active-active">Active-Active</option>
                    </select>
                    {C && t.haMode === "active-active" && (
                      <div className="flex items-start gap-1.5 mt-1.5 p-2 rounded bg-red-500/10 border border-red-500/30">
                        <Fe size={13} className="text-red-400 mt-0.5 shrink-0" />
                        <p className="text-xs text-red-400">
                          VPC mode requires Active/Standby. Active/Active breaks VPC gateway NAT rules.
                        </p>
                      </div>
                    )}
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">Edge Cluster</label>
                    <select
                      value={t.edgeClusterId}
                      onChange={(n) =>
                        s(t.id, {
                          edgeClusterId: n.target.value,
                        })
                      }
                      className="bp-input w-full"
                    >
                      <option value="">Select edge cluster...</option>
                      {m.map((n) => (
                        <option value={n.id} key={n.id}>
                          {n.name}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">
                      Failover Mode
                    </label>
                    <select
                      value={t.failoverMode || "preemptive"}
                      onChange={(n) =>
                        s(t.id, {
                          failoverMode: n.target.value,
                        })
                      }
                      className="bp-input w-full"
                    >
                      <option value="preemptive">Preemptive</option>
                      <option value="non-preemptive">Non-Preemptive</option>
                    </select>
                  </div>
                </div>
                <div className="border border-blueprint-border rounded-lg overflow-hidden mb-4">
                  <button
                    onClick={() => _(t.id)}
                    className="w-full flex items-center justify-between p-3 bg-blueprint-bg hover:bg-blueprint-bg-lighter transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      {A[t.id] ? <_Component4 size={16} /> : <_Component5 size={16} />}
                      <span className="font-medium text-blueprint-white text-sm">Interfaces</span>
                      {o > 0 && (
                        <span className="text-xs text-blueprint-text-dim">
                          ({r} external{l > 0 ? `, ${l} service` : ""})
                        </span>
                      )}
                    </div>
                  </button>
                  {A[t.id] && (
                    <div className="p-4 border-t border-blueprint-border">
                      {R(t.id, t, "external")}
                      {R(t.id, t, "service")}
                    </div>
                  )}
                </div>
                <div className="border border-blueprint-border rounded-lg overflow-hidden">
                  <button
                    onClick={() => L(t.id)}
                    className="w-full flex items-center justify-between p-3 bg-blueprint-bg hover:bg-blueprint-bg-lighter transition-colors"
                  >
                    <div className="flex items-center gap-2">
                      {w[t.id] ? <_Component4 size={16} /> : <_Component5 size={16} />}
                      <span className="font-medium text-blueprint-white text-sm">BGP Configuration</span>
                      {t.bgpEnabled && (t.bgpNeighbors || []).length > 0 && (
                        <span className="text-xs text-blueprint-text-dim">
                          ({(t.bgpNeighbors || []).filter((n) => !n.type || n.type === "ebgp").length} external,{" "}
                          {(t.bgpNeighbors || []).filter((n) => n.type === "ibgp").length} local)
                        </span>
                      )}
                    </div>
                    <label className="flex items-center gap-2" onClick={(n) => n.stopPropagation()}>
                      <input
                        type="checkbox"
                        checked={t.bgpEnabled}
                        onChange={(n) =>
                          s(t.id, {
                            bgpEnabled: n.target.checked,
                          })
                        }
                        className="accent-blueprint-cyan"
                      />
                      <span className="text-sm text-blueprint-text-dim">Enable BGP</span>
                    </label>
                  </button>
                  {w[t.id] && t.bgpEnabled && (
                    <div className="p-4 border-t border-blueprint-border">
                      <div className="mb-4">
                        <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">
                          BGP Local AS
                        </label>
                        <input
                          type="number"
                          value={t.bgpLocalAS || ""}
                          onChange={(n) =>
                            s(t.id, {
                              bgpLocalAS: parseInt(n.target.value) || undefined,
                            })
                          }
                          placeholder="65000"
                          className="bp-input w-48"
                        />
                      </div>
                      {x(t.id, t, "ebgp")}
                      {x(t.id, t, "ibgp")}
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
function _Component14({ gateways: i, tier0Gateways: m, onAdd: G, onUpdate: g, onRemove: u }) {
  return (
    <div>
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-semibold text-blueprint-white">Tier-1 Gateways</h2>
          <p className="text-sm text-blueprint-text-dim mt-1">
            Tenant gateways with distributed routing and route advertisement
          </p>
        </div>
        <button onClick={G} className="bp-btn-primary">
          <F size={16} />
          Add Tier-1 Gateway
        </button>
      </div>
      {m.length === 0 && (
        <div className="flex items-start gap-3 p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg mb-6">
          <span className="text-amber-400 font-medium text-sm">
            Configure at least one Tier-0 gateway before adding Tier-1 gateways.
          </span>
        </div>
      )}
      {i.length === 0 ? (
        <div className="bg-blueprint-bg rounded-xl border-2 border-dashed border-blueprint-border p-12 text-center">
          <_Component6 className="mx-auto text-blueprint-text-dim mb-4" size={48} />
          <p className="text-blueprint-text-dim mb-4">No Tier-1 gateways configured</p>
          <button onClick={G} className="text-blueprint-cyan hover:text-blueprint-white transition-colors">
            Add Tier-1 gateway
          </button>
        </div>
      ) : (
        <div className="flex flex-col gap-4">
          {i.map((s) => (
            <div className="border border-blueprint-border rounded-lg p-5 bg-blueprint-bg-lighter" key={s.id}>
              <div className="flex justify-between items-start gap-2 mb-4">
                <input
                  type="text"
                  value={s.name}
                  title={s.name}
                  onChange={(d) =>
                    g(s.id, {
                      name: d.target.value,
                    })
                  }
                  className="flex-1 min-w-0 truncate text-lg font-medium bg-transparent text-blueprint-white border-b border-transparent hover:border-blueprint-border focus:border-blueprint-cyan focus:outline-hidden"
                />
                <button
                  onClick={() => u(s.id)}
                  className="p-2 text-blueprint-text-dim hover:text-blueprint-amber transition-colors"
                >
                  <H size={20} />
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                <div>
                  <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">
                    Connected Tier-0
                  </label>
                  <select
                    value={s.tier0GatewayId}
                    onChange={(d) =>
                      g(s.id, {
                        tier0GatewayId: d.target.value,
                      })
                    }
                    className="bp-input w-full"
                  >
                    <option value="">Select Tier-0 gateway...</option>
                    {m.map((d) => (
                      <option value={d.id} key={d.id}>
                        {d.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">HA Mode</label>
                  <select
                    value={s.haMode}
                    onChange={(d) =>
                      g(s.id, {
                        haMode: d.target.value,
                      })
                    }
                    className="bp-input w-full"
                  >
                    <option value="active-standby">Active-Standby</option>
                    <option value="active-active">Active-Active</option>
                  </select>
                </div>
              </div>
              <div className="border border-blueprint-border rounded-lg p-4 bg-blueprint-bg">
                <h4 className="text-sm font-medium text-blueprint-white mb-3">Route Advertisement</h4>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    {
                      key: "connectedSegments",
                      label: "Connected Segments",
                    },
                    {
                      key: "staticRoutes",
                      label: "Static Routes",
                    },
                    {
                      key: "natIps",
                      label: "NAT IPs",
                    },
                    {
                      key: "lbVips",
                      label: "LB VIPs",
                    },
                  ].map(({ key: d, label: C }) => (
                    <label className="flex items-center gap-2 cursor-pointer" key={d}>
                      <input
                        type="checkbox"
                        checked={s.routeAdvertisement[d]}
                        onChange={(w) =>
                          g(s.id, {
                            routeAdvertisement: {
                              ...s.routeAdvertisement,
                              [d]: w.target.checked,
                            },
                          })
                        }
                        className="accent-blueprint-cyan"
                      />
                      <span className="text-sm text-blueprint-text-secondary">{C}</span>
                    </label>
                  ))}
                </div>
              </div>
              {s.routeAdvertisement.staticRoutes && (
                <div className="border border-blueprint-border rounded-lg p-4 bg-blueprint-bg">
                  <div className="flex justify-between items-center mb-3">
                    <h4 className="text-sm font-medium text-blueprint-white">Static Routes</h4>
                    <button
                      onClick={() => {
                        const d = {
                          network: "",
                          nextHops: [
                            {
                              ipAddress: "",
                              adminDistance: 1,
                            },
                          ],
                        };
                        g(s.id, {
                          staticRoutes: [...(s.staticRoutes || []), d],
                        });
                      }}
                      className="text-sm text-blueprint-cyan hover:text-blueprint-white flex items-center gap-1"
                    >
                      <F size={14} />
                      Add Route
                    </button>
                  </div>
                  {!s.staticRoutes || s.staticRoutes.length === 0 ? (
                    <p className="text-sm text-blueprint-text-dim">No static routes configured</p>
                  ) : (
                    <div className="space-y-3">
                      {s.staticRoutes.map((d, C) => {
                        var w;
                        return (
                          <div className="flex items-center gap-3 p-3 bg-blueprint-bg-hover rounded-lg" key={C}>
                            <div className="flex-1 grid grid-cols-2 gap-3">
                              <div>
                                <label className="text-xs text-blueprint-text-dim mb-1 block">Network (CIDR)</label>
                                <input
                                  type="text"
                                  placeholder="10.0.0.0/24"
                                  value={d.network}
                                  onChange={(y) => {
                                    const A = [...(s.staticRoutes || [])];
                                    A[C] = {
                                      ...d,
                                      network: y.target.value,
                                    };
                                    g(s.id, {
                                      staticRoutes: A,
                                    });
                                  }}
                                  className="w-full bg-blueprint-bg border border-blueprint-border rounded-sm px-3 py-1.5 text-sm text-blueprint-white"
                                />
                              </div>
                              <div>
                                <label className="text-xs text-blueprint-text-dim mb-1 block">Next Hop IP</label>
                                <input
                                  type="text"
                                  placeholder="10.0.1.1"
                                  value={((w = d.nextHops[0]) == null ? undefined : w.ipAddress) || ""}
                                  onChange={(y) => {
                                    const A = [...(s.staticRoutes || [])];
                                    A[C] = {
                                      ...d,
                                      nextHops: [
                                        {
                                          ...d.nextHops[0],
                                          ipAddress: y.target.value,
                                        },
                                      ],
                                    };
                                    g(s.id, {
                                      staticRoutes: A,
                                    });
                                  }}
                                  className="w-full bg-blueprint-bg border border-blueprint-border rounded-sm px-3 py-1.5 text-sm text-blueprint-white"
                                />
                              </div>
                            </div>
                            <button
                              onClick={() => {
                                var A;
                                const y =
                                  ((A = s.staticRoutes) == null ? undefined : A.filter((I, L) => L !== C)) || [];
                                g(s.id, {
                                  staticRoutes: y,
                                });
                              }}
                              className="text-red-400 hover:text-red-300 p-1"
                            >
                              <H size={16} />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>
              )}
              {s.routeAdvertisement.natIps && (
                <div className="border border-blueprint-border rounded-lg p-4 bg-blueprint-bg">
                  <div className="flex justify-between items-center mb-3">
                    <h4 className="text-sm font-medium text-blueprint-white">NAT Rules</h4>
                    <button
                      onClick={() => {
                        var C;
                        const d = {
                          id: Q(),
                          name: `nat-rule-${(((C = s.natRules) == null ? undefined : C.length) || 0) + 1}`,
                          action: "snat",
                          translatedNetwork: "",
                          enabled: true,
                          logging: false,
                        };
                        g(s.id, {
                          natRules: [...(s.natRules || []), d],
                        });
                      }}
                      className="text-sm text-blueprint-cyan hover:text-blueprint-white flex items-center gap-1"
                    >
                      <F size={14} />
                      Add NAT Rule
                    </button>
                  </div>
                  {!s.natRules || s.natRules.length === 0 ? (
                    <p className="text-sm text-blueprint-text-dim">No NAT rules configured</p>
                  ) : (
                    <div className="space-y-3">
                      {s.natRules.map((d, C) => (
                        <div className="p-3 bg-blueprint-bg-hover rounded-lg" key={d.id}>
                          <div className="flex items-center justify-between mb-3">
                            <input
                              type="text"
                              value={d.name}
                              onChange={(w) => {
                                const y = [...(s.natRules || [])];
                                y[C] = {
                                  ...d,
                                  name: w.target.value,
                                };
                                g(s.id, {
                                  natRules: y,
                                });
                              }}
                              className="bg-transparent text-sm font-medium text-blueprint-white border-b border-transparent hover:border-blueprint-border focus:border-blueprint-cyan focus:outline-hidden"
                            />
                            <div className="flex items-center gap-2">
                              <label className="flex items-center gap-1.5 text-xs text-blueprint-text-dim">
                                <input
                                  type="checkbox"
                                  checked={d.enabled}
                                  onChange={(w) => {
                                    const y = [...(s.natRules || [])];
                                    y[C] = {
                                      ...d,
                                      enabled: w.target.checked,
                                    };
                                    g(s.id, {
                                      natRules: y,
                                    });
                                  }}
                                  className="accent-blueprint-cyan"
                                />
                                Enabled
                              </label>
                              <button
                                onClick={() => {
                                  var y;
                                  const w = ((y = s.natRules) == null ? undefined : y.filter((A, I) => I !== C)) || [];
                                  g(s.id, {
                                    natRules: w,
                                  });
                                }}
                                className="text-red-400 hover:text-red-300 p-1"
                              >
                                <H size={16} />
                              </button>
                            </div>
                          </div>
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                            <div>
                              <label className="text-xs text-blueprint-text-dim mb-1 block">Action</label>
                              <select
                                value={d.action}
                                onChange={(w) => {
                                  const y = [...(s.natRules || [])];
                                  y[C] = {
                                    ...d,
                                    action: w.target.value,
                                  };
                                  g(s.id, {
                                    natRules: y,
                                  });
                                }}
                                className="w-full bg-blueprint-bg border border-blueprint-border rounded-sm px-3 py-1.5 text-sm text-blueprint-white"
                              >
                                <option value="snat">SNAT</option>
                                <option value="dnat">DNAT</option>
                                <option value="reflexive">Reflexive</option>
                                <option value="no-snat">No SNAT</option>
                                <option value="no-dnat">No DNAT</option>
                              </select>
                            </div>
                            <div>
                              <label className="text-xs text-blueprint-text-dim mb-1 block">Source Network</label>
                              <input
                                type="text"
                                placeholder="10.0.0.0/24"
                                value={d.sourceNetwork || ""}
                                onChange={(w) => {
                                  const y = [...(s.natRules || [])];
                                  y[C] = {
                                    ...d,
                                    sourceNetwork: w.target.value,
                                  };
                                  g(s.id, {
                                    natRules: y,
                                  });
                                }}
                                className="w-full bg-blueprint-bg border border-blueprint-border rounded-sm px-3 py-1.5 text-sm text-blueprint-white"
                              />
                            </div>
                            <div>
                              <label className="text-xs text-blueprint-text-dim mb-1 block">Destination Network</label>
                              <input
                                type="text"
                                placeholder="0.0.0.0/0"
                                value={d.destinationNetwork || ""}
                                onChange={(w) => {
                                  const y = [...(s.natRules || [])];
                                  y[C] = {
                                    ...d,
                                    destinationNetwork: w.target.value,
                                  };
                                  g(s.id, {
                                    natRules: y,
                                  });
                                }}
                                className="w-full bg-blueprint-bg border border-blueprint-border rounded-sm px-3 py-1.5 text-sm text-blueprint-white"
                              />
                            </div>
                            <div>
                              <label className="text-xs text-blueprint-text-dim mb-1 block">Translated IP</label>
                              <input
                                type="text"
                                placeholder="192.168.1.100"
                                value={d.translatedNetwork}
                                onChange={(w) => {
                                  const y = [...(s.natRules || [])];
                                  y[C] = {
                                    ...d,
                                    translatedNetwork: w.target.value,
                                  };
                                  g(s.id, {
                                    natRules: y,
                                  });
                                }}
                                className="w-full bg-blueprint-bg border border-blueprint-border rounded-sm px-3 py-1.5 text-sm text-blueprint-white"
                              />
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
const pe = () => crypto.randomUUID();
function it(i) {
  const m = new Map();
  const G = i.securityGroups.map((u) => {
    const s = pe();
    m.set(u.name, s);
    return {
      ...u,
      id: s,
    };
  });
  const g = i.sections.map((u) => ({
    id: pe(),
    name: u.name,
    category: u.category,
    rules: u.rules.map((s) => ({
      id: pe(),
      name: s.name,
      sourceGroups: s.sourceGroupRef ? [m.get(s.sourceGroupRef) || ""] : s.sourceGroups,
      destinationGroups: s.destGroupRef ? [m.get(s.destGroupRef) || ""] : s.destinationGroups,
      services: s.services,
      action: s.action,
      direction: s.direction,
      logged: s.logged,
      ...(s.complianceTags
        ? {
            complianceTags: [...s.complianceTags],
          }
        : {}),
    })),
  }));
  return {
    securityGroups: G,
    sections: g,
  };
}
const lt = {
  id: "three-tier",
  name: "3-Tier Application",
  description: "Web, Application, and Database tier isolation with standard traffic patterns",
  icon: "layers",
  securityGroups: [
    {
      name: "SG-Web-Tier",
      type: "dynamic",
      criteria: "Tag equals Web",
    },
    {
      name: "SG-App-Tier",
      type: "dynamic",
      criteria: "Tag equals App",
    },
    {
      name: "SG-DB-Tier",
      type: "dynamic",
      criteria: "Tag equals Database",
    },
  ],
  sections: [
    {
      name: "3-Tier-Application-Rules",
      category: "application",
      rules: [
        {
          name: "Allow-HTTPS-to-Web",
          sourceGroups: [],
          destinationGroups: [],
          sourceGroupRef: undefined,
          destGroupRef: "SG-Web-Tier",
          services: ["HTTPS"],
          action: "allow",
          direction: "in",
          logged: true,
        },
        {
          name: "Allow-Web-to-App",
          sourceGroups: [],
          destinationGroups: [],
          sourceGroupRef: "SG-Web-Tier",
          destGroupRef: "SG-App-Tier",
          services: ["HTTPS", "HTTP"],
          action: "allow",
          direction: "in-out",
          logged: false,
        },
        {
          name: "Allow-App-to-DB",
          sourceGroups: [],
          destinationGroups: [],
          sourceGroupRef: "SG-App-Tier",
          destGroupRef: "SG-DB-Tier",
          services: ["MySQL", "PostgreSQL", "MSSQL"],
          action: "allow",
          direction: "in-out",
          logged: false,
        },
        {
          name: "Deny-Direct-Web-to-DB",
          sourceGroups: [],
          destinationGroups: [],
          sourceGroupRef: "SG-Web-Tier",
          destGroupRef: "SG-DB-Tier",
          services: ["ANY"],
          action: "drop",
          direction: "in-out",
          logged: true,
        },
      ],
    },
  ],
};
const ot = {
  id: "zero-trust",
  name: "Zero Trust Baseline",
  description: "Default-deny with explicit allow rules for essential services only",
  icon: "shield",
  securityGroups: [
    {
      name: "SG-Management",
      type: "dynamic",
      criteria: "Tag equals Management",
    },
    {
      name: "SG-Production",
      type: "dynamic",
      criteria: "Tag equals Production",
    },
    {
      name: "SG-Development",
      type: "dynamic",
      criteria: "Tag equals Development",
    },
  ],
  sections: [
    {
      name: "Zero-Trust-Infrastructure",
      category: "infrastructure",
      rules: [
        {
          name: "Allow-DNS",
          sourceGroups: [],
          destinationGroups: [],
          services: ["DNS"],
          action: "allow",
          direction: "out",
          logged: false,
        },
        {
          name: "Allow-NTP",
          sourceGroups: [],
          destinationGroups: [],
          services: ["NTP"],
          action: "allow",
          direction: "out",
          logged: false,
        },
        {
          name: "Allow-ICMP-Ping",
          sourceGroups: [],
          destinationGroups: [],
          services: ["ICMP Echo"],
          action: "allow",
          direction: "in-out",
          logged: false,
        },
      ],
    },
    {
      name: "Zero-Trust-Management",
      category: "environment",
      rules: [
        {
          name: "Allow-SSH-from-Management",
          sourceGroups: [],
          destinationGroups: [],
          sourceGroupRef: "SG-Management",
          services: ["SSH"],
          action: "allow",
          direction: "out",
          logged: true,
        },
        {
          name: "Allow-RDP-from-Management",
          sourceGroups: [],
          destinationGroups: [],
          sourceGroupRef: "SG-Management",
          services: ["RDP"],
          action: "allow",
          direction: "out",
          logged: true,
        },
      ],
    },
  ],
};
const ct = {
  id: "pci-dss",
  name: "PCI-DSS Cardholder Environment",
  description: "Cardholder Data Environment isolation for PCI compliance",
  icon: "lock",
  securityGroups: [
    {
      name: "SG-CDE",
      type: "dynamic",
      criteria: "Tag equals CDE",
    },
    {
      name: "SG-Non-CDE",
      type: "dynamic",
      criteria: "Tag equals Non-CDE",
    },
    {
      name: "SG-PCI-Jump",
      type: "static",
    },
  ],
  sections: [
    {
      name: "PCI-CDE-Isolation",
      category: "environment",
      rules: [
        {
          name: "Allow-Jump-to-CDE",
          sourceGroups: [],
          destinationGroups: [],
          sourceGroupRef: "SG-PCI-Jump",
          destGroupRef: "SG-CDE",
          services: ["SSH", "RDP"],
          action: "allow",
          direction: "in",
          logged: true,
          complianceTags: ["PCI-DSS: Req 1.3.1"],
        },
        {
          name: "Deny-Non-CDE-to-CDE",
          sourceGroups: [],
          destinationGroups: [],
          sourceGroupRef: "SG-Non-CDE",
          destGroupRef: "SG-CDE",
          services: ["ANY"],
          action: "drop",
          direction: "in-out",
          logged: true,
          complianceTags: ["PCI-DSS: Req 1.3.2"],
        },
        {
          name: "Log-All-CDE-Traffic",
          sourceGroups: [],
          destinationGroups: [],
          destGroupRef: "SG-CDE",
          services: ["ANY"],
          action: "allow",
          direction: "in-out",
          logged: true,
          complianceTags: ["PCI-DSS: Req 10.1"],
        },
      ],
    },
  ],
};
const dt = {
  id: "kubernetes",
  name: "Kubernetes Cluster",
  description: "Standard rules for Kubernetes control plane and worker nodes",
  icon: "server",
  securityGroups: [
    {
      name: "SG-K8s-Control",
      type: "dynamic",
      criteria: "Tag equals k8s-control-plane",
    },
    {
      name: "SG-K8s-Workers",
      type: "dynamic",
      criteria: "Tag equals k8s-worker",
    },
    {
      name: "SG-K8s-Ingress",
      type: "dynamic",
      criteria: "Tag equals k8s-ingress",
    },
  ],
  sections: [
    {
      name: "Kubernetes-Control-Plane",
      category: "infrastructure",
      rules: [
        {
          name: "Allow-API-Server",
          sourceGroups: [],
          destinationGroups: [],
          destGroupRef: "SG-K8s-Control",
          services: ["TCP-6443"],
          action: "allow",
          direction: "in",
          logged: false,
        },
        {
          name: "Allow-etcd",
          sourceGroups: [],
          destinationGroups: [],
          sourceGroupRef: "SG-K8s-Control",
          destGroupRef: "SG-K8s-Control",
          services: ["TCP-2379", "TCP-2380"],
          action: "allow",
          direction: "in-out",
          logged: false,
        },
        {
          name: "Allow-Kubelet",
          sourceGroups: [],
          destinationGroups: [],
          sourceGroupRef: "SG-K8s-Control",
          destGroupRef: "SG-K8s-Workers",
          services: ["TCP-10250"],
          action: "allow",
          direction: "in-out",
          logged: false,
        },
      ],
    },
    {
      name: "Kubernetes-Networking",
      category: "application",
      rules: [
        {
          name: "Allow-Ingress-Traffic",
          sourceGroups: [],
          destinationGroups: [],
          destGroupRef: "SG-K8s-Ingress",
          services: ["HTTP", "HTTPS"],
          action: "allow",
          direction: "in",
          logged: false,
        },
        {
          name: "Allow-NodePort-Range",
          sourceGroups: [],
          destinationGroups: [],
          destGroupRef: "SG-K8s-Workers",
          services: ["TCP-30000-32767"],
          action: "allow",
          direction: "in",
          logged: false,
        },
      ],
    },
  ],
};
const pt = {
  id: "database-cluster",
  name: "Database Cluster",
  description: "High-availability database with replication and backup isolation",
  icon: "database",
  securityGroups: [
    {
      name: "SG-DB-Primary",
      type: "static",
    },
    {
      name: "SG-DB-Replicas",
      type: "dynamic",
      criteria: "Tag equals db-replica",
    },
    {
      name: "SG-DB-Backup",
      type: "static",
    },
    {
      name: "SG-DB-Clients",
      type: "dynamic",
      criteria: "Tag equals db-client",
    },
  ],
  sections: [
    {
      name: "Database-Access",
      category: "application",
      rules: [
        {
          name: "Allow-Client-to-Primary",
          sourceGroups: [],
          destinationGroups: [],
          sourceGroupRef: "SG-DB-Clients",
          destGroupRef: "SG-DB-Primary",
          services: ["MySQL", "PostgreSQL"],
          action: "allow",
          direction: "in",
          logged: true,
        },
        {
          name: "Allow-Replication",
          sourceGroups: [],
          destinationGroups: [],
          sourceGroupRef: "SG-DB-Primary",
          destGroupRef: "SG-DB-Replicas",
          services: ["MySQL", "PostgreSQL"],
          action: "allow",
          direction: "out",
          logged: false,
        },
        {
          name: "Allow-Backup",
          sourceGroups: [],
          destinationGroups: [],
          sourceGroupRef: "SG-DB-Primary",
          destGroupRef: "SG-DB-Backup",
          services: ["SSH", "TCP-9000"],
          action: "allow",
          direction: "out",
          logged: true,
        },
      ],
    },
  ],
};
const xt = {
  id: "dmz",
  name: "DMZ Architecture",
  description: "Public-facing DMZ with internal network isolation",
  icon: "globe",
  securityGroups: [
    {
      name: "SG-DMZ-Public",
      type: "dynamic",
      criteria: "Tag equals DMZ",
    },
    {
      name: "SG-Internal",
      type: "dynamic",
      criteria: "Tag equals Internal",
    },
    {
      name: "SG-Proxy",
      type: "static",
    },
  ],
  sections: [
    {
      name: "DMZ-Ingress",
      category: "environment",
      rules: [
        {
          name: "Allow-Public-to-DMZ",
          sourceGroups: [],
          destinationGroups: [],
          destGroupRef: "SG-DMZ-Public",
          services: ["HTTP", "HTTPS"],
          action: "allow",
          direction: "in",
          logged: true,
        },
        {
          name: "Allow-DMZ-to-Proxy",
          sourceGroups: [],
          destinationGroups: [],
          sourceGroupRef: "SG-DMZ-Public",
          destGroupRef: "SG-Proxy",
          services: ["HTTP", "HTTPS"],
          action: "allow",
          direction: "out",
          logged: false,
        },
        {
          name: "Allow-Proxy-to-Internal",
          sourceGroups: [],
          destinationGroups: [],
          sourceGroupRef: "SG-Proxy",
          destGroupRef: "SG-Internal",
          services: ["HTTP", "HTTPS"],
          action: "allow",
          direction: "out",
          logged: false,
        },
        {
          name: "Deny-DMZ-to-Internal",
          sourceGroups: [],
          destinationGroups: [],
          sourceGroupRef: "SG-DMZ-Public",
          destGroupRef: "SG-Internal",
          services: ["ANY"],
          action: "drop",
          direction: "in-out",
          logged: true,
        },
      ],
    },
  ],
};
const ut = [lt, ot, ct, dt, pt, xt];
const mt = [
  {
    name: "HTTP",
    protocol: "TCP",
    ports: "80",
    description: "Hypertext Transfer Protocol",
    category: "web",
  },
  {
    name: "HTTPS",
    protocol: "TCP",
    ports: "443",
    description: "HTTP Secure",
    category: "web",
  },
  {
    name: "HTTP-8080",
    protocol: "TCP",
    ports: "8080",
    description: "HTTP Alternate",
    category: "web",
  },
  {
    name: "HTTP-8443",
    protocol: "TCP",
    ports: "8443",
    description: "HTTPS Alternate",
    category: "web",
  },
  {
    name: "MySQL",
    protocol: "TCP",
    ports: "3306",
    description: "MySQL Database",
    category: "database",
  },
  {
    name: "PostgreSQL",
    protocol: "TCP",
    ports: "5432",
    description: "PostgreSQL Database",
    category: "database",
  },
  {
    name: "MSSQL",
    protocol: "TCP",
    ports: "1433",
    description: "Microsoft SQL Server",
    category: "database",
  },
  {
    name: "Oracle",
    protocol: "TCP",
    ports: "1521",
    description: "Oracle Database",
    category: "database",
  },
  {
    name: "MongoDB",
    protocol: "TCP",
    ports: "27017",
    description: "MongoDB",
    category: "database",
  },
  {
    name: "Redis",
    protocol: "TCP",
    ports: "6379",
    description: "Redis Cache",
    category: "database",
  },
  {
    name: "Elasticsearch",
    protocol: "TCP",
    ports: "9200,9300",
    description: "Elasticsearch",
    category: "database",
  },
  {
    name: "SSH",
    protocol: "TCP",
    ports: "22",
    description: "Secure Shell",
    category: "management",
  },
  {
    name: "RDP",
    protocol: "TCP",
    ports: "3389",
    description: "Remote Desktop Protocol",
    category: "management",
  },
  {
    name: "VNC",
    protocol: "TCP",
    ports: "5900-5910",
    description: "Virtual Network Computing",
    category: "management",
  },
  {
    name: "Telnet",
    protocol: "TCP",
    ports: "23",
    description: "Telnet (not recommended)",
    category: "management",
  },
  {
    name: "SNMP",
    protocol: "UDP",
    ports: "161,162",
    description: "Simple Network Management Protocol",
    category: "management",
  },
  {
    name: "Syslog",
    protocol: "UDP",
    ports: "514",
    description: "Syslog",
    category: "management",
  },
  {
    name: "Syslog-TLS",
    protocol: "TCP",
    ports: "6514",
    description: "Syslog over TLS",
    category: "management",
  },
  {
    name: "DNS",
    protocol: "UDP",
    ports: "53",
    description: "Domain Name System",
    category: "infrastructure",
  },
  {
    name: "DNS-TCP",
    protocol: "TCP",
    ports: "53",
    description: "DNS over TCP",
    category: "infrastructure",
  },
  {
    name: "NTP",
    protocol: "UDP",
    ports: "123",
    description: "Network Time Protocol",
    category: "infrastructure",
  },
  {
    name: "DHCP",
    protocol: "UDP",
    ports: "67,68",
    description: "Dynamic Host Configuration",
    category: "infrastructure",
  },
  {
    name: "LDAP",
    protocol: "TCP",
    ports: "389",
    description: "Lightweight Directory Access",
    category: "infrastructure",
  },
  {
    name: "LDAPS",
    protocol: "TCP",
    ports: "636",
    description: "LDAP over SSL",
    category: "infrastructure",
  },
  {
    name: "Kerberos",
    protocol: "TCP",
    ports: "88",
    description: "Kerberos Authentication",
    category: "infrastructure",
  },
  {
    name: "RADIUS",
    protocol: "UDP",
    ports: "1812,1813",
    description: "RADIUS Authentication",
    category: "infrastructure",
  },
  {
    name: "TACACS",
    protocol: "TCP",
    ports: "49",
    description: "TACACS+ Authentication",
    category: "infrastructure",
  },
  {
    name: "ICMP Echo",
    protocol: "ICMP",
    description: "Ping (ICMP Echo Request/Reply)",
    category: "infrastructure",
  },
  {
    name: "SMTP",
    protocol: "TCP",
    ports: "25",
    description: "Simple Mail Transfer Protocol",
    category: "messaging",
  },
  {
    name: "SMTPS",
    protocol: "TCP",
    ports: "465,587",
    description: "SMTP Secure",
    category: "messaging",
  },
  {
    name: "IMAP",
    protocol: "TCP",
    ports: "143",
    description: "Internet Message Access Protocol",
    category: "messaging",
  },
  {
    name: "IMAPS",
    protocol: "TCP",
    ports: "993",
    description: "IMAP Secure",
    category: "messaging",
  },
  {
    name: "POP3",
    protocol: "TCP",
    ports: "110",
    description: "Post Office Protocol",
    category: "messaging",
  },
  {
    name: "POP3S",
    protocol: "TCP",
    ports: "995",
    description: "POP3 Secure",
    category: "messaging",
  },
  {
    name: "RabbitMQ",
    protocol: "TCP",
    ports: "5672,15672",
    description: "RabbitMQ Message Broker",
    category: "messaging",
  },
  {
    name: "Kafka",
    protocol: "TCP",
    ports: "9092",
    description: "Apache Kafka",
    category: "messaging",
  },
  {
    name: "TCP-6443",
    protocol: "TCP",
    ports: "6443",
    description: "Kubernetes API Server",
    category: "custom",
  },
  {
    name: "TCP-2379",
    protocol: "TCP",
    ports: "2379",
    description: "etcd Client",
    category: "custom",
  },
  {
    name: "TCP-2380",
    protocol: "TCP",
    ports: "2380",
    description: "etcd Peer",
    category: "custom",
  },
  {
    name: "TCP-10250",
    protocol: "TCP",
    ports: "10250",
    description: "Kubelet API",
    category: "custom",
  },
  {
    name: "TCP-30000-32767",
    protocol: "TCP",
    ports: "30000-32767",
    description: "Kubernetes NodePort Range",
    category: "custom",
  },
  {
    name: "vSphere-Web",
    protocol: "TCP",
    ports: "443,9443",
    description: "vSphere Web Client",
    category: "custom",
  },
  {
    name: "vMotion",
    protocol: "TCP",
    ports: "8000",
    description: "vMotion",
    category: "custom",
  },
  {
    name: "vSAN",
    protocol: "TCP",
    ports: "2233",
    description: "vSAN Transport",
    category: "custom",
  },
  {
    name: "ESX-Shell",
    protocol: "TCP",
    ports: "22,443",
    description: "ESX Management",
    category: "custom",
  },
  {
    name: "ANY",
    protocol: "ANY",
    description: "All Traffic",
    category: "custom",
  },
];
const bt = [
  {
    id: "web",
    label: "Web",
  },
  {
    id: "database",
    label: "Database",
  },
  {
    id: "management",
    label: "Management",
  },
  {
    id: "infrastructure",
    label: "Infrastructure",
  },
  {
    id: "messaging",
    label: "Messaging",
  },
  {
    id: "custom",
    label: "Custom/Other",
  },
];
function Te({ groups: i, selected: m, onChange: G, placeholder: g = "Any" }) {
  const [u, s] = S.useState(false);
  const [d, C] = S.useState({});
  const w = S.useRef(null);
  const y = S.useRef(null);
  const A = S.useRef(null);
  const I = S.useCallback(() => {
    if (!y.current) {
      return;
    }
    const h = y.current.getBoundingClientRect();
    const p = window.innerHeight - h.bottom < 200;
    const t = Math.max(h.width, 220);
    const r = window.innerWidth - t - 8;
    const l = Math.min(h.left, r);
    C({
      position: "fixed",
      width: t,
      left: l,
      ...(p
        ? {
            bottom: window.innerHeight - h.top + 4,
          }
        : {
            top: h.bottom + 4,
          }),
      zIndex: 9999,
    });
  }, []);
  S.useEffect(() => {
    if (!u) {
      return;
    }
    const h = (R) => {
      const p = R.target;
      if (w.current && !w.current.contains(p) && A.current && !A.current.contains(p)) {
        s(false);
      }
    };
    const B = (R) => {
      if (R.key === "Escape") {
        s(false);
      }
    };
    document.addEventListener("mousedown", h);
    document.addEventListener("keydown", B);
    return () => {
      document.removeEventListener("mousedown", h);
      document.removeEventListener("keydown", B);
    };
  }, [u]);
  S.useEffect(() => {
    if (!u) {
      return;
    }
    const h = () => I();
    window.addEventListener("scroll", h, {
      capture: true,
      passive: true,
    });
    window.addEventListener("resize", h);
    return () => {
      window.removeEventListener("scroll", h, {
        capture: true,
      });
      window.removeEventListener("resize", h);
    };
  }, [u, I]);
  const L = S.useMemo(() => new Set(m), [m]);
  const _ = S.useCallback(
    (h) => {
      if (L.has(h)) {
        G(m.filter((B) => B !== h));
      } else {
        G([...m, h]);
      }
    },
    [m, L, G],
  );
  const O = S.useCallback(() => {
    G([]);
    s(false);
  }, [G]);
  const M = S.useCallback(
    (h) => {
      G(m.filter((B) => B !== h));
    },
    [m, G],
  );
  const $ = S.useMemo(() => new Map(i.map((h) => [h.id, h.name])), [i]);
  const j = S.useMemo(
    () =>
      m.map((h) => ({
        id: h,
        name: $.get(h) || h,
      })),
    [m, $],
  );
  const b = 2;
  const f = j.slice(0, b);
  const E = j.length - b;
  const P = () => {
    if (!u) {
      I();
    }
    s(!u);
  };
  const W = u ? (
    <div
      ref={A}
      style={d}
      className="bg-blueprint-bg-lighter border border-blueprint-border rounded-lg shadow-lg max-h-48 overflow-y-auto"
    >
      <label className="flex items-center gap-2 px-3 py-1.5 hover:bg-blueprint-bg cursor-pointer border-b border-blueprint-border/50">
        <input type="checkbox" checked={m.length === 0} onChange={O} className="accent-blueprint-cyan" />
        <span className="text-sm text-blueprint-text-secondary">Any</span>
      </label>
      {i.map((h) => (
        <label className="flex items-center gap-2 px-3 py-1.5 hover:bg-blueprint-bg cursor-pointer" key={h.id}>
          <input type="checkbox" checked={L.has(h.id)} onChange={() => _(h.id)} className="accent-blueprint-cyan" />
          <span className="text-sm text-blueprint-white">{h.name}</span>
        </label>
      ))}
      {i.length === 0 && <p className="px-3 py-2 text-xs text-blueprint-text-dim">No security groups defined</p>}
    </div>
  ) : null;
  return (
    <div ref={w} className="relative">
      <button
        ref={y}
        type="button"
        onClick={P}
        className="bp-input w-full text-xs flex items-center gap-1 min-h-[28px] cursor-pointer text-left"
      >
        {m.length === 0 ? (
          <span className="text-blueprint-text-dim">{g}</span>
        ) : (
          <div className="flex items-center gap-1 flex-wrap flex-1 min-w-0">
            {f.map(({ id: h, name: B }) => (
              <span
                className="inline-flex items-center gap-0.5 px-1.5 py-0.5 bg-blueprint-cyan/20 text-blueprint-cyan rounded-sm text-[10px] max-w-[100px] truncate"
                key={h}
              >
                <span className="truncate">{B}</span>
                <button
                  type="button"
                  onClick={(R) => {
                    R.stopPropagation();
                    M(h);
                  }}
                  className="hover:text-blueprint-white shrink-0"
                >
                  <_Component7 size={10} />
                </button>
              </span>
            ))}
            {E > 0 && <span className="text-[10px] text-blueprint-text-dim">+{E} more</span>}
          </div>
        )}
        <_Component4 size={12} className="shrink-0 text-blueprint-text-dim ml-auto" />
      </button>
      {W && Le.createPortal(W, document.body)}
    </div>
  );
}
const ht = {
  allow: {
    bg: "bg-green-500/20",
    text: "text-green-400",
    label: "Allow",
  },
  drop: {
    bg: "bg-red-500/20",
    text: "text-red-400",
    label: "Drop",
  },
  reject: {
    bg: "bg-amber-500/20",
    text: "text-amber-400",
    label: "Reject",
  },
  "no-rule": {
    bg: "bg-gray-500/10",
    text: "text-gray-500",
    label: "Default",
  },
};
function _Component9({ sections: i, groups: m, defaultRule: G }) {
  const [g, u] = S.useState(true);
  const [s, d] = S.useState(null);
  const C = s ?? new Set(m.map((b) => b.id));
  const w = m.filter((b) => C.has(b.id));
  const y = w.length < m.length;
  const A = i.reduce((b, f) => b + f.rules.length, 0);
  const L =
    m.length > 0 && A > 0 && w.length > 0
      ? Qe(i, w, G)
      : {
          labels: [],
          cells: [],
        };
  const _ = (b) => {
    const f = new Set(C);
    if (f.has(b)) {
      f.delete(b);
    } else {
      f.add(b);
    }
    d(f);
  };
  const O = () => d(null);
  const M = () => d(new Set());
  if (m.length === 0 || A === 0) {
    return (
      <div className="mb-6 p-4 bg-blueprint-bg rounded-lg border border-dashed border-blueprint-border">
        <div className="flex items-center gap-2 text-blueprint-text-dim">
          <Ne size={16} />
          <span className="text-sm">Define security groups and rules to see the policy matrix</span>
        </div>
      </div>
    );
  }
  const { labels: $, cells: j } = L;
  return (
    <div className="mb-6">
      <button
        onClick={() => u(!g)}
        className="flex items-center gap-2 mb-3 text-blueprint-white hover:text-blueprint-cyan transition-colors"
      >
        {g ? <_Component4 size={18} /> : <_Component5 size={18} />}
        <Ne size={16} />
        <span className="text-lg font-medium">Policy Matrix</span>
        <span className="text-xs text-blueprint-text-dim ml-2">
          {y ? `Showing ${w.length} of ${m.length} groups` : `${$.length}×${$.length}`} · Source (rows) → Destination
          (cols)
        </span>
      </button>
      {g && (
        <e.Fragment>
          <div className="mb-3">
            <div className="flex items-center gap-2 mb-1.5">
              <He size={14} className="text-blueprint-text-dim shrink-0" />
              <span className="text-sm text-blueprint-text-dim shrink-0">Groups:</span>
              <span className="text-blueprint-border mx-1">|</span>
              <button
                onClick={O}
                className="text-xs text-blueprint-text-dim hover:text-blueprint-cyan transition-colors"
              >
                Show All
              </button>
              <button
                onClick={M}
                className="text-xs text-blueprint-text-dim hover:text-blueprint-cyan transition-colors"
              >
                Clear All
              </button>
            </div>
            <div className="flex flex-wrap gap-1.5 max-h-18 overflow-y-auto pr-1">
              {m.map((b) => {
                const f = C.has(b.id);
                return (
                  <button
                    onClick={() => _(b.id)}
                    className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md text-xs font-medium transition-colors ${f ? "bg-blueprint-cyan/20 text-blueprint-cyan border border-blueprint-cyan/30" : "bg-blueprint-bg text-blueprint-text-dim border border-blueprint-border hover:border-blueprint-text-dim"}`}
                    key={b.id}
                  >
                    {b.name}
                    {f && <_Component7 size={12} className="opacity-60" />}
                  </button>
                );
              })}
            </div>
          </div>
          {w.length === 0 ? (
            <div className="p-4 bg-blueprint-bg rounded-lg border border-dashed border-blueprint-border text-center">
              <p className="text-sm text-blueprint-text-dim">Select groups above to view the policy matrix</p>
            </div>
          ) : (
            <div className="overflow-x-auto rounded-lg border border-blueprint-border">
              <table className="text-xs">
                <thead>
                  <tr>
                    <th className="sticky left-0 z-10 bg-blueprint-bg-lighter px-3 py-2 text-left text-blueprint-text-secondary font-medium border-b border-r border-blueprint-border min-w-[100px]">
                      Src ↓ / Dst →
                    </th>
                    {$.map((b, f) => (
                      <th
                        className="px-3 py-2 text-center text-blueprint-text-secondary font-medium border-b border-blueprint-border min-w-[80px] max-w-[120px] truncate"
                        title={b}
                        key={`${b}-${f}`}
                      >
                        {b}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {$.map((b, f) => (
                    <tr key={`${b}-${f}`}>
                      <td
                        className="sticky left-0 z-10 bg-blueprint-bg-lighter px-3 py-2 text-blueprint-white font-medium border-r border-b border-blueprint-border truncate max-w-[120px]"
                        title={b}
                      >
                        {b}
                      </td>
                      {j[f].map((E, P) => {
                        const W = ht[E.action];
                        return (
                          <td
                            className={`px-2 py-1.5 text-center border-b border-blueprint-border/30 ${W.bg}`}
                            title={E.ruleName ? `${E.ruleName} (${E.sectionName})` : `Default: ${G}`}
                            key={P}
                          >
                            <span className={`text-[10px] font-semibold ${W.text}`}>{W.label}</span>
                          </td>
                        );
                      })}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </e.Fragment>
      )}
    </div>
  );
}
const jt = {
  layers: _Component6,
  shield: _Component0,
  lock: Oe,
  server: _Component,
  database: _e,
  globe: xe,
};
function _Component15({ securityConfig: i, onUpdate: m }) {
  const [G, g] = S.useState({});
  const [u, s] = S.useState(false);
  const [d, C] = S.useState({});
  const [w, y] = S.useState({});
  const [A, I] = S.useState({});
  const L = (p) => {
    g((x) => ({
      ...x,
      [p]: !x[p],
    }));
  };
  const _ = (p) => {
    C((x) => ({
      ...x,
      [p]: !x[p],
    }));
  };
  const O = () => {
    const p = {
      id: Q(),
      name: `security-group-${i.securityGroups.length + 1}`,
      type: "static",
    };
    m({
      securityGroups: [...i.securityGroups, p],
    });
  };
  const M = (p, x) => {
    m({
      securityGroups: i.securityGroups.map((t) =>
        t.id === p
          ? {
              ...t,
              ...x,
            }
          : t,
      ),
    });
  };
  const $ = (p) => {
    m({
      securityGroups: i.securityGroups.filter((x) => x.id !== p),
    });
  };
  const j = () => {
    const p = {
      id: Q(),
      name: `section-${i.sections.length + 1}`,
      category: "application",
      rules: [],
    };
    m({
      sections: [...i.sections, p],
    });
  };
  const b = (p, x) => {
    m({
      sections: i.sections.map((t) =>
        t.id === p
          ? {
              ...t,
              ...x,
            }
          : t,
      ),
    });
  };
  const f = (p) => {
    m({
      sections: i.sections.filter((x) => x.id !== p),
    });
  };
  const E = (p) => {
    const x = {
      id: Q(),
      name: `rule-${Date.now()}`,
      sourceGroups: [],
      destinationGroups: [],
      services: ["ANY"],
      action: "allow",
      direction: "in-out",
      logged: false,
    };
    const t = i.sections.find((r) => r.id === p);
    if (t) {
      b(p, {
        rules: [...t.rules, x],
      });
    }
  };
  const P = (p, x, t) => {
    const r = i.sections.find((l) => l.id === p);
    if (r) {
      b(p, {
        rules: r.rules.map((l) =>
          l.id === x
            ? {
                ...l,
                ...t,
              }
            : l,
        ),
      });
    }
  };
  const W = (p, x) => {
    const t = i.sections.find((r) => r.id === p);
    if (t) {
      b(p, {
        rules: t.rules.filter((r) => r.id !== x),
      });
    }
  };
  const h = (p, x) => {
    var v;
    const t = A[x] || de[0];
    const r = ((v = w[x]) == null ? undefined : v.trim()) || "";
    const l = r ? `${t}: ${r}` : t;
    const o = i.sections.find((k) => k.id === p);
    if (!o) {
      return;
    }
    const n = o.rules.find((k) => k.id === x);
    if (!n) {
      return;
    }
    const c = n.complianceTags || [];
    if (!c.includes(l)) {
      P(p, x, {
        complianceTags: [...c, l],
      });
    }
    y((k) => ({
      ...k,
      [x]: "",
    }));
  };
  const B = (p, x, t) => {
    const r = i.sections.find((o) => o.id === p);
    if (!r) {
      return;
    }
    const l = r.rules.find((o) => o.id === x);
    if (l) {
      P(p, x, {
        complianceTags: (l.complianceTags || []).filter((o) => o !== t),
      });
    }
  };
  const R = (p) => {
    const { securityGroups: x, sections: t } = it(p);
    m({
      securityGroups: [...i.securityGroups, ...x],
      sections: [...i.sections, ...t],
      dfwEnabled: true,
    });
    s(false);
  };
  return (
    <div className="min-w-0">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-xl font-semibold text-blueprint-white">NSX Distributed Firewall</h2>
          <p className="text-sm text-blueprint-text-dim mt-1">
            Configure micro-segmentation with DFW rules and security groups
          </p>
        </div>
        <div className="flex items-center gap-4">
          <button
            onClick={() => s(!u)}
            className="flex items-center gap-2 px-3 py-1.5 bg-purple-500/20 text-purple-400 rounded-lg hover:bg-purple-500/30 transition-colors text-sm"
          >
            <We size={16} />
            Apply Template
          </button>
          <label className="flex items-center gap-2">
            <span className="text-sm text-blueprint-text-secondary">Default Rule:</span>
            <select
              value={i.defaultRule}
              onChange={(p) =>
                m({
                  defaultRule: p.target.value,
                })
              }
              className="bp-input text-sm"
            >
              <option value="allow">Allow</option>
              <option value="drop">Drop</option>
            </select>
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="checkbox"
              checked={i.dfwEnabled}
              onChange={(p) =>
                m({
                  dfwEnabled: p.target.checked,
                })
              }
              className="accent-blueprint-cyan"
            />
            <span className="text-sm font-medium text-blueprint-white">Enable DFW</span>
          </label>
        </div>
      </div>
      {u && (
        <div className="mb-6 p-4 bg-purple-900/20 border border-purple-500/30 rounded-lg">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-medium text-purple-300">Security Templates</h3>
            <button onClick={() => s(false)} className="text-blueprint-text-dim hover:text-blueprint-white">
              ×
            </button>
          </div>
          <p className="text-sm text-blueprint-text-dim mb-4">
            Apply a pre-configured security template to quickly set up common patterns. Templates add security groups
            and DFW sections to your existing configuration.
          </p>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
            {ut.map((p) => {
              const _Component8 = jt[p.icon];
              return (
                <button
                  onClick={() => R(p)}
                  className="p-4 bg-blueprint-bg border border-blueprint-border rounded-lg hover:border-purple-500/50 hover:bg-purple-500/10 transition-all text-left group"
                  key={p.id}
                >
                  <div className="flex items-center gap-3 mb-2">
                    <_Component8 size={20} className="text-purple-400 group-hover:text-purple-300" />
                    <span className="font-medium text-blueprint-white group-hover:text-purple-200">{p.name}</span>
                  </div>
                  <p className="text-xs text-blueprint-text-dim">{p.description}</p>
                  <div className="mt-2 flex gap-2 text-xs">
                    <span className="px-1.5 py-0.5 bg-purple-500/20 text-purple-400 rounded-sm">
                      {p.securityGroups.length} groups
                    </span>
                    <span className="px-1.5 py-0.5 bg-cyan-500/20 text-cyan-400 rounded-sm">
                      {p.sections.reduce((t, r) => t + r.rules.length, 0)} rules
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
      <_Component9 sections={i.sections} groups={i.securityGroups} defaultRule={i.defaultRule} />
      <div className="mb-8">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-medium text-blueprint-white">Security Groups</h3>
          <button onClick={O} className="bp-btn-primary text-sm">
            <F size={14} />
            Add Group
          </button>
        </div>
        {i.securityGroups.length === 0 ? (
          <div className="bg-blueprint-bg rounded-lg border border-dashed border-blueprint-border p-8 text-center">
            <_Component0 className="mx-auto text-blueprint-text-dim mb-3" size={36} />
            <p className="text-blueprint-text-dim text-sm">No security groups defined</p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-blueprint-border">
                  <th className="text-left py-2 px-3 text-blueprint-text-secondary font-medium">Name</th>
                  <th className="text-left py-2 px-3 text-blueprint-text-secondary font-medium">Type</th>
                  <th className="text-left py-2 px-3 text-blueprint-text-secondary font-medium">Criteria</th>
                  <th className="w-12" />
                </tr>
              </thead>
              <tbody>
                {i.securityGroups.map((p) => (
                  <tr className="border-b border-blueprint-border/50" key={p.id}>
                    <td className="py-2 px-3">
                      <input
                        type="text"
                        value={p.name}
                        onChange={(x) =>
                          M(p.id, {
                            name: x.target.value,
                          })
                        }
                        className="bp-input w-full text-sm"
                      />
                    </td>
                    <td className="py-2 px-3">
                      <select
                        value={p.type}
                        onChange={(x) =>
                          M(p.id, {
                            type: x.target.value,
                          })
                        }
                        className="bp-input w-full text-sm"
                      >
                        <option value="static">Static</option>
                        <option value="dynamic">Dynamic</option>
                        <option value="ip-set">IP Set</option>
                        <option value="ad-group">AD Group</option>
                      </select>
                    </td>
                    <td className="py-2 px-3">
                      <input
                        type="text"
                        value={p.criteria || ""}
                        onChange={(x) =>
                          M(p.id, {
                            criteria: x.target.value,
                          })
                        }
                        placeholder="Tag, VM pattern, etc."
                        className="bp-input w-full text-sm"
                      />
                    </td>
                    <td className="py-2 px-3">
                      <button
                        onClick={() => $(p.id)}
                        className="p-1 text-blueprint-text-dim hover:text-blueprint-amber transition-colors"
                      >
                        <H size={16} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
      <div>
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-lg font-medium text-blueprint-white">DFW Sections</h3>
          <button onClick={j} className="bp-btn-primary text-sm">
            <F size={14} />
            Add Section
          </button>
        </div>
        {i.sections.length === 0 ? (
          <div className="bg-blueprint-bg rounded-lg border border-dashed border-blueprint-border p-8 text-center">
            <_Component6 className="mx-auto text-blueprint-text-dim mb-3" size={36} />
            <p className="text-blueprint-text-dim text-sm">No DFW sections configured</p>
          </div>
        ) : (
          <div className="flex flex-col gap-2">
            {(() => {
              const p = Ye(i.sections);
              let x = null;
              return p.map((t) => {
                var o;
                const r = Se[t.category];
                const l = t.category !== x;
                x = t.category;
                return (
                  <div key={t.id}>
                    {l && (
                      <div
                        className={`flex items-center gap-2 px-3 py-1.5 mt-2 mb-1 rounded-sm ${r.bgColor} border ${r.borderColor}`}
                      >
                        <span className={`text-xs font-semibold uppercase tracking-wider ${r.color}`}>{r.label}</span>
                        <span className="text-xs text-blueprint-text-dim">
                          — {p.filter((n) => n.category === t.category).length} section(s)
                        </span>
                      </div>
                    )}
                    <div className={`border rounded-lg bg-blueprint-bg-lighter ${r.borderColor}`}>
                      <div className="flex items-center justify-between gap-2 p-4">
                        <div className="flex items-center gap-3 flex-1 min-w-0">
                          <button onClick={() => L(t.id)} className="text-blueprint-text-dim shrink-0">
                            {G[t.id] ? <_Component4 size={18} /> : <_Component5 size={18} />}
                          </button>
                          <span className={`w-2 h-2 rounded-full shrink-0 ${r.color.replace("text-", "bg-")}`} />
                          <input
                            type="text"
                            value={t.name}
                            onChange={(n) =>
                              b(t.id, {
                                name: n.target.value,
                              })
                            }
                            className="text-sm font-medium bg-transparent text-blueprint-white border-b border-transparent hover:border-blueprint-border focus:border-blueprint-cyan focus:outline-hidden min-w-[80px] max-w-[200px]"
                          />
                          <select
                            value={t.scope ?? "default-space"}
                            onChange={(n) => {
                              const c = n.target.value;
                              const v = Ce[c ?? "default-space"];
                              const k = {
                                scope: c,
                              };
                              if (!v.includes(t.category)) {
                                k.category = v[v.length - 1];
                              }
                              b(t.id, k);
                            }}
                            className="bp-input text-xs shrink-0"
                            title={(o = Je[t.scope ?? "default-space"]) == null ? undefined : o.description}
                          >
                            <option value="default-space">Default Space</option>
                            <option value="project">Project</option>
                            <option value="vpc">VPC</option>
                          </select>
                          <select
                            value={t.category}
                            onChange={(n) =>
                              b(t.id, {
                                category: n.target.value,
                              })
                            }
                            className="bp-input text-xs shrink-0"
                          >
                            {Ce[t.scope ?? "default-space"].map((n) => (
                              <option value={n} key={n}>
                                {Se[n].label}
                              </option>
                            ))}
                          </select>
                          <span className="text-xs text-blueprint-text-dim shrink-0 whitespace-nowrap">
                            {t.rules.length} rule(s)
                          </span>
                        </div>
                        <button
                          onClick={() => f(t.id)}
                          className="p-2 text-blueprint-text-dim hover:text-blueprint-amber transition-colors shrink-0"
                        >
                          <H size={16} />
                        </button>
                      </div>
                      {G[t.id] && (
                        <div className="border-t border-blueprint-border p-4">
                          <div className="flex justify-between items-center mb-3">
                            <span className="text-sm font-medium text-blueprint-white">Firewall Rules</span>
                            <button
                              onClick={() => E(t.id)}
                              className="text-sm text-blueprint-cyan hover:text-blueprint-white transition-colors flex items-center gap-1"
                            >
                              <F size={14} /> Add Rule
                            </button>
                          </div>
                          {t.rules.length === 0 ? (
                            <p className="text-sm text-blueprint-text-dim">No rules in this section</p>
                          ) : (
                            <div className="overflow-x-auto">
                              <table className="w-full text-xs">
                                <thead>
                                  <tr className="border-b border-blueprint-border">
                                    <th className="text-left py-1 px-2 text-blueprint-text-secondary">Name</th>
                                    <th className="text-left py-1 px-2 text-blueprint-text-secondary">Source</th>
                                    <th className="text-left py-1 px-2 text-blueprint-text-secondary">Destination</th>
                                    <th className="text-left py-1 px-2 text-blueprint-text-secondary">Service</th>
                                    <th className="text-left py-1 px-2 text-blueprint-text-secondary">Action</th>
                                    <th className="text-left py-1 px-2 text-blueprint-text-secondary">Direction</th>
                                    <th className="text-left py-1 px-2 text-blueprint-text-secondary">Log</th>
                                    <th className="text-left py-1 px-2 text-blueprint-text-secondary">Tags</th>
                                    <th className="w-8" />
                                  </tr>
                                </thead>
                                <tbody>
                                  {t.rules.map((n) => {
                                    const c = (n.complianceTags || []).length;
                                    return (
                                      <tr className="border-b border-blueprint-border/30" key={n.id}>
                                        <td className="py-1 px-2">
                                          <input
                                            type="text"
                                            value={n.name}
                                            onChange={(v) =>
                                              P(t.id, n.id, {
                                                name: v.target.value,
                                              })
                                            }
                                            className="bp-input w-full text-xs"
                                          />
                                        </td>
                                        <td className="py-1 px-2">
                                          <Te
                                            groups={i.securityGroups}
                                            selected={n.sourceGroups}
                                            onChange={(v) =>
                                              P(t.id, n.id, {
                                                sourceGroups: v,
                                              })
                                            }
                                          />
                                        </td>
                                        <td className="py-1 px-2">
                                          <Te
                                            groups={i.securityGroups}
                                            selected={n.destinationGroups}
                                            onChange={(v) =>
                                              P(t.id, n.id, {
                                                destinationGroups: v,
                                              })
                                            }
                                          />
                                        </td>
                                        <td className="py-1 px-2">
                                          <select
                                            value={n.services[0] || "ANY"}
                                            onChange={(v) => {
                                              const k = n.services.filter((X) => X !== n.services[0]);
                                              P(t.id, n.id, {
                                                services: [v.target.value, ...k].filter(Boolean),
                                              });
                                            }}
                                            className="bp-input w-full text-xs"
                                          >
                                            {bt.map((v) => (
                                              <optgroup label={v.label} key={v.id}>
                                                {mt
                                                  .filter((k) => k.category === v.id)
                                                  .map((k) => (
                                                    <option value={k.name} key={k.name}>
                                                      {k.name} {k.ports ? `(${k.ports})` : ""}
                                                    </option>
                                                  ))}
                                              </optgroup>
                                            ))}
                                          </select>
                                        </td>
                                        <td className="py-1 px-2">
                                          <select
                                            value={n.action}
                                            onChange={(v) =>
                                              P(t.id, n.id, {
                                                action: v.target.value,
                                              })
                                            }
                                            className="bp-input w-full text-xs"
                                          >
                                            <option value="allow">Allow</option>
                                            <option value="drop">Drop</option>
                                            <option value="reject">Reject</option>
                                          </select>
                                        </td>
                                        <td className="py-1 px-2">
                                          <select
                                            value={n.direction}
                                            onChange={(v) =>
                                              P(t.id, n.id, {
                                                direction: v.target.value,
                                              })
                                            }
                                            className="bp-input w-full text-xs"
                                          >
                                            <option value="in-out">In-Out</option>
                                            <option value="in">In</option>
                                            <option value="out">Out</option>
                                          </select>
                                        </td>
                                        <td className="py-1 px-2 text-center">
                                          <input
                                            type="checkbox"
                                            checked={n.logged}
                                            onChange={(v) =>
                                              P(t.id, n.id, {
                                                logged: v.target.checked,
                                              })
                                            }
                                            className="accent-blueprint-cyan"
                                          />
                                        </td>
                                        <td className="py-1 px-2">
                                          <button
                                            onClick={() => _(n.id)}
                                            className={`p-1 transition-colors relative ${c > 0 ? "text-purple-400 hover:text-purple-300" : "text-blueprint-text-dim hover:text-blueprint-white"}`}
                                            title={c > 0 ? `${c} compliance tag(s)` : "Add compliance tags"}
                                          >
                                            <_Component1 size={14} />
                                            {c > 0 && (
                                              <span className="absolute -top-1 -right-1 w-3.5 h-3.5 bg-purple-500 text-white text-[8px] font-bold rounded-full flex items-center justify-center">
                                                {c}
                                              </span>
                                            )}
                                          </button>
                                        </td>
                                        <td className="py-1 px-2">
                                          <button
                                            onClick={() => W(t.id, n.id)}
                                            className="p-1 text-blueprint-text-dim hover:text-blueprint-amber transition-colors"
                                          >
                                            <H size={14} />
                                          </button>
                                        </td>
                                      </tr>
                                    );
                                  })}
                                </tbody>
                              </table>
                              {t.rules.map((n) =>
                                d[n.id] ? (
                                  <div
                                    className="mt-2 mb-3 p-3 bg-purple-900/10 border border-purple-500/20 rounded-lg"
                                    key={`compliance-${n.id}`}
                                  >
                                    <div className="flex items-center gap-2 mb-2">
                                      <_Component1 size={12} className="text-purple-400" />
                                      <span className="text-xs font-medium text-purple-300">
                                        Compliance Tags — {n.name}
                                      </span>
                                    </div>
                                    {(n.complianceTags || []).length > 0 && (
                                      <div className="flex flex-wrap gap-1.5 mb-2">
                                        {(n.complianceTags || []).map((c) => (
                                          <span
                                            className="inline-flex items-center gap-1 px-2 py-0.5 bg-purple-500/20 text-purple-300 rounded-sm text-[10px]"
                                            key={c}
                                          >
                                            {c}
                                            <button onClick={() => B(t.id, n.id, c)} className="hover:text-purple-100">
                                              <_Component7 size={10} />
                                            </button>
                                          </span>
                                        ))}
                                      </div>
                                    )}
                                    <div className="flex items-center gap-2">
                                      <select
                                        value={A[n.id] || de[0]}
                                        onChange={(c) =>
                                          I((v) => ({
                                            ...v,
                                            [n.id]: c.target.value,
                                          }))
                                        }
                                        className="bp-input text-xs"
                                      >
                                        {de.map((c) => (
                                          <option value={c} key={c}>
                                            {c}
                                          </option>
                                        ))}
                                      </select>
                                      <input
                                        type="text"
                                        value={w[n.id] || ""}
                                        onChange={(c) =>
                                          y((v) => ({
                                            ...v,
                                            [n.id]: c.target.value,
                                          }))
                                        }
                                        placeholder="Clause (e.g., Req 1.3.1)"
                                        className="bp-input text-xs flex-1"
                                        onKeyDown={(c) => {
                                          if (c.key === "Enter") {
                                            h(t.id, n.id);
                                          }
                                        }}
                                      />
                                      <button
                                        onClick={() => h(t.id, n.id)}
                                        className="px-2 py-1 bg-purple-500/20 text-purple-400 rounded-sm text-xs hover:bg-purple-500/30 transition-colors"
                                      >
                                        Add
                                      </button>
                                    </div>
                                  </div>
                                ) : null,
                              )}
                            </div>
                          )}
                        </div>
                      )}
                    </div>
                  </div>
                );
              });
            })()}
          </div>
        )}
      </div>
    </div>
  );
}
function Nt({ segments: i, tier1Gateways: m, onAdd: G, onUpdate: g, onRemove: u }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-blueprint-white">Network Segments</h3>
        <button
          onClick={G}
          className="flex items-center gap-2 px-3 py-1.5 bg-cyan-500/20 text-cyan-400 rounded-lg hover:bg-cyan-500/30 transition-colors"
        >
          <F size={16} /> Add Segment
        </button>
      </div>
      {i.length === 0 ? (
        <p className="text-blueprint-text-dim text-sm">No segments configured</p>
      ) : (
        <div className="space-y-3">
          {i.map((s) => (
            <div className="p-4 bg-blueprint-bg rounded-lg border border-blueprint-border" key={s.id}>
              <div className="flex items-center justify-between gap-2 mb-3">
                <input
                  value={s.name}
                  title={s.name}
                  onChange={(d) =>
                    g(s.id, {
                      name: d.target.value,
                    })
                  }
                  className="flex-1 min-w-0 truncate bg-transparent text-blueprint-white font-medium border-b border-transparent hover:border-blueprint-border focus:border-cyan-500 outline-hidden"
                />
                <button onClick={() => u(s.id)} className="text-red-400 hover:text-red-300">
                  <H size={16} />
                </button>
              </div>
              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="text-xs text-blueprint-text-dim block mb-1">Type</label>
                  <select
                    value={s.type}
                    onChange={(d) =>
                      g(s.id, {
                        type: d.target.value,
                      })
                    }
                    className="w-full bg-blueprint-bg-card text-blueprint-white border border-blueprint-border rounded-sm px-2 py-1 text-sm"
                  >
                    <option value="overlay">Overlay</option>
                    <option value="vlan">VLAN</option>
                  </select>
                </div>
                {s.type === "vlan" && (
                  <div>
                    <label className="text-xs text-blueprint-text-dim block mb-1">VLAN ID or Range</label>
                    <input
                      type="text"
                      value={s.vlanId ?? ""}
                      onChange={(d) => {
                        const C = d.target.value.trim();
                        if (!C) {
                          g(s.id, {
                            vlanId: undefined,
                          });
                          return;
                        }
                        if (/^\d+$/.test(C)) {
                          g(s.id, {
                            vlanId: parseInt(C),
                          });
                          return;
                        }
                        if (/^\d+-\d+$/.test(C)) {
                          g(s.id, {
                            vlanId: C,
                          });
                          return;
                        }
                        g(s.id, {
                          vlanId: C,
                        });
                      }}
                      placeholder="e.g. 200 or 200-250"
                      className="w-full bg-blueprint-bg-card text-blueprint-white border border-blueprint-border rounded-sm px-2 py-1 text-sm"
                    />
                  </div>
                )}
                <div>
                  <label className="text-xs text-blueprint-text-dim block mb-1">Subnet</label>
                  <input
                    value={s.subnet ?? ""}
                    onChange={(d) =>
                      g(s.id, {
                        subnet: d.target.value,
                      })
                    }
                    placeholder="e.g. 10.0.1.0/24"
                    className="w-full bg-blueprint-bg-card text-blueprint-white border border-blueprint-border rounded-sm px-2 py-1 text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs text-blueprint-text-dim block mb-1">Gateway</label>
                  <input
                    value={s.gateway ?? ""}
                    onChange={(d) =>
                      g(s.id, {
                        gateway: d.target.value,
                      })
                    }
                    placeholder="e.g. 10.0.1.1"
                    className="w-full bg-blueprint-bg-card text-blueprint-white border border-blueprint-border rounded-sm px-2 py-1 text-sm"
                  />
                </div>
                <div className="col-span-2">
                  <label className="text-xs text-blueprint-text-dim block mb-1">Connected Gateways</label>
                  <div className="flex flex-wrap gap-1">
                    {m.map((d) => (
                      <button
                        onClick={() => {
                          const C = s.connectedGatewayIds.includes(d.id)
                            ? s.connectedGatewayIds.filter((w) => w !== d.id)
                            : [...s.connectedGatewayIds, d.id];
                          g(s.id, {
                            connectedGatewayIds: C,
                          });
                        }}
                        className={`px-2 py-0.5 text-xs rounded ${s.connectedGatewayIds.includes(d.id) ? "bg-cyan-500/30 text-cyan-400 border border-cyan-500/50" : "bg-blueprint-bg-card text-blueprint-text-dim border border-blueprint-border"}`}
                        key={d.id}
                      >
                        {d.name}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
function _Component16({
  fleetConfig: i,
  design: m,
  updateFleetConfig: G,
  addGlobalManager: g,
  updateGlobalManager: u,
  removeGlobalManager: s,
  updateLocalManager: d,
  addStretchedNetwork: C,
  removeStretchedNetwork: w,
}) {
  var I;
  var L;
  var _;
  var O;
  var M;
  var $;
  const y = ((I = i == null ? undefined : i.nsxFederation) == null ? undefined : I.enabled) ?? false;
  const A = Pe(m.networkConfig);
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-lg font-semibold text-blueprint-white">NSX Federation</h3>
          <p className="text-sm text-blueprint-text-dim">Enable cross-site networking with Global Managers</p>
        </div>
        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            checked={y}
            onChange={(j) => {
              var b;
              var f;
              var E;
              return G({
                nsxFederation: {
                  ...(i == null ? undefined : i.nsxFederation),
                  enabled: j.target.checked,
                  globalManagers:
                    ((b = i == null ? undefined : i.nsxFederation) == null ? undefined : b.globalManagers) ?? [],
                  localManagers:
                    ((f = i == null ? undefined : i.nsxFederation) == null ? undefined : f.localManagers) ?? [],
                  stretchedNetworks:
                    ((E = i == null ? undefined : i.nsxFederation) == null ? undefined : E.stretchedNetworks) ?? [],
                },
              });
            }}
            className="sr-only peer"
          />
          <div className="w-11 h-6 bg-blueprint-bg-hover peer-focus:outline-hidden peer-focus:ring-4 peer-focus:ring-green-500/30 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-blueprint-border after:border-blueprint-border after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-green-600 peer-checked:after:bg-white" />
        </label>
      </div>
      {y && (
        <div className="space-y-6">
          <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
            <div className="flex items-start gap-2">
              <_Component10 className="w-5 h-5 text-green-400 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-green-300">NSX Federation Enabled</p>
                <p className="text-sm text-green-400/80 mt-1">
                  Global Managers will be deployed to enable cross-site networking capabilities. Each VCF instance
                  requires a Local Manager registered with the Global Manager cluster.
                </p>
              </div>
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-blueprint-white">Global Manager Nodes</h3>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    const j = ["Site A", "Site B"];
                    for (let b = 0; b < 6; b++) {
                      const f = b < 3 ? 0 : 1;
                      const E = b < 3 ? "Active" : "Standby";
                      g({
                        hostname: `gm-${E.toLowerCase()}-${(b % 3) + 1}.${A}`,
                        location: j[f],
                        vcpu: 6,
                        memoryGB: 24,
                        storageGB: 300,
                        isPrimary: b === 0,
                      });
                    }
                  }}
                  className="px-3 py-1.5 text-sm bg-green-600 hover:bg-green-700 text-white rounded-lg transition-colors"
                >
                  Auto-Configure HA (6 Nodes)
                </button>
                <button
                  onClick={() => g()}
                  className="px-3 py-1.5 text-sm bg-blueprint-cyan hover:bg-blueprint-cyan-hover text-white rounded-lg flex items-center gap-2 transition-colors"
                >
                  <F className="w-4 h-4" />
                  Add GM Node
                </button>
              </div>
            </div>
            {(L = i == null ? undefined : i.nsxFederation) != null &&
            L.globalManagers &&
            i.nsxFederation.globalManagers.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead>
                    <tr className="border-b border-blueprint-border">
                      <th className="text-left py-2 px-3 text-blueprint-text-dim font-medium">Node</th>
                      <th className="text-left py-2 px-3 text-blueprint-text-dim font-medium">Hostname</th>
                      <th className="text-left py-2 px-3 text-blueprint-text-dim font-medium">Location</th>
                      <th className="text-left py-2 px-3 text-blueprint-text-dim font-medium">Role</th>
                      <th className="text-left py-2 px-3 text-blueprint-text-dim font-medium">vCPU</th>
                      <th className="text-left py-2 px-3 text-blueprint-text-dim font-medium">Memory (GB)</th>
                      <th className="text-left py-2 px-3 text-blueprint-text-dim font-medium">Storage (GB)</th>
                      <th className="text-left py-2 px-3 text-blueprint-text-dim font-medium">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {i.nsxFederation.globalManagers.map((j, b) => (
                      <tr className="border-b border-blueprint-border/50 hover:bg-blueprint-bg-hover" key={j.id}>
                        <td className="py-2 px-3 text-blueprint-white">#{b + 1}</td>
                        <td className="py-2 px-3">
                          <input
                            type="text"
                            value={j.hostname}
                            onChange={(f) =>
                              u(j.id, {
                                hostname: f.target.value,
                              })
                            }
                            className="w-full px-2 py-1 bg-blueprint-bg border border-blueprint-border rounded-sm text-blueprint-white text-sm"
                          />
                        </td>
                        <td className="py-2 px-3">
                          <input
                            type="text"
                            value={j.location}
                            onChange={(f) =>
                              u(j.id, {
                                location: f.target.value,
                              })
                            }
                            className="w-full px-2 py-1 bg-blueprint-bg border border-blueprint-border rounded-sm text-blueprint-white text-sm"
                          />
                        </td>
                        <td className="py-2 px-3">
                          <span
                            className={`px-2 py-1 rounded-sm text-xs font-medium ${j.isPrimary ? "bg-green-500/20 text-green-400" : "bg-blue-500/20 text-blue-400"}`}
                          >
                            {j.isPrimary ? "Primary" : "Secondary"}
                          </span>
                        </td>
                        <td className="py-2 px-3">
                          <input
                            type="number"
                            value={j.vcpu}
                            onChange={(f) =>
                              u(j.id, {
                                vcpu: parseInt(f.target.value) || 6,
                              })
                            }
                            className="w-20 px-2 py-1 bg-blueprint-bg border border-blueprint-border rounded-sm text-blueprint-white text-sm"
                          />
                        </td>
                        <td className="py-2 px-3">
                          <input
                            type="number"
                            value={j.memoryGB}
                            onChange={(f) =>
                              u(j.id, {
                                memoryGB: parseInt(f.target.value) || 24,
                              })
                            }
                            className="w-20 px-2 py-1 bg-blueprint-bg border border-blueprint-border rounded-sm text-blueprint-white text-sm"
                          />
                        </td>
                        <td className="py-2 px-3">
                          <input
                            type="number"
                            value={j.storageGB}
                            onChange={(f) =>
                              u(j.id, {
                                storageGB: parseInt(f.target.value) || 300,
                              })
                            }
                            className="w-20 px-2 py-1 bg-blueprint-bg border border-blueprint-border rounded-sm text-blueprint-white text-sm"
                          />
                        </td>
                        <td className="py-2 px-3">
                          <button
                            onClick={() => s(j.id)}
                            className="p-1 text-red-400 hover:text-red-300 hover:bg-red-500/20 rounded-sm transition-colors"
                          >
                            <H className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="text-center py-8 text-blueprint-text-dim border border-blueprint-border rounded-lg">
                <p>No Global Manager nodes configured</p>
              </div>
            )}
          </div>
          <div>
            <h3 className="text-sm font-semibold text-blueprint-white mb-3">Local Manager Registration</h3>
            <div className="space-y-2">
              <div className="flex items-center justify-between p-3 bg-blueprint-bg-hover border border-blueprint-border rounded-lg">
                <div className="flex items-center gap-3">
                  <_Component className="w-4 h-4 text-blueprint-cyan" />
                  <div>
                    <p className="text-sm font-medium text-blueprint-white">{m.name} (Primary)</p>
                    <p className="text-xs text-blueprint-text-dim">Current Instance</p>
                  </div>
                </div>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={
                      ((O = (_ = i == null ? undefined : i.nsxFederation) == null ? undefined : _.localManagers) == null
                        ? undefined
                        : O.some((j) => j.vcfInstanceId === "primary")) ?? false
                    }
                    onChange={(j) =>
                      d("primary", {
                        hostname: `nsx-lm-primary.${A}`,
                        registeredWithGlobal: j.target.checked,
                      })
                    }
                    className="w-4 h-4"
                  />
                  <span className="text-sm text-blueprint-text-dim">Registered</span>
                </label>
              </div>
              {(M = i == null ? undefined : i.vcfInstances) == null
                ? undefined
                : M.map((j) => {
                    var b;
                    var f;
                    return (
                      <div
                        className="flex items-center justify-between p-3 bg-blueprint-bg-hover border border-blueprint-border rounded-lg"
                        key={j.id}
                      >
                        <div className="flex items-center gap-3">
                          <_Component className="w-4 h-4 text-blueprint-text-dim" />
                          <div>
                            <p className="text-sm font-medium text-blueprint-white">{j.name}</p>
                            <p className="text-xs text-blueprint-text-dim">{j.location}</p>
                          </div>
                        </div>
                        <label className="flex items-center gap-2 cursor-pointer">
                          <input
                            type="checkbox"
                            checked={
                              ((f =
                                (b = i == null ? undefined : i.nsxFederation) == null ? undefined : b.localManagers) ==
                              null
                                ? undefined
                                : f.some((E) => E.vcfInstanceId === j.id)) ?? false
                            }
                            onChange={(E) =>
                              d(j.id, {
                                hostname: `nsx-lm-${j.name.toLowerCase().replace(/\s+/g, "-")}.${A}`,
                                registeredWithGlobal: E.target.checked,
                              })
                            }
                            className="w-4 h-4"
                          />
                          <span className="text-sm text-blueprint-text-dim">Registered</span>
                        </label>
                      </div>
                    );
                  })}
            </div>
          </div>
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-sm font-semibold text-blueprint-white">Stretched Networks</h3>
              <button
                onClick={() => C()}
                className="px-3 py-1.5 text-sm bg-blueprint-cyan hover:bg-blueprint-cyan-hover text-white rounded-lg flex items-center gap-2 transition-colors"
              >
                <F className="w-4 h-4" />
                Add Stretched Network
              </button>
            </div>
            {($ = i == null ? undefined : i.nsxFederation) != null &&
            $.stretchedNetworks &&
            i.nsxFederation.stretchedNetworks.length > 0 ? (
              <div className="space-y-2">
                {i.nsxFederation.stretchedNetworks.map((j) => (
                  <div
                    className="flex items-center justify-between p-3 bg-blueprint-bg-hover border border-blueprint-border rounded-lg"
                    key={j.id}
                  >
                    <div className="flex-1 grid grid-cols-3 gap-3">
                      <div>
                        <label className="block text-xs text-blueprint-text-dim mb-1">Name</label>
                        <p className="text-sm text-blueprint-white">{j.name}</p>
                      </div>
                      <div>
                        <label className="block text-xs text-blueprint-text-dim mb-1">Type</label>
                        <span
                          className={`px-2 py-1 rounded-sm text-xs font-medium ${j.type === "overlay" ? "bg-purple-500/20 text-purple-400" : "bg-blue-500/20 text-blue-400"}`}
                        >
                          {j.type.toUpperCase()}
                        </span>
                      </div>
                      <div>
                        <label className="block text-xs text-blueprint-text-dim mb-1">Spanning Locations</label>
                        <p className="text-sm text-blueprint-white">{j.spanningLocations.join(", ")}</p>
                      </div>
                    </div>
                    <button
                      onClick={() => w(j.id)}
                      className="ml-3 p-1 text-red-400 hover:text-red-300 hover:bg-red-500/20 rounded-sm transition-colors"
                    >
                      <H className="w-4 h-4" />
                    </button>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center py-6 text-blueprint-text-dim border border-blueprint-border rounded-lg">
                <p>No stretched networks configured</p>
              </div>
            )}
          </div>
          <div className="p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg">
            <div className="flex items-start gap-2">
              <_Component10 className="w-5 h-5 text-blue-400 mt-0.5" />
              <div>
                <p className="text-sm font-medium text-blue-300">RTEP Configuration</p>
                <p className="text-sm text-blue-400/80 mt-1">
                  Remote Tunnel Endpoints (RTEP) are automatically configured between sites to enable stretched
                  networking. Inter-site latency must be less than 150ms for NSX Federation.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
const ft = [
  {
    id: "tier0",
    label: "Tier-0 Gateways",
    icon: _Component3,
    description: "North-south routing with BGP and static routes",
  },
  {
    id: "tier1",
    label: "Tier-1 Gateways",
    icon: _Component6,
    description: "Distributed routing and route advertisement",
  },
  {
    id: "edge",
    label: "Edge Clusters",
    icon: _Component,
    description: "NSX Edge node clusters and form factors",
  },
  {
    id: "segments",
    label: "Segments",
    icon: xe,
    description: "Overlay and VLAN-backed network segments",
  },
  {
    id: "security",
    label: "Security",
    icon: _Component0,
    description: "DFW rules, security groups, and micro-segmentation",
  },
  {
    id: "federation",
    label: "Federation",
    icon: xe,
    description: "Multi-site NSX with Global/Local Managers",
  },
];
function Pt() {
  var be;
  var he;
  var ge;
  var je;
  const i = Ve();
  const m = qe();
  const G = Xe();
  const g = z((a) => a.updateNSXAdvancedConfig);
  const u = z((a) => a.updateWorkloadDomainNSXConfig);
  const s = z((a) => a.updateActiveInstanceManagementApplianceIPs);
  const d = z((a) => a.updateWorkloadDomainApplianceIPs);
  const C = z((a) => a.updateVdefendTier);
  const w = z((a) => a.design);
  const y = z((a) => a.updateFleetConfig);
  const A = z((a) => a.addGlobalManager);
  const I = z((a) => a.updateGlobalManager);
  const L = z((a) => a.removeGlobalManager);
  const _ = z((a) => a.updateLocalManager);
  const O = z((a) => a.addStretchedNetwork);
  const M = z((a) => a.removeStretchedNetwork);
  const $ = w.fleetConfig;
  const [j] = Ze();
  const f = (i.workloadDomains || []).find((a) => {
    var T;
    const N =
      (T = a.clusters.find((D) => {
        var K;
        if ((K = D.supervisorCluster) == null) {
          return undefined;
        } else {
          return K.enabled;
        }
      })) == null
        ? undefined
        : T.supervisorCluster;
    return (N == null ? undefined : N.enabled) && N.networkingStack === "nsx-vpc";
  });
  const E = j.get("domain") || (f ? f.id : "management");
  const [P, W] = S.useState(E);
  const [h, B] = S.useState("edge");
  const R = P === "management";
  const p = i.workloadDomains || [];
  const x = R ? null : p.find((a) => a.id === P);
  S.useEffect(() => {
    if (!R && !x) {
      W("management");
    }
  }, [R, x]);
  const t = R ? (G == null ? undefined : G.nsxAdvanced) || Ge() : (x == null ? undefined : x.nsxAdvanced) || Ge();
  const r = S.useCallback(
    (a) => {
      if (R) {
        g(a);
      } else {
        u(P, a);
      }
    },
    [R, P, g, u],
  );
  const l = S.useCallback(
    (a) => {
      var re;
      var ve;
      const N = Pe(i.networkConfig);
      const T = (re = i.networkConfig) == null ? undefined : re.management;
      const D = (T == null ? undefined : T.gateway) || "";
      const K = "255.255.255.0";
      if (R) {
        const J = (ve = i.managementDomain) == null ? undefined : ve.applianceIPs;
        const V = (J == null ? undefined : J.nsxEdge) || [];
        if (a === 0) {
          if (V.length > 0) {
            s({
              ...J,
              nsxEdge: [],
            });
          }
          return;
        }
        if (V.length === a) {
          return;
        }
        let q = [...V];
        if (a > V.length) {
          for (let Z = V.length; Z < a; Z++) {
            q.push({
              hostname: `nsx-edge-${String(Z + 1).padStart(2, "0")}.${N}`,
              ipAddress: "",
              subnetMask: K,
              gateway: D,
            });
          }
        } else {
          q = q.slice(0, a);
        }
        s({
          ...J,
          nsxEdge: q,
        });
      } else if (x) {
        const J = x.name.replace(/\s+/g, "-").toLowerCase();
        const V = x.applianceIPs;
        const q = (V == null ? undefined : V.nsxEdge) || [];
        if (a === 0) {
          if (q.length > 0) {
            d(x.id, {
              ...V,
              nsxEdge: [],
            });
          }
          return;
        }
        if (q.length === a) {
          return;
        }
        let Z = [...q];
        if (a > q.length) {
          for (let ce = q.length; ce < a; ce++) {
            Z.push({
              hostname: `${J}-nsx-edge-${String(ce + 1).padStart(2, "0")}.${N}`,
              ipAddress: "",
              subnetMask: K,
              gateway: D,
            });
          }
        } else {
          Z = Z.slice(0, a);
        }
        d(x.id, {
          ...V,
          nsxEdge: Z,
        });
      }
    },
    [R, x, i, s, d],
  );
  const o = R ? "" : `${((x == null ? undefined : x.name) || "").replace(/\s+/g, "-").toLowerCase()}-`;
  const n = S.useCallback(() => {
    const a = {
      id: Q(),
      name: `${o}edge-cluster-${t.edgeClusters.length + 1}`,
      memberCount: 2,
      formFactor: R ? "medium" : "large",
      edgeNodes: [],
    };
    r({
      edgeClusters: [...t.edgeClusters, a],
    });
    const N = t.edgeClusters.reduce((T, D) => T + (D.memberCount || 0), 0);
    l(N + 2);
  }, [t.edgeClusters, r, l, o, R]);
  const c = S.useCallback(
    (a, N) => {
      const T = t.edgeClusters.map((D) =>
        D.id === a
          ? {
              ...D,
              ...N,
            }
          : D,
      );
      r({
        edgeClusters: T,
      });
      if ("memberCount" in N) {
        const D = T.reduce((K, re) => K + (re.memberCount || 0), 0);
        l(D);
      }
    },
    [t.edgeClusters, r, l],
  );
  const v = S.useCallback(
    (a) => {
      const N = t.edgeClusters.filter((D) => D.id !== a);
      r({
        edgeClusters: N,
      });
      const T = N.reduce((D, K) => D + (K.memberCount || 0), 0);
      l(T);
    },
    [t.edgeClusters, r, l],
  );
  const k = S.useCallback(() => {
    var N;
    const a = {
      id: Q(),
      name: `${o}tier0-gw-${t.tier0Gateways.length + 1}`,
      haMode: "active-standby",
      edgeClusterId: ((N = t.edgeClusters[0]) == null ? undefined : N.id) || "",
      bgpEnabled: false,
      externalInterfaces: [],
    };
    r({
      tier0Gateways: [...t.tier0Gateways, a],
    });
  }, [t.tier0Gateways, t.edgeClusters, r, o]);
  const X = S.useCallback(
    (a, N) => {
      r({
        tier0Gateways: t.tier0Gateways.map((T) =>
          T.id === a
            ? {
                ...T,
                ...N,
              }
            : T,
        ),
      });
    },
    [t.tier0Gateways, r],
  );
  const Y = S.useCallback(
    (a) => {
      r({
        tier0Gateways: t.tier0Gateways.filter((N) => N.id !== a),
      });
    },
    [t.tier0Gateways, r],
  );
  const Ae = S.useCallback(() => {
    var N;
    const a = {
      id: Q(),
      name: `${o}tier1-gw-${t.tier1Gateways.length + 1}`,
      tier0GatewayId: ((N = t.tier0Gateways[0]) == null ? undefined : N.id) || "",
      haMode: "active-standby",
      routeAdvertisement: {
        connectedSegments: true,
        staticRoutes: false,
        natIps: false,
        lbVips: false,
      },
      connectedSegments: [],
    };
    r({
      tier1Gateways: [...t.tier1Gateways, a],
    });
  }, [t.tier1Gateways, t.tier0Gateways, r, o]);
  const Re = S.useCallback(
    (a, N) => {
      r({
        tier1Gateways: t.tier1Gateways.map((T) =>
          T.id === a
            ? {
                ...T,
                ...N,
              }
            : T,
        ),
      });
    },
    [t.tier1Gateways, r],
  );
  const De = S.useCallback(
    (a) => {
      r({
        tier1Gateways: t.tier1Gateways.filter((N) => N.id !== a),
      });
    },
    [t.tier1Gateways, r],
  );
  const ee = t.networkingModel ?? "segment";
  const Ee = S.useCallback(() => {
    var N;
    const a = {
      id: Q(),
      name: `${o}segment-${(((N = t.segments) == null ? undefined : N.length) ?? 0) + 1}`,
      type: "overlay",
      connectedGatewayIds: [],
    };
    r({
      segments: [...(t.segments ?? []), a],
    });
  }, [t.segments, r, o]);
  const Me = S.useCallback(
    (a, N) => {
      r({
        segments: (t.segments ?? []).map((T) =>
          T.id === a
            ? {
                ...T,
                ...N,
              }
            : T,
        ),
      });
    },
    [t.segments, r],
  );
  const Ie = S.useCallback(
    (a) => {
      r({
        segments: (t.segments ?? []).filter((N) => N.id !== a),
      });
    },
    [t.segments, r],
  );
  const U = t.securityConfig || Ue();
  const oe = ft.filter((a) =>
    a.id === "segments" ? ee === "segment" || ee === "both" : a.id === "federation" ? m && R : true,
  );
  S.useEffect(() => {
    if (!oe.find((a) => a.id === h)) {
      B("edge");
    }
  }, [oe, h]);
  const me = [
    t.edgeClusters.length > 0 && `${t.edgeClusters.length} Edge Cluster${t.edgeClusters.length > 1 ? "s" : ""}`,
    t.tier0Gateways.length > 0 && `${t.tier0Gateways.length} Tier-0`,
    t.tier1Gateways.length > 0 && `${t.tier1Gateways.length} Tier-1`,
    (((be = t.segments) == null ? undefined : be.length) ?? 0) > 0 &&
      `${t.segments.length} Segment${t.segments.length > 1 ? "s" : ""}`,
    (((he = t.transitGateways) == null ? undefined : he.length) ?? 0) > 0 && `${t.transitGateways.length} TGW`,
    (((ge = t.projects) == null ? undefined : ge.length) ?? 0) > 0 &&
      `${t.projects.length} Project${t.projects.length > 1 ? "s" : ""}`,
    U.dfwEnabled && `DFW (${U.sections.length} sections)`,
  ].filter(Boolean);
  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-linear-to-br from-cyan-500/20 to-blue-500/20 rounded-lg">
            <_Component0 className="text-blueprint-cyan" size={28} />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-blueprint-white">NSX Logical Networking</h1>
            <p className="text-blueprint-text-secondary">
              Configure Tier-0/Tier-1 gateways, Edge clusters, and security policies
            </p>
          </div>
          {m && (
            <div className="flex items-center gap-2 px-3 py-1 bg-blueprint-cyan/10 border border-blueprint-cyan/30 rounded-full ml-4">
              <Ke size={16} className="text-blueprint-cyan" />
              <span className="text-sm text-blueprint-cyan font-medium">
                {i.instanceName}
                {!i.isFleetInstance && " (Primary)"}
              </span>
            </div>
          )}
        </div>
        {me.length > 0 && (
          <div className="flex items-center gap-2 px-4 py-2 bg-cyan-500/10 border border-cyan-500/30 rounded-lg">
            <_Component3 className="text-cyan-400" size={18} />
            <span className="text-cyan-400 font-medium">{me.join(" / ")}</span>
          </div>
        )}
      </div>
      <_Component11
        domains={p.map((a) => ({
          id: a.id,
          name: a.name,
        }))}
        selectedId={P}
        onSelect={W}
      />
      {(() => {
        var N;
        const a =
          (N =
            x == null
              ? undefined
              : x.clusters.find((T) => {
                  var D;
                  if ((D = T.supervisorCluster) == null) {
                    return undefined;
                  } else {
                    return D.enabled;
                  }
                })) == null
            ? undefined
            : N.supervisorCluster;
        return (a == null ? undefined : a.enabled) && a.networkingStack === "nsx-vpc";
      })() &&
        ee !== "vpc" &&
        ee !== "both" && (
          <div className="mb-4 p-3 bg-purple-500/10 border border-purple-500/30 rounded-lg flex items-center gap-3">
            <_Component3 size={18} className="text-purple-400 shrink-0" />
            <div className="flex-1">
              <p className="text-sm text-purple-300 font-medium">Supervisor requires NSX VPC Networking</p>
              <p className="text-xs text-blueprint-text-secondary mt-0.5">
                <strong>{x == null ? undefined : x.name}</strong> has Supervisor enabled with NSX VPC. Switch the
                networking model to VPC or Both.
              </p>
            </div>
            <button
              onClick={() =>
                r({
                  networkingModel: "vpc",
                })
              }
              className="px-3 py-1.5 text-xs font-medium bg-purple-500/20 text-purple-300 border border-purple-500/40 rounded hover:bg-purple-500/30 whitespace-nowrap"
            >
              Switch to VPC
            </button>
          </div>
        )}
      <div className="flex items-center gap-4 mb-6 p-4 bg-blueprint-bg-card rounded-lg border border-blueprint-border">
        <span className="text-sm text-blueprint-text-secondary font-medium">Networking Model:</span>
        {["segment", "vpc", "both"].map((a) => (
          <button
            onClick={() =>
              r({
                networkingModel: a,
              })
            }
            className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${ee === a ? "bg-cyan-500/20 text-cyan-400 border border-cyan-500/50" : "text-blueprint-text-dim hover:text-blueprint-white border border-transparent"}`}
            key={a}
          >
            {a === "segment" ? "Segment" : a === "vpc" ? "VPC" : "Both"}
          </button>
        ))}
      </div>
      <div className="flex gap-2 mb-6 border-b border-blueprint-border pb-4">
        {oe.map(({ id: a, label: N, icon: T, description: D }) => {
          var K;
          return (
            <button
              onClick={() => B(a)}
              className={`flex-1 p-4 rounded-lg border text-left transition-all ${h === a ? "border-cyan-500 bg-cyan-500/10" : "bg-blueprint-bg-card border-blueprint-border hover:border-blueprint-text-dim"}`}
              key={a}
            >
              <div className="flex items-center gap-3 mb-2">
                <T className={h === a ? "text-cyan-400" : "text-blueprint-text-dim"} size={24} />
                <span className="font-medium text-blueprint-white">{N}</span>
                {a === "edge" && t.edgeClusters.length > 0 && (
                  <span className="px-2 py-0.5 text-xs bg-cyan-500/20 text-cyan-400 rounded-sm">
                    {t.edgeClusters.length}
                  </span>
                )}
                {a === "tier0" && t.tier0Gateways.length > 0 && (
                  <span className="px-2 py-0.5 text-xs bg-cyan-500/20 text-cyan-400 rounded-sm">
                    {t.tier0Gateways.length}
                  </span>
                )}
                {a === "tier1" && t.tier1Gateways.length > 0 && (
                  <span className="px-2 py-0.5 text-xs bg-cyan-500/20 text-cyan-400 rounded-sm">
                    {t.tier1Gateways.length}
                  </span>
                )}
                {a === "segments" && (((K = t.segments) == null ? undefined : K.length) ?? 0) > 0 && (
                  <span className="px-2 py-0.5 text-xs bg-cyan-500/20 text-cyan-400 rounded-sm">
                    {t.segments.length}
                  </span>
                )}
                {a === "security" && U.dfwEnabled && (
                  <span className="px-2 py-0.5 text-xs bg-cyan-500/20 text-cyan-400 rounded-sm">
                    {U.sections.length}
                  </span>
                )}
              </div>
              <p className="text-sm text-blueprint-text-dim">{D}</p>
            </button>
          );
        })}
      </div>
      <div className="bg-blueprint-bg-card rounded-xl border border-blueprint-border p-6 min-w-0">
        {h === "edge" && <_Component12 clusters={t.edgeClusters} onAdd={n} onUpdate={c} onRemove={v} />}
        {h === "tier0" && (
          <_Component13
            gateways={t.tier0Gateways}
            edgeClusters={t.edgeClusters}
            edgeUplinkSubnet={(je = i.networkConfig.edgeUplink) == null ? undefined : je.subnet}
            networkingModel={t.networkingModel}
            onAdd={k}
            onUpdate={X}
            onRemove={Y}
          />
        )}
        {h === "tier1" && (
          <_Component14
            gateways={t.tier1Gateways}
            tier0Gateways={t.tier0Gateways}
            onAdd={Ae}
            onUpdate={Re}
            onRemove={De}
          />
        )}
        {h === "segments" && (
          <Nt segments={t.segments ?? []} tier1Gateways={t.tier1Gateways} onAdd={Ee} onUpdate={Me} onRemove={Ie} />
        )}
        {h === "security" && (
          <_Component15
            securityConfig={U}
            onUpdate={(a) => {
              var N;
              var T;
              r({
                securityConfig: {
                  ...U,
                  ...a,
                },
              });
              if (a.dfwEnabled) {
                const D =
                  (T = (N = z.getState().design.licensingConfig) == null ? undefined : N.addons) == null
                    ? undefined
                    : T.vdefendTier;
                if (!D || D === "none") {
                  C("firewall");
                }
              }
            }}
          />
        )}
        {h === "federation" && (
          <_Component16
            fleetConfig={$}
            design={w}
            updateFleetConfig={y}
            addGlobalManager={A}
            updateGlobalManager={I}
            removeGlobalManager={L}
            updateLocalManager={_}
            addStretchedNetwork={O}
            removeStretchedNetwork={M}
          />
        )}
      </div>
    </div>
  );
}
export { Pt as default };
