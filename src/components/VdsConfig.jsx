// "Distributed Switches" card on the Network page (management domain) and the WLD Network page
// (a workload domain): vDS profile, switches, LAG, portgroups and teaming. Logic and defaults live
// in vcfx/vds.js; this file only edits managementDomain.vdsLayout or the workload domain's
// vdsLayout. Workbook: Deploy Management Domain rows 215-290, Deploy Workload Domain 260-343.

import { vcfx } from "../vcfx/runtime.js";
import {
  LAG_DEFAULTS,
  LAG_LOAD_BALANCING,
  MAX_SWITCHES,
  NSX_MODES,
  NSX_TEAMING,
  PORTGROUP_TEAMING,
  VDS_PROFILES,
  resolveLayout,
} from "../vcfx/vds.js";
import { bringupPrefix } from "../lib/bringupJsonExport.jsx";
import { wldAsDesign, wldPrefix } from "../vcfx/wldExport.js";

const LABEL = "block text-xs font-medium text-blueprint-text-secondary mb-1";
const STATES = [
  { id: "active", label: "Active" },
  { id: "standby", label: "Standby" },
  { id: "unused", label: "Unused" },
];

function Select({ value, options, onChange, testId, disabled }) {
  return (
    <select
      value={value}
      disabled={disabled}
      data-testid={testId}
      onChange={(ev) => onChange(ev.target.value)}
      className="bp-input w-full text-sm disabled:opacity-60"
    >
      {options.map((o) => (
        <option key={o.id} value={o.id}>
          {o.label}
        </option>
      ))}
    </select>
  );
}

function Text({ value, onChange, testId, width = "w-full" }) {
  return (
    <input
      type="text"
      value={value}
      data-testid={testId}
      onChange={(ev) => onChange(ev.target.value)}
      className={`bp-input ${width} text-sm`}
    />
  );
}

function UplinkStates({ uplinks, states, onChange, testId, lag }) {
  if (lag) return <span className="text-xs text-blueprint-text-dim">LAG {lag.name} active (explicit failover)</span>;
  return (
    <div className="flex flex-wrap gap-2">
      {uplinks.map((u) => (
        <label key={u} className="flex items-center gap-1 text-xs text-blueprint-text-secondary">
          {u}
          <select
            value={states[u]}
            data-testid={`${testId}-${u}`}
            onChange={(ev) => onChange({ ...states, [u]: ev.target.value })}
            className="bp-input text-xs py-0.5"
          >
            {STATES.map((s) => (
              <option key={s.id} value={s.id}>
                {s.label}
              </option>
            ))}
          </select>
        </label>
      ))}
    </div>
  );
}

