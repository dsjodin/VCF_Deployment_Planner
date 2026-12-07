import { vcfx } from "../vcfx/runtime.js";
import { j as e } from "../vendor/reactflow.js";
import {
  a as T,
  i as Rt,
  e as zt,
  C as Ve,
  g as Ot,
  D as kt,
  b as Et,
  V as Te,
  c as It,
  N as De,
  d as Wt,
  S as Ke,
  L as _Component8,
  f as Ht,
  h as Vt,
  j as Kt,
  k as Lt,
} from "../main.jsx";
import {
  ar as Le,
  e as $e,
  g as _Component,
  F as Xt,
  r as I,
  T as _Component2,
  q as Be,
  ab as _Component3,
  C as Ne,
  W as Oe,
  N as Zt,
  ai as _e,
  z as At,
  I as Yt,
  aK as Qt,
  v as Jt,
  aC as Ut,
  d as _Component1,
} from "../vendor/icons.js";
import { V as Ie, O as J, M as Tt, E as Dt, S as Mt } from "./StorageClusterPanel.jsx";
import { g as le, h as Xe } from "../lib/clusterStorage.jsx";
import { p as es, i as Ze, c as Ye } from "../lib/hostAutofill.jsx";
import "../vendor/cjs-helpers.js";
function Ft({ clusterId: s, origin: f, onChange: m }) {
  const p = T((g) => g.design.version);
  const G = T((g) => g.design.posture);
  if (!Rt(p, G)) {
    return null;
  }
  const h = zt(f);
  return (
    <div>
      <label htmlFor={`cluster-origin-${s}`} className="block text-sm font-medium text-blueprint-text-secondary mb-1">
        Cluster Origin
      </label>
      <select id={`cluster-origin-${s}`} value={h} onChange={(g) => m(g.target.value)} className="bp-input w-full">
        {Object.keys(Ve).map((g) => (
          <option value={g} key={g}>
            {Ve[g]}
          </option>
        ))}
      </select>
      {h === "imported" && (
        <p className="mt-1 text-xs text-blueprint-text-secondary">
          Host add/remove for this cluster stays in the native vSphere Client.
        </p>
      )}
    </div>
  );
}
const Qe = [0, 1, 2, 3];
function ts(s) {
  const m = s
    ? {
        "fc-vmfs": "FC",
        nfs: "NFS",
        iscsi: "iSCSI",
        fcoe: "FCoE",
        "nvme-tcp": "NVMe-oTCP",
        "nvme-fc": "NVMe-oFC",
      }[s]
    : undefined;
  if (m) {
    return `Production ${m} clusters usually mount several datastores — add each additional one here.`;
  } else {
    return "A cluster can have more than one datastore — add each additional datastore (e.g. a second FC or NFS datastore) here.";
  }
}
function Pt({
  clusterId: s,
  additionalStorage: f,
  onAdd: m,
  onUpdate: p,
  onRemove: G,
  accentColor: h = "blueprint-cyan",
  primaryStorageType: g,
}) {
  if (f.length === 0) {
    return (
      <div className="mt-4 pt-3 border-t border-blueprint-border/50">
        <button
          onClick={m}
          className={`flex items-center gap-2 px-3 py-1.5 text-xs bg-${h}/10 text-${h} border border-${h}/30 rounded-sm hover:bg-${h}/20 transition-colors`}
        >
          <Le size={14} />
          Add Additional Storage
        </button>
        <p className="mt-1.5 text-xs text-blueprint-text-dim">{ts(g)}</p>
      </div>
    );
  } else {
    return (
      <div className="mt-4 pt-3 border-t border-blueprint-border/50">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Le size={14} className={`text-${h}`} />
            <span className="text-sm font-medium text-blueprint-text-secondary">Additional Storage</span>
            <span className={`px-1.5 py-0.5 text-xs bg-${h}/20 text-${h} rounded-sm`}>{f.length}</span>
          </div>
          <button
            onClick={m}
            className={`flex items-center gap-1 px-2 py-1 text-xs bg-${h}/10 text-${h} border border-${h}/30 rounded-sm hover:bg-${h}/20 transition-colors`}
          >
            <$e size={12} />
            Add
          </button>
        </div>
        <div className="space-y-3">
          {f.map((b, A) => (
            <div
              className="border border-blueprint-border/50 rounded-lg p-3 bg-blueprint-bg-hover/50"
              key={`${s}-additional-${A}`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-blueprint-text-dim uppercase tracking-wider">
                  Additional Storage #{A + 1}
                </span>
                <button
                  onClick={() => G(A)}
                  className="p-1 text-blueprint-text-dim hover:text-blueprint-amber transition-colors"
                  title="Remove storage"
                >
                  <_Component size={14} />
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">Storage Type</label>
                  <select
                    value={b.type}
                    onChange={(d) =>
                      p(A, {
                        type: d.target.value,
                      })
                    }
                    className="bp-input w-full text-sm"
                  >
                    <option value="vsan-esa">vSAN ESA</option>
                    <option value="vsan-osa">vSAN OSA</option>
                    <option value="fc-vmfs">FC-VMFS</option>
                    <option value="nfs">NFS</option>
                    <option value="iscsi">iSCSI</option>
                    <option value="fcoe">FCoE</option>
                    <option value="nvme-tcp">NVMe-oTCP</option>
                    <option value="nvme-fc">NVMe-oFC</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">Capacity (TB)</label>
                  <input
                    type="number"
                    min={1}
                    onFocus={(d) => d.target.select()}
                    value={b.capacityTB}
                    onChange={(d) =>
                      p(A, {
                        capacityTB: parseInt(d.target.value) || 1,
                      })
                    }
                    className="bp-input w-full text-sm"
                  />
                </div>
                {(b.type === "vsan-osa" || b.type === "vsan-esa") && (
                  <div>
                    <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                      Failures to Tolerate
                    </label>
                    <select
                      value={b.ftt}
                      onChange={(d) =>
                        p(A, {
                          ftt: parseInt(d.target.value),
                        })
                      }
                      className="bp-input w-full text-sm"
                    >
                      {b.ftt !== undefined && Number.isFinite(b.ftt) && !Qe.includes(b.ftt) && (
                        <option value={b.ftt}>FTT={b.ftt} (imported)</option>
                      )}
                      {Qe.map((d) => (
                        <option value={d} key={d}>
                          FTT={d}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
                {(b.type === "vsan-osa" || b.type === "vsan-esa") && (
                  <div>
                    <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">RAID Type</label>
                    <select
                      value={b.raidType}
                      onChange={(d) =>
                        p(A, {
                          raidType: d.target.value,
                        })
                      }
                      className="bp-input w-full text-sm"
                    >
                      <option value="raid1">RAID-1 (Mirroring)</option>
                      <option value="raid5">RAID-5 (Erasure Coding)</option>
                      <option value="raid6">RAID-6 (Erasure Coding)</option>
                    </select>
                    <Ie storage={b} />
                  </div>
                )}
                {b.type === "nfs" && (
                  <e.Fragment>
                    <div>
                      <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                        NFS Version
                      </label>
                      <select
                        value={b.nfsVersion || "v3"}
                        onChange={(d) =>
                          p(A, {
                            nfsVersion: d.target.value,
                            ...(d.target.value === "v3"
                              ? {
                                  nfsMultipathEnabled: false,
                                  nfsKerberosEnabled: false,
                                  nfsKerberosRealm: "",
                                  nfsKerberosKdc: "",
                                }
                              : {}),
                          })
                        }
                        className="bp-input w-full text-sm"
                      >
                        <option value="v3">NFS v3</option>
                        <option value="v4.1">NFS v4.1</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">NFS Server</label>
                      <input
                        type="text"
                        value={b.nfsServer || ""}
                        onChange={(d) =>
                          p(A, {
                            nfsServer: d.target.value,
                          })
                        }
                        placeholder="192.168.1.100"
                        className="bp-input w-full text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                        NFS Export Path
                      </label>
                      <input
                        type="text"
                        value={b.nfsExportPath || ""}
                        onChange={(d) =>
                          p(A, {
                            nfsExportPath: d.target.value,
                          })
                        }
                        placeholder="/exports/datastore"
                        className="bp-input w-full text-sm"
                      />
                    </div>
                    {b.nfsVersion === "v4.1" && (
                      <e.Fragment>
                        <div className="md:col-span-2">
                          <label className="flex items-center gap-2 text-xs font-medium text-blueprint-text-secondary cursor-pointer">
                            <input
                              type="checkbox"
                              checked={b.nfsMultipathEnabled || false}
                              onChange={(d) =>
                                p(A, {
                                  nfsMultipathEnabled: d.target.checked,
                                })
                              }
                              className="rounded-sm border-blueprint-border text-blueprint-cyan focus:ring-blueprint-cyan"
                            />
                            Enable Multipath (Session Trunking)
                          </label>
                        </div>
                        <div className="md:col-span-2">
                          <label className="flex items-center gap-2 text-xs font-medium text-blueprint-text-secondary cursor-pointer">
                            <input
                              type="checkbox"
                              checked={b.nfsKerberosEnabled || false}
                              onChange={(d) =>
                                p(A, {
                                  nfsKerberosEnabled: d.target.checked,
                                })
                              }
                              className="rounded-sm border-blueprint-border text-blueprint-cyan focus:ring-blueprint-cyan"
                            />
                            Enable Kerberos Authentication
                          </label>
                        </div>
                        {b.nfsKerberosEnabled && (
                          <e.Fragment>
                            <div>
                              <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                                Kerberos Realm
                              </label>
                              <input
                                type="text"
                                value={b.nfsKerberosRealm || ""}
                                onChange={(d) =>
                                  p(A, {
                                    nfsKerberosRealm: d.target.value,
                                  })
                                }
                                placeholder="CORP.EXAMPLE.COM"
                                className="bp-input w-full text-sm"
                              />
                            </div>
                            <div>
                              <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                                KDC Server
                              </label>
                              <input
                                type="text"
                                value={b.nfsKerberosKdc || ""}
                                onChange={(d) =>
                                  p(A, {
                                    nfsKerberosKdc: d.target.value,
                                  })
                                }
                                placeholder="kdc.corp.example.com"
                                className="bp-input w-full text-sm"
                              />
                            </div>
                          </e.Fragment>
                        )}
                      </e.Fragment>
                    )}
                  </e.Fragment>
                )}
                {b.type === "fc-vmfs" && (
                  <e.Fragment>
                    <div>
                      <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                        FC Datastore Name
                      </label>
                      <input
                        type="text"
                        value={b.fcDatastoreName || ""}
                        onChange={(d) =>
                          p(A, {
                            fcDatastoreName: d.target.value,
                          })
                        }
                        placeholder="vcf-fc-datastore-01"
                        className="bp-input w-full text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                        FC Target WWN
                      </label>
                      <input
                        type="text"
                        value={b.fcWwn || ""}
                        onChange={(d) =>
                          p(A, {
                            fcWwn: d.target.value,
                          })
                        }
                        placeholder="50:00:09:72:08:00:00:01"
                        className="bp-input w-full text-sm"
                      />
                    </div>
                  </e.Fragment>
                )}
                {b.type === "iscsi" && (
                  <e.Fragment>
                    <div>
                      <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                        Datastore Name
                      </label>
                      <input
                        type="text"
                        value={b.iscsiDatastoreName || ""}
                        onChange={(d) =>
                          p(A, {
                            iscsiDatastoreName: d.target.value,
                          })
                        }
                        placeholder="vcf-iscsi-ds-01"
                        className="bp-input w-full text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                        Target Portal IP
                      </label>
                      <input
                        type="text"
                        value={b.iscsiTargetIp || ""}
                        onChange={(d) =>
                          p(A, {
                            iscsiTargetIp: d.target.value,
                          })
                        }
                        placeholder="10.0.100.50"
                        className="bp-input w-full text-sm"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">Target IQN</label>
                      <input
                        type="text"
                        value={b.iscsiTargetIqn || ""}
                        onChange={(d) =>
                          p(A, {
                            iscsiTargetIqn: d.target.value,
                          })
                        }
                        placeholder="iqn.2024-01.com.storage:vcf-lun01"
                        className="bp-input w-full text-sm"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="flex items-center gap-2 text-xs font-medium text-blueprint-text-secondary cursor-pointer">
                        <input
                          type="checkbox"
                          checked={b.iscsiChapEnabled || false}
                          onChange={(d) =>
                            p(A, {
                              iscsiChapEnabled: d.target.checked,
                            })
                          }
                          className="rounded-sm border-blueprint-border text-blueprint-cyan focus:ring-blueprint-cyan"
                        />
                        Enable CHAP Authentication
                      </label>
                    </div>
                    {b.iscsiChapEnabled && (
                      <e.Fragment>
                        <div>
                          <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                            CHAP Username
                          </label>
                          <input
                            type="text"
                            value={b.iscsiChapUsername || ""}
                            onChange={(d) =>
                              p(A, {
                                iscsiChapUsername: d.target.value,
                              })
                            }
                            placeholder="vcf-iscsi-user"
                            className="bp-input w-full text-sm"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                            CHAP Secret
                          </label>
                          <input
                            type="password"
                            value={b.iscsiChapSecret || ""}
                            onChange={(d) =>
                              p(A, {
                                iscsiChapSecret: d.target.value,
                              })
                            }
                            placeholder="••••••••"
                            className="bp-input w-full text-sm"
                          />
                        </div>
                      </e.Fragment>
                    )}
                  </e.Fragment>
                )}
                {b.type === "fcoe" && (
                  <e.Fragment>
                    <div>
                      <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                        Datastore Name
                      </label>
                      <input
                        type="text"
                        value={b.fcoeDatastoreName || ""}
                        onChange={(d) =>
                          p(A, {
                            fcoeDatastoreName: d.target.value,
                          })
                        }
                        placeholder="vcf-fcoe-ds-01"
                        className="bp-input w-full text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                        FCoE VLAN ID
                      </label>
                      <input
                        type="number"
                        value={b.fcoeVlanId || ""}
                        onChange={(d) =>
                          p(A, {
                            fcoeVlanId: parseInt(d.target.value) || undefined,
                          })
                        }
                        placeholder="100"
                        className="bp-input w-full text-sm"
                      />
                    </div>
                  </e.Fragment>
                )}
                {b.type === "nvme-tcp" && (
                  <e.Fragment>
                    <div>
                      <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                        Datastore / Namespace
                      </label>
                      <input
                        type="text"
                        value={b.nvmeTcpDatastoreName || ""}
                        onChange={(d) =>
                          p(A, {
                            nvmeTcpDatastoreName: d.target.value,
                          })
                        }
                        placeholder="vcf-nvme-ns-01"
                        className="bp-input w-full text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                        Target Portal IP
                      </label>
                      <input
                        type="text"
                        value={b.nvmeTcpTargetIp || ""}
                        onChange={(d) =>
                          p(A, {
                            nvmeTcpTargetIp: d.target.value,
                          })
                        }
                        placeholder="10.0.100.60"
                        className="bp-input w-full text-sm"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                        Subsystem NQN
                      </label>
                      <input
                        type="text"
                        value={b.nvmeTcpSubsystemNqn || ""}
                        onChange={(d) =>
                          p(A, {
                            nvmeTcpSubsystemNqn: d.target.value,
                          })
                        }
                        placeholder="nqn.2024-01.com.storage:vcf-subsys"
                        className="bp-input w-full text-sm"
                      />
                    </div>
                  </e.Fragment>
                )}
                {b.type === "nvme-fc" && (
                  <e.Fragment>
                    <div>
                      <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                        Datastore / Namespace
                      </label>
                      <input
                        type="text"
                        value={b.nvmeFcDatastoreName || ""}
                        onChange={(d) =>
                          p(A, {
                            nvmeFcDatastoreName: d.target.value,
                          })
                        }
                        placeholder="vcf-nvmefc-ns-01"
                        className="bp-input w-full text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">Target NQN</label>
                      <input
                        type="text"
                        value={b.nvmeFcTargetNqn || ""}
                        onChange={(d) =>
                          p(A, {
                            nvmeFcTargetNqn: d.target.value,
                          })
                        }
                        placeholder="nqn.2024-01.com.storage:vcf-target"
                        className="bp-input w-full text-sm"
                      />
                    </div>
                  </e.Fragment>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
}
const ss = 6;
function as(s) {
  if (s.clusters.length > 1) {
    return null;
  }
  const f = s.clusters[0];
  if (!f || f.hostCount >= ss || !f.hostSpec) {
    return null;
  }
  const m = f.hostSpec.cpuSockets * f.hostSpec.coresPerSocket;
  const p = f.hostSpec.ramGB;
  const G = p > 256;
  const h = m > 30;
  if (!G && !h) {
    return null;
  }
  const g = [];
  if (G) {
    g.push(`${p} GB RAM per host`);
  }
  if (h) {
    g.push(`${m} physical cores per host`);
  }
  return g.join(" and ");
}
function We(s, f = false) {
  const m = Ot(s);
  if (f) {
    return m.sddcManager.minHostsManagement;
  } else {
    return m.vsan.minHostsStandard;
  }
}
function Gt(s, f, m, p = false) {
  return !!m && s < We(f, p);
}
function Bt({ minHosts: s }) {
  return (
    <span
      title={`Fewer hosts than the production minimum (${s}). Allowed only because Lab Mode is on.`}
      className="flex items-center gap-1 px-2 py-0.5 rounded-sm border border-amber-500/60 bg-amber-500/10 text-amber-500 text-xs font-medium shrink-0"
    >
      <Xt size={11} />
      below prod min
    </span>
  );
}
const Je = [1, 2, 4];
const Ue = [8, 12, 16, 24, 32, 48, 64, 96, 128];
const qe = [256, 384, 512, 768, 1024, 1536, 2048];
const et = [0, 1, 2, 3];
const tt = [2, 4, 6, 8, 10, 12, 16, 24];
const st = [400, 800, 1600, 3200, 3840, 6400, 7680, 15360];
const at = [1, 2, 3, 4, 5];
const rt = [1, 2, 3, 4, 5, 6, 7, 8, 10, 12];
const nt = [400, 800, 1200, 1600, 3200, 3840, 6400, 7680, 12000, 15360];
const lt = ["vsan-esa", "vsan-osa", "fc-vmfs", "nfs"];
const it = {
  "vsan-esa": "vSAN ESA",
  "vsan-osa": "vSAN OSA",
  "fc-vmfs": "FC-VMFS",
  nfs: "NFS",
  iscsi: "iSCSI",
  fcoe: "FCoE",
  "nvme-tcp": "NVMe-oTCP",
  "nvme-fc": "NVMe-oFC",
};
const rs = (s) => (s >= 1024 ? `${s} GB (${Number((s / 1024).toFixed(1))} TB)` : `${s} GB`);
const ns = (s) => (s === 0 ? "FTT=0 (No redundancy)" : `FTT=${s} (Tolerate ${s} failure${s > 1 ? "s" : ""})`);
const Me = (s) => (s >= 1000 ? `${(s / 1024).toFixed(1).replace(".0", "")} TB` : `${s} GB`);
function _Component4({ value: s, min: f, max: m, onChange: p, label: G, hint: h }) {
  const [g, b] = I.useState(String(s));
  I.useEffect(() => b(String(s)), [s]);
  const A = () => {
    const d = parseInt(g);
    if (d === s) {
      b(String(s));
      return;
    }
    const q = isNaN(d) || d < f ? f : Math.min(d, m);
    b(String(q));
    p(q);
  };
  return (
    <div>
      <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">{G}</label>
      <input
        type="text"
        inputMode="numeric"
        value={g}
        onChange={(d) => b(d.target.value)}
        onFocus={(d) => d.target.select()}
        onBlur={A}
        onKeyDown={(d) => {
          if (d.key === "Enter") {
            A();
          }
        }}
        className="bp-input w-full"
      />
      <p className="text-xs text-blueprint-text-dim mt-1">{h}</p>
    </div>
  );
}
function _Component10({
  managementDomain: s,
  expandedClusters: f,
  onToggleClusterExpanded: m,
  onAddCluster: p,
  onUpdateCluster: G,
  onRemoveCluster: h,
  onUpdateHostCount: g,
  onUpdateHostSpec: b,
  onUpdateStorage: A,
  onUpdateClusterHosts: d,
  managementSubnet: q,
  dnsDomain: ne,
  vmotionSubnet: pe,
  vtepSubnet: ae,
  vsanSubnet: te,
  managementGateway: xe,
  vmotionGateway: ue,
  vtepGateway: y,
  vsanGateway: D,
  nfsSubnet,
  nfsGateway,
  onUpdateSegmentGateway: X,
  stretchedClusterEnabled: U,
  enterpriseStretchedConfigured: me,
  onToggleClusterStretched: se,
  preferredSiteName: F,
  secondarySiteName: $,
  onHostSiteChange: _,
  availabilityZones: Z,
  onHostPlacementChange: ie,
  onAutoAssignHosts: ge,
  onAddClusterStorage: fe,
  onUpdateClusterStorage: ye,
  onRemoveClusterStorage: Se,
  onSetStorageModel: be,
  onAddStorageCluster: je,
  onUpdateStorageCluster: he,
  onRemoveStorageCluster: oe,
  faultDomains: ce,
}) {
  const o = T((a) => a.design.labMode);
  const l = T((a) => a.design.version);
  const deploymentModel = T((a) => a.design.vcfmsDeploymentModel);
  const minHosts = vcfx.mgmtMinHosts({ version: l, deploymentModel, labMode: o, domain: s });
  const x = I.useMemo(() => {
    const a = s.clusters;
    return {
      clusterCount: a.length,
      totalHosts: a.reduce((C, B) => C + B.hostCount, 0),
      totalCpu: a.reduce((C, B) => C + B.hostCount * B.hostSpec.cpuSockets * B.hostSpec.coresPerSocket, 0),
      totalRamTB: (a.reduce((C, B) => C + B.hostCount * B.hostSpec.ramGB, 0) / 1024).toFixed(1),
    };
  }, [s.clusters]);
  const j = I.useMemo(() => as(s), [s]);
  return (
    <div className="bp-card p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-blueprint-white flex items-center gap-2">
          <div className="w-3 h-3 bg-blueprint-cyan rounded-full shadow-[0_0_8px_rgba(0,206,209,0.5)]" />
          {vcfx.mgmtTitle({
            jsx: e,
            domain: s,
          })}
        </h2>
        <div className="flex items-center gap-3">
          {vcfx.architectureToggle({
            jsx: e,
            domain: s,
          })}
          <span className="text-xs text-blueprint-text-dim">Capacity-driven cluster scaling</span>
          <button
            onClick={p}
            className="flex items-center gap-2 px-3 py-1.5 text-sm bg-blueprint-cyan/10 text-blueprint-cyan border border-blueprint-cyan/30 rounded-lg hover:bg-blueprint-cyan/20 transition-colors"
            title="Add a second cluster for capacity isolation (e.g., separate Operations/Automation workloads)"
          >
            <$e size={16} />
            Add Cluster
          </button>
        </div>
      </div>
      {vcfx.consolidatedBanner({
        jsx: e,
        domain: s,
      })}
      {j && (
        <div className="mb-4 p-3 bg-blueprint-amber/10 border border-blueprint-amber/30 rounded-lg flex items-start gap-3">
          <_Component2 size={18} className="text-blueprint-amber mt-0.5 shrink-0" />
          <div className="text-sm">
            <p className="text-blueprint-amber font-medium">High per-host resource requirements detected</p>
            <p className="text-blueprint-text-secondary mt-1">
              Current configuration requires {j}. Consider adding a second cluster to isolate Operations/Automation
              workloads, or increasing the host count to distribute the load across more hosts.
            </p>
          </div>
        </div>
      )}
      <div className="space-y-4 mb-6">
        {s.clusters.map((a, C) => {
          var B;
          var O;
          var Y;
          return (
            <div className="border border-blueprint-border rounded-lg bg-blueprint-bg" key={a.id}>
              <div
                className="flex items-center justify-between p-3 bg-blueprint-bg-hover rounded-t-lg cursor-pointer"
                onClick={() => m(a.id)}
              >
                <div className="flex items-center gap-3">
                  <Be size={18} className="text-blueprint-cyan" />
                  <div>
                    <input
                      type="text"
                      value={a.name}
                      onChange={(r) => {
                        r.stopPropagation();
                        G(a.id, {
                          name: r.target.value,
                        });
                      }}
                      onClick={(r) => r.stopPropagation()}
                      className="font-medium bg-transparent text-blueprint-white border-b border-transparent hover:border-blueprint-border focus:border-blueprint-cyan focus:outline-hidden"
                    />
                    <div className="text-xs text-blueprint-text-dim bp-mono">
                      {a.hostCount} hosts * {a.hostSpec.cpuSockets * a.hostSpec.coresPerSocket * a.hostCount} CPU *{" "}
                      {((a.hostSpec.ramGB * a.hostCount) / 1024).toFixed(1)} TB RAM
                    </div>
                  </div>
                  {C === 0 && (
                    <span className="px-2 py-0.5 bg-blueprint-cyan/20 text-blueprint-cyan text-xs font-medium rounded-sm">
                      Primary
                    </span>
                  )}
                  {Gt(a.hostCount, l, o, true) && <Bt minHosts={We(l, true)} />}
                </div>
                <div className="flex items-center gap-2 text-blueprint-text-secondary">
                  {(() => {
                    const r = le(a, s.storageType).type;
                    return r === "vsan-osa" || r === "vsan-esa";
                  })() && (
                    <div
                      className="flex items-center gap-2 mr-2"
                      onClick={(r) => r.stopPropagation()}
                      title="Toggle stretched vSAN for this cluster"
                    >
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={((B = a.stretchedCluster) == null ? undefined : B.enabled) || false}
                          onChange={(r) => (se == null ? undefined : se(a.id, r.target.checked))}
                          className="sr-only peer"
                        />
                        <div className="w-9 h-5 bg-blueprint-bg-hover peer-focus:outline-hidden rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:inset-s-[2px] after:bg-blueprint-text-dim after:border-blueprint-border after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blueprint-cyan/60" />
                      </label>
                      <span
                        className={`text-xs font-medium ${(O = a.stretchedCluster) != null && O.enabled ? "text-blueprint-cyan" : "text-blueprint-text-dim"}`}
                      >
                        Stretched vSAN
                      </span>
                    </div>
                  )}
                  {s.clusters.length > 1 && (
                    <button
                      onClick={(r) => {
                        r.stopPropagation();
                        h(a.id);
                      }}
                      className="p-1.5 text-blueprint-text-dim hover:text-blueprint-amber transition-colors"
                      title="Remove cluster"
                    >
                      <_Component size={16} />
                    </button>
                  )}
                  <span className="p-1 text-blueprint-cyan">
                    {f[a.id] ? <_Component3 size={22} strokeWidth={2.5} /> : <Ne size={22} strokeWidth={2.5} />}
                  </span>
                </div>
              </div>
              {f[a.id] && (
                <div className="p-4 bg-blueprint-bg">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <_Component4
                      value={a.hostCount}
                      min={minHosts.min}
                      max={64}
                      onChange={(r) => g(r, a.id)}
                      label="Host Count"
                      hint={minHosts.hint}
                    />
                    <div>
                      <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">
                        pCPU Sockets per Host
                      </label>
                      <select
                        value={a.hostSpec.cpuSockets}
                        onChange={(r) =>
                          b(
                            {
                              cpuSockets: parseInt(r.target.value),
                            },
                            a.id,
                          )
                        }
                        className="bp-input w-full"
                      >
                        <J
                          value={a.hostSpec.cpuSockets}
                          presets={Je}
                          format={(r) => `${r} Socket${r > 1 ? "s" : ""}`}
                        />
                        {Je.map((r) => (
                          <option value={r} key={r}>
                            {r} Socket{r > 1 ? "s" : ""}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">
                        Cores per Socket
                      </label>
                      <select
                        value={a.hostSpec.coresPerSocket}
                        onChange={(r) =>
                          b(
                            {
                              coresPerSocket: parseInt(r.target.value),
                            },
                            a.id,
                          )
                        }
                        className="bp-input w-full"
                      >
                        <J value={a.hostSpec.coresPerSocket} presets={Ue} format={(r) => `${r} Cores`} />
                        {Ue.map((r) => (
                          <option value={r} key={r}>
                            {r} Cores
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">
                        RAM per Host (GB)
                      </label>
                      <select
                        value={a.hostSpec.ramGB}
                        onChange={(r) =>
                          b(
                            {
                              ramGB: parseInt(r.target.value),
                            },
                            a.id,
                          )
                        }
                        className="bp-input w-full"
                      >
                        <J value={a.hostSpec.ramGB} presets={qe} format={(r) => `${r} GB`} />
                        {qe.map((r) => (
                          <option value={r} key={r}>
                            {rs(r)}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="md:col-span-3">
                      <Tt
                        hostSpec={a.hostSpec}
                        hostCount={a.hostCount}
                        onChange={(r) =>
                          b(
                            {
                              memoryTiering: r,
                            },
                            a.id,
                          )
                        }
                      />
                    </div>
                    <div className="md:col-span-3">
                      <div className="flex items-center gap-2 mb-1">
                        <label className="block text-sm font-medium text-blueprint-text-secondary">
                          Storage Configuration
                        </label>
                      </div>
                      {(() => {
                        const r = le(a, s.storageType);
                        const N = (c) => {
                          G(a.id, {
                            storageType: {
                              ...r,
                              ...c,
                            },
                          });
                        };
                        return (
                          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                            <div>
                              <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                                Storage Type
                              </label>
                              <select
                                value={r.type}
                                onChange={(c) => {
                                  const M = c.target.value;
                                  G(a.id, {
                                    storageType: {
                                      ...r,
                                      type: M,
                                    },
                                  });
                                }}
                                className="bp-input w-full"
                              >
                                <J value={r.type} presets={lt} format={(c) => it[c]} />
                                {lt.map((c) => (
                                  <option value={c} key={c}>
                                    {it[c]}
                                  </option>
                                ))}
                              </select>
                            </div>
                            <div>
                              <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                                Capacity (TB)
                              </label>
                              <input
                                type="number"
                                min={1}
                                onFocus={(c) => c.target.select()}
                                value={r.capacityTB}
                                onChange={(c) =>
                                  N({
                                    capacityTB: parseInt(c.target.value) || 1,
                                  })
                                }
                                className="bp-input w-full"
                              />
                            </div>
                            {(r.type === "vsan-osa" || r.type === "vsan-esa" || r.type === "nfs") && (
                              <div>
                                <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                                  Datastore Name
                                </label>
                                <input
                                  type="text"
                                  data-testid={`datastore-name-mgmt-${C}`}
                                  value={r.datastoreName || ""}
                                  onChange={(c) =>
                                    N({
                                      datastoreName: c.target.value,
                                    })
                                  }
                                  placeholder={vcfx.datastorePlaceholder(s, C, r)}
                                  className="bp-input w-full"
                                />
                              </div>
                            )}
                            {(r.type === "vsan-osa" || r.type === "vsan-esa") && (
                              <div>
                                <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                                  Failures to Tolerate
                                </label>
                                <select
                                  value={r.ftt}
                                  onChange={(c) =>
                                    N({
                                      ftt: parseInt(c.target.value),
                                    })
                                  }
                                  className="bp-input w-full"
                                >
                                  <J value={r.ftt} presets={et} format={(c) => `FTT=${c}`} />
                                  {et.map((c) => (
                                    <option value={c} key={c}>
                                      {ns(c)}
                                    </option>
                                  ))}
                                </select>
                              </div>
                            )}
                            {(r.type === "vsan-osa" || r.type === "vsan-esa") && (
                              <div>
                                <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                                  RAID Type
                                </label>
                                <select
                                  value={r.raidType}
                                  onChange={(c) =>
                                    N({
                                      raidType: c.target.value,
                                    })
                                  }
                                  className="bp-input w-full"
                                >
                                  <option value="raid1">RAID-1 (Mirroring)</option>
                                  <option value="raid5">RAID-5 (Erasure Coding)</option>
                                  <option value="raid6">RAID-6 (Erasure Coding)</option>
                                </select>
                                <Ie storage={r} />
                              </div>
                            )}
                            {r.type === "fc-vmfs" && (
                              <e.Fragment>
                                <div>
                                  <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                                    FC Datastore Name
                                  </label>
                                  <input
                                    type="text"
                                    value={r.fcDatastoreName || ""}
                                    onChange={(c) =>
                                      N({
                                        fcDatastoreName: c.target.value,
                                      })
                                    }
                                    placeholder={vcfx.datastorePlaceholder(s, C, r)}
                                    className="bp-input w-full"
                                  />
                                </div>
                                <div>
                                  <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                                    FC Target WWN <span className="text-blueprint-text-dim">(optional)</span>
                                  </label>
                                  <input
                                    type="text"
                                    value={r.fcWwn || ""}
                                    onChange={(c) =>
                                      N({
                                        fcWwn: c.target.value,
                                      })
                                    }
                                    placeholder="50:00:09:72:08:00:00:01"
                                    className="bp-input w-full"
                                  />
                                </div>
                              </e.Fragment>
                            )}
                            {r.type === "nfs" && (
                              <e.Fragment>
                                <div>
                                  <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                                    NFS Version
                                  </label>
                                  <select
                                    value={r.nfsVersion || "v3"}
                                    onChange={(c) =>
                                      N({
                                        nfsVersion: c.target.value,
                                        ...(c.target.value === "v3"
                                          ? {
                                              nfsMultipathEnabled: false,
                                              nfsKerberosEnabled: false,
                                              nfsKerberosRealm: "",
                                              nfsKerberosKdc: "",
                                            }
                                          : {}),
                                      })
                                    }
                                    className="bp-input w-full"
                                  >
                                    <option value="v3">NFS v3</option>
                                    <option value="v4.1">NFS v4.1</option>
                                  </select>
                                </div>
                                <div>
                                  <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                                    NFS Server Address
                                  </label>
                                  <input
                                    type="text"
                                    value={r.nfsServer || ""}
                                    onChange={(c) =>
                                      N({
                                        nfsServer: c.target.value,
                                      })
                                    }
                                    placeholder="192.168.1.100 or nfs.example.com"
                                    className="bp-input w-full"
                                  />
                                </div>
                                <div>
                                  <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                                    NFS Export Path
                                  </label>
                                  <input
                                    type="text"
                                    value={r.nfsExportPath || ""}
                                    onChange={(c) =>
                                      N({
                                        nfsExportPath: c.target.value,
                                      })
                                    }
                                    placeholder="/exports/vcf-datastore"
                                    className="bp-input w-full"
                                  />
                                </div>
                                {r.nfsVersion === "v4.1" && (
                                  <e.Fragment>
                                    <div className="md:col-span-3">
                                      <label className="flex items-center gap-2 text-xs font-medium text-blueprint-text-secondary cursor-pointer">
                                        <input
                                          type="checkbox"
                                          checked={r.nfsMultipathEnabled || false}
                                          onChange={(c) =>
                                            N({
                                              nfsMultipathEnabled: c.target.checked,
                                            })
                                          }
                                          className="rounded-sm border-blueprint-border text-blueprint-cyan focus:ring-blueprint-cyan"
                                        />
                                        Enable Multipath (Session Trunking)
                                      </label>
                                    </div>
                                    <div className="md:col-span-3">
                                      <label className="flex items-center gap-2 text-xs font-medium text-blueprint-text-secondary cursor-pointer">
                                        <input
                                          type="checkbox"
                                          checked={r.nfsKerberosEnabled || false}
                                          onChange={(c) =>
                                            N({
                                              nfsKerberosEnabled: c.target.checked,
                                            })
                                          }
                                          className="rounded-sm border-blueprint-border text-blueprint-cyan focus:ring-blueprint-cyan"
                                        />
                                        Enable Kerberos Authentication
                                      </label>
                                    </div>
                                    {r.nfsKerberosEnabled && (
                                      <e.Fragment>
                                        <div>
                                          <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                                            Kerberos Realm
                                          </label>
                                          <input
                                            type="text"
                                            value={r.nfsKerberosRealm || ""}
                                            onChange={(c) =>
                                              N({
                                                nfsKerberosRealm: c.target.value,
                                              })
                                            }
                                            placeholder="CORP.EXAMPLE.COM"
                                            className="bp-input w-full"
                                          />
                                        </div>
                                        <div>
                                          <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                                            KDC Server
                                          </label>
                                          <input
                                            type="text"
                                            value={r.nfsKerberosKdc || ""}
                                            onChange={(c) =>
                                              N({
                                                nfsKerberosKdc: c.target.value,
                                              })
                                            }
                                            placeholder="kdc.corp.example.com"
                                            className="bp-input w-full"
                                          />
                                        </div>
                                      </e.Fragment>
                                    )}
                                  </e.Fragment>
                                )}
                              </e.Fragment>
                            )}
                          </div>
                        );
                      })()}
                    </div>
                    {(() => {
                      const r = le(a, s.storageType);
                      return r.type === "vsan-esa" || r.type === "vsan-osa";
                    })() &&
                      (() => {
                        const r = a.hostSpec.storageDevices;
                        const N = le(a, s.storageType);
                        const c = N.type === "vsan-esa";
                        const M = (u) => {
                          const R = {
                            ...(r || {}),
                            ...u,
                          };
                          b(
                            {
                              storageDevices: R,
                            },
                            a.id,
                          );
                          let W;
                          if (c) {
                            const V = R.nvmeDevices ?? 4;
                            const i = R.nvmeDeviceSizeGB ?? 1600;
                            W = (V * i * a.hostCount) / 1024;
                          } else {
                            const V = R.diskGroups ?? 1;
                            const i = R.capacityDisksPerGroup ?? 6;
                            const E = R.capacityDiskSizeGB ?? 1600;
                            W = (V * i * E * a.hostCount) / 1024;
                          }
                          const ee = Math.round(W * 10) / 10;
                          G(a.id, {
                            storageType: {
                              ...N,
                              capacityTB: ee,
                            },
                          });
                        };
                        return (
                          <e.Fragment>
                            {c ? (
                              <e.Fragment>
                                <div>
                                  <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">
                                    NVMe Devices per Host
                                  </label>
                                  <select
                                    value={(r == null ? undefined : r.nvmeDevices) ?? 4}
                                    onChange={(u) =>
                                      M({
                                        nvmeDevices: parseInt(u.target.value),
                                      })
                                    }
                                    className="bp-input w-full"
                                  >
                                    <J
                                      value={(r == null ? undefined : r.nvmeDevices) ?? 4}
                                      presets={tt}
                                      format={(u) => `${u} Devices`}
                                    />
                                    {tt.map((u) => (
                                      <option value={u} key={u}>
                                        {u} Devices
                                      </option>
                                    ))}
                                  </select>
                                </div>
                                <div>
                                  <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">
                                    NVMe Device Size (GB)
                                  </label>
                                  <select
                                    value={(r == null ? undefined : r.nvmeDeviceSizeGB) ?? 1600}
                                    onChange={(u) =>
                                      M({
                                        nvmeDeviceSizeGB: parseInt(u.target.value),
                                      })
                                    }
                                    className="bp-input w-full"
                                  >
                                    <J
                                      value={(r == null ? undefined : r.nvmeDeviceSizeGB) ?? 1600}
                                      presets={st}
                                      format={Me}
                                    />
                                    {st.map((u) => (
                                      <option value={u} key={u}>
                                        {Me(u)}
                                      </option>
                                    ))}
                                  </select>
                                </div>
                              </e.Fragment>
                            ) : (
                              <e.Fragment>
                                <div>
                                  <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">
                                    Disk Groups per Host
                                  </label>
                                  <select
                                    value={(r == null ? undefined : r.diskGroups) ?? 1}
                                    onChange={(u) =>
                                      M({
                                        diskGroups: parseInt(u.target.value),
                                      })
                                    }
                                    className="bp-input w-full"
                                  >
                                    <J
                                      value={(r == null ? undefined : r.diskGroups) ?? 1}
                                      presets={at}
                                      format={(u) => `${u} Group${u > 1 ? "s" : ""}`}
                                    />
                                    {at.map((u) => (
                                      <option value={u} key={u}>
                                        {u} Group{u > 1 ? "s" : ""}
                                      </option>
                                    ))}
                                  </select>
                                </div>
                                <div>
                                  <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">
                                    Capacity Disks per Group
                                  </label>
                                  <select
                                    value={(r == null ? undefined : r.capacityDisksPerGroup) ?? 6}
                                    onChange={(u) =>
                                      M({
                                        capacityDisksPerGroup: parseInt(u.target.value),
                                      })
                                    }
                                    className="bp-input w-full"
                                  >
                                    <J
                                      value={(r == null ? undefined : r.capacityDisksPerGroup) ?? 6}
                                      presets={rt}
                                      format={(u) => `${u} Disk${u > 1 ? "s" : ""}`}
                                    />
                                    {rt.map((u) => (
                                      <option value={u} key={u}>
                                        {u} Disk{u > 1 ? "s" : ""}
                                      </option>
                                    ))}
                                  </select>
                                </div>
                                <div>
                                  <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">
                                    Capacity Disk Size (GB)
                                  </label>
                                  <select
                                    value={(r == null ? undefined : r.capacityDiskSizeGB) ?? 1600}
                                    onChange={(u) =>
                                      M({
                                        capacityDiskSizeGB: parseInt(u.target.value),
                                      })
                                    }
                                    className="bp-input w-full"
                                  >
                                    <J
                                      value={(r == null ? undefined : r.capacityDiskSizeGB) ?? 1600}
                                      presets={nt}
                                      format={Me}
                                    />
                                    {nt.map((u) => (
                                      <option value={u} key={u}>
                                        {Me(u)}
                                      </option>
                                    ))}
                                  </select>
                                </div>
                              </e.Fragment>
                            )}
                            <div className="col-span-full text-xs text-blueprint-text-secondary bg-blueprint-bg/40 rounded px-2 py-1">
                              Raw capacity:{" "}
                              <span className="text-blueprint-cyan font-mono">
                                {c
                                  ? `${((((r == null ? undefined : r.nvmeDevices) ?? 4) * ((r == null ? undefined : r.nvmeDeviceSizeGB) ?? 1600) * a.hostCount) / 1024).toFixed(1)} TB`
                                  : `${((((r == null ? undefined : r.diskGroups) ?? 1) * ((r == null ? undefined : r.capacityDisksPerGroup) ?? 6) * ((r == null ? undefined : r.capacityDiskSizeGB) ?? 1600) * a.hostCount) / 1024).toFixed(1)} TB`}
                              </span>
                            </div>
                          </e.Fragment>
                        );
                      })()}
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        id={`ha-${a.id}`}
                        checked={a.haEnabled}
                        onChange={(r) =>
                          G(a.id, {
                            haEnabled: r.target.checked,
                          })
                        }
                        className="w-4 h-4 rounded-sm border-blueprint-border bg-blueprint-bg text-blueprint-cyan focus:ring-blueprint-cyan"
                      />
                      <label htmlFor={`ha-${a.id}`} className="text-sm font-medium text-blueprint-text-secondary">
                        HA Enabled
                      </label>
                    </div>
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        id={`drs-${a.id}`}
                        checked={a.drsEnabled}
                        onChange={(r) =>
                          G(a.id, {
                            drsEnabled: r.target.checked,
                          })
                        }
                        className="w-4 h-4 rounded-sm border-blueprint-border bg-blueprint-bg text-blueprint-cyan focus:ring-blueprint-cyan"
                      />
                      <label htmlFor={`drs-${a.id}`} className="text-sm font-medium text-blueprint-text-secondary">
                        DRS Enabled
                      </label>
                    </div>
                    <Ft
                      clusterId={a.id}
                      origin={a.origin}
                      onChange={(r) =>
                        G(a.id, {
                          origin: r,
                        })
                      }
                    />
                  </div>
                  {Z && Z.length > 0 && ge && (
                    <div className="flex justify-end mb-2">
                      <button
                        onClick={() => ge(a.id)}
                        className="px-3 py-1.5 text-xs font-medium bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 rounded-sm hover:bg-cyan-500/30 transition-colors flex items-center gap-1.5"
                      >
                        <Oe size={14} />
                        Auto-Assign AZ & Rack
                      </button>
                    </div>
                  )}
                  <Dt
                    cluster={a}
                    onUpdateHosts={d}
                    managementSubnet={q}
                    dnsDomain={ne}
                    vmotionSubnet={pe}
                    vtepSubnet={ae}
                    vsanSubnet={te}
                    managementGateway={xe}
                    vmotionGateway={ue}
                    vtepGateway={y}
                    vsanGateway={D}
                    nfsSubnet={nfsSubnet}
                    nfsGateway={nfsGateway}
                    storageType={le(a, s.storageType).type}
                    onUpdateSegmentGateway={X}
                    startingHostIndex={s.clusters.slice(0, C).reduce((r, N) => r + N.hostCount, 0)}
                    storageColumnLabel={(() => {
                      const r = le(a, s.storageType).type;
                      if (r === "nfs") {
                        return "NFS IP";
                      } else if (r === "fc-vmfs") {
                        return "Storage IP";
                      } else {
                        return "vSAN IP";
                      }
                    })()}
                    stretchedClusterEnabled={((Y = a.stretchedCluster) == null ? undefined : Y.enabled) || U}
                    preferredSiteName={F}
                    secondarySiteName={$}
                    onHostSiteChange={(r, N) => (_ == null ? undefined : _(r, N, a.id))}
                    availabilityZones={Z}
                    onHostPlacementChange={(r, N) => (ie == null ? undefined : ie(r, N, a.id))}
                  />
                  {fe && ye && Se && (
                    <Pt
                      clusterId={a.id}
                      clusterName={a.name}
                      additionalStorage={a.additionalStorage || []}
                      onAdd={() => fe(a.id)}
                      onUpdate={(r, N) => ye(a.id, r, N)}
                      onRemove={(r) => Se(a.id, r)}
                      accentColor="blueprint-cyan"
                      primaryStorageType={le(a, s.storageType).type}
                    />
                  )}
                  {vcfx.isConsolidatedDomain(s) && (
                    <_Component5
                      cluster={a}
                      domainClusterCount={s.clusters.length}
                      availabilityZones={Z}
                      onUpdate={(r) =>
                        G(a.id, {
                          supervisorCluster: {
                            ...a.supervisorCluster,
                            ...r,
                          },
                        })
                      }
                      onAddCluster={p}
                    />
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
      <div className="pt-4 border-t border-blueprint-border">
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-sm font-semibold text-blueprint-cyan uppercase tracking-wider">Storage Summary</h3>
          {be && (
            <div className="flex rounded-lg border border-blueprint-border overflow-hidden">
              {["hci", "disaggregated", "mixed"].map((a) => (
                <button
                  onClick={() => be(a)}
                  className={`px-3 py-1 text-xs font-medium transition-colors ${(s.storageModel ?? "hci") === a ? "bg-blueprint-cyan/20 text-blueprint-cyan" : "bg-blueprint-bg-hover text-blueprint-text-dim hover:text-blueprint-white"}`}
                  key={a}
                >
                  {a === "hci" ? "HCI" : a === "disaggregated" ? "Disaggregated" : "Mixed"}
                </button>
              ))}
            </div>
          )}
        </div>
        {(s.storageModel ?? "hci") === "disaggregated" && (
          <div className="mb-3 px-3 py-2 bg-purple-400/10 border border-purple-400/20 rounded-sm text-xs text-purple-300">
            Management clusters consume storage via HCI Mesh from the storage clusters below. No local vSAN on compute
            hosts.
          </div>
        )}
        <div className="grid grid-cols-1 gap-2 mb-3">
          {s.clusters.map((a) => {
            const C = le(a, s.storageType);
            const B =
              C.type === "vsan-esa"
                ? "vSAN ESA"
                : C.type === "vsan-osa"
                  ? "vSAN OSA"
                  : C.type === "fc-vmfs"
                    ? "FC-VMFS"
                    : "NFS";
            const O = C.capacityTB ? `${C.capacityTB} TB` : "";
            const Y =
              C.type === "nfs"
                ? C.nfsServer
                  ? ` — ${O ? O + ", " : ""}${C.nfsVersion || "v3"} ${C.nfsServer}${C.nfsExportPath || ""}`
                  : ` — ${O ? O + ", " : ""}${C.nfsVersion || "v3"}${C.datastoreName ? ", " + C.datastoreName : ""}`
                : C.type === "vsan-osa" || C.type === "vsan-esa"
                  ? ` — ${O ? O + ", " : ""}FTT=${C.ftt}${C.datastoreName ? ", " + C.datastoreName : ""}`
                  : C.type === "fc-vmfs"
                    ? ` — ${O ? O + (C.fcDatastoreName ? ", " : "") : ""}${C.fcDatastoreName || ""}`
                    : O
                      ? ` — ${O}`
                      : "";
            return (
              <div className="flex items-center gap-2 px-3 py-1.5 bg-blueprint-bg-hover rounded text-xs" key={a.id}>
                <span className="text-blueprint-cyan font-medium">{a.name}:</span>
                <span className="text-blueprint-white">{B}</span>
                <span className="text-blueprint-text-dim">{Y}</span>
              </div>
            );
          })}
        </div>
        <p className="text-xs text-blueprint-text-dim italic mb-3">
          Storage is configured per cluster. Expand each cluster above to change storage type and details.
        </p>
        {(s.storageModel ?? "hci") !== "hci" && je && he && oe && (
          <Mt
            storageClusters={s.storageClusters ?? []}
            onAdd={je}
            onUpdate={he}
            onRemove={oe}
            availabilityZones={Z}
            faultDomains={ce}
          />
        )}
      </div>
      <div className="mt-4 pt-4 border-t border-blueprint-border">
        <div className="grid grid-cols-4 gap-4 text-sm">
          <div className="bp-stat-card p-3">
            <div className="text-blueprint-cyan font-medium text-xs uppercase tracking-wider">Clusters</div>
            <div className="text-xl font-bold text-blueprint-white bp-mono">{x.clusterCount}</div>
          </div>
          <div className="bp-stat-card p-3">
            <div className="text-blueprint-cyan font-medium text-xs uppercase tracking-wider">Total Hosts</div>
            <div className="text-xl font-bold text-blueprint-white bp-mono">{x.totalHosts}</div>
          </div>
          <div className="bp-stat-card p-3">
            <div className="text-blueprint-cyan font-medium text-xs tracking-wider">TOTAL pCPUs</div>
            <div className="text-xl font-bold text-blueprint-white bp-mono">{x.totalCpu}</div>
          </div>
          <div className="bp-stat-card p-3">
            <div className="text-blueprint-cyan font-medium text-xs uppercase tracking-wider">Total RAM</div>
            <div className="text-xl font-bold text-blueprint-white bp-mono">{x.totalRamTB} TB</div>
          </div>
        </div>
      </div>
    </div>
  );
}
const $t = [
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
const os = $t.map((s) => s.mask);
const Re = [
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
const ot = Re.map((s) => s.mask);
const ct = [1, 2, 3, 4, 5, 6];
const dt = [1, 2, 3, 4, 5, 6, 8];
const pt = [2, 3, 4, 5, 6, 8, 10];
const xt = [2, 4, 8, 16, 32];
const Fe = [
  {
    key: "vCenterServer",
    name: "vCenter Server",
    description: "vSphere management for workload domain",
    icon: Be,
    isClustered: false,
    isRequired: true,
  },
  {
    key: "nsxManager",
    name: "NSX Manager Cluster",
    description: "NSX-T management plane",
    icon: Zt,
    isClustered: true,
    nodeCount: 3,
    hasVIP: true,
    isRequired: true,
  },
  {
    key: "nsxEdge",
    name: "NSX Edge Nodes",
    description: "NSX-T data plane",
    icon: _e,
    isClustered: false,
    isArray: true,
    isRequired: true,
  },
  {
    key: "aviLoadBalancer",
    name: "AVI Load Balancer",
    description: "Application load balancing (optional)",
    icon: At,
    isClustered: true,
    nodeCount: 3,
    hasVIP: true,
    isRequired: false,
  },
  {
    key: "securityServicesPlatform",
    name: "Security Services Platform",
    description: "Distributed security services (optional)",
    icon: _e,
    isClustered: false,
    isRequired: false,
  },
];
const cs = "255.255.255.0";
function _Component0({
  applianceIPs: s,
  onUpdate: f,
  networkGateway: m = "",
  networkSubnetMask: p = cs,
  domainName: G = "workload",
  dnsDomain: h,
  vmRequirements: g,
  onUpdateVMRequirements: b,
  aviSeConfig: A,
  onUpdateAviSeConfig: d,
  managementSubnet: q,
  applianceSubnet: ne,
  managementApplianceIPs: pe,
  occupiedIPs: ae = new Set(),
}) {
  var he;
  var oe;
  var ce;
  const te = (h == null ? undefined : h.trim()) || kt;
  const xe = T((o) => o.design.version);
  const ue = Et(xe ?? "");
  const y = ue && (he = g == null ? undefined : g.nsxManagers) != null && !!he.sharedWithManagement;
  const [D, X] = I.useState(new Set(["vCenterServer", "nsxManager"]));
  const U = ne || q;
  const me = I.useCallback(() => {
    var N;
    const o = U ? es(U) : null;
    if (!o) {
      return;
    }
    const l = `${o.baseOctets}.1`;
    const x = p;
    let j = 19;
    if (pe) {
      const M = ((u) => {
        var i;
        const k = [];
        const R = (E) => {
          if (!E) {
            return;
          }
          const z = E.split(".");
          if (z.length === 4) {
            k.push(parseInt(z[3], 10));
          }
        };
        const W = u.sddcManager;
        R(W == null ? undefined : W.ipAddress);
        const ee = u.vCenterServer;
        R(ee == null ? undefined : ee.ipAddress);
        const V = u.securityServicesPlatform;
        R(V == null ? undefined : V.ipAddress);
        for (const E of ["nsxManager", "vcfOperations", "vcfAutomation", "identityBroker", "aviLoadBalancer"]) {
          const z = u[E];
          if (z != null && z.vip) {
            R(z.vip);
          }
          if ((i = z == null ? undefined : z.nodes) != null) {
            i.forEach((n) => R(n.ipAddress));
          }
        }
        if (u.nsxEdge && Array.isArray(u.nsxEdge)) {
          u.nsxEdge.forEach((E) => R(E.ipAddress));
        }
        return k;
      })(pe);
      if (M.length > 0) {
        j = Math.max(...M);
      }
    }
    let a = j + 1;
    const C = () => {
      while (a <= 254 && ae.has(`${o.baseOctets}.${a}`)) {
        a++;
      }
      return a;
    };
    const B = (c) => {
      C();
      const M = `${o.baseOctets}.${a}`;
      a++;
      return {
        hostname: c,
        ipAddress: M,
        subnetMask: x,
        gateway: l,
      };
    };
    const O = (c, M) => {
      const u = `${o.baseOctets}.${a}`;
      a++;
      const k = Array.from(
        {
          length: M,
        },
        (R, W) => B(`${c}${String(W + 1).padStart(2, "0")}.${te}`),
      );
      return {
        vip: u,
        nodes: k,
      };
    };
    const Y = ((N = s == null ? undefined : s.nsxEdge) == null ? undefined : N.length) || 2;
    const r = {
      vCenterServer: B(`${G}-vcenter.${te}`),
      nsxManager: O(`${G}-nsx-mgr`, 3),
      nsxEdge: Array.from(
        {
          length: Y,
        },
        (c, M) => B(`${G}-nsx-edge-${String(M + 1).padStart(2, "0")}.${te}`),
      ),
    };
    f(r);
  }, [U, p, f, G, te, (oe = s == null ? undefined : s.nsxEdge) == null ? undefined : oe.length, pe, ae]);
  const se = I.useRef(U);
  I.useEffect(() => {
    var o;
    var l;
    if (
      se.current !== U &&
      U &&
      (((o = s == null ? undefined : s.vCenterServer) != null && o.ipAddress) ||
        ((l = s == null ? undefined : s.nsxManager) != null && l.vip))
    ) {
      me();
    }
    se.current = U;
  }, [
    U,
    (ce = s == null ? undefined : s.vCenterServer) == null ? undefined : ce.ipAddress,
    s == null ? undefined : s.nsxManager,
    me,
  ]);
  const F = (o) => {
    X((l) => {
      const x = new Set(l);
      if (x.has(o)) {
        x.delete(o);
      } else {
        x.add(o);
      }
      return x;
    });
  };
  const $ = I.useCallback(
    (o, l, x) => {
      const j = s == null ? undefined : s[o];
      const a = {
        [o]: {
          hostname: (j == null ? undefined : j.hostname) || "",
          ipAddress: (j == null ? undefined : j.ipAddress) || "",
          subnetMask: (j == null ? undefined : j.subnetMask) || p,
          gateway: (j == null ? undefined : j.gateway) || m,
          [l]: x,
        },
      };
      f(a);
    },
    [s, f, m, p],
  );
  const _ = I.useCallback(
    (o, l, x, j) => {
      var Y;
      var r;
      const a = s == null ? undefined : s[o];
      const C = Fe.find((N) => N.key === o);
      let B = (C == null ? undefined : C.nodeCount) || 3;
      if (o === "aviLoadBalancer" && (Y = g == null ? undefined : g.aviLoadBalancer) != null && Y.instanceCount) {
        B = g.aviLoadBalancer.instanceCount;
      } else if (
        o === "securityServicesPlatform" &&
        (r = g == null ? undefined : g.securityServicesPlatform) != null &&
        r.instanceCount
      ) {
        B = g.securityServicesPlatform.instanceCount;
      }
      const O =
        (a == null ? undefined : a.nodes) ||
        Array.from(
          {
            length: B,
          },
          () => ({
            hostname: "",
            ipAddress: "",
            subnetMask: p,
            gateway: m,
          }),
        );
      if (l === "vip") {
        const N = {
          [o]: {
            ...a,
            vip: x === "ipAddress" ? j : (a == null ? undefined : a.vip) || "",
            vipHostname: x === "hostname" ? j : (a == null ? undefined : a.vipHostname) || "",
            nodes: O,
          },
        };
        f(N);
      } else {
        const N = O.map((M, u) => {
          if (u !== l) {
            return M;
          }
          const k = {
            ...M,
            [x]: j,
          };
          if (x === "ipAddress" && j && Ze(j)) {
            const R = Ye(j);
            const W = M.gateway || "";
            if (R && (!W || W === m)) {
              k.gateway = R;
            }
          }
          return k;
        });
        if (l === 0 && j) {
          if (x === "hostname") {
            const M = j.match(/^(.+?)(\d+)(\..*)?$/);
            if (M) {
              const [, u, k, R = ""] = M;
              const W = parseInt(k, 10);
              const ee = k.length;
              for (let V = 1; V < N.length; V++) {
                if (!N[V].hostname) {
                  N[V] = {
                    ...N[V],
                    hostname: `${u}${String(W + V).padStart(ee, "0")}${R}`,
                  };
                }
              }
            }
          }
          if (x === "ipAddress" && Ze(j)) {
            const M = j.split(".");
            const u = parseInt(M[3], 10);
            for (let k = 1; k < N.length; k++) {
              if (!N[k].ipAddress && u + k <= 254) {
                const R = `${M[0]}.${M[1]}.${M[2]}.${u + k}`;
                N[k] = {
                  ...N[k],
                  ipAddress: R,
                };
                const W = Ye(R);
                if (W && (!N[k].gateway || N[k].gateway === m)) {
                  N[k] = {
                    ...N[k],
                    gateway: W,
                  };
                }
              }
            }
          }
        }
        const c = {
          [o]: {
            vip: (a == null ? undefined : a.vip) || "",
            vipHostname: (a == null ? undefined : a.vipHostname) || "",
            nodes: N,
          },
        };
        f(c);
      }
    },
    [s, f, m, p, g],
  );
  const Z = I.useCallback(
    (o, l, x) => {
      const a = (
        (s == null ? undefined : s.nsxEdge) || [
          {
            hostname: "",
            ipAddress: "",
            subnetMask: p,
            gateway: m,
          },
          {
            hostname: "",
            ipAddress: "",
            subnetMask: p,
            gateway: m,
          },
        ]
      ).map((C, B) =>
        B === o
          ? {
              ...C,
              [l]: x,
            }
          : C,
      );
      f({
        nsxEdge: a,
      });
    },
    [s, f, m, p],
  );
  const ie = I.useCallback(() => {
    const o = (s == null ? undefined : s.nsxEdge) || [];
    f({
      nsxEdge: [
        ...o,
        {
          hostname: "",
          ipAddress: "",
          subnetMask: p,
          gateway: m,
        },
      ],
    });
  }, [s, f, m, p]);
  const ge = I.useCallback(
    (o) => {
      const l = (s == null ? undefined : s.nsxEdge) || [];
      if (!(l.length <= 2)) {
        f({
          nsxEdge: l.filter((x, j) => j !== o),
        });
      }
    },
    [s, f],
  );
  const fe = (o) => {
    var a;
    var C;
    var B;
    var O;
    var Y;
    var r;
    var N;
    const l = s == null ? undefined : s[o.key];
    const x = D.has(o.key);
    const _Component6 = o.icon;
    return (
      <div className="border border-blueprint-border rounded-lg overflow-hidden" key={o.key}>
        <div
          className="flex items-center justify-between p-3 bg-blueprint-bg-hover cursor-pointer"
          onClick={() => F(o.key)}
        >
          <div className="flex items-center gap-3">
            <_Component6 size={18} className="text-blueprint-amber" />
            <div>
              <span className="font-medium text-blueprint-white">{o.name}</span>
              <span className="text-xs text-blueprint-text-dim ml-2">{o.description}</span>
            </div>
            {o.isRequired && (
              <span className="text-xs bg-red-500/20 text-red-400 px-1.5 py-0.5 rounded-sm border border-red-500/30">
                Required
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            {(l == null ? undefined : l.ipAddress) && (
              <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded-sm border border-green-500/30">
                {l.ipAddress}
              </span>
            )}
            {x ? (
              <_Component3 size={18} className="text-blueprint-text-dim" />
            ) : (
              <Ne size={18} className="text-blueprint-text-dim" />
            )}
          </div>
        </div>
        {x && (
          <div className="p-4 bg-blueprint-bg-card">
            {o.key === "vCenterServer" && g && b && (
              <div className="flex items-center gap-3 mb-3 pb-3 border-b border-blueprint-border">
                <label className="text-sm font-medium text-blueprint-text-secondary">Form Factor:</label>
                <select
                  value={((a = g.vCenterServer) == null ? undefined : a.formFactor) || "medium"}
                  onChange={(c) => {
                    const M = c.target.value;
                    const u = It(g.vCenterServer, M);
                    b({
                      vCenterServer: u,
                    });
                  }}
                  className="bp-input px-3 py-1.5 text-sm"
                >
                  {Object.keys(Te).map((c) => (
                    <option value={c} key={c}>
                      {c.charAt(0).toUpperCase() + c.slice(1).replace("-", " ")}
                    </option>
                  ))}
                </select>
                <span className="text-xs text-blueprint-text-dim">
                  {(B = Te[((C = g.vCenterServer) == null ? undefined : C.formFactor) || "medium"]) == null
                    ? undefined
                    : B.vcpu}{" "}
                  vCPU,{" "}
                  {(Y = Te[((O = g.vCenterServer) == null ? undefined : O.formFactor) || "medium"]) == null
                    ? undefined
                    : Y.memoryGB}{" "}
                  GB RAM,{" "}
                  {(N = Te[((r = g.vCenterServer) == null ? undefined : r.formFactor) || "medium"]) == null
                    ? undefined
                    : N.storageGB}{" "}
                  GB Storage
                </span>
              </div>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">Hostname (FQDN)</label>
                <input
                  type="text"
                  value={(l == null ? undefined : l.hostname) || ""}
                  onChange={(c) => $(o.key, "hostname", c.target.value)}
                  placeholder={`${G}-${o.key.toLowerCase()}.${te}`}
                  className="bp-input w-full text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">IP Address</label>
                <input
                  type="text"
                  value={(l == null ? undefined : l.ipAddress) || ""}
                  onChange={(c) => $(o.key, "ipAddress", c.target.value)}
                  placeholder="10.0.200.10"
                  className="bp-input w-full text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">Subnet Mask</label>
                <select
                  value={(l == null ? undefined : l.subnetMask) || p}
                  onChange={(c) => $(o.key, "subnetMask", c.target.value)}
                  className="bp-input w-full text-sm"
                >
                  {((l == null ? undefined : l.subnetMask) || p) &&
                    !os.includes((l == null ? undefined : l.subnetMask) || p) && (
                      <option value={(l == null ? undefined : l.subnetMask) || p}>
                        {(l == null ? undefined : l.subnetMask) || p} (imported)
                      </option>
                    )}
                  {$t.map(({ mask: c, label: M }) => (
                    <option value={c} key={c}>
                      {M}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">Gateway</label>
                <input
                  type="text"
                  value={(l == null ? undefined : l.gateway) || m}
                  onChange={(c) => $(o.key, "gateway", c.target.value)}
                  placeholder="10.0.200.1"
                  className="bp-input w-full text-sm"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    );
  };
  const ye = (o) => {
    var l;
    var x;
    if (g) {
      if (o.key === "aviLoadBalancer") {
        return ((l = g.aviLoadBalancer) == null ? undefined : l.instanceCount) ?? o.nodeCount ?? 3;
      } else if (o.key === "securityServicesPlatform") {
        return ((x = g.securityServicesPlatform) == null ? undefined : x.instanceCount) ?? o.nodeCount ?? 1;
      } else {
        return o.nodeCount || 3;
      }
    } else {
      return o.nodeCount || 3;
    }
  };
  const Se = (o, l) => {
    if (b) {
      if (o === "aviLoadBalancer") {
        const x = g == null ? undefined : g.aviLoadBalancer;
        b({
          aviLoadBalancer: {
            enabled: (x == null ? undefined : x.enabled) ?? true,
            formFactor: (x == null ? undefined : x.formFactor) ?? "medium",
            vcpu: (x == null ? undefined : x.vcpu) ?? 8,
            memoryGB: (x == null ? undefined : x.memoryGB) ?? 24,
            storageGB: (x == null ? undefined : x.storageGB) ?? 128,
            instanceCount: l,
          },
        });
      } else if (o === "securityServicesPlatform") {
        const x = g == null ? undefined : g.securityServicesPlatform;
        b({
          securityServicesPlatform: {
            enabled: (x == null ? undefined : x.enabled) ?? true,
            formFactor: (x == null ? undefined : x.formFactor) ?? "medium",
            vcpu: (x == null ? undefined : x.vcpu) ?? 4,
            memoryGB: (x == null ? undefined : x.memoryGB) ?? 8,
            storageGB: (x == null ? undefined : x.storageGB) ?? 64,
            instanceCount: l,
          },
        });
      }
    }
  };
  const be = (o) => {
    var B;
    var O;
    var Y;
    var r;
    var N;
    var c;
    var M;
    const l = s == null ? undefined : s[o.key];
    const x = D.has(o.key);
    const _Component7 = o.icon;
    const a = ye(o);
    const C = !o.isRequired && b;
    return (
      <div className="border border-blueprint-border rounded-lg overflow-hidden" key={o.key}>
        <div
          className="flex items-center justify-between p-3 bg-blueprint-bg-hover cursor-pointer"
          onClick={() => F(o.key)}
        >
          <div className="flex items-center gap-3">
            <_Component7 size={18} className="text-blueprint-amber" />
            <div>
              <span className="font-medium text-blueprint-white">{o.name}</span>
              <span className="text-xs text-blueprint-text-dim ml-2">{o.description}</span>
              <span className="text-xs text-blueprint-amber ml-2">
                ({a} node{a !== 1 ? "s" : ""})
              </span>
            </div>
            {o.isRequired ? (
              <span className="text-xs bg-red-500/20 text-red-400 px-1.5 py-0.5 rounded-sm border border-red-500/30">
                Required
              </span>
            ) : (
              <span className="text-xs bg-blueprint-amber/20 text-blueprint-amber px-1.5 py-0.5 rounded-sm border border-blueprint-amber/30">
                Optional
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            {((l == null ? undefined : l.vip) || (l == null ? undefined : l.vipHostname)) && (
              <span className="text-xs bg-purple-500/20 text-purple-400 px-2 py-1 rounded-sm border border-purple-500/30">
                VIP: {l.vipHostname ? `${l.vipHostname} (${l.vip || "—"})` : l.vip}
              </span>
            )}
            {x ? (
              <_Component3 size={18} className="text-blueprint-text-dim" />
            ) : (
              <Ne size={18} className="text-blueprint-text-dim" />
            )}
          </div>
        </div>
        {x && (
          <div className="p-4 bg-blueprint-bg-card space-y-4">
            {o.key === "nsxManager" && ue && g && b && (
              <label className="flex items-start gap-3 pb-3 border-b border-blueprint-border cursor-pointer">
                <input
                  type="checkbox"
                  className="mt-0.5"
                  checked={y}
                  onChange={(u) =>
                    b({
                      nsxManagers: {
                        ...g.nsxManagers,
                        sharedWithManagement: u.target.checked,
                      },
                    })
                  }
                />
                <span className="text-sm text-blueprint-text-secondary">
                  Use the management domain's NSX Manager (VCF 9.1)
                  <span className="block text-xs text-blueprint-text-dim">
                    No NSX Manager VMs are deployed or sized for this workload domain. A Medium management NSX cluster
                    supports 2 vCenters in total; Large supports 16.
                  </span>
                </span>
              </label>
            )}
            {o.key === "nsxManager" && !y && g && b && (
              <div className="flex items-center gap-3 pb-3 border-b border-blueprint-border">
                <label className="text-sm font-medium text-blueprint-text-secondary">Form Factor:</label>
                <select
                  value={((B = g.nsxManagers) == null ? undefined : B.formFactor) || "medium"}
                  onChange={(u) => {
                    const k = u.target.value;
                    const R = Wt(g.nsxManagers, k);
                    b({
                      nsxManagers: R,
                    });
                  }}
                  className="bp-input px-3 py-1.5 text-sm"
                >
                  {Object.keys(De).map((u) => (
                    <option value={u} key={u}>
                      {u.charAt(0).toUpperCase() + u.slice(1)}
                    </option>
                  ))}
                </select>
                <span className="text-xs text-blueprint-text-dim">
                  {(Y = De[((O = g.nsxManagers) == null ? undefined : O.formFactor) || "medium"]) == null
                    ? undefined
                    : Y.vcpu}{" "}
                  vCPU,{" "}
                  {(N = De[((r = g.nsxManagers) == null ? undefined : r.formFactor) || "medium"]) == null
                    ? undefined
                    : N.memoryGB}{" "}
                  GB RAM,{" "}
                  {(M = De[((c = g.nsxManagers) == null ? undefined : c.formFactor) || "medium"]) == null
                    ? undefined
                    : M.storageGB}{" "}
                  GB Storage
                </span>
              </div>
            )}
            {C && (
              <div className="pb-3 border-b border-blueprint-border">
                <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                  Number of Appliances
                </label>
                <select
                  value={a}
                  onChange={(u) => Se(o.key, parseInt(u.target.value, 10))}
                  onClick={(u) => u.stopPropagation()}
                  className="bp-input w-32 text-sm"
                >
                  {Number.isFinite(a) && !ct.includes(a) && <option value={a}>{a} (imported)</option>}
                  {ct.map((u) => (
                    <option value={u} key={u}>
                      {u}
                    </option>
                  ))}
                </select>
              </div>
            )}
            {o.hasVIP && (
              <div className="pb-3 border-b border-blueprint-border">
                <label className="block text-xs font-medium text-purple-400 mb-2">Cluster VIP (Virtual IP)</label>
                <div className="flex gap-3">
                  <div>
                    <label className="block text-xs text-blueprint-text-dim mb-1">Hostname</label>
                    <input
                      type="text"
                      value={(l == null ? undefined : l.vipHostname) || ""}
                      onChange={(u) => _(o.key, "vip", "hostname", u.target.value)}
                      placeholder={`${o.key.toLowerCase()}-vip.${G}`}
                      className="bp-input w-64 text-sm border-purple-500/30! focus:ring-purple-500! focus:border-purple-500!"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-blueprint-text-dim mb-1">IP Address</label>
                    <input
                      type="text"
                      value={(l == null ? undefined : l.vip) || ""}
                      onChange={(u) => _(o.key, "vip", "ipAddress", u.target.value)}
                      placeholder="10.0.200.50"
                      className="bp-input w-48 text-sm border-purple-500/30! focus:ring-purple-500! focus:border-purple-500!"
                    />
                  </div>
                </div>
              </div>
            )}
            {Array.from(
              {
                length: a,
              },
              (u, k) => {
                var R;
                var W;
                var ee;
                var V;
                var i;
                var E;
                var z;
                var n;
                var t;
                var w;
                var v;
                var K;
                var S;
                var ve;
                var H;
                var re;
                return (
                  <div className="grid grid-cols-1 md:grid-cols-5 gap-3 items-end" key={k}>
                    <div className="md:col-span-1">
                      <span className="text-sm font-medium text-blueprint-text-secondary">Node {k + 1}</span>
                    </div>
                    <div>
                      <label className="block text-xs text-blueprint-text-dim mb-1">Hostname</label>
                      <input
                        type="text"
                        value={
                          ((W = (R = l == null ? undefined : l.nodes) == null ? undefined : R[k]) == null
                            ? undefined
                            : W.hostname) || ""
                        }
                        onChange={(Q) => _(o.key, k, "hostname", Q.target.value)}
                        placeholder={`${G}-${o.key.toLowerCase()}-${k + 1}.${te}`}
                        className="bp-input w-full text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-blueprint-text-dim mb-1">IP Address</label>
                      <input
                        type="text"
                        value={
                          ((V = (ee = l == null ? undefined : l.nodes) == null ? undefined : ee[k]) == null
                            ? undefined
                            : V.ipAddress) || ""
                        }
                        onChange={(Q) => _(o.key, k, "ipAddress", Q.target.value)}
                        placeholder={`10.0.200.${51 + k}`}
                        className="bp-input w-full text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-blueprint-text-dim mb-1">Subnet</label>
                      <select
                        value={
                          ((E = (i = l == null ? undefined : l.nodes) == null ? undefined : i[k]) == null
                            ? undefined
                            : E.subnetMask) || p
                        }
                        onChange={(Q) => _(o.key, k, "subnetMask", Q.target.value)}
                        className="bp-input w-full text-sm"
                      >
                        {(((n = (z = l == null ? undefined : l.nodes) == null ? undefined : z[k]) == null
                          ? undefined
                          : n.subnetMask) ||
                          p) &&
                          !ot.includes(
                            ((w = (t = l == null ? undefined : l.nodes) == null ? undefined : t[k]) == null
                              ? undefined
                              : w.subnetMask) || p,
                          ) && (
                            <option
                              value={
                                ((K = (v = l == null ? undefined : l.nodes) == null ? undefined : v[k]) == null
                                  ? undefined
                                  : K.subnetMask) || p
                              }
                            >
                              {((ve = (S = l == null ? undefined : l.nodes) == null ? undefined : S[k]) == null
                                ? undefined
                                : ve.subnetMask) || p}{" "}
                              (imported)
                            </option>
                          )}
                        {Re.map(({ mask: Q, label: de }) => (
                          <option value={Q} key={Q}>
                            {de}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs text-blueprint-text-dim mb-1">Gateway</label>
                      <input
                        type="text"
                        value={
                          ((re = (H = l == null ? undefined : l.nodes) == null ? undefined : H[k]) == null
                            ? undefined
                            : re.gateway) || m
                        }
                        onChange={(Q) => _(o.key, k, "gateway", Q.target.value)}
                        placeholder="10.0.200.1"
                        className="bp-input w-full text-sm"
                      />
                    </div>
                  </div>
                );
              },
            )}
          </div>
        )}
      </div>
    );
  };
  const je = () => {
    const o = (s == null ? undefined : s.nsxEdge) || [
      {
        hostname: "",
        ipAddress: "",
        subnetMask: p,
        gateway: m,
      },
      {
        hostname: "",
        ipAddress: "",
        subnetMask: p,
        gateway: m,
      },
    ];
    const l = D.has("nsxEdge");
    return (
      <div className="border border-blueprint-border rounded-lg overflow-hidden">
        <div
          className="flex items-center justify-between p-3 bg-blueprint-bg-hover cursor-pointer"
          onClick={() => F("nsxEdge")}
        >
          <div className="flex items-center gap-3">
            <_e size={18} className="text-blueprint-amber" />
            <div>
              <span className="font-medium text-blueprint-white">NSX Edge Nodes</span>
              <span className="text-xs text-blueprint-text-dim ml-2">NSX-T data plane</span>
              <span className="text-xs text-blueprint-amber ml-2">({o.length} nodes)</span>
            </div>
            <span className="text-xs bg-red-500/20 text-red-400 px-1.5 py-0.5 rounded-sm border border-red-500/30">
              Required
            </span>
          </div>
          <div className="flex items-center gap-2">
            {o.filter((x) => x.ipAddress).length > 0 && (
              <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded-sm border border-green-500/30">
                {o.filter((x) => x.ipAddress).length} configured
              </span>
            )}
            {l ? (
              <_Component3 size={18} className="text-blueprint-text-dim" />
            ) : (
              <Ne size={18} className="text-blueprint-text-dim" />
            )}
          </div>
        </div>
        {l && (
          <div className="p-4 bg-blueprint-bg-card space-y-3">
            {o.map((x, j) => (
              <div className="grid grid-cols-1 md:grid-cols-6 gap-3 items-end" key={j}>
                <div className="md:col-span-1 flex items-center gap-2">
                  <span className="text-sm font-medium text-blueprint-text-secondary">Edge {j + 1}</span>
                  {o.length > 2 && (
                    <button onClick={() => ge(j)} className="text-xs text-red-400 hover:text-red-300">
                      Remove
                    </button>
                  )}
                </div>
                <div>
                  <label className="block text-xs text-blueprint-text-dim mb-1">Hostname</label>
                  <input
                    type="text"
                    value={x.hostname}
                    onChange={(a) => Z(j, "hostname", a.target.value)}
                    placeholder={`${G}-nsx-edge-${j + 1}.${te}`}
                    className="bp-input w-full text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-blueprint-text-dim mb-1">IP Address</label>
                  <input
                    type="text"
                    value={x.ipAddress}
                    onChange={(a) => Z(j, "ipAddress", a.target.value)}
                    placeholder={`10.0.200.${60 + j}`}
                    className="bp-input w-full text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-blueprint-text-dim mb-1">Subnet</label>
                  <select
                    value={x.subnetMask}
                    onChange={(a) => Z(j, "subnetMask", a.target.value)}
                    className="bp-input w-full text-sm"
                  >
                    {x.subnetMask && !ot.includes(x.subnetMask) && (
                      <option value={x.subnetMask}>{x.subnetMask} (imported)</option>
                    )}
                    {Re.map(({ mask: a, label: C }) => (
                      <option value={a} key={a}>
                        {C}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-blueprint-text-dim mb-1">Gateway</label>
                  <input
                    type="text"
                    value={x.gateway}
                    onChange={(a) => Z(j, "gateway", a.target.value)}
                    placeholder="10.0.200.1"
                    className="bp-input w-full text-sm"
                  />
                </div>
              </div>
            ))}
            <button onClick={ie} className="text-sm text-blueprint-amber hover:text-blueprint-amber/80">
              + Add Edge Node
            </button>
          </div>
        )}
      </div>
    );
  };
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-blueprint-white">Appliance IP Configuration</h3>
        <div className="flex items-center gap-3">
          {U && (
            <button
              onClick={me}
              className="flex items-center gap-2 px-3 py-1.5 text-sm bg-blueprint-amber/10 text-blueprint-amber border border-blueprint-amber/30 rounded-lg hover:bg-blueprint-amber/20 transition-colors"
              title="Auto-generate sequential IPs for all required appliances (offset past management domain)"
            >
              <Oe size={14} />
              Auto-fill All IPs
            </button>
          )}
          <span className="text-xs text-blueprint-text-dim">
            Configure network settings for workload domain appliances
          </span>
        </div>
      </div>
      <div className="space-y-3">
        <h4 className="text-sm font-medium text-blueprint-text-secondary">Required Appliances</h4>
        {Fe.filter((o) => o.isRequired && !o.isArray && !o.isClustered).map((o) => fe(o))}
        {Fe.filter((o) => o.isRequired && o.isClustered).map((o) => be(o))}
        {je()}
      </div>
      <div className="space-y-3 pt-4 border-t border-blueprint-border">
        <h4 className="text-sm font-medium text-blueprint-text-secondary">Optional Appliances</h4>
        {Fe.filter((o) => !o.isRequired).map((o) => (o.isClustered ? be(o) : fe(o)))}
        {d &&
          (() => {
            const l = {
              ...{
                enabled: false,
                seGroups: 1,
                sesPerGroup: 2,
                vcpusPerSe: 4,
              },
              ...A,
            };
            const x = l.enabled ? l.seGroups * l.sesPerGroup : 0;
            const j = D.has("aviServiceEngine");
            return (
              <div className="border border-blueprint-border rounded-lg overflow-hidden" key="aviServiceEngine">
                <div
                  className="flex items-center justify-between p-3 bg-blueprint-bg-hover cursor-pointer"
                  onClick={() => F("aviServiceEngine")}
                >
                  <div className="flex items-center gap-3">
                    <At size={18} className="text-blueprint-amber" />
                    <div>
                      <span className="font-medium text-blueprint-white">Avi Service Engine</span>
                      <span className="text-xs text-blueprint-text-dim ml-2">
                        Data plane for load balancing traffic
                      </span>
                      {l.enabled && (
                        <span className="text-xs text-blueprint-amber ml-2">
                          ({x} SE{x !== 1 ? "s" : ""})
                        </span>
                      )}
                    </div>
                    <span className="text-xs bg-blueprint-amber/20 text-blueprint-amber px-1.5 py-0.5 rounded-sm border border-blueprint-amber/30">
                      Optional
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-xs px-2 py-0.5 rounded-sm border ${l.enabled ? "bg-blueprint-cyan/20 text-blueprint-cyan border-blueprint-cyan/30" : "bg-blueprint-bg text-blueprint-text-dim border-blueprint-border"}`}
                    >
                      {l.enabled ? "Enabled" : "Disabled"}
                    </span>
                    {j ? (
                      <_Component3 size={18} className="text-blueprint-text-dim" />
                    ) : (
                      <Ne size={18} className="text-blueprint-text-dim" />
                    )}
                  </div>
                </div>
                {j && (
                  <div className="p-4 bg-blueprint-bg-card space-y-3">
                    <div className="flex items-center gap-3 pb-3 border-b border-blueprint-border">
                      <label className="text-xs font-medium text-blueprint-text-secondary">
                        Enable Avi Service Engines
                      </label>
                      <button
                        onClick={(a) => {
                          a.stopPropagation();
                          d({
                            ...l,
                            enabled: !l.enabled,
                          });
                        }}
                        className={`px-3 py-1 rounded-sm text-xs border transition-colors ${l.enabled ? "bg-blueprint-cyan/20 text-blueprint-cyan border-blueprint-cyan/30 hover:bg-blueprint-cyan/30" : "bg-blueprint-bg text-blueprint-text-dim border-blueprint-border hover:border-blueprint-amber/50"}`}
                      >
                        {l.enabled ? "Enabled" : "Enable"}
                      </button>
                      <span className="text-xs text-blueprint-text-dim">
                        Controllers are free — SEs are licensed at 1 SU/vCPU
                      </span>
                    </div>
                    {l.enabled && (
                      <div className="grid grid-cols-3 gap-3">
                        <div>
                          <label className="block text-xs text-blueprint-text-dim mb-1">SE Groups</label>
                          <select
                            value={l.seGroups}
                            onChange={(a) => {
                              a.stopPropagation();
                              d({
                                ...l,
                                seGroups: Number(a.target.value),
                              });
                            }}
                            className="bp-input w-full text-sm"
                          >
                            {Number.isFinite(l.seGroups) && !dt.includes(l.seGroups) && (
                              <option value={l.seGroups}>{l.seGroups} (imported)</option>
                            )}
                            {dt.map((a) => (
                              <option value={a} key={a}>
                                {a}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs text-blueprint-text-dim mb-1">SEs per Group</label>
                          <select
                            value={l.sesPerGroup}
                            onChange={(a) => {
                              a.stopPropagation();
                              d({
                                ...l,
                                sesPerGroup: Number(a.target.value),
                              });
                            }}
                            className="bp-input w-full text-sm"
                          >
                            {Number.isFinite(l.sesPerGroup) && !pt.includes(l.sesPerGroup) && (
                              <option value={l.sesPerGroup}>{l.sesPerGroup} (imported)</option>
                            )}
                            {pt.map((a) => (
                              <option value={a} key={a}>
                                {a}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs text-blueprint-text-dim mb-1">vCPU per SE</label>
                          <select
                            value={l.vcpusPerSe}
                            onChange={(a) => {
                              a.stopPropagation();
                              d({
                                ...l,
                                vcpusPerSe: Number(a.target.value),
                              });
                            }}
                            className="bp-input w-full text-sm"
                          >
                            {Number.isFinite(l.vcpusPerSe) && !xt.includes(l.vcpusPerSe) && (
                              <option value={l.vcpusPerSe}>{l.vcpusPerSe} (imported)</option>
                            )}
                            {xt.map((a) => (
                              <option value={a} key={a}>
                                {a}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    )}
                    {l.enabled && (
                      <div className="flex items-center gap-4 bg-blueprint-bg-hover/50 rounded-sm px-3 py-2 text-xs text-blueprint-text-dim">
                        <span>
                          Total SEs: <span className="text-blueprint-white bp-mono font-medium">{x}</span>
                        </span>
                        <span>
                          Service Units:{" "}
                          <span className="text-blueprint-cyan bp-mono font-medium">
                            {l.seGroups * l.sesPerGroup * l.vcpusPerSe} SU
                          </span>
                        </span>
                        <span className="italic">~$3,800/SU/yr list • synced to Licensing page</span>
                      </div>
                    )}
                  </div>
                )}
              </div>
            );
          })()}
      </div>
    </div>
  );
}
const ut = [
  {
    value: "best-effort-xsmall",
    label: "Best Effort XSmall",
    specs: "2 vCPU, 2 GB",
    guaranteed: false,
  },
  {
    value: "best-effort-small",
    label: "Best Effort Small",
    specs: "2 vCPU, 4 GB",
    guaranteed: false,
  },
  {
    value: "best-effort-medium",
    label: "Best Effort Medium",
    specs: "2 vCPU, 8 GB",
    guaranteed: false,
  },
  {
    value: "best-effort-large",
    label: "Best Effort Large",
    specs: "4 vCPU, 16 GB",
    guaranteed: false,
  },
  {
    value: "best-effort-xlarge",
    label: "Best Effort XLarge",
    specs: "4 vCPU, 32 GB",
    guaranteed: false,
  },
  {
    value: "best-effort-2xlarge",
    label: "Best Effort 2XLarge",
    specs: "8 vCPU, 64 GB",
    guaranteed: false,
  },
  {
    value: "guaranteed-xsmall",
    label: "Guaranteed XSmall",
    specs: "2 vCPU, 2 GB",
    guaranteed: true,
  },
  {
    value: "guaranteed-small",
    label: "Guaranteed Small",
    specs: "2 vCPU, 4 GB",
    guaranteed: true,
  },
  {
    value: "guaranteed-medium",
    label: "Guaranteed Medium",
    specs: "2 vCPU, 8 GB",
    guaranteed: true,
  },
  {
    value: "guaranteed-large",
    label: "Guaranteed Large",
    specs: "4 vCPU, 16 GB",
    guaranteed: true,
  },
  {
    value: "guaranteed-xlarge",
    label: "Guaranteed XLarge",
    specs: "4 vCPU, 32 GB",
    guaranteed: true,
  },
  {
    value: "guaranteed-2xlarge",
    label: "Guaranteed 2XLarge",
    specs: "8 vCPU, 64 GB",
    guaranteed: true,
  },
];
function _Component5({ cluster: s, domainClusterCount: f, availabilityZones: m, onUpdate: p, onAddCluster: G }) {
  var ue;
  const h = s.supervisorCluster;
  const g = T((y) => y.design.version);
  const b = Et(g);
  const A = ((h == null ? undefined : h.enabledRuntimes) ?? []).includes("container-service");
  const [d, q] = I.useState(false);
  const [ne, pe] = I.useState(0);
  const [ae, te] = I.useState(null);
  const xe = I.useRef(null);
  I.useEffect(() => {
    function y(D) {
      if (xe.current && !xe.current.contains(D.target)) {
        te(null);
      }
    }
    if (ae) {
      document.addEventListener("mousedown", y);
    }
    return () => document.removeEventListener("mousedown", y);
  }, [ae]);
  return (
    <div className="mt-3 p-3 rounded-lg border border-purple-500/20 bg-purple-500/5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Yt size={16} className="text-purple-400" />
          <span className="text-xs font-semibold text-blueprint-white">vSphere Supervisor</span>
          {(h == null ? undefined : h.enabled) && (
            <span className="px-2 py-0.5 text-[10px] font-medium bg-purple-500/20 text-purple-300 rounded-full uppercase">
              {h.model === "high-availability" ? "HA" : "Simple"} ·{" "}
              {h.zoneConfiguration === "multi-zone" ? "Multi-Zone" : "Single-Zone"}
            </span>
          )}
        </div>
        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            className="sr-only peer"
            checked={(h == null ? undefined : h.enabled) || false}
            onChange={(y) => {
              if (y.target.checked) {
                p({
                  enabled: true,
                  model: "high-availability",
                  zoneConfiguration: "single-zone",
                  controlPlaneNodes: 3,
                  networkingStack: "nsx-vpc",
                  controlPlaneResources: {
                    size: "small",
                    ...Ke.small,
                  },
                  namespaces: [],
                  vmServiceEnabled: true,
                  supervisorServices: [],
                });
              } else {
                p({
                  enabled: false,
                });
              }
            }}
          />
          <div className="w-9 h-5 bg-blueprint-bg-hover peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-blueprint-text-dim after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-purple-500 peer-checked:after:bg-white" />
        </label>
      </div>
      {(h == null ? undefined : h.enabled) && (
        <div className="mt-3 space-y-3">
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">Deployment Model</label>
              <select
                value={h.model}
                onChange={(y) => {
                  const D = y.target.value;
                  p({
                    model: D,
                    controlPlaneNodes: D === "simple" ? 1 : 3,
                  });
                }}
                className="bp-input w-full text-sm"
              >
                <option value="simple">Simple (1 CP node)</option>
                <option value="high-availability">High Availability (3 CP nodes)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                Zone Configuration
                <span className="text-blueprint-amber ml-1" title="Cannot be changed after deployment">
                  ⚠ Immutable
                </span>
              </label>
              <select
                value={h.zoneConfiguration}
                onChange={(y) => {
                  const D = y.target.value;
                  p({
                    zoneConfiguration: D,
                  });
                  if (D === "multi-zone" && f < 3) {
                    const X = 3 - f;
                    pe(X);
                    q(true);
                  }
                }}
                className="bp-input w-full text-sm"
              >
                <option value="single-zone">Single Zone</option>
                <option value="multi-zone">Multi-Zone (3 clusters required)</option>
              </select>
            </div>
            <div>
              <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">Networking Stack</label>
              <select
                value={h.networkingStack}
                onChange={(y) =>
                  p({
                    networkingStack: y.target.value,
                  })
                }
                className="bp-input w-full text-sm"
              >
                <option value="nsx-vpc">NSX VPC (Recommended)</option>
                <option value="nsx-classic">NSX Classic (Segments)</option>
                <option value="vds">vSphere Distributed Switch</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">Control Plane Size</label>
              <select
                value={h.controlPlaneResources.size}
                onChange={(y) => {
                  const D = y.target.value;
                  p({
                    controlPlaneResources: {
                      size: D,
                      ...Ke[D],
                    },
                  });
                }}
                className="bp-input w-full text-sm"
              >
                <option value="tiny">Tiny (2 vCPU, 8 GB, 50 GB)</option>
                <option value="small">Small (4 vCPU, 16 GB, 100 GB)</option>
                <option value="medium">Medium (8 vCPU, 32 GB, 200 GB)</option>
                <option value="large">Large (16 vCPU, 64 GB, 400 GB)</option>
              </select>
            </div>
            <div className="flex items-end">
              <div className="text-xs text-blueprint-text-dim pb-2">
                <span className="text-blueprint-white font-medium">{h.controlPlaneNodes}</span> CP node
                {h.controlPlaneNodes > 1 ? "s" : ""} ·{" "}
                <span className="text-blueprint-white font-medium">
                  {h.controlPlaneResources.vcpuPerNode * h.controlPlaneNodes}
                </span>{" "}
                vCPU ·{" "}
                <span className="text-blueprint-white font-medium">
                  {h.controlPlaneResources.memoryGBPerNode * h.controlPlaneNodes}
                </span>{" "}
                GB RAM
              </div>
            </div>
            <div className="flex items-center justify-between">
              <label className="text-xs font-medium text-blueprint-text-secondary">VM Service</label>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  type="checkbox"
                  className="sr-only peer"
                  checked={h.vmServiceEnabled}
                  onChange={(y) =>
                    p({
                      vmServiceEnabled: y.target.checked,
                    })
                  }
                />
                <div className="w-9 h-5 bg-blueprint-bg-hover peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-blueprint-text-dim after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-purple-500 peer-checked:after:bg-white" />
              </label>
            </div>
          </div>
          {b && (
            <div className="p-2 rounded bg-blueprint-cyan/10 border border-blueprint-cyan/30">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Qt size={14} className="text-blueprint-cyan" />
                  <span className="text-xs font-medium text-blueprint-cyan">Container Service</span>
                  <span className="px-1.5 py-0.5 text-[10px] font-medium bg-blueprint-cyan/15 text-blueprint-cyan border border-blueprint-cyan/30 rounded-sm bp-mono">
                    VCF 9.1
                  </span>
                </div>
                <label className="relative inline-flex items-center cursor-pointer">
                  <input
                    type="checkbox"
                    className="sr-only peer"
                    aria-label="Container Service"
                    checked={A}
                    onChange={(y) =>
                      p({
                        enabledRuntimes: y.target.checked ? ["vks-cluster", "container-service"] : ["vks-cluster"],
                      })
                    }
                  />
                  <div className="w-9 h-5 bg-blueprint-bg-hover peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-blueprint-text-dim after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blueprint-cyan peer-checked:after:bg-white" />
                </label>
              </div>
              <p className="text-[10px] text-blueprint-text-dim mt-1">
                New in 9.1: deploy individual containers on the Supervisor without provisioning a full VKS cluster.
                Delivered through VCF Automation; workloads can transition to full VKS clusters as the application
                architecture evolves.
              </p>
            </div>
          )}
          {d && h.zoneConfiguration === "multi-zone" && f < 3 && G && (
            <div className="p-3 rounded-lg bg-purple-500/10 border border-purple-500/30">
              <p className="text-sm text-blueprint-white font-medium mb-1">Multi-zone requires 3 clusters</p>
              <p className="text-xs text-blueprint-text-secondary mb-3">
                Multi-zone Supervisor requires 3 vSphere clusters (one per zone). You currently have {f}. Create {ne}{" "}
                additional cluster{ne > 1 ? "s" : ""}?
              </p>
              <div className="flex gap-2">
                <button
                  onClick={() => {
                    for (let y = 0; y < ne; y++) {
                      G();
                    }
                    q(false);
                  }}
                  className="px-3 py-1.5 text-xs font-medium bg-purple-500 text-white rounded hover:bg-purple-600 transition-colors"
                >
                  Create {ne} Cluster{ne > 1 ? "s" : ""}
                </button>
                <button
                  onClick={() => q(false)}
                  className="px-3 py-1.5 text-xs font-medium bg-blueprint-bg-hover text-blueprint-text-secondary rounded hover:text-blueprint-white transition-colors"
                >
                  I'll add them manually
                </button>
              </div>
            </div>
          )}
          {!d && h.zoneConfiguration === "multi-zone" && f < 3 && G && (
            <div className="flex items-center gap-2 p-2 rounded bg-blueprint-amber/10 border border-blueprint-amber/30">
              <_Component2 size={14} className="text-blueprint-amber shrink-0" />
              <p className="text-xs text-blueprint-amber flex-1">
                Multi-zone Supervisor requires <strong>3 clusters</strong> (one per zone). This domain has {f}.
              </p>
              <button
                onClick={() => {
                  const y = 3 - f;
                  for (let D = 0; D < y; D++) {
                    G();
                  }
                }}
                className="px-2 py-1 text-[10px] font-medium bg-blueprint-amber/20 text-blueprint-amber border border-blueprint-amber/40 rounded hover:bg-blueprint-amber/30 whitespace-nowrap"
              >
                Create {3 - f} cluster{3 - f > 1 ? "s" : ""}
              </button>
            </div>
          )}
          {h.zoneConfiguration === "multi-zone" && m && m.length > 0 && (
            <div className="p-2 rounded bg-purple-500/10 border border-purple-500/20">
              <p className="text-[10px] font-semibold text-purple-300 uppercase tracking-wider mb-1">
                Supervisor Zones → Enterprise Availability Zones
              </p>
              <div className="flex gap-3">
                {m
                  .filter((y) => y.type !== "witness")
                  .slice(0, 3)
                  .map((y, D) => (
                    <div className="flex items-center gap-1.5 text-xs" key={y.id}>
                      <span className="text-purple-400 font-medium">Zone {D + 1}</span>
                      <span className="text-blueprint-text-dim">→</span>
                      <span className="text-blueprint-white">{y.name}</span>
                      <span className="text-blueprint-text-dim">({y.location || y.type})</span>
                    </div>
                  ))}
              </div>
              <p className="text-[10px] text-blueprint-text-dim mt-1">
                Supervisor zones map to your configured enterprise availability zones. Each zone hosts one vSphere
                cluster.
              </p>
            </div>
          )}
          {h.zoneConfiguration === "multi-zone" && (!m || m.length === 0) && f >= 3 && (
            <div className="p-2 rounded bg-blueprint-bg-hover border border-blueprint-border/30">
              <p className="text-[10px] text-blueprint-text-dim">
                No enterprise availability zones configured. Configure AZs in the{" "}
                <_Component8 to="/enterprise" className="text-blueprint-cyan hover:underline">
                  Enterprise Features
                </_Component8>{" "}
                page to map Supervisor zones to physical locations.
              </p>
            </div>
          )}
          {h.zoneConfiguration === "single-zone" && (
            <p className="text-[10px] text-blueprint-text-dim">
              Single-zone cannot be converted to multi-zone after deployment. Choose multi-zone if future zone expansion
              is needed.
            </p>
          )}
          {b && h.zoneConfiguration === "multi-zone" && (
            <p className="text-[10px] px-2 py-1.5 rounded border bg-blueprint-cyan/10 text-blueprint-cyan border-blueprint-cyan/30">
              <span className="font-medium bp-mono">VCF 9.1</span> — vSphere Zones can span multiple ESX clusters:
              per-zone capacity can grow beyond a single cluster without changing the zone objects. The 3-cluster
              minimum (one per zone) still applies.
            </p>
          )}
          <div className="mt-3 pt-3 border-t border-blueprint-border/50">
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-semibold text-blueprint-text-secondary uppercase tracking-wider">
                Namespaces
              </span>
              <button
                onClick={() => {
                  const y = h.namespaces || [];
                  p({
                    namespaces: [
                      ...y,
                      {
                        id: crypto.randomUUID(),
                        name: `ns-${y.length + 1}`,
                        storageClasses: ["vsan-default-storage-policy"],
                        vmClasses: ["best-effort-small"],
                      },
                    ],
                  });
                }}
                className="px-2 py-0.5 text-[10px] font-medium bg-purple-500/10 text-purple-300 border border-purple-500/30 rounded hover:bg-purple-500/20"
              >
                + Add Namespace
              </button>
            </div>
            {(((ue = h.namespaces) == null ? undefined : ue.length) ?? 0) === 0 ? (
              <p className="text-[10px] text-blueprint-text-dim">
                No namespaces configured. Add a namespace for workload isolation.
              </p>
            ) : (
              <div className="space-y-3">
                {h.namespaces.map((y, D) => {
                  var U;
                  var me;
                  var se;
                  const X = y.vmClasses || [];
                  return (
                    <div className="p-2 rounded bg-blueprint-bg-hover border border-blueprint-border/30" key={y.id}>
                      <div className="flex items-center gap-2 mb-2">
                        <input
                          type="text"
                          value={y.name}
                          onChange={(F) => {
                            const $ = [...h.namespaces];
                            $[D] = {
                              ...$[D],
                              name: F.target.value,
                            };
                            p({
                              namespaces: $,
                            });
                          }}
                          className="bp-input text-xs flex-1 min-w-0"
                          placeholder="Namespace name"
                        />
                        <input
                          type="text"
                          value={((U = y.storageClasses) == null ? undefined : U.join(", ")) || ""}
                          onChange={(F) => {
                            const $ = [...h.namespaces];
                            $[D] = {
                              ...$[D],
                              storageClasses: F.target.value
                                .split(",")
                                .map((_) => _.trim())
                                .filter(Boolean),
                            };
                            p({
                              namespaces: $,
                            });
                          }}
                          className="bp-input text-xs w-48"
                          placeholder="Storage classes"
                          title="Comma-separated storage class names"
                        />
                        <button
                          onClick={() => {
                            const F = h.namespaces.filter(($, _) => _ !== D);
                            p({
                              namespaces: F,
                            });
                          }}
                          className="p-1 text-blueprint-text-dim hover:text-red-400 transition-colors"
                          title="Remove namespace"
                        >
                          <_Component size={12} />
                        </button>
                      </div>
                      {h.vmServiceEnabled && (
                        <div className="mt-2 relative" ref={ae === y.id ? xe : undefined}>
                          <button
                            type="button"
                            onClick={() => te(ae === y.id ? null : y.id)}
                            className="bp-input w-full text-xs text-left flex items-center justify-between"
                          >
                            <span className={X.length > 0 ? "text-blueprint-white" : "text-blueprint-text-dim"}>
                              {X.length > 0
                                ? `${X.length} VM class${X.length > 1 ? "es" : ""} selected`
                                : "Select VM classes..."}
                            </span>
                            <Ne
                              size={14}
                              className={`text-blueprint-text-dim transition-transform ${ae === y.id ? "rotate-180" : ""}`}
                            />
                          </button>
                          {ae === y.id && (
                            <div className="absolute z-50 mt-1 w-full bg-blueprint-bg border border-blueprint-border rounded-lg shadow-lg max-h-64 overflow-y-auto">
                              <div className="px-2 py-1 text-[10px] font-semibold text-blueprint-text-secondary uppercase tracking-wider bg-blueprint-bg-hover border-b border-blueprint-border/30">
                                Best Effort
                              </div>
                              {ut
                                .filter((F) => !F.guaranteed)
                                .map((F) => (
                                  <label
                                    className="flex items-center gap-2 px-2 py-1.5 hover:bg-blueprint-bg-hover cursor-pointer"
                                    key={F.value}
                                  >
                                    <input
                                      type="checkbox"
                                      checked={X.includes(F.value)}
                                      onChange={($) => {
                                        const _ = $.target.checked ? [...X, F.value] : X.filter((ie) => ie !== F.value);
                                        const Z = [...h.namespaces];
                                        Z[D] = {
                                          ...Z[D],
                                          vmClasses: _,
                                        };
                                        p({
                                          namespaces: Z,
                                        });
                                      }}
                                      className="w-3.5 h-3.5 rounded border-blueprint-border text-purple-500 focus:ring-purple-500/30"
                                    />
                                    <span className="text-xs text-blueprint-white flex-1">{F.label}</span>
                                    <span className="text-[10px] text-blueprint-text-dim">{F.specs}</span>
                                  </label>
                                ))}
                              <div className="px-2 py-1 text-[10px] font-semibold text-blueprint-text-secondary uppercase tracking-wider bg-blueprint-bg-hover border-y border-blueprint-border/30">
                                Guaranteed (Reserved)
                              </div>
                              {ut
                                .filter((F) => F.guaranteed)
                                .map((F) => (
                                  <label
                                    className="flex items-center gap-2 px-2 py-1.5 hover:bg-blueprint-bg-hover cursor-pointer"
                                    key={F.value}
                                  >
                                    <input
                                      type="checkbox"
                                      checked={X.includes(F.value)}
                                      onChange={($) => {
                                        const _ = $.target.checked ? [...X, F.value] : X.filter((ie) => ie !== F.value);
                                        const Z = [...h.namespaces];
                                        Z[D] = {
                                          ...Z[D],
                                          vmClasses: _,
                                        };
                                        p({
                                          namespaces: Z,
                                        });
                                      }}
                                      className="w-3.5 h-3.5 rounded border-blueprint-border text-purple-500 focus:ring-purple-500/30"
                                    />
                                    <span className="text-xs text-blueprint-white flex-1">{F.label}</span>
                                    <span className="text-[10px] text-blueprint-text-dim">{F.specs}</span>
                                  </label>
                                ))}
                              {X.some((F) => F.startsWith("guaranteed-")) && (
                                <div className="px-2 py-1.5 border-t border-blueprint-border/30 bg-blueprint-amber/5">
                                  <p className="text-[10px] text-blueprint-amber">
                                    Guaranteed classes reserve resources even when idle. Consider cluster capacity.
                                  </p>
                                </div>
                              )}
                            </div>
                          )}
                        </div>
                      )}
                      {h.networkingStack === "nsx-vpc" && (
                        <div className="mt-2 grid grid-cols-2 gap-2">
                          <div>
                            <label className="block text-[10px] text-blueprint-text-dim mb-0.5">Ingress CIDR</label>
                            <input
                              type="text"
                              value={((me = y.networkConfig) == null ? undefined : me.ingressCidr) || ""}
                              onChange={(F) => {
                                const $ = [...h.namespaces];
                                $[D] = {
                                  ...$[D],
                                  networkConfig: {
                                    ...$[D].networkConfig,
                                    ingressCidr: F.target.value,
                                  },
                                };
                                p({
                                  namespaces: $,
                                });
                              }}
                              className="bp-input text-xs w-full"
                              placeholder="e.g. 10.244.0.0/24"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] text-blueprint-text-dim mb-0.5">Egress CIDR</label>
                            <input
                              type="text"
                              value={((se = y.networkConfig) == null ? undefined : se.egressCidr) || ""}
                              onChange={(F) => {
                                const $ = [...h.namespaces];
                                $[D] = {
                                  ...$[D],
                                  networkConfig: {
                                    ...$[D].networkConfig,
                                    egressCidr: F.target.value,
                                  },
                                };
                                p({
                                  namespaces: $,
                                });
                              }}
                              className="bp-input text-xs w-full"
                              placeholder="e.g. 10.245.0.0/24"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
const mt = [1, 2, 4];
const bt = [8, 12, 16, 24, 32, 48, 64, 96, 128];
const ht = [256, 384, 512, 768, 1024, 1536, 2048];
const vt = [0, 1, 2, 3];
const gt = [2, 4, 6, 8, 10, 12, 16, 24];
const ft = [400, 800, 1600, 3200, 3840, 6400, 7680, 15360];
const jt = [1, 2, 3, 4, 5];
const Nt = [1, 2, 3, 4, 5, 6, 7, 8, 10, 12];
const yt = [400, 800, 1200, 1600, 3200, 3840, 6400, 7680, 12000, 15360];
const St = ["vsan-esa", "vsan-osa", "fc-vmfs", "nfs"];
const Ct = {
  "vsan-esa": "vSAN ESA",
  "vsan-osa": "vSAN OSA",
  "fc-vmfs": "FC-VMFS",
  nfs: "NFS",
  iscsi: "iSCSI",
  fcoe: "FCoE",
  "nvme-tcp": "NVMe-oTCP",
  "nvme-fc": "NVMe-oFC",
};
const xs = (s) => (s >= 1024 ? `${s} GB (${Number((s / 1024).toFixed(1))} TB)` : `${s} GB`);
const us = (s) => (s === 0 ? "FTT=0 (No redundancy)" : `FTT=${s} (Tolerate ${s} failure${s > 1 ? "s" : ""})`);
const Pe = (s) => (s >= 1000 ? `${(s / 1024).toFixed(1).replace(".0", "")} TB` : `${s} GB`);
function _Component9({ value: s, min: f, max: m, onChange: p, label: G, hint: h }) {
  const [g, b] = I.useState(String(s));
  I.useEffect(() => b(String(s)), [s]);
  const A = () => {
    const d = parseInt(g);
    if (d === s) {
      b(String(s));
      return;
    }
    const q = isNaN(d) || d < f ? f : Math.min(d, m);
    b(String(q));
    p(q);
  };
  return (
    <div>
      <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">{G}</label>
      <input
        type="text"
        inputMode="numeric"
        value={g}
        onChange={(d) => b(d.target.value)}
        onFocus={(d) => d.target.select()}
        onBlur={A}
        onKeyDown={(d) => {
          if (d.key === "Enter") {
            A();
          }
        }}
        className="bp-input w-full"
      />
      <p className="text-xs text-blueprint-text-dim mt-1">{h}</p>
    </div>
  );
}
function _Component11({
  workloadDomain: s,
  expandedClusters: f,
  isExpanded: m,
  activeTab: p,
  networkGateway: G,
  managementSubnet: h,
  applianceSubnet: g,
  managementApplianceIPs: b,
  occupiedIPs: A,
  dnsDomain: d,
  vmotionSubnet: q,
  vtepSubnet: ne,
  vsanSubnet: pe,
  managementGateway: ae,
  vmotionGateway: te,
  vtepGateway: xe,
  vsanGateway: ue,
  hostManagementSubnet,
  nfsSubnet,
  nfsGateway,
  onUpdateSegmentGateway: y,
  startingHostIndex: D = 0,
  onToggleExpanded: X,
  onSetActiveTab: U,
  onToggleClusterExpanded: me,
  onUpdateDomain: se,
  onRemoveDomain: F,
  onAddCluster: $,
  onUpdateCluster: _,
  onRemoveCluster: Z,
  onUpdateClusterHosts: ie,
  onUpdateApplianceIPs: ge,
  stretchedClusterEnabled: fe,
  enterpriseStretchedConfigured: ye,
  onToggleStretched: Se,
  onToggleClusterStretched: be,
  preferredSiteName: je,
  secondarySiteName: he,
  onHostSiteChange: oe,
  availabilityZones: ce,
  onHostPlacementChange: o,
  onAutoAssignHosts: l,
  onAddClusterStorage: x,
  onUpdateClusterStorage: j,
  onRemoveClusterStorage: a,
  onSetStorageModel: C,
  onAddStorageCluster: B,
  onUpdateStorageCluster: O,
  onRemoveStorageCluster: Y,
  faultDomains: r,
  onUpdateSupervisor: N,
}) {
  var V;
  const c = s;
  const M = T((i) => i.design.labMode);
  const u = T((i) => i.design.version);
  const k = I.useMemo(() => {
    const i = c.clusters;
    return {
      clusterCount: i.length,
      totalHosts: i.reduce((E, z) => E + z.hostCount, 0),
      totalCpu: i.reduce((E, z) => E + z.hostCount * z.hostSpec.cpuSockets * z.hostSpec.coresPerSocket, 0),
      totalRamTB: (i.reduce((E, z) => E + z.hostCount * z.hostSpec.ramGB, 0) / 1024).toFixed(1),
    };
  }, [c.clusters]);
  const R = ((V = c.nsxAdvanced) == null ? undefined : V.edgeClusters) || [];
  const W = c.name.replace(/\s+/g, "-").toLowerCase();
  const ee = (d == null ? undefined : d.trim()) || kt;
  I.useEffect(() => {
    var w;
    const i = [];
    for (const v of R) {
      for (let K = 1; K <= v.memberCount; K++) {
        i.push(`${W}-nsx-edge-${String(K).padStart(2, "0")}.${ee}`);
      }
    }
    const E = ((w = c.applianceIPs) == null ? undefined : w.nsxEdge) || [];
    const z = E.map((v) => v.hostname);
    if (JSON.stringify(z) === JSON.stringify(i)) {
      return;
    }
    const n = new Map(E.map((v) => [v.hostname, v]));
    const t = i.map(
      (v) =>
        n.get(v) || {
          hostname: v,
          ipAddress: "",
          subnetMask: "255.255.255.0",
          gateway: G || "",
        },
    );
    ge({
      nsxEdge: t,
    });
  }, [R, W, ee]);
  return (
    <div className="bp-card p-6">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-blueprint-amber rounded-full shadow-[0_0_8px_rgba(243,156,18,0.5)]" />
          <input
            type="text"
            value={c.name}
            onChange={(i) =>
              se({
                name: i.target.value,
              })
            }
            className="text-lg font-semibold bg-transparent text-blueprint-white border-b border-transparent hover:border-blueprint-border focus:border-blueprint-cyan focus:outline-hidden"
          />
          <button
            onClick={X}
            className="ml-2 p-1.5 text-blueprint-amber hover:text-blueprint-white rounded transition-colors"
          >
            {m ? <_Component3 size={22} strokeWidth={2.5} /> : <Ne size={22} strokeWidth={2.5} />}
          </button>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={$}
            className="flex items-center gap-1 px-2 py-1 text-xs bg-blueprint-amber/10 text-blueprint-amber border border-blueprint-amber/30 rounded-sm hover:bg-blueprint-amber/20"
          >
            <$e size={14} />
            Add Cluster
          </button>
          <div className="w-px h-6 bg-blueprint-border" />
          <button
            onClick={F}
            className="flex items-center gap-1 px-2 py-1 text-xs text-red-400 hover:text-red-300 hover:bg-red-500/10 border border-red-500/30 rounded-sm transition-colors"
            title="Remove entire workload domain"
          >
            <_Component size={14} />
            Remove Domain
          </button>
        </div>
      </div>
      <div className="grid grid-cols-4 gap-4 text-sm">
        <div className="bp-stat-card p-3">
          <div className="text-blueprint-amber text-xs font-medium uppercase tracking-wider">Clusters</div>
          <div className="text-xl font-bold text-blueprint-white bp-mono">{k.clusterCount}</div>
        </div>
        <div className="bp-stat-card p-3">
          <div className="text-blueprint-amber text-xs font-medium uppercase tracking-wider">Total Hosts</div>
          <div className="text-xl font-bold text-blueprint-white bp-mono">{k.totalHosts}</div>
        </div>
        <div className="bp-stat-card p-3">
          <div className="text-blueprint-amber text-xs font-medium tracking-wider">TOTAL pCPUs</div>
          <div className="text-xl font-bold text-blueprint-white bp-mono">{k.totalCpu}</div>
        </div>
        <div className="bp-stat-card p-3">
          <div className="text-blueprint-amber text-xs font-medium uppercase tracking-wider">Total RAM</div>
          <div className="text-xl font-bold text-blueprint-white bp-mono">{k.totalRamTB} TB</div>
        </div>
      </div>
      {m && (
        <e.Fragment>
          <div className="flex gap-2 mb-4 mt-4">
            <button
              onClick={() => U("clusters")}
              className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-colors ${p === "clusters" ? "bg-blueprint-amber/20 text-blueprint-amber border border-blueprint-amber/30" : "bg-blueprint-bg-hover text-blueprint-text-secondary hover:text-blueprint-white border border-blueprint-border"}`}
            >
              <Be size={16} />
              Clusters & Hosts
            </button>
            <button
              onClick={() => U("appliance-ips")}
              className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-colors ${p === "appliance-ips" ? "bg-blueprint-amber/20 text-blueprint-amber border border-blueprint-amber/30" : "bg-blueprint-bg-hover text-blueprint-text-secondary hover:text-blueprint-white border border-blueprint-border"}`}
            >
              <Jt size={16} />
              Appliance IPs
            </button>
            <_Component8
              to={`/nsx?domain=${c.id}`}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-colors bg-blueprint-bg-hover text-blueprint-text-secondary hover:text-blueprint-white border border-blueprint-border"
            >
              <Ut size={16} />
              NSX Config
            </_Component8>
          </div>
          {p === "clusters" && (
            <div className="space-y-4 mb-4">
              {c.clusters.map((i) => {
                var E;
                var z;
                var n;
                return (
                  <div className="border border-blueprint-border rounded-lg bg-blueprint-bg" key={i.id}>
                    <div
                      className="flex items-center justify-between p-3 bg-blueprint-bg-hover rounded-t-lg cursor-pointer"
                      onClick={() => me(`${c.id}-${i.id}`)}
                    >
                      <div className="flex items-center gap-3">
                        <Be size={18} className="text-blueprint-amber" />
                        <div>
                          <input
                            type="text"
                            value={i.name}
                            onChange={(t) => {
                              t.stopPropagation();
                              _(i.id, {
                                name: t.target.value,
                              });
                            }}
                            onClick={(t) => t.stopPropagation()}
                            className="font-medium bg-transparent text-blueprint-white border-b border-transparent hover:border-blueprint-border focus:border-blueprint-amber focus:outline-hidden"
                          />
                          <div className="text-xs text-blueprint-text-dim bp-mono">
                            {i.hostCount} hosts * {i.hostSpec.cpuSockets * i.hostSpec.coresPerSocket * i.hostCount} CPU
                            * {((i.hostSpec.ramGB * i.hostCount) / 1024).toFixed(1)} TB RAM
                          </div>
                        </div>
                        {Gt(i.hostCount, u, M, false) && <Bt minHosts={We(u, false)} />}
                      </div>
                      <div className="flex items-center gap-2 text-blueprint-text-secondary">
                        {(() => {
                          const t = le(i, c.storageType).type;
                          return t === "vsan-osa" || t === "vsan-esa";
                        })() && (
                          <div
                            className="flex items-center gap-2 mr-2"
                            onClick={(t) => t.stopPropagation()}
                            title="Toggle stretched vSAN for this cluster"
                          >
                            <label className="relative inline-flex items-center cursor-pointer">
                              <input
                                type="checkbox"
                                checked={((E = i.stretchedCluster) == null ? undefined : E.enabled) || false}
                                onChange={(t) => (be == null ? undefined : be(i.id, t.target.checked))}
                                className="sr-only peer"
                              />
                              <div className="w-9 h-5 bg-blueprint-bg-hover peer-focus:outline-hidden rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:inset-s-[2px] after:bg-blueprint-text-dim after:border-blueprint-border after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blueprint-amber/60" />
                            </label>
                            <span
                              className={`text-xs font-medium ${(z = i.stretchedCluster) != null && z.enabled ? "text-blueprint-amber" : "text-blueprint-text-dim"}`}
                            >
                              Stretched vSAN
                            </span>
                          </div>
                        )}
                        {c.clusters.length > 1 && (
                          <button
                            onClick={(t) => {
                              t.stopPropagation();
                              Z(i.id);
                            }}
                            className="p-1.5 text-blueprint-text-dim hover:text-blueprint-amber transition-colors"
                            title="Remove cluster"
                          >
                            <_Component size={16} />
                          </button>
                        )}
                        <span className="p-1 text-blueprint-amber">
                          {f[`${c.id}-${i.id}`] ? (
                            <_Component3 size={22} strokeWidth={2.5} />
                          ) : (
                            <Ne size={22} strokeWidth={2.5} />
                          )}
                        </span>
                      </div>
                    </div>
                    {f[`${c.id}-${i.id}`] && (
                      <div className="p-4 bg-blueprint-bg">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                          <_Component9
                            value={i.hostCount}
                            min={M ? 2 : 3}
                            max={64}
                            onChange={(t) =>
                              _(i.id, {
                                hostCount: t,
                              })
                            }
                            label="Host Count"
                            hint={M ? "Minimum 2 hosts (Lab Mode override)" : "Minimum 3 hosts for workload"}
                          />
                          <div>
                            <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">
                              pCPU Sockets per Host
                            </label>
                            <select
                              value={i.hostSpec.cpuSockets}
                              onChange={(t) =>
                                _(i.id, {
                                  hostSpec: {
                                    ...i.hostSpec,
                                    cpuSockets: parseInt(t.target.value),
                                  },
                                })
                              }
                              className="bp-input w-full"
                            >
                              <J
                                value={i.hostSpec.cpuSockets}
                                presets={mt}
                                format={(t) => `${t} Socket${t > 1 ? "s" : ""}`}
                              />
                              {mt.map((t) => (
                                <option value={t} key={t}>
                                  {t} Socket{t > 1 ? "s" : ""}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">
                              Cores per Socket
                            </label>
                            <select
                              value={i.hostSpec.coresPerSocket}
                              onChange={(t) =>
                                _(i.id, {
                                  hostSpec: {
                                    ...i.hostSpec,
                                    coresPerSocket: parseInt(t.target.value),
                                  },
                                })
                              }
                              className="bp-input w-full"
                            >
                              <J value={i.hostSpec.coresPerSocket} presets={bt} format={(t) => `${t} Cores`} />
                              {bt.map((t) => (
                                <option value={t} key={t}>
                                  {t} Cores
                                </option>
                              ))}
                            </select>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">
                              RAM per Host (GB)
                            </label>
                            <select
                              value={i.hostSpec.ramGB}
                              onChange={(t) =>
                                _(i.id, {
                                  hostSpec: {
                                    ...i.hostSpec,
                                    ramGB: parseInt(t.target.value),
                                  },
                                })
                              }
                              className="bp-input w-full"
                            >
                              <J value={i.hostSpec.ramGB} presets={ht} format={(t) => `${t} GB`} />
                              {ht.map((t) => (
                                <option value={t} key={t}>
                                  {xs(t)}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div className="md:col-span-3">
                            <Tt
                              hostSpec={i.hostSpec}
                              hostCount={i.hostCount}
                              onChange={(t) =>
                                _(i.id, {
                                  hostSpec: {
                                    ...i.hostSpec,
                                    memoryTiering: t,
                                  },
                                })
                              }
                            />
                          </div>
                          <div className="md:col-span-3">
                            <div className="flex items-center gap-2 mb-1">
                              <label className="block text-sm font-medium text-blueprint-text-secondary">
                                Storage Configuration
                              </label>
                            </div>
                            {(() => {
                              const t = le(i, c.storageType);
                              const w = (v) => {
                                _(i.id, {
                                  storageType: {
                                    ...t,
                                    ...v,
                                  },
                                });
                              };
                              return (
                                <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                                  <div>
                                    <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                                      Storage Type
                                    </label>
                                    <select
                                      value={t.type}
                                      onChange={(v) => {
                                        const K = v.target.value;
                                        _(i.id, {
                                          storageType: {
                                            ...t,
                                            type: K,
                                          },
                                        });
                                      }}
                                      className="bp-input w-full"
                                    >
                                      <J value={t.type} presets={St} format={(v) => Ct[v]} />
                                      {St.map((v) => (
                                        <option value={v} key={v}>
                                          {Ct[v]}
                                        </option>
                                      ))}
                                    </select>
                                  </div>
                                  <div>
                                    <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                                      Capacity (TB)
                                    </label>
                                    <input
                                      type="number"
                                      min={1}
                                      onFocus={(v) => v.target.select()}
                                      value={t.capacityTB}
                                      onChange={(v) =>
                                        w({
                                          capacityTB: parseInt(v.target.value) || 1,
                                        })
                                      }
                                      className="bp-input w-full"
                                    />
                                  </div>
                                  {(t.type === "vsan-osa" || t.type === "vsan-esa" || t.type === "nfs") && (
                                    <div>
                                      <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                                        Datastore Name
                                      </label>
                                      <input
                                        type="text"
                                        data-testid={`datastore-name-wld-${c.id}-${c.clusters.indexOf(i)}`}
                                        value={t.datastoreName || ""}
                                        onChange={(v) =>
                                          w({
                                            datastoreName: v.target.value,
                                          })
                                        }
                                        placeholder={vcfx.datastorePlaceholder(c, c.clusters.indexOf(i), t)}
                                        className="bp-input w-full"
                                      />
                                    </div>
                                  )}
                                  {(t.type === "vsan-osa" || t.type === "vsan-esa") && (
                                    <div>
                                      <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                                        Failures to Tolerate
                                      </label>
                                      <select
                                        value={t.ftt}
                                        onChange={(v) =>
                                          w({
                                            ftt: parseInt(v.target.value),
                                          })
                                        }
                                        className="bp-input w-full"
                                      >
                                        <J value={t.ftt} presets={vt} format={(v) => `FTT=${v}`} />
                                        {vt.map((v) => (
                                          <option value={v} key={v}>
                                            {us(v)}
                                          </option>
                                        ))}
                                      </select>
                                    </div>
                                  )}
                                  {(t.type === "vsan-osa" || t.type === "vsan-esa") && (
                                    <div>
                                      <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                                        RAID Type
                                      </label>
                                      <select
                                        value={t.raidType}
                                        onChange={(v) =>
                                          w({
                                            raidType: v.target.value,
                                          })
                                        }
                                        className="bp-input w-full"
                                      >
                                        <option value="raid1">RAID-1 (Mirroring)</option>
                                        <option value="raid5">RAID-5 (Erasure Coding)</option>
                                        <option value="raid6">RAID-6 (Erasure Coding)</option>
                                      </select>
                                      <Ie storage={t} />
                                    </div>
                                  )}
                                  {t.type === "fc-vmfs" && (
                                    <e.Fragment>
                                      <div>
                                        <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                                          FC Datastore Name
                                        </label>
                                        <input
                                          type="text"
                                          value={t.fcDatastoreName || ""}
                                          onChange={(v) =>
                                            w({
                                              fcDatastoreName: v.target.value,
                                            })
                                          }
                                          placeholder={vcfx.datastorePlaceholder(c, c.clusters.indexOf(i), t)}
                                          className="bp-input w-full"
                                        />
                                      </div>
                                      <div>
                                        <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                                          FC Target WWN <span className="text-blueprint-text-dim">(optional)</span>
                                        </label>
                                        <input
                                          type="text"
                                          value={t.fcWwn || ""}
                                          onChange={(v) =>
                                            w({
                                              fcWwn: v.target.value,
                                            })
                                          }
                                          placeholder="50:00:09:72:08:00:00:01"
                                          className="bp-input w-full"
                                        />
                                      </div>
                                    </e.Fragment>
                                  )}
                                  {t.type === "nfs" && (
                                    <e.Fragment>
                                      <div>
                                        <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                                          NFS Version
                                        </label>
                                        <select
                                          value={t.nfsVersion || "v3"}
                                          onChange={(v) =>
                                            w({
                                              nfsVersion: v.target.value,
                                              ...(v.target.value === "v3"
                                                ? {
                                                    nfsMultipathEnabled: false,
                                                    nfsKerberosEnabled: false,
                                                    nfsKerberosRealm: "",
                                                    nfsKerberosKdc: "",
                                                  }
                                                : {}),
                                            })
                                          }
                                          className="bp-input w-full"
                                        >
                                          <option value="v3">NFS v3</option>
                                          <option value="v4.1">NFS v4.1</option>
                                        </select>
                                      </div>
                                      <div>
                                        <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                                          NFS Server Address
                                        </label>
                                        <input
                                          type="text"
                                          value={t.nfsServer || ""}
                                          onChange={(v) =>
                                            w({
                                              nfsServer: v.target.value,
                                            })
                                          }
                                          placeholder="192.168.1.100 or nfs.example.com"
                                          className="bp-input w-full"
                                        />
                                      </div>
                                      <div>
                                        <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                                          NFS Export Path
                                        </label>
                                        <input
                                          type="text"
                                          value={t.nfsExportPath || ""}
                                          onChange={(v) =>
                                            w({
                                              nfsExportPath: v.target.value,
                                            })
                                          }
                                          placeholder="/exports/vcf-datastore"
                                          className="bp-input w-full"
                                        />
                                      </div>
                                      {t.nfsVersion === "v4.1" && (
                                        <e.Fragment>
                                          <div className="md:col-span-3">
                                            <label className="flex items-center gap-2 text-xs font-medium text-blueprint-text-secondary cursor-pointer">
                                              <input
                                                type="checkbox"
                                                checked={t.nfsMultipathEnabled || false}
                                                onChange={(v) =>
                                                  w({
                                                    nfsMultipathEnabled: v.target.checked,
                                                  })
                                                }
                                                className="rounded-sm border-blueprint-border text-blueprint-cyan focus:ring-blueprint-cyan"
                                              />
                                              Enable Multipath (Session Trunking)
                                            </label>
                                          </div>
                                          <div className="md:col-span-3">
                                            <label className="flex items-center gap-2 text-xs font-medium text-blueprint-text-secondary cursor-pointer">
                                              <input
                                                type="checkbox"
                                                checked={t.nfsKerberosEnabled || false}
                                                onChange={(v) =>
                                                  w({
                                                    nfsKerberosEnabled: v.target.checked,
                                                  })
                                                }
                                                className="rounded-sm border-blueprint-border text-blueprint-cyan focus:ring-blueprint-cyan"
                                              />
                                              Enable Kerberos Authentication
                                            </label>
                                          </div>
                                          {t.nfsKerberosEnabled && (
                                            <e.Fragment>
                                              <div>
                                                <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                                                  Kerberos Realm
                                                </label>
                                                <input
                                                  type="text"
                                                  value={t.nfsKerberosRealm || ""}
                                                  onChange={(v) =>
                                                    w({
                                                      nfsKerberosRealm: v.target.value,
                                                    })
                                                  }
                                                  placeholder="CORP.EXAMPLE.COM"
                                                  className="bp-input w-full"
                                                />
                                              </div>
                                              <div>
                                                <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                                                  KDC Server
                                                </label>
                                                <input
                                                  type="text"
                                                  value={t.nfsKerberosKdc || ""}
                                                  onChange={(v) =>
                                                    w({
                                                      nfsKerberosKdc: v.target.value,
                                                    })
                                                  }
                                                  placeholder="kdc.corp.example.com"
                                                  className="bp-input w-full"
                                                />
                                              </div>
                                            </e.Fragment>
                                          )}
                                        </e.Fragment>
                                      )}
                                    </e.Fragment>
                                  )}
                                </div>
                              );
                            })()}
                          </div>
                          {(() => {
                            const t = le(i, c.storageType);
                            return t.type === "vsan-esa" || t.type === "vsan-osa";
                          })() &&
                            (() => {
                              const t = i.hostSpec.storageDevices;
                              const w = le(i, c.storageType);
                              const v = w.type === "vsan-esa";
                              const K = (S) => {
                                const H = {
                                  ...(t || {}),
                                  ...S,
                                };
                                _(i.id, {
                                  hostSpec: {
                                    ...i.hostSpec,
                                    storageDevices: H,
                                  },
                                });
                                let re;
                                if (v) {
                                  const de = H.nvmeDevices ?? 4;
                                  const Ee = H.nvmeDeviceSizeGB ?? 1600;
                                  re = (de * Ee * i.hostCount) / 1024;
                                } else {
                                  const de = H.diskGroups ?? 1;
                                  const Ee = H.capacityDisksPerGroup ?? 6;
                                  const Ae = H.capacityDiskSizeGB ?? 1600;
                                  re = (de * Ee * Ae * i.hostCount) / 1024;
                                }
                                const Q = Math.round(re * 10) / 10;
                                if (Xe(i)) {
                                  _(i.id, {
                                    storageType: {
                                      ...w,
                                      capacityTB: Q,
                                    },
                                  });
                                } else {
                                  se({
                                    storageType: {
                                      ...c.storageType,
                                      capacityTB: Q,
                                    },
                                  });
                                }
                              };
                              return (
                                <e.Fragment>
                                  {v ? (
                                    <e.Fragment>
                                      <div>
                                        <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">
                                          NVMe Devices per Host
                                        </label>
                                        <select
                                          value={(t == null ? undefined : t.nvmeDevices) ?? 4}
                                          onChange={(S) =>
                                            K({
                                              nvmeDevices: parseInt(S.target.value),
                                            })
                                          }
                                          className="bp-input w-full"
                                        >
                                          <J
                                            value={(t == null ? undefined : t.nvmeDevices) ?? 4}
                                            presets={gt}
                                            format={(S) => `${S} Devices`}
                                          />
                                          {gt.map((S) => (
                                            <option value={S} key={S}>
                                              {S} Devices
                                            </option>
                                          ))}
                                        </select>
                                      </div>
                                      <div>
                                        <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">
                                          NVMe Device Size (GB)
                                        </label>
                                        <select
                                          value={(t == null ? undefined : t.nvmeDeviceSizeGB) ?? 1600}
                                          onChange={(S) =>
                                            K({
                                              nvmeDeviceSizeGB: parseInt(S.target.value),
                                            })
                                          }
                                          className="bp-input w-full"
                                        >
                                          <J
                                            value={(t == null ? undefined : t.nvmeDeviceSizeGB) ?? 1600}
                                            presets={ft}
                                            format={Pe}
                                          />
                                          {ft.map((S) => (
                                            <option value={S} key={S}>
                                              {Pe(S)}
                                            </option>
                                          ))}
                                        </select>
                                      </div>
                                    </e.Fragment>
                                  ) : (
                                    <e.Fragment>
                                      <div>
                                        <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">
                                          Disk Groups per Host
                                        </label>
                                        <select
                                          value={(t == null ? undefined : t.diskGroups) ?? 1}
                                          onChange={(S) =>
                                            K({
                                              diskGroups: parseInt(S.target.value),
                                            })
                                          }
                                          className="bp-input w-full"
                                        >
                                          <J
                                            value={(t == null ? undefined : t.diskGroups) ?? 1}
                                            presets={jt}
                                            format={(S) => `${S} Group${S > 1 ? "s" : ""}`}
                                          />
                                          {jt.map((S) => (
                                            <option value={S} key={S}>
                                              {S} Group{S > 1 ? "s" : ""}
                                            </option>
                                          ))}
                                        </select>
                                      </div>
                                      <div>
                                        <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">
                                          Capacity Disks per Group
                                        </label>
                                        <select
                                          value={(t == null ? undefined : t.capacityDisksPerGroup) ?? 6}
                                          onChange={(S) =>
                                            K({
                                              capacityDisksPerGroup: parseInt(S.target.value),
                                            })
                                          }
                                          className="bp-input w-full"
                                        >
                                          <J
                                            value={(t == null ? undefined : t.capacityDisksPerGroup) ?? 6}
                                            presets={Nt}
                                            format={(S) => `${S} Disk${S > 1 ? "s" : ""}`}
                                          />
                                          {Nt.map((S) => (
                                            <option value={S} key={S}>
                                              {S} Disk{S > 1 ? "s" : ""}
                                            </option>
                                          ))}
                                        </select>
                                      </div>
                                      <div>
                                        <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">
                                          Capacity Disk Size (GB)
                                        </label>
                                        <select
                                          value={(t == null ? undefined : t.capacityDiskSizeGB) ?? 1600}
                                          onChange={(S) =>
                                            K({
                                              capacityDiskSizeGB: parseInt(S.target.value),
                                            })
                                          }
                                          className="bp-input w-full"
                                        >
                                          <J
                                            value={(t == null ? undefined : t.capacityDiskSizeGB) ?? 1600}
                                            presets={yt}
                                            format={Pe}
                                          />
                                          {yt.map((S) => (
                                            <option value={S} key={S}>
                                              {Pe(S)}
                                            </option>
                                          ))}
                                        </select>
                                      </div>
                                    </e.Fragment>
                                  )}
                                  <div className="col-span-full text-xs text-blueprint-text-secondary bg-blueprint-bg/40 rounded px-2 py-1">
                                    Raw capacity:{" "}
                                    <span className="text-blueprint-amber font-mono">
                                      {v
                                        ? `${((((t == null ? undefined : t.nvmeDevices) ?? 4) * ((t == null ? undefined : t.nvmeDeviceSizeGB) ?? 1600) * i.hostCount) / 1024).toFixed(1)} TB`
                                        : `${((((t == null ? undefined : t.diskGroups) ?? 1) * ((t == null ? undefined : t.capacityDisksPerGroup) ?? 6) * ((t == null ? undefined : t.capacityDiskSizeGB) ?? 1600) * i.hostCount) / 1024).toFixed(1)} TB`}
                                    </span>
                                  </div>
                                </e.Fragment>
                              );
                            })()}
                          <div className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              id={`wd-ha-${i.id}`}
                              checked={i.haEnabled}
                              onChange={(t) =>
                                _(i.id, {
                                  haEnabled: t.target.checked,
                                })
                              }
                              className="w-4 h-4 rounded-sm border-blueprint-border bg-blueprint-bg text-blueprint-amber focus:ring-blueprint-amber"
                            />
                            <label
                              htmlFor={`wd-ha-${i.id}`}
                              className="text-sm font-medium text-blueprint-text-secondary"
                            >
                              HA Enabled
                            </label>
                          </div>
                          <div className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              id={`wd-drs-${i.id}`}
                              checked={i.drsEnabled}
                              onChange={(t) =>
                                _(i.id, {
                                  drsEnabled: t.target.checked,
                                })
                              }
                              className="w-4 h-4 rounded-sm border-blueprint-border bg-blueprint-bg text-blueprint-amber focus:ring-blueprint-amber"
                            />
                            <label
                              htmlFor={`wd-drs-${i.id}`}
                              className="text-sm font-medium text-blueprint-text-secondary"
                            >
                              DRS Enabled
                            </label>
                          </div>
                          <Ft
                            clusterId={i.id}
                            origin={i.origin}
                            onChange={(t) =>
                              _(i.id, {
                                origin: t,
                              })
                            }
                          />
                        </div>
                        {ce && ce.length > 0 && l && (
                          <div className="flex justify-end mb-2">
                            <button
                              onClick={() => l(i.id)}
                              className="px-3 py-1.5 text-xs font-medium bg-amber-500/20 text-amber-400 border border-amber-500/30 rounded-sm hover:bg-amber-500/30 transition-colors flex items-center gap-1.5"
                            >
                              <Oe size={14} />
                              Auto-Assign AZ & Rack
                            </button>
                          </div>
                        )}
                        <Dt
                          cluster={i}
                          onUpdateHosts={(t, w) => ie(t, w)}
                          managementSubnet={hostManagementSubnet}
                          dnsDomain={d}
                          vmotionSubnet={q}
                          vtepSubnet={ne}
                          vsanSubnet={pe}
                          managementGateway={ae}
                          vmotionGateway={te}
                          vtepGateway={xe}
                          vsanGateway={ue}
                          nfsSubnet={nfsSubnet}
                          nfsGateway={nfsGateway}
                          storageType={le(i, c.storageType).type}
                          networkPageLabel="WLD Network"
                          onUpdateSegmentGateway={y}
                          startingHostIndex={
                            D + c.clusters.slice(0, c.clusters.indexOf(i)).reduce((t, w) => t + w.hostCount, 0)
                          }
                          storageColumnLabel={(() => {
                            const t = le(i, c.storageType).type;
                            if (t === "nfs") {
                              return "NFS IP";
                            } else if (t === "fc-vmfs") {
                              return "Storage IP";
                            } else {
                              return "vSAN IP";
                            }
                          })()}
                          stretchedClusterEnabled={((n = i.stretchedCluster) == null ? undefined : n.enabled) || false}
                          preferredSiteName={je}
                          secondarySiteName={he}
                          onHostSiteChange={(t, w) => (oe == null ? undefined : oe(t, w, i.id))}
                          availabilityZones={ce}
                          onHostPlacementChange={(t, w) => (o == null ? undefined : o(t, w, i.id))}
                        />
                        {x && j && a && (
                          <Pt
                            clusterId={i.id}
                            clusterName={i.name}
                            additionalStorage={i.additionalStorage || []}
                            onAdd={() => x(i.id)}
                            onUpdate={(t, w) => j(i.id, t, w)}
                            onRemove={(t) => a(i.id, t)}
                            accentColor="blueprint-amber"
                            primaryStorageType={le(i, c.storageType).type}
                          />
                        )}
                        {N && (
                          <_Component5
                            cluster={i}
                            domainClusterCount={c.clusters.length}
                            availabilityZones={ce}
                            onUpdate={(t) => N(i.id, t)}
                            onAddCluster={$}
                          />
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
          {p === "appliance-ips" && (
            <div className="mb-4">
              <_Component0
                applianceIPs={c.applianceIPs}
                onUpdate={ge}
                networkGateway={G}
                networkSubnetMask="255.255.255.0"
                domainName={c.name.replace(/\s+/g, "-").toLowerCase()}
                dnsDomain={ee}
                vmRequirements={c.vmRequirements}
                onUpdateVMRequirements={(i) =>
                  se({
                    vmRequirements: {
                      ...c.vmRequirements,
                      ...i,
                    },
                  })
                }
                aviSeConfig={c.aviSeConfig}
                onUpdateAviSeConfig={(i) =>
                  se({
                    aviSeConfig: i,
                  })
                }
                managementSubnet={h}
                applianceSubnet={g}
                managementApplianceIPs={b}
                occupiedIPs={A}
              />
            </div>
          )}
        </e.Fragment>
      )}
      <div className="mt-4 pt-4 border-t border-blueprint-border">
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-sm font-semibold text-blueprint-text-secondary">Storage Summary</h4>
          {C && (
            <div className="flex rounded-lg border border-blueprint-border overflow-hidden">
              {["hci", "disaggregated", "mixed"].map((i) => (
                <button
                  onClick={() => C(i)}
                  className={`px-3 py-1 text-xs font-medium transition-colors ${(c.storageModel ?? "hci") === i ? "bg-blueprint-amber/20 text-blueprint-amber" : "bg-blueprint-bg-hover text-blueprint-text-dim hover:text-blueprint-white"}`}
                  key={i}
                >
                  {i === "hci" ? "HCI" : i === "disaggregated" ? "Disaggregated" : "Mixed"}
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="grid grid-cols-1 gap-2 mb-3">
          {c.clusters.map((i) => {
            const E = le(i, c.storageType);
            const z =
              E.type === "vsan-esa"
                ? "vSAN ESA"
                : E.type === "vsan-osa"
                  ? "vSAN OSA"
                  : E.type === "fc-vmfs"
                    ? "FC-VMFS"
                    : "NFS";
            const n = E.capacityTB ? `${E.capacityTB} TB` : "";
            const t =
              E.type === "nfs"
                ? E.nfsServer
                  ? ` — ${n ? n + ", " : ""}${E.nfsVersion || "v3"} ${E.nfsServer}${E.nfsExportPath || ""}`
                  : ` — ${n ? n + ", " : ""}${E.nfsVersion || "v3"}${E.datastoreName ? ", " + E.datastoreName : ""}`
                : E.type === "vsan-osa" || E.type === "vsan-esa"
                  ? ` — ${n ? n + ", " : ""}FTT=${E.ftt}${E.datastoreName ? ", " + E.datastoreName : ""}`
                  : E.type === "fc-vmfs"
                    ? ` — ${n ? n + (E.fcDatastoreName ? ", " : "") : ""}${E.fcDatastoreName || ""}`
                    : n
                      ? ` — ${n}`
                      : "";
            return (
              <div className="flex items-center gap-2 px-3 py-1.5 bg-blueprint-bg-hover rounded text-xs" key={i.id}>
                <span className="text-blueprint-amber font-medium">{i.name}:</span>
                <span className="text-blueprint-white">{z}</span>
                <span className="text-blueprint-text-dim">{t}</span>
                {Xe(i) && (
                  <span className="px-1.5 py-0.5 bg-blueprint-amber/10 text-blueprint-amber rounded text-[10px]">
                    override
                  </span>
                )}
              </div>
            );
          })}
        </div>
        <p className="text-xs text-blueprint-text-dim italic mb-3">
          Storage is configured per cluster. Expand each cluster above to change storage type and details.
        </p>
        {(c.storageModel ?? "hci") === "disaggregated" && (
          <div className="mb-3 px-3 py-2 bg-purple-400/10 border border-purple-400/20 rounded-sm text-xs text-purple-300">
            Compute clusters consume storage via HCI Mesh from the storage clusters below. No local vSAN on compute
            hosts.
          </div>
        )}
        {(c.storageModel ?? "hci") !== "hci" && B && O && Y && (
          <Mt
            storageClusters={c.storageClusters ?? []}
            onAdd={B}
            onUpdate={O}
            onRemove={Y}
            availabilityZones={ce}
            faultDomains={r}
            startingHostIndex={D + c.clusters.reduce((i, E) => i + E.hostCount, 0)}
          />
        )}
      </div>
    </div>
  );
}
const Ge = 12;
// A workload domain's own network segment (WLD Network page), or {} when it has none.
const wldNet = (wld, key) => (wld && wld.networkConfig && wld.networkConfig[key]) || {};
function Ss() {
  var k;
  var R;
  var W;
  var ee;
  var V;
  var i;
  var E;
  var z;
  const s = Ht();
  const f = Vt();
  const m = Kt();
  const p = Lt(s.networkConfig);
  const G = T((n) => n.updateActiveInstanceManagementHostCount);
  const h = T((n) => n.updateActiveInstanceManagementHostSpec);
  const g = T((n) => n.updateActiveInstanceManagementStorage);
  const b = T((n) => n.addActiveInstanceManagementCluster);
  const A = T((n) => n.updateActiveInstanceManagementCluster);
  const d = T((n) => n.removeActiveInstanceManagementCluster);
  const q = T((n) => n.updateActiveInstanceManagementClusterHosts);
  const ne = T((n) => n.addActiveInstanceWorkloadDomain);
  const pe = T((n) => n.updateActiveInstanceWorkloadDomain);
  const ae = T((n) => n.removeActiveInstanceWorkloadDomain);
  const te = T((n) => n.addActiveInstanceWorkloadDomainCluster);
  const xe = T((n) => n.updateActiveInstanceWorkloadDomainCluster);
  const ue = T((n) => n.removeActiveInstanceWorkloadDomainCluster);
  const y = T((n) => n.updateActiveInstanceWorkloadDomainClusterHosts);
  const D = T((n) => n.updateActiveInstanceWorkloadDomainApplianceIPs);
  const X = T((n) => n.addActiveInstanceManagementClusterStorage);
  const U = T((n) => n.updateActiveInstanceManagementClusterStorage);
  const me = T((n) => n.removeActiveInstanceManagementClusterStorage);
  const se = T((n) => n.addActiveInstanceWorkloadClusterStorage);
  const F = T((n) => n.updateActiveInstanceWorkloadClusterStorage);
  const $ = T((n) => n.removeActiveInstanceWorkloadClusterStorage);
  const _ = T((n) => n.setManagementStorageModel);
  const Z = T((n) => n.addManagementStorageCluster);
  const ie = T((n) => n.updateManagementStorageCluster);
  const ge = T((n) => n.removeManagementStorageCluster);
  const fe = T((n) => n.setWorkloadDomainStorageModel);
  const ye = T((n) => n.addWorkloadDomainStorageCluster);
  const Se = T((n) => n.updateWorkloadDomainStorageCluster);
  const be = T((n) => n.removeWorkloadDomainStorageCluster);
  const je = T((n) => n.setSupervisorCluster);
  const he = T((n) => n.updateActiveInstanceNetworkSegment);
  const updateWldSegment = T((n) => n.updateWldNetworkSegment);
  const oe = I.useCallback(
    (n, t) => {
      he(n, {
        gateway: t,
      });
    },
    [he],
  );
  const ce = I.useMemo(() => {
    const n = new Set();
    for (const t of s.managementDomain.clusters || []) {
      for (const w of t.hosts || []) {
        if (w.ipAddress) {
          n.add(w.ipAddress);
        }
      }
    }
    for (const t of s.workloadDomains || []) {
      for (const w of t.clusters || []) {
        for (const v of w.hosts || []) {
          if (v.ipAddress) {
            n.add(v.ipAddress);
          }
        }
      }
    }
    return n;
  }, [s.managementDomain.clusters, s.workloadDomains]);
  const o = T((n) => n.assignHostToSite);
  const l = T((n) => n.setHostPlacement);
  const x = T((n) => n.autoDistributeHostsToRacks);
  const j = T((n) => n.toggleClusterStretched);
  const a = T((n) => n.toggleWorkloadDomainStretched);
  const C = I.useMemo(() => {
    const n = s.managementDomain.clusters.reduce((H, re) => H + re.hostCount, 0);
    const t = s.workloadDomains.reduce((H, re) => H + re.clusters.reduce((Q, de) => Q + de.hostCount, 0), 0);
    const w = s.workloadDomains.reduce(
      (H, re) => H + (re.storageClusters ?? []).reduce((Q, de) => Q + de.hostCount, 0),
      0,
    );
    const v = n + t + w;
    const K = m == null ? undefined : m.availabilityZones;
    let S = 0;
    if (K != null && K.enabled && K.zones) {
      for (const H of K.zones) {
        if (H.racks && H.racks.length > 0) {
          S += H.racks.length;
        } else if (H.rackCount > 0) {
          S += H.rackCount;
        }
      }
    }
    if (S === 0) {
      S = Math.ceil(v / Ge);
    }
    const ve = S * Ge;
    if (v > ve) {
      return {
        totalHosts: v,
        totalRacks: S,
        totalCapacity: ve,
        overflow: v - ve,
      };
    } else {
      return null;
    }
  }, [s.managementDomain.clusters, s.workloadDomains, m == null ? undefined : m.availabilityZones]);
  const [B, O] = I.useState({});
  const [Y, r] = I.useState({});
  const [N, c] = I.useState({});
  const M = (n) => {
    O((t) => ({
      ...t,
      [n]: !t[n],
    }));
  };
  const u = (n) => {
    r((t) => ({
      ...t,
      [n]: !t[n],
    }));
  };
  return (
    <div className="p-8">
      <div className="flex items-center gap-3 mb-8">
        <h1 className="text-3xl font-bold text-blueprint-white">Domains & Clusters</h1>
        {f && (
          <div className="flex items-center gap-2 px-3 py-1 bg-blueprint-cyan/10 border border-blueprint-cyan/30 rounded-full">
            <_Component1 size={16} className="text-blueprint-cyan" />
            <span className="text-sm text-blueprint-cyan font-medium">
              {s.instanceName}
              {!s.isFleetInstance && " (Primary)"}
            </span>
          </div>
        )}
      </div>
      {C && (
        <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-lg flex items-start gap-3">
          <_Component2 size={20} className="text-red-400 mt-0.5 shrink-0" />
          <div className="text-sm">
            <p className="text-red-400 font-semibold">Rack Capacity Exceeded</p>
            <p className="text-blueprint-text-secondary mt-1">
              You have <span className="text-red-400 font-mono font-bold">{C.totalHosts}</span> hosts but only{" "}
              <span className="text-blueprint-white font-mono">{C.totalRacks}</span> rack{C.totalRacks !== 1 ? "s" : ""}{" "}
              configured ({C.totalCapacity} slots at {Ge} hosts/rack). You need{" "}
              <span className="text-red-400 font-mono font-bold">{Math.ceil(C.totalHosts / Ge)}</span> racks to
              accommodate all hosts, or reduce the host count by {C.overflow}.
            </p>
          </div>
        </div>
      )}
      <_Component10
        managementDomain={s.managementDomain}
        expandedClusters={B}
        onToggleClusterExpanded={M}
        onAddCluster={() => {
          const n = crypto.randomUUID();
          b({
            id: n,
          });
          O((t) => ({
            ...t,
            [n]: true,
          }));
        }}
        onUpdateCluster={A}
        onRemoveCluster={d}
        onUpdateHostCount={G}
        onUpdateHostSpec={h}
        onUpdateStorage={g}
        onUpdateClusterHosts={q}
        managementSubnet={s.networkConfig.management.subnet}
        dnsDomain={p}
        vmotionSubnet={s.networkConfig.vmotion.subnet}
        vtepSubnet={s.networkConfig.nsxOverlay.subnet}
        vsanSubnet={s.networkConfig.vsan.subnet}
        managementGateway={s.networkConfig.management.gateway}
        vmotionGateway={s.networkConfig.vmotion.gateway}
        vtepGateway={s.networkConfig.nsxOverlay.gateway}
        vsanGateway={s.networkConfig.vsan.gateway}
        nfsSubnet={s.networkConfig.nfs && s.networkConfig.nfs.subnet}
        nfsGateway={s.networkConfig.nfs && s.networkConfig.nfs.gateway}
        onUpdateSegmentGateway={oe}
        stretchedClusterEnabled={(k = m == null ? undefined : m.stretchedCluster) == null ? undefined : k.enabled}
        enterpriseStretchedConfigured={(R = m == null ? undefined : m.stretchedCluster) != null && !!R.enabled}
        onToggleClusterStretched={j}
        preferredSiteName={
          (ee = (W = m == null ? undefined : m.stretchedCluster) == null ? undefined : W.preferredSite) == null
            ? undefined
            : ee.name
        }
        secondarySiteName={
          (i = (V = m == null ? undefined : m.stretchedCluster) == null ? undefined : V.secondarySite) == null
            ? undefined
            : i.name
        }
        onHostSiteChange={(n, t, w) => o(n, t, w)}
        availabilityZones={(E = m == null ? undefined : m.availabilityZones) == null ? undefined : E.zones}
        onHostPlacementChange={(n, t, w) => l(n, w, t)}
        onAutoAssignHosts={(n) => x(n)}
        onAddClusterStorage={(n) => X(n)}
        onUpdateClusterStorage={(n, t, w) => U(n, t, w)}
        onRemoveClusterStorage={(n, t) => me(n, t)}
        onSetStorageModel={_}
        onAddStorageCluster={() => Z()}
        onUpdateStorageCluster={ie}
        onRemoveStorageCluster={ge}
        faultDomains={(z = m == null ? undefined : m.faultDomains) == null ? undefined : z.domains}
      />
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-blueprint-white">Workload Domains</h2>
        <button
          onClick={() => ne()}
          disabled={vcfx.isConsolidated(s)}
          title={vcfx.isConsolidated(s) ? "Consolidated design: workloads run in the management domain" : undefined}
          className="flex items-center gap-2 px-4 py-2 bg-blueprint-cyan text-blueprint-bg font-medium rounded-lg hover:bg-blueprint-cyan/90 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <$e size={20} />
          Add Domain
        </button>
      </div>
      {vcfx.consolidatedWldNotice({
        jsx: e,
        view: s,
      })}
      {s.workloadDomains.length === 0 && vcfx.isConsolidated(s) ? null : s.workloadDomains.length === 0 ? (
        <div className="bg-blueprint-bg-card rounded-xl border-2 border-dashed border-blueprint-border p-8 text-center">
          <p className="text-blueprint-text-dim mb-4">No workload domains configured</p>
          <button onClick={() => ne()} className="text-blueprint-cyan hover:text-blueprint-white transition-colors">
            Add workload domain
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {s.workloadDomains.map((n, t) => {
            var S;
            var ve;
            var H;
            var re;
            var Q;
            var de;
            var Ee;
            var Ae;
            var He;
            const w = s.managementDomain.clusters.reduce((P, L) => P + L.hostCount, 0);
            const v = s.workloadDomains
              .slice(0, t)
              .reduce((P, L) => P + L.clusters.reduce((Ce, _t) => Ce + _t.hostCount, 0), 0);
            const K = w + v;
            return (
              <_Component11
                workloadDomain={n}
                expandedClusters={B}
                isExpanded={Y[n.id] || false}
                activeTab={N[n.id] || "clusters"}
                networkGateway={s.networkConfig.management.gateway}
                managementSubnet={s.networkConfig.management.subnet}
                applianceSubnet={(S = s.networkConfig.applianceManagement) == null ? undefined : S.subnet}
                managementApplianceIPs={s.managementDomain.applianceIPs}
                occupiedIPs={ce}
                dnsDomain={p}
                // Host networks come from the domain's own WLD Network page; its vCenter and NSX
                // appliances (managementSubnet above) stay on the management domain's network.
                hostManagementSubnet={wldNet(n, "management").subnet}
                vmotionSubnet={wldNet(n, "vmotion").subnet}
                vtepSubnet={wldNet(n, "nsxOverlay").subnet}
                vsanSubnet={wldNet(n, "vsan").subnet}
                nfsSubnet={wldNet(n, "nfs").subnet}
                managementGateway={wldNet(n, "management").gateway}
                vmotionGateway={wldNet(n, "vmotion").gateway}
                vtepGateway={wldNet(n, "nsxOverlay").gateway}
                vsanGateway={wldNet(n, "vsan").gateway}
                nfsGateway={wldNet(n, "nfs").gateway}
                onUpdateSegmentGateway={(seg, gw) => updateWldSegment(n.id, seg, { gateway: gw })}
                startingHostIndex={K}
                onToggleExpanded={() => u(n.id)}
                onSetActiveTab={(P) =>
                  c((L) => ({
                    ...L,
                    [n.id]: P,
                  }))
                }
                onToggleClusterExpanded={M}
                onUpdateDomain={(P) => pe(n.id, P)}
                onRemoveDomain={() => ae(n.id)}
                onAddCluster={() => {
                  const P = crypto.randomUUID();
                  te(n.id, {
                    id: P,
                  });
                  O((L) => ({
                    ...L,
                    [`${n.id}-${P}`]: true,
                  }));
                }}
                onUpdateCluster={(P, L) => xe(n.id, P, L)}
                onRemoveCluster={(P) => ue(n.id, P)}
                onUpdateClusterHosts={(P, L) => y(n.id, P, L)}
                onUpdateApplianceIPs={(P) => D(n.id, P)}
                stretchedClusterEnabled={((ve = n.stretchedCluster) == null ? undefined : ve.enabled) || false}
                enterpriseStretchedConfigured={(H = m == null ? undefined : m.stretchedCluster) != null && !!H.enabled}
                onToggleStretched={(P) => a(n.id, P)}
                onToggleClusterStretched={j}
                preferredSiteName={
                  (Q = (re = m == null ? undefined : m.stretchedCluster) == null ? undefined : re.preferredSite) == null
                    ? undefined
                    : Q.name
                }
                secondarySiteName={
                  (Ee = (de = m == null ? undefined : m.stretchedCluster) == null ? undefined : de.secondarySite) ==
                  null
                    ? undefined
                    : Ee.name
                }
                onHostSiteChange={(P, L, Ce) => o(P, L, Ce)}
                availabilityZones={(Ae = m == null ? undefined : m.availabilityZones) == null ? undefined : Ae.zones}
                onHostPlacementChange={(P, L, Ce) => l(P, Ce, L)}
                onAutoAssignHosts={(P) => x(P)}
                onAddClusterStorage={(P) => se(n.id, P)}
                onUpdateClusterStorage={(P, L, Ce) => F(n.id, P, L, Ce)}
                onRemoveClusterStorage={(P, L) => $(n.id, P, L)}
                onSetStorageModel={(P) => fe(n.id, P)}
                onAddStorageCluster={() => ye(n.id)}
                onUpdateStorageCluster={(P, L) => Se(n.id, P, L)}
                onRemoveStorageCluster={(P) => be(n.id, P)}
                faultDomains={(He = m == null ? undefined : m.faultDomains) == null ? undefined : He.domains}
                onUpdateSupervisor={(P, L) => je(n.id, P, L)}
                key={n.id}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
export { Ss as default };
