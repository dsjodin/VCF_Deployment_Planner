import { j as e } from "../vendor/reactflow.js";
import {
  DEFAULT_AUTOMATION_INTERNAL_CIDR,
  DEFAULT_VCFMS_INTERNAL_CIDR,
  INTERNAL_CIDRS,
  VCFMS_MIN_IPS,
  VCFMS_RECOMMENDED_IPS,
  vcfmsPoolSize,
  AUTOMATION_MIN_IPS,
  automationRange,
  VCF_OPS_LB_NOTE,
  VCF_OPS_LOAD_BALANCERS,
} from "../vcfx/vcfServices.js";
import { VCENTER_STORAGE_SIZES, vcenterStorageGB, vcenterStorageSize } from "../vcfx/vcenter.js";
import {
  z as _Component6,
  aj as tt,
  d as Ve,
  af as Ke,
  ai as De,
  r as L,
  v as st,
  q as We,
  N as Qe,
  as as nt,
  E as rt,
  b5 as Ue,
  W as _Component7,
  ab as Ae,
  C as Se,
  R as lt,
  ah as _Component9,
} from "../vendor/icons.js";
import {
  a6 as dt,
  b as Be,
  a as Z,
  Y as ct,
  a9 as ot,
  f as $e,
  h as Te,
  j as Ye,
  aa as He,
  ab as _e,
  ac as xt,
  ad as mt,
  ae as Ge,
  D as ut,
  m as pt,
  af as Le,
  ag as we,
  ah as Re,
  k as Ze,
  ai as Ie,
} from "../main.jsx";
import { O as Je } from "./StorageClusterPanel.jsx";
import { p as bt, i as Me, c as Fe, j as ht } from "../lib/hostAutofill.jsx";
import { g as gt } from "../lib/nsxHelpers.jsx";
import "../vendor/cjs-helpers.js";
function vt(l) {
  const d = dt();
  return Be(l ?? "") && d;
}
const jt =
  "VCF 9.1.1 VCFMS sizing is taken from Broadcom’s VCF 9.1.1 Planning and Preparation Workbook (published 11 Sep 2026).";
