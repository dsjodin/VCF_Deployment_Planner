import { j as e } from "../vendor/reactflow.js";
import {
  E as _Component4,
  e as _Component5,
  r as Y,
  z as _Component2,
  aC as Z,
  q as W,
  T as _Component6,
  g as _Component7,
  N as _Component8,
} from "../vendor/icons.js";
import { a as d, m as ne, p as re, k as ae, q as le, b as x, F as p, r as ie } from "../main.jsx";
import { v as de, f as X, h as ce } from "../lib/hostAutofill.jsx";
import { F as _Component } from "./FlowCountLink.jsx";
import "../vendor/cjs-helpers.js";
import "../lib/getFirewallRules.jsx";
import "../lib/clusterStorage.jsx";
import "../lib/topologyModel.jsx";
const me = [
  {
    type: "new-fleet",
    icon: _Component4,
    title: "Deploy New VCF Fleet",
    description: "First Instance - Creates Fleet Manager",
    details: [
      "Deploys Fleet Manager appliance",
      "This instance becomes the primary",
      "Can add secondary instances later",
    ],
    color: "text-blueprint-cyan",
    bgColor: "bg-blueprint-bg-hover",
    borderColor: "border-blueprint-cyan",
    selectedBgColor: "bg-blueprint-cyan/10",
  },
  {
    type: "existing-fleet",
    icon: _Component5,
    title: "Add to Existing Fleet",
    description: "Additional Instance - Joins Fleet",
    details: ["Connects to existing Fleet Manager", "Becomes a secondary instance", "Shares fleet-wide policies"],
    color: "text-blue-400",
    bgColor: "bg-blueprint-bg-hover",
    borderColor: "border-blue-500",
    selectedBgColor: "bg-blue-500/10",
  },
];
function _Component3({ value: v, onChange: n }) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {me.map((r) => {
        const N = r.icon;
        const a = v === r.type;
        return (
          <button
            type="button"
            onClick={() => n(r.type)}
            className={`
              relative p-5 rounded-xl border-2 text-left transition-all
              ${a ? `${r.borderColor} ${r.selectedBgColor} ring-2 ring-offset-2 ring-offset-blueprint-bg ring-blueprint-cyan/50` : `border-blueprint-border hover:border-blueprint-text-dim ${r.bgColor}`}
            `}
            key={r.type}
          >
            {a && (
              <div
                className={`absolute top-3 right-3 w-5 h-5 rounded-full ${r.color.replace("text-", "bg-").replace("-400", "-500").replace("-secondary", "-dim")} flex items-center justify-center`}
              >
                <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path
                    fillRule="evenodd"
                    d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
            )}
            <div
              className={`w-12 h-12 rounded-lg ${r.selectedBgColor} ${r.color} flex items-center justify-center mb-3`}
            >
              <N size={24} />
            </div>
            <h3 className={`font-semibold ${a ? r.color : "text-blueprint-white"}`}>{r.title}</h3>
            <p className="text-sm text-blueprint-text-dim mt-1">{r.description}</p>
            <ul className="mt-3 space-y-1">
              {r.details.map((h) => (
                <li className="text-xs text-blueprint-text-dim flex items-center gap-1.5" key={h}>
                  <div
                    className={`w-1 h-1 rounded-full ${a ? r.color.replace("text-", "bg-") : "bg-blueprint-text-dim"}`}
                  />
                  {h}
                </li>
              ))}
            </ul>
          </button>
        );
      })}
    </div>
  );
}
function fe() {
  var M;
  var S;
  var D;
  var I;
  var V;
  var A;
  var T;
  var B;
  var E;
  var R;
  var L;
  var G;
  var P;
  const v = d((t) => t.design);
  const n = d(
    ne((t) => ({
      name: t.design.name,
      version: t.design.version,
      fleetConfig: t.design.fleetConfig,
      networkConfig: t.design.networkConfig,
      managementDomain: t.design.managementDomain,
      workloadDomains: t.design.workloadDomains,
      enterpriseConfig: t.design.enterpriseConfig,
    })),
  );
  const r = d((t) => t.setDeploymentType);
  const N = d((t) => t.updateFleetName);
  const a = d((t) => t.updateFleetManager);
  const h = d((t) => t.addFleetInstance);
  const g = d((t) => t.updateFleetInstance);
  const O = d((t) => t.removeFleetInstance);
  const F = d((t) => t.setActiveInstance);
  const w = re();
  const _ = (t) => {
    F(t);
    w("/enterprise");
  };
  const s = n.fleetConfig;
  const y = (s == null ? undefined : s.deploymentType) || "new-fleet";
  const J = ae(n.networkConfig);
  const Q = n.managementDomain.clusters.reduce((t, i) => t + i.hostCount, 0);
  const o = le(n);
  const C = Y.useMemo(() => {
    var t;
    if ((t = s == null ? undefined : s.vcfInstances) != null && t.length) {
      return de(
        {
          networkConfig: n.networkConfig,
          name: n.name,
        },
        s.vcfInstances.map((i) => ({
          id: i.id,
          name: i.name,
          networkConfig: i.networkConfig,
        })),
      );
    } else {
      return [];
    }
  }, [s == null ? undefined : s.vcfInstances, n.networkConfig, n.name]);
  const k = () => {
    var c;
    var b;
    var u;
    const t = X(n.networkConfig, "primary", n.name);
    if ((c = s == null ? undefined : s.vcfInstances) != null) {
      c.forEach((m) => {
        t.push(...X(m.networkConfig, m.id, m.name));
      });
    }
    const i =
      ((u = (b = n.networkConfig) == null ? undefined : b.management) == null ? undefined : u.subnet) ||
      "10.0.100.0/24";
    return ce(i, t);
  };
  return (
    <div className="p-8">
      <h1 className="text-3xl font-bold text-blueprint-white mb-2">VCF Fleet Topology</h1>
      <p className="text-blueprint-text-dim mb-2 bp-mono text-sm">
        Configure multi-instance VCF fleet management with centralized operations and NSX Federation.
      </p>
      {x(n.version) && (
        <div className="mb-8">
          <_Component design={v} tag="multi-site" feature="multi-site / federation" />
        </div>
      )}
      {x(n.version) && (
        <div className="bp-card p-6 mb-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-blueprint-cyan/20 border border-blueprint-cyan/30 rounded-lg">
              <_Component2 className="w-5 h-5 text-blueprint-cyan" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-blueprint-white">Fleet Lifecycle (VCF Management Services)</h2>
              <p className="text-sm text-blueprint-text-dim">VCF 9.1 — no standalone Fleet Manager appliance</p>
            </div>
          </div>
          <p className="text-sm text-blueprint-text-secondary">
            In VCF 9.1 the standalone Fleet Manager appliance is replaced by Fleet Lifecycle and SDDC Lifecycle services
            running inside the VCF Management Services (VCFMS) cluster on the primary instance. There is no separate
            appliance to size or address here — VCFMS is configured on the Management page. Multi-instance fleet design
            below is unchanged.
          </p>
        </div>
      )}
      {!x(n.version) && (
        <div className="bp-card p-6 mb-6">
          <h2 className="bp-section-title">Deployment Type</h2>
          <p className="text-sm text-blueprint-text-dim mb-4">
            Choose how this VCF instance will be deployed and managed.
          </p>
          <_Component3 value={y} onChange={r} />
        </div>
      )}
      <div className="bp-card p-6 mb-6">
        <div className="flex items-center gap-3 mb-3">
          <div className="p-2 bg-purple-500/20 border border-purple-500/30 rounded-lg">
            <_Component4 className="w-5 h-5 text-purple-400" />
          </div>
          <div>
            <h2 className="text-lg font-semibold text-blueprint-white">Fleet Name</h2>
            <p className="text-sm text-blueprint-text-dim">Identifies this fleet across all instances and exports</p>
          </div>
        </div>
        <input
          type="text"
          value={(s == null ? undefined : s.fleetName) || ""}
          onChange={(t) => N(t.target.value)}
          className="bp-input w-full md:w-1/2"
          placeholder="My VCF Fleet"
        />
      </div>
      {!x(n.version) && y === "new-fleet" && (
        <div className="bp-card p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-blueprint-cyan/20 border border-blueprint-cyan/30 rounded-lg">
              <_Component4 className="w-5 h-5 text-blueprint-cyan" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-blueprint-white">VCF Fleet Manager</h2>
              <p className="text-sm text-blueprint-text-dim">Central management appliance for fleet operations</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            <div>
              <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">Hostname</label>
              <input
                type="text"
                value={(s == null ? undefined : s.fleetManager.hostname) ?? ""}
                onChange={(t) =>
                  a({
                    hostname: t.target.value,
                  })
                }
                className="bp-input"
                placeholder={`fleet-manager.${J}`}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">IP Address</label>
              <input
                type="text"
                value={(s == null ? undefined : s.fleetManager.ipAddress) ?? ""}
                onChange={(t) =>
                  a({
                    ipAddress: t.target.value,
                  })
                }
                className="bp-input"
                placeholder="10.0.100.50"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">Placement</label>
              <select
                value={(s == null ? undefined : s.fleetManager.placement) ?? "management-domain"}
                onChange={(t) =>
                  a({
                    placement: t.target.value,
                  })
                }
                className="bp-input"
              >
                <option value="management-domain">Management Domain</option>
                <option value="dedicated">Dedicated Infrastructure</option>
              </select>
            </div>
            {((S = (M = n.enterpriseConfig) == null ? undefined : M.stretchedCluster) == null
              ? undefined
              : S.enabled) === true && (
              <div>
                <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">
                  Site Affinity (stretched)
                </label>
                <select
                  value={(s == null ? undefined : s.fleetManager.siteAffinity) ?? "none"}
                  onChange={(t) =>
                    a({
                      siteAffinity: t.target.value,
                    })
                  }
                  className="bp-input"
                  title="vSphere HA should-run-on placement for the Fleet Manager VM across the stretched sites"
                >
                  <option value="none">No preference</option>
                  <option value="preferred-site">
                    {((D = n.enterpriseConfig.stretchedCluster.preferredSite) == null ? undefined : D.name) ||
                      "Preferred site"}
                  </option>
                  <option value="secondary-site">
                    {((I = n.enterpriseConfig.stretchedCluster.secondarySite) == null ? undefined : I.name) ||
                      "Secondary site"}
                  </option>
                </select>
              </div>
            )}
            <div>
              <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">vCPU</label>
              <input
                type="number"
                value={(s == null ? undefined : s.fleetManager.vcpu) ?? p.vcpu}
                onChange={(t) =>
                  a({
                    vcpu: parseInt(t.target.value) || p.vcpu,
                  })
                }
                className="bp-input"
                min={2}
                max={32}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">Memory (GB)</label>
              <input
                type="number"
                value={(s == null ? undefined : s.fleetManager.memoryGB) ?? p.ramGB}
                onChange={(t) =>
                  a({
                    memoryGB: parseInt(t.target.value) || p.ramGB,
                  })
                }
                className="bp-input"
                min={8}
                max={128}
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">Storage (GB)</label>
              <input
                type="number"
                value={(s == null ? undefined : s.fleetManager.storageGB) ?? p.storageGB}
                onChange={(t) =>
                  a({
                    storageGB: parseInt(t.target.value) || p.storageGB,
                  })
                }
                className="bp-input"
                min={100}
                max={1000}
              />
            </div>
            <div className="flex items-end">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={(s == null ? undefined : s.fleetManager.enabled) ?? false}
                  onChange={(t) =>
                    a({
                      enabled: t.target.checked,
                    })
                  }
                  className="w-5 h-5 rounded-sm border-blueprint-border bg-blueprint-bg-hover text-blueprint-cyan focus:ring-blueprint-cyan"
                />
                <span className="text-sm font-medium text-blueprint-text-secondary">Deploy Fleet Manager</span>
              </label>
            </div>
          </div>
        </div>
      )}
      {!x(n.version) && y === "existing-fleet" && (
        <div className="bp-card p-6 mb-6">
          <div className="flex items-center gap-3 mb-4">
            <div className="p-2 bg-blue-500/20 border border-blue-500/30 rounded-lg">
              <Z className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-blueprint-white">Connect to Existing Fleet</h2>
              <p className="text-sm text-blueprint-text-dim">Provide the Fleet Manager URL to join an existing fleet</p>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">Fleet Manager URL</label>
              <input
                type="text"
                value={(s == null ? undefined : s.fleetManager.existingFleetManagerUrl) || ""}
                onChange={(t) =>
                  a({
                    existingFleetManagerUrl: t.target.value,
                  })
                }
                className="bp-input"
                placeholder="https://fleet-manager.vcf.example.com"
              />
              <p className="text-xs text-blueprint-text-dim mt-1">URL of the existing Fleet Manager to connect to</p>
            </div>
            <div>
              <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">Instance Role</label>
              <select className="bp-input" defaultValue="secondary" disabled={true}>
                <option value="secondary">Secondary Instance</option>
              </select>
              <p className="text-xs text-blueprint-text-dim mt-1">Additional instances join as secondary</p>
            </div>
          </div>
        </div>
      )}
      <div className="bp-card p-6 mb-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-blue-500/20 border border-blue-500/30 rounded-lg">
              <W className="w-5 h-5 text-blue-400" />
            </div>
            <div>
              <h2 className="text-lg font-semibold text-blueprint-white">VCF Instances</h2>
              <p className="text-sm text-blueprint-text-dim">Configure managed VCF deployments in the fleet</p>
            </div>
          </div>
          <button onClick={() => h()} className="bp-btn-primary">
            <_Component5 size={16} />
            Add Instance
          </button>
        </div>
        <div className="mb-4 p-4 bg-blueprint-cyan/10 border border-blueprint-cyan/30 rounded-lg">
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2 py-0.5 bg-blueprint-cyan text-blueprint-bg text-xs font-medium rounded-sm">
              Current
            </span>
            <span className="font-medium text-blueprint-white">{n.name}</span>
          </div>
          <div className="grid grid-cols-4 gap-4 text-sm text-blueprint-text-secondary">
            <div>
              <span className="text-blueprint-text-dim">Location:</span> Primary Site
            </div>
            <div>
              <span className="text-blueprint-text-dim">Version:</span> VCF {n.version}
            </div>
            <div>
              <span className="text-blueprint-text-dim">Mgmt Hosts:</span> {Q}
              {n.managementDomain.clusters.length > 1 && (
                <span className="text-blueprint-text-dim ml-1">({n.managementDomain.clusters.length} clusters)</span>
              )}
            </div>
            <div>
              <span className="text-blueprint-text-dim">Workload Domains:</span> {n.workloadDomains.length}
            </div>
          </div>
          <div className="mt-3 flex items-center gap-3">
            <button
              onClick={() => {
                F(null);
                w("/enterprise");
              }}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-lg border border-blueprint-cyan/40 text-blueprint-cyan hover:bg-blueprint-cyan/10 transition-colors"
              title="Edit this instance's Enterprise Features (stretched cluster, availability zones, fault domains)"
            >
              <_Component2 size={14} />
              Enterprise Features
            </button>
            {((A = (V = n.enterpriseConfig) == null ? undefined : V.stretchedCluster) == null
              ? undefined
              : A.enabled) === true && (
              <span
                className="inline-flex items-center gap-1 px-2.5 py-1 text-xs rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30"
                title="This instance is a stretched cluster across two sites with a witness"
              >
                Stretched:{" "}
                {((T = n.enterpriseConfig.stretchedCluster.preferredSite) == null ? undefined : T.name) || "Site A"} to{" "}
                {((B = n.enterpriseConfig.stretchedCluster.secondarySite) == null ? undefined : B.name) || "Site B"} +
                witness
              </span>
            )}
          </div>
        </div>
        {C.length > 0 && (
          <div className="mb-4 p-4 bg-blueprint-amber/10 border border-blueprint-amber/30 rounded-lg">
            <div className="flex items-start gap-3">
              <_Component6 className="w-5 h-5 text-blueprint-amber shrink-0 mt-0.5" />
              <div className="flex-1">
                <h3 className="font-medium text-blueprint-amber mb-2">IP Range Conflicts Detected</h3>
                <ul className="space-y-2">
                  {C.map((t) => (
                    <li className="text-sm text-blueprint-amber/90" key={`${t.message}-${t.overlapStart}`}>
                      <span className="font-medium">{t.message}</span>
                      <span className="block text-xs text-blueprint-amber/70 mt-0.5">
                        Overlapping IPs: {t.overlapStart} - {t.overlapEnd}
                      </span>
                    </li>
                  ))}
                </ul>
                {k() && (
                  <p className="mt-3 text-xs text-blueprint-text-secondary">
                    <span className="font-medium">Tip:</span> Consider using subnet{" "}
                    <code className="px-1 py-0.5 bg-blueprint-bg rounded-sm text-blueprint-cyan">{k()}</code> for the
                    next instance to avoid conflicts.
                  </p>
                )}
              </div>
            </div>
          </div>
        )}
        {s != null && s.vcfInstances && s.vcfInstances.length > 0 ? (
          <div className="space-y-3">
            {s.vcfInstances.map((t) => {
              var b;
              var u;
              var m;
              var z;
              var $;
              var H;
              var U;
              const i =
                (b = t.managementDomain) != null && b.clusters
                  ? t.managementDomain.clusters.reduce((l, K) => l + K.hostCount, 0)
                  : t.managementDomainHosts || 4;
              const c = ((u = t.workloadDomains) == null ? undefined : u.length) ?? (t.workloadDomainCount || 0);
              return (
                <div className="p-4 bg-blueprint-bg-hover border border-blueprint-border rounded-lg" key={t.id}>
                  <div className="flex items-start justify-between">
                    <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-blueprint-text-dim mb-1">Instance Name</label>
                        <input
                          type="text"
                          value={t.name}
                          onChange={(l) =>
                            g(t.id, {
                              name: l.target.value,
                            })
                          }
                          className="bp-input text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-blueprint-text-dim mb-1">Location</label>
                        <input
                          type="text"
                          value={t.location}
                          onChange={(l) =>
                            g(t.id, {
                              location: l.target.value,
                            })
                          }
                          className="bp-input text-sm"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-blueprint-text-dim mb-1">Role</label>
                        <span
                          className="inline-block px-3 py-1.5 rounded-lg border text-sm font-medium bg-blue-500/20 text-blue-400 border-blue-500/30"
                          title="Fleet instances added here are always secondary. The primary instance is your main design."
                        >
                          Secondary
                        </span>
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-blueprint-text-dim mb-1">
                          SDDC Manager FQDN
                        </label>
                        <input
                          type="text"
                          value={t.sddcManagerFqdn}
                          onChange={(l) =>
                            g(t.id, {
                              sddcManagerFqdn: l.target.value,
                            })
                          }
                          className="bp-input text-sm"
                          placeholder="sddc-manager.site.local"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-blueprint-text-dim mb-1">VCF Version</label>
                        <select
                          value={t.vcfVersion}
                          onChange={(l) =>
                            g(t.id, {
                              vcfVersion: l.target.value,
                            })
                          }
                          className="bp-input text-sm"
                        >
                          {ie().map((l) => (
                            <option value={l.version} key={l.version}>
                              {l.displayName}
                            </option>
                          ))}
                        </select>
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-blueprint-text-dim mb-1">
                          Mgmt Domain Hosts
                        </label>
                        <div className="px-3 py-2 text-sm bg-blueprint-bg rounded-lg text-blueprint-text-secondary border border-blueprint-border">
                          {i}
                          {((m = t.managementDomain) == null ? undefined : m.clusters) &&
                            t.managementDomain.clusters.length > 1 && (
                              <span className="text-blueprint-text-dim ml-1">
                                ({t.managementDomain.clusters.length} clusters)
                              </span>
                            )}
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-blueprint-text-dim mb-1">
                          Workload Domains
                        </label>
                        <div className="px-3 py-2 text-sm bg-blueprint-bg rounded-lg text-blueprint-text-secondary border border-blueprint-border">
                          {c}
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => O(t.id)}
                      className="ml-4 p-2 text-blueprint-amber hover:bg-blueprint-amber/10 rounded-lg transition-colors"
                      title="Remove instance"
                    >
                      <_Component7 size={18} />
                    </button>
                  </div>
                  <div className="mt-3 flex items-center gap-3">
                    <button
                      onClick={() => _(t.id)}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 text-sm rounded-lg border border-blueprint-cyan/40 text-blueprint-cyan hover:bg-blueprint-cyan/10 transition-colors"
                      title="Edit this instance's Enterprise Features (stretched cluster, availability zones, fault domains)"
                    >
                      <_Component2 size={14} />
                      Enterprise Features
                    </button>
                    {(($ = (z = t.enterpriseConfig) == null ? undefined : z.stretchedCluster) == null
                      ? undefined
                      : $.enabled) === true && (
                      <span
                        className="inline-flex items-center gap-1 px-2.5 py-1 text-xs rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/30"
                        title="This instance is a stretched cluster across two sites with a witness"
                      >
                        Stretched:{" "}
                        {((H = t.enterpriseConfig.stretchedCluster.preferredSite) == null ? undefined : H.name) ||
                          "Site A"}{" "}
                        to{" "}
                        {((U = t.enterpriseConfig.stretchedCluster.secondarySite) == null ? undefined : U.name) ||
                          "Site B"}{" "}
                        + witness
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-8 text-blueprint-text-dim">
            <W className="w-12 h-12 mx-auto mb-2 opacity-50" />
            <p>No additional VCF instances configured</p>
          </div>
        )}
      </div>
      {(s == null ? undefined : s.enabled) &&
        ((R = (E = n.enterpriseConfig) == null ? undefined : E.stretchedCluster) == null ? undefined : R.enabled) !==
          true &&
        ((L = s.vcfInstances) == null ||
          !L.some((t) => {
            var i;
            var c;
            return (
              ((c = (i = t.enterpriseConfig) == null ? undefined : i.stretchedCluster) == null
                ? undefined
                : c.enabled) === true
            );
          })) && (
          <div className="bp-card p-4 mb-6">
            <div className="flex items-center gap-3">
              <_Component2 className="w-5 h-5 text-purple-400" />
              <div>
                <p className="text-sm font-medium text-purple-300">Metro / stretched instances</p>
                <p className="text-xs text-blueprint-text-dim">
                  Any fleet instance — including this first one — can be a metro stretched cluster across two sites. Use
                  the <strong className="text-blueprint-white">Enterprise Features</strong> button on an instance card
                  to configure its sites, witness, and latency budgets.
                </p>
              </div>
            </div>
          </div>
        )}
      {((G = s == null ? undefined : s.nsxFederation) == null ? undefined : G.enabled) && (
        <div className="bp-card p-4 mb-6">
          <div className="flex items-center gap-3">
            <_Component8 className="w-5 h-5 text-green-400" />
            <div>
              <p className="text-sm font-medium text-green-300">NSX Federation Enabled</p>
              <p className="text-xs text-blueprint-text-dim">
                Configure Global Managers, Local Managers, and Stretched Networks on the{" "}
                <a href="/nsx" className="text-blueprint-cyan hover:underline">
                  NSX Networking
                </a>{" "}
                page (Federation tab).
              </p>
            </div>
          </div>
        </div>
      )}
      {o && (
        <div className="bg-linear-to-r from-blueprint-bg-card to-blueprint-cyan/20 rounded-xl border border-blueprint-cyan/30 p-6 text-white mb-6">
          <h2 className="text-lg font-semibold mb-4 text-blueprint-cyan">Aggregate Fleet Resources</h2>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            <div className="bg-blueprint-bg/50 rounded-lg p-3 border border-blueprint-border">
              <div className="text-2xl font-bold text-blueprint-white bp-mono">{o.totalHosts}</div>
              <div className="text-sm text-blueprint-text-dim">Total Hosts</div>
            </div>
            <div className="bg-blueprint-bg/50 rounded-lg p-3 border border-blueprint-border">
              <div className="text-2xl font-bold text-blueprint-white bp-mono">{o.totalCpu.toLocaleString()}</div>
              <div className="text-sm text-blueprint-text-dim">Total pCPUs</div>
            </div>
            <div className="bg-blueprint-bg/50 rounded-lg p-3 border border-blueprint-border">
              <div className="text-2xl font-bold text-blueprint-white bp-mono">{(o.totalRamGB / 1024).toFixed(1)}</div>
              <div className="text-sm text-blueprint-text-dim">Memory (TB)</div>
            </div>
            <div className="bg-blueprint-bg/50 rounded-lg p-3 border border-blueprint-border">
              <div className="text-2xl font-bold text-blueprint-white bp-mono">{o.totalStorageTB.toFixed(1)}</div>
              <div className="text-sm text-blueprint-text-dim">Storage (TB)</div>
            </div>
            <div className="bg-blueprint-bg/50 rounded-lg p-3 border border-blueprint-border">
              <div className="text-2xl font-bold text-blueprint-white bp-mono">{o.totalWorkloadDomains}</div>
              <div className="text-sm text-blueprint-text-dim">Workload Domains</div>
            </div>
            <div className="bg-blueprint-bg/50 rounded-lg p-3 border border-blueprint-border">
              <div className="text-2xl font-bold text-blueprint-white bp-mono">
                {1 + (((P = s == null ? undefined : s.vcfInstances) == null ? undefined : P.length) || 0)}
              </div>
              <div className="text-sm text-blueprint-text-dim">VCF Instances</div>
            </div>
          </div>
        </div>
      )}
      <div className="mt-6 p-4 bg-blueprint-cyan/10 rounded-lg border border-blueprint-cyan/30">
        <h3 className="font-semibold text-blueprint-cyan mb-2">About VCF Fleet Topology</h3>
        <ul className="text-sm text-blueprint-text-secondary space-y-1">
          <li>
            {x(n.version) ? (
              <e.Fragment>
                <strong className="text-blueprint-white">Fleet Lifecycle (VCFMS):</strong> In VCF 9.1 fleet management
                runs inside the VCF Management Services cluster on the primary instance — no standalone Fleet Manager
                appliance
              </e.Fragment>
            ) : (
              <e.Fragment>
                <strong className="text-blueprint-white">Fleet Manager:</strong> Centralized appliance for managing
                multiple VCF instances
              </e.Fragment>
            )}
          </li>
          <li>
            <strong className="text-blueprint-white">VCF Instances:</strong> Individual SDDC deployments that can be
            managed as a fleet
          </li>
          <li>
            <strong className="text-blueprint-white">NSX Federation:</strong> Configured on the NSX Networking page
            (Federation tab)
          </li>
          <li>
            <strong className="text-blueprint-white">Metro / stretched instances:</strong> Per-instance Enterprise
            Features (stretched cluster across two sites + witness) — open via the instance card
          </li>
          <li>
            <strong className="text-blueprint-white">Aggregate Resources:</strong> Combined view of all compute,
            storage, and network resources
          </li>
        </ul>
      </div>
    </div>
  );
}
export { fe as default };
