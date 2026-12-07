import { parseRackNames, rackNamesText, zoneRackPatch } from "../vcfx/racks.js";
import { j as e } from "../vendor/reactflow.js";
import {
  r as P,
  q as _Component,
  C as Z,
  $ as V,
  af as E,
  p as _Component2,
  ar as _Component3,
  N as U,
  aj as _Component4,
  aC as _Component6,
  T as _Component7,
  a9 as _Component8,
  z as _,
  x as _Component13,
  E as ge,
  e as _Component1,
  g as _Component10,
  a$ as je,
  W as Ne,
  ai as _Component12,
  d as _Component14,
} from "../vendor/icons.js";
import {
  a as R,
  L as _Component5,
  b as ye,
  f as we,
  h as ke,
  j as Ce,
  p as Se,
  $ as Ae,
  a0 as Te,
  a1 as Le,
  a2 as Me,
} from "../main.jsx";
import { F as Pe } from "./FlowCountLink.jsx";
import "../vendor/cjs-helpers.js";
import "../lib/getFirewallRules.jsx";
import "../lib/clusterStorage.jsx";
import "../lib/topologyModel.jsx";
const ze = [
  {
    value: "tiny",
    label: "Tiny",
    vcpu: 2,
    memoryGB: 8,
    storageGB: 15,
    description: "Up to 750 components",
  },
  {
    value: "medium",
    label: "Medium",
    vcpu: 2,
    memoryGB: 16,
    storageGB: 350,
    description: "Up to 21,000 components",
  },
  {
    value: "large",
    label: "Large",
    vcpu: 4,
    memoryGB: 32,
    storageGB: 350,
    description: "Up to 45,000 components",
  },
  {
    value: "extra-large",
    label: "Extra Large",
    vcpu: 8,
    memoryGB: 48,
    storageGB: 750,
    description: "Up to 100,000 components",
  },
];
function De({
  allClusters: t,
  onToggleClusterStretched: b,
  onUpdateClusterWitness: d,
  totalHostCount: w,
  unassignedCount: n,
}) {
  const [M, z] = P.useState(null);
  return (
    <e.Fragment>
      <div className="bg-blueprint-bg-card rounded-lg border border-blueprint-border p-4">
        <h4 className="text-sm font-semibold text-blueprint-white mb-3 flex items-center gap-2">
          <_Component size={16} className="text-purple-400" />
          Stretched Clusters
        </h4>
        <p className="text-xs text-blueprint-text-dim mb-3">
          Select which clusters should use stretched vSAN. Each stretched cluster has its own witness host — click to
          expand and configure.
        </p>
        <div className="space-y-2">
          {t.map((o) => {
            var v;
            var u;
            var p;
            var S;
            var h;
            var g;
            var s;
            const T = !o.storageType || o.storageType === "vsan-osa" || o.storageType === "vsan-esa";
            return (
              <div className="rounded-lg border border-blueprint-border overflow-hidden" key={o.id}>
                <div
                  className={`flex items-center justify-between px-3 py-2 cursor-pointer transition-colors ${o.stretchedEnabled ? "bg-purple-500/10" : "bg-blueprint-bg-hover"}`}
                  onClick={() => z(M === o.id ? null : o.id)}
                >
                  <div className="flex items-center gap-3">
                    {M === o.id ? (
                      <Z size={16} className="text-blueprint-text-dim" />
                    ) : (
                      <V size={16} className="text-blueprint-text-dim" />
                    )}
                    <div>
                      <span className="text-sm font-medium text-blueprint-white">{o.name}</span>
                      <span className="ml-2 text-xs text-blueprint-text-dim">
                        ({o.domainName} · {o.hostCount} hosts)
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-3">
                    {!T && (
                      <span className="text-xs px-2 py-0.5 rounded-sm bg-amber-500/20 text-amber-400">
                        {o.storageType === "nfs" ? "NFS" : "FC"} — cannot stretch
                      </span>
                    )}
                    {o.stretchedEnabled && T && (
                      <span className="text-xs px-2 py-0.5 rounded-sm bg-purple-500/20 text-purple-400">Stretched</span>
                    )}
                    <label
                      className={`relative inline-flex items-center ${T ? "cursor-pointer" : "cursor-not-allowed opacity-50"}`}
                      onClick={(a) => a.stopPropagation()}
                      title={T ? undefined : "Stretched clusters require vSAN storage"}
                    >
                      <input
                        type="checkbox"
                        checked={o.stretchedEnabled && T}
                        disabled={!T}
                        onChange={(a) => (b == null ? undefined : b(o.id, a.target.checked))}
                        className="sr-only peer"
                      />
                      <div className="w-9 h-5 bg-blueprint-border rounded-full peer peer-checked:bg-purple-500 peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all" />
                    </label>
                  </div>
                </div>
                {M === o.id && o.stretchedEnabled && (
                  <div className="px-4 py-3 border-t border-blueprint-border bg-blueprint-bg-card space-y-3">
                    <h5 className="text-xs font-semibold text-blueprint-text-secondary flex items-center gap-1.5">
                      Witness Host for {o.name}
                      <span title="Each stretched cluster requires its own witness host for quorum.">
                        <E size={13} className="text-blueprint-text-dim hover:text-blue-400 transition-colors" />
                      </span>
                    </h5>
                    <div className="grid grid-cols-3 gap-3">
                      <div>
                        <label className="block text-xs text-blueprint-text-dim mb-1">Hostname</label>
                        <input
                          type="text"
                          value={((v = o.witnessHost) == null ? undefined : v.hostname) || ""}
                          onChange={(a) =>
                            d == null
                              ? undefined
                              : d(o.id, {
                                  hostname: a.target.value,
                                })
                          }
                          placeholder={`${o.name.toLowerCase()}-witness`}
                          className="w-full px-2 py-1.5 bg-blueprint-bg-card border border-blueprint-border rounded-sm text-blueprint-white text-sm placeholder-blueprint-text-dim"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-blueprint-text-dim mb-1">IP Address</label>
                        <input
                          type="text"
                          value={((u = o.witnessHost) == null ? undefined : u.ipAddress) || ""}
                          onChange={(a) =>
                            d == null
                              ? undefined
                              : d(o.id, {
                                  ipAddress: a.target.value,
                                })
                          }
                          placeholder="10.0.x.x"
                          className="w-full px-2 py-1.5 bg-blueprint-bg-card border border-blueprint-border rounded-sm text-blueprint-white text-sm placeholder-blueprint-text-dim"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-blueprint-text-dim mb-1">Location</label>
                        <input
                          type="text"
                          value={((p = o.witnessHost) == null ? undefined : p.location) || ""}
                          onChange={(a) =>
                            d == null
                              ? undefined
                              : d(o.id, {
                                  location: a.target.value,
                                })
                          }
                          placeholder="Third Site"
                          className="w-full px-2 py-1.5 bg-blueprint-bg-card border border-blueprint-border rounded-sm text-blueprint-white text-sm placeholder-blueprint-text-dim"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs text-blueprint-text-dim mb-1">Form Factor</label>
                      <div className="grid grid-cols-4 gap-2">
                        {ze.map((a) => {
                          var l;
                          return (
                            <button
                              onClick={() =>
                                d == null
                                  ? undefined
                                  : d(o.id, {
                                      formFactor: a.value,
                                      vcpu: a.vcpu,
                                      memoryGB: a.memoryGB,
                                      storageGB: a.storageGB,
                                    })
                              }
                              className={`p-2 rounded border text-left text-xs transition-colors ${((l = o.witnessHost) == null ? undefined : l.formFactor) === a.value ? "border-purple-500 bg-purple-500/10 text-purple-400" : "border-blueprint-border hover:border-blueprint-text-dim text-blueprint-text-secondary"}`}
                              key={a.value}
                            >
                              <div className="font-medium">{a.label}</div>
                              <div className="text-blueprint-text-dim mt-0.5">
                                {a.vcpu}c/{a.memoryGB}GB
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="block text-xs text-blueprint-text-dim mb-1">Mgmt VLAN</label>
                        <input
                          type="number"
                          value={
                            ((h = (S = o.witnessHost) == null ? undefined : S.managementNetwork) == null
                              ? undefined
                              : h.vlanId) || 1600
                          }
                          onChange={(a) => {
                            var l;
                            var c;
                            var x;
                            var A;
                            var C;
                            if (d == null) {
                              return undefined;
                            } else {
                              return d(o.id, {
                                managementNetwork: {
                                  ...((l = o.witnessHost) == null ? undefined : l.managementNetwork),
                                  vlanId: parseInt(a.target.value) || 0,
                                  subnet:
                                    ((x = (c = o.witnessHost) == null ? undefined : c.managementNetwork) == null
                                      ? undefined
                                      : x.subnet) || "",
                                  gateway:
                                    ((C = (A = o.witnessHost) == null ? undefined : A.managementNetwork) == null
                                      ? undefined
                                      : C.gateway) || "",
                                },
                              });
                            }
                          }}
                          className="w-full px-2 py-1.5 bg-blueprint-bg-card border border-blueprint-border rounded-sm text-blueprint-white text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs text-blueprint-text-dim mb-1">Witness VLAN</label>
                        <input
                          type="number"
                          value={
                            ((s = (g = o.witnessHost) == null ? undefined : g.witnessTrafficNetwork) == null
                              ? undefined
                              : s.vlanId) || 1601
                          }
                          onChange={(a) => {
                            var l;
                            var c;
                            var x;
                            var A;
                            var C;
                            if (d == null) {
                              return undefined;
                            } else {
                              return d(o.id, {
                                witnessTrafficNetwork: {
                                  ...((l = o.witnessHost) == null ? undefined : l.witnessTrafficNetwork),
                                  vlanId: parseInt(a.target.value) || 0,
                                  subnet:
                                    ((x = (c = o.witnessHost) == null ? undefined : c.witnessTrafficNetwork) == null
                                      ? undefined
                                      : x.subnet) || "",
                                  gateway:
                                    ((C = (A = o.witnessHost) == null ? undefined : A.witnessTrafficNetwork) == null
                                      ? undefined
                                      : C.gateway) || "",
                                },
                              });
                            }
                          }}
                          className="w-full px-2 py-1.5 bg-blueprint-bg-card border border-blueprint-border rounded-sm text-blueprint-white text-sm"
                        />
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
      {n > 0 && (w ?? 0) > 0 && (
        <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-lg">
          <p className="text-sm text-amber-400">
            <strong>{n}</strong> of {w} hosts not assigned to a site. Assign hosts in the{" "}
            <strong>ESX Host Configuration</strong> table.
          </p>
        </div>
      )}
    </e.Fragment>
  );
}
const Ie = [
  {
    value: "tiny",
    label: "Tiny",
    vcpu: 2,
    memoryGB: 8,
    storageGB: 15,
    description: "Up to 750 components",
  },
  {
    value: "medium",
    label: "Medium",
    vcpu: 2,
    memoryGB: 16,
    storageGB: 350,
    description: "Up to 21,000 components",
  },
  {
    value: "large",
    label: "Large",
    vcpu: 4,
    memoryGB: 32,
    storageGB: 350,
    description: "Up to 45,000 components",
  },
  {
    value: "extra-large",
    label: "Extra Large",
    vcpu: 8,
    memoryGB: 48,
    storageGB: 750,
    description: "Up to 100,000 components",
  },
];
function Ge({ config: t, expanded: b, onToggle: d, isValid: w, onUpdateWitness: n, onFormFactorChange: M }) {
  var z;
  var o;
  var T;
  var v;
  var u;
  var p;
  var S;
  var h;
  var g;
  var s;
  var a;
  var l;
  var c;
  var x;
  var A;
  var C;
  return (
    <div className="bg-blueprint-bg-card rounded-lg border border-blueprint-border">
      <button onClick={d} className="w-full flex items-center justify-between p-4 text-left">
        <div className="flex items-center gap-3">
          {b ? (
            <Z className="text-blueprint-text-dim" size={20} />
          ) : (
            <V className="text-blueprint-text-dim" size={20} />
          )}
          <_Component2 className="text-purple-400" size={20} />
          <span className="font-medium text-blueprint-white">Witness Site (Site C)</span>
          <span title="The witness site hosts the witness appliance for vSAN stretched clusters. It resides at a third site and acts as a tiebreaker to maintain quorum during site failures.">
            <E size={15} className="text-blueprint-text-dim hover:text-blue-400 transition-colors" />
          </span>
        </div>
        <span
          className={`px-2 py-0.5 text-xs rounded ${w ? "bg-emerald-500/20 text-emerald-400" : "bg-amber-500/20 text-amber-400"}`}
        >
          {w ? "Configured" : "Required"}
        </span>
      </button>
      {b && (
        <div className="p-4 pt-0 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-blueprint-text-secondary mb-1">
                Site Name <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                value={((z = t.witnessHost) == null ? undefined : z.location) || ""}
                onChange={(f) =>
                  n({
                    location: f.target.value,
                  })
                }
                placeholder="Site C - Witness DC"
                className="w-full px-3 py-2 bg-blueprint-bg-card border border-blueprint-border rounded-lg text-blueprint-white placeholder-blueprint-text-dim focus:border-purple-400 focus:ring-1 focus:ring-purple-400 outline-hidden"
              />
            </div>
            <div>
              <label className="block text-sm text-blueprint-text-secondary mb-1">Location</label>
              <input
                type="text"
                value={((o = t.witnessHost) == null ? undefined : o.siteLocation) || ""}
                onChange={(f) =>
                  n({
                    siteLocation: f.target.value,
                  })
                }
                placeholder="e.g., Building C, Colo Facility"
                className="w-full px-3 py-2 bg-blueprint-bg-card border border-blueprint-border rounded-lg text-blueprint-white placeholder-blueprint-text-dim focus:border-purple-400 focus:ring-1 focus:ring-purple-400 outline-hidden"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-blueprint-text-secondary mb-1">
                Witness Hostname <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                value={((T = t.witnessHost) == null ? undefined : T.hostname) || ""}
                onChange={(f) =>
                  n({
                    hostname: f.target.value,
                  })
                }
                placeholder="vcf-witness-01"
                className="w-full px-3 py-2 bg-blueprint-bg-card border border-blueprint-border rounded-lg text-blueprint-white placeholder-blueprint-text-dim focus:border-purple-400 focus:ring-1 focus:ring-purple-400 outline-hidden"
              />
            </div>
            <div>
              <label className="block text-sm text-blueprint-text-secondary mb-1">
                IP Address <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                value={((v = t.witnessHost) == null ? undefined : v.ipAddress) || ""}
                onChange={(f) =>
                  n({
                    ipAddress: f.target.value,
                  })
                }
                placeholder="10.0.200.10"
                className="w-full px-3 py-2 bg-blueprint-bg-card border border-blueprint-border rounded-lg text-blueprint-white placeholder-blueprint-text-dim focus:border-purple-400 focus:ring-1 focus:ring-purple-400 outline-hidden"
              />
            </div>
          </div>
          <div>
            <label className="block text-sm text-blueprint-text-secondary mb-2">Form Factor</label>
            <div className="grid grid-cols-4 gap-3">
              {Ie.map((f) => {
                var k;
                return (
                  <button
                    onClick={() => M(f.value)}
                    className={`p-3 rounded-lg border text-left transition-colors ${((k = t.witnessHost) == null ? undefined : k.formFactor) === f.value ? "border-purple-500 bg-purple-500/10" : "border-blueprint-border hover:border-blueprint-text-dim"}`}
                    key={f.value}
                  >
                    <div className="font-medium text-blueprint-white text-sm">{f.label}</div>
                    <div className="text-xs text-blueprint-text-dim mt-1">
                      {f.vcpu} vCPU, {f.memoryGB}GB RAM
                    </div>
                    <div className="text-xs text-purple-400 mt-1">{f.description}</div>
                  </button>
                );
              })}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="space-y-3">
              <h5 className="text-sm font-medium text-blueprint-text-secondary">Management Network</h5>
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-xs text-blueprint-text-dim mb-1">VLAN</label>
                  <input
                    type="number"
                    value={
                      ((p = (u = t.witnessHost) == null ? undefined : u.managementNetwork) == null
                        ? undefined
                        : p.vlanId) || 1600
                    }
                    onChange={(f) => {
                      var k;
                      var r;
                      var i;
                      var m;
                      var j;
                      return n({
                        managementNetwork: {
                          ...((k = t.witnessHost) == null ? undefined : k.managementNetwork),
                          vlanId: parseInt(f.target.value) || 0,
                          subnet:
                            ((i = (r = t.witnessHost) == null ? undefined : r.managementNetwork) == null
                              ? undefined
                              : i.subnet) || "",
                          gateway:
                            ((j = (m = t.witnessHost) == null ? undefined : m.managementNetwork) == null
                              ? undefined
                              : j.gateway) || "",
                        },
                      });
                    }}
                    className="w-full px-2 py-1.5 bg-blueprint-bg-card border border-blueprint-border rounded-sm text-blueprint-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-blueprint-text-dim mb-1">Subnet</label>
                  <input
                    type="text"
                    value={
                      ((h = (S = t.witnessHost) == null ? undefined : S.managementNetwork) == null
                        ? undefined
                        : h.subnet) || ""
                    }
                    onChange={(f) => {
                      var k;
                      var r;
                      var i;
                      var m;
                      var j;
                      return n({
                        managementNetwork: {
                          ...((k = t.witnessHost) == null ? undefined : k.managementNetwork),
                          subnet: f.target.value,
                          vlanId:
                            ((i = (r = t.witnessHost) == null ? undefined : r.managementNetwork) == null
                              ? undefined
                              : i.vlanId) || 1600,
                          gateway:
                            ((j = (m = t.witnessHost) == null ? undefined : m.managementNetwork) == null
                              ? undefined
                              : j.gateway) || "",
                        },
                      });
                    }}
                    placeholder="10.0.200.0/24"
                    className="w-full px-2 py-1.5 bg-blueprint-bg-card border border-blueprint-border rounded-sm text-blueprint-white text-sm placeholder-blueprint-text-dim"
                  />
                </div>
                <div>
                  <label className="block text-xs text-blueprint-text-dim mb-1">Gateway</label>
                  <input
                    type="text"
                    value={
                      ((s = (g = t.witnessHost) == null ? undefined : g.managementNetwork) == null
                        ? undefined
                        : s.gateway) || ""
                    }
                    onChange={(f) => {
                      var k;
                      var r;
                      var i;
                      var m;
                      var j;
                      return n({
                        managementNetwork: {
                          ...((k = t.witnessHost) == null ? undefined : k.managementNetwork),
                          gateway: f.target.value,
                          vlanId:
                            ((i = (r = t.witnessHost) == null ? undefined : r.managementNetwork) == null
                              ? undefined
                              : i.vlanId) || 1600,
                          subnet:
                            ((j = (m = t.witnessHost) == null ? undefined : m.managementNetwork) == null
                              ? undefined
                              : j.subnet) || "",
                        },
                      });
                    }}
                    placeholder="10.0.200.1"
                    className="w-full px-2 py-1.5 bg-blueprint-bg-card border border-blueprint-border rounded-sm text-blueprint-white text-sm placeholder-blueprint-text-dim"
                  />
                </div>
              </div>
            </div>
            <div className="space-y-3">
              <h5 className="text-sm font-medium text-blueprint-text-secondary">Witness Traffic Network</h5>
              <div className="grid grid-cols-3 gap-2">
                <div>
                  <label className="block text-xs text-blueprint-text-dim mb-1">VLAN</label>
                  <input
                    type="number"
                    value={
                      ((l = (a = t.witnessHost) == null ? undefined : a.witnessTrafficNetwork) == null
                        ? undefined
                        : l.vlanId) || 1601
                    }
                    onChange={(f) => {
                      var k;
                      var r;
                      var i;
                      var m;
                      var j;
                      return n({
                        witnessTrafficNetwork: {
                          ...((k = t.witnessHost) == null ? undefined : k.witnessTrafficNetwork),
                          vlanId: parseInt(f.target.value) || 0,
                          subnet:
                            ((i = (r = t.witnessHost) == null ? undefined : r.witnessTrafficNetwork) == null
                              ? undefined
                              : i.subnet) || "",
                          gateway:
                            ((j = (m = t.witnessHost) == null ? undefined : m.witnessTrafficNetwork) == null
                              ? undefined
                              : j.gateway) || "",
                        },
                      });
                    }}
                    className="w-full px-2 py-1.5 bg-blueprint-bg-card border border-blueprint-border rounded-sm text-blueprint-white text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-blueprint-text-dim mb-1">Subnet</label>
                  <input
                    type="text"
                    value={
                      ((x = (c = t.witnessHost) == null ? undefined : c.witnessTrafficNetwork) == null
                        ? undefined
                        : x.subnet) || ""
                    }
                    onChange={(f) => {
                      var k;
                      var r;
                      var i;
                      var m;
                      var j;
                      return n({
                        witnessTrafficNetwork: {
                          ...((k = t.witnessHost) == null ? undefined : k.witnessTrafficNetwork),
                          subnet: f.target.value,
                          vlanId:
                            ((i = (r = t.witnessHost) == null ? undefined : r.witnessTrafficNetwork) == null
                              ? undefined
                              : i.vlanId) || 1601,
                          gateway:
                            ((j = (m = t.witnessHost) == null ? undefined : m.witnessTrafficNetwork) == null
                              ? undefined
                              : j.gateway) || "",
                        },
                      });
                    }}
                    placeholder="10.0.201.0/24"
                    className="w-full px-2 py-1.5 bg-blueprint-bg-card border border-blueprint-border rounded-sm text-blueprint-white text-sm placeholder-blueprint-text-dim"
                  />
                </div>
                <div>
                  <label className="block text-xs text-blueprint-text-dim mb-1">Gateway</label>
                  <input
                    type="text"
                    value={
                      ((C = (A = t.witnessHost) == null ? undefined : A.witnessTrafficNetwork) == null
                        ? undefined
                        : C.gateway) || ""
                    }
                    onChange={(f) => {
                      var k;
                      var r;
                      var i;
                      var m;
                      var j;
                      return n({
                        witnessTrafficNetwork: {
                          ...((k = t.witnessHost) == null ? undefined : k.witnessTrafficNetwork),
                          gateway: f.target.value,
                          vlanId:
                            ((i = (r = t.witnessHost) == null ? undefined : r.witnessTrafficNetwork) == null
                              ? undefined
                              : i.vlanId) || 1601,
                          subnet:
                            ((j = (m = t.witnessHost) == null ? undefined : m.witnessTrafficNetwork) == null
                              ? undefined
                              : j.subnet) || "",
                        },
                      });
                    }}
                    placeholder="10.0.201.1"
                    className="w-full px-2 py-1.5 bg-blueprint-bg-card border border-blueprint-border rounded-sm text-blueprint-white text-sm placeholder-blueprint-text-dim"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
const He = {
  preferred: {
    label: "Preferred Site (Site A)",
    iconColor: "text-emerald-400",
    focusColor: "focus:border-emerald-400 focus:ring-emerald-400",
    badgeColor: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30",
    countBorderColor: "border-emerald-500/30",
    countTextColor: "text-emerald-400",
    placeholder: {
      name: "Site A - Primary DC",
      location: "e.g., Building A, Floor 2",
      hostGroup: "site-a-hosts",
      faultDomain: "fd-site-a",
    },
  },
  secondary: {
    label: "Secondary Site (Site B)",
    iconColor: "text-blue-400",
    focusColor: "focus:border-blue-400 focus:ring-blue-400",
    badgeColor: "bg-blue-500/10 text-blue-400 border-blue-500/30",
    countBorderColor: "border-blue-500/30",
    countTextColor: "text-blue-400",
    placeholder: {
      name: "Site B - DR DC",
      location: "e.g., Building B, Floor 1",
      hostGroup: "site-b-hosts",
      faultDomain: "fd-site-b",
    },
  },
};
function _Component9({
  variant: t,
  site: b,
  onUpdate: d,
  expanded: w,
  onToggle: n,
  isValid: M,
  hosts: z,
  hasAssignedHosts: o,
  assignedCount: T,
}) {
  const v = He[t];
  const u = P.useMemo(() => z.filter((p) => p.siteId === t), [z, t]);
  return (
    <div className="bg-blueprint-bg-card rounded-lg border border-blueprint-border">
      <button onClick={n} className="w-full flex items-center justify-between p-4 text-left">
        <div className="flex items-center gap-3">
          {w ? (
            <Z className="text-blueprint-text-dim" size={20} />
          ) : (
            <V className="text-blueprint-text-dim" size={20} />
          )}
          <_Component2 className={v.iconColor} size={20} />
          <span className="font-medium text-blueprint-white">{v.label}</span>
        </div>
        <span
          className={`px-2 py-0.5 text-xs rounded ${M ? "bg-emerald-500/20 text-emerald-400" : "bg-amber-500/20 text-amber-400"}`}
        >
          {M ? "Configured" : "Required"}
        </span>
      </button>
      {w && (
        <div className="p-4 pt-0 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-blueprint-text-secondary mb-1">
                Site Name <span className="text-red-400">*</span>
              </label>
              <input
                type="text"
                value={(b == null ? undefined : b.name) || ""}
                onChange={(p) =>
                  d({
                    name: p.target.value,
                  })
                }
                placeholder={v.placeholder.name}
                className={`w-full px-3 py-2 bg-blueprint-bg-card border border-blueprint-border rounded-lg text-blueprint-white placeholder-blueprint-text-dim ${v.focusColor} outline-hidden`}
              />
            </div>
            <div>
              <label className="block text-sm text-blueprint-text-secondary mb-1">Location</label>
              <input
                type="text"
                value={(b == null ? undefined : b.location) || ""}
                onChange={(p) =>
                  d({
                    location: p.target.value,
                  })
                }
                placeholder={v.placeholder.location}
                className={`w-full px-3 py-2 bg-blueprint-bg-card border border-blueprint-border rounded-lg text-blueprint-white placeholder-blueprint-text-dim ${v.focusColor} outline-hidden`}
              />
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm text-blueprint-text-secondary mb-1">Host Group Name</label>
              <input
                type="text"
                value={(b == null ? undefined : b.hostGroup) || ""}
                onChange={(p) =>
                  d({
                    hostGroup: p.target.value,
                  })
                }
                placeholder={v.placeholder.hostGroup}
                className={`w-full px-3 py-2 bg-blueprint-bg-card border border-blueprint-border rounded-lg text-blueprint-white placeholder-blueprint-text-dim ${v.focusColor} outline-hidden`}
              />
            </div>
            <div>
              <label className="block text-sm text-blueprint-text-secondary mb-1">Fault Domain Name</label>
              <input
                type="text"
                value={(b == null ? undefined : b.faultDomainName) || ""}
                onChange={(p) =>
                  d({
                    faultDomainName: p.target.value,
                  })
                }
                placeholder={v.placeholder.faultDomain}
                className={`w-full px-3 py-2 bg-blueprint-bg-card border border-blueprint-border rounded-lg text-blueprint-white placeholder-blueprint-text-dim ${v.focusColor} outline-hidden`}
              />
              <p className="text-xs text-blueprint-text-dim mt-1">Syncs to Fault Domains section</p>
            </div>
            <div>
              <label className="block text-sm text-blueprint-text-secondary mb-1">
                Host Count <span className="text-red-400">*</span>
              </label>
              {o ? (
                <div
                  className={`w-full px-3 py-2 bg-blueprint-bg-hover border ${v.countBorderColor} rounded-lg ${v.countTextColor} font-medium`}
                >
                  {T} <span className="text-xs text-blueprint-text-dim font-normal">(from ESX host assignments)</span>
                </div>
              ) : (
                <input
                  type="number"
                  min={3}
                  value={(b == null ? undefined : b.hostCount) || 4}
                  onChange={(p) =>
                    d({
                      hostCount: Math.max(3, parseInt(p.target.value) || 3),
                    })
                  }
                  className={`w-full px-3 py-2 bg-blueprint-bg-card border border-blueprint-border rounded-lg text-blueprint-white ${v.focusColor} outline-hidden`}
                />
              )}
            </div>
          </div>
          {u.length > 0 && (
            <div className="mt-3 pt-3 border-t border-blueprint-border/50">
              <h5 className="text-xs font-medium text-blueprint-text-dim mb-2">Assigned Hosts ({u.length})</h5>
              <div className="flex flex-wrap gap-2">
                {u.map((p) => (
                  <span className={`px-2 py-0.5 text-xs ${v.badgeColor} border rounded-sm`} key={p.id}>
                    {p.hostname || p.ipAddress || "Unnamed"}
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
function Fe({ policy: t, onUpdate: b, expanded: d, onToggle: w }) {
  return (
    <div className="bg-blueprint-bg-card rounded-lg border border-blueprint-border">
      <button onClick={w} className="w-full flex items-center justify-between p-4 text-left">
        <div className="flex items-center gap-3">
          {d ? (
            <Z className="text-blueprint-text-dim" size={20} />
          ) : (
            <V className="text-blueprint-text-dim" size={20} />
          )}
          <_Component3 className="text-amber-400" size={20} />
          <span className="font-medium text-blueprint-white">Stretched Storage Policy</span>
        </div>
      </button>
      {d && (
        <div className="p-4 pt-0 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-blueprint-text-secondary mb-1">Policy Name</label>
              <input
                type="text"
                value={(t == null ? undefined : t.name) || ""}
                onChange={(n) =>
                  b({
                    name: n.target.value,
                  })
                }
                placeholder="vSAN-Stretched-FTT1"
                className="w-full px-3 py-2 bg-blueprint-bg-card border border-blueprint-border rounded-lg text-blueprint-white placeholder-blueprint-text-dim focus:border-amber-400 focus:ring-1 focus:ring-amber-400 outline-hidden"
              />
            </div>
            <div>
              <label className="block text-sm text-blueprint-text-secondary mb-1">Site Affinity</label>
              <select
                value={(t == null ? undefined : t.siteAffinity) || "none"}
                onChange={(n) =>
                  b({
                    siteAffinity: n.target.value,
                  })
                }
                className="w-full px-3 py-2 bg-blueprint-bg-card border border-blueprint-border rounded-lg text-blueprint-white focus:border-amber-400 focus:ring-1 focus:ring-amber-400 outline-hidden"
              >
                <option value="none">None (Spread across sites)</option>
                <option value="preferred">Preferred Site</option>
                <option value="secondary">Secondary Site</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-4">
            <div>
              <label className="block text-sm text-blueprint-text-secondary mb-1">Primary FTT (PFTT)</label>
              <div className="px-3 py-2 bg-blueprint-bg border border-blueprint-border rounded-lg text-blueprint-white">
                1 (Fixed for stretched)
              </div>
              <p className="text-xs text-blueprint-text-dim mt-1">Failures to tolerate across sites</p>
            </div>
            <div>
              <label className="block text-sm text-blueprint-text-secondary mb-1">Secondary FTT (SFTT)</label>
              <select
                value={(t == null ? undefined : t.sftt) ?? 1}
                onChange={(n) =>
                  b({
                    sftt: parseInt(n.target.value),
                  })
                }
                className="w-full px-3 py-2 bg-blueprint-bg-card border border-blueprint-border rounded-lg text-blueprint-white focus:border-amber-400 focus:ring-1 focus:ring-amber-400 outline-hidden"
              >
                <option value={0}>0 (No local protection)</option>
                <option value={1}>1 (RAID-1 within site)</option>
                <option value={2}>2 (RAID-6 within site)</option>
              </select>
              <p className="text-xs text-blueprint-text-dim mt-1">Failures to tolerate within each site</p>
            </div>
            <div>
              <label className="block text-sm text-blueprint-text-secondary mb-1">Object Space Reservation</label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={(t == null ? undefined : t.objectSpaceReservation) ?? 0}
                  onChange={(n) =>
                    b({
                      objectSpaceReservation: parseInt(n.target.value) || 0,
                    })
                  }
                  className="w-full px-3 py-2 bg-blueprint-bg-card border border-blueprint-border rounded-lg text-blueprint-white focus:border-amber-400 focus:ring-1 focus:ring-amber-400 outline-hidden"
                />
                <span className="text-blueprint-text-dim">%</span>
              </div>
              <p className="text-xs text-blueprint-text-dim mt-1">Thick provisioning %</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={(t == null ? undefined : t.forceProvisioning) ?? false}
                onChange={(n) =>
                  b({
                    forceProvisioning: n.target.checked,
                  })
                }
                className="sr-only peer"
              />
              <div className="w-9 h-5 bg-blueprint-border rounded-full peer peer-checked:bg-amber-500 peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:rounded-full after:h-4 after:w-4 after:transition-all" />
            </label>
            <div>
              <span className="text-sm text-blueprint-white">Force Provisioning</span>
              <p className="text-xs text-blueprint-text-dim">
                Allow VM provisioning even if policy cannot be fully satisfied
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
const xe = [
  {
    mtu: 1500,
    label: "1500 (Standard)",
  },
  {
    mtu: 9000,
    label: "9000 (Jumbo Frames)",
  },
];
const Re = xe.map((t) => t.mtu);
function Be({ config: t, onUpdateConfig: b, expanded: d, onToggle: w, isValid: n }) {
  var M;
  var z;
  var o;
  var T;
  var v;
  var u;
  var p;
  var S;
  return (
    <div className="bg-blueprint-bg-card rounded-lg border border-blueprint-border">
      <button onClick={w} className="w-full flex items-center justify-between p-4 text-left">
        <div className="flex items-center gap-3">
          {d ? (
            <Z className="text-blueprint-text-dim" size={20} />
          ) : (
            <V className="text-blueprint-text-dim" size={20} />
          )}
          <U className="text-cyan-400" size={20} />
          <span className="font-medium text-blueprint-white">Network Requirements</span>
        </div>
        <span
          className={`px-2 py-0.5 text-xs rounded ${n ? "bg-emerald-500/20 text-emerald-400" : "bg-amber-500/20 text-amber-400"}`}
        >
          {n ? "Within limits" : "Check latency"}
        </span>
      </button>
      {d && (
        <div className="p-4 pt-0 space-y-4">
          <div className="p-3 bg-blue-500/10 border border-blue-500/30 rounded-lg">
            <div className="flex gap-2">
              <E className="text-blue-400 shrink-0 mt-0.5" size={16} />
              <p className="text-sm text-blue-300">
                {
                  "VMware requires <5ms RTT between data sites and <200ms RTT to witness for optimal stretched cluster performance."
                }
              </p>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-blueprint-text-secondary mb-1">Data Sites Latency (RTT)</label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  step="0.1"
                  min={0}
                  max={10}
                  value={((M = t.networkLatency) == null ? undefined : M.maxDataSiteLatencyMs) ?? 5}
                  onChange={(h) => {
                    var g;
                    var s;
                    var a;
                    return b({
                      networkLatency: {
                        ...t.networkLatency,
                        maxDataSiteLatencyMs: parseFloat(h.target.value) || 0,
                        maxWitnessLatencyMs:
                          ((g = t.networkLatency) == null ? undefined : g.maxWitnessLatencyMs) ?? 200,
                        minBandwidthGbps: ((s = t.networkLatency) == null ? undefined : s.minBandwidthGbps) ?? 10,
                        recommendedMTU: ((a = t.networkLatency) == null ? undefined : a.recommendedMTU) ?? 9000,
                      },
                    });
                  }}
                  className={`w-full px-3 py-2 bg-blueprint-bg-card border rounded-lg text-blueprint-white focus:ring-1 outline-hidden ${(((z = t.networkLatency) == null ? undefined : z.maxDataSiteLatencyMs) ?? 5) > 5 ? "border-red-500 focus:border-red-500 focus:ring-red-500" : "border-blueprint-border focus:border-cyan-400 focus:ring-cyan-400"}`}
                />
                <span className="text-blueprint-text-dim">ms</span>
              </div>
              {(((o = t.networkLatency) == null ? undefined : o.maxDataSiteLatencyMs) ?? 5) > 5 && (
                <p className="text-xs text-red-400 mt-1">Warning: Latency exceeds VMware recommendation of 5ms</p>
              )}
            </div>
            <div>
              <label className="block text-sm text-blueprint-text-secondary mb-1">Witness Latency (RTT)</label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min={0}
                  max={500}
                  value={((T = t.networkLatency) == null ? undefined : T.maxWitnessLatencyMs) ?? 200}
                  onChange={(h) => {
                    var g;
                    var s;
                    var a;
                    return b({
                      networkLatency: {
                        ...t.networkLatency,
                        maxWitnessLatencyMs: parseInt(h.target.value) || 0,
                        maxDataSiteLatencyMs:
                          ((g = t.networkLatency) == null ? undefined : g.maxDataSiteLatencyMs) ?? 5,
                        minBandwidthGbps: ((s = t.networkLatency) == null ? undefined : s.minBandwidthGbps) ?? 10,
                        recommendedMTU: ((a = t.networkLatency) == null ? undefined : a.recommendedMTU) ?? 9000,
                      },
                    });
                  }}
                  className={`w-full px-3 py-2 bg-blueprint-bg-card border rounded-lg text-blueprint-white focus:ring-1 outline-hidden ${(((v = t.networkLatency) == null ? undefined : v.maxWitnessLatencyMs) ?? 200) > 200 ? "border-red-500 focus:border-red-500 focus:ring-red-500" : "border-blueprint-border focus:border-cyan-400 focus:ring-cyan-400"}`}
                />
                <span className="text-blueprint-text-dim">ms</span>
              </div>
              {(((u = t.networkLatency) == null ? undefined : u.maxWitnessLatencyMs) ?? 200) > 200 && (
                <p className="text-xs text-red-400 mt-1">Warning: Latency exceeds VMware recommendation of 200ms</p>
              )}
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm text-blueprint-text-secondary mb-1">Minimum Bandwidth</label>
              <div className="flex items-center gap-2">
                <input
                  type="number"
                  min={1}
                  value={((p = t.networkLatency) == null ? undefined : p.minBandwidthGbps) ?? 10}
                  onChange={(h) => {
                    var g;
                    var s;
                    var a;
                    return b({
                      networkLatency: {
                        ...t.networkLatency,
                        minBandwidthGbps: parseInt(h.target.value) || 1,
                        maxDataSiteLatencyMs:
                          ((g = t.networkLatency) == null ? undefined : g.maxDataSiteLatencyMs) ?? 5,
                        maxWitnessLatencyMs:
                          ((s = t.networkLatency) == null ? undefined : s.maxWitnessLatencyMs) ?? 200,
                        recommendedMTU: ((a = t.networkLatency) == null ? undefined : a.recommendedMTU) ?? 9000,
                      },
                    });
                  }}
                  className="w-full px-3 py-2 bg-blueprint-bg-card border border-blueprint-border rounded-lg text-blueprint-white focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 outline-hidden"
                />
                <span className="text-blueprint-text-dim">Gbps</span>
              </div>
            </div>
            <div>
              <label className="block text-sm text-blueprint-text-secondary mb-1">Recommended MTU</label>
              <select
                value={((S = t.networkLatency) == null ? undefined : S.recommendedMTU) ?? 9000}
                onChange={(h) => {
                  var g;
                  var s;
                  var a;
                  return b({
                    networkLatency: {
                      ...t.networkLatency,
                      recommendedMTU: parseInt(h.target.value),
                      maxDataSiteLatencyMs: ((g = t.networkLatency) == null ? undefined : g.maxDataSiteLatencyMs) ?? 5,
                      maxWitnessLatencyMs: ((s = t.networkLatency) == null ? undefined : s.maxWitnessLatencyMs) ?? 200,
                      minBandwidthGbps: ((a = t.networkLatency) == null ? undefined : a.minBandwidthGbps) ?? 10,
                    },
                  });
                }}
                className="w-full px-3 py-2 bg-blueprint-bg-card border border-blueprint-border rounded-lg text-blueprint-white focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 outline-hidden"
              >
                {(() => {
                  var g;
                  const h = ((g = t.networkLatency) == null ? undefined : g.recommendedMTU) ?? 9000;
                  if (Number.isFinite(h) && !Re.includes(h)) {
                    return <option value={h}>{h} (imported)</option>;
                  } else {
                    return null;
                  }
                })()}
                {xe.map(({ mtu: h, label: g }) => (
                  <option value={h} key={h}>
                    {g}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
const Ee = [
  {
    label: "Stretching vSAN Clusters (VCF 9.1)",
    url: "https://techdocs.broadcom.com/us/en/vmware-cis/vcf/vcf-9-0-and-later/9-1/building-your-private-cloud-infrastructure/stretching-clusters.html",
  },
  {
    label: "Deploy and Configure vSAN Witness Host (VCF 9.1)",
    url: "https://techdocs.broadcom.com/us/en/vmware-cis/vcf/vcf-9-0-and-later/9-1/building-your-private-cloud-infrastructure/stretching-clusters/deploy-vsan-witness-host.html",
  },
  {
    label: "vSAN Stretched Clusters Network Design (VCF 9.1)",
    url: "https://techdocs.broadcom.com/us/en/vmware-cis/vcf/vcf-9-0-and-later/9-1/vsan-deployment-administration-and-monitoring/vsan-planning-and-deployment/working-with-virtual-san-stretched-cluster/introduction-to-stretched-clusters/vsan-stretched-clusters-networking-design.html",
  },
];
function $e({ design: t }) {
  const b = R((w) => w.design);
  const d = t ?? b;
  return (
    <div
      data-testid="witness-requirements-91-panel"
      className="p-4 bg-indigo-500/10 border border-indigo-500/30 rounded-lg"
    >
      <div className="flex items-center gap-2 mb-3">
        <_Component4 className="text-indigo-400" size={20} />
        <h4 className="font-semibold text-indigo-400">Witness Site Requirements (VCF 9.1)</h4>
      </div>
      <div className="space-y-3 text-sm text-blueprint-text-secondary">
        <div>
          <p className="font-medium text-blueprint-white mb-1">Third-site independence</p>
          <ul className="list-disc list-inside space-y-1 text-blueprint-text-dim">
            <li>
              The witness host is deployed in a vSAN witness zone that must be different from the location of both
              availability zones.
            </li>
            <li>Deploy the witness as an appliance rather than a dedicated physical ESX host.</li>
          </ul>
        </div>
        <div>
          <p className="font-medium text-blueprint-white mb-1">Witness appliance pairing</p>
          <ul className="list-disc list-inside space-y-1 text-blueprint-text-dim">
            <li>The witness appliance must run the same version of ESX as the ESX hosts in the stretched cluster.</li>
            <li>
              vSAN ESA clusters require a vSAN ESA witness appliance; vSAN OSA clusters require a vSAN OSA witness
              appliance.
            </li>
            <li>vSAN compute clusters do not require a witness host.</li>
          </ul>
        </div>
        <div>
          <p className="font-medium text-blueprint-white mb-1">Network paths across the three sites</p>
          <ul className="list-disc list-inside space-y-1 text-blueprint-text-dim">
            <li>
              Management network: connectivity across all three sites, using a Layer 2 stretched network or a Layer 3
              network.
            </li>
            <li>
              vSAN network: connectivity across all three sites with independent routing and connectivity between the
              data sites and the witness host — Layer 2 or Layer 3 between the two data sites, Layer 3 between the data
              sites and the witness host.
            </li>
            <li>VM network: connectivity between the data sites, but not the witness host.</li>
            <li>vSAN over RDMA is not supported on vSAN stretched clusters.</li>
          </ul>
        </div>
        <div>
          <p className="font-medium text-blueprint-white mb-1">Cluster preconditions</p>
          <ul className="list-disc list-inside space-y-1 text-blueprint-text-dim">
            <li>Both availability zones must contain an equal number of hosts.</li>
            <li>
              The default management domain vSphere cluster must be stretched before a workload domain cluster can be
              stretched.
            </li>
            <li>
              A cluster cannot be stretched if it shares a vSAN storage policy with other clusters, contains DPU-backed
              hosts, has hosts from different subnets or networks (L3), or has Global Deduplication enabled (vSAN ESA /
              vSAN Max).
            </li>
          </ul>
        </div>
        <p className="text-blueprint-text-dim">
          Witness traffic flows (vSAN RDT, CMMDS, and related port rows) are included automatically in the{" "}
          <_Component5 to="/network" className="text-blueprint-cyan hover:underline">
            Firewall Requirements
          </_Component5>{" "}
          section on the Network page while a stretched cluster is enabled.
        </p>
        <div className="pt-1">
          <Pe design={d} tag="stretched-witness" feature="stretched clustering" />
        </div>
      </div>
      <div className="mt-3 pt-3 border-t border-indigo-500/20 flex flex-wrap gap-x-4 gap-y-1">
        {Ee.map((w) => (
          <a
            href={w.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 text-xs text-blueprint-text-dim hover:text-blueprint-cyan"
            key={w.url}
          >
            <_Component6 size={12} />
            {w.label}
          </a>
        ))}
      </div>
    </div>
  );
}
const Ze = [
  {
    value: "tiny",
    label: "Tiny",
    vcpu: 2,
    memoryGB: 8,
    storageGB: 15,
    description: "Up to 750 components",
  },
  {
    value: "medium",
    label: "Medium",
    vcpu: 2,
    memoryGB: 16,
    storageGB: 350,
    description: "Up to 21,000 components",
  },
  {
    value: "large",
    label: "Large",
    vcpu: 4,
    memoryGB: 32,
    storageGB: 350,
    description: "Up to 45,000 components",
  },
  {
    value: "extra-large",
    label: "Extra Large",
    vcpu: 8,
    memoryGB: 48,
    storageGB: 750,
    description: "Up to 100,000 components",
  },
];
function Ve({
  config: t,
  onUpdate: b,
  managementSubnet: d,
  totalHostCount: w,
  hosts: n = [],
  allClusters: M = [],
  onToggleClusterStretched: z,
  onUpdateClusterWitness: o,
  version: T,
}) {
  var F;
  var q;
  var X;
  var W;
  var K;
  var J;
  var N;
  const v = P.useMemo(() => n.filter((y) => y.siteId === "preferred"), [n]);
  const u = P.useMemo(() => n.filter((y) => y.siteId === "secondary"), [n]);
  const p = v.length;
  const S = u.length;
  const h = p > 0 || S > 0;
  const g = h ? p : ((F = t.preferredSite) == null ? undefined : F.hostCount) || 0;
  const s = h ? S : ((q = t.secondarySite) == null ? undefined : q.hostCount) || 0;
  const a = Math.max(0, (w || 0) - g - s);
  const l =
    (M == null
      ? undefined
      : M.some((y) => {
          var I;
          var B;
          return (
            y.stretchedEnabled &&
            ((I = y.witnessHost) == null ? undefined : I.hostname) &&
            ((B = y.witnessHost) == null ? undefined : B.ipAddress)
          );
        })) ?? false;
  const [c, x] = P.useState({
    witness: !l,
    preferred: false,
    secondary: false,
    storage: false,
    network: false,
  });
  const A = (y) => {
    x((I) => ({
      ...I,
      [y]: !I[y],
    }));
  };
  const C = (y) => {
    b({
      ...t,
      ...y,
    });
  };
  const f = (y) => {
    b({
      ...t,
      witnessHost: {
        ...t.witnessHost,
        ...y,
      },
    });
  };
  const k = (y) => {
    b({
      ...t,
      preferredSite: {
        ...t.preferredSite,
        ...y,
      },
    });
  };
  const r = (y) => {
    b({
      ...t,
      secondarySite: {
        ...t.secondarySite,
        ...y,
      },
    });
  };
  const i = (y) => {
    b({
      ...t,
      stretchedStoragePolicy: {
        ...t.stretchedStoragePolicy,
        ...y,
      },
    });
  };
  const m = (y) => {
    const I = Ze.find((B) => B.value === y);
    if (I) {
      f({
        formFactor: y,
        vcpu: I.vcpu,
        memoryGB: I.memoryGB,
        storageGB: I.storageGB,
      });
    }
  };
  const j =
    ((X = t.witnessHost) == null ? undefined : X.ipAddress) && ((W = t.witnessHost) == null ? undefined : W.hostname);
  const L = ((K = t.preferredSite) == null ? undefined : K.name) && g >= 1;
  const D = ((J = t.secondarySite) == null ? undefined : J.name) && s >= 1;
  const G = ((N = t.networkLatency) == null ? undefined : N.maxDataSiteLatencyMs) <= 5;
  const $ = g + s >= 6;
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between p-4 bg-blueprint-bg-card rounded-lg border border-blueprint-border">
        <div className="flex items-center gap-3">
          <_Component3 className="text-purple-400" size={24} />
          <div>
            <h3 className="font-semibold text-blueprint-white">Stretched vSAN Cluster</h3>
            <p className="text-sm text-blueprint-text-dim">
              Enable stretched cluster across two sites with witness host
            </p>
          </div>
        </div>
        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            checked={t.enabled}
            onChange={(y) =>
              C({
                enabled: y.target.checked,
              })
            }
            className="sr-only peer"
          />
          <div className="w-11 h-6 bg-blueprint-border rounded-full peer peer-checked:bg-purple-500 peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all" />
        </label>
      </div>
      {t.enabled && M.length > 0 && (
        <De
          allClusters={M}
          onToggleClusterStretched={z}
          onUpdateClusterWitness={o}
          totalHostCount={w}
          unassignedCount={a}
        />
      )}
      {t.enabled && !$ && (
        <div className="p-4 bg-amber-500/10 border border-amber-500/30 rounded-lg">
          <div className="flex gap-2">
            <_Component7 className="text-amber-400 shrink-0 mt-0.5" size={16} />
            <div>
              <p className="text-sm font-medium text-amber-400">Insufficient hosts for stretched cluster</p>
              <p className="text-xs text-amber-300 mt-1">
                Stretched vSAN clusters require a minimum of 3 hosts per site (6 total). Current total: {g + s} hosts.
              </p>
            </div>
          </div>
        </div>
      )}
      {t.enabled && h && a > 0 && (
        <div className="p-3 bg-amber-500/10 rounded-lg border border-amber-500/30">
          <div className="flex items-start gap-2">
            <_Component7 className="text-amber-400 shrink-0 mt-0.5" size={16} />
            <p className="text-sm text-amber-300">
              <strong>{a}</strong> of {w} hosts not assigned to a site. Assign hosts in the{" "}
              <strong>ESX Host Configuration</strong> table.
            </p>
          </div>
        </div>
      )}
      {t.enabled && ye(T ?? "") && <$e />}
      {t.enabled && (
        <e.Fragment>
          <div className="grid grid-cols-4 gap-3">
            {[
              {
                label: "Witness Host",
                valid: j,
              },
              {
                label: "Preferred Site",
                valid: L,
              },
              {
                label: "Secondary Site",
                valid: D,
              },
              {
                label: "Network Latency",
                valid: G,
              },
            ].map(({ label: y, valid: I }) => (
              <div
                className={`flex items-center gap-2 p-2 rounded-lg border ${I ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400" : "bg-amber-500/10 border-amber-500/30 text-amber-400"}`}
                key={y}
              >
                {I ? <_Component8 size={16} /> : <_Component7 size={16} />}
                <span className="text-sm font-medium">{y}</span>
              </div>
            ))}
          </div>
          {n.filter((y) => !y.siteId).length > 0 && n.length > 0 && (
            <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-lg">
              <p className="text-sm text-amber-400">
                <strong>{n.filter((y) => !y.siteId).length}</strong> of {n.length} hosts not yet assigned to a site.
                Assign hosts in the ESX Host Configuration table on the Management VMs page.
              </p>
            </div>
          )}
          <_Component9
            variant="preferred"
            site={t.preferredSite}
            onUpdate={k}
            expanded={c.preferred}
            onToggle={() => A("preferred")}
            isValid={!!L}
            hosts={n}
            hasAssignedHosts={h}
            assignedCount={p}
          />
          <_Component9
            variant="secondary"
            site={t.secondarySite}
            onUpdate={r}
            expanded={c.secondary}
            onToggle={() => A("secondary")}
            isValid={!!D}
            hosts={n}
            hasAssignedHosts={h}
            assignedCount={S}
          />
          <Ge
            config={t}
            expanded={c.witness}
            onToggle={() => A("witness")}
            isValid={!!j}
            onUpdateWitness={f}
            onFormFactorChange={m}
          />
          <Fe policy={t.stretchedStoragePolicy} onUpdate={i} expanded={c.storage} onToggle={() => A("storage")} />
          <Be config={t} onUpdateConfig={C} expanded={c.network} onToggle={() => A("network")} isValid={!!G} />
        </e.Fragment>
      )}
    </div>
  );
}
const _e = [
  {
    value: "room-level",
    label: "Room Level",
    icon: _Component13,
    description: "Zones based on server room boundaries",
    color: "purple",
  },
  {
    value: "datacenter-level",
    label: "Datacenter Level",
    icon: _,
    description: "Zones based on different datacenters",
    color: "emerald",
  },
  {
    value: "geographic",
    label: "Geographic",
    icon: ge,
    description: "Zones based on geographic regions",
    color: "amber",
  },
];
const ie = {
  id: "",
  name: "",
  type: "primary",
  location: "",
  faultDomainId: undefined,
  rackCount: 1,
  networkLatencyToOtherZonesMs: 1,
  uplinkBandwidthGbps: 25,
  hostCount: 10,
  hosts: [],
};
function Oe({ config: t, onUpdate: b }) {
  var a;
  var l;
  var c;
  var x;
  var A;
  var C;
  var f;
  var k;
  const [d, w] = P.useState({});
  const [n, M] = P.useState(false);
  P.useEffect(() => {
    if (!t.zones || t.zones.length === 0) {
      return;
    }
    const r = new Set(t.zones.filter((m) => m.derived).map((m) => m.type));
    if (r.size === 0) {
      return;
    }
    if (t.zones.some((m) => !m.derived && r.has(m.type))) {
      b({
        ...t,
        zones: t.zones.filter((m) => m.derived || !r.has(m.type)),
      });
    }
  }, [t.zones]);
  const z = (r) => {
    w((i) => ({
      ...i,
      [r]: !i[r],
    }));
  };
  const o = (r) => {
    b({
      ...t,
      ...r,
    });
  };
  const T = () => {
    var m;
    var j;
    var L;
    const r = `zone-${Date.now()}`;
    const i = {
      ...ie,
      id: r,
      name: `Zone ${(((m = t.zones) == null ? undefined : m.length) || 0) + 1}`,
      type: ((j = t.zones) == null ? undefined : j.length) === 0 ? "primary" : "secondary",
      faultDomainId: undefined,
      racks: Array.from(
        {
          length: ie.rackCount,
        },
        (D, G) => ({
          id: `${r}-rack-${G}`,
          name: `Rack ${G + 1}`,
          location: "",
          hostCount: 0,
          hosts: [],
        }),
      ),
    };
    o({
      zones: [...(t.zones || []), i],
      zonePolicy: {
        ...t.zonePolicy,
        failoverPriority: [...(((L = t.zonePolicy) == null ? undefined : L.failoverPriority) || []), i.id],
      },
    });
    w((D) => ({
      ...D,
      [i.id]: true,
    }));
  };
  const v = (r, i) => {
    var m;
    o({
      zones:
        (m = t.zones) == null
          ? undefined
          : m.map((j) => {
              if (j.id !== r) {
                return j;
              }
              const L = {
                ...j,
                ...i,
              };
              if (i.rackCount !== undefined) {
                const D = i.rackCount;
                const G = L.racks || [];
                if (D > G.length) {
                  const $ = [...G];
                  for (let F = G.length; F < D; F++) {
                    $.push({
                      id: `${j.id}-rack-${F}`,
                      name: `Rack ${F + 1}`,
                      location: j.location || "",
                      hostCount: 0,
                      hosts: [],
                    });
                  }
                  L.racks = $;
                } else if (D < G.length) {
                  L.racks = G.slice(0, D);
                }
              }
              return L;
            }),
    });
  };
  const u = (r) => {
    var i;
    var m;
    var j;
    o({
      zones: (i = t.zones) == null ? undefined : i.filter((L) => L.id !== r),
      zonePolicy: {
        ...t.zonePolicy,
        failoverPriority:
          ((j = (m = t.zonePolicy) == null ? undefined : m.failoverPriority) == null
            ? undefined
            : j.filter((L) => L !== r)) || [],
      },
    });
  };
  const p = (r) => {
    o({
      zonePolicy: {
        ...t.zonePolicy,
        ...r,
      },
    });
  };
  const S = (r, i) => {
    var D;
    const m = [...(((D = t.zonePolicy) == null ? undefined : D.failoverPriority) || [])];
    const j = m.indexOf(r);
    if (j === -1) {
      return;
    }
    const L = i === "up" ? j - 1 : j + 1;
    if (!(L < 0) && !(L >= m.length)) {
      [m[j], m[L]] = [m[L], m[j]];
      p({
        failoverPriority: m,
      });
    }
  };
  const h = (((a = t.zones) == null ? undefined : a.length) || 0) >= 2;
  const g = (l = t.zones) == null ? undefined : l.every((r) => r.name);
  const s = (c = t.zones) == null ? undefined : c.some((r) => r.type === "primary");
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between p-4 bg-blueprint-bg-card rounded-lg border border-blueprint-border">
        <div className="flex items-center gap-3">
          <_ className="text-emerald-400" size={24} />
          <div>
            <h3 className="font-semibold text-blueprint-white">Availability Zones</h3>
            <p className="text-sm text-blueprint-text-dim">Configure fault domains and zone-based distribution</p>
          </div>
        </div>
        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            checked={t.enabled}
            onChange={(r) =>
              o({
                enabled: r.target.checked,
              })
            }
            className="sr-only peer"
          />
          <div className="w-11 h-6 bg-blueprint-border rounded-full peer peer-checked:bg-emerald-500 peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all" />
        </label>
      </div>
      {t.enabled && (
        <e.Fragment>
          <div className="space-y-3">
            <label className="block text-sm font-medium text-blueprint-text-secondary">Zone Type</label>
            <div className="grid grid-cols-3 gap-3">
              {_e.map(({ value: r, label: i, icon: _Component0, description: j, color: L }) => (
                <button
                  onClick={() =>
                    o({
                      zoneType: r,
                    })
                  }
                  className={`p-4 rounded-lg border text-left transition-all ${t.zoneType === r ? `border-${L}-500 bg-${L}-500/10 ring-1 ring-${L}-500` : "border-blueprint-border hover:border-blueprint-text-dim"}`}
                  key={r}
                >
                  <_Component0
                    className={`mb-2 ${t.zoneType === r ? `text-${L}-400` : "text-blueprint-text-dim"}`}
                    size={24}
                  />
                  <div className="font-medium text-blueprint-white">{i}</div>
                  <div className="text-xs text-blueprint-text-dim mt-1">{j}</div>
                </button>
              ))}
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            {[
              {
                label: "Minimum 2 Zones",
                valid: h,
              },
              {
                label: "All Zones Named",
                valid: g,
              },
              {
                label: "Primary Zone Set",
                valid: s,
              },
            ].map(({ label: r, valid: i }) => (
              <div
                className={`flex items-center gap-2 p-2 rounded-lg border ${i ? "bg-emerald-500/10 border-emerald-500/30 text-emerald-400" : "bg-amber-500/10 border-amber-500/30 text-amber-400"}`}
                key={r}
              >
                {i ? <_Component8 size={16} /> : <_Component7 size={16} />}
                <span className="text-sm font-medium">{r}</span>
              </div>
            ))}
          </div>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="font-medium text-blueprint-white">Configured Zones</h4>
              <button
                onClick={T}
                className="flex items-center gap-2 px-3 py-1.5 bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-lg hover:bg-emerald-500/30 transition-colors"
              >
                <_Component1 size={16} />
                Add Zone
              </button>
            </div>
            {(!t.zones || t.zones.length === 0) && (
              <div className="p-6 bg-blueprint-bg-card rounded-lg border-2 border-dashed border-blueprint-border text-center">
                <_ className="mx-auto text-blueprint-text-dim mb-2" size={32} />
                <p className="text-blueprint-text-dim">No zones configured</p>
                <p className="text-sm text-blueprint-text-dim mt-1">
                  Add at least two zones for availability zone configuration
                </p>
              </div>
            )}
            {(x = t.zones) == null
              ? undefined
              : x.map((r) => (
                  <div className="bg-blueprint-bg-card rounded-lg border border-blueprint-border" key={r.id}>
                    <button onClick={() => z(r.id)} className="w-full flex items-center justify-between p-4 text-left">
                      <div className="flex items-center gap-3">
                        {d[r.id] ? (
                          <Z className="text-blueprint-text-dim" size={20} />
                        ) : (
                          <V className="text-blueprint-text-dim" size={20} />
                        )}
                        <_Component2
                          className={
                            r.type === "primary"
                              ? "text-emerald-400"
                              : r.type === "witness"
                                ? "text-purple-400"
                                : "text-blue-400"
                          }
                          size={20}
                        />
                        <div className="flex items-center gap-2">
                          <span className="font-medium text-blueprint-white">{r.name || "Unnamed Zone"}</span>
                          {r.derived && (
                            <span className="px-1.5 py-0.5 text-[10px] rounded-sm bg-amber-500/20 text-amber-400 border border-amber-500/30">
                              Derived
                            </span>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span
                          className={`px-2 py-0.5 text-xs rounded ${r.type === "primary" ? "bg-emerald-500/20 text-emerald-400" : r.type === "witness" ? "bg-purple-500/20 text-purple-400" : "bg-blue-500/20 text-blue-400"}`}
                        >
                          {r.type}
                        </span>
                        <span className="text-sm text-blueprint-text-dim">
                          {r.hostCount} hosts, {r.rackCount} rack(s)
                        </span>
                      </div>
                    </button>
                    {d[r.id] && (
                      <div className="p-4 pt-0 space-y-4">
                        {r.derived && (
                          <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-lg">
                            <div className="flex gap-2">
                              <E className="text-amber-400 shrink-0 mt-0.5" size={16} />
                              <p className="text-sm text-amber-300">
                                Derived from Stretched Cluster configuration ({r.sourceStretchedSite} site). Zone type
                                is read-only. Name and other settings can be edited.
                              </p>
                            </div>
                          </div>
                        )}
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm text-blueprint-text-secondary mb-1">
                              Zone Name <span className="text-red-400">*</span>
                            </label>
                            <input
                              type="text"
                              value={r.name}
                              onChange={(i) =>
                                v(r.id, {
                                  name: i.target.value,
                                })
                              }
                              placeholder="Zone 1"
                              className="w-full px-3 py-2 bg-blueprint-bg-card border border-blueprint-border rounded-lg text-blueprint-white placeholder-blueprint-text-dim focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 outline-hidden"
                            />
                          </div>
                          <div>
                            <label className="block text-sm text-blueprint-text-secondary mb-1">Zone Type</label>
                            <select
                              value={r.type}
                              disabled={r.derived}
                              onChange={(i) =>
                                v(r.id, {
                                  type: i.target.value,
                                })
                              }
                              className={`w-full px-3 py-2 bg-blueprint-bg-card border border-blueprint-border rounded-lg text-blueprint-white focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 outline-hidden ${r.derived ? "opacity-60 cursor-not-allowed" : ""}`}
                            >
                              <option value="primary">Primary</option>
                              <option value="secondary">Secondary</option>
                              <option value="witness">Witness</option>
                            </select>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm text-blueprint-text-secondary mb-1">Location</label>
                            <input
                              type="text"
                              value={r.location}
                              onChange={(i) =>
                                v(r.id, {
                                  location: i.target.value,
                                })
                              }
                              placeholder="e.g., Row A, Racks 1-4"
                              className="w-full px-3 py-2 bg-blueprint-bg-card border border-blueprint-border rounded-lg text-blueprint-white placeholder-blueprint-text-dim focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 outline-hidden"
                            />
                          </div>
                          <div className="grid grid-cols-2 gap-2">
                            <div>
                              <label className="block text-sm text-blueprint-text-secondary mb-1">Rack Count</label>
                              <input
                                type="number"
                                min={1}
                                value={r.rackCount}
                                onChange={(i) =>
                                  v(r.id, {
                                    rackCount: parseInt(i.target.value) || 1,
                                  })
                                }
                                className="w-full px-3 py-2 bg-blueprint-bg-card border border-blueprint-border rounded-lg text-blueprint-white focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 outline-hidden"
                              />
                            </div>
                            <div>
                              <label className="block text-sm text-blueprint-text-secondary mb-1">Host Count</label>
                              <input
                                type="number"
                                min={1}
                                value={r.hostCount}
                                onChange={(i) =>
                                  v(r.id, {
                                    hostCount: parseInt(i.target.value) || 1,
                                  })
                                }
                                className="w-full px-3 py-2 bg-blueprint-bg-card border border-blueprint-border rounded-lg text-blueprint-white focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 outline-hidden"
                              />
                            </div>
                          </div>
                          <div className="mt-2">
                            <label className="block text-sm text-blueprint-text-secondary mb-1">Rack Names</label>
                            <input
                              type="text"
                              data-testid={`zone-rack-names-${r.id}`}
                              key={rackNamesText(r)}
                              defaultValue={rackNamesText(r)}
                              onBlur={(i) => {
                                const names = parseRackNames(i.target.value);
                                if (names.length > 0 && names.join(", ") !== rackNamesText(r))
                                  v(r.id, zoneRackPatch(r, names));
                                else i.target.value = rackNamesText(r);
                              }}
                              onKeyDown={(i) => {
                                if (i.key === "Enter") i.target.blur();
                              }}
                              placeholder="102, 133, 134, 144"
                              className="w-full px-3 py-2 bg-blueprint-bg-card border border-blueprint-border rounded-lg text-blueprint-white focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 outline-hidden"
                            />
                            <p className="mt-1 text-xs text-blueprint-text-dim">
                              Your rack numbers, comma separated (gaps are fine). Hosts are placed in racks in the host
                              table on Domains &amp; Clusters.
                            </p>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div>
                            <label className="block text-sm text-blueprint-text-secondary mb-1">
                              Network Latency to Other Zones
                            </label>
                            <div className="flex items-center gap-2">
                              <input
                                type="number"
                                step="0.1"
                                min={0}
                                value={r.networkLatencyToOtherZonesMs}
                                onChange={(i) =>
                                  v(r.id, {
                                    networkLatencyToOtherZonesMs: parseFloat(i.target.value) || 0,
                                  })
                                }
                                className="w-full px-3 py-2 bg-blueprint-bg-card border border-blueprint-border rounded-lg text-blueprint-white focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 outline-hidden"
                              />
                              <span className="text-blueprint-text-dim">ms</span>
                            </div>
                          </div>
                          <div>
                            <label className="block text-sm text-blueprint-text-secondary mb-1">Uplink Bandwidth</label>
                            <div className="flex items-center gap-2">
                              <input
                                type="number"
                                min={1}
                                value={r.uplinkBandwidthGbps}
                                onChange={(i) =>
                                  v(r.id, {
                                    uplinkBandwidthGbps: parseInt(i.target.value) || 1,
                                  })
                                }
                                className="w-full px-3 py-2 bg-blueprint-bg-card border border-blueprint-border rounded-lg text-blueprint-white focus:border-emerald-400 focus:ring-1 focus:ring-emerald-400 outline-hidden"
                              />
                              <span className="text-blueprint-text-dim">Gbps</span>
                            </div>
                          </div>
                        </div>
                        {!r.derived && (
                          <div className="flex justify-end">
                            <button
                              onClick={() => u(r.id)}
                              className="flex items-center gap-2 px-3 py-1.5 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                            >
                              <_Component10 size={16} />
                              Remove Zone
                            </button>
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                ))}
          </div>
          <div className="bg-blueprint-bg-card rounded-lg border border-blueprint-border">
            <button onClick={() => M(!n)} className="w-full flex items-center justify-between p-4 text-left">
              <div className="flex items-center gap-3">
                {n ? (
                  <Z className="text-blueprint-text-dim" size={20} />
                ) : (
                  <V className="text-blueprint-text-dim" size={20} />
                )}
                <U className="text-cyan-400" size={20} />
                <span className="font-medium text-blueprint-white">Distribution Policy</span>
              </div>
            </button>
            {n && (
              <div className="p-4 pt-0 space-y-4">
                <div className="p-3 bg-blue-500/10 border border-blue-500/30 rounded-lg">
                  <div className="flex gap-2">
                    <E className="text-blue-400 shrink-0 mt-0.5" size={16} />
                    <p className="text-sm text-blue-300">
                      Distribution policies determine how VMs and data are spread across zones for optimal availability
                      and performance.
                    </p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm text-blueprint-text-secondary mb-1">VM Placement Strategy</label>
                    <select
                      value={((A = t.zonePolicy) == null ? undefined : A.vmPlacement) || "spread-across-zones"}
                      onChange={(r) =>
                        p({
                          vmPlacement: r.target.value,
                        })
                      }
                      className="w-full px-3 py-2 bg-blueprint-bg-card border border-blueprint-border rounded-lg text-blueprint-white focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 outline-hidden"
                    >
                      <option value="spread-across-zones">Spread Across Zones</option>
                      <option value="prefer-single-zone">Prefer Single Zone</option>
                      <option value="manual">Manual Placement</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-blueprint-text-secondary mb-1">Data Redundancy</label>
                    <select
                      value={((C = t.zonePolicy) == null ? undefined : C.dataRedundancy) || "cross-zone"}
                      onChange={(r) =>
                        p({
                          dataRedundancy: r.target.value,
                        })
                      }
                      className="w-full px-3 py-2 bg-blueprint-bg-card border border-blueprint-border rounded-lg text-blueprint-white focus:border-cyan-400 focus:ring-1 focus:ring-cyan-400 outline-hidden"
                    >
                      <option value="cross-zone">Cross-Zone (FTT across zones)</option>
                      <option value="within-zone">Within Zone Only</option>
                      <option value="both">Both (Maximum protection)</option>
                    </select>
                  </div>
                </div>
                {t.zones && t.zones.length > 1 && (
                  <div>
                    <label className="block text-sm text-blueprint-text-secondary mb-2">Failover Priority Order</label>
                    <div className="space-y-2">
                      {(k = (f = t.zonePolicy) == null ? undefined : f.failoverPriority) == null
                        ? undefined
                        : k.map((r, i) => {
                            var j;
                            var L;
                            var D;
                            const m = (j = t.zones) == null ? undefined : j.find((G) => G.id === r);
                            if (m) {
                              return (
                                <div
                                  className="flex items-center justify-between p-2 bg-blueprint-bg rounded-lg"
                                  key={r}
                                >
                                  <div className="flex items-center gap-3">
                                    <span className="text-blueprint-text-dim text-sm">#{i + 1}</span>
                                    <span className="text-blueprint-white">{m.name}</span>
                                    <span
                                      className={`px-2 py-0.5 text-xs rounded ${m.type === "primary" ? "bg-emerald-500/20 text-emerald-400" : "bg-blue-500/20 text-blue-400"}`}
                                    >
                                      {m.type}
                                    </span>
                                  </div>
                                  <div className="flex items-center gap-1">
                                    <button
                                      onClick={() => S(r, "up")}
                                      disabled={i === 0}
                                      className="p-1 text-blueprint-text-dim hover:text-blueprint-white disabled:opacity-30"
                                    >
                                      ↑
                                    </button>
                                    <button
                                      onClick={() => S(r, "down")}
                                      disabled={
                                        i ===
                                        (((D = (L = t.zonePolicy) == null ? undefined : L.failoverPriority) == null
                                          ? undefined
                                          : D.length) || 0) -
                                          1
                                      }
                                      className="p-1 text-blueprint-text-dim hover:text-blueprint-white disabled:opacity-30"
                                    >
                                      ↓
                                    </button>
                                  </div>
                                </div>
                              );
                            } else {
                              return null;
                            }
                          })}
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </e.Fragment>
      )}
    </div>
  );
}
const de = [2, 3, 4];
const oe = [10, 25, 40, 100, 400];
const qe = [
  {
    key: "managementVlan",
    label: "Management",
    color: "blue",
  },
  {
    key: "vmotionVlan",
    label: "vMotion",
    color: "purple",
  },
  {
    key: "vsanVlan",
    label: "vSAN",
    color: "emerald",
  },
  {
    key: "nsxOverlayVlan",
    label: "NSX Overlay",
    color: "amber",
  },
];
function Xe() {
  return {
    address: "",
    remoteAS: 65001,
    keepalive: 60,
    holdtime: 180,
  };
}
function We({ config: t, onUpdate: b, hosts: d = [], racks: w = [] }) {
  var u;
  var p;
  var S;
  var h;
  var g;
  const n = P.useCallback(
    (s) => {
      b({
        ...t,
        ...s,
      });
    },
    [t, b],
  );
  const M = P.useCallback(
    (s, a) => {
      b({
        ...t,
        [s]: {
          ...t[s],
          ...a,
        },
      });
    },
    [t, b],
  );
  const z = P.useCallback(
    (s = "ebgp") => {
      var c;
      var x;
      const a = {
        ...Xe(),
        type: s,
        ...(s === "ibgp"
          ? {
              remoteAS: ((c = t.bgpConfig) == null ? undefined : c.localAS) || 65001,
            }
          : {}),
      };
      const l = [...(((x = t.bgpConfig) == null ? undefined : x.neighbors) || []), a];
      b({
        ...t,
        bgpConfig: {
          ...t.bgpConfig,
          neighbors: l,
        },
      });
    },
    [t, b],
  );
  const o = P.useCallback(
    (s) => {
      var l;
      const a = (((l = t.bgpConfig) == null ? undefined : l.neighbors) || []).filter((c, x) => x !== s);
      b({
        ...t,
        bgpConfig: {
          ...t.bgpConfig,
          neighbors: a,
        },
      });
    },
    [t, b],
  );
  const T = P.useCallback(
    (s, a) => {
      var c;
      const l = (((c = t.bgpConfig) == null ? undefined : c.neighbors) || []).map((x, A) =>
        A === s
          ? {
              ...x,
              ...a,
            }
          : x,
      );
      b({
        ...t,
        bgpConfig: {
          ...t.bgpConfig,
          neighbors: l,
        },
      });
    },
    [t, b],
  );
  const v = P.useMemo(() => d.filter((s) => !s.rackId), [d]);
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-3 mb-2">
        <U className="text-cyan-400" size={24} />
        <div>
          <h2 className="text-xl font-semibold text-blueprint-white">Multi-Rack Network Configuration</h2>
          <p className="text-sm text-blueprint-text-dim">
            Configure cross-rack network topology for multi-rack VCF deployments
          </p>
        </div>
      </div>
      <div className="p-4 bg-blueprint-bg rounded-lg border border-blueprint-border">
        <h3 className="text-sm font-semibold text-blueprint-white mb-3 uppercase tracking-wider">Network Topology</h3>
        <div className="grid grid-cols-3 gap-3">
          {[
            {
              value: "core-agg-access",
              label: "Core/Agg/Access",
              icon: _,
              desc: "Traditional hierarchical three-tier network",
              recommended: false,
            },
            {
              value: "l3-leaf-spine",
              label: "Pure L3 Leaf-Spine",
              icon: je,
              desc: "Layer 3 routed between leaf and spine (BGP/OSPF)",
              recommended: false,
            },
            {
              value: "l2-over-l3-vxlan",
              label: "L2 over L3 (VXLAN)",
              icon: U,
              desc: "L2 within racks, VXLAN fabric between",
              recommended: true,
            },
          ].map(({ value: s, label: a, icon: _Component11, desc: c, recommended: x }) => (
            <button
              onClick={() =>
                n({
                  topology: s,
                })
              }
              className={`p-4 rounded-lg border text-left transition-all ${t.topology === s ? "border-cyan-500 bg-cyan-500/10" : "border-blueprint-border hover:border-blueprint-text-dim"}`}
              key={s}
            >
              <div className="flex items-center gap-2 mb-2">
                <_Component11 className={t.topology === s ? "text-cyan-400" : "text-blueprint-text-dim"} size={20} />
                <span className="font-medium text-blueprint-white">{a}</span>
                {x && (
                  <span className="px-1.5 py-0.5 text-[10px] font-semibold bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 rounded-sm">
                    Recommended
                  </span>
                )}
              </div>
              <p className="text-xs text-blueprint-text-dim">{c}</p>
            </button>
          ))}
        </div>
      </div>
      {(t.topology === "l3-leaf-spine" || t.topology === "l2-over-l3-vxlan") && (
        <div className="p-4 bg-blueprint-bg rounded-lg border border-blueprint-border space-y-4">
          <h3 className="text-sm font-semibold text-blueprint-white mb-3 uppercase tracking-wider">
            L3 Routing Configuration
          </h3>
          <div>
            <label className="block text-sm text-blueprint-text-secondary mb-1">Routing Protocol</label>
            <select
              value={t.routingProtocol || "bgp"}
              onChange={(s) =>
                n({
                  routingProtocol: s.target.value,
                })
              }
              className="w-full bg-blueprint-bg-card border border-blueprint-border rounded-lg px-3 py-2 text-blueprint-white text-sm focus:outline-hidden focus:border-cyan-500"
            >
              <option value="bgp">BGP (Border Gateway Protocol)</option>
              <option value="ospf">OSPF (Open Shortest Path First)</option>
              <option value="static">Static Routing</option>
            </select>
          </div>
          {t.routingProtocol === "bgp" && t.bgpConfig && (
            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm text-blueprint-text-secondary mb-1">Local AS Number</label>
                  <input
                    type="number"
                    value={t.bgpConfig.localAS}
                    onChange={(s) =>
                      n({
                        bgpConfig: {
                          ...t.bgpConfig,
                          localAS: parseInt(s.target.value) || 0,
                        },
                      })
                    }
                    className="w-full bg-blueprint-bg-card border border-blueprint-border rounded-lg px-3 py-2 text-blueprint-white text-sm focus:outline-hidden focus:border-cyan-500"
                    placeholder="65000"
                  />
                </div>
                <div>
                  <label className="block text-sm text-blueprint-text-secondary mb-1">Remote AS Number</label>
                  <input
                    type="number"
                    value={t.bgpConfig.remoteAS || ""}
                    onChange={(s) =>
                      n({
                        bgpConfig: {
                          ...t.bgpConfig,
                          remoteAS: parseInt(s.target.value) || undefined,
                        },
                      })
                    }
                    className="w-full bg-blueprint-bg-card border border-blueprint-border rounded-lg px-3 py-2 text-blueprint-white text-sm focus:outline-hidden focus:border-cyan-500"
                    placeholder="65001"
                  />
                </div>
              </div>
              {["ebgp", "ibgp"].map((s) => {
                const a = t.bgpConfig.neighbors || [];
                const l = t.bgpConfig.localAS;
                const c = a
                  .map((C, f) => ({
                    n: C,
                    i: f,
                  }))
                  .filter(({ n: C }) =>
                    C.type
                      ? C.type === s
                      : s === "ibgp"
                        ? l != null && C.remoteAS === l
                        : l == null || C.remoteAS !== l,
                  );
                const x = s === "ebgp" ? "External Neighbors (eBGP)" : "Local Neighbors (iBGP)";
                const A = s === "ebgp" ? "cyan" : "emerald";
                return (
                  <div key={s}>
                    <div className="flex items-center justify-between mb-2">
                      <label className={`text-sm font-medium text-${A}-400`}>{x}</label>
                      <button
                        onClick={() => z(s)}
                        className={`flex items-center gap-1 px-3 py-1 text-xs bg-${A}-500/10 text-${A}-400 border border-${A}-500/30 rounded-lg hover:bg-${A}-500/20 transition-colors`}
                      >
                        <_Component1 size={14} />
                        Add {s === "ebgp" ? "External" : "Local"}
                      </button>
                    </div>
                    {c.length === 0 ? (
                      <div className="text-center py-3 text-xs text-blueprint-text-dim border border-dashed border-blueprint-border rounded-lg">
                        No {s === "ebgp" ? "external" : "local"} neighbors configured
                      </div>
                    ) : (
                      <div className="space-y-2">
                        <div className="grid grid-cols-[1fr_100px_100px_100px_40px] gap-2 text-xs text-blueprint-text-dim px-1">
                          <span>Neighbor Address</span>
                          <span>Remote AS</span>
                          <span>Keepalive (s)</span>
                          <span>Holdtime (s)</span>
                          <span />
                        </div>
                        {c.map(({ n: C, i: f }) => (
                          <div className="grid grid-cols-[1fr_100px_100px_100px_40px] gap-2 items-center" key={f}>
                            <input
                              type="text"
                              value={C.address}
                              onChange={(k) =>
                                T(f, {
                                  address: k.target.value,
                                })
                              }
                              placeholder="10.0.0.1"
                              className="bg-blueprint-bg-card border border-blueprint-border rounded-sm px-2 py-1.5 text-blueprint-white text-sm focus:outline-hidden focus:border-cyan-500"
                            />
                            <input
                              type="number"
                              value={C.remoteAS}
                              onChange={(k) =>
                                T(f, {
                                  remoteAS: parseInt(k.target.value) || 0,
                                })
                              }
                              className="bg-blueprint-bg-card border border-blueprint-border rounded-sm px-2 py-1.5 text-blueprint-white text-sm focus:outline-hidden focus:border-cyan-500"
                            />
                            <input
                              type="number"
                              value={C.keepalive}
                              onChange={(k) =>
                                T(f, {
                                  keepalive: parseInt(k.target.value) || 60,
                                })
                              }
                              className="bg-blueprint-bg-card border border-blueprint-border rounded-sm px-2 py-1.5 text-blueprint-white text-sm focus:outline-hidden focus:border-cyan-500"
                            />
                            <input
                              type="number"
                              value={C.holdtime}
                              onChange={(k) =>
                                T(f, {
                                  holdtime: parseInt(k.target.value) || 180,
                                })
                              }
                              className="bg-blueprint-bg-card border border-blueprint-border rounded-sm px-2 py-1.5 text-blueprint-white text-sm focus:outline-hidden focus:border-cyan-500"
                            />
                            <button
                              onClick={() => o(f)}
                              className="p-1.5 text-red-400 hover:bg-red-500/10 rounded-sm transition-colors"
                              title="Remove neighbor"
                            >
                              <_Component10 size={14} />
                            </button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
        </div>
      )}
      {t.topology === "l2-over-l3-vxlan" && (
        <div className="p-4 bg-blueprint-bg rounded-lg border border-blueprint-border space-y-4">
          <h3 className="text-sm font-semibold text-blueprint-white mb-3 uppercase tracking-wider">
            L2 Stretched / VXLAN Configuration
          </h3>
          <div className="flex items-center gap-3">
            <label className="relative inline-flex items-center cursor-pointer">
              <input
                type="checkbox"
                checked={((u = t.vxlanConfig) == null ? undefined : u.enabled) ?? false}
                onChange={(s) =>
                  n({
                    vxlanConfig: {
                      ...t.vxlanConfig,
                      enabled: s.target.checked,
                    },
                  })
                }
                className="sr-only peer"
              />
              <div className="w-9 h-5 bg-blueprint-border peer-focus:outline-hidden rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:inset-s-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-cyan-500" />
            </label>
            <span className="text-sm text-blueprint-text-secondary">Enable VXLAN Overlay</span>
          </div>
          {((p = t.vxlanConfig) == null ? undefined : p.enabled) && (
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm text-blueprint-text-secondary mb-1">
                  VNI (VXLAN Network Identifier)
                </label>
                <input
                  type="number"
                  value={t.vxlanConfig.vni}
                  onChange={(s) =>
                    n({
                      vxlanConfig: {
                        ...t.vxlanConfig,
                        vni: parseInt(s.target.value) || 0,
                      },
                    })
                  }
                  className="w-full bg-blueprint-bg-card border border-blueprint-border rounded-lg px-3 py-2 text-blueprint-white text-sm focus:outline-hidden focus:border-cyan-500"
                  placeholder="5000"
                />
              </div>
              <div>
                <label className="block text-sm text-blueprint-text-secondary mb-1">Multicast Group</label>
                <input
                  type="text"
                  value={t.vxlanConfig.multicastGroup || ""}
                  onChange={(s) =>
                    n({
                      vxlanConfig: {
                        ...t.vxlanConfig,
                        multicastGroup: s.target.value,
                      },
                    })
                  }
                  className="w-full bg-blueprint-bg-card border border-blueprint-border rounded-lg px-3 py-2 text-blueprint-white text-sm focus:outline-hidden focus:border-cyan-500"
                  placeholder="239.1.1.1"
                />
              </div>
            </div>
          )}
        </div>
      )}
      {(t.topology === "l3-leaf-spine" || t.topology === "l2-over-l3-vxlan") && (
        <div className="p-4 bg-blueprint-bg rounded-lg border border-blueprint-border space-y-4">
          <h3 className="text-sm font-semibold text-blueprint-white mb-3 uppercase tracking-wider">
            Spine Switch Configuration
          </h3>
          <div>
            <label className="block text-sm text-blueprint-text-secondary mb-1">Number of Spine Switches</label>
            <select
              value={((S = t.spineConfig) == null ? undefined : S.count) ?? 2}
              onChange={(s) => {
                var x;
                const a = parseInt(s.target.value);
                const l = ((x = t.spineConfig) == null ? undefined : x.switches) ?? [];
                let c;
                if (a > l.length) {
                  c = [...l];
                  for (let A = l.length; A < a; A++) {
                    c.push({
                      id: crypto.randomUUID(),
                      name: `spine-${String(A + 1).padStart(2, "0")}`,
                      uplinkSpeedGbps: 100,
                    });
                  }
                } else {
                  c = l.slice(0, a);
                }
                n({
                  spineConfig: {
                    count: a,
                    switches: c,
                  },
                });
              }}
              className="w-32 bg-blueprint-bg-card border border-blueprint-border rounded-lg px-3 py-2 text-blueprint-white text-sm focus:outline-hidden focus:border-cyan-500"
            >
              {(() => {
                var a;
                const s = ((a = t.spineConfig) == null ? undefined : a.count) ?? 2;
                if (Number.isFinite(s) && !de.includes(s)) {
                  return <option value={s}>{s} (imported)</option>;
                } else {
                  return null;
                }
              })()}
              {de.map((s) => (
                <option value={s} key={s}>
                  {s}
                </option>
              ))}
            </select>
          </div>
          {(((h = t.spineConfig) == null ? undefined : h.switches) ?? []).length > 0 && (
            <div className="space-y-2">
              <div className="grid grid-cols-[1fr_1fr_120px_120px] gap-2 text-xs text-blueprint-text-dim px-1">
                <span>Name</span>
                <span>Management IP</span>
                <span>BGP ASN</span>
                <span>Uplink Speed</span>
              </div>
              {(((g = t.spineConfig) == null ? undefined : g.switches) ?? []).map((s, a) => (
                <div className="grid grid-cols-[1fr_1fr_120px_120px] gap-2 items-center" key={s.id}>
                  <input
                    type="text"
                    value={s.name}
                    onChange={(l) => {
                      var x;
                      const c = [...(((x = t.spineConfig) == null ? undefined : x.switches) ?? [])];
                      c[a] = {
                        ...c[a],
                        name: l.target.value,
                      };
                      n({
                        spineConfig: {
                          ...t.spineConfig,
                          switches: c,
                        },
                      });
                    }}
                    placeholder="spine-01"
                    className="bg-blueprint-bg-card border border-blueprint-border rounded-sm px-2 py-1.5 text-blueprint-white text-sm focus:outline-hidden focus:border-cyan-500"
                  />
                  <input
                    type="text"
                    value={s.mgmtIp ?? ""}
                    onChange={(l) => {
                      var x;
                      const c = [...(((x = t.spineConfig) == null ? undefined : x.switches) ?? [])];
                      c[a] = {
                        ...c[a],
                        mgmtIp: l.target.value || undefined,
                      };
                      n({
                        spineConfig: {
                          ...t.spineConfig,
                          switches: c,
                        },
                      });
                    }}
                    placeholder="10.0.0.1"
                    className="bg-blueprint-bg-card border border-blueprint-border rounded-sm px-2 py-1.5 text-blueprint-white text-sm focus:outline-hidden focus:border-cyan-500"
                  />
                  <input
                    type="number"
                    value={s.asn ?? ""}
                    onChange={(l) => {
                      var x;
                      const c = [...(((x = t.spineConfig) == null ? undefined : x.switches) ?? [])];
                      c[a] = {
                        ...c[a],
                        asn: l.target.value ? parseInt(l.target.value) : undefined,
                      };
                      n({
                        spineConfig: {
                          ...t.spineConfig,
                          switches: c,
                        },
                      });
                    }}
                    placeholder="65000"
                    className="bg-blueprint-bg-card border border-blueprint-border rounded-sm px-2 py-1.5 text-blueprint-white text-sm focus:outline-hidden focus:border-cyan-500"
                  />
                  <select
                    value={s.uplinkSpeedGbps}
                    onChange={(l) => {
                      var x;
                      const c = [...(((x = t.spineConfig) == null ? undefined : x.switches) ?? [])];
                      c[a] = {
                        ...c[a],
                        uplinkSpeedGbps: parseInt(l.target.value),
                      };
                      n({
                        spineConfig: {
                          ...t.spineConfig,
                          switches: c,
                        },
                      });
                    }}
                    className="bg-blueprint-bg-card border border-blueprint-border rounded-sm px-2 py-1.5 text-blueprint-white text-sm focus:outline-hidden focus:border-cyan-500"
                  >
                    {Number.isFinite(s.uplinkSpeedGbps) && !oe.includes(s.uplinkSpeedGbps) && (
                      <option value={s.uplinkSpeedGbps}>{s.uplinkSpeedGbps} Gbps (imported)</option>
                    )}
                    {oe.map((l) => (
                      <option value={l} key={l}>
                        {l} Gbps
                      </option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
      <div className="p-4 bg-blueprint-bg rounded-lg border border-blueprint-border">
        <h3 className="text-sm font-semibold text-blueprint-white mb-3 uppercase tracking-wider">Cross-Rack VLANs</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="text-blueprint-text-dim text-xs border-b border-blueprint-border">
                <th className="text-left py-2 pr-3 font-medium">Network</th>
                <th className="text-left py-2 px-3 font-medium">VLAN ID</th>
                <th className="text-center py-2 px-3 font-medium">Stretched</th>
                <th className="text-center py-2 px-3 font-medium">Routed at ToR</th>
                <th className="text-left py-2 px-3 font-medium">Anycast Gateway</th>
              </tr>
            </thead>
            <tbody>
              {qe.map(({ key: s, label: a, color: l }) => {
                const c = t[s];
                return (
                  <tr className="border-b border-blueprint-border/50" key={s}>
                    <td className="py-2 pr-3">
                      <span className={`text-${l}-400 font-medium`}>{a}</span>
                    </td>
                    <td className="py-2 px-3">
                      <input
                        type="number"
                        value={c.vlanId}
                        onChange={(x) =>
                          M(s, {
                            vlanId: parseInt(x.target.value) || 0,
                          })
                        }
                        className="w-24 bg-blueprint-bg-card border border-blueprint-border rounded-sm px-2 py-1 text-blueprint-white text-sm focus:outline-hidden focus:border-cyan-500"
                      />
                    </td>
                    <td className="py-2 px-3 text-center">
                      <input
                        type="checkbox"
                        checked={c.stretchedAcrossRacks}
                        onChange={(x) =>
                          M(s, {
                            stretchedAcrossRacks: x.target.checked,
                          })
                        }
                        className="w-4 h-4 rounded-sm border-blueprint-border bg-blueprint-bg-card text-cyan-500 focus:ring-cyan-500"
                      />
                    </td>
                    <td className="py-2 px-3 text-center">
                      <input
                        type="checkbox"
                        checked={c.routedAtTor}
                        onChange={(x) =>
                          M(s, {
                            routedAtTor: x.target.checked,
                          })
                        }
                        className="w-4 h-4 rounded-sm border-blueprint-border bg-blueprint-bg-card text-cyan-500 focus:ring-cyan-500"
                      />
                    </td>
                    <td className="py-2 px-3">
                      <input
                        type="text"
                        value={c.anycastGateway || ""}
                        onChange={(x) =>
                          M(s, {
                            anycastGateway: x.target.value,
                          })
                        }
                        placeholder="10.0.x.1"
                        className="w-36 bg-blueprint-bg-card border border-blueprint-border rounded-sm px-2 py-1 text-blueprint-white text-sm focus:outline-hidden focus:border-cyan-500"
                      />
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
      {(w.length > 0 || d.length > 0) && (
        <div className="p-4 bg-blueprint-bg rounded-lg border border-blueprint-border">
          <div className="flex items-center gap-2 mb-3">
            <_Component className="text-cyan-400" size={20} />
            <h3 className="text-sm font-semibold text-blueprint-white uppercase tracking-wider">
              Rack-to-Host Assignment
            </h3>
          </div>
          <div className="p-3 bg-blue-500/10 border border-blue-500/30 rounded-lg mb-4">
            <div className="flex gap-2">
              <E className="text-blue-400 shrink-0 mt-0.5" size={16} />
              <p className="text-sm text-blue-300">
                Assign ESX hosts to specific racks to track physical placement for network topology planning. Host rack
                assignments are configured in the ESX Host Configuration table.
              </p>
            </div>
          </div>
          {w.length > 0 && d.length > 0 && (
            <div className="flex gap-2 mb-4">
              <button
                onClick={() => {
                  var l;
                  var c;
                  const s = R.getState();
                  const a = [
                    ...(((l = s.design.managementDomain) == null ? undefined : l.clusters) || []),
                    ...(((c = s.design.workloadDomains) == null ? undefined : c.flatMap((x) => x.clusters || [])) ||
                      []),
                  ];
                  for (const x of a) {
                    s.autoDistributeHostsToRacks(x.id);
                  }
                }}
                className="px-3 py-1.5 text-xs font-medium bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 rounded-sm hover:bg-cyan-500/30 transition-colors flex items-center gap-1.5"
              >
                <Ne size={14} />
                Auto-Assign Hosts to Racks
              </button>
            </div>
          )}
          {w.length === 0 ? (
            <div className="text-center py-6 text-sm text-blueprint-text-dim border border-dashed border-blueprint-border rounded-lg">
              No racks configured. Configure Availability Zones with rack-level zones to enable rack-based host
              placement.
            </div>
          ) : (
            <div className="space-y-3">
              {w.map((s) => {
                const a = d.filter((l) => l.rackId === s.id);
                return (
                  <div className="p-3 bg-blueprint-bg-card border border-blueprint-border rounded-lg" key={s.id}>
                    <div className="flex items-center justify-between mb-2">
                      <div className="flex items-center gap-2">
                        <span className="font-medium text-blueprint-white">{s.name}</span>
                        {s.location && <span className="text-xs text-blueprint-text-dim">({s.location})</span>}
                      </div>
                      <span className="text-sm text-blueprint-text-secondary">
                        {a.length} / {s.hostCount} hosts assigned
                      </span>
                    </div>
                    {a.length > 0 ? (
                      <div className="flex flex-wrap gap-2">
                        {a.map((l) => (
                          <span
                            className="px-2 py-0.5 text-xs bg-cyan-500/10 text-cyan-400 border border-cyan-500/30 rounded-sm"
                            title={l.ipAddress}
                            key={l.id}
                          >
                            {l.hostname || l.ipAddress || "Unnamed"}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <p className="text-xs text-blueprint-text-dim italic">No hosts assigned to this rack</p>
                    )}
                  </div>
                );
              })}
              {v.length > 0 && (
                <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <span className="font-medium text-amber-400">Unassigned Hosts</span>
                    <span className="text-sm text-amber-300">{v.length} host(s)</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {v.map((s) => (
                      <span
                        className="px-2 py-0.5 text-xs bg-amber-500/10 text-amber-400 border border-amber-500/30 rounded-sm"
                        title={s.ipAddress}
                        key={s.id}
                      >
                        {s.hostname || s.ipAddress || "Unnamed"}
                      </span>
                    ))}
                  </div>
                  <p className="text-xs text-amber-300 mt-2">
                    Assign these hosts to racks in the ESX Host Configuration table.
                  </p>
                </div>
              )}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
const Ke = [
  {
    value: "none",
    label: "Not Configured",
    description: "Multi-rack deployments do not require fault domains",
  },
  {
    value: "rack-level",
    label: "Rack-Level",
    description: "Define fault domains based on physical rack groupings",
  },
];
function Je({ config: t, onUpdate: b, stretchedEnabled: d }) {
  var v;
  const w = P.useMemo(() => {
    var u;
    return ((u = t.domains) == null ? undefined : u.filter((p) => !p.derived)) ?? [];
  }, [t.domains]);
  const n = (u) => {
    b({
      ...t,
      ...u,
    });
  };
  const M = () => {
    var p;
    const u = {
      id: `fd-${Date.now()}`,
      name: `fd-rack-${(((p = t.domains) == null ? undefined : p.length) || 0) + 1}`,
      type: "rack",
      rackIds: [],
    };
    n({
      domains: [...(t.domains || []), u],
    });
  };
  const z = (u, p) => {
    var S;
    n({
      domains:
        (S = t.domains) == null
          ? undefined
          : S.map((h) =>
              h.id === u
                ? {
                    ...h,
                    ...p,
                  }
                : h,
            ),
    });
  };
  const o = (u) => {
    var p;
    n({
      domains: (p = t.domains) == null ? undefined : p.filter((S) => S.id !== u),
    });
  };
  const T = d ? "stretched-derived" : t.mode;
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between p-4 bg-blueprint-bg-card rounded-lg border border-blueprint-border">
        <div className="flex items-center gap-3">
          <_Component12 className="text-orange-400" size={24} />
          <div>
            <h3 className="font-semibold text-blueprint-white">Fault Domains</h3>
            <p className="text-sm text-blueprint-text-dim">Failure containment boundaries for vSAN and compute</p>
          </div>
        </div>
        {!d && (
          <label className="relative inline-flex items-center cursor-pointer">
            <input
              type="checkbox"
              checked={t.enabled}
              onChange={(u) =>
                n({
                  enabled: u.target.checked,
                  mode: u.target.checked ? "rack-level" : "none",
                })
              }
              className="sr-only peer"
            />
            <div className="w-11 h-6 bg-blueprint-border rounded-full peer peer-checked:bg-orange-500 peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-0.5 after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all" />
          </label>
        )}
      </div>
      {T === "stretched-derived" && (
        <div className="space-y-4">
          <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-lg">
            <div className="flex gap-2">
              <E className="text-amber-400 shrink-0 mt-0.5" size={16} />
              <div className="text-sm text-amber-300">
                <p className="font-medium mb-1">Derived from Stretched Cluster</p>
                <p>
                  Fault domains are automatically managed by the stretched cluster configuration. Each site and the
                  witness host form a separate fault domain for vSAN data placement.
                </p>
              </div>
            </div>
          </div>
          <div className="space-y-2">
            {(v = t.domains) == null
              ? undefined
              : v.map((u) => (
                  <div
                    className="flex items-center justify-between p-3 bg-blueprint-bg-card rounded-lg border border-blueprint-border"
                    key={u.id}
                  >
                    <div className="flex items-center gap-3">
                      <_Component12 className="text-orange-400" size={16} />
                      <span className="font-medium text-blueprint-white">{u.name}</span>
                      <span className="px-1.5 py-0.5 text-[10px] rounded-sm bg-amber-500/20 text-amber-400 border border-amber-500/30">
                        Derived
                      </span>
                    </div>
                    <span className="text-sm text-blueprint-text-dim capitalize">{u.type}</span>
                  </div>
                ))}
          </div>
        </div>
      )}
      {T === "none" && !t.enabled && (
        <div className="p-6 bg-blueprint-bg-card rounded-lg border-2 border-dashed border-blueprint-border text-center">
          <_ className="mx-auto text-blueprint-text-dim mb-2" size={32} />
          <p className="text-blueprint-text-dim">Fault domains not configured</p>
          <p className="text-sm text-blueprint-text-dim mt-1">
            Multi-rack deployments do not require explicit fault domain configuration unless you need rack-level failure
            isolation.
          </p>
        </div>
      )}
      {T === "rack-level" && t.enabled && (
        <div className="space-y-4">
          {!d && (
            <div className="space-y-3">
              <label className="block text-sm font-medium text-blueprint-text-secondary">Fault Domain Mode</label>
              <div className="grid grid-cols-2 gap-3">
                {Ke.map(({ value: u, label: p, description: S }) => (
                  <button
                    onClick={() =>
                      n({
                        mode: u,
                      })
                    }
                    className={`p-4 rounded-lg border text-left transition-all ${t.mode === u ? "border-orange-500 bg-orange-500/10 ring-1 ring-orange-500" : "border-blueprint-border hover:border-blueprint-text-dim"}`}
                    key={u}
                  >
                    <div className="font-medium text-blueprint-white">{p}</div>
                    <div className="text-xs text-blueprint-text-dim mt-1">{S}</div>
                  </button>
                ))}
              </div>
            </div>
          )}
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <h4 className="font-medium text-blueprint-white">Configured Fault Domains</h4>
              <button
                onClick={M}
                className="flex items-center gap-2 px-3 py-1.5 bg-orange-500/20 text-orange-400 border border-orange-500/30 rounded-lg hover:bg-orange-500/30 transition-colors"
              >
                <_Component1 size={16} />
                Add Fault Domain
              </button>
            </div>
            {w.length === 0 && (
              <div className="p-4 bg-blueprint-bg-card rounded-lg border-2 border-dashed border-blueprint-border text-center">
                <p className="text-blueprint-text-dim">No rack-level fault domains configured</p>
              </div>
            )}
            {w.map((u) => {
              var p;
              return (
                <div className="p-4 bg-blueprint-bg-card rounded-lg border border-blueprint-border" key={u.id}>
                  <div className="grid grid-cols-3 gap-4">
                    <div>
                      <label className="block text-sm text-blueprint-text-secondary mb-1">
                        Domain Name <span className="text-red-400">*</span>
                      </label>
                      <input
                        type="text"
                        value={u.name}
                        onChange={(S) =>
                          z(u.id, {
                            name: S.target.value,
                          })
                        }
                        placeholder="fd-rack-1"
                        className="w-full px-3 py-2 bg-blueprint-bg-card border border-blueprint-border rounded-lg text-blueprint-white placeholder-blueprint-text-dim focus:border-orange-400 focus:ring-1 focus:ring-orange-400 outline-hidden"
                      />
                    </div>
                    <div>
                      <label className="block text-sm text-blueprint-text-secondary mb-1">Rack IDs</label>
                      <input
                        type="text"
                        value={((p = u.rackIds) == null ? undefined : p.join(", ")) || ""}
                        onChange={(S) =>
                          z(u.id, {
                            rackIds: S.target.value
                              .split(",")
                              .map((h) => h.trim())
                              .filter(Boolean),
                          })
                        }
                        placeholder="rack-01, rack-02"
                        className="w-full px-3 py-2 bg-blueprint-bg-card border border-blueprint-border rounded-lg text-blueprint-white placeholder-blueprint-text-dim focus:border-orange-400 focus:ring-1 focus:ring-orange-400 outline-hidden"
                      />
                    </div>
                    <div className="flex items-end justify-end">
                      <button
                        onClick={() => o(u.id)}
                        className="flex items-center gap-2 px-3 py-2 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
                      >
                        <_Component10 size={16} />
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
const Ye = [
  {
    id: "stretched",
    label: "Stretched Clusters",
    icon: _Component3,
    description: "Configure vSAN stretched clusters across two sites",
    color: "purple",
  },
  {
    id: "az",
    label: "Availability Zones",
    icon: _,
    description: "Configure fault domains and zone-based distribution",
    color: "emerald",
  },
  {
    id: "network",
    label: "Multi-Rack Network",
    icon: U,
    description: "Configure cross-rack network topology for multi-rack deployments",
    color: "cyan",
  },
  {
    id: "fd",
    label: "Fault Domains",
    icon: _Component12,
    description: "Configure failure containment boundaries for vSAN and compute",
    color: "orange",
  },
];
function lt() {
  var i;
  var m;
  var j;
  var L;
  var D;
  var G;
  var $;
  var F;
  var q;
  var X;
  var W;
  var K;
  var J;
  const t = we();
  const b = ke();
  const d = Ce();
  const w = R((N) => N.design.version);
  const n = R((N) => N.setActiveInstance);
  const M = Se();
  const z = P.useCallback(() => {
    n(null);
    M("/fleet");
  }, [n, M]);
  const o = R((N) => N.updateStretchedClusterConfig);
  const T = R((N) => N.updateAvailabilityZoneConfig);
  const v = R((N) => N.updateMultiRackNetworkConfig);
  const u = R((N) => N.updateFaultDomainConfig);
  const p = R((N) => N.toggleClusterStretched);
  const S = R((N) => N.updateClusterWitnessHost);
  const h = (d == null ? undefined : d.stretchedCluster) || Ae();
  const g = (d == null ? undefined : d.availabilityZones) || Te();
  const s = (d == null ? undefined : d.multiRackNetwork) || Le();
  const a = (d == null ? undefined : d.faultDomains) || Me();
  const l = P.useCallback(
    (N) => {
      o(N);
    },
    [o],
  );
  const c = P.useCallback(
    (N) => {
      T(N);
    },
    [T],
  );
  const x = P.useCallback(
    (N) => {
      v(N);
    },
    [v],
  );
  const A = P.useCallback(
    (N) => {
      u(N);
    },
    [u],
  );
  const [C, f] = P.useState("stretched");
  const k = P.useMemo(() => {
    var I;
    var B;
    var O;
    var Y;
    const N = [];
    const y = t.managementDomain.storageType.type;
    for (const H of t.managementDomain.clusters) {
      N.push({
        id: H.id,
        name: H.name,
        hostCount: H.hostCount,
        domainName: "Management Domain",
        domainType: "management",
        stretchedEnabled: ((I = H.stretchedCluster) == null ? undefined : I.enabled) || false,
        witnessHost: (B = H.stretchedCluster) == null ? undefined : B.witnessHost,
        storageType: y,
      });
    }
    for (const H of t.workloadDomains) {
      const pe = H.storageType.type;
      for (const Q of H.clusters) {
        N.push({
          id: Q.id,
          name: Q.name,
          hostCount: Q.hostCount,
          domainName: H.name,
          domainType: "workload",
          stretchedEnabled: ((O = Q.stretchedCluster) == null ? undefined : O.enabled) || false,
          witnessHost: (Y = Q.stretchedCluster) == null ? undefined : Y.witnessHost,
          storageType: pe,
        });
      }
    }
    return N;
  }, [t.managementDomain.clusters, t.managementDomain.storageType.type, t.workloadDomains]);
  const r = [
    h.enabled && "Stretched vSAN",
    g.enabled && `${((i = g.zones) == null ? undefined : i.length) || 0} Availability Zones`,
  ].filter(Boolean);
  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-linear-to-br from-purple-500/20 to-emerald-500/20 rounded-lg">
            <_Component13 className="text-blueprint-cyan" size={28} />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-blueprint-white">Enterprise Features</h1>
            <p className="text-blueprint-text-secondary">Configure advanced datacenter and availability features</p>
          </div>
          {t.isFleetInstance && (
            <button
              onClick={z}
              className="ml-4 inline-flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-lg border border-purple-500/40 text-purple-300 hover:bg-purple-500/10 transition-colors"
              title="Clear the instance context and return to the fleet page"
            >
              Editing fleet instance {t.instanceName} — back to Fleet Topology
            </button>
          )}
          {b && (
            <div className="flex items-center gap-2 px-3 py-1 bg-blueprint-cyan/10 border border-blueprint-cyan/30 rounded-full ml-4">
              <_Component14 size={16} className="text-blueprint-cyan" />
              <span className="text-sm text-blueprint-cyan font-medium">
                {t.instanceName}
                {!t.isFleetInstance && " (Primary)"}
              </span>
            </div>
          )}
        </div>
        {r.length > 0 && (
          <div className="flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/30 rounded-lg">
            <span className="text-emerald-400 font-medium">{r.join(" + ")}</span>
          </div>
        )}
      </div>
      <div className="flex items-start gap-3 p-4 bg-blue-500/10 border border-blue-500/30 rounded-lg mb-6">
        <E className="text-blue-400 shrink-0 mt-0.5" size={20} />
        <div>
          <h3 className="font-semibold text-blue-400 mb-1">Enterprise Configuration</h3>
          <p className="text-sm text-blue-300">
            These features are designed for enterprise deployments requiring high availability across multiple sites,
            racks, or datacenters. Availability Zones, racks, Multi-Rack Network and Fault Domains apply to every domain
            in this VCF instance, management and workload. Stretched clusters are enabled per cluster.
          </p>
        </div>
      </div>
      <div className="flex gap-2 mb-6 border-b border-blueprint-border pb-4">
        {Ye.map(({ id: N, label: y, icon: I, description: B, color: O }) => {
          var Y;
          var H;
          return (
            <button
              onClick={() => f(N)}
              className={`flex-1 p-4 rounded-lg border text-left transition-all ${C === N ? `border-${O}-500 bg-${O}-500/10` : "bg-blueprint-bg-card border-blueprint-border hover:border-blueprint-text-dim"}`}
              key={N}
            >
              <div className="flex items-center gap-3 mb-2">
                <I className={C === N ? `text-${O}-400` : "text-blueprint-text-dim"} size={24} />
                <span className="font-medium text-blueprint-white">{y}</span>
                {N === "stretched" && h.enabled && (
                  <span className="px-2 py-0.5 text-xs bg-purple-500/20 text-purple-400 rounded-sm">Enabled</span>
                )}
                {N === "az" && g.enabled && (
                  <span className="px-2 py-0.5 text-xs bg-emerald-500/20 text-emerald-400 rounded-sm">
                    {((Y = g.zones) == null ? undefined : Y.length) || 0} Zones
                  </span>
                )}
                {N === "fd" && a.enabled && (
                  <span className="px-2 py-0.5 text-xs bg-orange-500/20 text-orange-400 rounded-sm">
                    {((H = a.domains) == null ? undefined : H.length) || 0} FDs
                  </span>
                )}
              </div>
              <p className="text-sm text-blueprint-text-dim">{B}</p>
            </button>
          );
        })}
      </div>
      <div className="bg-blueprint-bg-card rounded-xl border border-blueprint-border p-6">
        {C === "stretched" && (
          <Ve
            config={h}
            onUpdate={l}
            managementSubnet={t.networkConfig.management.subnet}
            totalHostCount={t.managementDomain.clusters.reduce((N, y) => N + y.hostCount, 0)}
            hosts={t.managementDomain.clusters.flatMap((N) =>
              (N.hosts || []).map((y) => ({
                id: y.id,
                hostname: y.hostname,
                ipAddress: y.ipAddress,
                siteId: y.siteId,
              })),
            )}
            allClusters={k}
            onToggleClusterStretched={p}
            onUpdateClusterWitness={S}
            version={w}
          />
        )}
        {C === "az" && <Oe config={g} onUpdate={c} />}
        {C === "network" && (
          <We
            config={s}
            onUpdate={x}
            hosts={t.managementDomain.clusters.flatMap((N) => N.hosts || [])}
            racks={g.enabled ? ((m = g.zones) == null ? undefined : m.flatMap((N) => N.racks || [])) || [] : []}
          />
        )}
        {C === "fd" && <Je config={a} onUpdate={A} stretchedEnabled={h.enabled} />}
      </div>
      {(h.enabled || g.enabled) && (
        <div className="mt-6 p-4 bg-blueprint-bg-card rounded-xl border border-blueprint-border">
          <h3 className="font-semibold text-blueprint-white mb-4">Configuration Summary</h3>
          <div className="grid grid-cols-2 gap-4">
            {h.enabled && (
              <div className="p-4 bg-purple-500/5 border border-purple-500/20 rounded-lg">
                <div className="flex items-center gap-2 mb-3">
                  <_Component3 className="text-purple-400" size={20} />
                  <span className="font-medium text-purple-400">Stretched vSAN</span>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-blueprint-text-dim">Preferred Site:</span>
                    <span className="text-blueprint-white">
                      {((j = h.preferredSite) == null ? undefined : j.name) || "Not configured"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-blueprint-text-dim">Secondary Site:</span>
                    <span className="text-blueprint-white">
                      {((L = h.secondarySite) == null ? undefined : L.name) || "Not configured"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-blueprint-text-dim">Witness Location:</span>
                    <span className="text-blueprint-white">
                      {((D = h.witnessHost) == null ? undefined : D.location) || "Not configured"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-blueprint-text-dim">Storage Policy:</span>
                    <span className="text-blueprint-white">
                      PFTT={((G = h.stretchedStoragePolicy) == null ? undefined : G.pftt) || 1}, SFTT=
                      {(($ = h.stretchedStoragePolicy) == null ? undefined : $.sftt) ?? 1}
                    </span>
                  </div>
                </div>
              </div>
            )}
            {g.enabled && (
              <div className="p-4 bg-emerald-500/5 border border-emerald-500/20 rounded-lg">
                <div className="flex items-center gap-2 mb-3">
                  <_ className="text-emerald-400" size={20} />
                  <span className="font-medium text-emerald-400">Availability Zones</span>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-blueprint-text-dim">Zone Type:</span>
                    <span className="text-blueprint-white capitalize">
                      {((F = g.zoneType) == null ? undefined : F.replace("-", " ")) || "Not set"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-blueprint-text-dim">Zone Count:</span>
                    <span className="text-blueprint-white">{((q = g.zones) == null ? undefined : q.length) || 0}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-blueprint-text-dim">VM Placement:</span>
                    <span className="text-blueprint-white capitalize">
                      {((W = (X = g.zonePolicy) == null ? undefined : X.vmPlacement) == null
                        ? undefined
                        : W.replace(/-/g, " ")) || "Not set"}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-blueprint-text-dim">Data Redundancy:</span>
                    <span className="text-blueprint-white capitalize">
                      {((J = (K = g.zonePolicy) == null ? undefined : K.dataRedundancy) == null
                        ? undefined
                        : J.replace(/-/g, " ")) || "Not set"}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
export { lt as default };