export default function VdsConfig({ design, wld, wldIndex = 0 }) {
  const view = wld ? wldAsDesign(wld) : design;
  const dom = view.managementDomain || {};
  const stored = dom.vdsLayout;
  const prefix = wld ? wldPrefix(wld, wldIndex) : bringupPrefix(design);
  const l = resolveLayout(
    view,
    prefix,
    wld
      ? { wld: true }
      : {
          fleet: String(design.version || "").startsWith("9.1") && !!(design.networkConfig || {}).applianceManagement,
        },
  );
  const nics = dom.clusters && dom.clusters[0] && dom.clusters[0].hostSpec && dom.clusters[0].hostSpec.nicCount;
  const used = l.switches.reduce((n, sw) => n + sw.uplinks.length, 0);

  const save = (vdsLayout) =>
    wld
      ? vcfx.store.getState().updateWorkloadDomain(wld.id, { vdsLayout })
      : vcfx.store.getState().updateActiveInstanceManagementDomain({ vdsLayout });
  const edit = (fn) => {
    const next = JSON.parse(JSON.stringify(stored || { profile: "default" }));
    next.switches = next.switches || [];
    next.traffic = next.traffic || {};
    next.nsx = next.nsx || {};
    fn(next);
    save(next);
  };
  const editSwitch = (i, patch) =>
    edit((n) => {
      while (n.switches.length <= i) n.switches.push({});
      n.switches[i] = { ...n.switches[i], ...patch };
    });
  const editTraffic = (key, patch) => edit((n) => (n.traffic[key] = { ...n.traffic[key], ...patch }));
  const setProfile = (id) =>
    edit((n) => {
      n.profile = id;
      // Custom starts from the switches the previous profile had.
      if (id === "custom") {
        while (n.switches.length < l.switches.length) n.switches.push({});
        for (const t of Object.values(l.traffic)) n.traffic[t.key] = { ...n.traffic[t.key], vds: t.vds };
        n.nsx.vds = l.nsx.vds;
      }
    });

  const switchOptions = l.switches.map((sw) => ({ id: String(sw.index), label: `vDS ${sw.index + 1}` }));
  const profile = VDS_PROFILES.find((p) => p.id === l.profile);

  return (
    <div className="bp-card p-6 mb-6" data-testid="vds-card">
      <div className="flex items-start justify-between gap-4 mb-4">
        <div>
          <h2 className="bp-section-title flex items-center gap-2 mb-0">Distributed Switches</h2>
          <p className="text-sm text-blueprint-text-dim mt-1">
            {wld
              ? "vSphere Distributed Switch layout of this workload domain's clusters: switches, uplinks, portgroups and teaming. Written to the workload domain JSON (vdsSpecs, vmNics, NSX uplink profile)."
              : "vSphere Distributed Switch layout of the management cluster: switches, uplinks, portgroups and teaming. Written to the VCF Installer bring-up JSON (dvsSpecs, networkSpecs)."}
          </p>
        </div>
        {stored && (
          <button
            type="button"
            data-testid="vds-reset"
            onClick={() => save(undefined)}
            className="text-sm text-blueprint-text-dim hover:text-blueprint-cyan shrink-0"
            title="Remove all vDS settings and use one vDS with two uplinks"
          >
            Use defaults
          </button>
        )}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
        <div>
          <label className={LABEL}>Distributed switch profile</label>
          <Select value={l.profile} options={VDS_PROFILES} onChange={setProfile} testId="vds-profile" />
          <p className="text-xs text-blueprint-text-dim mt-1">{profile.help}</p>
        </div>
        <div className="md:col-span-2 flex items-end">
          <p className={`text-xs ${nics && used > nics ? "text-blueprint-amber" : "text-blueprint-text-dim"}`}>
            Uses {used} physical NICs per host
            {nics ? ` (${wld ? "the first cluster's" : "management"} hosts have ${nics})` : ""}.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 mb-6">
        {l.switches.map((sw) => (
          <div
            key={sw.index}
            className="border border-blueprint-border rounded-lg p-4 bg-blueprint-bg-lighter space-y-3"
            data-testid={`vds-switch-${sw.index}`}
          >
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-blueprint-white">vDS {sw.index + 1}</h3>
              {l.custom && sw.index === l.switches.length - 1 && sw.index > 0 && (
                <button
                  type="button"
                  onClick={() => edit((n) => n.switches.splice(sw.index))}
                  className="text-xs text-blueprint-text-dim hover:text-blueprint-amber"
                >
                  Remove
                </button>
              )}
            </div>
            <div>
              <label className={LABEL}>Name</label>
              <Text
                value={sw.name}
                onChange={(v) => editSwitch(sw.index, { name: v })}
                testId={`vds-name-${sw.index}`}
              />
            </div>
            <div className="grid grid-cols-2 gap-2">
              <div>
                <label className={LABEL}>MTU</label>
                <Text
                  value={String(sw.mtu)}
                  onChange={(v) => editSwitch(sw.index, { mtu: parseInt(v) || undefined })}
                  testId={`vds-mtu-${sw.index}`}
                />
              </div>
              <div>
                <label className={LABEL}>Uplinks</label>
                <Select
                  value={String(sw.uplinks.length)}
                  options={[1, 2, 3, 4].map((n) => ({ id: String(n), label: String(n) }))}
                  onChange={(v) => editSwitch(sw.index, { uplinkCount: parseInt(v) })}
                  testId={`vds-uplinks-${sw.index}`}
                />
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              {sw.uplinks.map((u, i) => (
                <div key={u}>
                  <label className={LABEL}>{u}</label>
                  <Text
                    value={sw.vmnics[i]}
                    onChange={(v) => {
                      const vmnics = [...sw.vmnics];
                      vmnics[i] = v;
                      editSwitch(sw.index, { vmnics });
                    }}
                    testId={`vds-vmnic-${sw.index}-${i}`}
                  />
                </div>
              ))}
            </div>
            <div>
              <label className={LABEL}>Type</label>
              <Select
                value={sw.lag ? "lag" : "uplinks"}
                options={[
                  { id: "uplinks", label: "VDS uplinks" },
                  { id: "lag", label: "VDS LAG (LACP, not standard)" },
                ]}
                onChange={(v) => editSwitch(sw.index, { type: v })}
                testId={`vds-type-${sw.index}`}
              />
            </div>
            {sw.lag && (
              <div className="space-y-2 border-t border-blueprint-border pt-3">
                <p className="text-xs text-blueprint-amber" data-testid={`vds-lag-note-${sw.index}`}>
                  LACP is not part of a standard VCF deployment: the workbook and the VCF Installer UI use plain vDS
                  uplinks. Use it only when the physical switches require a LAG. NSX must then run on this vDS (Broadcom
                  KB 423327).
                </p>
                <div>
                  <label className={LABEL}>LAG name (max 16 characters)</label>
                  <Text
                    value={sw.lag.name}
                    onChange={(v) => editSwitch(sw.index, { lag: { ...sw.lag, name: v } })}
                    testId={`vds-lag-name-${sw.index}`}
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className={LABEL}>LACP mode</label>
                    <Select
                      value={sw.lag.lacpMode}
                      options={[
                        { id: "ACTIVE", label: "Active" },
                        { id: "PASSIVE", label: "Passive" },
                      ]}
                      onChange={(v) => editSwitch(sw.index, { lag: { ...sw.lag, lacpMode: v } })}
                    />
                  </div>
                  <div>
                    <label className={LABEL}>LACP timeout</label>
                    <Select
                      value={sw.lag.lacpTimeoutMode}
                      options={[
                        { id: "SLOW", label: "Slow" },
                        { id: "FAST", label: "Fast" },
                      ]}
                      onChange={(v) => editSwitch(sw.index, { lag: { ...sw.lag, lacpTimeoutMode: v } })}
                    />
                  </div>
                </div>
                <div>
                  <label className={LABEL}>LAG load balancing</label>
                  <Select
                    value={sw.lag.loadBalancingMode || LAG_DEFAULTS.loadBalancingMode}
                    options={LAG_LOAD_BALANCING}
                    onChange={(v) => editSwitch(sw.index, { lag: { ...sw.lag, loadBalancingMode: v } })}
                  />
                </div>
              </div>
            )}
          </div>
        ))}
        {l.custom && l.switches.length < MAX_SWITCHES && (
          <button
            type="button"
            data-testid="vds-add"
            onClick={() => edit((n) => n.switches.push({}))}
            className="border border-dashed border-blueprint-border rounded-lg p-4 text-sm text-blueprint-text-dim hover:text-blueprint-cyan"
          >
            Add vDS
          </button>
        )}
      </div>

      <h3 className="font-semibold text-blueprint-white mb-2">Portgroups and teaming</h3>
      <div className="overflow-x-auto">
        <table className="w-full text-sm" data-testid="vds-traffic">
          <thead>
            <tr className="text-left text-xs text-blueprint-text-dim border-b border-blueprint-border">
              <th className="py-2 pr-3">Traffic</th>
              <th className="py-2 pr-3">vDS</th>
              <th className="py-2 pr-3">Portgroup</th>
              <th className="py-2 pr-3">Load balancing</th>
              <th className="py-2">Uplinks</th>
            </tr>
          </thead>
          <tbody>
            {Object.values(l.traffic).map((t) => {
              const sw = l.switches[t.vds];
              return (
                <tr key={t.key} className="border-b border-blueprint-border/50 align-top">
                  <td className="py-2 pr-3 text-blueprint-white whitespace-nowrap">{t.label}</td>
                  <td className="py-2 pr-3 min-w-[10rem]">
                    <Select
                      value={String(t.vds)}
                      options={switchOptions}
                      disabled={!l.custom}
                      onChange={(v) => editTraffic(t.key, { vds: parseInt(v) })}
                      testId={`vds-traffic-vds-${t.key}`}
                    />
                  </td>
                  <td className="py-2 pr-3 min-w-[14rem]">
                    <Text
                      value={t.portGroup}
                      onChange={(v) => editTraffic(t.key, { portGroup: v })}
                      testId={`vds-pg-${t.key}`}
                    />
                  </td>
                  <td className="py-2 pr-3 min-w-[14rem]">
                    <Select
                      value={sw.lag ? "failover_explicit" : t.teaming}
                      options={PORTGROUP_TEAMING}
                      disabled={!!sw.lag}
                      onChange={(v) => editTraffic(t.key, { teaming: v })}
                      testId={`vds-teaming-${t.key}`}
                    />
                  </td>
                  <td className="py-2">
                    <UplinkStates
                      uplinks={sw.uplinks}
                      states={t.uplinks}
                      lag={sw.lag}
                      onChange={(uplinks) => editTraffic(t.key, { uplinks })}
                      testId={`vds-uplink-${t.key}`}
                    />
                  </td>
                </tr>
              );
            })}
            <tr className="align-top">
              <td className="py-2 pr-3 text-blueprint-white whitespace-nowrap">NSX host switch</td>
              <td className="py-2 pr-3">
                <Select
                  value={String(l.nsx.vds)}
                  options={switchOptions}
                  disabled={!l.custom}
                  onChange={(v) => edit((n) => (n.nsx.vds = parseInt(v)))}
                  testId="vds-nsx-vds"
                />
              </td>
              <td className="py-2 pr-3">
                <label className={LABEL}>Operational mode</label>
                <Select
                  value={l.nsx.mode}
                  options={NSX_MODES}
                  onChange={(v) => edit((n) => (n.nsx.mode = v))}
                  testId="vds-nsx-mode"
                />
                <label className="flex items-center gap-2 mt-2 text-xs text-blueprint-text-secondary">
                  <input
                    type="checkbox"
                    checked={!!l.nsx.vlanTransportZone}
                    onChange={(ev) => edit((n) => (n.nsx.vlanTransportZone = ev.target.checked ? {} : undefined))}
                    data-testid="vds-nsx-vlan-tz"
                  />
                  VLAN transport zone
                </label>
                {l.nsx.vlanTransportZone && (
                  <div className="mt-1">
                    <Text
                      value={l.nsx.vlanTransportZone.name}
                      onChange={(v) => edit((n) => (n.nsx.vlanTransportZone = { name: v }))}
                      testId="vds-nsx-vlan-tz-name"
                    />
                  </div>
                )}
              </td>
              <td className="py-2 pr-3">
                <Select
                  value={l.switches[l.nsx.vds].lag ? "FAILOVER_ORDER" : l.nsx.teaming}
                  options={NSX_TEAMING}
                  disabled={!!l.switches[l.nsx.vds].lag}
                  onChange={(v) => edit((n) => (n.nsx.teaming = v))}
                  testId="vds-nsx-teaming"
                />
              </td>
              <td className="py-2">
                <UplinkStates
                  uplinks={l.switches[l.nsx.vds].uplinks}
                  states={l.nsx.uplinks}
                  lag={l.switches[l.nsx.vds].lag}
                  onChange={(uplinks) => edit((n) => (n.nsx.uplinks = uplinks))}
                  testId="vds-uplink-nsx"
                />
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
