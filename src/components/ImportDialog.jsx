import { j as e } from "../vendor/reactflow.js";
import {
  T as _Component2,
  h as Z,
  V as J,
  q as M,
  aq as $,
  N as I,
  E as Ne,
  z as U,
  p as _Component4,
  r as j,
  C as Ee,
  $ as Te,
  X as Ve,
  bc as Ge,
  ah as Y,
  ag as _Component5,
  a9 as F,
  ar as _Component7,
  k as Oe,
  a6 as _Component9,
  x as _Component0,
  ab as Ue,
  bd as $e,
  e as Pe,
} from "../vendor/icons.js";
import { az as Se, aA as qe, aB as Xe, aC as He, aD as _e, K as Qe } from "../main.jsx";
import { v as Ye } from "../lib/capacityValidation.jsx";
import { b as Fe } from "../lib/esxiVersionFloor.jsx";
import "../vendor/cjs-helpers.js";
function Ze({ level: s }) {
  const r = {
    detected: {
      icon: Z,
      color: "text-green-400 bg-green-400/10 border-green-400/30",
      text: "Detected",
    },
    inferred: {
      icon: _Component2,
      color: "text-amber-400 bg-amber-400/10 border-amber-400/30",
      text: "Inferred",
    },
    default: {
      icon: J,
      color: "text-blueprint-text-dim bg-blueprint-bg-hover border-blueprint-border",
      text: "Default",
    },
  }[s];
  const _Component = r.icon;
  return (
    <span className={`inline-flex items-center gap-1 px-2 py-0.5 text-xs rounded-sm border ${r.color}`}>
      <_Component size={12} />
      {r.text}
    </span>
  );
}
function N({ title: s, icon: t, children: r, defaultExpanded: u = false }) {
  const [d, p] = j.useState(u);
  return (
    <div className="border border-blueprint-border rounded-lg overflow-hidden">
      <button
        onClick={() => p(!d)}
        className="w-full flex items-center gap-3 p-3 bg-blueprint-bg-hover hover:bg-blueprint-bg-card transition-colors"
      >
        {d ? (
          <Ee size={16} className="text-blueprint-text-dim" />
        ) : (
          <Te size={16} className="text-blueprint-text-dim" />
        )}
        {t}
        <span className="font-medium text-blueprint-white text-sm">{s}</span>
      </button>
      {d && <div className="p-3 space-y-2 bg-blueprint-bg-card">{r}</div>}
    </div>
  );
}
function _Component3({ label: s, field: t, fieldKey: r, onEdit: u, type: d = "text", options: p }) {
  const [S, k] = j.useState(false);
  const [v, i] = j.useState(String(t.value));
  const K = () => {
    let b = v;
    if (d === "number") {
      b = Number(v);
    }
    u(r, b);
    k(false);
  };
  const h = () => {
    i(String(t.value));
    k(false);
  };
  const L = Array.isArray(t.value) ? t.value.join(", ") : String(t.value);
  return (
    <div className="flex items-center justify-between gap-4 py-2 border-b border-blueprint-border/50 last:border-0">
      <div className="flex items-center gap-2 min-w-0">
        <span className="text-sm text-blueprint-text-secondary">{s}</span>
        <Ze level={t.confidence.level} />
      </div>
      <div className="flex items-center gap-2">
        {S ? (
          <e.Fragment>
            {d === "select" && p ? (
              <select
                value={v}
                onChange={(b) => i(b.target.value)}
                className="px-2 py-1 text-sm bg-blueprint-bg border border-blueprint-border rounded-sm text-blueprint-white"
              >
                {v !== "" && !p.some((b) => b.value === v) && <option value={v}>{v} (imported)</option>}
                {p.map((b) => (
                  <option value={b.value} key={b.value}>
                    {b.label}
                  </option>
                ))}
              </select>
            ) : (
              <input
                type={d}
                value={v}
                onChange={(b) => i(b.target.value)}
                className="w-32 px-2 py-1 text-sm bg-blueprint-bg border border-blueprint-border rounded-sm text-blueprint-white"
                autoFocus={true}
              />
            )}
            <button onClick={K} className="p-1 text-green-400 hover:bg-green-400/10 rounded-sm">
              <Z size={14} />
            </button>
            <button onClick={h} className="p-1 text-red-400 hover:bg-red-400/10 rounded-sm">
              <Ve size={14} />
            </button>
          </e.Fragment>
        ) : (
          <e.Fragment>
            <span className="text-sm font-mono text-blueprint-white">{L}</span>
            {t.editable && (
              <button
                onClick={() => k(true)}
                className="p-1 text-blueprint-text-dim hover:text-blueprint-cyan hover:bg-blueprint-cyan/10 rounded-sm"
              >
                <Ge size={14} />
              </button>
            )}
          </e.Fragment>
        )}
      </div>
    </div>
  );
}
function Je({ fieldConfidence: s, onFieldChange: t, warnings: r }) {
  return (
    <div className="space-y-3">
      {r.length > 0 && (
        <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-lg">
          <div className="flex items-center gap-2 text-amber-400 text-sm font-medium mb-2">
            <_Component2 size={16} />
            Import Warnings
          </div>
          <ul className="text-sm text-amber-300/80 space-y-1">
            {r.map((u) => (
              <li key={u}>• {u}</li>
            ))}
          </ul>
        </div>
      )}
      <div className="flex items-center gap-4 px-2 text-xs text-blueprint-text-dim">
        <span className="flex items-center gap-1">
          <Z size={12} className="text-green-400" />
          Found in file
        </span>
        <span className="flex items-center gap-1">
          <_Component2 size={12} className="text-amber-400" />
          Inferred from context
        </span>
        <span className="flex items-center gap-1">
          <J size={12} />
          Using default
        </span>
      </div>
      <div className="flex items-center gap-2 pt-2">
        <div className="h-px flex-1 bg-blue-400/30" />
        <span className="text-xs font-semibold uppercase tracking-wider text-blue-400">Management Domain</span>
        <div className="h-px flex-1 bg-blue-400/30" />
      </div>
      <N title="Management Domain" icon={<M size={16} className="text-blue-400" />} defaultExpanded={true}>
        <_Component3
          label="Architecture"
          field={s.architecture}
          fieldKey="architecture"
          onEdit={t}
          type="select"
          options={[
            {
              value: "standard",
              label: "Standard",
            },
            {
              value: "consolidated",
              label: "Consolidated",
            },
          ]}
        />
        <_Component3 label="Cluster Name" field={s.clusterName} fieldKey="clusterName" onEdit={t} />
        <_Component3 label="Host Count" field={s.hostCount} fieldKey="hostCount" onEdit={t} type="number" />
      </N>
      <N title="Host Specification" icon={<M size={16} className="text-purple-400" />}>
        <_Component3 label="pCPU Sockets" field={s.cpuSockets} fieldKey="cpuSockets" onEdit={t} type="number" />
        <_Component3
          label="Cores per Socket"
          field={s.coresPerSocket}
          fieldKey="coresPerSocket"
          onEdit={t}
          type="number"
        />
        <_Component3 label="RAM (GB)" field={s.ramGB} fieldKey="ramGB" onEdit={t} type="number" />
        <_Component3 label="NIC Count" field={s.nicCount} fieldKey="nicCount" onEdit={t} type="number" />
        <_Component3 label="NIC Speed (Gbps)" field={s.nicSpeedGbps} fieldKey="nicSpeedGbps" onEdit={t} type="number" />
      </N>
      <N title="Storage Configuration" icon={<$ size={16} className="text-green-400" />}>
        <_Component3
          label="Storage Type"
          field={s.storageType}
          fieldKey="storageType"
          onEdit={t}
          type="select"
          options={[
            {
              value: "vsan-esa",
              label: "vSAN ESA",
            },
            {
              value: "vsan-osa",
              label: "vSAN OSA",
            },
            {
              value: "fc-vmfs",
              label: "FC VMFS",
            },
            {
              value: "nfs",
              label: "NFS",
            },
          ]}
        />
        <_Component3
          label="Capacity (TB)"
          field={s.storageCapacityTB}
          fieldKey="storageCapacityTB"
          onEdit={t}
          type="number"
        />
        <_Component3 label="Failures to Tolerate" field={s.ftt} fieldKey="ftt" onEdit={t} type="number" />
      </N>
      <N title="Network Configuration" icon={<I size={16} className="text-cyan-400" />}>
        <_Component3
          label="Management VLAN"
          field={s.managementVlan}
          fieldKey="managementVlan"
          onEdit={t}
          type="number"
        />
        <_Component3 label="Management Subnet" field={s.managementSubnet} fieldKey="managementSubnet" onEdit={t} />
        <_Component3 label="vMotion VLAN" field={s.vmotionVlan} fieldKey="vmotionVlan" onEdit={t} type="number" />
        <_Component3 label="vMotion Subnet" field={s.vmotionSubnet} fieldKey="vmotionSubnet" onEdit={t} />
        <_Component3 label="vSAN VLAN" field={s.vsanVlan} fieldKey="vsanVlan" onEdit={t} type="number" />
        <_Component3 label="vSAN Subnet" field={s.vsanSubnet} fieldKey="vsanSubnet" onEdit={t} />
        <_Component3
          label="NSX Overlay VLAN"
          field={s.nsxOverlayVlan}
          fieldKey="nsxOverlayVlan"
          onEdit={t}
          type="number"
        />
        <_Component3 label="NSX Overlay Subnet" field={s.nsxOverlaySubnet} fieldKey="nsxOverlaySubnet" onEdit={t} />
        {s.nfsVlan.confidence.level !== "default" && (
          <e.Fragment>
            <_Component3 label="NFS VLAN" field={s.nfsVlan} fieldKey="nfsVlan" onEdit={t} type="number" />
            <_Component3 label="NFS Subnet" field={s.nfsSubnet} fieldKey="nfsSubnet" onEdit={t} />
          </e.Fragment>
        )}
      </N>
      <N title="DNS & NTP" icon={<Ne size={16} className="text-amber-400" />}>
        <_Component3 label="Domain Name" field={s.domainName} fieldKey="domainName" onEdit={t} />
        <_Component3 label="Primary DNS" field={s.dnsPrimary} fieldKey="dnsPrimary" onEdit={t} />
        <_Component3 label="Secondary DNS" field={s.dnsSecondary} fieldKey="dnsSecondary" onEdit={t} />
        <_Component3 label="NTP Servers" field={s.ntpServers} fieldKey="ntpServers" onEdit={t} />
      </N>
      {s.wldHostCount.confidence.level !== "default" && (
        <e.Fragment>
          <div className="flex items-center gap-2 pt-4">
            <div className="h-px flex-1 bg-orange-400/30" />
            <span className="text-xs font-semibold uppercase tracking-wider text-orange-400">Workload Domain</span>
            <div className="h-px flex-1 bg-orange-400/30" />
          </div>
          <N title="Workload Domain" icon={<M size={16} className="text-orange-400" />} defaultExpanded={true}>
            <_Component3 label="Domain Name" field={s.wldName} fieldKey="wldName" onEdit={t} />
            <_Component3 label="Cluster Name" field={s.wldClusterName} fieldKey="wldClusterName" onEdit={t} />
            <_Component3 label="Host Count" field={s.wldHostCount} fieldKey="wldHostCount" onEdit={t} type="number" />
          </N>
          <N title="Storage Configuration" icon={<$ size={16} className="text-green-400" />}>
            <_Component3
              label="Storage Type"
              field={s.wldStorageType}
              fieldKey="wldStorageType"
              onEdit={t}
              type="select"
              options={[
                {
                  value: "vsan-esa",
                  label: "vSAN ESA",
                },
                {
                  value: "vsan-osa",
                  label: "vSAN OSA",
                },
                {
                  value: "fc-vmfs",
                  label: "FC VMFS",
                },
                {
                  value: "nfs",
                  label: "NFS",
                },
              ]}
            />
          </N>
          <N title="Network Configuration" icon={<I size={16} className="text-cyan-400" />}>
            {s.wldManagementVlan.confidence.level !== "default" && (
              <e.Fragment>
                <_Component3
                  label="Management VLAN"
                  field={s.wldManagementVlan}
                  fieldKey="wldManagementVlan"
                  onEdit={t}
                  type="number"
                />
                <_Component3
                  label="Management Subnet"
                  field={s.wldManagementSubnet}
                  fieldKey="wldManagementSubnet"
                  onEdit={t}
                />
              </e.Fragment>
            )}
            {s.wldVmotionVlan.confidence.level !== "default" && (
              <e.Fragment>
                <_Component3
                  label="vMotion VLAN"
                  field={s.wldVmotionVlan}
                  fieldKey="wldVmotionVlan"
                  onEdit={t}
                  type="number"
                />
                <_Component3 label="vMotion Subnet" field={s.wldVmotionSubnet} fieldKey="wldVmotionSubnet" onEdit={t} />
              </e.Fragment>
            )}
            {s.wldVsanVlan.confidence.level !== "default" && (
              <e.Fragment>
                <_Component3 label="vSAN VLAN" field={s.wldVsanVlan} fieldKey="wldVsanVlan" onEdit={t} type="number" />
                <_Component3 label="vSAN Subnet" field={s.wldVsanSubnet} fieldKey="wldVsanSubnet" onEdit={t} />
              </e.Fragment>
            )}
          </N>
          <N title="DNS & NTP" icon={<Ne size={16} className="text-amber-400" />}>
            <div className="text-xs text-blueprint-text-dim italic py-1">Shared with management domain</div>
            <_Component3 label="Domain Name" field={s.domainName} fieldKey="domainName" onEdit={t} />
          </N>
        </e.Fragment>
      )}
      {s.stretchedCluster.confidence.level !== "default" && (
        <e.Fragment>
          <div className="flex items-center gap-2 pt-4">
            <div className="h-px flex-1 bg-purple-400/30" />
            <span className="text-xs font-semibold uppercase tracking-wider text-purple-400">
              Enterprise Configuration
            </span>
            <div className="h-px flex-1 bg-purple-400/30" />
          </div>
          <N title="Stretched Cluster" icon={<U size={16} className="text-purple-400" />} defaultExpanded={true}>
            <_Component3
              label="Stretched Cluster"
              field={s.stretchedCluster}
              fieldKey="stretchedCluster"
              onEdit={t}
              type="select"
              options={[
                {
                  value: "true",
                  label: "Enabled",
                },
                {
                  value: "false",
                  label: "Disabled",
                },
              ]}
            />
            {s.datacenterName.confidence.level !== "default" && (
              <_Component3 label="Datacenter" field={s.datacenterName} fieldKey="datacenterName" onEdit={t} />
            )}
          </N>
          {s.stretchedCluster.value === true && (
            <e.Fragment>
              <N title="AZ2 Network Configuration" icon={<I size={16} className="text-purple-300" />}>
                {s.az2ManagementVlan.confidence.level !== "default" && (
                  <e.Fragment>
                    <_Component3
                      label="Management VLAN"
                      field={s.az2ManagementVlan}
                      fieldKey="az2ManagementVlan"
                      onEdit={t}
                      type="number"
                    />
                    <_Component3
                      label="Management Subnet"
                      field={s.az2ManagementSubnet}
                      fieldKey="az2ManagementSubnet"
                      onEdit={t}
                    />
                  </e.Fragment>
                )}
                {s.az2VmotionVlan.confidence.level !== "default" && (
                  <e.Fragment>
                    <_Component3
                      label="vMotion VLAN"
                      field={s.az2VmotionVlan}
                      fieldKey="az2VmotionVlan"
                      onEdit={t}
                      type="number"
                    />
                    <_Component3
                      label="vMotion Subnet"
                      field={s.az2VmotionSubnet}
                      fieldKey="az2VmotionSubnet"
                      onEdit={t}
                    />
                  </e.Fragment>
                )}
                {s.az2VsanVlan.confidence.level !== "default" && (
                  <e.Fragment>
                    <_Component3
                      label="vSAN VLAN"
                      field={s.az2VsanVlan}
                      fieldKey="az2VsanVlan"
                      onEdit={t}
                      type="number"
                    />
                    <_Component3 label="vSAN Subnet" field={s.az2VsanSubnet} fieldKey="az2VsanSubnet" onEdit={t} />
                  </e.Fragment>
                )}
                {s.az2NsxOverlayVlan.confidence.level !== "default" && (
                  <e.Fragment>
                    <_Component3
                      label="NSX Overlay VLAN"
                      field={s.az2NsxOverlayVlan}
                      fieldKey="az2NsxOverlayVlan"
                      onEdit={t}
                      type="number"
                    />
                    <_Component3
                      label="NSX Overlay Subnet"
                      field={s.az2NsxOverlaySubnet}
                      fieldKey="az2NsxOverlaySubnet"
                      onEdit={t}
                    />
                  </e.Fragment>
                )}
                {s.az2NfsVlan.confidence.level !== "default" && (
                  <e.Fragment>
                    <_Component3 label="NFS VLAN" field={s.az2NfsVlan} fieldKey="az2NfsVlan" onEdit={t} type="number" />
                    <_Component3 label="NFS Subnet" field={s.az2NfsSubnet} fieldKey="az2NfsSubnet" onEdit={t} />
                  </e.Fragment>
                )}
              </N>
              {s.witnessHostname.confidence.level !== "default" && (
                <N title="Witness Host" icon={<_Component4 size={16} className="text-purple-300" />}>
                  <_Component3 label="Hostname" field={s.witnessHostname} fieldKey="witnessHostname" onEdit={t} />
                  {s.witnessIp.confidence.level !== "default" && (
                    <_Component3 label="IP Address" field={s.witnessIp} fieldKey="witnessIp" onEdit={t} />
                  )}
                  {s.witnessVlan.confidence.level !== "default" && (
                    <e.Fragment>
                      <_Component3
                        label="Management VLAN"
                        field={s.witnessVlan}
                        fieldKey="witnessVlan"
                        onEdit={t}
                        type="number"
                      />
                      <_Component3
                        label="Management Subnet"
                        field={s.witnessSubnet}
                        fieldKey="witnessSubnet"
                        onEdit={t}
                      />
                    </e.Fragment>
                  )}
                </N>
              )}
            </e.Fragment>
          )}
        </e.Fragment>
      )}
    </div>
  );
}
function We({ status: s }) {
  switch (s) {
    case "pass":
      return <F className="h-4 w-4 text-green-500" />;
    case "warning":
      return <_Component2 className="h-4 w-4 text-yellow-500" />;
    case "fail":
      return <_Component5 className="h-4 w-4 text-red-500" />;
    default:
      return <J className="h-4 w-4 text-gray-400" />;
  }
}
function O({ icon: _Component6, label: t, value: r, status: u, requirement: d }) {
  return (
    <div className="flex items-center justify-between py-2 border-b border-gray-100 last:border-0">
      <div className="flex items-center gap-2">
        <_Component6 className="h-4 w-4 text-gray-500" />
        <span className="text-sm font-medium text-gray-700">{t}:</span>
        <span className="text-sm text-gray-600">{r}</span>
      </div>
      <div className="flex items-center gap-2">
        <We status={u} />
        <span className="text-xs text-gray-500">{d}</span>
      </div>
    </div>
  );
}
function _Component8({ validation: s }) {
  const { cpuGeneration: t, nicSpeed: r, ram: u, cores: d } = s;
  let p = "unknown";
  if (t) {
    if (t.status === "supported") {
      p = "pass";
    } else if (t.status === "deprecated") {
      p = "warning";
    } else if (t.status === "unsupported") {
      p = "fail";
    }
  }
  let S = "unknown";
  if (r) {
    if (r.meetsRecommended) {
      S = "pass";
    } else if (r.meetsMinimum) {
      S = "warning";
    } else {
      S = "fail";
    }
  }
  const k = u ? (u.meetsMinimum ? "pass" : "fail") : "unknown";
  const v = d ? (d.meetsMinimum ? "pass" : "fail") : "unknown";
  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4">
      <h3 className="text-sm font-semibold text-gray-900 mb-3 flex items-center gap-2">
        <M className="h-4 w-4" />
        Hardware Compatibility
      </h3>
      <div className="space-y-1">
        <O
          icon={Y}
          label="pCPU"
          value={(t == null ? undefined : t.name) || "Unknown"}
          status={p}
          requirement={p === "pass" ? "Supported" : p === "warning" ? "Deprecated" : "Check HCL"}
        />
        <O
          icon={$}
          label="RAM"
          value={u ? `${u.detected} GB per host` : "Unknown"}
          status={k}
          requirement={`${Se.minRamPerHostGB}GB min`}
        />
        <O
          icon={Y}
          label="Cores"
          value={d ? `${d.detected} per host` : "Unknown"}
          status={v}
          requirement={`${Se.minCoresPerHost} min`}
        />
        <O
          icon={I}
          label="NICs"
          value={r ? `${r.detected} Gbps` : "Unknown"}
          status={S}
          requirement={S === "pass" ? "Recommended" : `${qe.minimum}Gbps min`}
        />
      </div>
      {s.warnings.length > 0 && (
        <div className="mt-3 p-2 bg-yellow-50 rounded-sm border border-yellow-200">
          <p className="text-xs font-medium text-yellow-800 mb-1">Warnings:</p>
          <ul className="text-xs text-yellow-700 space-y-1">
            {s.warnings.map((i) => (
              <li key={i}>• {i}</li>
            ))}
          </ul>
        </div>
      )}
      {s.blockers.length > 0 && (
        <div className="mt-3 p-2 bg-red-50 rounded-sm border border-red-200">
          <p className="text-xs font-medium text-red-800 mb-1">Blockers:</p>
          <ul className="text-xs text-red-700 space-y-1">
            {s.blockers.map((i) => (
              <li key={i}>• {i}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
function ss(s) {
  if (!s) {
    return;
  }
  const t = {};
  if (s.vCenterServer) {
    t.vCenterServer = s.vCenterServer;
  }
  if (s.nsxManager) {
    t.nsxManager = s.nsxManager;
  }
  if (s.nsxEdge) {
    t.nsxEdge = s.nsxEdge;
  }
  if (s.aviLoadBalancer) {
    t.aviLoadBalancer = s.aviLoadBalancer;
  }
  if (s.securityServicesPlatform) {
    t.securityServicesPlatform = s.securityServicesPlatform;
  }
  if (Object.keys(t).length > 0) {
    return t;
  } else {
    return undefined;
  }
}
function ts(s, t) {
  var u;
  var d;
  var p;
  const r =
    (((u = s == null ? undefined : s.aviServiceEngines) == null ? undefined : u.length) ?? 0) ||
    (((p = (d = t == null ? undefined : t.aviLoadBalancer) == null ? undefined : d.nodes) == null
      ? undefined
      : p.length) ??
      0);
  if (r !== 0) {
    return {
      licensing: {
        addons: {
          ...Qe.addons,
          avi: true,
        },
      },
      aviSeConfig: {
        enabled: true,
        seGroups: 1,
        sesPerGroup: Math.max(2, r),
        vcpusPerSe: 4,
      },
    };
  }
}
function ds({
  isOpen: s,
  fileName: t,
  parsedData: r,
  isFleetModeEnabled: u,
  sourceType: d,
  targetVersion: p,
  posture: S,
  onClose: k,
  onImport: v,
}) {
  var ae;
  var re;
  var le;
  var ie;
  var oe;
  var de;
  var ce;
  var me;
  const [i, K] = j.useState("replace");
  const [h, L] = j.useState("management-domain");
  const [b, W] = j.useState("");
  const [R, ee] = j.useState("");
  const [P, se] = j.useState(false);
  const [c, te] = j.useState(null);
  const [B, ne] = j.useState({
    x: 0,
    y: 0,
  });
  const q = j.useRef(false);
  const X = j.useRef({
    x: 0,
    y: 0,
  });
  const Me = j.useCallback(
    (n) => {
      q.current = true;
      X.current = {
        x: n.clientX - B.x,
        y: n.clientY - B.y,
      };
      const o = (f) => {
        if (q.current) {
          ne({
            x: f.clientX - X.current.x,
            y: f.clientY - X.current.y,
          });
        }
      };
      const g = () => {
        q.current = false;
        window.removeEventListener("mousemove", o);
        window.removeEventListener("mouseup", g);
      };
      window.addEventListener("mousemove", o, {
        passive: true,
      });
      window.addEventListener("mouseup", g, {
        passive: true,
      });
    },
    [B],
  );
  j.useEffect(() => {
    if (!s) {
      ne({
        x: 0,
        y: 0,
      });
    }
  }, [s]);
  const l = r;
  j.useEffect(() => {
    if (r != null && r.fieldConfidence) {
      te(r.fieldConfidence);
    }
  }, [r]);
  const m = j.useMemo(() => {
    var o;
    if (d !== "rvtools" || !l) {
      return null;
    }
    const n = {
      parsedHosts: l.parsedHosts || [],
      parsedDatastores: l.parsedDatastores || [],
      infrastructureSummary: l.infrastructureSummary || {
        nsxEdges: [],
        aviServiceEngines: [],
        vCenters: [],
        nsxManagers: [],
        vcdComponents: [],
        k8sClusters: [],
        vclsAgents: [],
        workloadVMs: [],
        totalVMs: 0,
        poweredOnVMs: 0,
        totalVCPUs: 0,
        totalMemoryMB: 0,
      },
    };
    if ((o = n.parsedHosts) != null && o.length) {
      return Ye(n, h);
    } else {
      return null;
    }
  }, [d, l, h]);
  j.useEffect(() => {
    if (t) {
      const n = t.replace(/\.(xlsx?|xls)$/i, "");
      W(n);
      ee("Data Center");
    }
  }, [t]);
  const Ae = (n, o) => {
    if (c) {
      te({
        ...c,
        [n]: {
          ...c[n],
          value: o,
          confidence: {
            ...c[n].confidence,
            level: "detected",
            note: "User modified",
          },
        },
      });
    }
  };
  if (!s) {
    return null;
  }
  const Ke =
    (c == null ? undefined : c.hostCount.value) ||
    ((le =
      (re = (ae = r == null ? undefined : r.design) == null ? undefined : ae.managementDomain) == null
        ? undefined
        : re.clusters) == null
      ? undefined
      : le.reduce((n, o) => n + o.hostCount, 0)) ||
    0;
  const D = ((ie = r == null ? undefined : r.design) == null ? undefined : ie.workloadDomains) || [];
  const Be = D.reduce((n, o) => n + o.clusters.reduce((g, f) => g + f.hostCount, 0), 0);
  const De =
    (c != null && !!c.managementVlan.value) || ((oe = r == null ? undefined : r.design) != null && !!oe.networkConfig);
  const Ie = (c == null ? undefined : c.storageType.value) || "unknown";
  const Le = (c == null ? undefined : c.architecture.value) || "standard";
  const H = c ? Object.values(c).filter((n) => n.confidence.level === "inferred").length : 0;
  const _ = c ? Object.values(c).filter((n) => n.confidence.level === "default").length : 0;
  const Re = () => {
    var be;
    var pe;
    var ge;
    var je;
    var ve;
    const n = c ? Xe(c) : {};
    const o = (r == null ? undefined : r.design) || {};
    const g = ts(
      l == null ? undefined : l.infrastructureSummary,
      (be = o.managementDomain) == null ? undefined : be.applianceIPs,
    );
    const f = g == null ? undefined : g.licensing;
    const C = g == null ? undefined : g.aviSeConfig;
    const T = o.importedBaseline
      ? {
          ...o.importedBaseline,
          importMode: h,
        }
      : undefined;
    if (i === "merge-workload" || h === "workload-domain") {
      const x = o.managementDomain;
      const y = n.managementDomain;
      const Q =
        ((pe = y == null ? undefined : y.clusters) == null
          ? undefined
          : pe.map((E, A) => {
              var V;
              const w = (V = x == null ? undefined : x.clusters) == null ? undefined : V[A];
              return {
                ...w,
                ...E,
                hosts: w == null ? undefined : w.hosts,
              };
            })) ||
        (x == null ? undefined : x.clusters) ||
        [];
      const G = x || y;
      if (G) {
        const E = ss((ge = o.managementDomain) == null ? undefined : ge.applianceIPs);
        const A = {
          id: crypto.randomUUID(),
          name:
            b ||
            ((ve = (je = G.clusters) == null ? undefined : je[0]) == null ? undefined : ve.name) ||
            "imported-workload-domain",
          clusters: Q,
          storageType: G.storageType || {
            type: "vsan-esa",
            capacityTB: 50,
            ftt: 1,
            raidType: "raid1",
          },
          workloads: [],
          vmRequirements: He(),
          ...(E
            ? {
                applianceIPs: E,
              }
            : {}),
          ...(C
            ? {
                aviSeConfig: C,
              }
            : {}),
        };
        if (i === "merge-workload") {
          const w = {
            workloadDomains: [A],
            networkConfig: o.networkConfig || n.networkConfig,
            ...(f
              ? {
                  licensingConfig: f,
                }
              : {}),
          };
          v("merge-workload", b, R, w);
        } else {
          const w = {
            ...o,
            managementDomain: {
              architecture: "standard",
              clusters: [],
              storageType: {
                type: "vsan-esa",
                capacityTB: 0,
                ftt: 1,
                raidType: "raid1",
              },
              operationsAndAutomation: _e(),
            },
            workloadDomains: [A],
            networkConfig: o.networkConfig || n.networkConfig,
            migrationSource: o.migrationSource,
            ...(T
              ? {
                  importedBaseline: T,
                }
              : {}),
            ...(f
              ? {
                  licensingConfig: f,
                }
              : {}),
          };
          v(i, b, R, w);
        }
        return;
      }
    }
    const xe = (() => {
      var E;
      if (!n.managementDomain) {
        return o.managementDomain;
      }
      const x = o.managementDomain;
      const y = n.managementDomain;
      const Q =
        ((E = y.clusters) == null
          ? undefined
          : E.map((A, w) => {
              var he;
              const V = (he = x == null ? undefined : x.clusters) == null ? undefined : he[w];
              return {
                ...V,
                ...A,
                hosts: V == null ? undefined : V.hosts,
              };
            })) ||
        (x == null ? undefined : x.clusters) ||
        [];
      return {
        ...x,
        ...y,
        clusters: Q,
        applianceIPs: x == null ? undefined : x.applianceIPs,
        ...(C && (x == null || !x.aviSeConfig) && (y == null || !y.aviSeConfig)
          ? {
              aviSeConfig: C,
            }
          : {}),
      };
    })();
    const ue = o.networkConfig || n.networkConfig;
    const Ce = {
      ...o,
      ...n,
      ...(xe
        ? {
            managementDomain: xe,
          }
        : {}),
      ...(ue
        ? {
            networkConfig: ue,
          }
        : {}),
      ...(T
        ? {
            importedBaseline: T,
          }
        : {}),
      ...(f
        ? {
            licensingConfig: f,
          }
        : {}),
      workloadDomains: o.workloadDomains || n.workloadDomains || [],
      ...(o.enterpriseConfig
        ? {
            enterpriseConfig: o.enterpriseConfig,
          }
        : {}),
    };
    v(i, b, R, Ce);
  };
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/70" onClick={k} />
      <div
        className="relative bp-card w-full max-w-lg mx-4 border border-blueprint-border max-h-[85vh] overflow-hidden flex flex-col"
        style={{
          transform: `translate(${B.x}px, ${B.y}px)`,
        }}
      >
        <div
          className="shrink-0 flex items-center justify-between p-4 border-b border-blueprint-border cursor-move select-none"
          onMouseDown={Me}
        >
          <div className="flex items-center gap-3">
            {d === "rvtools" ? (
              <_Component7 className="text-blue-400" size={24} />
            ) : (
              <Oe className="text-green-400" size={24} />
            )}
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-lg font-semibold text-blueprint-white">
                  {d === "rvtools" ? "Import RVTools Export" : "Import VCF Planning Workbook"}
                </h2>
                {d === "rvtools" && (
                  <span className="text-xs bg-blue-500/20 text-blue-400 px-2 py-0.5 rounded-sm border border-blue-500/30">
                    Brownfield
                  </span>
                )}
              </div>
              <p className="text-sm text-blueprint-text-dim">{t}</p>
            </div>
          </div>
          <button
            onClick={k}
            className="p-2 hover:bg-blueprint-bg-hover rounded-lg transition-colors text-blueprint-text-dim hover:text-blueprint-white"
          >
            <Ve size={20} />
          </button>
        </div>
        <div className="flex-1 overflow-y-auto">
          {d === "rvtools" && (
            <div className="border-b border-blueprint-border">
              {(l == null ? undefined : l.hclValidation) && (
                <div className="p-4">
                  <_Component8 validation={l.hclValidation} />
                </div>
              )}
              {(l == null ? undefined : l.overallRecommendation) && (
                <div className="p-3 bg-blue-500/10 border-t border-blue-500/30">
                  <div className="flex items-start gap-2">
                    <_Component9 className="text-blue-400 shrink-0 mt-0.5" size={16} />
                    <div className="text-sm">
                      <p className="font-medium text-blue-300">Migration Assessment</p>
                      <p className="text-blue-300/80 mt-1">{l.overallRecommendation}</p>
                      {l.hasManagementDomainCandidate ? (
                        <div className="mt-2 flex items-center gap-1 text-green-400 text-xs">
                          <F size={14} />
                          <span>Environment eligible for Management Domain conversion</span>
                        </div>
                      ) : (
                        <div className="mt-2 flex items-center gap-1 text-amber-400 text-xs">
                          <_Component2 size={14} />
                          <span>Consider importing as Workload Domain or Fleet Instance</span>
                        </div>
                      )}
                    </div>
                  </div>
                </div>
              )}
              {(l == null || !l.hclValidation) && (
                <div className="p-3 bg-blue-500/10">
                  <div className="flex items-start gap-2">
                    <_Component9 className="text-blue-400 shrink-0 mt-0.5" size={16} />
                    <div className="text-sm text-blue-300">
                      <p className="font-medium">Brownfield Import</p>
                      <p className="text-blue-300/80 mt-1">
                        Importing existing vSphere environment data. VCF-specific settings will use defaults.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
          {d === "rvtools" &&
            (() => {
              const n = l == null ? undefined : l.infrastructureSummary;
              if (
                n &&
                (n.vCenters.length > 0 ||
                  n.nsxManagers.length > 0 ||
                  n.nsxEdges.length > 0 ||
                  n.aviServiceEngines.length > 0)
              ) {
                return (
                  <div className="p-3 border-b border-blueprint-border bg-emerald-500/5">
                    <div className="flex items-center gap-2 mb-2">
                      <M className="text-emerald-400" size={16} />
                      <span className="text-sm font-medium text-emerald-300">Detected Infrastructure</span>
                    </div>
                    <div className="grid grid-cols-2 gap-x-4 gap-y-1 text-xs">
                      {n.vCenters.length > 0 && (
                        <div className="flex items-center gap-1.5 text-blueprint-text-secondary">
                          <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                          <span>
                            {n.vCenters.length} vCenter{n.vCenters.length > 1 ? "s" : ""}
                          </span>
                          <span className="text-blueprint-text-dim truncate">
                            ({n.vCenters.map((g) => g.ipAddress || g.name).join(", ")})
                          </span>
                        </div>
                      )}
                      {n.nsxManagers.length > 0 && (
                        <div className="flex items-center gap-1.5 text-blueprint-text-secondary">
                          <span className="w-2 h-2 rounded-full bg-blue-400 shrink-0" />
                          <span>
                            {n.nsxManagers.length} NSX Mgr{n.nsxManagers.length > 1 ? "s" : ""}
                          </span>
                          <span className="text-blueprint-text-dim truncate">
                            ({n.nsxManagers.map((g) => g.ipAddress || g.name).join(", ")})
                          </span>
                        </div>
                      )}
                      {n.nsxEdges.length > 0 && (
                        <div className="flex items-center gap-1.5 text-blueprint-text-secondary">
                          <span className="w-2 h-2 rounded-full bg-purple-400 shrink-0" />
                          <span>
                            {n.nsxEdges.length} NSX Edge{n.nsxEdges.length > 1 ? "s" : ""}
                          </span>
                        </div>
                      )}
                      {n.aviServiceEngines.length > 0 && (
                        <div className="flex items-center gap-1.5 text-blueprint-text-secondary">
                          <span className="w-2 h-2 rounded-full bg-amber-400 shrink-0" />
                          <span>
                            {n.aviServiceEngines.length} Avi SE{n.aviServiceEngines.length > 1 ? "s" : ""}
                          </span>
                        </div>
                      )}
                    </div>
                    <p className="text-[10px] text-blueprint-text-dim mt-1.5">
                      Appliance IPs will be auto-populated in the design
                    </p>
                  </div>
                );
              } else {
                return null;
              }
            })()}
          {d === "rvtools" && (
            <div className="p-4 border-b border-blueprint-border bg-linear-to-r from-purple-500/5 to-blue-500/5">
              <label className="block text-sm font-medium text-blueprint-white mb-3">Import As</label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => L("management-domain")}
                  className={`p-3 border rounded-lg text-left transition-all ${h === "management-domain" ? "border-purple-500/50 bg-purple-500/10 ring-1 ring-purple-500/30" : "border-blueprint-border hover:border-purple-500/30 hover:bg-purple-500/5"}`}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <_Component0
                      size={18}
                      className={h === "management-domain" ? "text-purple-400" : "text-blueprint-text-dim"}
                    />
                    <span
                      className={`font-medium ${h === "management-domain" ? "text-purple-300" : "text-blueprint-text-secondary"}`}
                    >
                      Management Domain
                    </span>
                  </div>
                  <p className="text-xs text-blueprint-text-dim">
                    Full VCF stack: SDDC Manager, vCenter, NSX, VCF Operations
                  </p>
                </button>
                <button
                  onClick={() => L("workload-domain")}
                  className={`p-3 border rounded-lg text-left transition-all ${h === "workload-domain" ? "border-cyan-500/50 bg-cyan-500/10 ring-1 ring-cyan-500/30" : "border-blueprint-border hover:border-cyan-500/30 hover:bg-cyan-500/5"}`}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <U size={18} className={h === "workload-domain" ? "text-cyan-400" : "text-blueprint-text-dim"} />
                    <span
                      className={`font-medium ${h === "workload-domain" ? "text-cyan-300" : "text-blueprint-text-secondary"}`}
                    >
                      Workload Domain
                    </span>
                  </div>
                  <p className="text-xs text-blueprint-text-dim">Lighter footprint: NSX Edges only</p>
                </button>
              </div>
              {m && (
                <div
                  className={`mt-4 p-3 rounded-lg border ${m.isValid ? "bg-green-500/10 border-green-500/30" : "bg-red-500/10 border-red-500/30"}`}
                >
                  <div className="flex items-center gap-2 mb-2">
                    {m.isValid ? (
                      <F size={16} className="text-green-400" />
                    ) : (
                      <_Component2 size={16} className="text-red-400" />
                    )}
                    <span className={`text-sm font-medium ${m.isValid ? "text-green-300" : "text-red-300"}`}>
                      {m.isValid ? "Sufficient Capacity" : "Insufficient Capacity"}
                    </span>
                  </div>
                  <div className="grid grid-cols-3 gap-2 text-xs mt-2">
                    <div className="bg-blueprint-bg/50 p-2 rounded-sm">
                      <div className="flex items-center gap-1 text-blueprint-text-dim mb-1">
                        <Y size={12} />
                        <span>vCPU</span>
                      </div>
                      <div className="font-mono">
                        <span className={m.hasEnoughVcpus ? "text-green-400" : "text-red-400"}>
                          {m.resources.availableVcpus}
                        </span>
                        <span className="text-blueprint-text-dim"> / {m.requirements.totalVcpus} needed</span>
                      </div>
                      <div className="text-blueprint-text-dim text-[10px]">
                        {m.projectedVcpuUtilization}% after deployment
                      </div>
                    </div>
                    <div className="bg-blueprint-bg/50 p-2 rounded-sm">
                      <div className="flex items-center gap-1 text-blueprint-text-dim mb-1">
                        <M size={12} />
                        <span>RAM</span>
                      </div>
                      <div className="font-mono">
                        <span className={m.hasEnoughRam ? "text-green-400" : "text-red-400"}>
                          {Math.round(m.resources.availableRamGB)} GB
                        </span>
                        <span className="text-blueprint-text-dim"> / {m.requirements.totalRamGB} GB</span>
                      </div>
                      <div className="text-blueprint-text-dim text-[10px]">
                        {m.projectedRamUtilization}% after deployment
                      </div>
                    </div>
                    <div className="bg-blueprint-bg/50 p-2 rounded-sm">
                      <div className="flex items-center gap-1 text-blueprint-text-dim mb-1">
                        <$ size={12} />
                        <span>Storage</span>
                      </div>
                      <div className="font-mono">
                        <span className={m.hasEnoughStorage ? "text-green-400" : "text-red-400"}>
                          {m.resources.availableStorageTB.toFixed(1)} TB
                        </span>
                        <span className="text-blueprint-text-dim">
                          {" "}
                          / {(m.requirements.totalStorageGB / 1024).toFixed(1)} TB
                        </span>
                      </div>
                      <div className="text-blueprint-text-dim text-[10px]">
                        {m.projectedStorageUtilization}% after deployment
                      </div>
                    </div>
                  </div>
                  {m.warnings.length > 0 && (
                    <div className="mt-2 text-xs text-amber-300 space-y-1">
                      {m.warnings.map((n) => (
                        <div className="flex items-start gap-1" key={n}>
                          <_Component2 size={10} className="mt-0.5 shrink-0" />
                          <span>{n}</span>
                        </div>
                      ))}
                    </div>
                  )}
                  <details className="mt-2">
                    <summary className="text-xs text-blueprint-text-dim cursor-pointer hover:text-blueprint-text-secondary">
                      View required appliances ({m.requirements.appliances.length})
                    </summary>
                    <div className="mt-2 text-xs space-y-1 pl-2 border-l border-blueprint-border">
                      {m.requirements.appliances.map((n) => (
                        <div className="text-blueprint-text-dim" key={n.name}>
                          {n.count}x {n.name} ({n.vcpus} vCPU, {n.ramGB} GB)
                        </div>
                      ))}
                    </div>
                  </details>
                </div>
              )}
            </div>
          )}
          {r && (
            <div className="border-b border-blueprint-border">
              <div className="p-4 bg-blueprint-bg-hover">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-sm font-medium text-blueprint-text-secondary">Detected Configuration</h3>
                  <button
                    onClick={() => se(!P)}
                    className="flex items-center gap-1 text-xs text-blueprint-cyan hover:text-blueprint-cyan/80 transition-colors"
                  >
                    {P ? (
                      <e.Fragment>
                        <Ue size={14} />
                        Hide Details
                      </e.Fragment>
                    ) : (
                      <e.Fragment>
                        <Ee size={14} />
                        Review Details
                      </e.Fragment>
                    )}
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-3 text-sm">
                  <div className="flex items-center gap-2 text-blueprint-text-secondary">
                    <M size={16} className="text-blue-400" />
                    <span>
                      {Ke} management hosts ({Le})
                    </span>
                  </div>
                  <div className="flex items-center gap-2 text-blueprint-text-secondary">
                    <_Component7 size={16} className="text-blueprint-cyan" />
                    <span>{Ie}</span>
                  </div>
                  {D.length > 0 && (
                    <div className="flex items-center gap-2 col-span-2 text-blueprint-text-secondary">
                      <U size={16} className="text-green-400" />
                      <span>
                        {D.length} workload domain{D.length > 1 ? "s" : ""} ({Be} hosts,{" "}
                        {D.reduce((n, o) => n + o.clusters.length, 0)} clusters)
                      </span>
                    </div>
                  )}
                  {De && (
                    <div className="flex items-center gap-2 col-span-2 text-blueprint-text-secondary">
                      <I size={16} className="text-purple-400" />
                      <span>Network configuration included</span>
                    </div>
                  )}
                  {((me =
                    (ce = (de = r == null ? undefined : r.design) == null ? undefined : de.enterpriseConfig) == null
                      ? undefined
                      : ce.stretchedCluster) == null
                    ? undefined
                    : me.enabled) && (
                    <div className="flex items-center gap-2 col-span-2 text-blueprint-text-secondary">
                      <_Component0 size={16} className="text-amber-400" />
                      <span>Stretched cluster with 2 availability zones</span>
                    </div>
                  )}
                </div>
                {(H > 0 || _ > 0) && (
                  <div className="mt-3 p-2 bg-amber-500/10 border border-amber-500/30 rounded-sm text-xs text-amber-300">
                    {H > 0 && <span>{H} values inferred from context. </span>}
                    {_ > 0 && <span>{_} values using defaults. </span>}
                    <button onClick={() => se(true)} className="text-amber-400 underline hover:no-underline">
                      Review and adjust
                    </button>
                  </div>
                )}
              </div>
              {P && c && (
                <div className="p-4 bg-blueprint-bg-card max-h-80 overflow-y-auto">
                  <Je fieldConfidence={c} onFieldChange={Ae} warnings={r.warnings || []} />
                </div>
              )}
            </div>
          )}
          {(l == null ? undefined : l.versionErrors) && l.versionErrors.length > 0 && (
            <div className="mx-4 mt-2 p-3 bg-red-500/10 border border-red-500/30 rounded-lg">
              <div className="flex items-start gap-2">
                <_Component5 size={16} className="text-red-400 mt-0.5 shrink-0" />
                <div className="space-y-1">
                  <div className="text-sm font-medium text-red-400">Incompatible ESX Version Detected</div>
                  {l.versionErrors.map((n, o) => (
                    <div className="text-xs text-red-300" key={o}>
                      {n}
                    </div>
                  ))}
                  <div className="text-xs text-red-300/70 mt-1">{l.versionUpgradeHint ?? Fe(p, S)}</div>
                </div>
              </div>
            </div>
          )}
          <div className="p-4 space-y-4">
            <div>
              <label className="block text-sm font-medium text-blueprint-text-secondary mb-3">Import Mode</label>
              <div className="space-y-2">
                <label
                  className={`flex items-start gap-3 p-3 border rounded-lg cursor-pointer transition-colors ${i === "replace" ? "border-blue-500/50 bg-blue-500/10" : "border-blueprint-border hover:border-blueprint-text-dim"}`}
                >
                  <input
                    type="radio"
                    name="importMode"
                    value="replace"
                    checked={i === "replace"}
                    onChange={() => K("replace")}
                    className="mt-1 accent-blue-500"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <$e size={18} className="text-blue-400" />
                      <span className="font-medium text-blueprint-white">Replace Current Design</span>
                    </div>
                    <p className="text-sm text-blueprint-text-dim mt-1">
                      Import as the primary design, replacing existing configuration
                    </p>
                  </div>
                </label>
                <label
                  className={`flex items-start gap-3 p-3 border rounded-lg cursor-pointer transition-colors ${i === "merge-workload" ? "border-emerald-500/50 bg-emerald-500/10" : "border-blueprint-border hover:border-blueprint-text-dim"}`}
                >
                  <input
                    type="radio"
                    name="importMode"
                    value="merge-workload"
                    checked={i === "merge-workload"}
                    onChange={() => K("merge-workload")}
                    className="mt-1 accent-emerald-500"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <U size={18} className="text-emerald-400" />
                      <span className="font-medium text-blueprint-white">Merge as Workload Domain</span>
                    </div>
                    <p className="text-sm text-blueprint-text-dim mt-1">
                      Import data as a new workload domain, preserving your existing management domain configuration
                    </p>
                  </div>
                </label>
                <label
                  className={`flex items-start gap-3 p-3 border rounded-lg cursor-pointer transition-colors ${i === "fleet-instance" ? "border-blueprint-cyan/50 bg-blueprint-cyan/10" : "border-blueprint-border hover:border-blueprint-text-dim"}`}
                >
                  <input
                    type="radio"
                    name="importMode"
                    value="fleet-instance"
                    checked={i === "fleet-instance"}
                    onChange={() => K("fleet-instance")}
                    className="mt-1 accent-blueprint-cyan"
                  />
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <Pe size={18} className="text-blueprint-cyan" />
                      <span className="font-medium text-blueprint-white">Add as Fleet Instance</span>
                      {!u && (
                        <span className="text-xs bg-blueprint-amber/20 text-blueprint-amber px-2 py-0.5 rounded-sm border border-blueprint-amber/30">
                          Enables Fleet Mode
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-blueprint-text-dim mt-1">
                      Add as a new VCF instance in your fleet topology
                    </p>
                  </div>
                </label>
              </div>
            </div>
            {(i === "fleet-instance" || i === "merge-workload") && (
              <div className="space-y-3 pt-2 border-t border-blueprint-border">
                <div>
                  <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">
                    {i === "merge-workload" ? "Workload Domain Name" : "Instance Name"}
                  </label>
                  <input
                    type="text"
                    value={b}
                    onChange={(n) => W(n.target.value)}
                    placeholder={i === "merge-workload" ? "Workload Domain 1" : "VCF Instance 1"}
                    className="w-full px-3 py-2 border border-blueprint-border rounded-lg bg-blueprint-bg-card text-blueprint-white focus:ring-2 focus:ring-blueprint-cyan focus:border-transparent"
                  />
                </div>
                {i === "fleet-instance" && (
                  <div>
                    <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">
                      <_Component4 size={14} className="inline mr-1" />
                      Location
                    </label>
                    <input
                      type="text"
                      value={R}
                      onChange={(n) => ee(n.target.value)}
                      placeholder="Data Center 1"
                      className="w-full px-3 py-2 border border-blueprint-border rounded-lg bg-blueprint-bg-card text-blueprint-white focus:ring-2 focus:ring-blueprint-cyan focus:border-transparent"
                    />
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
        <div className="shrink-0 flex justify-end gap-3 p-4 border-t border-blueprint-border bg-blueprint-bg-hover rounded-b-xl">
          <button
            onClick={k}
            className="px-4 py-2 text-blueprint-text-secondary hover:bg-blueprint-bg-card rounded-lg transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={Re}
            disabled={
              ((i === "fleet-instance" || i === "merge-workload") && !b.trim()) ||
              (i !== "fleet-instance" && (l == null ? undefined : l.versionErrors) && l.versionErrors.length > 0)
            }
            className={`px-4 py-2 text-white rounded-lg transition-colors font-medium ${((i === "fleet-instance" || i === "merge-workload") && !b.trim()) || (i !== "fleet-instance" && l != null && l.versionErrors && l.versionErrors.length > 0) ? "bg-blueprint-text-dim cursor-not-allowed" : i === "fleet-instance" ? "bg-blueprint-cyan hover:bg-blueprint-cyan/90" : i === "merge-workload" ? "bg-emerald-500 hover:bg-emerald-500/90" : "bg-blue-500 hover:bg-blue-500/90"}`}
          >
            {i === "replace" ? "Replace Design" : i === "merge-workload" ? "Add Workload Domain" : "Add to Fleet"}
          </button>
        </div>
      </div>
    </div>
  );
}
export { ds as default };
