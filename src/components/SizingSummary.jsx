import { vcfx } from "../vcfx/runtime.js";
import { j as e } from "../vendor/reactflow.js";
import { r as D, aF as R, aG as E, q as A, ah as T, ar as F, aq as L, N as H, R as V } from "../vendor/icons.js";
import { l as z, a as M, m as P, n as p, w as _, o as G } from "../main.jsx";
import "../vendor/cjs-helpers.js";
function q(n) {
  return z();
}
function W() {
  const n = M(
    P((t) => ({
      version: t.design.version,
      workloadDomains: t.design.workloadDomains,
    })),
  );
  const r = M((t) => t.sizing);
  q(n.version);
  const [i, S] = D.useState(false);
  const l = (t) => (i ? t * 2 : t);
  const h = (t) => (t === undefined ? "—" : t);
  const u = (t, s, a) => (a === undefined ? "—" : (t ?? s));
  if (r) {
    return (
      <div className="p-8">
        <h1 className="text-3xl font-bold text-blueprint-white mb-2">Sizing Summary</h1>
        <p className="text-blueprint-text-dim mb-8 bp-mono text-sm">
          Resource calculations for your VCF {n.version} deployment
        </p>
        <div className="flex justify-end mb-2">
          <button
            onClick={() => S(!i)}
            className={`flex items-center gap-2 px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${i ? "bg-green-500/20 text-green-400 border border-green-500/30" : "bg-blueprint-bg-hover text-blueprint-text-secondary border border-blueprint-border hover:border-green-500/30"}`}
            title="Toggle between physical cores and logical processors (hyperthreading x2)"
          >
            {i ? <R size={18} className="text-green-400" /> : <E size={18} />}
            {i ? "HT: On (x2)" : "Hyperthreading"}
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bp-stat-card p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-blueprint-bg-hover border border-blueprint-border rounded-lg">
                <A className="text-blueprint-cyan" size={24} />
              </div>
              <span className="text-blueprint-text-secondary">Total Hosts</span>
            </div>
            <p className="text-3xl font-bold text-blueprint-white bp-mono">{r.totals.totalHosts}</p>
            <p className="text-sm text-blueprint-text-dim mt-1">Across {r.totals.totalDomains} domain(s)</p>
          </div>
          <div className="bp-stat-card p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-blueprint-bg-hover border border-blueprint-border rounded-lg">
                <T className="text-blueprint-cyan" size={24} />
              </div>
              <span className="text-blueprint-text-secondary">{i ? "Logical Processors (HT)" : "Total pCPUs"}</span>
            </div>
            <p className="text-3xl font-bold text-blueprint-white bp-mono">{l(r.totals.totalCpu).toLocaleString()}</p>
            <p className="text-sm text-blueprint-text-dim mt-1">
              {i ? "Hyperthreaded (cores x2)" : "Physical cores capacity"}
            </p>
          </div>
          <div className="bp-stat-card p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-blueprint-bg-hover border border-blueprint-border rounded-lg">
                <F className="text-blueprint-cyan" size={24} />
              </div>
              <span className="text-blueprint-text-secondary">Total RAM</span>
            </div>
            <p className="text-3xl font-bold text-blueprint-white bp-mono">
              {r.totals.totalRamGB >= 1024
                ? `${(r.totals.totalRamGB / 1024).toFixed(1)} TB`
                : `${r.totals.totalRamGB} GB`}
            </p>
            <p className="text-sm text-blueprint-text-dim mt-1">{r.totals.totalRamGB.toLocaleString()} GB</p>
          </div>
          <div className="bp-stat-card p-6">
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-blueprint-bg-hover border border-blueprint-border rounded-lg">
                <L className="text-blueprint-cyan" size={24} />
              </div>
              <span className="text-blueprint-text-secondary">Total Storage</span>
            </div>
            <p className="text-3xl font-bold text-blueprint-white bp-mono">{r.totals.totalStorageTB.toFixed(1)} TB</p>
            <p className="text-sm text-blueprint-text-dim mt-1">Usable after redundancy</p>
          </div>
        </div>
        {vcfx.consolidatedCapacityCard({
          jsx: e,
          sizing: r,
        })}
        <div className="bp-card p-6 mb-6">
          <h2 className="text-xl font-semibold mb-4 flex items-center gap-2 text-blueprint-white">
            <div className="w-3 h-3 bg-blueprint-cyan rounded-full shadow-[0_0_8px_rgba(0,206,209,0.5)]" />
            Management Domain
          </h2>
          <div className="overflow-x-auto">
            <table className="w-full table-fixed">
              <thead className="border-b border-blueprint-border">
                <tr>
                  <th className="w-[28%] px-4 py-3 text-left text-sm font-semibold text-blueprint-cyan uppercase tracking-wider">
                    Cluster
                  </th>
                  <th className="w-[10%] px-4 py-3 text-right text-sm font-semibold text-blueprint-cyan uppercase tracking-wider">
                    Hosts
                  </th>
                  <th className="w-[12%] px-4 py-3 text-right text-sm font-semibold text-blueprint-cyan uppercase tracking-wider">
                    CPU
                  </th>
                  <th className="w-[16%] px-4 py-3 text-right text-sm font-semibold text-blueprint-cyan uppercase tracking-wider">
                    RAM (GB)
                  </th>
                  {r.managementDomain.totalEffectiveMemoryGB !== undefined && (
                    <th
                      className="w-[20%] px-4 py-3 text-right text-sm font-semibold text-blueprint-cyan uppercase tracking-wider"
                      title="DRAM + NVMe tier capacity (before tiering overhead) — shown only for clusters with memory tiering enabled"
                    >
                      Effective Memory (GB)
                    </th>
                  )}
                  <th className="w-[14%] px-4 py-3 text-right text-sm font-semibold text-blueprint-cyan uppercase tracking-wider">
                    Storage (TB)
                  </th>
                </tr>
              </thead>
              <tbody>
                {r.managementDomain.clusters.map((t) => (
                  <tr className="border-b border-blueprint-border/50" key={t.clusterId}>
                    <td className="px-4 py-3 font-medium text-blueprint-white truncate">{t.clusterName}</td>
                    <td className="px-4 py-3 text-right bp-mono text-blueprint-text-secondary">{t.hostCount}</td>
                    <td className="px-4 py-3 text-right bp-mono text-blueprint-text-secondary">{l(t.cpuCapacity)}</td>
                    <td className="px-4 py-3 text-right bp-mono text-blueprint-text-secondary">{t.ramCapacityGB}</td>
                    {r.managementDomain.totalEffectiveMemoryGB !== undefined && (
                      <td className="px-4 py-3 text-right bp-mono text-blueprint-text-secondary">
                        {u(t.effectiveMemoryGB, t.ramCapacityGB, r.managementDomain.totalEffectiveMemoryGB)}
                      </td>
                    )}
                    <td className="px-4 py-3 text-right bp-mono text-blueprint-text-secondary">
                      {t.usableStorageTB.toFixed(1)}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="bg-blueprint-bg-hover">
                <tr>
                  <td className="px-4 py-3 font-semibold text-blueprint-white">Subtotal</td>
                  <td className="px-4 py-3 text-right bp-mono font-semibold text-blueprint-white">
                    {r.managementDomain.totalHosts}
                  </td>
                  <td className="px-4 py-3 text-right bp-mono font-semibold text-blueprint-white">
                    {l(r.managementDomain.totalCpu)}
                  </td>
                  <td className="px-4 py-3 text-right bp-mono font-semibold text-blueprint-white">
                    {r.managementDomain.totalRamGB}
                  </td>
                  {r.managementDomain.totalEffectiveMemoryGB !== undefined && (
                    <td className="px-4 py-3 text-right bp-mono font-semibold text-blueprint-white">
                      {h(r.managementDomain.totalEffectiveMemoryGB)}
                    </td>
                  )}
                  <td className="px-4 py-3 text-right bp-mono font-semibold text-blueprint-white">
                    {r.managementDomain.totalStorageTB.toFixed(1)}
                  </td>
                </tr>
              </tfoot>
            </table>
          </div>
          {r.managementDomain.totalEffectiveMemoryGB !== undefined && (
            <p className="text-sm text-blueprint-text-dim mt-3">
              Effective Memory = DRAM + NVMe tier, before tiering overhead. Clusters without memory tiering show their
              DRAM, so the column adds up to the subtotal. RAM (GB) remains physical DRAM only.
            </p>
          )}
        </div>
        {r.workloadDomains.length > 0 && (
          <div className="space-y-6">
            {r.workloadDomains.map((t) => (
              <div className="bp-card p-6" key={t.domainId}>
                <h2 className="text-xl font-semibold mb-4 flex items-center gap-2 text-blueprint-white">
                  <div className="w-3 h-3 bg-blueprint-amber rounded-full shadow-[0_0_8px_rgba(243,156,18,0.5)]" />
                  {t.domainName}
                </h2>
                <div className="overflow-x-auto">
                  <table className="w-full table-fixed">
                    <thead className="border-b border-blueprint-border">
                      <tr>
                        <th className="w-[28%] px-4 py-3 text-left text-sm font-semibold text-blueprint-cyan uppercase tracking-wider">
                          Cluster
                        </th>
                        <th className="w-[10%] px-4 py-3 text-right text-sm font-semibold text-blueprint-cyan uppercase tracking-wider">
                          Hosts
                        </th>
                        <th className="w-[12%] px-4 py-3 text-right text-sm font-semibold text-blueprint-cyan uppercase tracking-wider">
                          CPU
                        </th>
                        <th className="w-[16%] px-4 py-3 text-right text-sm font-semibold text-blueprint-cyan uppercase tracking-wider">
                          RAM (GB)
                        </th>
                        {t.totalEffectiveMemoryGB !== undefined && (
                          <th
                            className="w-[20%] px-4 py-3 text-right text-sm font-semibold text-blueprint-cyan uppercase tracking-wider"
                            title="DRAM + NVMe tier capacity (before tiering overhead) — shown only for clusters with memory tiering enabled"
                          >
                            Effective Memory (GB)
                          </th>
                        )}
                        <th className="w-[14%] px-4 py-3 text-right text-sm font-semibold text-blueprint-cyan uppercase tracking-wider">
                          Storage (TB)
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {t.clusters.map((s) => (
                        <tr className="border-b border-blueprint-border/50" key={s.clusterId}>
                          <td className="px-4 py-3 font-medium text-blueprint-white truncate">{s.clusterName}</td>
                          <td className="px-4 py-3 text-right bp-mono text-blueprint-text-secondary">{s.hostCount}</td>
                          <td className="px-4 py-3 text-right bp-mono text-blueprint-text-secondary">
                            {l(s.cpuCapacity)}
                          </td>
                          <td className="px-4 py-3 text-right bp-mono text-blueprint-text-secondary">
                            {s.ramCapacityGB}
                          </td>
                          {t.totalEffectiveMemoryGB !== undefined && (
                            <td className="px-4 py-3 text-right bp-mono text-blueprint-text-secondary">
                              {u(s.effectiveMemoryGB, s.ramCapacityGB, t.totalEffectiveMemoryGB)}
                            </td>
                          )}
                          <td className="px-4 py-3 text-right bp-mono text-blueprint-text-secondary">
                            {s.usableStorageTB.toFixed(1)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                    <tfoot className="bg-blueprint-bg-hover">
                      <tr>
                        <td className="px-4 py-3 font-semibold text-blueprint-white">Subtotal</td>
                        <td className="px-4 py-3 text-right bp-mono font-semibold text-blueprint-white">
                          {t.totalHosts}
                        </td>
                        <td className="px-4 py-3 text-right bp-mono font-semibold text-blueprint-white">
                          {l(t.totalCpu)}
                        </td>
                        <td className="px-4 py-3 text-right bp-mono font-semibold text-blueprint-white">
                          {t.totalRamGB}
                        </td>
                        {t.totalEffectiveMemoryGB !== undefined && (
                          <td className="px-4 py-3 text-right bp-mono font-semibold text-blueprint-white">
                            {h(t.totalEffectiveMemoryGB)}
                          </td>
                        )}
                        <td className="px-4 py-3 text-right bp-mono font-semibold text-blueprint-white">
                          {t.totalStorageTB.toFixed(1)}
                        </td>
                      </tr>
                    </tfoot>
                  </table>
                </div>
                {t.totalEffectiveMemoryGB !== undefined && (
                  <p className="text-sm text-blueprint-text-dim mt-3">
                    Effective Memory = DRAM + NVMe tier, before tiering overhead. Clusters without memory tiering show
                    their DRAM, so the column adds up to the subtotal. RAM (GB) remains physical DRAM only.
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
        {n.workloadDomains.length > 0 && (
          <div className="bp-card p-6 mt-6">
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2 text-blueprint-white">
              <H className="text-blueprint-amber" size={20} />
              Workload Domain VM Resources
            </h2>
            <p className="text-sm text-blueprint-text-dim mb-4">
              Infrastructure VMs per workload domain (vCenter Server + NSX Manager cluster)
            </p>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="border-b border-blueprint-border">
                  <tr>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-blueprint-cyan uppercase tracking-wider">
                      Workload Domain
                    </th>
                    <th className="px-4 py-3 text-left text-sm font-semibold text-blueprint-cyan uppercase tracking-wider">
                      Component
                    </th>
                    <th className="px-4 py-3 text-center text-sm font-semibold text-blueprint-cyan uppercase tracking-wider">
                      Instances
                    </th>
                    <th className="px-4 py-3 text-right text-sm font-semibold text-blueprint-cyan uppercase tracking-wider">
                      vCPU
                    </th>
                    <th className="px-4 py-3 text-right text-sm font-semibold text-blueprint-cyan uppercase tracking-wider">
                      RAM (GB)
                    </th>
                    <th className="px-4 py-3 text-right text-sm font-semibold text-blueprint-cyan uppercase tracking-wider">
                      Storage (GB)
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {n.workloadDomains.map((t) => {
                    var N;
                    var f;
                    var v;
                    var w;
                    const s = t.vmRequirements;
                    const a = ((N = t.nsxAdvanced) == null ? undefined : N.edgeClusters) || [];
                    const m = p(s, a, n.version);
                    const g = _(s.nsxManagers, n.version);
                    const o = g ? 0 : s.nsxManagers.clusterSize;
                    const y = a.length > 0;
                    const C = a.reduce((c, x) => c + x.memberCount, 0);
                    const j = (f = s.securityServicesPlatform) == null ? undefined : f.enabled;
                    const k =
                      2 + (y ? 1 : 0) + ((v = s.aviLoadBalancer) != null && v.enabled ? 1 : 0) + (j ? 1 : 0) + 1;
                    return (
                      <V.Fragment key={t.id}>
                        <tr className="border-b border-blueprint-border/50">
                          <td className="px-4 py-3 font-medium text-blueprint-white" rowSpan={k}>
                            {t.name}
                          </td>
                          <td className="px-4 py-3 text-blueprint-text-secondary">
                            <span className="inline-flex items-center gap-2">
                              <span className="w-2 h-2 bg-indigo-500 rounded-full" />
                              vCenter Server ({s.vCenterServer.formFactor})
                            </span>
                          </td>
                          <td className="px-4 py-3 text-center bp-mono text-blueprint-text-secondary">1</td>
                          <td className="px-4 py-3 text-right bp-mono text-blueprint-text-secondary">
                            {s.vCenterServer.vcpu}
                          </td>
                          <td className="px-4 py-3 text-right bp-mono text-blueprint-text-secondary">
                            {s.vCenterServer.memoryGB}
                          </td>
                          <td className="px-4 py-3 text-right bp-mono text-blueprint-text-secondary">
                            {s.vCenterServer.storageGB}
                          </td>
                        </tr>
                        <tr className="border-b border-blueprint-border/50">
                          <td className="px-4 py-3 text-blueprint-text-secondary">
                            <span className="inline-flex items-center gap-2">
                              <span className="w-2 h-2 bg-green-500 rounded-full" />
                              {g
                                ? "NSX Manager (shared with management domain)"
                                : `NSX Manager (${s.nsxManagers.formFactor})`}
                            </span>
                          </td>
                          <td className="px-4 py-3 text-center bp-mono text-blueprint-text-secondary">{o}</td>
                          <td className="px-4 py-3 text-right bp-mono text-blueprint-text-secondary">
                            {s.nsxManagers.vcpu * o}
                          </td>
                          <td className="px-4 py-3 text-right bp-mono text-blueprint-text-secondary">
                            {s.nsxManagers.memoryGB * o}
                          </td>
                          <td className="px-4 py-3 text-right bp-mono text-blueprint-text-secondary">
                            {s.nsxManagers.storageGB * o}
                          </td>
                        </tr>
                        {y &&
                          (() => {
                            let c = 0;
                            let x = 0;
                            let B = 0;
                            for (const d of a) {
                              const b = G[d.formFactor] || G.large;
                              c += b.vcpu * d.memberCount;
                              x += b.memoryGB * d.memberCount;
                              B += b.storageGB * d.memberCount;
                            }
                            return (
                              <tr className="border-b border-blueprint-border/50">
                                <td className="px-4 py-3 text-blueprint-text-secondary">
                                  <span className="inline-flex items-center gap-2">
                                    <span className="w-2 h-2 bg-cyan-500 rounded-full" />
                                    NSX Edge ({a.length} cluster{a.length > 1 ? "s" : ""})
                                  </span>
                                </td>
                                <td className="px-4 py-3 text-center bp-mono text-blueprint-text-secondary">{C}</td>
                                <td className="px-4 py-3 text-right bp-mono text-blueprint-text-secondary">{c}</td>
                                <td className="px-4 py-3 text-right bp-mono text-blueprint-text-secondary">{x}</td>
                                <td className="px-4 py-3 text-right bp-mono text-blueprint-text-secondary">{B}</td>
                              </tr>
                            );
                          })()}
                        {((w = s.aviLoadBalancer) == null ? undefined : w.enabled) && (
                          <tr className="border-b border-blueprint-border/50">
                            <td className="px-4 py-3 text-blueprint-text-secondary">
                              <span className="inline-flex items-center gap-2">
                                <span className="w-2 h-2 bg-orange-500 rounded-full" />
                                Avi Load Balancer ({s.aviLoadBalancer.formFactor})
                              </span>
                            </td>
                            <td className="px-4 py-3 text-center bp-mono text-blueprint-text-secondary">
                              {s.aviLoadBalancer.instanceCount}
                            </td>
                            <td className="px-4 py-3 text-right bp-mono text-blueprint-text-secondary">
                              {s.aviLoadBalancer.vcpu * s.aviLoadBalancer.instanceCount}
                            </td>
                            <td className="px-4 py-3 text-right bp-mono text-blueprint-text-secondary">
                              {s.aviLoadBalancer.memoryGB * s.aviLoadBalancer.instanceCount}
                            </td>
                            <td className="px-4 py-3 text-right bp-mono text-blueprint-text-secondary">
                              {s.aviLoadBalancer.storageGB * s.aviLoadBalancer.instanceCount}
                            </td>
                          </tr>
                        )}
                        {j && s.securityServicesPlatform && (
                          <tr className="border-b border-blueprint-border/50">
                            <td className="px-4 py-3 text-blueprint-text-secondary">
                              <span className="inline-flex items-center gap-2">
                                <span className="w-2 h-2 bg-red-500 rounded-full" />
                                Security Services Platform
                              </span>
                            </td>
                            <td className="px-4 py-3 text-center bp-mono text-blueprint-text-secondary">1</td>
                            <td className="px-4 py-3 text-right bp-mono text-blueprint-text-secondary">
                              {s.securityServicesPlatform.vcpu}
                            </td>
                            <td className="px-4 py-3 text-right bp-mono text-blueprint-text-secondary">
                              {s.securityServicesPlatform.memoryGB}
                            </td>
                            <td className="px-4 py-3 text-right bp-mono text-blueprint-text-secondary">
                              {s.securityServicesPlatform.storageGB}
                            </td>
                          </tr>
                        )}
                        <tr className="bg-blueprint-bg-hover border-b border-blueprint-border">
                          <td className="px-4 py-3 text-sm font-semibold text-blueprint-amber">Subtotal</td>
                          <td className="px-4 py-3 text-center bp-mono text-blueprint-text-dim">—</td>
                          <td className="px-4 py-3 text-right bp-mono font-semibold text-blueprint-white">{m.vcpu}</td>
                          <td className="px-4 py-3 text-right bp-mono font-semibold text-blueprint-white">
                            {m.memoryGB}
                          </td>
                          <td className="px-4 py-3 text-right bp-mono font-semibold text-blueprint-white">
                            {m.storageGB}
                          </td>
                        </tr>
                      </V.Fragment>
                    );
                  })}
                </tbody>
                <tfoot className="bg-blueprint-amber text-blueprint-bg">
                  <tr>
                    <td className="px-4 py-3 font-semibold" colSpan={3}>
                      Total Workload Domain VMs
                    </td>
                    <td className="px-4 py-3 text-right bp-mono font-semibold">
                      {n.workloadDomains.reduce((t, s) => {
                        var a;
                        return (
                          t +
                          p(s.vmRequirements, (a = s.nsxAdvanced) == null ? undefined : a.edgeClusters, n.version).vcpu
                        );
                      }, 0)}
                    </td>
                    <td className="px-4 py-3 text-right bp-mono font-semibold">
                      {n.workloadDomains.reduce((t, s) => {
                        var a;
                        return (
                          t +
                          p(s.vmRequirements, (a = s.nsxAdvanced) == null ? undefined : a.edgeClusters, n.version)
                            .memoryGB
                        );
                      }, 0)}
                    </td>
                    <td className="px-4 py-3 text-right bp-mono font-semibold">
                      {n.workloadDomains.reduce((t, s) => {
                        var a;
                        return (
                          t +
                          p(s.vmRequirements, (a = s.nsxAdvanced) == null ? undefined : a.edgeClusters, n.version)
                            .storageGB
                        );
                      }, 0)}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>
        )}
        <div className="bp-card p-6 mt-6">
          <h2 className="text-xl font-semibold mb-4 text-blueprint-white">VCF Appliance Resources</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="border-b border-blueprint-border">
                <tr>
                  <th className="px-4 py-3 text-left text-sm font-semibold text-blueprint-cyan uppercase tracking-wider">
                    Appliance
                  </th>
                  <th className="px-4 py-3 text-center text-sm font-semibold text-blueprint-cyan uppercase tracking-wider">
                    Mode
                  </th>
                  <th className="px-4 py-3 text-right text-sm font-semibold text-blueprint-cyan uppercase tracking-wider">
                    vCPU
                  </th>
                  <th className="px-4 py-3 text-right text-sm font-semibold text-blueprint-cyan uppercase tracking-wider">
                    RAM (GB)
                  </th>
                  <th className="px-4 py-3 text-right text-sm font-semibold text-blueprint-cyan uppercase tracking-wider">
                    Storage (GB)
                  </th>
                </tr>
              </thead>
              <tbody>
                {r.appliances.breakdown.map((t) => (
                  <tr className="border-b border-blueprint-border/50" key={t.name}>
                    <td className="px-4 py-3 font-medium text-blueprint-white">{t.name}</td>
                    <td className="px-4 py-3 text-center">
                      <span
                        className={`inline-block px-2 py-1 rounded text-xs font-medium ${t.mode === "ha" ? "bg-blueprint-cyan/20 text-blueprint-cyan border border-blueprint-cyan/30" : t.mode === "simple" ? "bg-blueprint-amber/20 text-blueprint-amber border border-blueprint-amber/30" : "bg-blueprint-bg-hover text-blueprint-text-dim border border-blueprint-border"}`}
                      >
                        {t.mode === "ha" ? "HA" : t.mode === "simple" ? "Simple" : "Exclude"}
                      </span>
                    </td>
                    <td className="px-4 py-3 text-right bp-mono text-blueprint-text-secondary">
                      {t.mode === "exclude" ? "—" : t.vcpu}
                    </td>
                    <td className="px-4 py-3 text-right bp-mono text-blueprint-text-secondary">
                      {t.mode === "exclude" ? "—" : t.ramGB}
                    </td>
                    <td className="px-4 py-3 text-right bp-mono text-blueprint-text-secondary">
                      {t.mode === "exclude" ? "—" : t.storageGB}
                    </td>
                  </tr>
                ))}
              </tbody>
              <tfoot className="bg-blueprint-cyan text-blueprint-bg">
                <tr>
                  <td className="px-4 py-3 font-semibold" colSpan={2}>
                    Appliance Total
                  </td>
                  <td className="px-4 py-3 text-right bp-mono font-semibold">{r.appliances.vcpu}</td>
                  <td className="px-4 py-3 text-right bp-mono font-semibold">{r.appliances.ramGB}</td>
                  <td className="px-4 py-3 text-right bp-mono font-semibold">{r.appliances.storageGB}</td>
                </tr>
              </tfoot>
            </table>
          </div>
        </div>
      </div>
    );
  } else {
    return (
      <div className="p-8">
        <p className="text-blueprint-text-dim">Calculating sizing...</p>
      </div>
    );
  }
}
export { W as default };