const yt = [
  {
    model: "simple",
    icon: _Component6,
    title: "Simple",
    useCase: 'Broadcom scopes it as a "Smaller footprint for testing and proof of concept deployments."',
    controlPlane: {
      glyphs: 1,
      label: "1 control plane node",
      variable: false,
    },
    workers: {
      glyphs: 3,
      label: "3 worker nodes",
      variable: false,
    },
    consequence:
      'Per Broadcom, "Loss of the single control plane node would require redeploying the cluster and restoring from backup."',
    color: "text-blue-400",
    borderColor: "border-blue-500",
    selectedBgColor: "bg-blue-500/10",
    badgeColor: "bg-blue-500",
    nodeFillColor: "bg-blue-500",
    nodeBorderColor: "border-blue-500",
  },
  {
    model: "ha",
    icon: tt,
    title: "High Availability",
    useCase: 'Broadcom states it gives "High availability for the control plane and worker nodes."',
    controlPlane: {
      glyphs: 3,
      label: "3 control plane nodes",
      variable: false,
    },
    workers: {
      glyphs: 3,
      label: "Worker node count depends on the chosen deployment size",
      variable: true,
    },
    consequence: 'Per Broadcom, HA "Requires additional resources."',
    color: "text-green-400",
    borderColor: "border-green-500",
    selectedBgColor: "bg-green-500/10",
    badgeColor: "bg-green-500",
    nodeFillColor: "bg-green-500",
    nodeBorderColor: "border-green-500",
  },
];
function _Component2({ tier: l, tierName: d, filled: H, option: A, isSelected: m }) {
  const O = m ? A.nodeFillColor : "bg-blueprint-text-dim";
  const se = m ? A.nodeBorderColor : "border-blueprint-border";
  return (
    <div className="flex items-center gap-3">
      <span className="w-24 shrink-0 text-[10px] uppercase tracking-wider text-blueprint-text-dim bp-mono">{d}</span>
      <div className="flex items-center gap-1.5" aria-hidden="true">
        {Array.from(
          {
            length: l.glyphs,
          },
          (f, ie) => (
            <div
              className={
                H
                  ? `w-6 h-6 rounded-sm ${O}`
                  : `w-6 h-6 rounded-sm border ${se} ${l.variable ? "border-dashed" : ""} bg-blueprint-bg-hover`
              }
              key={ie}
            />
          ),
        )}
        {l.variable && <span className="text-xs text-blueprint-text-dim bp-mono">…n</span>}
      </div>
    </div>
  );
}
function _Component3() {
  const l = Z((O) => O.design.version);
  const d = ct(l ?? "");
  const H = Z((O) => O.design.vcfmsDeploymentModel);
  const A = Z((O) => O.setVcfmsDeploymentModel);
  if (vt(l)) {
    return (
      <div className="bp-card p-6 mb-6">
        <h2 className="text-sm font-semibold text-blueprint-text-secondary mb-1">
          VCF Management Services Deployment Model
        </h2>
        <p className="text-sm text-blueprint-text-dim mb-4">
          VCFMS runs as a cluster in the management domain. Choose the control-plane topology — the choice is recorded
          on the design, drives the VCFMS validation advisories, and sets the VCFMS footprint stated in the Upgrade Plan
          export. It also drives the appliance sizing below — Simple bills the Small VCFMS cluster, High Availability
          the Medium one.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {yt.map((O) => {
            const se = ot.SimpleSmall.worker.firstInstanceNodeCount;
            const f =
              d && O.model === "simple"
                ? {
                    ...O,
                    workers: {
                      glyphs: se,
                      label: `${se} worker nodes (Day 0)`,
                      variable: false,
                    },
                  }
                : O;
            const _Component = f.icon;
            const I = H === f.model;
            return (
              <button
                type="button"
                aria-pressed={I}
                onClick={() => A(f.model)}
                className={`
                relative p-5 rounded-xl border-2 text-left transition-all
                focus-visible:ring-2 focus-visible:ring-offset-2
                focus-visible:ring-offset-blueprint-bg focus-visible:ring-blueprint-white
                ${I ? `${f.borderColor} ${f.selectedBgColor} ring-2 ring-offset-2 ring-offset-blueprint-bg ring-blueprint-cyan/50` : "border-blueprint-border hover:border-blueprint-text-dim bg-blueprint-bg-hover"}
              `}
                key={f.model}
              >
                {I && (
                  <div
                    className={`absolute top-3 right-3 w-5 h-5 rounded-full ${f.badgeColor} flex items-center justify-center`}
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
                  className={`w-12 h-12 rounded-lg ${f.selectedBgColor} ${f.color} flex items-center justify-center mb-3`}
                >
                  <_Component size={24} />
                </div>
                <h3 className={`font-semibold ${I ? f.color : "text-blueprint-white"}`}>{f.title}</h3>
                <p className="text-sm text-blueprint-text-dim mt-1">{f.useCase}</p>
                <div className="mt-4 space-y-2 rounded-lg border border-blueprint-border/60 bg-blueprint-bg/40 p-3">
                  <_Component2 tier={f.controlPlane} tierName="Control plane" filled={true} option={f} isSelected={I} />
                  <_Component2 tier={f.workers} tierName="Workers" filled={false} option={f} isSelected={I} />
                </div>
                <ul className="mt-3 space-y-1">
                  {[f.controlPlane.label, f.workers.label, f.consequence].map((g) => (
                    <li className="text-xs text-blueprint-text-dim flex items-start gap-1.5" key={g}>
                      <div
                        className={`w-1 h-1 mt-1.5 shrink-0 rounded-full ${I ? f.nodeFillColor : "bg-blueprint-text-dim"}`}
                      />
                      {g}
                    </li>
                  ))}
                </ul>
              </button>
            );
          })}
        </div>
        {d && (
          <p className="mt-4 text-xs text-blueprint-text-dim" data-testid="vcfms-911-source-note">
            {jt}
          </p>
        )}
        {!H && (
          <p className="mt-4 text-sm text-amber-400">
            No model recorded yet — pick one so the design states the VCFMS footprint.
          </p>
        )}
      </div>
    );
  } else {
    return null;
  }
}
function Nt({ embedded: l } = {}) {
  var le;
  var ge;
  const d = Z((u) => u.sizing);
  const H = Z((u) => u.design.version);
  const A = Z((u) => u.design.vcfmsDeploymentModel);
  const m = Z((u) => u.updateActiveInstanceDeploymentModel);
  const O = Z((u) => u.setActiveInstanceOverridePerComponent);
  const se = Z((u) => u.updateActiveInstanceAppliance);
  const f = $e();
  const ie = Te();
  const I = f.managementDomain.operationsAndAutomation;
  const g = Ye();
  const v =
    ((le = g == null ? undefined : g.stretchedCluster) == null ? undefined : le.enabled) ||
    ((ge = g == null ? undefined : g.availabilityZones) == null ? undefined : ge.enabled) ||
    (g != null && !!g.multiRackNetwork);
  const h = f.managementDomain.applianceIPs;
  const me = f.managementDomain.clusters;
  const pe = me.length > 1;
  const ye = Z((u) => u.updateApplianceClusterPlacement);
  // VCF 9.1: the installer deploys VCF Operations and its cloud proxy (collector) new on the first
  // instance (workbook Deploy Management Domain 161-180), so they cannot be excluded there.
  const opsRequired = Be(H) && f.isFirstInstance !== false;
  const cannotExclude = (u) => opsRequired && (u === "vcfOperations" || u === "vcfOperationsCollector");
  const $ = (u) => {
    switch (u) {
      case "ha":
        return "bg-green-500/20 text-green-400 border-green-500/30";
      case "simple":
        return "bg-blue-500/20 text-blue-400 border-blue-500/30";
      case "exclude":
        return "bg-amber-500/20 text-amber-400 border-amber-500/30";
    }
  };
  return (
    <div className={l ? "" : "p-8"}>
      {!l && (
        <e.Fragment>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl font-bold text-blueprint-white">VCF Operations & Automation</h1>
            {ie && (
              <div className="flex items-center gap-2 px-3 py-1 bg-blueprint-cyan/10 border border-blueprint-cyan/30 rounded-full">
                <Ve size={16} className="text-blueprint-cyan" />
                <span className="text-sm text-blueprint-cyan font-medium">
                  {f.instanceName}
                  {!f.isFleetInstance && " (Primary)"}
                </span>
              </div>
            )}
          </div>
          <p className="text-blueprint-text-dim mb-8 bp-mono text-sm">
            Configure deployment mode for each VCF appliance. Use "Override per component" for mixed deployment modes.
          </p>
        </e.Fragment>
      )}
      {ie && !f.isFirstInstance ? (
        <div className="mb-6 p-6 bg-blueprint-bg-card rounded-lg border border-blueprint-border">
          <div className="flex items-start gap-3">
            <Ke className="text-amber-400 mt-0.5 shrink-0" size={24} />
            <div>
              <h3 className="font-semibold text-amber-400 mb-2">Not Applicable for Secondary Instances</h3>
              <p className="text-sm text-blueprint-text-secondary mb-3">
                VCF Operations & Automation appliances are <strong>fleet-wide services</strong> deployed only on the
                primary VCF instance. They are not duplicated per-instance — the primary instance's deployment manages
                monitoring, automation, and identity for the entire fleet.
              </p>
              <p className="text-sm text-blueprint-text-dim">
                This secondary instance has its own <strong>SDDC Manager</strong>, <strong>vCenter Server</strong>,{" "}
                <strong>NSX Manager</strong>, and <strong>NSX Edge</strong> nodes — configure those on the{" "}
                <strong>Management VMs</strong> page.
              </p>
            </div>
          </div>
        </div>
      ) : (
        <e.Fragment>
          <div className="bp-card p-6 mb-6">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">
                  Appliance Deployment Model
                </label>
                <select value={I.deploymentModel} onChange={(u) => m(u.target.value)} className="bp-input">
                  <option value="deploy-ha">Deploy HA (High Availability)</option>
                  <option value="deploy-simple">Deploy Simple (Single Node)</option>
                  {(!opsRequired || I.deploymentModel === "exclude") && (
                    <option value="exclude">
                      {opsRequired ? "Exclude All (not allowed: VCF Operations is required in 9.1)" : "Exclude All"}
                    </option>
                  )}
                </select>
              </div>
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={I.overridePerComponent}
                  onChange={(u) => O(u.target.checked)}
                  className="w-5 h-5 rounded-sm border-blueprint-border bg-blueprint-bg-hover text-blueprint-cyan focus:ring-blueprint-cyan"
                />
                <span className="font-medium text-blueprint-text-secondary">Override per component</span>
              </label>
            </div>
            {!I.overridePerComponent && (
              <p className="mt-3 text-sm text-blueprint-text-dim">
                All appliances will use the selected deployment model. Enable "Override per component" for granular
                control.
              </p>
            )}
          </div>
          <_Component3 />
          <div className="bp-card overflow-hidden">
            <table className="w-full">
              <thead className="bg-blueprint-bg-hover border-b border-blueprint-border">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-blueprint-cyan uppercase tracking-wider">
                    Component
                  </th>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-blueprint-cyan uppercase tracking-wider">
                    Mode
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-blueprint-cyan uppercase tracking-wider">
                    Nodes
                  </th>
                  {v && (
                    <th className="px-6 py-4 text-center text-sm font-semibold text-blueprint-cyan uppercase tracking-wider">
                      Site
                    </th>
                  )}
                  {pe && (
                    <th className="px-6 py-4 text-center text-sm font-semibold text-blueprint-cyan uppercase tracking-wider">
                      Cluster
                    </th>
                  )}
                  <th className="px-6 py-4 text-right text-sm font-semibold text-blueprint-cyan uppercase tracking-wider">
                    vCPU
                  </th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-blueprint-cyan uppercase tracking-wider">
                    RAM (GB)
                  </th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-blueprint-cyan uppercase tracking-wider">
                    Storage (GB)
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-blueprint-border/50">
                {He(H).map((u) => {
                  const k = _e(H, u, f.isFirstInstance);
                  const F = I[u];
                  const Y =
                    F ??
                    (Be(H)
                      ? {
                          mode: "simple",
                        }
                      : undefined);
                  const R = !F && !!Y;
                  if (!k || !Y) {
                    return null;
                  }
                  const fe = Ge(u);
                  const Ne = !f.isFirstInstance;
                  const ue = fe && Ne;
                  const z = u === "vcfManagementServices" && A ? A : Y.mode;
                  const J = ue ? "exclude" : z;
                  const be = z === "ha" && k.supportsScaledHA ? xt(u) : [];
                  const ne = Y.nodeCount ?? (z === "ha" ? k.ha.nodeCount : k.simple.nodeCount);
                  const he = mt(u, J, J === "ha" ? ne : undefined, H, f.isFirstInstance);
                  return (
                    <tr className={`hover:bg-blueprint-bg-hover/50 ${ue ? "opacity-60" : ""}`} key={u}>
                      <td className="px-6 py-4">
                        <div className="flex items-start gap-2">
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <p className="font-medium text-blueprint-white">{k.displayName}</p>
                              {fe && (
                                <span className="px-2 py-0.5 text-xs font-medium bg-blueprint-cyan/20 text-blueprint-cyan border border-blueprint-cyan/30 rounded-sm">
                                  Fleet Primary
                                </span>
                              )}
                              {k.supportsScaledHA && z === "ha" && (
                                <span className="px-2 py-0.5 text-xs font-medium bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 rounded-sm">
                                  Scalable
                                </span>
                              )}
                            </div>
                            <p className="text-sm text-blueprint-text-dim">{k.description}</p>
                            {ue && (
                              <p className="text-xs text-amber-400 mt-1">
                                This appliance runs only on the first VCF instance in your fleet
                              </p>
                            )}
                            {u === "vcfOperations" && !ue && J === "ha" && (
                              <p className="text-xs text-amber-400 mt-1" data-testid="vcf-ops-lb-row-note">
                                HA needs an external load balancer (for example Avi or F5) for the VIP FQDN: KB 442121
                              </p>
                            )}
                            {k.supportsCA &&
                              z !== "exclude" &&
                              (() => {
                                const w = Y.continuousAvailability ?? false;
                                return (
                                  <div className="mt-1">
                                    <label className="flex items-center gap-2 cursor-pointer">
                                      <input
                                        type="checkbox"
                                        checked={w}
                                        onChange={(P) => {
                                          se(u, {
                                            continuousAvailability: P.target.checked,
                                          });
                                        }}
                                        className="w-3.5 h-3.5 rounded-sm border-emerald-500/50 bg-blueprint-bg-hover text-emerald-500 focus:ring-emerald-500"
                                      />
                                      <span
                                        className={`text-xs flex items-center gap-1 ${w ? "text-emerald-400 font-medium" : "text-blueprint-text-dim"}`}
                                      >
                                        <De size={12} />
                                        {w
                                          ? "CA Enabled: replica instance deployed at 2nd site + witness"
                                          : "Enable Continuous Availability (deploys replica at 2nd site)"}
                                      </span>
                                    </label>
                                    {w && !v && (
                                      <p className="text-xs text-amber-400 mt-1 ml-5 flex items-center gap-1">
                                        CA requires stretched cluster or multi-site configuration
                                      </p>
                                    )}
                                    {w && v && (
                                      <p className="text-xs text-emerald-400/70 mt-1 ml-5">
                                        {z === "simple" ? "1" : ne} node{(z === "simple" ? 1 : ne) > 1 ? "s" : ""} at
                                        primary site + {z === "simple" ? "1" : ne} replica node
                                        {(z === "simple" ? 1 : ne) > 1 ? "s" : ""} at secondary site + witness
                                      </p>
                                    )}
                                  </div>
                                );
                              })()}
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        {ue ? (
                          <span className="inline-block px-3 py-1.5 rounded-lg border text-sm font-medium bg-gray-500/20 text-gray-400 border-gray-500/30 cursor-not-allowed">
                            Fleet Primary Only
                          </span>
                        ) : R ? (
                          <span
                            className="inline-block px-3 py-1.5 rounded-lg border text-sm font-medium bg-blueprint-cyan/20 text-blueprint-cyan border-blueprint-cyan/30"
                            title="Mandatory VCF 9.1 management service — sized automatically, not excludable"
                          >
                            Included
                          </span>
                        ) : I.overridePerComponent ? (
                          <select
                            value={z}
                            onChange={(w) =>
                              se(u, {
                                mode: w.target.value,
                              })
                            }
                            className={`px-3 py-1.5 rounded-lg border text-sm font-medium ${$(z)} bg-transparent focus:ring-2 focus:ring-blueprint-cyan focus:border-transparent`}
                          >
                            <option value="ha">HA</option>
                            <option value="simple">Simple</option>
                            {(!cannotExclude(u) || z === "exclude") && <option value="exclude">Exclude</option>}
                          </select>
                        ) : (
                          <span className={`inline-block px-3 py-1.5 rounded-lg border text-sm font-medium ${$(z)}`}>
                            {z === "ha" ? "HA" : z === "simple" ? "Simple" : "Exclude"}
                          </span>
                        )}
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex justify-center">
                          {J === "exclude" ? (
                            <span className="text-blueprint-text-dim">—</span>
                          ) : J === "ha" && be.length > 1 ? (
                            <select
                              value={ne}
                              onChange={(w) =>
                                se(u, {
                                  nodeCount: parseInt(w.target.value),
                                })
                              }
                              className="w-[180px] px-3 py-1.5 rounded-sm border border-blueprint-border bg-blueprint-bg-hover text-blueprint-white text-sm font-medium focus:ring-2 focus:ring-blueprint-cyan focus:border-transparent"
                            >
                              <Je value={ne} presets={be} format={(w) => `${w} nodes`} />
                              {be.map((w) => (
                                <option value={w} key={w}>
                                  {w} nodes{w === 2 ? " (Active-Active)" : w === 3 ? " (Standard)" : " (Scaled)"}
                                </option>
                              ))}
                            </select>
                          ) : (
                            <span className="w-[180px] text-center bp-mono text-blueprint-text-secondary">
                              {he.nodeCount}
                            </span>
                          )}
                        </div>
                      </td>
                      {v && (
                        <td className="px-6 py-4 text-center">
                          {J === "exclude" ? (
                            <span className="text-blueprint-text-dim">—</span>
                          ) : (
                            (() => {
                              const w = u;
                              const P = h == null ? undefined : h[w];
                              if (!P) {
                                return <span className="text-blueprint-text-dim">—</span>;
                              }
                              if ("nodes" in P && "nodes" in P && P.nodes) {
                                const de = P.nodes;
                                const ve = de.filter((D) => D.siteId === "preferred").length;
                                const ce = de.filter((D) => D.siteId === "secondary").length;
                                if (ve === 0 && ce === 0) {
                                  return <span className="text-blueprint-text-dim">—</span>;
                                }
                                if (
                                  de.filter((D) => {
                                    var X;
                                    if ((X = D.placement) == null) {
                                      return undefined;
                                    } else {
                                      return X.availabilityZoneId;
                                    }
                                  }).length > 0
                                ) {
                                  const D = {};
                                  for (const X of de) {
                                    const ee = X.placement;
                                    if (ee != null && ee.siteId && ee != null && ee.availabilityZoneId) {
                                      const re = `${ee.siteId === "preferred" ? "P" : "S"}/${ee.availabilityZoneId.slice(-3)}`;
                                      D[re] = (D[re] || 0) + 1;
                                    } else if (X.siteId) {
                                      const re = X.siteId === "preferred" ? "P" : "S";
                                      D[re] = (D[re] || 0) + 1;
                                    }
                                  }
                                  return (
                                    <span className="text-xs">
                                      {Object.entries(D).map(([X, ee], re) => (
                                        <span key={X}>
                                          {re > 0 && <span className="text-blueprint-text-dim"> + </span>}
                                          <span className={X.startsWith("P") ? "text-blue-400" : "text-amber-400"}>
                                            {ee}×{X}
                                          </span>
                                        </span>
                                      ))}
                                    </span>
                                  );
                                }
                                return (
                                  <span className="text-sm">
                                    <span className="text-blue-400">{ve}P</span>
                                    <span className="text-blueprint-text-dim">/</span>
                                    <span className="text-amber-400">{ce}S</span>
                                  </span>
                                );
                              }
                              const K = P.siteId;
                              if (K) {
                                return (
                                  <span className={`text-sm ${K === "preferred" ? "text-blue-400" : "text-amber-400"}`}>
                                    {K === "preferred" ? "P" : "S"}
                                  </span>
                                );
                              } else {
                                return <span className="text-blueprint-text-dim">—</span>;
                              }
                            })()
                          )}
                        </td>
                      )}
                      {pe && (
                        <td className="px-6 py-4 text-center">
                          {J === "exclude" ? (
                            <span className="text-blueprint-text-dim">—</span>
                          ) : (
                            (() => {
                              var de;
                              var ve;
                              var ce;
                              var Ce;
                              const w = h == null ? undefined : h[u];
                              const P = me[0].id;
                              const K =
                                (w &&
                                  "nodes" in w &&
                                  ((ce =
                                    (ve = (de = w.nodes) == null ? undefined : de[0]) == null
                                      ? undefined
                                      : ve.placement) == null
                                    ? undefined
                                    : ce.clusterId)) ||
                                (w &&
                                  !Array.isArray(w) &&
                                  ((Ce = w == null ? undefined : w.placement) == null ? undefined : Ce.clusterId)) ||
                                P;
                              return (
                                <select
                                  value={K}
                                  onChange={(D) => {
                                    const X = h == null ? undefined : h[u];
                                    if (X && "nodes" in X && X.nodes) {
                                      X.nodes.forEach((ee, re) => ye(u, re, D.target.value));
                                    } else {
                                      ye(u, 0, D.target.value);
                                    }
                                  }}
                                  className="px-2 py-1 rounded-sm border border-blueprint-border bg-blueprint-bg-hover text-blueprint-white text-xs font-medium focus:ring-2 focus:ring-blueprint-cyan focus:border-transparent"
                                >
                                  {me.map((D) => (
                                    <option value={D.id} key={D.id}>
                                      {D.name}
                                    </option>
                                  ))}
                                </select>
                              );
                            })()
                          )}
                        </td>
                      )}
                      <td className="px-6 py-4 text-right bp-mono text-blueprint-text-secondary">
                        {J === "exclude" ? "—" : he.vcpu}
                      </td>
                      <td className="px-6 py-4 text-right bp-mono text-blueprint-text-secondary">
                        {J === "exclude" ? "—" : he.ramGB}
                      </td>
                      <td className="px-6 py-4 text-right bp-mono text-blueprint-text-secondary">
                        {J === "exclude" ? "—" : he.storageGB}
                      </td>
                    </tr>
                  );
                })}
                {(() => {
                  const u = new Set(
                    He(H)
                      .map((k) => {
                        var F;
                        if ((F = _e(H, k, f.isFirstInstance)) == null) {
                          return undefined;
                        } else {
                          return F.displayName;
                        }
                      })
                      .filter((k) => !!k),
                  );
                  return ((d == null ? undefined : d.appliances.breakdown) ?? [])
                    .filter((k) => !u.has(k.name))
                    .map((k) => (
                      <tr className="hover:bg-blueprint-bg-hover/50" key={`engine-${k.name}`}>
                        <td className="px-6 py-4 text-blueprint-white">{k.name}</td>
                        <td className="px-6 py-4 text-blueprint-text-secondary text-sm">
                          {k.mode === "exclude" ? "Excluded" : k.mode === "ha" ? "HA" : "Simple"}
                        </td>
                        <td className="px-6 py-4 text-center text-blueprint-text-secondary">—</td>
                        {v && <td className="px-6 py-4 text-center text-blueprint-text-secondary">—</td>}
                        {pe && <td className="px-6 py-4 text-center text-blueprint-text-secondary">—</td>}
                        <td className="px-6 py-4 text-right bp-mono text-blueprint-text-secondary">
                          {k.mode === "exclude" ? "—" : k.vcpu}
                        </td>
                        <td className="px-6 py-4 text-right bp-mono text-blueprint-text-secondary">
                          {k.mode === "exclude" ? "—" : k.ramGB}
                        </td>
                        <td className="px-6 py-4 text-right bp-mono text-blueprint-text-secondary">
                          {k.mode === "exclude" ? "—" : k.storageGB}
                        </td>
                      </tr>
                    ));
                })()}
              </tbody>
              <tfoot className="bg-blueprint-cyan/20 border-t border-blueprint-cyan/30">
                <tr>
                  <td className="px-6 py-4 font-semibold text-blueprint-cyan" colSpan={3 + (v ? 1 : 0) + (pe ? 1 : 0)}>
                    Total Resources
                  </td>
                  <td className="px-6 py-4 text-right bp-mono font-semibold text-blueprint-white">
                    {(d == null ? undefined : d.appliances.vcpu) ?? 0}
                  </td>
                  <td className="px-6 py-4 text-right bp-mono font-semibold text-blueprint-white">
                    {(d == null ? undefined : d.appliances.ramGB) ?? 0}
                  </td>
                  <td className="px-6 py-4 text-right bp-mono font-semibold text-blueprint-white">
                    {(d == null ? undefined : d.appliances.storageGB) ?? 0}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
          <div className="mt-6 p-4 bg-blueprint-cyan/10 rounded-lg border border-blueprint-cyan/30">
            <h3 className="font-semibold text-blueprint-cyan mb-2">Deployment Mode Details</h3>
            <ul className="text-sm text-blueprint-text-secondary space-y-1">
              <li>
                <strong className="text-blueprint-white">HA:</strong> High availability with 3+ nodes - recommended for
                production
              </li>
              <li>
                <strong className="text-blueprint-white">Simple:</strong> Single node deployment - suitable for lab/dev
                environments
              </li>
              <li>
                <strong className="text-blueprint-white">Exclude:</strong> Component not deployed - reduces resource
                requirements
              </li>
            </ul>
          </div>
          <div className="mt-4 p-4 bg-emerald-500/10 rounded-lg border border-emerald-500/30">
            <h3 className="font-semibold text-emerald-400 mb-2">Multi-Node & Continuous Availability</h3>
            <ul className="text-sm text-blueprint-text-secondary space-y-2">
              <li>
                <strong className="text-blueprint-white">Standard HA (3 nodes):</strong> 1 Primary + 1 Primary Replica +
                1 Data node. Protects against single node failure.
              </li>
              <li>
                <strong className="text-blueprint-white">Scaled HA (5-7 nodes):</strong> Additional data nodes for large
                environments with more objects to monitor.
              </li>
              <li>
                <strong className="text-blueprint-white">Continuous Availability (CA):</strong> Deploys a replica of the
                appliance at a 2nd site plus a witness at a 3rd site. Works with any node count — even a single-node
                deployment can have CA. Think "stretched cluster for Operations." Requires multi-site / stretched
                cluster configuration.
              </li>
            </ul>
            <p className="text-xs text-blueprint-text-dim mt-3">
              Note: Appliances marked "Scalable" support multi-node configurations. CA is independent of node count — it
              replicates the entire deployment across sites.
            </p>
          </div>
        </e.Fragment>
      )}
    </div>
  );
}
const Pe = [
  {
    mask: "255.255.255.0",
    label: "/24 (255.255.255.0)",
  },
  {
    mask: "255.255.254.0",
    label: "/23 (255.255.254.0)",
  },
  {
    mask: "255.255.252.0",
    label: "/22 (255.255.252.0)",
  },
  {
    mask: "255.255.0.0",
    label: "/16 (255.255.0.0)",
  },
];
const Ct = Pe.map((l) => l.mask);
const Oe = [
  {
    mask: "255.255.255.0",
    label: "/24",
  },
  {
    mask: "255.255.254.0",
    label: "/23",
  },
  {
    mask: "255.255.0.0",
    label: "/16",
  },
];
const Xe = Oe.map((l) => l.mask);
const Ee = [
  {
    key: "sddcManager",
    name: "SDDC Manager",
    description: "VCF lifecycle management",
    icon: st,
    isClustered: false,
    isRequired: true,
  },
  {
    key: "vCenterServer",
    name: "vCenter Server",
    description: "vSphere management",
    icon: We,
    isClustered: false,
    isRequired: true,
  },
  {
    key: "nsxManager",
    name: "NSX Manager Cluster",
    description: "NSX-T management plane",
    icon: Qe,
    isClustered: true,
    nodeCount: 3,
    hasVIP: true,
    isRequired: true,
  },
  {
    key: "nsxEdge",
    name: "NSX Edge Nodes",
    description: "NSX-T data plane",
    icon: De,
    isClustered: false,
    isRequired: true,
  },
  {
    key: "vcfOperations",
    name: "VCF Operations",
    description: "Monitoring and analytics",
    icon: nt,
    isClustered: true,
    nodeCount: 3,
    hasVIP: true,
    isRequired: false,
  },
  {
    key: "vcfAutomation",
    name: "VCF Automation",
    description: "Cloud automation and self-service portal",
    icon: rt,
    isClustered: true,
    nodeCount: 3,
    hasVIP: true,
    isRequired: false,
  },
  {
    key: "identityBroker",
    name: "Identity Broker",
    description: "Federation identity",
    icon: Ue,
    isClustered: true,
    nodeCount: 3,
    hasVIP: true,
    isRequired: false,
  },
  {
    key: "aviLoadBalancer",
    name: "AVI Load Balancer",
    description: "Application load balancing",
    icon: _Component6,
    isClustered: true,
    nodeCount: 3,
    hasVIP: true,
    isRequired: false,
  },
  {
    key: "securityServicesPlatform",
    name: "Security Services Platform",
    description: "Distributed security services",
    icon: De,
    isClustered: false,
    isRequired: false,
  },
];
const At = "255.255.255.0";
function St({
  applianceIPs: l,
  onUpdate: d,
  version: H,
  networkGateway: A = "",
  networkSubnetMask: m = At,
  isFirstInstance: O = true,
  stretchedClusterEnabled: se = false,
  preferredSiteName: f,
  secondarySiteName: ie,
  onNodeSiteChange: I,
  onAutoDistribute: g,
  availabilityZones: v = [],
  onNodePlacementChange: h,
  onAutoDistributePlacement: me,
  managementSubnet: pe,
  applianceSubnet: ye,
  domainName: $ = ut,
  edgeNodeCount: le = 0,
  occupiedIPs: ge = new Set(),
}) {
  var ee;
  var re;
  const [u, k] = L.useState(new Set(["sddcManager", "vCenterServer", "nsxManager"]));
  const F = ye || pe;
  // VCF 9.1: VCF Operations is deployed new on the first instance (workbook Deploy Management Domain
  // 161-170) and Identity Broker is a VCF Management Services component with one FQDN and IP (174, 366).
  const is91 = Be(H ?? "");
  const isRequiredAppliance = (t) => t.isRequired || (is91 && O && t.key === "vcfOperations");
  const shownAppliance = (t) => !(is91 && t.key === "identityBroker");
  const Y = L.useCallback(() => {
    const t = F;
    const n = t ? bt(t) : null;
    if (!n) {
      return;
    }
    const o = `${n.baseOctets}.1`;
    const j = m;
    let c = 20;
    const r = () => {
      while (c <= 254 && ge.has(`${n.baseOctets}.${c}`)) {
        c++;
      }
      return c;
    };
    const B = (S) => {
      r();
      const x = `${n.baseOctets}.${c}`;
      c++;
      return {
        hostname: S,
        ipAddress: x,
        subnetMask: j,
        gateway: o,
      };
    };
    const N = (S, x) => {
      const b = `${n.baseOctets}.${c}`;
      c++;
      const W = Array.from(
        {
          length: x,
        },
        (E, ae) => B(`${S}${String(ae + 1).padStart(2, "0")}.${$}`),
      );
      return {
        vip: b,
        nodes: W,
      };
    };
    const p = {
      sddcManager: B(`sddc-mgr.${$}`),
      vCenterServer: B(`vcenter.${$}`),
      nsxManager: N("nsx-mgr", 3),
      ...(le > 0
        ? {
            nsxEdge: Array.from(
              {
                length: le,
              },
              (S, x) => B(`nsx-edge-${String(x + 1).padStart(2, "0")}.${$}`),
            ),
          }
        : {}),
      // Keep the VIP hostname and load balancer choice: they are design decisions, not addresses.
      vcfOperations: {
        ...N("vcf-ops", 3),
        ...(l && l.vcfOperations && l.vcfOperations.vipHostname ? { vipHostname: l.vcfOperations.vipHostname } : {}),
        ...(l && l.vcfOperations && l.vcfOperations.loadBalancer ? { loadBalancer: l.vcfOperations.loadBalancer } : {}),
      },
      vcfAutomation: N("vcf-auto", 3),
      ...(is91
        ? (() => {
            const ib = B(`id-broker.${$}`);
            return {
              identityBroker: { ...(l && l.identityBroker), vip: ib.ipAddress, vipHostname: ib.hostname },
              licenseServer: B(`license.${$}`),
            };
          })()
        : { identityBroker: N("id-broker", 3) }),
    };
    d(p);
  }, [F, m, d, $, le, ge, is91, l]);
  const R = L.useRef(F);
  L.useEffect(() => {
    var t;
    var n;
    if (
      R.current !== F &&
      F &&
      (((t = l == null ? undefined : l.sddcManager) != null && t.ipAddress) ||
        ((n = l == null ? undefined : l.vCenterServer) != null && n.ipAddress))
    ) {
      Y();
    }
    R.current = F;
  }, [
    F,
    (ee = l == null ? undefined : l.sddcManager) == null ? undefined : ee.ipAddress,
    (re = l == null ? undefined : l.vCenterServer) == null ? undefined : re.ipAddress,
    Y,
  ]);
  const fe = v.length > 0;
  const Ne = (t) => v.filter((n) => n.type !== "witness" && (n.type === "primary" ? "preferred" : "secondary") === t);
  const ue = (t) => {
    var n;
    return ((n = v.find((o) => o.id === t)) == null ? undefined : n.racks) || [];
  };
  const z = (t, n) => {
    var o;
    return ((o = ue(t).find((j) => j.id === n)) == null ? undefined : o.hosts) || [];
  };
  const J = (t) => {
    k((n) => {
      const o = new Set(n);
      if (o.has(t)) {
        o.delete(t);
      } else {
        o.add(t);
      }
      return o;
    });
  };
  const be = L.useCallback(
    (t, n, o) => {
      const j = l || {};
      const c = j[t];
      const r = {
        hostname: (c == null ? undefined : c.hostname) || "",
        ipAddress: (c == null ? undefined : c.ipAddress) || "",
        subnetMask: (c == null ? undefined : c.subnetMask) || m,
        gateway: (c == null ? undefined : c.gateway) || A,
        [n]: o,
      };
      if (n === "ipAddress" && o && Me(o)) {
        const N = Fe(o);
        const p = (c == null ? undefined : c.gateway) || "";
        if (N && (!p || p === A)) {
          r.gateway = N;
        }
      }
      const B = {
        ...j,
        [t]: r,
      };
      d(B);
    },
    [l, d, A, m],
  );
  const ne = L.useCallback(
    (t, n, o, j) => {
      var p;
      const c = l || {};
      const r = c[t];
      const B = ((p = Ee.find((S) => S.key === t)) == null ? undefined : p.nodeCount) || 3;
      const N =
        (r == null ? undefined : r.nodes) ||
        Array.from(
          {
            length: B,
          },
          () => ({
            hostname: "",
            ipAddress: "",
            subnetMask: m,
            gateway: A,
          }),
        );
      if (n === "vip") {
        const S = {
          ...c,
          [t]: {
            ...r,
            vip: o === "ipAddress" ? j : (r == null ? undefined : r.vip) || "",
            vipHostname: o === "hostname" ? j : (r == null ? undefined : r.vipHostname) || "",
            nodes: N,
          },
        };
        d(S);
      } else {
        const S = N.map((b, W) => {
          if (W !== n) {
            return b;
          }
          const E = {
            ...b,
            [o]: j,
          };
          if (o === "ipAddress" && j && Me(j)) {
            const ae = Fe(j);
            const oe = b.gateway || "";
            if (ae && (!oe || oe === A)) {
              E.gateway = ae;
            }
          }
          return E;
        });
        if (n === 0 && j) {
          if (o === "hostname") {
            const b = j.match(/^(.+?)(\d+)(\..*)?$/);
            if (b) {
              const [, W, E, ae = ""] = b;
              const oe = parseInt(E, 10);
              const s = E.length;
              for (let a = 1; a < S.length; a++) {
                if (!S[a].hostname) {
                  S[a] = {
                    ...S[a],
                    hostname: `${W}${String(oe + a).padStart(s, "0")}${ae}`,
                  };
                }
              }
            }
          }
          if (o === "ipAddress" && Me(j)) {
            const b = j.split(".");
            const W = parseInt(b[3], 10);
            for (let E = 1; E < S.length; E++) {
              if (!S[E].ipAddress && W + E <= 254) {
                const ae = `${b[0]}.${b[1]}.${b[2]}.${W + E}`;
                S[E] = {
                  ...S[E],
                  ipAddress: ae,
                };
                const oe = Fe(ae);
                if (oe && (!S[E].gateway || S[E].gateway === A)) {
                  S[E] = {
                    ...S[E],
                    gateway: oe,
                  };
                }
              }
            }
          }
        }
        const x = {
          ...c,
          [t]: {
            vip: (r == null ? undefined : r.vip) || "",
            vipHostname: (r == null ? undefined : r.vipHostname) || "",
            nodes: S,
          },
        };
        d(x);
      }
    },
    [l, d, A, m],
  );
  const he = L.useCallback(
    (t, n, o) => {
      const j = l || {};
      const r = (
        j.nsxEdge || [
          {
            hostname: "",
            ipAddress: "",
            subnetMask: m,
            gateway: A,
          },
          {
            hostname: "",
            ipAddress: "",
            subnetMask: m,
            gateway: A,
          },
        ]
      ).map((N, p) => {
        if (p !== t) {
          return N;
        }
        const S = {
          ...N,
          [n]: o,
        };
        if (n === "ipAddress" && o && Me(o)) {
          const x = Fe(o);
          const b = N.gateway || "";
          if (x && (!b || b === A)) {
            S.gateway = x;
          }
        }
        return S;
      });
      const B = {
        ...j,
        nsxEdge: r,
      };
      d(B);
    },
    [l, d, A, m],
  );
  const w = L.useCallback(() => {
    const t = l || {};
    const n = t.nsxEdge || [];
    const o = {
      ...t,
      nsxEdge: [
        ...n,
        {
          hostname: "",
          ipAddress: "",
          subnetMask: m,
          gateway: A,
        },
      ],
    };
    d(o);
  }, [l, d, A, m]);
  const P = L.useCallback(
    (t) => {
      const n = l || {};
      const o = n.nsxEdge || [];
      if (o.length <= 2) {
        return;
      }
      const j = {
        ...n,
        nsxEdge: o.filter((c, r) => r !== t),
      };
      d(j);
    },
    [l, d],
  );
  const K = (t) => {
    const n = l == null ? undefined : l[t.key];
    const o = u.has(t.key);
    const _Component4 = t.icon;
    return (
      <div className="border border-blueprint-border rounded-lg overflow-hidden" key={t.key}>
        <div
          className="flex items-center justify-between p-3 bg-blueprint-bg-hover cursor-pointer"
          onClick={() => J(t.key)}
        >
          <div className="flex items-center gap-3">
            <_Component4 size={18} className="text-blueprint-text-dim" />
            <div>
              <span className="font-medium text-blueprint-white">{t.name}</span>
              <span className="text-xs text-blueprint-text-dim ml-2">{t.description}</span>
            </div>
            {isRequiredAppliance(t) && (
              <span className="text-xs bg-red-500/20 text-red-400 px-1.5 py-0.5 rounded-sm border border-red-500/30">
                Required
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            {(n == null ? undefined : n.ipAddress) && (
              <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded-sm border border-green-500/30">
                {n.ipAddress}
              </span>
            )}
            {o ? (
              <Ae size={18} className="text-blueprint-text-dim" />
            ) : (
              <Se size={18} className="text-blueprint-text-dim" />
            )}
          </div>
        </div>
        {o && (
          <div className="p-4 bg-blueprint-bg-card">
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">Hostname (FQDN)</label>
                <input
                  type="text"
                  value={(n == null ? undefined : n.hostname) || ""}
                  onChange={(c) => be(t.key, "hostname", c.target.value)}
                  placeholder={`${t.key.toLowerCase()}.${$}`}
                  className="bp-input w-full text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">IP Address</label>
                <input
                  type="text"
                  value={(n == null ? undefined : n.ipAddress) || ""}
                  onChange={(c) => be(t.key, "ipAddress", c.target.value)}
                  placeholder="10.0.100.10"
                  className="bp-input w-full text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">Subnet Mask</label>
                <select
                  value={(n == null ? undefined : n.subnetMask) || m}
                  onChange={(c) => be(t.key, "subnetMask", c.target.value)}
                  className="bp-input w-full text-sm"
                >
                  {((n == null ? undefined : n.subnetMask) || m) &&
                    !Ct.includes((n == null ? undefined : n.subnetMask) || m) && (
                      <option value={(n == null ? undefined : n.subnetMask) || m}>
                        {(n == null ? undefined : n.subnetMask) || m} (imported)
                      </option>
                    )}
                  {Pe.map(({ mask: c, label: r }) => (
                    <option value={c} key={c}>
                      {r}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">Gateway</label>
                <input
                  type="text"
                  value={(n == null ? undefined : n.gateway) || A}
                  onChange={(c) => be(t.key, "gateway", c.target.value)}
                  placeholder="10.0.100.1"
                  className="bp-input w-full text-sm"
                />
              </div>
              {se &&
                (h || I) &&
                (() => {
                  const c = l == null ? undefined : l[t.key];
                  const r = c && typeof c == "object" && "placement" in c ? c.placement : undefined;
                  const B =
                    (r == null ? undefined : r.siteId) || (c && typeof c == "object" && "siteId" in c ? c.siteId : "");
                  return (
                    <div className="flex items-end gap-2 shrink-0">
                      <div className="w-28">
                        <label className="block text-xs text-blueprint-text-dim mb-1">Site</label>
                        <select
                          value={B || ""}
                          onChange={(N) => {
                            const p = N.target.value === "" ? null : N.target.value;
                            if (h) {
                              h(t.key, 0, {
                                siteId: p,
                              });
                            } else if (I) {
                              I(t.key, 0, p);
                            }
                          }}
                          className="bp-input text-sm w-full"
                        >
                          <option value="">Any</option>
                          <option value="preferred">{f || "Preferred"}</option>
                          <option value="secondary">{ie || "Secondary"}</option>
                        </select>
                      </div>
                      {fe &&
                        (r == null ? undefined : r.siteId) &&
                        (() => {
                          var p;
                          var S;
                          var x;
                          const N = Ne(r.siteId);
                          return (
                            <e.Fragment>
                              <div className="w-28">
                                <label className="block text-xs text-blueprint-text-dim mb-1">AZ</label>
                                <select
                                  value={(r == null ? undefined : r.availabilityZoneId) || ""}
                                  onChange={(b) =>
                                    h == null
                                      ? undefined
                                      : h(t.key, 0, {
                                          availabilityZoneId: b.target.value || undefined,
                                        })
                                  }
                                  className="bp-input text-sm w-full"
                                >
                                  <option value="">Any</option>
                                  {N.map((b) => (
                                    <option value={b.id} key={b.id}>
                                      {b.name}
                                    </option>
                                  ))}
                                </select>
                              </div>
                              {(r == null ? undefined : r.availabilityZoneId) && (
                                <div className="w-24">
                                  <label className="block text-xs text-blueprint-text-dim mb-1">Rack</label>
                                  <select
                                    value={(r == null ? undefined : r.rackId) || ""}
                                    onChange={(b) =>
                                      h == null
                                        ? undefined
                                        : h(t.key, 0, {
                                            rackId: b.target.value || undefined,
                                          })
                                    }
                                    className="bp-input text-sm w-full"
                                  >
                                    <option value="">Any</option>
                                    {ue(r.availabilityZoneId).map((b) => (
                                      <option value={b.id} key={b.id}>
                                        {b.name}
                                      </option>
                                    ))}
                                  </select>
                                </div>
                              )}
                              {(r == null ? undefined : r.rackId) && (
                                <div className="w-32">
                                  <label className="block text-xs text-blueprint-text-dim mb-1">Host Affinity</label>
                                  <div className="flex gap-1">
                                    <select
                                      value={
                                        ((p = r == null ? undefined : r.hostAffinity) == null ? undefined : p.hostId) ||
                                        ""
                                      }
                                      onChange={(b) => {
                                        var W;
                                        if (h == null) {
                                          return undefined;
                                        } else {
                                          return h(t.key, 0, {
                                            hostAffinity: b.target.value
                                              ? {
                                                  hostId: b.target.value,
                                                  rule:
                                                    ((W = r == null ? undefined : r.hostAffinity) == null
                                                      ? undefined
                                                      : W.rule) || "should",
                                                }
                                              : undefined,
                                          });
                                        }
                                      }}
                                      className="bp-input text-sm flex-1"
                                    >
                                      <option value="">None</option>
                                      {z(r.availabilityZoneId ?? "", r.rackId ?? "").map((b) => (
                                        <option value={b.id} key={b.id}>
                                          {b.hostname || b.id}
                                        </option>
                                      ))}
                                    </select>
                                    {((S = r == null ? undefined : r.hostAffinity) == null ? undefined : S.hostId) && (
                                      <select
                                        value={
                                          ((x = r == null ? undefined : r.hostAffinity) == null ? undefined : x.rule) ||
                                          "should"
                                        }
                                        onChange={(b) =>
                                          h == null
                                            ? undefined
                                            : h(t.key, 0, {
                                                hostAffinity: {
                                                  ...r.hostAffinity,
                                                  rule: b.target.value,
                                                },
                                              })
                                        }
                                        className="bp-input text-sm w-16"
                                      >
                                        <option value="should">should</option>
                                        <option value="must">must</option>
                                      </select>
                                    )}
                                  </div>
                                </div>
                              )}
                            </e.Fragment>
                          );
                        })()}
                    </div>
                  );
                })()}
            </div>
          </div>
        )}
      </div>
    );
  };
  const de = (t) => {
    var r;
    const n = l == null ? undefined : l[t.key];
    const o = u.has(t.key);
    const _Component5 = t.icon;
    const c = ((r = n == null ? undefined : n.nodes) == null ? undefined : r.length) || t.nodeCount || 3;
    return (
      <div className="border border-blueprint-border rounded-lg overflow-hidden" key={t.key}>
        <div
          className="flex items-center justify-between p-3 bg-blueprint-bg-hover cursor-pointer"
          onClick={() => J(t.key)}
        >
          <div className="flex items-center gap-3">
            <_Component5 size={18} className="text-blueprint-text-dim" />
            <div>
              <span className="font-medium text-blueprint-white">{t.name}</span>
              <span className="text-xs text-blueprint-text-dim ml-2">{t.description}</span>
              <span className="text-xs text-blueprint-cyan ml-2">({c} nodes)</span>
            </div>
            {isRequiredAppliance(t) && (
              <span className="text-xs bg-red-500/20 text-red-400 px-1.5 py-0.5 rounded-sm border border-red-500/30">
                Required
              </span>
            )}
            {se && (me || g) && (
              <div className="flex items-center gap-1" onClick={(B) => B.stopPropagation()}>
                {fe && me ? (
                  <select
                    onChange={(B) => {
                      if (B.target.value) {
                        me(t.key, B.target.value);
                        B.target.value = "";
                      }
                    }}
                    className="text-xs px-2 py-1 rounded-sm border border-blueprint-cyan/30 text-blueprint-cyan bg-transparent hover:bg-blueprint-cyan/10 transition-colors cursor-pointer"
                    defaultValue=""
                  >
                    <option value="" disabled={true}>
                      Auto-Distribute...
                    </option>
                    <option value="site">by Site</option>
                    <option value="az">by AZ</option>
                    <option value="rack">by Rack</option>
                  </select>
                ) : g ? (
                  <button
                    onClick={() => g(t.key)}
                    className="text-xs px-2 py-1 rounded-sm border border-blueprint-cyan/30 text-blueprint-cyan hover:bg-blueprint-cyan/10 transition-colors"
                  >
                    Auto-Distribute
                  </button>
                ) : null}
              </div>
            )}
          </div>
          <div className="flex items-center gap-2">
            {((n == null ? undefined : n.vip) || (n == null ? undefined : n.vipHostname)) && (
              <span className="text-xs bg-purple-500/20 text-purple-400 px-2 py-1 rounded-sm border border-purple-500/30">
                VIP: {n.vipHostname ? `${n.vipHostname} (${n.vip || "—"})` : n.vip}
              </span>
            )}
            {o ? (
              <Ae size={18} className="text-blueprint-text-dim" />
            ) : (
              <Se size={18} className="text-blueprint-text-dim" />
            )}
          </div>
        </div>
        {o && (
          <div className="p-4 bg-blueprint-bg-card space-y-4">
            {t.hasVIP && (
              <div className="pb-3 border-b border-blueprint-border">
                <label className="block text-xs font-medium text-purple-400 mb-2">Cluster VIP (Virtual IP)</label>
                <div className="flex gap-3">
                  <div>
                    <label className="block text-xs text-blueprint-text-dim mb-1">Hostname</label>
                    <input
                      type="text"
                      value={(n == null ? undefined : n.vipHostname) || ""}
                      onChange={(B) => ne(t.key, "vip", "hostname", B.target.value)}
                      placeholder={`${t.key.toLowerCase()}-vip.${$}`}
                      className="bp-input w-64 text-sm border-purple-500/30! focus:ring-purple-500! focus:border-purple-500!"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-blueprint-text-dim mb-1">IP Address</label>
                    <input
                      type="text"
                      value={(n == null ? undefined : n.vip) || ""}
                      onChange={(B) => ne(t.key, "vip", "ipAddress", B.target.value)}
                      placeholder="10.0.100.50"
                      className="bp-input w-64 text-sm border-purple-500/30! focus:ring-purple-500! focus:border-purple-500!"
                    />
                  </div>
                </div>
                {t.key === "vcfOperations" && (
                  <div className="mt-2">
                    <label className="block text-xs text-blueprint-text-dim mb-1">External load balancer</label>
                    <select
                      data-testid="vcf-ops-load-balancer"
                      value={(n && n.loadBalancer) || ""}
                      onChange={(B) =>
                        d({
                          ...l,
                          vcfOperations: { ...(l && l.vcfOperations), loadBalancer: B.target.value || undefined },
                        })
                      }
                      className="bp-input w-64 text-sm"
                    >
                      {VCF_OPS_LOAD_BALANCERS.map((o) => (
                        <option value={o.id} key={o.id}>
                          {o.label}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
                {t.key === "vcfOperations" && (
                  <p
                    className="mt-2 text-xs text-amber-400 bg-amber-500/10 border border-amber-500/30 rounded-sm px-2 py-1.5"
                    data-testid="vcf-ops-lb-note"
                  >
                    {VCF_OPS_LB_NOTE}
                  </p>
                )}
              </div>
            )}
            {Array.from(
              {
                length: c,
              },
              (B, N) => {
                var S;
                const p = (S = n == null ? undefined : n.nodes) == null ? undefined : S[N];
                return (
                  <div className="grid grid-cols-1 md:grid-cols-5 gap-3 items-end" key={N}>
                    <div className="md:col-span-1">
                      <span className="text-sm font-medium text-blueprint-text-secondary">Node {N + 1}</span>
                    </div>
                    <div>
                      <label className="block text-xs text-blueprint-text-dim mb-1">Hostname</label>
                      <input
                        type="text"
                        value={(p == null ? undefined : p.hostname) || ""}
                        onChange={(x) => ne(t.key, N, "hostname", x.target.value)}
                        placeholder={`${t.key.toLowerCase()}-${N + 1}.${$}`}
                        className="bp-input w-full text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-blueprint-text-dim mb-1">IP Address</label>
                      <input
                        type="text"
                        value={(p == null ? undefined : p.ipAddress) || ""}
                        onChange={(x) => ne(t.key, N, "ipAddress", x.target.value)}
                        placeholder={`10.0.100.${51 + N}`}
                        className="bp-input w-full text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-blueprint-text-dim mb-1">Subnet</label>
                      <select
                        value={(p == null ? undefined : p.subnetMask) || m}
                        onChange={(x) => ne(t.key, N, "subnetMask", x.target.value)}
                        className="bp-input w-full text-sm"
                      >
                        {((p == null ? undefined : p.subnetMask) || m) &&
                          !Xe.includes((p == null ? undefined : p.subnetMask) || m) && (
                            <option value={(p == null ? undefined : p.subnetMask) || m}>
                              {(p == null ? undefined : p.subnetMask) || m} (imported)
                            </option>
                          )}
                        {Oe.map(({ mask: x, label: b }) => (
                          <option value={x} key={x}>
                            {b}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs text-blueprint-text-dim mb-1">Gateway</label>
                      <input
                        type="text"
                        value={(p == null ? undefined : p.gateway) || A}
                        onChange={(x) => ne(t.key, N, "gateway", x.target.value)}
                        placeholder="10.0.100.1"
                        className="bp-input w-full text-sm"
                      />
                    </div>
                    {se &&
                      (h || I) &&
                      (() => {
                        const x = p == null ? undefined : p.placement;
                        const b = (x == null ? undefined : x.siteId) || (p == null ? undefined : p.siteId) || "";
                        return (
                          <div className="flex items-end gap-2 shrink-0 md:col-span-5 mt-1">
                            <div className="w-28">
                              <label className="block text-xs text-blueprint-text-dim mb-1">Site</label>
                              <select
                                value={b}
                                onChange={(W) => {
                                  const E = W.target.value === "" ? null : W.target.value;
                                  if (h) {
                                    h(t.key, N, {
                                      siteId: E,
                                    });
                                  } else if (I) {
                                    I(t.key, N, E);
                                  }
                                }}
                                className="bp-input text-sm w-full"
                              >
                                <option value="">Any</option>
                                <option value="preferred">{f || "Preferred"}</option>
                                <option value="secondary">{ie || "Secondary"}</option>
                              </select>
                            </div>
                            {fe &&
                              b &&
                              (() => {
                                var E;
                                var ae;
                                var oe;
                                const W = Ne(b);
                                return (
                                  <e.Fragment>
                                    <div className="w-28">
                                      <label className="block text-xs text-blueprint-text-dim mb-1">AZ</label>
                                      <select
                                        value={(x == null ? undefined : x.availabilityZoneId) || ""}
                                        onChange={(s) =>
                                          h == null
                                            ? undefined
                                            : h(t.key, N, {
                                                availabilityZoneId: s.target.value || undefined,
                                              })
                                        }
                                        className="bp-input text-sm w-full"
                                      >
                                        <option value="">Any</option>
                                        {W.map((s) => (
                                          <option value={s.id} key={s.id}>
                                            {s.name}
                                          </option>
                                        ))}
                                      </select>
                                    </div>
                                    {(x == null ? undefined : x.availabilityZoneId) && (
                                      <div className="w-24">
                                        <label className="block text-xs text-blueprint-text-dim mb-1">Rack</label>
                                        <select
                                          value={(x == null ? undefined : x.rackId) || ""}
                                          onChange={(s) =>
                                            h == null
                                              ? undefined
                                              : h(t.key, N, {
                                                  rackId: s.target.value || undefined,
                                                })
                                          }
                                          className="bp-input text-sm w-full"
                                        >
                                          <option value="">Any</option>
                                          {ue(x.availabilityZoneId).map((s) => (
                                            <option value={s.id} key={s.id}>
                                              {s.name}
                                            </option>
                                          ))}
                                        </select>
                                      </div>
                                    )}
                                    {(x == null ? undefined : x.availabilityZoneId) &&
                                      (x == null ? undefined : x.rackId) && (
                                        <div className="w-32">
                                          <label className="block text-xs text-blueprint-text-dim mb-1">Host</label>
                                          <div className="flex gap-1">
                                            <select
                                              value={
                                                ((E = x == null ? undefined : x.hostAffinity) == null
                                                  ? undefined
                                                  : E.hostId) || ""
                                              }
                                              onChange={(s) => {
                                                var a;
                                                if (h == null) {
                                                  return undefined;
                                                } else {
                                                  return h(t.key, N, {
                                                    hostAffinity: s.target.value
                                                      ? {
                                                          hostId: s.target.value,
                                                          rule:
                                                            ((a = x == null ? undefined : x.hostAffinity) == null
                                                              ? undefined
                                                              : a.rule) || "should",
                                                        }
                                                      : undefined,
                                                  });
                                                }
                                              }}
                                              className="bp-input text-sm flex-1"
                                            >
                                              <option value="">None</option>
                                              {z(x.availabilityZoneId ?? "", x.rackId ?? "").map((s) => (
                                                <option value={s.id} key={s.id}>
                                                  {s.hostname || s.id}
                                                </option>
                                              ))}
                                            </select>
                                            {((ae = x == null ? undefined : x.hostAffinity) == null
                                              ? undefined
                                              : ae.hostId) && (
                                              <select
                                                value={
                                                  ((oe = x == null ? undefined : x.hostAffinity) == null
                                                    ? undefined
                                                    : oe.rule) || "should"
                                                }
                                                onChange={(s) =>
                                                  h == null
                                                    ? undefined
                                                    : h(t.key, N, {
                                                        hostAffinity: {
                                                          ...x.hostAffinity,
                                                          rule: s.target.value,
                                                        },
                                                      })
                                                }
                                                className="bp-input text-sm w-16"
                                              >
                                                <option value="should">should</option>
                                                <option value="must">must</option>
                                              </select>
                                            )}
                                          </div>
                                        </div>
                                      )}
                                  </e.Fragment>
                                );
                              })()}
                          </div>
                        );
                      })()}
                  </div>
                );
              },
            )}
          </div>
        )}
      </div>
    );
  };
  const ve = () => {
    const t = (l == null ? undefined : l.nsxEdge) || [
      {
        hostname: "",
        ipAddress: "",
        subnetMask: m,
        gateway: A,
      },
      {
        hostname: "",
        ipAddress: "",
        subnetMask: m,
        gateway: A,
      },
    ];
    const n = u.has("nsxEdge");
    return (
      <div className="border border-blueprint-border rounded-lg overflow-hidden">
        <div
          className="flex items-center justify-between p-3 bg-blueprint-bg-hover cursor-pointer"
          onClick={() => J("nsxEdge")}
        >
          <div className="flex items-center gap-3">
            <De size={18} className="text-blueprint-text-dim" />
            <div>
              <span className="font-medium text-blueprint-white">NSX Edge Nodes</span>
              <span className="text-xs text-blueprint-text-dim ml-2">NSX-T data plane</span>
              <span className="text-xs text-blueprint-cyan ml-2">({t.length} nodes)</span>
            </div>
            <span className="text-xs bg-red-500/20 text-red-400 px-1.5 py-0.5 rounded-sm border border-red-500/30">
              Required
            </span>
          </div>
          <div className="flex items-center gap-2">
            {t.filter((o) => o.ipAddress).length > 0 && (
              <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded-sm border border-green-500/30">
                {t.filter((o) => o.ipAddress).length} configured
              </span>
            )}
            {n ? (
              <Ae size={18} className="text-blueprint-text-dim" />
            ) : (
              <Se size={18} className="text-blueprint-text-dim" />
            )}
          </div>
        </div>
        {n && (
          <div className="p-4 bg-blueprint-bg-card space-y-3">
            {t.map((o, j) => (
              <div className="grid grid-cols-1 md:grid-cols-6 gap-3 items-end" key={j}>
                <div className="md:col-span-1 flex items-center gap-2">
                  <span className="text-sm font-medium text-blueprint-text-secondary">Edge {j + 1}</span>
                  {t.length > 2 && (
                    <button onClick={() => P(j)} className="text-xs text-red-400 hover:text-red-300">
                      Remove
                    </button>
                  )}
                </div>
                <div>
                  <label className="block text-xs text-blueprint-text-dim mb-1">Hostname</label>
                  <input
                    type="text"
                    value={o.hostname}
                    onChange={(c) => he(j, "hostname", c.target.value)}
                    placeholder={`nsx-edge-${j + 1}.${$}`}
                    className="bp-input w-full text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-blueprint-text-dim mb-1">IP Address</label>
                  <input
                    type="text"
                    value={o.ipAddress}
                    onChange={(c) => he(j, "ipAddress", c.target.value)}
                    placeholder={`10.0.100.${60 + j}`}
                    className="bp-input w-full text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-blueprint-text-dim mb-1">Subnet</label>
                  <select
                    value={o.subnetMask}
                    onChange={(c) => he(j, "subnetMask", c.target.value)}
                    className="bp-input w-full text-sm"
                  >
                    {o.subnetMask && !Xe.includes(o.subnetMask) && (
                      <option value={o.subnetMask}>{o.subnetMask} (imported)</option>
                    )}
                    {Oe.map(({ mask: c, label: r }) => (
                      <option value={c} key={c}>
                        {r}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-blueprint-text-dim mb-1">Gateway</label>
                  <input
                    type="text"
                    value={o.gateway}
                    onChange={(c) => he(j, "gateway", c.target.value)}
                    placeholder="10.0.100.1"
                    className="bp-input w-full text-sm"
                  />
                </div>
              </div>
            ))}
            <button onClick={w} className="text-sm text-blueprint-cyan hover:text-blueprint-cyan/80">
              + Add Edge Node
            </button>
          </div>
        )}
      </div>
    );
  };
  const ce = L.useCallback(
    (t, n) => {
      d({
        ...l,
        vcfManagementServices: {
          ...(l == null ? undefined : l.vcfManagementServices),
          [t]: n,
        },
      });
    },
    [l, d],
  );
  const setIdentityBroker = (t, n) =>
    d({
      ...l,
      identityBroker: {
        ...(l == null ? undefined : l.identityBroker),
        [t]: n.trim(),
      },
    });
  const setAutomation = (t, n) =>
    d({
      ...l,
      vcfAutomation: {
        ...(l == null ? undefined : l.vcfAutomation),
        [t]: n.trim(),
      },
    });
  const Ce = L.useCallback(
    (t) => {
      const n = t
        .split(",")
        .map((o) => o.trim())
        .filter(Boolean);
      d({
        ...l,
        vcfManagementServices: {
          ...(l == null ? undefined : l.vcfManagementServices),
          excludedAddresses: n,
        },
      });
    },
    [l, d],
  );
  const D = L.useCallback(
    (t, n) => {
      const o = (l == null ? undefined : l.licenseServer) ?? {
        hostname: "",
        ipAddress: "",
        subnetMask: m,
        gateway: A,
      };
      d({
        ...l,
        licenseServer: {
          ...o,
          [t]: n,
        },
      });
    },
    [l, d, m, A],
  );
  const X = () => {
    var c;
    const t = l == null ? undefined : l.vcfManagementServices;
    const n = l == null ? undefined : l.licenseServer;
    const o = u.has("vcfManagementServices");
    const j = u.has("licenseServer");
    return (
      <div className="space-y-3 pt-4 border-t border-blueprint-border">
        <div className="flex items-center gap-2">
          <h4 className="text-sm font-medium text-blueprint-text-secondary">VCF 9.1 Management Services</h4>
          <span className="text-xs bg-red-500/20 text-red-400 px-1.5 py-0.5 rounded-sm border border-red-500/30">
            Required
          </span>
        </div>
        <div className="border border-blueprint-border rounded-lg overflow-hidden">
          <div
            className="flex items-center justify-between p-3 bg-blueprint-bg-hover cursor-pointer"
            onClick={() => J("vcfManagementServices")}
          >
            <div className="flex items-center gap-3">
              <_Component6 size={18} className="text-blueprint-text-dim" />
              <div>
                <span className="font-medium text-blueprint-white">VCF Management Services (VCFMS)</span>
                <span className="text-xs text-blueprint-text-dim ml-2">
                  CIDR range — 12 IPs (/28) min, 30 (/27) scale-out; non-contiguous OK. VCF Automation range: 5 IPs
                </span>
              </div>
              <span className="text-xs bg-blueprint-cyan/20 text-blueprint-cyan px-1.5 py-0.5 rounded-sm border border-blueprint-cyan/30">
                9.1
              </span>
            </div>
            <div className="flex items-center gap-2">
              {(t == null ? undefined : t.cidr) && (
                <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded-sm border border-green-500/30">
                  {t.cidr}
                </span>
              )}
              {o ? (
                <Ae size={18} className="text-blueprint-text-dim" />
              ) : (
                <Se size={18} className="text-blueprint-text-dim" />
              )}
            </div>
          </div>
          {o && (
            <div className="p-4 bg-blueprint-bg-card grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs text-blueprint-text-dim mb-1">IP Range (CIDR)</label>
                <input
                  type="text"
                  value={(t == null ? undefined : t.cidr) || ""}
                  onChange={(r) => ce("cidr", r.target.value)}
                  placeholder="10.0.100.64/28"
                  className="bp-input w-full text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-blueprint-text-dim mb-1">
                  Excluded Addresses (comma-separated)
                </label>
                <input
                  type="text"
                  value={((c = t == null ? undefined : t.excludedAddresses) == null ? undefined : c.join(", ")) || ""}
                  onChange={(r) => Ce(r.target.value)}
                  placeholder="10.0.100.90, 10.0.100.91"
                  className="bp-input w-full text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-blueprint-text-dim mb-1">Fleet FQDN</label>
                <input
                  type="text"
                  value={(t == null ? undefined : t.fleetFqdn) || ""}
                  onChange={(r) => ce("fleetFqdn", r.target.value)}
                  placeholder={`fleet.${$}`}
                  className="bp-input w-full text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-blueprint-text-dim mb-1">Instance FQDN</label>
                <input
                  type="text"
                  value={(t == null ? undefined : t.instanceFqdn) || ""}
                  onChange={(r) => ce("instanceFqdn", r.target.value)}
                  placeholder={`instance.${$}`}
                  className="bp-input w-full text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-blueprint-text-dim mb-1">Runtime FQDN</label>
                <input
                  type="text"
                  value={(t == null ? undefined : t.runtimeFqdn) || ""}
                  onChange={(r) => ce("runtimeFqdn", r.target.value)}
                  placeholder={`runtime.${$}`}
                  className="bp-input w-full text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-blueprint-text-dim mb-1">Identity Broker FQDN</label>
                <input
                  type="text"
                  data-testid="identity-broker-fqdn"
                  value={(l && l.identityBroker && l.identityBroker.vipHostname) || ""}
                  onChange={(r) => setIdentityBroker("vipHostname", r.target.value)}
                  placeholder={`id-broker.${$}`}
                  className="bp-input w-full text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-blueprint-text-dim mb-1">Identity Broker IP</label>
                <input
                  type="text"
                  data-testid="identity-broker-ip"
                  value={(l && l.identityBroker && l.identityBroker.vip) || ""}
                  onChange={(r) => setIdentityBroker("vip", r.target.value)}
                  placeholder="10.0.100.23"
                  className="bp-input w-full text-sm"
                />
              </div>
              <div className="md:col-span-2 text-xs text-blueprint-text-dim" data-testid="vcfms-pool-size">
                {vcfmsPoolSize({ managementDomain: { applianceIPs: l } }) === null
                  ? `No range set: the bring-up JSON falls back to 10 addresses (.80-.89), below the minimum of ${VCFMS_MIN_IPS}.`
                  : `${vcfmsPoolSize({ managementDomain: { applianceIPs: l } })} addresses after exclusions (minimum ${VCFMS_MIN_IPS}, ${VCFMS_RECOMMENDED_IPS} for scale-out).`}
              </div>
              <div>
                <label className="block text-xs text-blueprint-text-dim mb-1">VCF Automation IP range start</label>
                <input
                  type="text"
                  value={(l && l.vcfAutomation && l.vcfAutomation.ipRangeStart) || ""}
                  onChange={(r) => setAutomation("ipRangeStart", r.target.value)}
                  placeholder="10.0.100.96"
                  data-testid="automation-range-start"
                  className="bp-input w-full text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-blueprint-text-dim mb-1">VCF Automation IP range end</label>
                <input
                  type="text"
                  value={(l && l.vcfAutomation && l.vcfAutomation.ipRangeEnd) || ""}
                  onChange={(r) => setAutomation("ipRangeEnd", r.target.value)}
                  placeholder="10.0.100.100"
                  data-testid="automation-range-end"
                  className="bp-input w-full text-sm"
                />
              </div>
              <div className="md:col-span-2 text-xs text-blueprint-text-dim" data-testid="automation-range-size">
                {(() => {
                  const r = automationRange({ managementDomain: { applianceIPs: l } });
                  if (!r)
                    return `No VCF Automation range set: the bring-up JSON falls back to placeholder addresses (.50-.54). The range needs ${AUTOMATION_MIN_IPS} addresses: 4 active nodes and 1 for rolling upgrades.`;
                  if (r.error) return `VCF Automation range: ${r.error}.`;
                  return `${r.size} addresses for VCF Automation (minimum ${AUTOMATION_MIN_IPS}: 4 active nodes and 1 for rolling upgrades).`;
                })()}
              </div>
              <div>
                <label className="block text-xs text-blueprint-text-dim mb-1">
                  Internal cluster CIDR (VCF Management Services)
                </label>
                <select
                  value={(t == null ? undefined : t.internalClusterCidr) || DEFAULT_VCFMS_INTERNAL_CIDR}
                  onChange={(r) => ce("internalClusterCidr", r.target.value)}
                  data-testid="vcfms-internal-cidr"
                  className="bp-input w-full text-sm"
                >
                  {INTERNAL_CIDRS.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs text-blueprint-text-dim mb-1">
                  Internal cluster CIDR (VCF Automation)
                </label>
                <select
                  value={(t == null ? undefined : t.automationInternalClusterCidr) || DEFAULT_AUTOMATION_INTERNAL_CIDR}
                  onChange={(r) => ce("automationInternalClusterCidr", r.target.value)}
                  data-testid="automation-internal-cidr"
                  className="bp-input w-full text-sm"
                >
                  {INTERNAL_CIDRS.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <p className="md:col-span-2 text-xs text-blueprint-text-dim">
                The internal cluster CIDRs must not be used anywhere in the environment. Change them only when the
                default overlaps a network you use.
              </p>
            </div>
          )}
        </div>
        <div className="border border-blueprint-border rounded-lg overflow-hidden">
          <div
            className="flex items-center justify-between p-3 bg-blueprint-bg-hover cursor-pointer"
            onClick={() => J("licenseServer")}
          >
            <div className="flex items-center gap-3">
              <Ue size={18} className="text-blueprint-text-dim" />
              <div>
                <span className="font-medium text-blueprint-white">License Server</span>
                <span className="text-xs text-blueprint-text-dim ml-2">Single self-managed VM (1 IP + FQDN)</span>
              </div>
              <span className="text-xs bg-blueprint-cyan/20 text-blueprint-cyan px-1.5 py-0.5 rounded-sm border border-blueprint-cyan/30">
                9.1
              </span>
            </div>
            <div className="flex items-center gap-2">
              {(n == null ? undefined : n.ipAddress) && (
                <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded-sm border border-green-500/30">
                  {n.ipAddress}
                </span>
              )}
              {j ? (
                <Ae size={18} className="text-blueprint-text-dim" />
              ) : (
                <Se size={18} className="text-blueprint-text-dim" />
              )}
            </div>
          </div>
          {j && (
            <div className="p-4 bg-blueprint-bg-card grid grid-cols-1 md:grid-cols-4 gap-3">
              <div>
                <label className="block text-xs text-blueprint-text-dim mb-1">Hostname</label>
                <input
                  type="text"
                  value={(n == null ? undefined : n.hostname) || ""}
                  onChange={(r) => D("hostname", r.target.value)}
                  placeholder={`license.${$}`}
                  className="bp-input w-full text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-blueprint-text-dim mb-1">IP Address</label>
                <input
                  type="text"
                  value={(n == null ? undefined : n.ipAddress) || ""}
                  onChange={(r) => D("ipAddress", r.target.value)}
                  placeholder="10.0.100.60"
                  className="bp-input w-full text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-blueprint-text-dim mb-1">Subnet Mask</label>
                <input
                  type="text"
                  value={(n == null ? undefined : n.subnetMask) || ""}
                  onChange={(r) => D("subnetMask", r.target.value)}
                  placeholder="255.255.255.0"
                  className="bp-input w-full text-sm"
                />
              </div>
              <div>
                <label className="block text-xs text-blueprint-text-dim mb-1">Gateway</label>
                <input
                  type="text"
                  value={(n == null ? undefined : n.gateway) || ""}
                  onChange={(r) => D("gateway", r.target.value)}
                  placeholder="10.0.100.1"
                  className="bp-input w-full text-sm"
                />
              </div>
            </div>
          )}
        </div>
      </div>
    );
  };
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-blueprint-white">Appliance IP Configuration</h3>
        <div className="flex items-center gap-3">
          {F && (
            <button
              onClick={Y}
              className="flex items-center gap-2 px-3 py-1.5 text-sm bg-blueprint-cyan/10 text-blueprint-cyan border border-blueprint-cyan/30 rounded-lg hover:bg-blueprint-cyan/20 transition-colors"
              title="Auto-generate sequential IPs for all required appliances"
            >
              <_Component7 size={14} />
              Auto-fill All IPs
            </button>
          )}
          <span className="text-xs text-blueprint-text-dim">Configure network settings for management appliances</span>
        </div>
      </div>
      <div className="space-y-3">
        <h4 className="text-sm font-medium text-blueprint-text-secondary">Required Appliances</h4>
        {Ee.filter((t) => isRequiredAppliance(t) && t.key !== "nsxEdge").map((t) => (t.isClustered ? de(t) : K(t)))}
        {ve()}
        {is91 && X()}
      </div>
      {Ee.filter((t) => !isRequiredAppliance(t) && shownAppliance(t) && (O || !Ge(t.key))).length > 0 && (
        <div className="space-y-3 pt-4 border-t border-blueprint-border">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-medium text-blueprint-text-secondary">Optional Appliances</h4>
            {!O && (
              <span className="text-xs text-blueprint-amber bg-blueprint-amber/10 px-2 py-1 rounded-sm border border-blueprint-amber/30">
                Fleet-wide appliances configured on primary instance only
              </span>
            )}
          </div>
          {Ee.filter((t) => !isRequiredAppliance(t) && shownAppliance(t) && (O || !Ge(t.key))).map((t) =>
            t.isClustered ? de(t) : K(t),
          )}
        </div>
      )}
    </div>
  );
}
function _Component0({ embedded: l } = {}) {
  const d = $e();
  const H = d.isFleetInstance ? `fleet-${d.instanceName}` : "primary";
  return <_Component8 embedded={l} key={H} />;
}
function _Component8({ embedded: l } = {}) {
  var ve;
  var ce;
  var Ce;
  var D;
  var X;
  var ee;
  var re;
  var t;
  var n;
  var o;
  var j;
  var c;
  var r;
  var B;
  var N;
  var p;
  var S;
  var x;
  var b;
  var W;
  var E;
  var ae;
  var oe;
  const d = Z(
    pt((s) => ({
      version: s.design.version,
      managementVMRequirements: s.design.managementVMRequirements,
      vksConfig: s.design.vksConfig,
      migrationSource: s.design.migrationSource,
    })),
  );
  const H = Z((s) => s.setDesign);
  const A = Z((s) => s.updateActiveInstanceManagementApplianceIPs);
  const m = Z((s) => s.updateActiveInstanceManagementDomain);
  const O = Z((s) => s.updateNSXAdvancedConfig);
  const se = Z((s) => s.assignApplianceNodeToSite);
  const f = Z((s) => s.autoDistributeAppliance);
  const ie = Z((s) => s.setApplianceNodePlacement);
  const I = Z((s) => s.autoDistributeAppliancePlacement);
  const g = $e();
  const v = Ye();
  const h = Te();
  const me =
    ((ve = v == null ? undefined : v.stretchedCluster) != null && !!ve.enabled) ||
    ((ce = v == null ? undefined : v.availabilityZones) != null && !!ce.enabled) ||
    (v != null && !!v.multiRackNetwork);
  const pe =
    (D = (Ce = v == null ? undefined : v.stretchedCluster) == null ? undefined : Ce.preferredSite) == null
      ? undefined
      : D.name;
  const ye =
    (ee = (X = v == null ? undefined : v.stretchedCluster) == null ? undefined : X.secondarySite) == null
      ? undefined
      : ee.name;
  const $ = g.managementDomain.clusters;
  const le = $.length > 1;
  const ge = L.useMemo(() => {
    const s = new Set();
    for (const a of $) {
      for (const i of a.hosts || []) {
        if (i.ipAddress) {
          s.add(i.ipAddress);
        }
      }
    }
    for (const a of g.workloadDomains || []) {
      for (const i of a.clusters || []) {
        for (const V of i.hosts || []) {
          if (V.ipAddress) {
            s.add(V.ipAddress);
          }
        }
      }
    }
    return s;
  }, [$, g.workloadDomains]);
  const [u, k] = L.useState("sizing");
  const [F, Y] = L.useState(() => {
    var V;
    const s = d.managementVMRequirements;
    const a = Le(s, d.version);
    const i = {};
    for (const G of we(d.version)) {
      const q = Re[G];
      const M = a[G];
      if (!q || !M) {
        continue;
      }
      const T = Ie(G);
      const te = s == null ? undefined : s[T];
      const C =
        te && typeof te == "object" && "formFactor" in te ? te.formFactor : q.formFactors ? "medium" : undefined;
      if (G === "aviServiceEngine") {
        const Q = (V = g.managementDomain) == null ? undefined : V.aviSeConfig;
        const y = Q ? (Q.seGroups ?? 1) * (Q.sesPerGroup ?? 2) : q.instanceCount;
        const _ = (Q == null ? undefined : Q.enabled) ?? M.enabled;
        i[G] = {
          ...M,
          formFactor: C,
          instanceCount: y,
          enabled: _,
        };
        continue;
      }
      i[G] = {
        ...M,
        formFactor: C,
        ...(G === "vCenterServer" ? { storageSize: vcenterStorageSize(te) } : {}),
      };
    }
    return i;
  });
  L.useEffect(() => {
    const s = d.managementVMRequirements;
    if (!s) {
      return;
    }
    const a = Le(s, d.version);
    Y((i) => {
      let V = false;
      const G = {
        ...i,
      };
      for (const q of we(d.version)) {
        if (q === "aviServiceEngine") {
          continue;
        }
        const M = a[q];
        if (!!M && !!i[q]) {
          if (M.enabled !== i[q].enabled || M.instanceCount !== i[q].instanceCount) {
            G[q] = {
              ...i[q],
              enabled: M.enabled,
              instanceCount: M.instanceCount,
            };
            V = true;
          }
        }
      }
      if (V) {
        return G;
      } else {
        return i;
      }
    });
  }, [d.managementVMRequirements]);
  L.useEffect(() => {
    var G;
    var q;
    var M;
    var T;
    var te;
    var C;
    var Q;
    const a = (((G = v == null ? undefined : v.nsxAdvanced) == null ? undefined : G.edgeClusters) || []).reduce(
      (y, _) => y + (_.memberCount || 0),
      0,
    );
    if (a > 0 && F.nsxEdge) {
      if (!F.nsxEdge.enabled || F.nsxEdge.instanceCount !== a) {
        Y((_) => ({
          ..._,
          nsxEdge: {
            ..._.nsxEdge,
            enabled: true,
            instanceCount: a,
          },
        }));
      }
    } else if (a === 0 && (q = F.nsxEdge) != null && q.enabled) {
      Y((y) => ({
        ...y,
        nsxEdge: {
          ...y.nsxEdge,
          enabled: false,
        },
      }));
    }
    const i =
      ((T = (M = g.managementDomain) == null ? undefined : M.applianceIPs) == null ? undefined : T.nsxEdge) || [];
    const V = i.length;
    if (a === 0 && V > 0) {
      A({
        ...((te = g.managementDomain) == null ? undefined : te.applianceIPs),
        nsxEdge: [],
      });
    } else if (a > 0 && V !== a) {
      const y = (C = g.networkConfig) == null ? undefined : C.management;
      const _ = (y == null ? undefined : y.gateway) || "";
      const xe = "255.255.255.0";
      const ke = Ze(g.networkConfig);
      let U = [...i];
      if (a > V) {
        for (let je = V; je < a; je++) {
          U.push({
            hostname: `nsx-edge-${String(je + 1).padStart(2, "0")}.${ke}`,
            ipAddress: "",
            subnetMask: xe,
            gateway: _,
          });
        }
      } else {
        U = U.slice(0, a);
      }
      A({
        ...((Q = g.managementDomain) == null ? undefined : Q.applianceIPs),
        nsxEdge: U,
      });
    }
  }, [
    (re = v == null ? undefined : v.nsxAdvanced) == null ? undefined : re.edgeClusters,
    F.nsxEdge,
    (t = g.managementDomain) == null ? undefined : t.applianceIPs,
    g.networkConfig,
    A,
  ]);
  const R = (n = g.managementDomain) == null ? undefined : n.aviSeConfig;
  L.useEffect(() => {
    if (!R) {
      return;
    }
    const s = (R.seGroups ?? 1) * (R.sesPerGroup ?? 2);
    Y((a) => {
      const i = a.aviServiceEngine;
      if (!i) {
        return a;
      }
      const V = i.instanceCount !== s;
      const G = i.enabled !== R.enabled;
      if (!V && !G) {
        return a;
      } else {
        return {
          ...a,
          aviServiceEngine: {
            ...i,
            enabled: R.enabled,
            instanceCount: s,
          },
        };
      }
    });
  }, [R == null ? undefined : R.enabled, R == null ? undefined : R.seGroups, R == null ? undefined : R.sesPerGroup]);
  const fe = ((o = d.vksConfig) == null ? undefined : o.enabled) ?? false;
  const Ne = ((j = d.vksConfig) == null ? undefined : j.enabled) ?? false;
  const ue = Ne;
  const z = !g.isFleetInstance && (((c = d.migrationSource) == null ? undefined : c.detectedAviSECount) ?? 0) > 0;
  const J = !g.isFleetInstance && (((r = d.migrationSource) == null ? undefined : r.detectedNsxEdgeCount) ?? 0) > 0;
  const be = L.useMemo(() => {
    var a;
    var i;
    const s = {
      ...F,
    };
    if (fe) {
      if (Ne && s.supervisorControlPlane) {
        s.supervisorControlPlane = {
          ...s.supervisorControlPlane,
          enabled: true,
        };
      }
      if (ue && s.aviLoadBalancer) {
        s.aviLoadBalancer = {
          ...s.aviLoadBalancer,
          enabled: true,
        };
      }
      if (ue && s.aviServiceEngine) {
        s.aviServiceEngine = {
          ...s.aviServiceEngine,
          enabled: true,
        };
      }
    }
    if (z) {
      s.aviLoadBalancer &&= {
        ...s.aviLoadBalancer,
        enabled: true,
      };
      s.aviServiceEngine &&= {
        ...s.aviServiceEngine,
        enabled: true,
        instanceCount:
          ((a = d.migrationSource) == null ? undefined : a.detectedAviSECount) ?? s.aviServiceEngine.instanceCount,
      };
    }
    if (J && s.nsxEdge) {
      s.nsxEdge = {
        ...s.nsxEdge,
        enabled: true,
        instanceCount:
          ((i = d.migrationSource) == null ? undefined : i.detectedNsxEdgeCount) ?? s.nsxEdge.instanceCount,
      };
    }
    return s;
  }, [F, fe, Ne, ue, z, J, d.migrationSource]);
  const [ne, he] = L.useState(new Set());
  const w = (s) => {
    he((a) => {
      const i = new Set(a);
      if (i.has(s)) {
        i.delete(s);
      } else {
        i.add(s);
      }
      return i;
    });
  };
  const P = (s, a) => {
    var i;
    var V;
    var G;
    var q;
    if (s === "nsxEdge" && "enabled" in a) {
      const M = ((i = v == null ? undefined : v.nsxAdvanced) == null ? undefined : i.edgeClusters) || [];
      if (a.enabled && M.length === 0) {
        O({
          edgeClusters: [
            {
              id: gt(),
              name: "edge-cluster-1",
              memberCount: 2,
              formFactor: "medium",
              edgeNodes: [],
            },
          ],
        });
      } else if (!a.enabled && M.length > 0) {
        O({
          edgeClusters: [],
        });
      }
    }
    if (s === "aviServiceEngine") {
      const M = (V = g.managementDomain) == null ? undefined : V.aviSeConfig;
      const T = a.enabled ?? ((G = F.aviServiceEngine) == null ? undefined : G.enabled) ?? false;
      const te = a.instanceCount ?? ((q = F.aviServiceEngine) == null ? undefined : q.instanceCount) ?? 2;
      const C = (M == null ? undefined : M.vcpusPerSe) ?? 4;
      const Q = (M == null ? undefined : M.seGroups) ?? 1;
      m({
        aviSeConfig: {
          enabled: T,
          seGroups: Q,
          sesPerGroup: Math.max(1, Math.round(te / Q)),
          vcpusPerSe: C,
        },
      });
    }
    Y((M) => {
      const T = {
        ...M,
        [s]: {
          ...M[s],
          ...a,
        },
      };
      if (a.formFactor) {
        const U = Re[s];
        if (U != null && U.formFactors) {
          const je = U.formFactors[a.formFactor];
          if (je) {
            T[s] = {
              ...T[s],
              vcpu: je.vcpu,
              memoryGB: je.memoryGB,
              storageGB: je.storageGB,
            };
          }
        }
      }
      if (s === "vCenterServer" && (a.formFactor || a.storageSize))
        T[s] = { ...T[s], storageGB: vcenterStorageGB(T[s]) };
      const te = Z.getState().design;
      const C = te.managementVMRequirements;
      const Q = {
        vcpu: 0,
        memoryGB: 0,
        storageGB: 0,
        instanceCount: 0,
      };
      const y = (U, je, et) =>
        U
          ? {
              vcpu: U.vcpu,
              memoryGB: U.memoryGB,
              storageGB: U.storageGB,
              instanceCount: et && !U.enabled ? 0 : U.instanceCount,
            }
          : (je ?? Q);
      const _ = T.nsxManager;
      const xe = T.nsxEdge;
      const ke = {
        sddcManager: y(T.sddcManager, C == null ? undefined : C.sddcManager, false),
        vSphereClusterServices: y(T.vSphereClusterServices, C == null ? undefined : C.vSphereClusterServices, true),
        vCenterServer: T.vCenterServer
          ? {
              ...y(T.vCenterServer, C == null ? undefined : C.vCenterServer, false),
              formFactor: T.vCenterServer.formFactor || "medium",
              storageSize: vcenterStorageSize(T.vCenterServer),
            }
          : y(T.vCenterServer, C == null ? undefined : C.vCenterServer, false),
        nsxManagers: _
          ? {
              ...y(_, C == null ? undefined : C.nsxManagers, false),
              formFactor: _.formFactor || "medium",
              clusterSize: _.instanceCount === 1 ? 1 : 3,
            }
          : ((C == null ? undefined : C.nsxManagers) ?? {
              ...Q,
              formFactor: "medium",
              clusterSize: 3,
            }),
        nsxEdges: xe
          ? {
              ...y(xe, C == null ? undefined : C.nsxEdges, true),
              formFactor: xe.formFactor || "large",
              edgeClusterSize: xe.instanceCount,
              uplinkSpeed: 25,
            }
          : ((C == null ? undefined : C.nsxEdges) ?? {
              ...Q,
              formFactor: "large",
              edgeClusterSize: 0,
              uplinkSpeed: 25,
            }),
        aviLoadBalancer: y(T.aviLoadBalancer, C == null ? undefined : C.aviLoadBalancer, true),
        securityServicesPlatform: y(
          T.securityServicesPlatform,
          C == null ? undefined : C.securityServicesPlatform,
          true,
        ),
      };
      H({
        ...te,
        managementVMRequirements: ke,
        updatedAt: new Date(),
      });
      return T;
    });
  };
  const K = we(d.version).reduce(
    (s, a) => {
      const i = be[a];
      if (i != null && i.enabled) {
        const V = i.instanceCount;
        s.vcpu += i.vcpu * V;
        s.memoryGB += i.memoryGB * V;
        s.storageGB += i.storageGB * V;
      }
      return s;
    },
    {
      vcpu: 0,
      memoryGB: 0,
      storageGB: 0,
    },
  );
  const de = (s, a) =>
    s
      ? a
        ? "bg-green-500/20 text-green-400 border-green-500/30"
        : "bg-blueprint-cyan/20 text-blueprint-cyan border-blueprint-cyan/30"
      : "bg-blueprint-bg-hover text-blueprint-text-dim border-blueprint-border";
  return (
    <div className={l ? "" : "p-8"}>
      {!l && (
        <e.Fragment>
          <div className="flex items-center gap-3 mb-2">
            <h1 className="text-3xl font-bold text-blueprint-white">Management Domain VM Requirements</h1>
            {h && (
              <div className="flex items-center gap-2 px-3 py-1 bg-blueprint-cyan/10 border border-blueprint-cyan/30 rounded-full">
                <Ve size={16} className="text-blueprint-cyan" />
                <span className="text-sm text-blueprint-cyan font-medium">
                  {g.instanceName}
                  {!g.isFleetInstance && " (Primary)"}
                </span>
              </div>
            )}
          </div>
          <p className="text-blueprint-text-dim mb-6 bp-mono text-sm">
            Configure the core infrastructure VMs required for the VCF {d.version} Management Domain. These resources
            are separate from VCF Operations & Automation appliances.
          </p>
        </e.Fragment>
      )}
      <div className="flex gap-1 mb-6 border-b border-blueprint-border">
        <button
          onClick={() => k("sizing")}
          className={`flex items-center gap-2 px-4 py-2 text-sm font-medium border-b-2 transition-colors ${u === "sizing" ? "border-blueprint-cyan text-blueprint-cyan" : "border-transparent text-blueprint-text-dim hover:text-blueprint-text-secondary hover:border-blueprint-border"}`}
        >
          <Ve size={16} />
          VM Sizing & Resources
        </button>
        <button
          onClick={() => k("ips")}
          className={`flex items-center gap-2 px-4 py-2 text-sm font-medium border-b-2 transition-colors ${u === "ips" ? "border-blueprint-cyan text-blueprint-cyan" : "border-transparent text-blueprint-text-dim hover:text-blueprint-text-secondary hover:border-blueprint-border"}`}
        >
          <Qe size={16} />
          Appliance IP Configuration
        </button>
      </div>
      {u === "sizing" && (
        <e.Fragment>
          {Be(d.version) && (
            <div className="mb-6 p-4 rounded-lg bg-blueprint-cyan/10 border border-blueprint-cyan/30">
              <p className="text-sm text-blueprint-text-secondary">
                <strong className="text-blueprint-white">Core infrastructure appliances.</strong> In VCF 9.1 these
                (vCenter, NSX, SDDC Manager, Avi) stay standalone — VCF Management Services (VCFMS: Fleet Lifecycle,
                Identity Broker, log management) is a separate services layer, shown in the Operations & Automation
                section. VCFMS sits alongside the infrastructure, it does not absorb it.
              </p>
            </div>
          )}
          <div className="grid grid-cols-3 gap-4 mb-6">
            <div className="bp-card p-4">
              <p className="text-sm text-blueprint-text-dim">Total vCPU</p>
              <p className="text-2xl font-bold text-blueprint-white">{K.vcpu}</p>
            </div>
            <div className="bp-card p-4">
              <p className="text-sm text-blueprint-text-dim">Total Memory</p>
              <p className="text-2xl font-bold text-blueprint-white">{K.memoryGB} GB</p>
            </div>
            <div className="bp-card p-4">
              <p className="text-sm text-blueprint-text-dim">Total Storage</p>
              <p className="text-2xl font-bold text-blueprint-white">{(K.storageGB / 1000).toFixed(1)} TB</p>
            </div>
          </div>
          <div className="bp-card overflow-hidden">
            <table className="w-full">
              <thead className="bg-blueprint-bg-hover border-b border-blueprint-border">
                <tr>
                  <th className="px-6 py-4 text-left text-sm font-semibold text-blueprint-cyan uppercase tracking-wider w-8" />
                  <th className="px-6 py-4 text-left text-sm font-semibold text-blueprint-cyan uppercase tracking-wider">
                    Component
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-blueprint-cyan uppercase tracking-wider">
                    Status
                  </th>
                  <th className="px-6 py-4 text-center text-sm font-semibold text-blueprint-cyan uppercase tracking-wider">
                    Instances
                  </th>
                  {le && (
                    <th className="px-6 py-4 text-center text-sm font-semibold text-blueprint-cyan uppercase tracking-wider">
                      Cluster
                    </th>
                  )}
                  <th className="px-6 py-4 text-right text-sm font-semibold text-blueprint-cyan uppercase tracking-wider">
                    vCPU
                  </th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-blueprint-cyan uppercase tracking-wider">
                    RAM (GB)
                  </th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-blueprint-cyan uppercase tracking-wider">
                    Storage (GB)
                  </th>
                  <th className="px-6 py-4 text-right text-sm font-semibold text-blueprint-cyan uppercase tracking-wider">
                    Total Storage
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-blueprint-border/50">
                {we(d.version).map((s) => {
                  var M;
                  var T;
                  var te;
                  var C;
                  var Q;
                  const a = Re[s];
                  const i = be[s];
                  if (!a || !i) {
                    return null;
                  }
                  const V = ((M = d.vksConfig) == null ? undefined : M.enabled) ?? false;
                  if (a.supervisorRequired && !V) {
                    return null;
                  }
                  const G = ne.has(s);
                  const q = i.enabled ? i.storageGB * i.instanceCount : 0;
                  return (
                    <lt.Fragment key={s}>
                      <tr className="hover:bg-blueprint-bg-hover/50">
                        <td className="px-6 py-4">
                          {(a.formFactors || a.notes) && (
                            <button onClick={() => w(s)} className="text-blueprint-text-dim hover:text-blueprint-white">
                              {G ? <Ae size={16} /> : <Se size={16} />}
                            </button>
                          )}
                        </td>
                        <td className="px-6 py-4">
                          <div className="flex items-start justify-between gap-4">
                            <div className="flex-1 min-w-0">
                              <p className="font-medium text-blueprint-white">{a.displayName}</p>
                              <p className="text-sm text-blueprint-text-dim">{a.description}</p>
                            </div>
                            {a.supervisorRequired && (
                              <span className="text-xs bg-emerald-500/20 text-emerald-400 px-2 py-1 rounded-sm shrink-0">
                                Supervisor
                              </span>
                            )}
                            {a.isRequired && (
                              <span className="text-xs bg-red-500/20 text-red-400 px-2 py-1 rounded-sm shrink-0">
                                Required
                              </span>
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4 text-center">
                          {a.isRequired ? (
                            <span
                              className={`inline-block px-3 py-1.5 rounded-lg border text-sm font-medium ${de(true, true)}`}
                            >
                              Enabled
                            </span>
                          ) : i.enabled && ((T = F[s]) == null || !T.enabled) ? (
                            <span
                              className="inline-block px-3 py-1.5 rounded-lg border text-sm font-medium bg-emerald-500/20 text-emerald-400 border-emerald-500/30 cursor-default"
                              title="Enabled by Supervisor/VKS configuration"
                            >
                              Auto
                            </span>
                          ) : (
                            <button
                              onClick={() =>
                                P(s, {
                                  enabled: !i.enabled,
                                })
                              }
                              className={`px-3 py-1.5 rounded-lg border text-sm font-medium transition-colors ${de(i.enabled, a.isRequired)}`}
                            >
                              {i.enabled ? "Enabled" : "Disabled"}
                            </button>
                          )}
                        </td>
                        <td className="px-6 py-4 text-center">
                          {i.enabled ? (
                            a.clusterOptions ? (
                              <select
                                value={i.instanceCount}
                                onChange={(y) =>
                                  P(s, {
                                    instanceCount: parseInt(y.target.value),
                                  })
                                }
                                className="bp-input px-2 py-1 text-center w-16"
                              >
                                <Je value={i.instanceCount} presets={a.clusterOptions} />
                                {a.clusterOptions.map((y) => (
                                  <option value={y} key={y}>
                                    {y}
                                  </option>
                                ))}
                              </select>
                            ) : (
                              <input
                                type="number"
                                min="1"
                                max="10"
                                value={i.instanceCount}
                                onChange={(y) =>
                                  P(s, {
                                    instanceCount: Math.max(1, parseInt(y.target.value) || 1),
                                  })
                                }
                                className="bp-input px-2 py-1 text-center w-16"
                              />
                            )
                          ) : (
                            <span className="text-blueprint-text-dim">—</span>
                          )}
                        </td>
                        {le && (
                          <td className="px-6 py-4 text-center">
                            {i.enabled ? (
                              <select
                                value={(() => {
                                  var xe;
                                  const y = Ie(s);
                                  const _ = (xe = d.managementVMRequirements) == null ? undefined : xe[y];
                                  if (_ && typeof _ == "object" && "clusterId" in _) {
                                    return _.clusterId;
                                  } else {
                                    return $[0].id;
                                  }
                                })()}
                                onChange={(y) => {
                                  var U;
                                  const _ = Ie(s);
                                  const xe = (U = d.managementVMRequirements) == null ? undefined : U[_];
                                  const ke = xe && typeof xe == "object" ? xe : {};
                                  H({
                                    ...d,
                                    managementVMRequirements: {
                                      ...d.managementVMRequirements,
                                      [_]: {
                                        ...ke,
                                        clusterId: y.target.value,
                                      },
                                    },
                                    updatedAt: new Date(),
                                  });
                                }}
                                className="px-2 py-1 rounded-sm border border-blueprint-border bg-blueprint-bg-hover text-blueprint-white text-xs font-medium focus:ring-2 focus:ring-blueprint-cyan focus:border-transparent"
                              >
                                {$.map((y) => (
                                  <option value={y.id} key={y.id}>
                                    {y.name}
                                  </option>
                                ))}
                              </select>
                            ) : (
                              <span className="text-blueprint-text-dim">—</span>
                            )}
                          </td>
                        )}
                        <td className="px-6 py-4 text-right bp-mono text-blueprint-text-secondary">
                          {i.enabled ? i.vcpu : "—"}
                        </td>
                        <td className="px-6 py-4 text-right bp-mono text-blueprint-text-secondary">
                          {i.enabled ? i.memoryGB : "—"}
                        </td>
                        <td className="px-6 py-4 text-right bp-mono text-blueprint-text-secondary">
                          {i.enabled ? i.storageGB : "—"}
                        </td>
                        <td className="px-6 py-4 text-right bp-mono text-blueprint-text-secondary">
                          {i.enabled ? q : "—"}
                        </td>
                      </tr>
                      {G && (a.formFactors || a.notes) && (
                        <tr className="bg-blueprint-bg-hover/50" key={`${s}-details`}>
                          <td colSpan={le ? 9 : 8} className="px-6 py-4">
                            <div className="ml-8 space-y-3">
                              {a.formFactors && i.enabled && (
                                <div className="flex items-center gap-4">
                                  <label className="text-sm font-medium text-blueprint-text-secondary">
                                    Form Factor:
                                  </label>
                                  <select
                                    value={i.formFactor || "medium"}
                                    onChange={(y) =>
                                      P(s, {
                                        formFactor: y.target.value,
                                      })
                                    }
                                    className="bp-input px-3 py-1.5 text-sm"
                                  >
                                    {Object.keys(a.formFactors).map((y) => (
                                      <option value={y} key={y}>
                                        {y.charAt(0).toUpperCase() + y.slice(1)}
                                      </option>
                                    ))}
                                  </select>
                                  {s === "vCenterServer" && (
                                    <>
                                      <label className="text-sm font-medium text-blueprint-text-secondary">
                                        Storage Size:
                                      </label>
                                      <select
                                        value={vcenterStorageSize(i)}
                                        onChange={(y) =>
                                          P(s, {
                                            storageSize: y.target.value,
                                          })
                                        }
                                        data-testid="vcenter-storage-size"
                                        className="bp-input px-3 py-1.5 text-sm"
                                      >
                                        {VCENTER_STORAGE_SIZES.map((y) => (
                                          <option value={y.id} key={y.id}>
                                            {y.label}
                                          </option>
                                        ))}
                                      </select>
                                    </>
                                  )}
                                  {a.formFactors && i.formFactor && (
                                    <span className="text-sm text-blueprint-text-dim">
                                      {(te = a.formFactors[i.formFactor]) == null ? undefined : te.vcpu} vCPU,{" "}
                                      {(C = a.formFactors[i.formFactor]) == null ? undefined : C.memoryGB} GB RAM,{" "}
                                      {s === "vCenterServer"
                                        ? vcenterStorageGB(i)
                                        : (Q = a.formFactors[i.formFactor]) == null
                                          ? undefined
                                          : Q.storageGB}{" "}
                                      GB Storage
                                    </span>
                                  )}
                                </div>
                              )}
                              {a.notes && (
                                <div className="flex items-start gap-2 text-sm text-blueprint-text-secondary">
                                  <Ke size={16} className="text-blueprint-cyan mt-0.5 shrink-0" />
                                  <span>{a.notes}</span>
                                </div>
                              )}
                            </div>
                          </td>
                        </tr>
                      )}
                    </lt.Fragment>
                  );
                })}
              </tbody>
              <tfoot className="bg-blueprint-cyan/20 border-t border-blueprint-cyan/30">
                <tr>
                  <td className="px-6 py-4 font-semibold text-blueprint-cyan" colSpan={le ? 5 : 4}>
                    Total Management VM Resources
                  </td>
                  <td className="px-6 py-4 text-right bp-mono font-semibold text-blueprint-white">{K.vcpu}</td>
                  <td className="px-6 py-4 text-right bp-mono font-semibold text-blueprint-white">{K.memoryGB}</td>
                  <td className="px-6 py-4 text-right bp-mono font-semibold text-blueprint-white">—</td>
                  <td className="px-6 py-4 text-right bp-mono font-semibold text-blueprint-white">{K.storageGB}</td>
                </tr>
              </tfoot>
            </table>
          </div>
          <div className="mt-6 p-4 bg-blueprint-cyan/10 rounded-lg border border-blueprint-cyan/30">
            <h3 className="font-semibold text-blueprint-cyan mb-2">Management VM Sizing Guidelines</h3>
            <ul className="text-sm text-blueprint-text-secondary space-y-1">
              <li>
                <strong className="text-blueprint-white">SDDC Manager:</strong> Always deployed, manages VCF lifecycle
                operations
              </li>
              <li>
                <strong className="text-blueprint-white">vCenter Server:</strong> Size based on number of managed hosts
                and VMs (medium for up to 400 hosts)
              </li>
              <li>
                <strong className="text-blueprint-white">NSX Manager:</strong> Deploy 3 nodes for production HA, 1 for
                lab environments
              </li>
              <li>
                <strong className="text-blueprint-white">NSX Edge:</strong> Minimum 2 for HA. Large form factor
                recommended for production workloads
              </li>
              <li>
                <strong className="text-blueprint-white">Avi Load Balancer:</strong> Optional in VCF 9.0. Deploy 3
                controllers for HA if using advanced load balancing
              </li>
            </ul>
          </div>
          <div className="mt-6 p-4 bg-blueprint-amber/10 rounded-lg border border-blueprint-amber/30">
            <h3 className="font-semibold text-blueprint-amber mb-2">Available vs Required Resources</h3>
            <div className="text-sm text-blueprint-text-secondary">
              {(() => {
                var M;
                const s = ((M = g.managementDomain) == null ? undefined : M.clusters) || [];
                if (s.length === 0) {
                  return (
                    <p className="text-amber-400">
                      No Management Domain hosts configured. Add hosts in the Domains section or import a Management
                      Domain.
                    </p>
                  );
                }
                const a = s.reduce((T, te) => T + te.hostCount, 0);
                const i = s[0].hostSpec;
                const V = i.cpuSockets * i.coresPerSocket;
                const G = a * V;
                const q = a * i.ramGB;
                return (
                  <e.Fragment>
                    <p>
                      Your Management Domain has{" "}
                      <strong className="text-blueprint-white">
                        {a} hosts × {V} cores = {G} total cores
                      </strong>{" "}
                      and <strong className="text-blueprint-white">{q} GB RAM</strong>.
                    </p>
                    <p className="mt-1">
                      Management VMs require <strong className="text-blueprint-white">{K.vcpu} vCPU</strong> and{" "}
                      <strong className="text-blueprint-white">{K.memoryGB} GB RAM</strong>.
                      {K.vcpu > G ? (
                        <span className="text-red-400 font-medium ml-1">
                          Warning: vCPU requirement exceeds available cores!
                        </span>
                      ) : K.memoryGB > q ? (
                        <span className="text-red-400 font-medium ml-1">
                          Warning: Memory requirement exceeds available RAM!
                        </span>
                      ) : (
                        <span className="text-green-400 font-medium ml-1">Resources are sufficient.</span>
                      )}
                    </p>
                  </e.Fragment>
                );
              })()}
            </div>
          </div>
        </e.Fragment>
      )}
      {u === "ips" && (
        <div className="bp-card p-6">
          <St
            applianceIPs={g.managementDomain.applianceIPs}
            onUpdate={A}
            version={d.version}
            networkGateway={
              ((N = (B = g.networkConfig) == null ? undefined : B.management) == null ? undefined : N.gateway) ||
              ((S = (p = g.networkConfig) == null ? undefined : p.management) != null && S.subnet
                ? ht(g.networkConfig.management.subnet).gateway
                : "")
            }
            networkSubnetMask="255.255.255.0"
            managementSubnet={
              (b = (x = g.networkConfig) == null ? undefined : x.management) == null ? undefined : b.subnet
            }
            applianceSubnet={
              (E = (W = g.networkConfig) == null ? undefined : W.applianceManagement) == null ? undefined : E.subnet
            }
            domainName={Ze(g.networkConfig)}
            isFirstInstance={g.isFirstInstance}
            stretchedClusterEnabled={me}
            preferredSiteName={pe}
            secondarySiteName={ye}
            onNodeSiteChange={se}
            onAutoDistribute={f}
            availabilityZones={
              ((ae = v == null ? undefined : v.availabilityZones) == null ? undefined : ae.zones) || []
            }
            onNodePlacementChange={ie}
            onAutoDistributePlacement={I}
            edgeNodeCount={(
              ((oe = v == null ? undefined : v.nsxAdvanced) == null ? undefined : oe.edgeClusters) || []
            ).reduce((s, a) => s + (a.memberCount || 0), 0)}
            occupiedIPs={ge}
          />
        </div>
      )}
    </div>
  );
}
function Rt() {
  var me;
  var pe;
  var ye;
  var $;
  var le;
  var ge;
  var u;
  var k;
  var F;
  var Y;
  const [l, d] = L.useState("appliances");
  const H = $e();
  const A = Te();
  const m = Z((R) => R.sizing);
  const O = ((me = m == null ? undefined : m.appliances) == null ? undefined : me.vcpu) ?? 0;
  const se = ((pe = m == null ? undefined : m.appliances) == null ? undefined : pe.ramGB) ?? 0;
  const f = ((ye = m == null ? undefined : m.appliances) == null ? undefined : ye.storageGB) ?? 0;
  const ie = (($ = m == null ? undefined : m.managementVMs) == null ? undefined : $.vcpu) ?? 0;
  const I = ((le = m == null ? undefined : m.managementVMs) == null ? undefined : le.ramGB) ?? 0;
  const g = ((ge = m == null ? undefined : m.managementVMs) == null ? undefined : ge.storageGB) ?? 0;
  const v =
    ((k = (u = m == null ? undefined : m.appliances) == null ? undefined : u.breakdown) == null
      ? undefined
      : k.filter((R) => R.mode !== "exclude").length) ?? 0;
  const h =
    ((Y = (F = m == null ? undefined : m.managementVMs) == null ? undefined : F.breakdown) == null
      ? undefined
      : Y.filter((R) => R.enabled).length) ?? 0;
  return (
    <div className="p-8">
      <div className="flex items-center gap-3 mb-2">
        <h1 className="text-3xl font-bold text-blueprint-white">Management Components</h1>
        {A && (
          <div className="flex items-center gap-2 px-3 py-1 bg-blueprint-cyan/10 border border-blueprint-cyan/30 rounded-full">
            <Ve size={16} className="text-blueprint-cyan" />
            <span className="text-sm text-blueprint-cyan font-medium">
              {H.instanceName}
              {!H.isFleetInstance && " (Primary)"}
            </span>
          </div>
        )}
      </div>
      <p className="text-blueprint-text-dim mb-6 bp-mono text-sm">
        Configure VCF appliances and management domain VM requirements.
      </p>
      <div className="mb-6 p-4 bg-blueprint-bg-card rounded-lg border border-blueprint-border">
        <div className="grid grid-cols-4 gap-4 text-center">
          <div>
            <p className="text-xs text-blueprint-text-dim uppercase tracking-wider mb-1">Components</p>
            <p className="text-lg font-semibold bp-mono text-blueprint-white">
              {v + h}
              <span className="text-xs text-blueprint-text-dim ml-1">
                ({v} ops + {h} infra)
              </span>
            </p>
          </div>
          <div>
            <p className="text-xs text-blueprint-text-dim uppercase tracking-wider mb-1">Total vCPU</p>
            <p className="text-lg font-semibold bp-mono text-blueprint-cyan">{O + ie}</p>
          </div>
          <div>
            <p className="text-xs text-blueprint-text-dim uppercase tracking-wider mb-1">Total RAM (GB)</p>
            <p className="text-lg font-semibold bp-mono text-blueprint-cyan">{se + I}</p>
          </div>
          <div>
            <p className="text-xs text-blueprint-text-dim uppercase tracking-wider mb-1">Total Storage (GB)</p>
            <p className="text-lg font-semibold bp-mono text-blueprint-cyan">{f + g}</p>
          </div>
        </div>
      </div>
      <div className="flex gap-1 mb-6 border-b border-blueprint-border">
        <button
          onClick={() => d("appliances")}
          className={`flex items-center gap-2 px-4 py-2 text-sm font-medium border-b-2 transition-colors ${l === "appliances" ? "border-blueprint-cyan text-blueprint-cyan" : "border-transparent text-blueprint-text-dim hover:text-blueprint-text-secondary hover:border-blueprint-border"}`}
        >
          <We size={16} />
          Operations & Automation
          <span className="ml-1 px-1.5 py-0.5 text-xs rounded-sm bg-blueprint-bg-hover text-blueprint-text-dim">
            {v}
          </span>
        </button>
        <button
          onClick={() => d("vms")}
          className={`flex items-center gap-2 px-4 py-2 text-sm font-medium border-b-2 transition-colors ${l === "vms" ? "border-blueprint-cyan text-blueprint-cyan" : "border-transparent text-blueprint-text-dim hover:text-blueprint-text-secondary hover:border-blueprint-border"}`}
        >
          <_Component9 size={16} />
          Management VMs
          <span className="ml-1 px-1.5 py-0.5 text-xs rounded-sm bg-blueprint-bg-hover text-blueprint-text-dim">
            {h}
          </span>
        </button>
      </div>
      {l === "appliances" ? <Nt embedded={true} /> : <_Component0 embedded={true} />}
    </div>
  );
}
export { Rt as default };
