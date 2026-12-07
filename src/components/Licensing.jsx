import { j as e } from "../vendor/reactflow.js";
import {
  r as H,
  O as _Component,
  aF as O,
  aG as R,
  ah as Ae,
  aT as Fe,
  aU as Be,
  af as I,
  z as Le,
  aV as _Component2,
  aW as Pe,
  d as Ie,
  T as J,
  aq as _e,
  aj as Ve,
  ai as De,
  aX as Me,
  q as Q,
} from "../vendor/icons.js";
import { f as ze, a as B, m as $e, K as Ge, b as Ue, O as K } from "../main.jsx";
import {
  g as Oe,
  h as Re,
  a as Ke,
  b as qe,
  e as We,
  d as Xe,
  c as He,
  f as Je,
  i as Qe,
  j as Ye,
  k as Ze,
  l as et,
  m as tt,
  n as st,
  o as rt,
  L as nt,
  p as at,
  V as ue,
  q as it,
  r as lt,
  s as dt,
  A as L,
  t as he,
} from "../lib/licensing.jsx";
import "../vendor/cjs-helpers.js";
const je = [
  {
    name: "vSphere (ESX + vCenter)",
    included: true,
  },
  {
    name: "vSAN",
    included: true,
  },
  {
    name: "NSX (base networking)",
    included: true,
  },
  {
    name: "VKS (Tanzu Kubernetes base)",
    included: true,
  },
  {
    name: "VCF Operations (Ops, Automation, Log Insight)",
    included: true,
  },
  {
    name: "VMware HCX (migration)",
    included: true,
  },
];
const ct = ["none", "firewall", "firewall-atp"];
const ot = {
  none: Me,
  firewall: De,
  "firewall-atp": Ve,
};
const xt = ["connected", "disconnected"];
const pt = {
  connected: Ie,
  disconnected: Pe,
};
function Nt() {
  var ae;
  var ie;
  var le;
  var de;
  var ce;
  var oe;
  var xe;
  var pe;
  var me;
  const { instanceName: Y, isFleetInstance: k, managementDomain: r, workloadDomains: l, enterpriseConfig: _ } = ze();
  const {
    licensingConfig: w,
    vksConfig: q,
    fleetConfig: c,
    managementVMRequirements: V,
    migrationSource: W,
    version: Z,
  } = B(
    $e((t) => ({
      licensingConfig: t.design.licensingConfig,
      vksConfig: t.design.vksConfig,
      fleetConfig: t.design.fleetConfig,
      managementVMRequirements: t.design.managementVMRequirements,
      migrationSource: t.design.migrationSource,
      version: t.design.version,
    })),
  );
  const ee = B((t) => t.updateLicensingAddon);
  const D = B((t) => t.updateVdefendTier);
  const Ne = B((t) => t.updateLicensingConfig);
  const X = B((t) => t.updateActiveInstanceManagementDomain);
  const ge = B((t) => t.updateActiveInstanceWorkloadDomain);
  const M = !k && (((ae = c == null ? undefined : c.vcfInstances) == null ? undefined : ae.length) ?? 0) > 0;
  const [T, fe] = H.useState(M);
  const n = !k && T && M;
  const a = (w == null ? undefined : w.addons) ?? Ge.addons;
  const o = w == null ? undefined : w.pricing;
  const ve = Ue(Z ?? "");
  const ye = Oe(Z ?? "");
  const we = Re(w);
  const E = n
    ? Ke({
        managementDomain: r,
        workloadDomains: l,
        fleetConfig: c,
      })
    : qe({
        managementDomain: r,
        workloadDomains: l,
      });
  const j = n
    ? We(
        E,
        a,
        {
          managementDomain: r,
          workloadDomains: l,
          fleetConfig: c,
        },
        o,
      )
    : Xe(
        E,
        a,
        {
          managementDomain: r,
          workloadDomains: l,
        },
        o,
      );
  const te = He(a);
  const P = n
    ? Je({
        managementDomain: r,
        workloadDomains: l,
        fleetConfig: c,
      })
    : null;
  const se = n
    ? Qe({
        managementDomain: r,
        workloadDomains: l,
        fleetConfig: c,
        enterpriseConfig: _,
        managementVMRequirements: V,
        addons: a,
      })
    : Ye({
        managementDomain: r,
        workloadDomains: l,
        enterpriseConfig: _,
        managementVMRequirements: k ? undefined : V,
        addons: a,
      });
  const u = n
    ? Ze({
        workloadDomains: l,
        enterpriseConfig: _,
        managementVMRequirements: V,
        fleetConfig: c,
      })
    : et({
        workloadDomains: l,
        enterpriseConfig: _,
        managementVMRequirements: k ? undefined : V,
      });
  H.useEffect(() => {
    if (u.dfwEnabledAnywhere && a.vdefendTier === "none") {
      D("firewall");
    } else if (!u.dfwEnabledAnywhere && a.vdefendTier !== "none") {
      D("none");
    }
  }, [u.dfwEnabledAnywhere, a.vdefendTier, D]);
  const A = r == null ? undefined : r.aviSeConfig;
  const z = (W == null ? undefined : W.detectedAviSECount) ?? 0;
  H.useEffect(() => {
    if (!a.avi || (A != null && A.enabled) || (z <= 0 && !u.aviConfigured)) {
      return;
    }
    const t = z > 0 ? z : 2;
    X({
      aviSeConfig: {
        enabled: true,
        seGroups: 1,
        sesPerGroup: Math.max(2, t),
        vcpusPerSe: 4,
      },
    });
  }, [a.avi, A == null ? undefined : A.enabled, z, u.aviConfigured, X]);
  const x = n
    ? tt({
        managementDomain: r,
        workloadDomains: l,
        fleetConfig: c,
      })
    : st({
        managementDomain: r,
        workloadDomains: l,
      });
  const g = n
    ? rt(
        a,
        {
          managementDomain: r,
          workloadDomains: l,
          fleetConfig: c,
        },
        o,
      )
    : null;
  const $ = g ? g.total - j.total : 0;
  const re = (q == null ? undefined : q.enabled) ?? false;
  const Se = re;
  const G = n
    ? [
        ...(((ie = r == null ? undefined : r.clusters) == null
          ? undefined
          : ie.map((t) => ({
              ...t,
              domain: "Management",
              instance: "Primary",
            }))) ?? []),
        ...(((le = r == null ? undefined : r.storageClusters) == null
          ? undefined
          : le.map((t) => ({
              ...t,
              domain: "Storage",
              instance: "Primary",
            }))) ?? []),
        ...((l == null
          ? undefined
          : l.flatMap((t) => [
              ...t.clusters.map((s) => ({
                ...s,
                domain: t.name ?? "Workload",
                instance: "Primary",
              })),
              ...(t.storageClusters ?? []).map((s) => ({
                ...s,
                domain: "Storage",
                instance: "Primary",
              })),
            ])) ?? []),
        ...(((de = c == null ? undefined : c.vcfInstances) == null
          ? undefined
          : de.flatMap((t) => {
              var s;
              var h;
              var f;
              var v;
              var S;
              return [
                ...(((h = (s = t.managementDomain) == null ? undefined : s.clusters) == null
                  ? undefined
                  : h.map((b) => ({
                      ...b,
                      domain: "Management",
                      instance: t.name,
                    }))) ?? []),
                ...(((v = (f = t.managementDomain) == null ? undefined : f.storageClusters) == null
                  ? undefined
                  : v.map((b) => ({
                      ...b,
                      domain: "Storage",
                      instance: t.name,
                    }))) ?? []),
                ...(((S = t.workloadDomains) == null
                  ? undefined
                  : S.flatMap((b) => [
                      ...b.clusters.map((N) => ({
                        ...N,
                        domain: b.name ?? "Workload",
                        instance: t.name,
                      })),
                      ...(b.storageClusters ?? []).map((N) => ({
                        ...N,
                        domain: "Storage",
                        instance: t.name,
                      })),
                    ])) ?? []),
              ];
            })) ?? []),
      ]
    : [
        ...(((ce = r == null ? undefined : r.clusters) == null
          ? undefined
          : ce.map((t) => ({
              ...t,
              domain: "Management",
              instance: undefined,
            }))) ?? []),
        ...(((oe = r == null ? undefined : r.storageClusters) == null
          ? undefined
          : oe.map((t) => ({
              ...t,
              domain: "Storage",
              instance: undefined,
            }))) ?? []),
        ...((l == null
          ? undefined
          : l.flatMap((t) => [
              ...t.clusters.map((s) => ({
                ...s,
                domain: t.name ?? "Workload",
                instance: undefined,
              })),
              ...(t.storageClusters ?? []).map((s) => ({
                ...s,
                domain: "Storage",
                instance: undefined,
              })),
            ])) ?? []),
      ];
  const m = (t) =>
    (t >= 10000 ? Math.round(t / 10000) * 10000 : Math.round(t / 1000) * 1000).toLocaleString("en-US", {
      style: "currency",
      currency: "USD",
      maximumFractionDigits: 0,
    });
  const ne = Object.keys(L);
  return (
    <div className="p-8">
      <div className="mb-8">
        <div className="flex items-center justify-between">
          <div>
            <div className="flex items-center gap-3 mb-2">
              <div className="p-2 bg-blueprint-bg-hover border border-blueprint-border rounded-lg">
                <_Component className="text-blueprint-cyan" size={24} />
              </div>
              <h1 className="text-3xl font-bold text-blueprint-white">VCF 9 Licensing{k ? ` — ${Y}` : ""}</h1>
              {n && (
                <span className="text-xs bg-blue-500/20 text-blue-400 px-2 py-1 rounded-sm border border-blue-500/30 font-medium">
                  Fleet Total
                </span>
              )}
            </div>
            <p className="bp-mono text-sm text-red-400">
              Per-core subscription analysis — VCF 9 SPD §3.2 formula · Estimates only, requires Broadcom ELA
              negotiation
            </p>
          </div>
          {M && (
            <button
              onClick={() => fe(!T)}
              className={`flex items-center gap-3 shrink-0 ml-6 px-4 py-2 rounded-lg border cursor-pointer transition-colors ${T ? "bg-blue-500/15 border-blue-500/40 text-blue-400" : "bg-blueprint-bg-hover border-blueprint-border text-blueprint-text-secondary hover:text-blueprint-white"}`}
              title={T ? "Show this instance only" : "Show fleet-wide totals"}
            >
              <span className="text-sm font-medium whitespace-nowrap">{T ? "Fleet Total" : "This Instance"}</span>
              {T ? <O size={28} className="text-blue-400" /> : <R size={28} className="text-blueprint-text-dim" />}
            </button>
          )}
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bp-stat-card p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-blueprint-bg-hover border border-blueprint-border rounded-lg">
              <Ae className="text-blueprint-cyan" size={24} />
            </div>
            <span className="text-blueprint-text-secondary">Licensed Cores</span>
          </div>
          <p className="text-3xl font-bold text-blueprint-white bp-mono">{E.toLocaleString()}</p>
          <p className="text-sm text-blueprint-text-dim mt-1">
            {G.length} cluster{G.length !== 1 ? "s" : ""} · 16-core floor
          </p>
        </div>
        <div className="bp-stat-card p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-blueprint-bg-hover border border-blueprint-border rounded-lg">
              <Fe className="text-blueprint-cyan" size={24} />
            </div>
            <span className="text-blueprint-text-secondary">Base Bundle</span>
          </div>
          <p className="text-3xl font-bold text-blueprint-white bp-mono">{m(j.base)}</p>
          <p className="text-sm text-blueprint-text-dim mt-1">Est. annual · {je.length} products included</p>
        </div>
        <div className="bp-stat-card p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-blueprint-bg-hover border border-blueprint-border rounded-lg">
              <_Component className="text-blueprint-cyan" size={24} />
            </div>
            <span className="text-blueprint-text-secondary">Active Add-ons</span>
          </div>
          <p className="text-3xl font-bold text-blueprint-white bp-mono">{te}</p>
          <p className="text-sm text-blueprint-text-dim mt-1">
            {te === 0 ? "None selected" : `+${m(j.addonTotal)} / yr`}
          </p>
        </div>
        <div className="bp-stat-card p-6">
          <div className="flex items-center gap-3 mb-3">
            <div className="p-2 bg-blueprint-bg-hover border border-blueprint-border rounded-lg">
              <Be className="text-blueprint-cyan" size={24} />
            </div>
            <span className="text-blueprint-text-secondary">Est. Annual Total</span>
          </div>
          <p className="text-3xl font-bold text-blueprint-white bp-mono">{m(j.customerTotal)}</p>
          <p className="text-sm text-blueprint-text-dim mt-1">
            {E > 0 ? `${m(j.customerPerCore)} / core` : "No hosts configured"}
          </p>
        </div>
      </div>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        <div className="bp-card p-6">
          <h2 className="text-xl font-semibold mb-1 flex items-center gap-2 text-blueprint-white">
            <div className="w-3 h-3 bg-blueprint-cyan rounded-full shadow-[0_0_8px_rgba(0,206,209,0.5)]" />
            Core Count Breakdown
          </h2>
          <p className="text-xs text-blueprint-text-dim mb-4 bp-mono">max(coresPerSocket, 16) × sockets × hosts</p>
          {G.length === 0 ? (
            <p className="text-blueprint-text-dim text-sm">No clusters configured. Add hosts in Domains & Clusters.</p>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full table-fixed">
                <thead className="border-b border-blueprint-border">
                  <tr>
                    {n && (
                      <th className="w-[18%] px-3 py-2 text-left text-xs font-semibold text-blueprint-cyan uppercase tracking-wider">
                        Instance
                      </th>
                    )}
                    <th
                      className={`${n ? "w-[25%]" : "w-[35%]"} px-3 py-2 text-left text-xs font-semibold text-blueprint-cyan uppercase tracking-wider`}
                    >
                      Cluster
                    </th>
                    <th className="w-[17%] px-3 py-2 text-left text-xs font-semibold text-blueprint-cyan uppercase tracking-wider">
                      Domain
                    </th>
                    <th className="w-[13%] px-3 py-2 text-right text-xs font-semibold text-blueprint-cyan uppercase tracking-wider">
                      Hosts
                    </th>
                    <th className="w-[13%] px-3 py-2 text-right text-xs font-semibold text-blueprint-cyan uppercase tracking-wider">
                      Sockets
                    </th>
                    <th className="w-[14%] px-3 py-2 text-right text-xs font-semibold text-blueprint-cyan uppercase tracking-wider">
                      Lic. Cores
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {G.map((t, s) => {
                    var b;
                    var N;
                    const h = Math.max(((b = t.hostSpec) == null ? undefined : b.coresPerSocket) ?? 0, 16);
                    const f = ((N = t.hostSpec) == null ? undefined : N.cpuSockets) ?? 1;
                    const v = t.hostCount ?? 0;
                    const S = h * f * v;
                    return (
                      <tr className="border-b border-blueprint-border/50" key={t.id ?? s}>
                        {n && <td className="px-3 py-2 text-sm text-blueprint-text-dim truncate">{t.instance}</td>}
                        <td className="px-3 py-2 text-sm text-blueprint-white truncate">
                          {t.name ?? `Cluster ${s + 1}`}
                        </td>
                        <td className="px-3 py-2 text-sm text-blueprint-text-secondary truncate">{t.domain}</td>
                        <td className="px-3 py-2 text-right bp-mono text-sm text-blueprint-text-secondary">{v}</td>
                        <td className="px-3 py-2 text-right bp-mono text-sm text-blueprint-text-secondary">{f}</td>
                        <td className="px-3 py-2 text-right bp-mono text-sm text-blueprint-cyan font-medium">
                          {S.toLocaleString()}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
                <tfoot>
                  <tr className="border-t border-blueprint-border">
                    <td colSpan={n ? 5 : 4} className="px-3 py-2 text-sm font-semibold text-blueprint-text-secondary">
                      {n ? "Fleet Total Licensed Cores" : "Total Licensed Cores"}
                    </td>
                    <td className="px-3 py-2 text-right bp-mono text-sm font-bold text-blueprint-cyan">
                      {E.toLocaleString()}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          )}
        </div>
        <div className="bp-card p-6">
          <h2 className="text-xl font-semibold mb-1 flex items-center gap-2 text-blueprint-white">
            <div className="w-3 h-3 bg-emerald-400 rounded-full shadow-[0_0_8px_rgba(52,211,153,0.5)]" />
            VCF 9 Bundle Entitlements
          </h2>
          <p className="text-xs text-blueprint-text-dim mb-4 bp-mono">Included in base per-core subscription</p>
          <ul className="space-y-2">
            {je.map((t) => (
              <li className="flex items-center gap-3" key={t.name}>
                <div className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                <span className="text-sm text-blueprint-text-secondary">{t.name}</span>
              </li>
            ))}
          </ul>
          <div className="mt-4 pt-4 border-t border-blueprint-border">
            <div className="flex items-start gap-2">
              <I size={14} className="text-red-400 mt-0.5 shrink-0" />
              <p className="text-sm text-red-400">
                VKS worker nodes running on licensed ESX hosts are covered. Separate licensing applies to workloads on
                non-VCF infrastructure.
              </p>
            </div>
          </div>
        </div>
      </div>
      {se.length > 0 && (
        <div className="bp-card p-6 mb-6">
          <h2 className="text-xl font-semibold mb-1 flex items-center gap-2 text-blueprint-white">
            <div className="w-3 h-3 bg-indigo-400 rounded-full shadow-[0_0_8px_rgba(129,140,248,0.5)]" />
            Product Inventory{n ? " (Fleet-Wide)" : ""}
          </h2>
          <p className="text-xs text-blueprint-text-dim mb-4 bp-mono">
            Licensed products and appliance counts {n ? "across all instances" : "for this instance"}
          </p>
          <div className="overflow-x-auto">
            <table className="w-full table-fixed">
              <thead className="border-b border-blueprint-border">
                <tr>
                  <th className="w-[22%] px-3 py-2 text-left text-xs font-semibold text-indigo-400 uppercase tracking-wider">
                    Product
                  </th>
                  <th className="w-[10%] px-3 py-2 text-left text-xs font-semibold text-indigo-400 uppercase tracking-wider">
                    Type
                  </th>
                  <th className="w-[8%] px-3 py-2 text-right text-xs font-semibold text-indigo-400 uppercase tracking-wider">
                    Count
                  </th>
                  <th className="w-[48%] px-3 py-2 text-left text-xs font-semibold text-indigo-400 uppercase tracking-wider">
                    Sources
                  </th>
                  <th className="w-[12%] px-3 py-2 text-center text-xs font-semibold text-indigo-400 uppercase tracking-wider">
                    License
                  </th>
                </tr>
              </thead>
              <tbody>
                {se.map((t) => (
                  <tr className="border-b border-blueprint-border/50" key={t.product}>
                    <td className="px-3 py-2 text-sm text-blueprint-white">
                      <div className="flex items-center gap-2">
                        <Le
                          size={14}
                          className={`shrink-0 ${t.category === "base" ? "text-emerald-400" : "text-blueprint-amber"}`}
                        />
                        <span className="truncate">{t.product}</span>
                      </div>
                    </td>
                    <td className="px-3 py-2">
                      <span
                        className={`text-xs px-1.5 py-0.5 rounded border whitespace-nowrap ${t.category === "base" ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30" : "bg-blueprint-amber/10 text-blueprint-amber border-blueprint-amber/30"}`}
                      >
                        {t.category === "base" ? "Bundle" : "Add-on"}
                      </span>
                    </td>
                    <td className="px-3 py-2 text-right bp-mono text-sm font-medium text-blueprint-cyan">{t.count}</td>
                    <td className="px-3 py-2 text-xs text-blueprint-text-dim truncate" title={t.sources.join(", ")}>
                      {t.sources.join(", ")}
                    </td>
                    <td className="px-3 py-2 text-center">
                      {t.requiresAddon ? (
                        <span
                          className={`text-xs px-1.5 py-0.5 rounded border whitespace-nowrap ${(t.addonKey === "vdefend" && a.vdefendTier !== "none") || (t.addonKey && t.addonKey !== "vdefend" && a[t.addonKey]) ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30" : "bg-red-500/10 text-red-400 border-red-500/30"}`}
                        >
                          {(t.addonKey === "vdefend" && a.vdefendTier !== "none") ||
                          (t.addonKey && t.addonKey !== "vdefend" && a[t.addonKey])
                            ? "Licensed"
                            : "Not Licensed"}
                        </span>
                      ) : (
                        <span className="text-xs bg-emerald-500/10 text-emerald-400 px-1.5 py-0.5 rounded-sm border border-emerald-500/30 whitespace-nowrap">
                          Included
                        </span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
      {ve && (
        <div className="bp-card p-6 mb-6">
          <h2 className="text-xl font-semibold mb-1 flex items-center gap-2 text-blueprint-white">
            <div className="w-3 h-3 bg-blueprint-cyan rounded-full shadow-[0_0_8px_rgba(0,206,209,0.5)]" />
            Licensing Infrastructure
            <span className="text-xs bg-blueprint-cyan/15 text-blueprint-cyan px-2 py-0.5 rounded-sm border border-blueprint-cyan/30 font-medium">
              VCF 9.1
            </span>
          </h2>
          <p className="text-xs text-blueprint-text-dim mb-4 bp-mono">
            License Server + VCF Business Services console registration — new in VCF 9.1
          </p>
          {ye.map((t) => (
            <div
              className="flex items-start justify-between gap-4 px-4 py-3 mb-4 rounded-lg border border-blueprint-border bg-blueprint-bg-hover"
              key={t.key}
            >
              <div className="flex items-start gap-3 min-w-0">
                <_Component2 size={16} className="text-blueprint-cyan mt-0.5 shrink-0" />
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-blueprint-white">{t.displayName}</p>
                  <p className="text-xs text-blueprint-text-dim mt-1">{t.description}</p>
                  <p className="text-xs text-blueprint-text-dim mt-1 italic">{t.detail}</p>
                </div>
              </div>
              <span className="text-xs bg-emerald-500/10 text-emerald-400 px-1.5 py-0.5 rounded-sm border border-emerald-500/30 whitespace-nowrap shrink-0">
                Included
              </span>
            </div>
          ))}
          <p className="text-sm font-semibold text-blueprint-white mb-1">Licensing Mode</p>
          <p className="text-xs text-blueprint-text-dim mb-3">
            How the fleet registers with the VCF Business Services console. Relicensing then assigns a primary VCF
            licence plus the vSAN add-on to each vCenter.
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {xt.map((t) => {
              const s = we === t;
              const _Component3 = pt[t];
              return (
                <button
                  onClick={() =>
                    Ne({
                      licensingMode: t,
                    })
                  }
                  className={`flex flex-col gap-2 px-4 py-3 rounded-lg border text-left transition-colors cursor-pointer ${s ? "border-blueprint-cyan bg-blueprint-cyan/10 text-blueprint-cyan" : "border-blueprint-border hover:border-blueprint-border/80 text-blueprint-text-secondary"}`}
                  key={t}
                >
                  <div className="flex items-center gap-2">
                    <_Component3 size={16} className={s ? "text-blueprint-cyan" : "text-blueprint-text-dim"} />
                    <span className="text-sm font-medium">{nt[t]}</span>
                    {s && <span className="ml-auto w-2 h-2 rounded-full bg-blueprint-cyan shrink-0" />}
                  </div>
                  <p className="text-xs leading-relaxed opacity-75">{at[t]}</p>
                </button>
              );
            })}
          </div>
        </div>
      )}
      {u.dfwEnabledAnywhere && a.vdefendTier === "none" && (
        <div className="flex items-start gap-2 mb-4 px-4 py-3 rounded-lg bg-blueprint-amber/10 border border-blueprint-amber/30">
          <J size={16} className="text-blueprint-amber mt-0.5 shrink-0" />
          <div>
            <p className="text-sm font-semibold text-blueprint-amber">
              Distributed Firewall detected — vDefend not selected
            </p>
            <p className="text-xs text-blueprint-amber/80 mt-0.5">
              DFW is enabled in: {u.dfwDomains.join(", ")}. This requires a vDefend license (Firewall or Firewall + ATP
              tier).
            </p>
          </div>
        </div>
      )}
      {u.aviConfigured && !a.avi && (
        <div className="flex items-start gap-2 mb-4 px-4 py-3 rounded-lg bg-blueprint-cyan/10 border border-blueprint-cyan/30">
          <I size={16} className="text-blueprint-cyan mt-0.5 shrink-0" />
          <div>
            <p className="text-sm font-semibold text-blueprint-cyan">Avi Load Balancer configured but not licensed</p>
            <p className="text-xs text-blueprint-cyan/80 mt-0.5">
              Avi appliances found in: {u.aviSources.join(", ")}. Enable the Avi add-on below to include licensing
              costs.
            </p>
          </div>
        </div>
      )}
      {x.totalTiB > 0 && (
        <div className="bp-card p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2 text-blueprint-white">
            <div className="w-3 h-3 bg-blueprint-cyan rounded-full shadow-[0_0_8px_rgba(0,206,209,0.5)]" />
            vSAN Storage Capacity
          </h2>
          <div className="flex items-center justify-between bg-blueprint-bg-hover rounded-lg px-4 py-3 mb-4">
            <div className="flex items-center gap-2">
              <_e size={16} className="text-blueprint-cyan" />
              <span className="text-sm text-blueprint-text-secondary">
                Bundled vSAN entitlement
                <span className="text-blueprint-text-dim ml-1 text-xs">(1 TiB / licensed core, pooled)</span>
              </span>
            </div>
            <span className="bp-mono text-sm font-semibold text-blueprint-cyan">{x.entitlementTiB} TiB</span>
          </div>
          <div className="space-y-2 mb-4">
            {x.computeTiB > 0 && (
              <div className="flex items-center justify-between px-4 py-2 rounded-sm border border-blueprint-border/50 bg-blueprint-bg-card">
                <div>
                  <span className="text-sm text-blueprint-white">Compute Clusters (HCI vSAN)</span>
                  <span className="text-xs text-blueprint-text-dim ml-2">included in base entitlement</span>
                </div>
                <span className="bp-mono text-sm text-blueprint-text-secondary">{x.computeTiB} TiB</span>
              </div>
            )}
            {x.storageClusters.map((t) => (
              <div
                className="flex items-center justify-between px-4 py-2 rounded-sm border border-blueprint-border/50 bg-blueprint-bg-card"
                key={t.name}
              >
                <div>
                  <span className="text-sm text-blueprint-white">{t.name}</span>
                  <span
                    className={`text-xs ml-2 px-1.5 py-0.5 rounded-sm border ${t.type === "vsan-esa" ? "bg-blueprint-cyan/10 text-blueprint-cyan border-blueprint-cyan/20" : "bg-blueprint-bg text-blueprint-text-dim border-blueprint-border"}`}
                  >
                    {t.type.toUpperCase()}
                  </span>
                  <span className="text-xs text-blueprint-text-dim ml-2">
                    {t.cores} cores → {t.cores} TiB entitlement
                  </span>
                </div>
                <span className="bp-mono text-sm text-blueprint-text-secondary">{t.capacityTiB} TiB</span>
              </div>
            ))}
            <div className="flex items-center justify-between px-4 py-2 rounded-sm border border-blueprint-border bg-blueprint-bg-hover/50 mt-2">
              <span className="text-sm font-medium text-blueprint-white">Total vSAN Capacity</span>
              <span className="bp-mono text-sm font-semibold text-blueprint-white">{x.totalTiB} TiB</span>
            </div>
          </div>
          {x.overageTiB <= 0 ? (
            <div className="flex items-center gap-2 bg-blueprint-cyan/10 border border-blueprint-cyan/20 rounded-lg px-4 py-3">
              <div className="w-2 h-2 rounded-full bg-blueprint-cyan" />
              <span className="text-sm text-blueprint-cyan font-medium">Fully covered by VCF base entitlement</span>
              <span className="text-xs text-blueprint-text-dim ml-1">
                ({x.entitlementTiB - x.totalTiB} TiB headroom remaining)
              </span>
            </div>
          ) : (
            <div className="bg-blueprint-amber/10 border border-blueprint-amber/30 rounded-lg px-4 py-3">
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <div className="w-2 h-2 rounded-full bg-blueprint-amber" />
                  <span className="text-sm text-blueprint-amber font-medium">Add-on capacity required</span>
                </div>
                <span className="bp-mono text-sm text-blueprint-amber font-semibold">{x.overageTiB} TiB overage</span>
              </div>
              <div className="flex items-center justify-between text-xs text-blueprint-text-dim">
                <span>vSAN Add-on by TiB — min 8 TiB/socket, then 1 TiB increments</span>
                <span className="bp-mono text-blueprint-white">
                  ~
                  {m(
                    Math.ceil(x.overageTiB) *
                      (((xe = o == null ? undefined : o.listPrices) == null ? undefined : xe.vsanPerTiB) ??
                        K.vsanPerTiB),
                  )}
                  /yr
                  <span className="text-blueprint-text-dim ml-1 italic">
                    (~$
                    {((pe = o == null ? undefined : o.listPrices) == null ? undefined : pe.vsanPerTiB) ?? K.vsanPerTiB}
                    /TiB est.)
                  </span>
                </span>
              </div>
            </div>
          )}
          {n && g && g.vsanOverageTiB > x.overageTiB && (
            <div className="flex items-start gap-2 mt-3 bg-blueprint-bg-hover/50 rounded-lg px-4 py-3 border border-blueprint-border/30">
              <I size={14} className="text-blueprint-cyan mt-0.5 shrink-0" />
              <div className="text-xs text-blueprint-text-secondary">
                <span className="font-medium text-blueprint-cyan">Fleet entitlement pooling active.</span> Without
                pooling, individual instance overages would total{" "}
                <span className="bp-mono font-medium text-blueprint-white">{g.vsanOverageTiB} TiB</span> (~
                {m(
                  Math.ceil(g.vsanOverageTiB) *
                    (((me = o == null ? undefined : o.listPrices) == null ? undefined : me.vsanPerTiB) ?? K.vsanPerTiB),
                )}
                /yr). Fleet pooling reduces this to{" "}
                <span className="bp-mono font-medium text-blueprint-white">{x.overageTiB} TiB</span>, saving ~{m($)}/yr.
              </div>
            </div>
          )}
          {x.hasStorageClusters && (
            <p className="text-xs text-blueprint-text-dim mt-3 italic">
              vSAN Max (disaggregated) is not a separate SKU — it uses the same core-based TiB pool as HCI clusters.
              Storage cluster hosts also require VCF licenses and contribute their cores to the entitlement pool.
            </p>
          )}
        </div>
      )}
      <div className="bp-card p-6 mb-6">
        <h2 className="text-xl font-semibold mb-1 flex items-center gap-2 text-blueprint-white">
          <div className="w-3 h-3 bg-blueprint-amber rounded-full shadow-[0_0_8px_rgba(251,191,36,0.5)]" />
          Add-on Configuration
        </h2>
        <p className="text-xs text-blueprint-text-dim mb-6 bp-mono">
          All add-ons are per-core, per-year. Prices are estimates only.
        </p>
        <div className="mb-6">
          <p className="text-sm font-semibold text-blueprint-white mb-1">vDefend Security</p>
          <p className="text-xs text-blueprint-text-dim mb-3">
            Firewall and ATP are sold as a single tiered SKU — not independently priced
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {ct.map((t) => {
              const s = a.vdefendTier === t;
              const _Component4 = ot[t];
              return (
                <button
                  onClick={() => D(t)}
                  className={`flex flex-col gap-2 px-4 py-3 rounded-lg border text-left transition-colors ${s ? "border-blueprint-cyan bg-blueprint-cyan/10 text-blueprint-cyan" : "border-blueprint-border hover:border-blueprint-border/80 text-blueprint-text-secondary"}`}
                  key={t}
                >
                  <div className="flex items-center gap-2">
                    <_Component4 size={16} className={s ? "text-blueprint-cyan" : "text-blueprint-text-dim"} />
                    <span className="text-sm font-medium">{ue[t]}</span>
                    {s && <span className="ml-auto w-2 h-2 rounded-full bg-blueprint-cyan shrink-0" />}
                  </div>
                  <p className="text-xs leading-relaxed opacity-75">{it[t]}</p>
                </button>
              );
            })}
          </div>
        </div>
        <div className="border-t border-blueprint-border/50 pt-5">
          <p className="text-sm font-semibold text-blueprint-white mb-3">Additional Add-ons</p>
          {re && !a.avi && (
            <div className="flex items-start gap-2 mb-4 px-4 py-3 rounded-lg bg-blueprint-amber/10 border border-blueprint-amber/30">
              <J size={16} className="text-blueprint-amber mt-0.5 shrink-0" />
              <p className="text-sm text-blueprint-amber">
                <span className="font-semibold">Supervisor with NSX VPC requires Avi.</span> VKS ingress and load
                balancing depend on the Avi add-on. Enable it below.
              </p>
            </div>
          )}
          {Se && !a.avi && (
            <div className="flex items-start gap-2 mb-4 px-4 py-3 rounded-lg bg-blueprint-cyan/10 border border-blueprint-cyan/30">
              <I size={16} className="text-blueprint-cyan mt-0.5 shrink-0" />
              <p className="text-sm text-blueprint-cyan">
                Supervisor is enabled in your design. Avi load balancing is required for VKS cluster ingress and service
                exposure.
              </p>
            </div>
          )}
          <div className="space-y-1">
            {ne.map((t) => {
              var h;
              var f;
              const s = a[t];
              if (t === "avi") {
                const v = n
                  ? lt({
                      managementDomain: r,
                      workloadDomains: l,
                      fleetConfig: c,
                    })
                  : dt({
                      managementDomain: r,
                      workloadDomains: l,
                    });
                const S = ((h = o == null ? undefined : o.listPrices) == null ? undefined : h.aviPerSu) ?? K.aviPerSu;
                const b = s ? v * S : 0;
                const N = {
                  enabled: false,
                  seGroups: 1,
                  sesPerGroup: 2,
                  vcpusPerSe: 4,
                };
                const Ce = [
                  {
                    label: "Management Domain",
                    seConfig: r == null ? undefined : r.aviSeConfig,
                    onUpdate: (p) =>
                      X({
                        aviSeConfig: p,
                      }),
                  },
                  ...(l ?? []).map((p) => ({
                    label: p.name ?? "Workload Domain",
                    seConfig: p.aviSeConfig,
                    onUpdate: (y) =>
                      ge(p.id, {
                        aviSeConfig: y,
                      }),
                  })),
                ];
                return (
                  <div
                    className={`rounded-lg border transition-colors ${s ? "border-blueprint-cyan/30 bg-blueprint-cyan/5" : "border-blueprint-border hover:border-blueprint-border/80"}`}
                    key={t}
                  >
                    <div className="flex items-center justify-between px-4 py-3">
                      <div className="flex-1 min-w-0 mr-4">
                        <p className="text-sm font-medium text-blueprint-white">{L[t]}</p>
                        <p className="text-xs text-blueprint-text-dim mt-0.5">{he[t]}</p>
                      </div>
                      <button
                        onClick={() => ee(t, !s)}
                        className="shrink-0 cursor-pointer"
                        title={s ? "Disable NSX Advanced Load Balancer" : "Enable NSX Advanced Load Balancer"}
                      >
                        {s ? (
                          <O size={28} className="text-blueprint-cyan" />
                        ) : (
                          <R size={28} className="text-blueprint-text-dim" />
                        )}
                      </button>
                    </div>
                    {s && (
                      <div className="px-4 pb-4 pt-2 border-t border-blueprint-border/30">
                        <p className="text-xs text-blueprint-text-dim mb-3">
                          <span className="text-blueprint-amber font-medium">Controllers (3 nodes) are free</span> —
                          only Service Engines consume Service Units. Configure SE Groups independently per domain.
                        </p>
                        {n && <p className="text-xs text-blueprint-text-dim mb-1 font-medium">{Y ?? "Primary"}</p>}
                        {Ce.map(({ label: p, seConfig: y, onUpdate: C }) => {
                          const d = {
                            ...N,
                            ...y,
                          };
                          const U = d.enabled ? d.seGroups * d.sesPerGroup * d.vcpusPerSe : 0;
                          return (
                            <div
                              className="mb-2 rounded-sm border border-blueprint-border/30 bg-blueprint-bg-hover/20"
                              key={p}
                            >
                              <div className="flex items-center justify-between px-3 py-2">
                                <span className="text-xs font-medium text-blueprint-white">{p}</span>
                                <button
                                  onClick={() =>
                                    C({
                                      ...d,
                                      enabled: !d.enabled,
                                    })
                                  }
                                  className="cursor-pointer"
                                >
                                  {d.enabled ? (
                                    <O size={18} className="text-blueprint-cyan" />
                                  ) : (
                                    <R size={18} className="text-blueprint-text-dim" />
                                  )}
                                </button>
                              </div>
                              {d.enabled && (
                                <div className="px-3 pb-3">
                                  <div className="grid grid-cols-3 gap-2 mb-2">
                                    <div>
                                      <label className="block text-xs text-blueprint-text-dim mb-1">SE Groups</label>
                                      <select
                                        value={d.seGroups}
                                        onChange={(i) =>
                                          C({
                                            ...d,
                                            seGroups: Number(i.target.value),
                                          })
                                        }
                                        className="w-full bg-blueprint-bg border border-blueprint-border rounded-sm px-2 py-1 text-xs text-blueprint-white"
                                      >
                                        {[1, 2, 3, 4, 5, 6, 8].map((i) => (
                                          <option value={i} key={i}>
                                            {i}
                                          </option>
                                        ))}
                                      </select>
                                    </div>
                                    <div>
                                      <label className="block text-xs text-blueprint-text-dim mb-1">
                                        SEs per Group
                                      </label>
                                      <select
                                        value={d.sesPerGroup}
                                        onChange={(i) =>
                                          C({
                                            ...d,
                                            sesPerGroup: Number(i.target.value),
                                          })
                                        }
                                        className="w-full bg-blueprint-bg border border-blueprint-border rounded-sm px-2 py-1 text-xs text-blueprint-white"
                                      >
                                        {[2, 3, 4, 5, 6, 8, 10].map((i) => (
                                          <option value={i} key={i}>
                                            {i}
                                          </option>
                                        ))}
                                      </select>
                                    </div>
                                    <div>
                                      <label className="block text-xs text-blueprint-text-dim mb-1">vCPU per SE</label>
                                      <select
                                        value={d.vcpusPerSe}
                                        onChange={(i) =>
                                          C({
                                            ...d,
                                            vcpusPerSe: Number(i.target.value),
                                          })
                                        }
                                        className="w-full bg-blueprint-bg border border-blueprint-border rounded-sm px-2 py-1 text-xs text-blueprint-white"
                                      >
                                        {[2, 4, 8, 16, 32].map((i) => (
                                          <option value={i} key={i}>
                                            {i}
                                          </option>
                                        ))}
                                      </select>
                                    </div>
                                  </div>
                                  <p className="text-xs text-blueprint-text-dim">
                                    <span className="text-blueprint-white bp-mono">{U} SU</span>{" "}
                                    <span className="italic opacity-60">
                                      ({d.seGroups}×{d.sesPerGroup}×{d.vcpusPerSe} vCPU)
                                    </span>
                                  </p>
                                </div>
                              )}
                            </div>
                          );
                        })}
                        {n &&
                          ((f = c == null ? undefined : c.vcfInstances) == null
                            ? undefined
                            : f.map((p) => {
                                var C;
                                var d;
                                var U;
                                const y = [];
                                if (
                                  (d = (C = p.managementDomain) == null ? undefined : C.aviSeConfig) != null &&
                                  d.enabled
                                ) {
                                  y.push({
                                    label: "Management Domain",
                                    seConfig: p.managementDomain.aviSeConfig,
                                  });
                                }
                                for (const i of p.workloadDomains ?? []) {
                                  if ((U = i.aviSeConfig) != null && U.enabled) {
                                    y.push({
                                      label: i.name ?? "Workload Domain",
                                      seConfig: i.aviSeConfig,
                                    });
                                  }
                                }
                                if (y.length === 0) {
                                  return null;
                                } else {
                                  return (
                                    <div className="mt-2" key={p.id}>
                                      <p className="text-xs text-blueprint-text-dim mb-1 font-medium">{p.name}</p>
                                      {y.map(({ label: i, seConfig: Te }) => {
                                        const F = {
                                          ...N,
                                          ...Te,
                                        };
                                        const Ee = F.seGroups * F.sesPerGroup * F.vcpusPerSe;
                                        return (
                                          <div
                                            className="mb-2 rounded-sm border border-blueprint-border/20 bg-blueprint-bg-hover/10"
                                            key={`${p.id}-${i}`}
                                          >
                                            <div className="flex items-center justify-between px-3 py-2">
                                              <span className="text-xs text-blueprint-text-dim">{i}</span>
                                              <span className="text-xs text-blueprint-white bp-mono">{Ee} SU</span>
                                            </div>
                                            <div className="px-3 pb-2">
                                              <p className="text-xs text-blueprint-text-dim italic opacity-60">
                                                {F.seGroups}×{F.sesPerGroup}×{F.vcpusPerSe} vCPU
                                              </p>
                                            </div>
                                          </div>
                                        );
                                      })}
                                    </div>
                                  );
                                }
                              }))}
                        <div className="flex items-center justify-between bg-blueprint-bg-hover/50 rounded-sm px-3 py-2 mt-1">
                          <span className="text-xs text-blueprint-text-dim">
                            Total Service Units:{" "}
                            <span className="text-blueprint-white font-medium bp-mono">{v} SU</span>
                          </span>
                          <span className="text-xs text-blueprint-text-dim">
                            Est. cost: <span className="text-blueprint-cyan font-medium bp-mono">{m(b)}/yr</span>
                          </span>
                          <span className="text-xs text-blueprint-text-dim italic">~${S.toLocaleString()}/SU list</span>
                        </div>
                      </div>
                    )}
                  </div>
                );
              }
              return (
                <div
                  className={`flex items-center justify-between px-4 py-3 rounded-lg border transition-colors ${s ? "border-blueprint-cyan/30 bg-blueprint-cyan/5" : "border-blueprint-border hover:border-blueprint-border/80"}`}
                  key={t}
                >
                  <div className="flex-1 min-w-0 mr-4">
                    <p className="text-sm font-medium text-blueprint-white">{L[t]}</p>
                    <p className="text-xs text-blueprint-text-dim mt-0.5">{he[t]}</p>
                  </div>
                  <button
                    onClick={() => ee(t, !s)}
                    className="shrink-0 cursor-pointer"
                    title={s ? `Disable ${L[t]}` : `Enable ${L[t]}`}
                  >
                    {s ? (
                      <O size={28} className="text-blueprint-cyan" />
                    ) : (
                      <R size={28} className="text-blueprint-text-dim" />
                    )}
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </div>
      <div className="bp-card p-6 mb-6">
        <h2 className="text-xl font-semibold mb-1 flex items-center gap-2 text-blueprint-white">
          <div className="w-3 h-3 bg-purple-400 rounded-full shadow-[0_0_8px_rgba(192,132,252,0.5)]" />
          Edge Node Licensing
        </h2>
        <p className="text-xs text-blueprint-text-dim mb-4 bp-mono">
          NSX Edge nodes are covered differently depending on form factor
        </p>
        {u.edgeClusters.length > 0 && (
          <div className="mb-4">
            <p className="text-sm font-semibold text-blueprint-white mb-2">Configured Edge Clusters</p>
            <div className="overflow-x-auto">
              <table className="w-full table-fixed">
                <thead className="border-b border-blueprint-border">
                  <tr>
                    {n && (
                      <th className="w-[20%] px-3 py-2 text-left text-xs font-semibold text-purple-400 uppercase tracking-wider">
                        Instance
                      </th>
                    )}
                    <th
                      className={`${n ? "w-[22%]" : "w-[30%]"} px-3 py-2 text-left text-xs font-semibold text-purple-400 uppercase tracking-wider`}
                    >
                      Domain
                    </th>
                    <th
                      className={`${n ? "w-[25%]" : "w-[30%]"} px-3 py-2 text-left text-xs font-semibold text-purple-400 uppercase tracking-wider`}
                    >
                      Edge Cluster
                    </th>
                    <th
                      className={`${n ? "w-[16%]" : "w-[20%]"} px-3 py-2 text-right text-xs font-semibold text-purple-400 uppercase tracking-wider`}
                    >
                      Members
                    </th>
                    <th
                      className={`${n ? "w-[17%]" : "w-[20%]"} px-3 py-2 text-right text-xs font-semibold text-purple-400 uppercase tracking-wider`}
                    >
                      Form Factor
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {u.edgeClusters.map((t, s) => (
                    <tr
                      className="border-b border-blueprint-border/50"
                      key={`${t.instance ?? ""}-${t.domain}-${t.clusterName}-${s}`}
                    >
                      {n && <td className="px-3 py-2 text-sm text-blueprint-text-dim truncate">{t.instance}</td>}
                      <td className="px-3 py-2 text-sm text-blueprint-text-secondary">{t.domain}</td>
                      <td className="px-3 py-2 text-sm text-blueprint-white">{t.clusterName}</td>
                      <td className="px-3 py-2 text-right bp-mono text-sm text-blueprint-text-secondary">
                        {t.memberCount}
                      </td>
                      <td className="px-3 py-2 text-right text-sm text-blueprint-text-secondary capitalize">
                        {t.formFactor}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="flex items-start gap-2 mt-2">
              <I size={14} className="text-blueprint-text-dim mt-0.5 shrink-0" />
              <p className="text-xs text-blueprint-text-dim">
                VM-based edge nodes run on licensed ESX hosts — no additional per-core cost. Bare-metal edge hosts add
                to the licensed core count.
              </p>
            </div>
          </div>
        )}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="px-4 py-3 rounded-lg border border-blueprint-border bg-blueprint-bg-hover">
            <div className="flex items-center gap-2 mb-2">
              <Q size={16} className="text-blueprint-cyan" />
              <p className="text-sm font-semibold text-blueprint-white">VM Edge Node</p>
            </div>
            <p className="text-xs text-blueprint-text-dim">
              Runs on licensed VCF hosts. No additional license needed — covered by the host's per-core subscription.
            </p>
          </div>
          <div className="px-4 py-3 rounded-lg border border-blueprint-border bg-blueprint-bg-hover">
            <div className="flex items-center gap-2 mb-2">
              <Q size={16} className="text-blueprint-amber" />
              <p className="text-sm font-semibold text-blueprint-white">Bare-Metal Edge</p>
            </div>
            <p className="text-xs text-blueprint-text-dim">
              Dedicated physical servers. Cores on bare-metal edge hosts are included in the licensed core count if
              managed by VCF.
            </p>
          </div>
          <div className="px-4 py-3 rounded-lg border border-blueprint-border bg-blueprint-bg-hover">
            <div className="flex items-center gap-2 mb-2">
              <Q size={16} className="text-purple-400" />
              <p className="text-sm font-semibold text-blueprint-white">VCFE (Virtual)</p>
            </div>
            <p className="text-xs text-blueprint-text-dim">
              VCF Edge for small sites — lightweight VM-based edge. Licensed per-core as part of the standard VCF
              subscription.
            </p>
          </div>
        </div>
      </div>
      {M && P && (
        <div className="bp-card p-6 mb-6">
          <h2 className="text-xl font-semibold mb-1 flex items-center gap-2 text-blueprint-white">
            <div className="w-3 h-3 bg-blue-400 rounded-full shadow-[0_0_8px_rgba(96,165,250,0.5)]" />
            Fleet Licensing Breakdown
          </h2>
          <p className="text-xs text-blueprint-text-dim mb-4 bp-mono">
            Per-instance core counts across {P.instances.length} VCF instance{P.instances.length !== 1 ? "s" : ""}
          </p>
          <div className="overflow-x-auto">
            <table className="w-full table-fixed">
              <thead className="border-b border-blueprint-border">
                <tr>
                  <th className="w-[30%] px-3 py-2 text-left text-xs font-semibold text-blue-400 uppercase tracking-wider">
                    Instance
                  </th>
                  <th className="w-[15%] px-3 py-2 text-left text-xs font-semibold text-blue-400 uppercase tracking-wider">
                    Role
                  </th>
                  <th className="w-[20%] px-3 py-2 text-left text-xs font-semibold text-blue-400 uppercase tracking-wider">
                    Location
                  </th>
                  <th className="w-[15%] px-3 py-2 text-right text-xs font-semibold text-blue-400 uppercase tracking-wider">
                    Clusters
                  </th>
                  <th className="w-[20%] px-3 py-2 text-right text-xs font-semibold text-blue-400 uppercase tracking-wider">
                    Lic. Cores
                  </th>
                </tr>
              </thead>
              <tbody>
                {P.instances.map((t) => (
                  <tr className="border-b border-blueprint-border/50" key={t.id}>
                    <td className="px-3 py-2 text-sm text-blueprint-white">{t.name}</td>
                    <td className="px-3 py-2 text-sm text-blueprint-text-secondary capitalize">{t.role}</td>
                    <td className="px-3 py-2 text-sm text-blueprint-text-secondary">{t.location}</td>
                    <td className="px-3 py-2 text-right bp-mono text-sm text-blueprint-text-secondary">
                      {t.clusterCount}
                    </td>
                    <td className="px-3 py-2 text-right bp-mono text-sm text-blueprint-cyan font-medium">
                      {t.cores.toLocaleString()}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot>
                <tr className="border-t border-blueprint-border">
                  <td colSpan={4} className="px-3 py-2 text-sm font-semibold text-blueprint-text-secondary">
                    Fleet Total
                  </td>
                  <td className="px-3 py-2 text-right bp-mono text-sm font-bold text-blueprint-cyan">
                    {P.totalCores.toLocaleString()}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      )}
      <div className="bp-card p-6">
        <h2 className="text-xl font-semibold mb-4 flex items-center gap-2 text-blueprint-white">
          <div className="w-3 h-3 bg-blueprint-cyan rounded-full shadow-[0_0_8px_rgba(0,206,209,0.5)]" />
          Estimated Annual Cost Summary{n ? " (Fleet-Wide)" : ""}
        </h2>
        <div className="space-y-3">
          <div className="flex justify-between items-center py-2 border-b border-blueprint-border/50">
            <span className="text-sm text-blueprint-text-secondary">Base VCF 9 Bundle</span>
            <span className="bp-mono text-sm text-blueprint-white">{m(j.base)}</span>
          </div>
          {a.vdefendTier !== "none" && (
            <div className="flex justify-between items-center py-2 border-b border-blueprint-border/50 pl-4">
              <span className="text-sm text-blueprint-text-secondary">{ue[a.vdefendTier]}</span>
              <span className="bp-mono text-sm text-blueprint-text-secondary">add-on</span>
            </div>
          )}
          {ne
            .filter((t) => a[t])
            .map((t) => (
              <div className="flex justify-between items-center py-2 border-b border-blueprint-border/50 pl-4" key={t}>
                <span className="text-sm text-blueprint-text-secondary">{L[t]}</span>
                <span className="bp-mono text-sm text-blueprint-text-secondary">add-on</span>
              </div>
            ))}
          {j.vsanAddon > 0 && (
            <div className="flex justify-between items-center py-2 border-b border-blueprint-border/50 pl-4">
              <span className="text-sm text-blueprint-text-secondary">vSAN Add-on ({x.overageTiB} TiB overage)</span>
              <span className="bp-mono text-sm text-blueprint-amber">{m(j.vsanAddon)}/yr</span>
            </div>
          )}
          <div className="flex justify-between items-center py-3 border-t border-blueprint-border">
            <span className="text-sm font-semibold text-blueprint-white">
              Estimated Annual Total
              {n && $ > 0 && (
                <span className="text-xs font-normal text-blueprint-cyan ml-2">(with fleet entitlement pooling)</span>
              )}
            </span>
            <span className="bp-mono text-lg font-bold text-blueprint-cyan">{m(j.customerTotal)}</span>
          </div>
          {n && g && $ > 0 && (
            <e.Fragment>
              <div className="flex justify-between items-center py-2 border-b border-blueprint-border/30">
                <span className="text-xs text-blueprint-text-dim">Without pooling (sum of individual instances)</span>
                <span className="bp-mono text-xs text-blueprint-text-dim">{m(g.total)}</span>
              </div>
              <div className="flex justify-between items-center py-2">
                <span className="text-xs text-blueprint-cyan font-medium">Fleet entitlement pooling saves</span>
                <span className="bp-mono text-xs text-blueprint-cyan font-medium">-{m($)}/yr</span>
              </div>
            </e.Fragment>
          )}
          <div className="flex justify-between items-center">
            <span className="text-xs text-blueprint-text-dim">Cost per licensed core</span>
            <span className="bp-mono text-xs text-blueprint-text-dim">
              {E > 0 ? `${m(j.customerPerCore)} / core / yr` : "—"}
            </span>
          </div>
        </div>
        <div className="mt-4 pt-4 border-t border-blueprint-border flex items-start gap-2">
          <J size={14} className="text-blueprint-amber mt-0.5 shrink-0" />
          <p className="text-xs text-blueprint-text-dim">
            All figures are rough estimates for design planning purposes only. Actual pricing requires a Broadcom
            Enterprise License Agreement (ELA) negotiation. Costs vary significantly based on contract terms, discount
            tiers, and support level.
          </p>
        </div>
      </div>
    </div>
  );
}
export { Nt as default };
