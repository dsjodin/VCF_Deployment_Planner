import { vcfx } from "../vcfx/runtime.js";
import { wldPrefix } from "../vcfx/wldExport.js";
import VdsConfig from "./VdsConfig.jsx";
import { j as e } from "../vendor/reactflow.js";
import {
  r as L,
  q as V,
  d as B,
  N as _Component,
  W as R,
  g as E,
  e as P,
  E as _Component4,
  s as H,
} from "../vendor/icons.js";
import { f as J, h as K, a as g } from "../main.jsx";
import { A as _Component5, S as Q, a as Y } from "../lib/segmentFieldsGrid.jsx";
import { p as U, a as C, s as w, C as Z, b as ee, g as _, d as te, e as se } from "../lib/hostAutofill.jsx";
import "../vendor/cjs-helpers.js";
const ne = [
  {
    key: "management",
    label: "ESX Management",
    description: "ESX host management traffic",
  },
  {
    key: "vmotion",
    label: "vMotion",
    description: "Live VM migration traffic",
  },
  {
    key: "vsan",
    label: "vSAN",
    description: "vSAN storage traffic",
  },
  {
    key: "nsxOverlay",
    label: "NSX Overlay TEP",
    description: "NSX tunnel endpoint traffic",
  },
];
function xe() {
  var I;
  var T;
  const n = J();
  const c = K();
  const m = n.workloadDomains;
  const [r, h] = L.useState(((I = m[0]) == null ? undefined : I.id) || "");
  const o = m.find((t) => t.id === r) || m[0];
  const l = (o == null ? undefined : o.id) || "";
  const p = g((t) => t.updateWldNetworkSegment);
  const s = g((t) => t.updateWldDNSConfig);
  const u = g((t) => t.updateWldNTPConfig);
  const b = g((t) => t.addWldVMNetwork);
  const N = g((t) => t.updateWldVMNetwork);
  const v = g((t) => t.removeWldVMNetwork);
  const d = (o == null ? undefined : o.networkConfig) || {
    management: {
      name: "Management",
      vlanId: 0,
      subnet: "",
      gateway: "",
      ipPoolStart: "",
      ipPoolEnd: "",
      mtu: 1500,
    },
    vmotion: {
      name: "vMotion",
      vlanId: 0,
      subnet: "",
      gateway: "",
      ipPoolStart: "",
      ipPoolEnd: "",
      mtu: 9000,
    },
    vsan: {
      name: "vSAN",
      vlanId: 0,
      subnet: "",
      gateway: "",
      ipPoolStart: "",
      ipPoolEnd: "",
      mtu: 9000,
    },
    nsxOverlay: {
      name: "NSX Overlay TEP",
      vlanId: 0,
      subnet: "",
      gateway: "",
      ipPoolStart: "",
      ipPoolEnd: "",
      mtu: 9000,
    },
    vmNetworks: [],
    dns: {
      domainName: "",
      primary: "",
      secondary: "",
      searchDomains: [],
    },
    ntp: {
      servers: [],
    },
  };
  if (m.length === 0) {
    return (
      <div className="p-8">
        <div className="flex items-center gap-3 mb-2">
          <h1 className="text-3xl font-bold text-blueprint-white">Workload Domain Network</h1>
        </div>
        <div className="bp-card p-8 text-center mt-8">
          <V size={48} className="mx-auto text-blueprint-text-dim mb-4" />
          <p className="text-blueprint-text-dim text-lg mb-2">No workload domains configured</p>
          <p className="text-blueprint-text-dim text-sm">
            {vcfx.isConsolidated(n)
              ? "Consolidated design: workloads use the management domain networks. Add workload VM networks on the Network page, or VPCs on the VPC Networking page."
              : "Add a workload domain from the Domain Editor or import from an Excel workbook to configure its network."}
          </p>
        </div>
      </div>
    );
  } else {
    return (
      <div className="p-8">
        <div className="flex items-center gap-3 mb-2">
          <h1 className="text-3xl font-bold text-blueprint-white">Workload Domain Network</h1>
          {c && (
            <div className="flex items-center gap-2 px-3 py-1 bg-blueprint-cyan/10 border border-blueprint-cyan/30 rounded-full">
              <B size={16} className="text-blueprint-cyan" />
              <span className="text-sm text-blueprint-cyan font-medium">
                {n.instanceName}
                {!n.isFleetInstance && " (Primary)"}
              </span>
            </div>
          )}
        </div>
        <p className="text-blueprint-text-dim mb-6 bp-mono text-sm">
          Configure VLANs, IP pools, DNS, and NTP settings for workload domain infrastructure
        </p>
        {m.length > 1 && (
          <div className="mb-6">
            <label className="block text-sm font-medium text-blueprint-text-secondary mb-2">
              Select Workload Domain
            </label>
            <select
              value={l}
              onChange={(t) => h(t.target.value)}
              className="w-full max-w-md px-4 py-3 border border-blueprint-border rounded-lg bg-blueprint-bg-card text-blueprint-white focus:ring-2 focus:ring-orange-400 focus:border-transparent transition-all appearance-none cursor-pointer"
            >
              {m.map((t) => (
                <option value={t.id} key={t.id}>
                  {t.name} ({t.clusters.length} cluster{t.clusters.length !== 1 ? "s" : ""})
                </option>
              ))}
            </select>
          </div>
        )}
        <div className="flex items-center gap-2 mb-6 px-4 py-2 bg-orange-500/10 border border-orange-500/30 rounded-lg w-fit">
          <V size={16} className="text-orange-400" />
          <span className="text-sm text-orange-400 font-medium">{o == null ? undefined : o.name}</span>
          <span className="text-xs text-blueprint-text-dim">
            — {o == null ? undefined : o.clusters.length} cluster
            {(o == null ? undefined : o.clusters.length) !== 1 ? "s" : ""}
            {((T = o == null ? undefined : o.stretchedCluster) == null ? undefined : T.enabled) && " (Stretched)"}
          </span>
        </div>
        <div className="bp-card p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="bp-section-title flex items-center gap-2 mb-0">
              <_Component className="text-orange-400" size={24} />
              Infrastructure Networks
            </h2>
            <button
              onClick={() => {
                var M;
                var O;
                const t = (M = d.management) == null ? undefined : M.subnet;
                const i = U(t);
                if (!i) {
                  return;
                }
                const a = i.baseOctets.split(".").map(Number);
                const k = a[2];
                const G = ((O = d.management) == null ? undefined : O.vlanId) || 100;
                [
                  {
                    key: "vmotion",
                    offset: 1,
                    mtu: 9000,
                  },
                  {
                    key: "vsan",
                    offset: 2,
                    mtu: 9000,
                  },
                  {
                    key: "nsxOverlay",
                    offset: 3,
                    mtu: 9000,
                  },
                ].forEach(({ key: D, offset: A, mtu: X }) => {
                  const j = Math.min(k + A, 255);
                  const W = `${a[0]}.${a[1]}.${j}.0/${i.prefix}`;
                  const x = C(W);
                  const S = d[D];
                  const F = (x == null ? undefined : x.gateway) || `${a[0]}.${a[1]}.${j}.1`;
                  p(l, D, {
                    vlanId: G + A,
                    subnet: W,
                    gateway: S != null && S.gateway ? S.gateway : F,
                    ipPoolStart: (x == null ? undefined : x.start) || `${a[0]}.${a[1]}.${j}.10`,
                    ipPoolEnd: (x == null ? undefined : x.end) || `${a[0]}.${a[1]}.${j}.250`,
                    mtu: X,
                  });
                });
              }}
              className="flex items-center gap-2 px-3 py-1.5 text-sm bg-orange-400/10 text-orange-400 border border-orange-400/30 rounded-lg hover:bg-orange-400/20 transition-colors"
              title="Auto-fill vMotion, vSAN, and NSX Overlay from management subnet pattern"
            >
              <R size={14} />
              Auto-fill from Management
            </button>
          </div>
          <div className="flex flex-col gap-8">
            {ne
              .filter((x) => x.key !== "vsan" || vcfx.usesVsan(o))
              .map(({ key: t, label: i, description: a }) => (
                <_Component2
                  label={i}
                  description={a}
                  segment={d[t]}
                  onChange={(k) => p(l, t, k)}
                  networkType={t}
                  key={t}
                />
              ))}
            {vcfx.nfsCard({
              jsx: e,
              Grid: _Component3,
              RemoveIcon: E,
              AddIcon: P,
              segment: d.nfs,
              update: (k) => p(l, "nfs", k),
              enable: () => p(l, "nfs", vcfx.NFS_DEFAULTS.workload),
              remove: () => p(l, "nfs", undefined),
              needed: vcfx.usesNfs(o),
              principal: vcfx.principalNfs(o),
              scope: "workload domain",
              portGroupHint: `${(o == null ? undefined : o.name) || "wld01"}-cl01-vds01-pg-nfs`,
            })}
            {d.edgeUplink ? (
              <div className="border border-blueprint-border rounded-lg p-5 bg-blueprint-bg-lighter">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-semibold text-blueprint-white">Edge Uplink</h3>
                    <p className="text-sm text-blueprint-text-dim">NSX Edge north-south uplink (optional)</p>
                  </div>
                  <button
                    onClick={() => p(l, "edgeUplink", undefined)}
                    className="p-2 text-blueprint-text-dim hover:text-blueprint-amber transition-colors"
                    title="Remove Edge Uplink"
                  >
                    <E size={20} />
                  </button>
                </div>
                <_Component3 segment={d.edgeUplink} onChange={(t) => p(l, "edgeUplink", t)} />
              </div>
            ) : (
              <div className="border border-dashed border-blueprint-border rounded-lg p-5 bg-blueprint-bg-lighter">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-blueprint-white">Edge Uplink</h3>
                    <p className="text-sm text-blueprint-text-dim">NSX Edge north-south uplink (optional)</p>
                  </div>
                  <button
                    onClick={() =>
                      p(l, "edgeUplink", {
                        name: "Edge Uplink",
                        vlanId: 114,
                        subnet: "10.60.14.0/24",
                        gateway: "10.60.14.1",
                        ipPoolStart: "10.60.14.10",
                        ipPoolEnd: "10.60.14.254",
                        mtu: 9000,
                      })
                    }
                    className="bp-btn-primary"
                  >
                    <P size={16} />
                    Enable Edge Uplink
                  </button>
                </div>
              </div>
            )}
            {d.edgeTep ? (
              <div className="border border-blueprint-border rounded-lg p-5 bg-blueprint-bg-lighter">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="font-semibold text-blueprint-white">Edge TEP Overlay</h3>
                    <p className="text-sm text-blueprint-text-dim">NSX Edge TEP network (optional)</p>
                  </div>
                  <button
                    onClick={() => p(l, "edgeTep", undefined)}
                    className="p-2 text-blueprint-text-dim hover:text-blueprint-amber transition-colors"
                    title="Remove Edge TEP"
                  >
                    <E size={20} />
                  </button>
                </div>
                <_Component3 segment={d.edgeTep} onChange={(t) => p(l, "edgeTep", t)} />
              </div>
            ) : (
              <div className="border border-dashed border-blueprint-border rounded-lg p-5 bg-blueprint-bg-lighter">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="font-semibold text-blueprint-white">Edge TEP Overlay</h3>
                    <p className="text-sm text-blueprint-text-dim">NSX Edge TEP network (optional)</p>
                  </div>
                  <button
                    onClick={() =>
                      p(l, "edgeTep", {
                        name: "Edge TEP Overlay",
                        vlanId: 115,
                        subnet: "10.60.15.0/24",
                        gateway: "10.60.15.1",
                        ipPoolStart: "10.60.15.10",
                        ipPoolEnd: "10.60.15.254",
                        mtu: 1600,
                      })
                    }
                    className="bp-btn-primary"
                  >
                    <P size={16} />
                    Enable Edge TEP
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
        {o && (
          <div className="bp-card p-6 mb-6" data-testid="wld-network-pool">
            <h2 className="bp-section-title mb-1">Network Pool</h2>
            <p className="text-sm text-blueprint-text-dim mb-3">
              SDDC Manager network pool for this domain's hosts (vMotion and vSAN or NFS above). Written to the workload
              domain JSON.
            </p>
            <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">Network pool name</label>
            <input
              type="text"
              value={o.networkPoolName ?? ""}
              placeholder={`${wldPrefix(o, m.indexOf(o))}-np01`}
              onChange={(t) =>
                vcfx.store.getState().updateWorkloadDomain(o.id, { networkPoolName: t.target.value || undefined })
              }
              data-testid="wld-network-pool-name"
              className="bp-input w-full max-w-md text-sm"
            />
          </div>
        )}
        {o && <VdsConfig design={n} wld={o} wldIndex={m.indexOf(o)} />}
        <div className="bp-card p-6 mb-6">
          <div className="flex justify-between items-center mb-4">
            <div>
              <h2 className="bp-section-title flex items-center gap-2">
                <_Component className="text-blueprint-amber" size={24} />
                VM Networks
              </h2>
              <p className="text-sm text-blueprint-text-dim mt-1">
                Additional networks for workload domain virtual machine traffic
              </p>
            </div>
            <button onClick={() => b(l)} className="bp-btn-primary">
              <P size={20} />
              Add Network
            </button>
          </div>
          {d.vmNetworks.length === 0 ? (
            <div className="bg-blueprint-bg rounded-xl border-2 border-dashed border-blueprint-border p-8 text-center">
              <p className="text-blueprint-text-dim mb-4">No VM networks configured for this workload domain</p>
              <button onClick={() => b(l)} className="text-orange-400 hover:text-blueprint-white transition-colors">
                Add VM network
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              {d.vmNetworks.map((t, i) => (
                <div className="border border-blueprint-border rounded-xl p-5 bg-blueprint-bg" key={i}>
                  <div className="flex justify-between items-start gap-2 mb-4">
                    <input
                      type="text"
                      value={t.name}
                      title={t.name}
                      onChange={(a) =>
                        N(l, i, {
                          name: a.target.value,
                        })
                      }
                      className="flex-1 min-w-0 truncate text-lg font-medium bg-transparent text-blueprint-white border-b border-transparent hover:border-blueprint-border focus:border-orange-400 focus:outline-hidden"
                    />
                    <button
                      onClick={() => v(l, i)}
                      className="p-2 text-blueprint-text-dim hover:text-blueprint-amber transition-colors"
                      title="Remove network"
                    >
                      <E size={20} />
                    </button>
                  </div>
                  <_Component3 segment={t} onChange={(a) => N(l, i, a)} />
                </div>
              ))}
            </div>
          )}
        </div>
        <div className="bp-card p-6 mb-6">
          <h2 className="bp-section-title flex items-center gap-2">
            <_Component4 className="text-orange-400" size={24} />
            DNS Configuration
          </h2>
          <div className="mb-6 p-4 bg-orange-400/5 border border-orange-400/30 rounded-lg">
            <div className="max-w-md">
              <label className="block text-sm font-medium text-orange-400 mb-1">Domain Name</label>
              <input
                type="text"
                value={d.dns.domainName || ""}
                onChange={(t) => {
                  const i = t.target.value;
                  const a = [...d.dns.searchDomains];
                  if (a.length > 0) {
                    a[0] = i;
                  } else {
                    a.push(i);
                  }
                  s(l, {
                    domainName: i,
                    searchDomains: a,
                  });
                }}
                placeholder="wld.vcf.local"
                className="bp-input w-full"
              />
              <p className="text-xs text-blueprint-text-dim mt-1">Primary domain for this workload domain.</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            <div>
              <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">Primary DNS Server</label>
              <_Component5
                value={d.dns.primary}
                onChange={(t) =>
                  s(l, {
                    primary: t,
                  })
                }
                suggestions={$(d.dns.secondary)}
                placeholder="10.60.10.10"
                filterSuggestions={false}
                onSuggestionSelected={(t) => w("dnsServers", t.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">
                Secondary DNS Server
              </label>
              <_Component5
                value={d.dns.secondary}
                onChange={(t) =>
                  s(l, {
                    secondary: t,
                  })
                }
                suggestions={$(d.dns.primary)}
                placeholder="10.60.10.11"
                filterSuggestions={false}
                onSuggestionSelected={(t) => w("dnsServers", t.value)}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">Search Domains</label>
              <input
                type="text"
                value={d.dns.searchDomains.join(", ")}
                onChange={(t) =>
                  s(l, {
                    searchDomains: t.target.value
                      .split(",")
                      .map((i) => i.trim())
                      .filter(Boolean),
                  })
                }
                placeholder="wld.vcf.local, corp.local"
                className="bp-input"
              />
              <p className="text-xs text-blueprint-text-dim mt-1">Comma-separated list</p>
            </div>
          </div>
        </div>
        <div className="bp-card p-6">
          <h2 className="bp-section-title flex items-center gap-2">
            <H className="text-orange-400" size={24} />
            NTP Configuration
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[0, 1, 2].map((t) => (
              <div key={t}>
                <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">
                  NTP Server {t + 1}
                </label>
                <_Component5
                  value={d.ntp.servers[t] || ""}
                  onChange={(i) => {
                    const a = [...d.ntp.servers];
                    if (i) {
                      a[t] = i;
                    } else {
                      a.splice(t, 1);
                    }
                    u(l, {
                      servers: a.filter(Boolean),
                    });
                  }}
                  suggestions={re(d.ntp.servers)}
                  placeholder={t === 0 ? "time.vmware.com" : "Optional"}
                  filterSuggestions={false}
                  onSuggestionSelected={(i) => w("ntpServers", i.value)}
                />
              </div>
            ))}
          </div>
          <p className="text-sm text-blueprint-text-dim mt-4">
            NTP servers for this workload domain. Can inherit from or differ from management domain.
          </p>
        </div>
      </div>
    );
  }
}
function _Component2({ label: n, description: c, segment: m, onChange: r, networkType: h }) {
  return (
    <div className="border border-blueprint-border rounded-lg p-5 bg-blueprint-bg-lighter">
      <div className="mb-4">
        <h3 className="font-semibold text-blueprint-white">{n}</h3>
        <p className="text-sm text-blueprint-text-dim">{c}</p>
      </div>
      <_Component3 segment={m} onChange={r} networkType={h} />
    </div>
  );
}
function _Component3({ segment: n, onChange: c, networkType: m = "vmNetwork" }) {
  var p;
  const r = (s) => {
    const u = {
      subnet: s,
    };
    const b = C(s);
    if (b && !n.gateway && !n.ipPoolStart && !n.ipPoolEnd) {
      u.gateway = b.gateway;
      u.ipPoolStart = b.start;
      u.ipPoolEnd = b.end;
    }
    if (!n.vlanId || n.vlanId === 0) {
      const N = U(s);
      if (N) {
        const v = parseInt(N.baseOctets.split(".")[2], 10);
        if (v > 0 && v <= 4094) {
          u.vlanId = v;
        }
      }
    }
    c(u);
  };
  const h = () => {
    const s = C(n.subnet);
    if (s) {
      c({
        gateway: s.gateway,
        ipPoolStart: s.start,
        ipPoolEnd: s.end,
      });
    }
  };
  const o =
    ((p = Z[m]) == null
      ? undefined
      : p.map((s) => ({
          value: String(s),
          label: `VLAN ${s}`,
          category: "common",
        }))) || [];
  const l = (ee[m] || []).map((s) => ({
    value: s,
    label: s,
    category: "common",
  }));
  return (
    <div className={Q}>
      <div className={Y}>
        <div>
          <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">VLAN ID</label>
          <_Component5
            type="number"
            min={0}
            max={4094}
            value={String(n.vlanId)}
            onChange={(s) =>
              c({
                vlanId: parseInt(s) || 0,
              })
            }
            suggestions={o}
            onSuggestionSelected={(s) => w("vlans", parseInt(s.value))}
            filterSuggestions={false}
            className="w-full"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">Subnet (CIDR)</label>
          <_Component5 value={n.subnet} onChange={r} suggestions={l} placeholder="10.60.11.0/24" className="w-full" />
        </div>
        <div>
          <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">
            Gateway
            {n.subnet && !n.gateway && (
              <button
                type="button"
                onClick={h}
                className="ml-2 text-xs text-orange-400 hover:text-blueprint-white"
                title="Auto-fill from subnet"
              >
                <R size={12} className="inline" />
              </button>
            )}
          </label>
          <input
            type="text"
            value={n.gateway}
            onChange={(s) =>
              c({
                gateway: s.target.value,
              })
            }
            placeholder="10.60.11.1"
            className="bp-input w-full"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">Pool Start</label>
          <input
            type="text"
            value={n.ipPoolStart}
            onChange={(s) =>
              c({
                ipPoolStart: s.target.value,
              })
            }
            placeholder="10.60.11.10"
            className="bp-input w-full"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">Pool End</label>
          <input
            type="text"
            value={n.ipPoolEnd}
            onChange={(s) =>
              c({
                ipPoolEnd: s.target.value,
              })
            }
            placeholder="10.60.11.254"
            className="bp-input w-full"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">MTU</label>
          <input
            type="number"
            min={1280}
            max={9216}
            step={1}
            value={n.mtu}
            onChange={(s) =>
              c({
                mtu: parseInt(s.target.value) || 1500,
              })
            }
            className="bp-input w-full"
          />
          <div className="flex flex-wrap gap-1 mt-1">
            {[1500, 1600, 9000].map((s) => (
              <button
                type="button"
                onClick={() =>
                  c({
                    mtu: s,
                  })
                }
                className={`px-2 py-0.5 text-xs rounded border transition-colors ${n.mtu === s ? "bg-orange-400/20 border-orange-400/50 text-orange-400" : "border-blueprint-border text-blueprint-text-dim hover:text-blueprint-white hover:border-blueprint-text-dim"}`}
                key={s}
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
function $(n) {
  const c = _("dnsServers");
  const m = te
    .filter((r) => r.value !== n)
    .map((r) => ({
      value: r.value,
      label: r.label,
      description: r.description,
      category: "common",
    }));
  return [...c.filter((r) => r.value !== n), ...m];
}
function re(n) {
  const c = _("ntpServers");
  const m = se
    .filter((r) => !n.includes(r.value))
    .map((r) => ({
      value: r.value,
      label: r.label,
      description: r.description,
      category: "common",
    }));
  return [...c.filter((r) => !n.includes(r.value)), ...m];
}
export { xe as default };
