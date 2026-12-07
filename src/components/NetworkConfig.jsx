import { vcfx } from "../vcfx/runtime.js";
import VdsConfig from "./VdsConfig.jsx";
import { j as e } from "../vendor/reactflow.js";
import { L, f as U, h as G, a as b, b as X } from "../main.jsx";
import {
  r as g,
  ai as B,
  N as C,
  C as _Component,
  $ as W,
  d as H,
  W as V,
  g as _Component4,
  e as _Component6,
  E as Y,
  s as Q,
} from "../vendor/icons.js";
import { g as J, a as K, T as Z, P as ee } from "../lib/getFirewallRules.jsx";
import { T as te, c as se } from "../lib/topologyModel.jsx";
import { T as A, F as _Component2 } from "./FirewallRuleTable.jsx";
import { A as N, S as ae, a as re } from "../lib/segmentFieldsGrid.jsx";
import { p as F, a as E, s as S, C as le, b as ie, g as R, d as oe, e as ce } from "../lib/hostAutofill.jsx";
import "../vendor/cjs-helpers.js";
import "../lib/clusterStorage.jsx";
const de = te.filter((a) => a !== "base");
function _Component7({ design: a }) {
  const o = g.useMemo(() => J(a), [a]);
  const c = g.useMemo(() => K(a), [a]);
  const [r, d] = g.useState(new Set());
  const u = g.useMemo(
    () =>
      de.map((t) => ({
        tag: t,
        active: c.includes(t),
        count: se(a, t),
      })),
    [a, c],
  );
  const x = g.useMemo(
    () =>
      u
        .filter((s) => s.active && s.count > 0)
        .map((s) => `${Z[s.tag]} enabled ${s.count} flow${s.count === 1 ? "" : "s"}`)
        .join(" · "),
    [u],
  );
  const p = g.useMemo(() => {
    const t = new Map();
    for (const s of o) {
      const n = t.get(s.component) ?? [];
      n.push(s);
      t.set(s.component, n);
    }
    return [...t.entries()];
  }, [o]);
  const l = (t) => {
    d((s) => {
      const n = new Set(s);
      if (n.has(t)) {
        n.delete(t);
      } else {
        n.add(t);
      }
      return n;
    });
  };
  const i = c.includes("brownfield-import");
  return (
    <div className="bp-card p-6 mb-6">
      <div className="flex items-center justify-between mb-1">
        <h2 className="bp-section-title flex items-center gap-2 mb-0">
          <B className="text-blueprint-cyan" size={24} />
          Firewall Requirements
        </h2>
        <div className="flex items-center gap-3">
          <L
            to="/architecture?view=topology"
            className="inline-flex items-center gap-1 text-sm text-blueprint-cyan hover:underline"
            title="Open the Network Topology & Flows diagram"
          >
            <C size={14} />
            View topology diagram
          </L>
          <span className="text-sm text-blueprint-text-dim bp-mono">{o.length} rules</span>
        </div>
      </div>
      <p className="text-sm text-blueprint-text-dim mb-3">
        Port and protocol requirements for this design, filtered to the components and topology features you have
        configured. Source: Broadcom VMware Ports and Protocols portal (ports.broadcom.com), snapshot 2026-07-10.
      </p>
      <div className="flex items-center gap-2 mb-2 flex-wrap">
        <span className="text-xs text-blueprint-text-dim uppercase tracking-wider">Topology:</span>
        <A tag="base" />
        {u.map(({ tag: t, active: s, count: n }) => (
          <span className="inline-flex items-center gap-1" key={t}>
            <A tag={t} active={s} />
            {s && n > 0 && <span className="text-[10px] text-blueprint-amber bp-mono">+{n}</span>}
          </span>
        ))}
      </div>
      {x && (
        <p className="text-xs text-blueprint-amber mb-4" data-testid="firewall-delta-note">
          {x}
        </p>
      )}
      {p.map(([t, s]) => {
        const n = r.has(t);
        return (
          <div className="border border-blueprint-border rounded-lg mb-3 overflow-hidden" key={t}>
            <button
              onClick={() => l(t)}
              className="w-full flex items-center justify-between px-4 py-3 hover:bg-blueprint-cyan/5 transition-colors"
            >
              <span className="flex items-center gap-2 font-semibold text-blueprint-white">
                {n ? <_Component size={16} /> : <W size={16} />}
                {ee[t]}
              </span>
              <span className="text-sm text-blueprint-text-dim bp-mono">{s.length} rules</span>
            </button>
            {n && <_Component2 rules={s} />}
          </div>
        );
      })}
      <p className="text-xs text-blueprint-text-dim mt-4 italic">
        Note: the ports portal publishes no dedicated License Server matrix — only its known flows (VCFMS / software
        depot, HCX Manager on 443/TCP) are listed; other components may also reach the License Server on 443/TCP.
        {i &&
          " Brownfield-import rows are a design heuristic (flows naming VCF Installer / Cloud Builder); Broadcom publishes no import-specific port matrix."}{" "}
        Verify the final rule set with Broadcom documentation (ports.broadcom.com) before firewall implementation.
      </p>
    </div>
  );
}
const pe = (a) => ({
  key: "management",
  label: a ? "ESX Management" : "Management",
  description: a
    ? "ESX host management traffic"
    : "ESX management, vCenter, SDDC Manager — optionally split ESX and management appliances below",
});
const ue = [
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
function Ce() {
  const a = U();
  const o = G();
  const c = b((t) => t.design);
  const r = b((t) => t.updateActiveInstanceNetworkSegment);
  const d = b((t) => t.updateActiveInstanceDNSConfig);
  const u = b((t) => t.updateActiveInstanceNTPConfig);
  const x = b((t) => t.addActiveInstanceVMNetwork);
  const p = b((t) => t.updateActiveInstanceVMNetwork);
  const l = b((t) => t.removeActiveInstanceVMNetwork);
  const { networkConfig: i } = a;
  return (
    <div className="p-8">
      <div className="flex items-center gap-3 mb-2">
        <h1 className="text-3xl font-bold text-blueprint-white">Network Configuration</h1>
        {o && (
          <div className="flex items-center gap-2 px-3 py-1 bg-blueprint-cyan/10 border border-blueprint-cyan/30 rounded-full">
            <H size={16} className="text-blueprint-cyan" />
            <span className="text-sm text-blueprint-cyan font-medium">
              {a.instanceName}
              {!a.isFleetInstance && " (Primary)"}
            </span>
          </div>
        )}
      </div>
      <p className="text-blueprint-text-dim mb-8 bp-mono text-sm">
        Configure VLANs, IP pools, DNS, and NTP settings for your VCF deployment
      </p>
      <div className="bp-card p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="bp-section-title flex items-center gap-2 mb-0">
            <C className="text-blueprint-cyan" size={24} />
            Infrastructure Networks
          </h2>
          <button
            onClick={() => {
              var P;
              var M;
              const t = (P = i.management) == null ? undefined : P.subnet;
              const s = F(t);
              if (!s) {
                return;
              }
              const n = s.baseOctets.split(".").map(Number);
              const w = n[2];
              const _ = ((M = i.management) == null ? undefined : M.vlanId) || 100;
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
              ].forEach(({ key: T, offset: O, mtu: z }) => {
                const f = Math.min(w + O, 255);
                const I = `${n[0]}.${n[1]}.${f}.0/${s.prefix}`;
                const m = E(I);
                const v = i[T];
                const $ = (m == null ? undefined : m.gateway) || `${n[0]}.${n[1]}.${f}.1`;
                r(T, {
                  vlanId: _ + O,
                  subnet: I,
                  gateway: v != null && v.gateway ? v.gateway : $,
                  ipPoolStart: (m == null ? undefined : m.start) || `${n[0]}.${n[1]}.${f}.10`,
                  ipPoolEnd: (m == null ? undefined : m.end) || `${n[0]}.${n[1]}.${f}.250`,
                  mtu: z,
                });
              });
            }}
            className="flex items-center gap-2 px-3 py-1.5 text-sm bg-blueprint-cyan/10 text-blueprint-cyan border border-blueprint-cyan/30 rounded-lg hover:bg-blueprint-cyan/20 transition-colors"
            title="Auto-fill vMotion, vSAN, and NSX Overlay from management subnet pattern"
          >
            <V size={14} />
            Auto-fill from Management
          </button>
        </div>
        <div className="flex flex-col gap-8">
          {(() => {
            const t = pe(!!i.applianceManagement);
            return (
              <_Component3
                label={t.label}
                description={t.description}
                segment={i[t.key]}
                onChange={(s) => r(t.key, s)}
                networkType={t.key}
                key={t.key}
              />
            );
          })()}
          {i.applianceManagement ? (
            <div className="border border-blueprint-border rounded-lg p-5 bg-blueprint-bg-lighter">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-blueprint-white">Appliance Management</h3>
                  <p className="text-sm text-blueprint-text-dim">
                    Separate network for vCenter, SDDC Manager, NSX Manager (optional)
                  </p>
                </div>
                <button
                  onClick={() => r("applianceManagement", undefined)}
                  className="p-2 text-blueprint-text-dim hover:text-blueprint-amber transition-colors"
                  title="Remove Appliance Management (merge back to single management network)"
                >
                  <_Component4 size={20} />
                </button>
              </div>
              <_Component5 segment={i.applianceManagement} onChange={(t) => r("applianceManagement", t)} />
            </div>
          ) : (
            <div className="border border-dashed border-blueprint-border rounded-lg p-5 bg-blueprint-bg-lighter">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-blueprint-white">Appliance Management</h3>
                  <p className="text-sm text-blueprint-text-dim">
                    Separate management VMs (vCenter, SDDC Manager) from ESX host traffic (optional)
                  </p>
                </div>
                <button
                  onClick={() =>
                    r("applianceManagement", {
                      name: "Appliance Management",
                      vlanId: 106,
                      subnet: "10.0.106.0/24",
                      gateway: "10.0.106.1",
                      ipPoolStart: "10.0.106.10",
                      ipPoolEnd: "10.0.106.254",
                      mtu: 1500,
                    })
                  }
                  className="bp-btn-primary"
                >
                  <_Component6 size={16} />
                  Split Management Network
                </button>
              </div>
            </div>
          )}
          {ue
            .filter((x) => x.key !== "vsan" || vcfx.usesVsan(a.managementDomain))
            .map(({ key: t, label: s, description: n }) => (
              <_Component3 label={s} description={n} segment={i[t]} onChange={(w) => r(t, w)} networkType={t} key={t} />
            ))}
          {vcfx.nfsCard({
            jsx: e,
            Grid: _Component5,
            RemoveIcon: _Component4,
            AddIcon: _Component6,
            segment: i.nfs,
            update: (t) => r("nfs", t),
            enable: () => r("nfs", vcfx.NFS_DEFAULTS.management),
            remove: () => r("nfs", undefined),
            needed: vcfx.usesNfs(a.managementDomain),
            principal: vcfx.principalNfs(a.managementDomain),
            scope: "management domain",
            portGroupHint: "sfo-m01-cl01-vds01-pg-nfs",
          })}
          {i.edgeUplink ? (
            <div className="border border-blueprint-border rounded-lg p-5 bg-blueprint-bg-lighter">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-blueprint-white">Edge Uplink</h3>
                  <p className="text-sm text-blueprint-text-dim">NSX Edge north-south uplink (optional)</p>
                </div>
                <button
                  onClick={() => r("edgeUplink", undefined)}
                  className="p-2 text-blueprint-text-dim hover:text-blueprint-amber transition-colors"
                  title="Remove Edge Uplink"
                >
                  <_Component4 size={20} />
                </button>
              </div>
              <_Component5 segment={i.edgeUplink} onChange={(t) => r("edgeUplink", t)} />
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
                    r("edgeUplink", {
                      name: "Edge Uplink",
                      vlanId: 104,
                      subnet: "10.0.104.0/24",
                      gateway: "10.0.104.1",
                      ipPoolStart: "10.0.104.10",
                      ipPoolEnd: "10.0.104.254",
                      mtu: 9000,
                    })
                  }
                  className="bp-btn-primary"
                >
                  <_Component6 size={16} />
                  Enable Edge Uplink
                </button>
              </div>
            </div>
          )}
          {i.edgeTep ? (
            <div className="border border-blueprint-border rounded-lg p-5 bg-blueprint-bg-lighter">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="font-semibold text-blueprint-white">Edge TEP Overlay</h3>
                  <p className="text-sm text-blueprint-text-dim">
                    NSX Edge TEP network — separate from host overlay TEP (optional)
                  </p>
                </div>
                <button
                  onClick={() => r("edgeTep", undefined)}
                  className="p-2 text-blueprint-text-dim hover:text-blueprint-amber transition-colors"
                  title="Remove Edge TEP"
                >
                  <_Component4 size={20} />
                </button>
              </div>
              <_Component5 segment={i.edgeTep} onChange={(t) => r("edgeTep", t)} />
            </div>
          ) : (
            <div className="border border-dashed border-blueprint-border rounded-lg p-5 bg-blueprint-bg-lighter">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-blueprint-white">Edge TEP Overlay</h3>
                  <p className="text-sm text-blueprint-text-dim">
                    NSX Edge TEP network — separate from host overlay TEP (optional)
                  </p>
                </div>
                <button
                  onClick={() =>
                    r("edgeTep", {
                      name: "Edge TEP Overlay",
                      vlanId: 105,
                      subnet: "10.0.105.0/24",
                      gateway: "10.0.105.1",
                      ipPoolStart: "10.0.105.10",
                      ipPoolEnd: "10.0.105.254",
                      mtu: 1600,
                    })
                  }
                  className="bp-btn-primary"
                >
                  <_Component6 size={16} />
                  Enable Edge TEP
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
      <VdsConfig design={a} />
      <div className="bp-card p-6 mb-6">
        <div className="flex justify-between items-center mb-4">
          <div>
            <h2 className="bp-section-title flex items-center gap-2">
              <C className="text-blueprint-amber" size={24} />
              VM Networks
            </h2>
            <p className="text-sm text-blueprint-text-dim mt-1">Additional networks for virtual machine traffic</p>
          </div>
          <button onClick={() => x()} className="bp-btn-primary">
            <_Component6 size={20} />
            Add Network
          </button>
        </div>
        {i.vmNetworks.length === 0 ? (
          <div className="bg-blueprint-bg rounded-xl border-2 border-dashed border-blueprint-border p-8 text-center">
            <p className="text-blueprint-text-dim mb-4">No VM networks configured</p>
            <button onClick={() => x()} className="text-blueprint-cyan hover:text-blueprint-white transition-colors">
              Add VM network
            </button>
          </div>
        ) : (
          <div className="flex flex-col gap-4">
            {i.vmNetworks.map((t, s) => (
              <div className="border border-blueprint-border rounded-xl p-5 bg-blueprint-bg" key={s}>
                <div className="flex justify-between items-start gap-2 mb-4">
                  <input
                    type="text"
                    value={t.name}
                    title={t.name}
                    onChange={(n) =>
                      p(s, {
                        name: n.target.value,
                      })
                    }
                    className="flex-1 min-w-0 truncate text-lg font-medium bg-transparent text-blueprint-white border-b border-transparent hover:border-blueprint-border focus:border-blueprint-cyan focus:outline-hidden"
                  />
                  <div className="flex items-center gap-2">
                    <select
                      value={t.domainScope || "all"}
                      onChange={(n) =>
                        p(s, {
                          domainScope: n.target.value,
                        })
                      }
                      className="px-2 py-1 text-xs border border-blueprint-border rounded-sm bg-blueprint-bg-card text-blueprint-text-secondary focus:ring-1 focus:ring-blueprint-cyan focus:border-blueprint-cyan"
                    >
                      <option value="all">All Domains</option>
                      <option value="management">Management Only</option>
                      <option value="workload">Workload Only</option>
                    </select>
                    <button
                      onClick={() => l(s)}
                      className="p-2 text-blueprint-text-dim hover:text-blueprint-amber transition-colors"
                      title="Remove network"
                    >
                      <_Component4 size={20} />
                    </button>
                  </div>
                </div>
                <_Component5 segment={t} onChange={(n) => p(s, n)} />
              </div>
            ))}
          </div>
        )}
      </div>
      <div className="bp-card p-6 mb-6">
        <h2 className="bp-section-title flex items-center gap-2">
          <Y className="text-blueprint-cyan" size={24} />
          DNS Configuration
        </h2>
        <div className="mb-6 p-4 bg-blueprint-bg-lighter border border-blueprint-cyan/30 rounded-lg">
          <div className="max-w-md">
            <label className="block text-sm font-medium text-blueprint-cyan mb-1">
              Domain Name <span className="text-blueprint-amber">*</span>
            </label>
            <input
              type="text"
              value={i.dns.domainName || ""}
              onChange={(t) => {
                const s = t.target.value;
                const n = [...i.dns.searchDomains];
                if (n.length > 0) {
                  n[0] = s;
                } else {
                  n.push(s);
                }
                d({
                  domainName: s,
                  searchDomains: n,
                });
              }}
              placeholder="vcf.local"
              className="bp-input w-full"
            />
            <p className="text-xs text-blueprint-text-dim mt-1">
              Primary domain for this VCF instance. Used for DNS search domains and FQDN generation.
            </p>
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          <div>
            <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">Primary DNS Server</label>
            <N
              value={i.dns.primary}
              onChange={(t) =>
                d({
                  primary: t,
                })
              }
              suggestions={D(i.dns.secondary)}
              placeholder="10.0.100.10"
              filterSuggestions={false}
              onSuggestionSelected={(t) => S("dnsServers", t.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">Secondary DNS Server</label>
            <N
              value={i.dns.secondary}
              onChange={(t) =>
                d({
                  secondary: t,
                })
              }
              suggestions={D(i.dns.primary)}
              placeholder="10.0.100.11"
              filterSuggestions={false}
              onSuggestionSelected={(t) => S("dnsServers", t.value)}
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">Search Domains</label>
            <input
              type="text"
              value={i.dns.searchDomains.join(", ")}
              onChange={(t) =>
                d({
                  searchDomains: t.target.value
                    .split(",")
                    .map((s) => s.trim())
                    .filter(Boolean),
                })
              }
              placeholder="vcf.local, corp.local"
              className="bp-input"
            />
            <p className="text-xs text-blueprint-text-dim mt-1">Comma-separated list</p>
          </div>
        </div>
      </div>
      <div className="bp-card p-6">
        <h2 className="bp-section-title flex items-center gap-2">
          <Q className="text-blueprint-cyan" size={24} />
          NTP Configuration
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[0, 1, 2].map((t) => (
            <div key={t}>
              <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">
                NTP Server {t + 1} {t === 0 && <span className="text-blueprint-amber">*</span>}
              </label>
              <N
                value={i.ntp.servers[t] || ""}
                onChange={(s) => {
                  const n = [...i.ntp.servers];
                  if (s) {
                    n[t] = s;
                  } else {
                    n.splice(t, 1);
                  }
                  u({
                    servers: n.filter(Boolean),
                  });
                }}
                suggestions={xe(i.ntp.servers)}
                placeholder={t === 0 ? "time.vmware.com" : "Optional"}
                filterSuggestions={false}
                onSuggestionSelected={(s) => S("ntpServers", s.value)}
              />
            </div>
          ))}
        </div>
        <p className="text-sm text-blueprint-text-dim mt-4">
          At least one NTP server is required. Up to three NTP servers are recommended for redundancy.
        </p>
      </div>
      {X(c.version ?? "") && (
        <div className="mt-6">
          <_Component7 design={c} />
        </div>
      )}
    </div>
  );
}
function _Component3({ label: a, description: o, segment: c, onChange: r, networkType: d }) {
  return (
    <div className="border border-blueprint-border rounded-lg p-5 bg-blueprint-bg-lighter">
      <div className="mb-4">
        <h3 className="font-semibold text-blueprint-white">{a}</h3>
        <p className="text-sm text-blueprint-text-dim">{o}</p>
      </div>
      <_Component5 segment={c} onChange={r} networkType={d} />
    </div>
  );
}
function _Component5({ segment: a, onChange: o, networkType: c = "vmNetwork" }) {
  var p;
  const r = (l) => {
    const i = {
      subnet: l,
    };
    const t = E(l);
    if (t && !a.gateway && !a.ipPoolStart && !a.ipPoolEnd) {
      i.gateway = t.gateway;
      i.ipPoolStart = t.start;
      i.ipPoolEnd = t.end;
    }
    if (!a.vlanId || a.vlanId === 0) {
      const s = F(l);
      if (s) {
        const n = parseInt(s.baseOctets.split(".")[2], 10);
        if (n > 0 && n <= 4094) {
          i.vlanId = n;
        }
      }
    }
    o(i);
  };
  const d = () => {
    const l = E(a.subnet);
    if (l) {
      o({
        gateway: l.gateway,
        ipPoolStart: l.start,
        ipPoolEnd: l.end,
      });
    }
  };
  const u =
    ((p = le[c]) == null
      ? undefined
      : p.map((l) => ({
          value: String(l),
          label: `VLAN ${l}`,
          category: "common",
        }))) || [];
  const x = (ie[c] || []).map((l) => ({
    value: l,
    label: l,
    category: "common",
  }));
  return (
    <div className={ae}>
      <div className={re}>
        <div>
          <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">VLAN ID</label>
          <N
            type="number"
            min={0}
            max={4094}
            value={String(a.vlanId)}
            onChange={(l) =>
              o({
                vlanId: parseInt(l) || 0,
              })
            }
            suggestions={u}
            onSuggestionSelected={(l) => S("vlans", parseInt(l.value))}
            filterSuggestions={false}
            className="w-full"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">Subnet (CIDR)</label>
          <N value={a.subnet} onChange={r} suggestions={x} placeholder="10.0.100.0/24" className="w-full" />
        </div>
        <div>
          <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">
            Gateway
            {a.subnet && !a.gateway && (
              <button
                type="button"
                onClick={d}
                className="ml-2 text-xs text-blueprint-cyan hover:text-blueprint-white"
                title="Auto-fill from subnet"
              >
                <V size={12} className="inline" />
              </button>
            )}
          </label>
          <input
            type="text"
            value={a.gateway}
            onChange={(l) =>
              o({
                gateway: l.target.value,
              })
            }
            placeholder="10.0.100.1"
            className="bp-input w-full"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">Pool Start</label>
          <input
            type="text"
            value={a.ipPoolStart}
            onChange={(l) =>
              o({
                ipPoolStart: l.target.value,
              })
            }
            placeholder="10.0.100.10"
            className="bp-input w-full"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">Pool End</label>
          <input
            type="text"
            value={a.ipPoolEnd}
            onChange={(l) =>
              o({
                ipPoolEnd: l.target.value,
              })
            }
            placeholder="10.0.100.254"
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
            value={a.mtu}
            onChange={(l) =>
              o({
                mtu: parseInt(l.target.value) || 1500,
              })
            }
            className="bp-input w-full"
          />
          <div className="flex flex-wrap gap-1 mt-1">
            {[1500, 1600, 9000].map((l) => (
              <button
                type="button"
                onClick={() =>
                  o({
                    mtu: l,
                  })
                }
                className={`px-2 py-0.5 text-xs rounded border transition-colors ${a.mtu === l ? "bg-blueprint-cyan/20 border-blueprint-cyan/50 text-blueprint-cyan" : "border-blueprint-border text-blueprint-text-dim hover:text-blueprint-white hover:border-blueprint-text-dim"}`}
                key={l}
              >
                {l}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
function D(a) {
  const o = R("dnsServers");
  const c = oe
    .filter((r) => r.value !== a)
    .map((r) => ({
      value: r.value,
      label: r.label,
      description: r.description,
      category: "common",
    }));
  return [...o.filter((r) => r.value !== a), ...c];
}
function xe(a) {
  const o = R("ntpServers");
  const c = ce
    .filter((r) => !a.includes(r.value))
    .map((r) => ({
      value: r.value,
      label: r.label,
      description: r.description,
      category: "common",
    }));
  return [...o.filter((r) => !a.includes(r.value)), ...c];
}
export { Ce as default };
