import { vcfx } from "../vcfx/runtime.js";
import { j as jsxRuntime } from "../vendor/reactflow.js";
import {
  a as useDesignStore,
  i as supportsClusterOrigin,
  e as clusterOriginOrDefault,
  C as CLUSTER_ORIGIN_LABELS,
  g as defaultManagementComponents,
  D as DEFAULT_DNS_DOMAIN,
  b as isVcf91,
  V as VCENTER_SIZES,
  c as applyVcenterSize,
  N as NSX_MANAGER_SIZES,
  d as applyNsxManagerSize,
  S as SUPERVISOR_CONTROL_PLANE_SIZES,
  L as Link,
  f as useActiveInstance,
  h as useFleetEnabled,
  j as useEnterpriseConfig,
  k as dnsDomainOf,
} from "../main.jsx";
import {
  ar as Database,
  e as Plus,
  g as Trash2,
  F as FlaskConical,
  r as React,
  T as TriangleAlert,
  q as Server,
  ab as ChevronUp,
  C as ChevronDown,
  W as WandSparkles,
  N as Network,
  ai as Shield,
  z as Layers,
  I as Container,
  aK as Boxes,
  v as Settings,
  aC as ExternalLink,
  d as Cloud,
} from "../vendor/icons.js";
import {
  V as VsanEsaBadge,
  O as CustomValueNote,
  M as MemoryTieringSettings,
  E as ClusterHostTable,
  S as StorageClusterList,
} from "./StorageClusterPanel.jsx";
import { g as clusterStorageType, h as hasOwnStorageType } from "../lib/clusterStorage.jsx";
import { p as parseCidrBase, i as isValidIpv4, c as defaultGatewayFor } from "../lib/hostAutofill.jsx";
import "../vendor/cjs-helpers.js";
function ClusterOriginSelect({ clusterId, origin, onChange }) {
  const version = useDesignStore((state) => state.design.version);
  const posture = useDesignStore((state) => state.design.posture);
  if (!supportsClusterOrigin(version, posture)) {
    return null;
  }
  const effectiveOrigin = clusterOriginOrDefault(origin);
  return (
    <div>
      <label
        htmlFor={`cluster-origin-${clusterId}`}
        className="block text-sm font-medium text-blueprint-text-secondary mb-1"
      >
        Cluster Origin
      </label>
      <select
        id={`cluster-origin-${clusterId}`}
        value={effectiveOrigin}
        onChange={(event) => onChange(event.target.value)}
        className="bp-input w-full"
      >
        {Object.keys(CLUSTER_ORIGIN_LABELS).map((originKey) => (
          <option value={originKey} key={originKey}>
            {CLUSTER_ORIGIN_LABELS[originKey]}
          </option>
        ))}
      </select>
      {effectiveOrigin === "imported" && (
        <p className="mt-1 text-xs text-blueprint-text-secondary">
          Host add/remove for this cluster stays in the native vSphere Client.
        </p>
      )}
    </div>
  );
}
const ADDITIONAL_STORAGE_FTT_OPTIONS = [0, 1, 2, 3];
function additionalStorageHint(primaryStorageType) {
  const protocol = primaryStorageType
    ? {
        "fc-vmfs": "FC",
        nfs: "NFS",
        iscsi: "iSCSI",
        fcoe: "FCoE",
        "nvme-tcp": "NVMe-oTCP",
        "nvme-fc": "NVMe-oFC",
      }[primaryStorageType]
    : undefined;
  if (protocol) {
    return `Production ${protocol} clusters usually mount several datastores — add each additional one here.`;
  } else {
    return "A cluster can have more than one datastore — add each additional datastore (e.g. a second FC or NFS datastore) here.";
  }
}
function AdditionalStorageList({
  clusterId,
  additionalStorage,
  onAdd,
  onUpdate,
  onRemove,
  accentColor = "blueprint-cyan",
  primaryStorageType,
}) {
  if (additionalStorage.length === 0) {
    return (
      <div className="mt-4 pt-3 border-t border-blueprint-border/50">
        <button
          onClick={onAdd}
          className={`flex items-center gap-2 px-3 py-1.5 text-xs bg-${accentColor}/10 text-${accentColor} border border-${accentColor}/30 rounded-sm hover:bg-${accentColor}/20 transition-colors`}
        >
          <Database size={14} />
          Add Additional Storage
        </button>
        <p className="mt-1.5 text-xs text-blueprint-text-dim">{additionalStorageHint(primaryStorageType)}</p>
      </div>
    );
  } else {
    return (
      <div className="mt-4 pt-3 border-t border-blueprint-border/50">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Database size={14} className={`text-${accentColor}`} />
            <span className="text-sm font-medium text-blueprint-text-secondary">Additional Storage</span>
            <span className={`px-1.5 py-0.5 text-xs bg-${accentColor}/20 text-${accentColor} rounded-sm`}>
              {additionalStorage.length}
            </span>
          </div>
          <button
            onClick={onAdd}
            className={`flex items-center gap-1 px-2 py-1 text-xs bg-${accentColor}/10 text-${accentColor} border border-${accentColor}/30 rounded-sm hover:bg-${accentColor}/20 transition-colors`}
          >
            <Plus size={12} />
            Add
          </button>
        </div>
        <div className="space-y-3">
          {additionalStorage.map((storage, index) => (
            <div
              className="border border-blueprint-border/50 rounded-lg p-3 bg-blueprint-bg-hover/50"
              key={`${clusterId}-additional-${index}`}
            >
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-medium text-blueprint-text-dim uppercase tracking-wider">
                  Additional Storage #{index + 1}
                </span>
                <button
                  onClick={() => onRemove(index)}
                  className="p-1 text-blueprint-text-dim hover:text-blueprint-amber transition-colors"
                  title="Remove storage"
                >
                  <Trash2 size={14} />
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">Storage Type</label>
                  <select
                    value={storage.type}
                    onChange={(event) =>
                      onUpdate(index, {
                        type: event.target.value,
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
                    onFocus={(event) => event.target.select()}
                    value={storage.capacityTB}
                    onChange={(event) =>
                      onUpdate(index, {
                        capacityTB: parseInt(event.target.value) || 1,
                      })
                    }
                    className="bp-input w-full text-sm"
                  />
                </div>
                {(storage.type === "vsan-osa" || storage.type === "vsan-esa") && (
                  <div>
                    <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                      Failures to Tolerate
                    </label>
                    <select
                      value={storage.ftt}
                      onChange={(event) =>
                        onUpdate(index, {
                          ftt: parseInt(event.target.value),
                        })
                      }
                      className="bp-input w-full text-sm"
                    >
                      {storage.ftt !== undefined &&
                        Number.isFinite(storage.ftt) &&
                        !ADDITIONAL_STORAGE_FTT_OPTIONS.includes(storage.ftt) && (
                          <option value={storage.ftt}>FTT={storage.ftt} (imported)</option>
                        )}
                      {ADDITIONAL_STORAGE_FTT_OPTIONS.map((ftt) => (
                        <option value={ftt} key={ftt}>
                          FTT={ftt}
                        </option>
                      ))}
                    </select>
                  </div>
                )}
                {(storage.type === "vsan-osa" || storage.type === "vsan-esa") && (
                  <div>
                    <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">RAID Type</label>
                    <select
                      value={storage.raidType}
                      onChange={(event) =>
                        onUpdate(index, {
                          raidType: event.target.value,
                        })
                      }
                      className="bp-input w-full text-sm"
                    >
                      <option value="raid1">RAID-1 (Mirroring)</option>
                      <option value="raid5">RAID-5 (Erasure Coding)</option>
                      <option value="raid6">RAID-6 (Erasure Coding)</option>
                    </select>
                    <VsanEsaBadge storage={storage} />
                  </div>
                )}
                {storage.type === "nfs" && (
                  <jsxRuntime.Fragment>
                    <div>
                      <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                        NFS Version
                      </label>
                      <select
                        value={storage.nfsVersion || "v3"}
                        onChange={(event) =>
                          onUpdate(index, {
                            nfsVersion: event.target.value,
                            ...(event.target.value === "v3"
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
                        value={storage.nfsServer || ""}
                        onChange={(event) =>
                          onUpdate(index, {
                            nfsServer: event.target.value,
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
                        value={storage.nfsExportPath || ""}
                        onChange={(event) =>
                          onUpdate(index, {
                            nfsExportPath: event.target.value,
                          })
                        }
                        placeholder="/exports/datastore"
                        className="bp-input w-full text-sm"
                      />
                    </div>
                    {storage.nfsVersion === "v4.1" && (
                      <jsxRuntime.Fragment>
                        <div className="md:col-span-2">
                          <label className="flex items-center gap-2 text-xs font-medium text-blueprint-text-secondary cursor-pointer">
                            <input
                              type="checkbox"
                              checked={storage.nfsMultipathEnabled || false}
                              onChange={(event) =>
                                onUpdate(index, {
                                  nfsMultipathEnabled: event.target.checked,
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
                              checked={storage.nfsKerberosEnabled || false}
                              onChange={(event) =>
                                onUpdate(index, {
                                  nfsKerberosEnabled: event.target.checked,
                                })
                              }
                              className="rounded-sm border-blueprint-border text-blueprint-cyan focus:ring-blueprint-cyan"
                            />
                            Enable Kerberos Authentication
                          </label>
                        </div>
                        {storage.nfsKerberosEnabled && (
                          <jsxRuntime.Fragment>
                            <div>
                              <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                                Kerberos Realm
                              </label>
                              <input
                                type="text"
                                value={storage.nfsKerberosRealm || ""}
                                onChange={(event) =>
                                  onUpdate(index, {
                                    nfsKerberosRealm: event.target.value,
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
                                value={storage.nfsKerberosKdc || ""}
                                onChange={(event) =>
                                  onUpdate(index, {
                                    nfsKerberosKdc: event.target.value,
                                  })
                                }
                                placeholder="kdc.corp.example.com"
                                className="bp-input w-full text-sm"
                              />
                            </div>
                          </jsxRuntime.Fragment>
                        )}
                      </jsxRuntime.Fragment>
                    )}
                  </jsxRuntime.Fragment>
                )}
                {storage.type === "fc-vmfs" && (
                  <jsxRuntime.Fragment>
                    <div>
                      <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                        FC Datastore Name
                      </label>
                      <input
                        type="text"
                        value={storage.fcDatastoreName || ""}
                        onChange={(event) =>
                          onUpdate(index, {
                            fcDatastoreName: event.target.value,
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
                        value={storage.fcWwn || ""}
                        onChange={(event) =>
                          onUpdate(index, {
                            fcWwn: event.target.value,
                          })
                        }
                        placeholder="50:00:09:72:08:00:00:01"
                        className="bp-input w-full text-sm"
                      />
                    </div>
                  </jsxRuntime.Fragment>
                )}
                {storage.type === "iscsi" && (
                  <jsxRuntime.Fragment>
                    <div>
                      <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                        Datastore Name
                      </label>
                      <input
                        type="text"
                        value={storage.iscsiDatastoreName || ""}
                        onChange={(event) =>
                          onUpdate(index, {
                            iscsiDatastoreName: event.target.value,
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
                        value={storage.iscsiTargetIp || ""}
                        onChange={(event) =>
                          onUpdate(index, {
                            iscsiTargetIp: event.target.value,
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
                        value={storage.iscsiTargetIqn || ""}
                        onChange={(event) =>
                          onUpdate(index, {
                            iscsiTargetIqn: event.target.value,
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
                          checked={storage.iscsiChapEnabled || false}
                          onChange={(event) =>
                            onUpdate(index, {
                              iscsiChapEnabled: event.target.checked,
                            })
                          }
                          className="rounded-sm border-blueprint-border text-blueprint-cyan focus:ring-blueprint-cyan"
                        />
                        Enable CHAP Authentication
                      </label>
                    </div>
                    {storage.iscsiChapEnabled && (
                      <jsxRuntime.Fragment>
                        <div>
                          <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                            CHAP Username
                          </label>
                          <input
                            type="text"
                            value={storage.iscsiChapUsername || ""}
                            onChange={(event) =>
                              onUpdate(index, {
                                iscsiChapUsername: event.target.value,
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
                            value={storage.iscsiChapSecret || ""}
                            onChange={(event) =>
                              onUpdate(index, {
                                iscsiChapSecret: event.target.value,
                              })
                            }
                            placeholder="••••••••"
                            className="bp-input w-full text-sm"
                          />
                        </div>
                      </jsxRuntime.Fragment>
                    )}
                  </jsxRuntime.Fragment>
                )}
                {storage.type === "fcoe" && (
                  <jsxRuntime.Fragment>
                    <div>
                      <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                        Datastore Name
                      </label>
                      <input
                        type="text"
                        value={storage.fcoeDatastoreName || ""}
                        onChange={(event) =>
                          onUpdate(index, {
                            fcoeDatastoreName: event.target.value,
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
                        value={storage.fcoeVlanId || ""}
                        onChange={(event) =>
                          onUpdate(index, {
                            fcoeVlanId: parseInt(event.target.value) || undefined,
                          })
                        }
                        placeholder="100"
                        className="bp-input w-full text-sm"
                      />
                    </div>
                  </jsxRuntime.Fragment>
                )}
                {storage.type === "nvme-tcp" && (
                  <jsxRuntime.Fragment>
                    <div>
                      <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                        Datastore / Namespace
                      </label>
                      <input
                        type="text"
                        value={storage.nvmeTcpDatastoreName || ""}
                        onChange={(event) =>
                          onUpdate(index, {
                            nvmeTcpDatastoreName: event.target.value,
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
                        value={storage.nvmeTcpTargetIp || ""}
                        onChange={(event) =>
                          onUpdate(index, {
                            nvmeTcpTargetIp: event.target.value,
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
                        value={storage.nvmeTcpSubsystemNqn || ""}
                        onChange={(event) =>
                          onUpdate(index, {
                            nvmeTcpSubsystemNqn: event.target.value,
                          })
                        }
                        placeholder="nqn.2024-01.com.storage:vcf-subsys"
                        className="bp-input w-full text-sm"
                      />
                    </div>
                  </jsxRuntime.Fragment>
                )}
                {storage.type === "nvme-fc" && (
                  <jsxRuntime.Fragment>
                    <div>
                      <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                        Datastore / Namespace
                      </label>
                      <input
                        type="text"
                        value={storage.nvmeFcDatastoreName || ""}
                        onChange={(event) =>
                          onUpdate(index, {
                            nvmeFcDatastoreName: event.target.value,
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
                        value={storage.nvmeFcTargetNqn || ""}
                        onChange={(event) =>
                          onUpdate(index, {
                            nvmeFcTargetNqn: event.target.value,
                          })
                        }
                        placeholder="nqn.2024-01.com.storage:vcf-target"
                        className="bp-input w-full text-sm"
                      />
                    </div>
                  </jsxRuntime.Fragment>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>
    );
  }
}
const OVERSIZED_HOST_CHECK_MAX_HOSTS = 6;
function oversizedHostRequirements(domain) {
  if (domain.clusters.length > 1) {
    return null;
  }
  const cluster = domain.clusters[0];
  if (!cluster || cluster.hostCount >= OVERSIZED_HOST_CHECK_MAX_HOSTS || !cluster.hostSpec) {
    return null;
  }
  const coresPerHost = cluster.hostSpec.cpuSockets * cluster.hostSpec.coresPerSocket;
  const ramGB = cluster.hostSpec.ramGB;
  const highRam = ramGB > 256;
  const highCores = coresPerHost > 30;
  if (!highRam && !highCores) {
    return null;
  }
  const reasons = [];
  if (highRam) {
    reasons.push(`${ramGB} GB RAM per host`);
  }
  if (highCores) {
    reasons.push(`${coresPerHost} physical cores per host`);
  }
  return reasons.join(" and ");
}
function productionMinHosts(version, isManagement = false) {
  const defaults = defaultManagementComponents(version);
  if (isManagement) {
    return defaults.sddcManager.minHostsManagement;
  } else {
    return defaults.vsan.minHostsStandard;
  }
}
function isBelowProductionMin(hostCount, version, labMode, isManagement = false) {
  return !!labMode && hostCount < productionMinHosts(version, isManagement);
}
function BelowProdMinBadge({ minHosts }) {
  return (
    <span
      title={`Fewer hosts than the production minimum (${minHosts}). Allowed only because Lab Mode is on.`}
      className="flex items-center gap-1 px-2 py-0.5 rounded-sm border border-amber-500/60 bg-amber-500/10 text-amber-500 text-xs font-medium shrink-0"
    >
      <FlaskConical size={11} />
      below prod min
    </span>
  );
}
const CPU_SOCKET_OPTIONS = [1, 2, 4];
const CORES_PER_SOCKET_OPTIONS = [8, 12, 16, 24, 32, 48, 64, 96, 128];
const RAM_GB_OPTIONS = [256, 384, 512, 768, 1024, 1536, 2048];
const FTT_OPTIONS = [0, 1, 2, 3];
const NVME_DEVICE_COUNT_OPTIONS = [2, 4, 6, 8, 10, 12, 16, 24];
const NVME_DEVICE_SIZE_OPTIONS = [400, 800, 1600, 3200, 3840, 6400, 7680, 15360];
const DISK_GROUP_OPTIONS = [1, 2, 3, 4, 5];
const CAPACITY_DISKS_PER_GROUP_OPTIONS = [1, 2, 3, 4, 5, 6, 7, 8, 10, 12];
const CAPACITY_DISK_SIZE_OPTIONS = [400, 800, 1200, 1600, 3200, 3840, 6400, 7680, 12000, 15360];
const STORAGE_TYPE_OPTIONS = ["vsan-esa", "vsan-osa", "fc-vmfs", "nfs"];
const STORAGE_TYPE_LABELS = {
  "vsan-esa": "vSAN ESA",
  "vsan-osa": "vSAN OSA",
  "fc-vmfs": "FC-VMFS",
  nfs: "NFS",
  iscsi: "iSCSI",
  fcoe: "FCoE",
  "nvme-tcp": "NVMe-oTCP",
  "nvme-fc": "NVMe-oFC",
};
const formatRamGB = (gb) => (gb >= 1024 ? `${gb} GB (${Number((gb / 1024).toFixed(1))} TB)` : `${gb} GB`);
const formatFtt = (ftt) =>
  ftt === 0 ? "FTT=0 (No redundancy)" : `FTT=${ftt} (Tolerate ${ftt} failure${ftt > 1 ? "s" : ""})`;
const formatDiskSize = (gb) => (gb >= 1000 ? `${(gb / 1024).toFixed(1).replace(".0", "")} TB` : `${gb} GB`);
function HostCountInput({ value, min, max, onChange, label, hint }) {
  const [draft, setDraft] = React.useState(String(value));
  React.useEffect(() => setDraft(String(value)), [value]);
  const commit = () => {
    const parsed = parseInt(draft);
    if (parsed === value) {
      setDraft(String(value));
      return;
    }
    const clamped = isNaN(parsed) || parsed < min ? min : Math.min(parsed, max);
    setDraft(String(clamped));
    onChange(clamped);
  };
  return (
    <div>
      <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">{label}</label>
      <input
        type="text"
        inputMode="numeric"
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        onFocus={(event) => event.target.select()}
        onBlur={commit}
        onKeyDown={(event) => {
          if (event.key === "Enter") {
            commit();
          }
        }}
        className="bp-input w-full"
      />
      <p className="text-xs text-blueprint-text-dim mt-1">{hint}</p>
    </div>
  );
}
function ManagementDomainClusters({
  managementDomain,
  expandedClusters,
  onToggleClusterExpanded,
  onAddCluster,
  onUpdateCluster,
  onRemoveCluster,
  onUpdateHostCount,
  onUpdateHostSpec,
  onUpdateStorage,
  onUpdateClusterHosts,
  managementSubnet,
  dnsDomain,
  vmotionSubnet,
  vtepSubnet,
  vsanSubnet,
  managementGateway,
  vmotionGateway,
  vtepGateway,
  vsanGateway,
  nfsSubnet,
  nfsGateway,
  onUpdateSegmentGateway,
  stretchedClusterEnabled,
  enterpriseStretchedConfigured,
  onToggleClusterStretched,
  preferredSiteName,
  secondarySiteName,
  onHostSiteChange,
  availabilityZones,
  onHostPlacementChange,
  onAutoAssignHosts,
  onAddClusterStorage,
  onUpdateClusterStorage,
  onRemoveClusterStorage,
  onSetStorageModel,
  onAddStorageCluster,
  onUpdateStorageCluster,
  onRemoveStorageCluster,
  faultDomains,
}) {
  const labMode = useDesignStore((state) => state.design.labMode);
  const version = useDesignStore((state) => state.design.version);
  const deploymentModel = useDesignStore((state) => state.design.vcfmsDeploymentModel);
  const minHosts = vcfx.mgmtMinHosts({ version, deploymentModel, labMode, domain: managementDomain });
  const totals = React.useMemo(() => {
    const clusters = managementDomain.clusters;
    return {
      clusterCount: clusters.length,
      totalHosts: clusters.reduce((sum, cluster) => sum + cluster.hostCount, 0),
      totalCpu: clusters.reduce(
        (sum, cluster) => sum + cluster.hostCount * cluster.hostSpec.cpuSockets * cluster.hostSpec.coresPerSocket,
        0,
      ),
      totalRamTB: (
        clusters.reduce((sum, cluster) => sum + cluster.hostCount * cluster.hostSpec.ramGB, 0) / 1024
      ).toFixed(1),
    };
  }, [managementDomain.clusters]);
  const oversizedHostNote = React.useMemo(() => oversizedHostRequirements(managementDomain), [managementDomain]);
  return (
    <div className="bp-card p-6 mb-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-semibold text-blueprint-white flex items-center gap-2">
          <div className="w-3 h-3 bg-blueprint-cyan rounded-full shadow-[0_0_8px_rgba(0,206,209,0.5)]" />
          {vcfx.mgmtTitle({
            jsx: jsxRuntime,
            domain: managementDomain,
          })}
        </h2>
        <div className="flex items-center gap-3">
          {vcfx.architectureToggle({
            jsx: jsxRuntime,
            domain: managementDomain,
          })}
          <span className="text-xs text-blueprint-text-dim">Capacity-driven cluster scaling</span>
          <button
            onClick={onAddCluster}
            className="flex items-center gap-2 px-3 py-1.5 text-sm bg-blueprint-cyan/10 text-blueprint-cyan border border-blueprint-cyan/30 rounded-lg hover:bg-blueprint-cyan/20 transition-colors"
            title="Add a second cluster for capacity isolation (e.g., separate Operations/Automation workloads)"
          >
            <Plus size={16} />
            Add Cluster
          </button>
        </div>
      </div>
      {vcfx.consolidatedBanner({
        jsx: jsxRuntime,
        domain: managementDomain,
      })}
      {oversizedHostNote && (
        <div className="mb-4 p-3 bg-blueprint-amber/10 border border-blueprint-amber/30 rounded-lg flex items-start gap-3">
          <TriangleAlert size={18} className="text-blueprint-amber mt-0.5 shrink-0" />
          <div className="text-sm">
            <p className="text-blueprint-amber font-medium">High per-host resource requirements detected</p>
            <p className="text-blueprint-text-secondary mt-1">
              Current configuration requires {oversizedHostNote}. Consider adding a second cluster to isolate
              Operations/Automation workloads, or increasing the host count to distribute the load across more hosts.
            </p>
          </div>
        </div>
      )}
      <div className="space-y-4 mb-6">
        {managementDomain.clusters.map((cluster, clusterIndex) => {
          var stretchedForToggle;
          var stretchedForLabel;
          var stretchedForHostTable;
          return (
            <div className="border border-blueprint-border rounded-lg bg-blueprint-bg" key={cluster.id}>
              <div
                className="flex items-center justify-between p-3 bg-blueprint-bg-hover rounded-t-lg cursor-pointer"
                onClick={() => onToggleClusterExpanded(cluster.id)}
              >
                <div className="flex items-center gap-3">
                  <Server size={18} className="text-blueprint-cyan" />
                  <div>
                    <input
                      type="text"
                      value={cluster.name}
                      onChange={(event) => {
                        event.stopPropagation();
                        onUpdateCluster(cluster.id, {
                          name: event.target.value,
                        });
                      }}
                      onClick={(event) => event.stopPropagation()}
                      className="font-medium bg-transparent text-blueprint-white border-b border-transparent hover:border-blueprint-border focus:border-blueprint-cyan focus:outline-hidden"
                    />
                    <div className="text-xs text-blueprint-text-dim bp-mono">
                      {cluster.hostCount} hosts *{" "}
                      {cluster.hostSpec.cpuSockets * cluster.hostSpec.coresPerSocket * cluster.hostCount} CPU *{" "}
                      {((cluster.hostSpec.ramGB * cluster.hostCount) / 1024).toFixed(1)} TB RAM
                    </div>
                  </div>
                  {clusterIndex === 0 && (
                    <span className="px-2 py-0.5 bg-blueprint-cyan/20 text-blueprint-cyan text-xs font-medium rounded-sm">
                      Primary
                    </span>
                  )}
                  {isBelowProductionMin(cluster.hostCount, version, labMode, true) && (
                    <BelowProdMinBadge minHosts={productionMinHosts(version, true)} />
                  )}
                </div>
                <div className="flex items-center gap-2 text-blueprint-text-secondary">
                  {(() => {
                    const storageTypeName = clusterStorageType(cluster, managementDomain.storageType).type;
                    return storageTypeName === "vsan-osa" || storageTypeName === "vsan-esa";
                  })() && (
                    <div
                      className="flex items-center gap-2 mr-2"
                      onClick={(event) => event.stopPropagation()}
                      title="Toggle stretched vSAN for this cluster"
                    >
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          checked={
                            ((stretchedForToggle = cluster.stretchedCluster) == null
                              ? undefined
                              : stretchedForToggle.enabled) || false
                          }
                          onChange={(event) =>
                            onToggleClusterStretched == null
                              ? undefined
                              : onToggleClusterStretched(cluster.id, event.target.checked)
                          }
                          className="sr-only peer"
                        />
                        <div className="w-9 h-5 bg-blueprint-bg-hover peer-focus:outline-hidden rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:inset-s-[2px] after:bg-blueprint-text-dim after:border-blueprint-border after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blueprint-cyan/60" />
                      </label>
                      <span
                        className={`text-xs font-medium ${(stretchedForLabel = cluster.stretchedCluster) != null && stretchedForLabel.enabled ? "text-blueprint-cyan" : "text-blueprint-text-dim"}`}
                      >
                        Stretched vSAN
                      </span>
                    </div>
                  )}
                  {managementDomain.clusters.length > 1 && (
                    <button
                      onClick={(event) => {
                        event.stopPropagation();
                        onRemoveCluster(cluster.id);
                      }}
                      className="p-1.5 text-blueprint-text-dim hover:text-blueprint-amber transition-colors"
                      title="Remove cluster"
                    >
                      <Trash2 size={16} />
                    </button>
                  )}
                  <span className="p-1 text-blueprint-cyan">
                    {expandedClusters[cluster.id] ? (
                      <ChevronUp size={22} strokeWidth={2.5} />
                    ) : (
                      <ChevronDown size={22} strokeWidth={2.5} />
                    )}
                  </span>
                </div>
              </div>
              {expandedClusters[cluster.id] && (
                <div className="p-4 bg-blueprint-bg">
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    <HostCountInput
                      value={cluster.hostCount}
                      min={minHosts.min}
                      max={64}
                      onChange={(hostCount) => onUpdateHostCount(hostCount, cluster.id)}
                      label="Host Count"
                      hint={minHosts.hint}
                    />
                    <div>
                      <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">
                        pCPU Sockets per Host
                      </label>
                      <select
                        value={cluster.hostSpec.cpuSockets}
                        onChange={(event) =>
                          onUpdateHostSpec(
                            {
                              cpuSockets: parseInt(event.target.value),
                            },
                            cluster.id,
                          )
                        }
                        className="bp-input w-full"
                      >
                        <CustomValueNote
                          value={cluster.hostSpec.cpuSockets}
                          presets={CPU_SOCKET_OPTIONS}
                          format={(sockets) => `${sockets} Socket${sockets > 1 ? "s" : ""}`}
                        />
                        {CPU_SOCKET_OPTIONS.map((sockets) => (
                          <option value={sockets} key={sockets}>
                            {sockets} Socket{sockets > 1 ? "s" : ""}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">
                        Cores per Socket
                      </label>
                      <select
                        value={cluster.hostSpec.coresPerSocket}
                        onChange={(event) =>
                          onUpdateHostSpec(
                            {
                              coresPerSocket: parseInt(event.target.value),
                            },
                            cluster.id,
                          )
                        }
                        className="bp-input w-full"
                      >
                        <CustomValueNote
                          value={cluster.hostSpec.coresPerSocket}
                          presets={CORES_PER_SOCKET_OPTIONS}
                          format={(cores) => `${cores} Cores`}
                        />
                        {CORES_PER_SOCKET_OPTIONS.map((cores) => (
                          <option value={cores} key={cores}>
                            {cores} Cores
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">
                        RAM per Host (GB)
                      </label>
                      <select
                        value={cluster.hostSpec.ramGB}
                        onChange={(event) =>
                          onUpdateHostSpec(
                            {
                              ramGB: parseInt(event.target.value),
                            },
                            cluster.id,
                          )
                        }
                        className="bp-input w-full"
                      >
                        <CustomValueNote
                          value={cluster.hostSpec.ramGB}
                          presets={RAM_GB_OPTIONS}
                          format={(ramGB) => `${ramGB} GB`}
                        />
                        {RAM_GB_OPTIONS.map((ramGB) => (
                          <option value={ramGB} key={ramGB}>
                            {formatRamGB(ramGB)}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="md:col-span-3">
                      <MemoryTieringSettings
                        hostSpec={cluster.hostSpec}
                        hostCount={cluster.hostCount}
                        onChange={(memoryTiering) =>
                          onUpdateHostSpec(
                            {
                              memoryTiering,
                            },
                            cluster.id,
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
                        const storage = clusterStorageType(cluster, managementDomain.storageType);
                        const updateStorage = (updates) => {
                          onUpdateCluster(cluster.id, {
                            storageType: {
                              ...storage,
                              ...updates,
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
                                value={storage.type}
                                onChange={(event) => {
                                  const type = event.target.value;
                                  onUpdateCluster(cluster.id, {
                                    storageType: {
                                      ...storage,
                                      type,
                                    },
                                  });
                                }}
                                className="bp-input w-full"
                              >
                                <CustomValueNote
                                  value={storage.type}
                                  presets={STORAGE_TYPE_OPTIONS}
                                  format={(type) => STORAGE_TYPE_LABELS[type]}
                                />
                                {STORAGE_TYPE_OPTIONS.map((type) => (
                                  <option value={type} key={type}>
                                    {STORAGE_TYPE_LABELS[type]}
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
                                onFocus={(event) => event.target.select()}
                                value={storage.capacityTB}
                                onChange={(event) =>
                                  updateStorage({
                                    capacityTB: parseInt(event.target.value) || 1,
                                  })
                                }
                                className="bp-input w-full"
                              />
                            </div>
                            {(storage.type === "vsan-osa" || storage.type === "vsan-esa" || storage.type === "nfs") && (
                              <div>
                                <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                                  Datastore Name
                                </label>
                                <input
                                  type="text"
                                  data-testid={`datastore-name-mgmt-${clusterIndex}`}
                                  value={storage.datastoreName || ""}
                                  onChange={(event) =>
                                    updateStorage({
                                      datastoreName: event.target.value,
                                    })
                                  }
                                  placeholder={vcfx.datastorePlaceholder(managementDomain, clusterIndex, storage)}
                                  className="bp-input w-full"
                                />
                              </div>
                            )}
                            {(storage.type === "vsan-osa" || storage.type === "vsan-esa") && (
                              <div>
                                <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                                  Failures to Tolerate
                                </label>
                                <select
                                  value={storage.ftt}
                                  onChange={(event) =>
                                    updateStorage({
                                      ftt: parseInt(event.target.value),
                                    })
                                  }
                                  className="bp-input w-full"
                                >
                                  <CustomValueNote
                                    value={storage.ftt}
                                    presets={FTT_OPTIONS}
                                    format={(ftt) => `FTT=${ftt}`}
                                  />
                                  {FTT_OPTIONS.map((ftt) => (
                                    <option value={ftt} key={ftt}>
                                      {formatFtt(ftt)}
                                    </option>
                                  ))}
                                </select>
                              </div>
                            )}
                            {(storage.type === "vsan-osa" || storage.type === "vsan-esa") && (
                              <div>
                                <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                                  RAID Type
                                </label>
                                <select
                                  value={storage.raidType}
                                  onChange={(event) =>
                                    updateStorage({
                                      raidType: event.target.value,
                                    })
                                  }
                                  className="bp-input w-full"
                                >
                                  <option value="raid1">RAID-1 (Mirroring)</option>
                                  <option value="raid5">RAID-5 (Erasure Coding)</option>
                                  <option value="raid6">RAID-6 (Erasure Coding)</option>
                                </select>
                                <VsanEsaBadge storage={storage} />
                              </div>
                            )}
                            {storage.type === "fc-vmfs" && (
                              <jsxRuntime.Fragment>
                                <div>
                                  <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                                    FC Datastore Name
                                  </label>
                                  <input
                                    type="text"
                                    value={storage.fcDatastoreName || ""}
                                    onChange={(event) =>
                                      updateStorage({
                                        fcDatastoreName: event.target.value,
                                      })
                                    }
                                    placeholder={vcfx.datastorePlaceholder(managementDomain, clusterIndex, storage)}
                                    className="bp-input w-full"
                                  />
                                </div>
                                <div>
                                  <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                                    FC Target WWN <span className="text-blueprint-text-dim">(optional)</span>
                                  </label>
                                  <input
                                    type="text"
                                    value={storage.fcWwn || ""}
                                    onChange={(event) =>
                                      updateStorage({
                                        fcWwn: event.target.value,
                                      })
                                    }
                                    placeholder="50:00:09:72:08:00:00:01"
                                    className="bp-input w-full"
                                  />
                                </div>
                              </jsxRuntime.Fragment>
                            )}
                            {storage.type === "nfs" && (
                              <jsxRuntime.Fragment>
                                <div>
                                  <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                                    NFS Version
                                  </label>
                                  <select
                                    value={storage.nfsVersion || "v3"}
                                    onChange={(event) =>
                                      updateStorage({
                                        nfsVersion: event.target.value,
                                        ...(event.target.value === "v3"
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
                                    value={storage.nfsServer || ""}
                                    onChange={(event) =>
                                      updateStorage({
                                        nfsServer: event.target.value,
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
                                    value={storage.nfsExportPath || ""}
                                    onChange={(event) =>
                                      updateStorage({
                                        nfsExportPath: event.target.value,
                                      })
                                    }
                                    placeholder="/exports/vcf-datastore"
                                    className="bp-input w-full"
                                  />
                                </div>
                                {storage.nfsVersion === "v4.1" && (
                                  <jsxRuntime.Fragment>
                                    <div className="md:col-span-3">
                                      <label className="flex items-center gap-2 text-xs font-medium text-blueprint-text-secondary cursor-pointer">
                                        <input
                                          type="checkbox"
                                          checked={storage.nfsMultipathEnabled || false}
                                          onChange={(event) =>
                                            updateStorage({
                                              nfsMultipathEnabled: event.target.checked,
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
                                          checked={storage.nfsKerberosEnabled || false}
                                          onChange={(event) =>
                                            updateStorage({
                                              nfsKerberosEnabled: event.target.checked,
                                            })
                                          }
                                          className="rounded-sm border-blueprint-border text-blueprint-cyan focus:ring-blueprint-cyan"
                                        />
                                        Enable Kerberos Authentication
                                      </label>
                                    </div>
                                    {storage.nfsKerberosEnabled && (
                                      <jsxRuntime.Fragment>
                                        <div>
                                          <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                                            Kerberos Realm
                                          </label>
                                          <input
                                            type="text"
                                            value={storage.nfsKerberosRealm || ""}
                                            onChange={(event) =>
                                              updateStorage({
                                                nfsKerberosRealm: event.target.value,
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
                                            value={storage.nfsKerberosKdc || ""}
                                            onChange={(event) =>
                                              updateStorage({
                                                nfsKerberosKdc: event.target.value,
                                              })
                                            }
                                            placeholder="kdc.corp.example.com"
                                            className="bp-input w-full"
                                          />
                                        </div>
                                      </jsxRuntime.Fragment>
                                    )}
                                  </jsxRuntime.Fragment>
                                )}
                              </jsxRuntime.Fragment>
                            )}
                          </div>
                        );
                      })()}
                    </div>
                    {(() => {
                      const storage = clusterStorageType(cluster, managementDomain.storageType);
                      return storage.type === "vsan-esa" || storage.type === "vsan-osa";
                    })() &&
                      (() => {
                        const devices = cluster.hostSpec.storageDevices;
                        const storage = clusterStorageType(cluster, managementDomain.storageType);
                        const isEsa = storage.type === "vsan-esa";
                        const updateDevices = (updates) => {
                          const nextDevices = {
                            ...(devices || {}),
                            ...updates,
                          };
                          onUpdateHostSpec(
                            {
                              storageDevices: nextDevices,
                            },
                            cluster.id,
                          );
                          let rawCapacityTB;
                          if (isEsa) {
                            const deviceCount = nextDevices.nvmeDevices ?? 4;
                            const deviceSizeGB = nextDevices.nvmeDeviceSizeGB ?? 1600;
                            rawCapacityTB = (deviceCount * deviceSizeGB * cluster.hostCount) / 1024;
                          } else {
                            const diskGroups = nextDevices.diskGroups ?? 1;
                            const disksPerGroup = nextDevices.capacityDisksPerGroup ?? 6;
                            const diskSizeGB = nextDevices.capacityDiskSizeGB ?? 1600;
                            rawCapacityTB = (diskGroups * disksPerGroup * diskSizeGB * cluster.hostCount) / 1024;
                          }
                          const roundedCapacityTB = Math.round(rawCapacityTB * 10) / 10;
                          onUpdateCluster(cluster.id, {
                            storageType: {
                              ...storage,
                              capacityTB: roundedCapacityTB,
                            },
                          });
                        };
                        return (
                          <jsxRuntime.Fragment>
                            {isEsa ? (
                              <jsxRuntime.Fragment>
                                <div>
                                  <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">
                                    NVMe Devices per Host
                                  </label>
                                  <select
                                    value={(devices == null ? undefined : devices.nvmeDevices) ?? 4}
                                    onChange={(event) =>
                                      updateDevices({
                                        nvmeDevices: parseInt(event.target.value),
                                      })
                                    }
                                    className="bp-input w-full"
                                  >
                                    <CustomValueNote
                                      value={(devices == null ? undefined : devices.nvmeDevices) ?? 4}
                                      presets={NVME_DEVICE_COUNT_OPTIONS}
                                      format={(count) => `${count} Devices`}
                                    />
                                    {NVME_DEVICE_COUNT_OPTIONS.map((count) => (
                                      <option value={count} key={count}>
                                        {count} Devices
                                      </option>
                                    ))}
                                  </select>
                                </div>
                                <div>
                                  <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">
                                    NVMe Device Size (GB)
                                  </label>
                                  <select
                                    value={(devices == null ? undefined : devices.nvmeDeviceSizeGB) ?? 1600}
                                    onChange={(event) =>
                                      updateDevices({
                                        nvmeDeviceSizeGB: parseInt(event.target.value),
                                      })
                                    }
                                    className="bp-input w-full"
                                  >
                                    <CustomValueNote
                                      value={(devices == null ? undefined : devices.nvmeDeviceSizeGB) ?? 1600}
                                      presets={NVME_DEVICE_SIZE_OPTIONS}
                                      format={formatDiskSize}
                                    />
                                    {NVME_DEVICE_SIZE_OPTIONS.map((sizeGB) => (
                                      <option value={sizeGB} key={sizeGB}>
                                        {formatDiskSize(sizeGB)}
                                      </option>
                                    ))}
                                  </select>
                                </div>
                              </jsxRuntime.Fragment>
                            ) : (
                              <jsxRuntime.Fragment>
                                <div>
                                  <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">
                                    Disk Groups per Host
                                  </label>
                                  <select
                                    value={(devices == null ? undefined : devices.diskGroups) ?? 1}
                                    onChange={(event) =>
                                      updateDevices({
                                        diskGroups: parseInt(event.target.value),
                                      })
                                    }
                                    className="bp-input w-full"
                                  >
                                    <CustomValueNote
                                      value={(devices == null ? undefined : devices.diskGroups) ?? 1}
                                      presets={DISK_GROUP_OPTIONS}
                                      format={(groups) => `${groups} Group${groups > 1 ? "s" : ""}`}
                                    />
                                    {DISK_GROUP_OPTIONS.map((groups) => (
                                      <option value={groups} key={groups}>
                                        {groups} Group{groups > 1 ? "s" : ""}
                                      </option>
                                    ))}
                                  </select>
                                </div>
                                <div>
                                  <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">
                                    Capacity Disks per Group
                                  </label>
                                  <select
                                    value={(devices == null ? undefined : devices.capacityDisksPerGroup) ?? 6}
                                    onChange={(event) =>
                                      updateDevices({
                                        capacityDisksPerGroup: parseInt(event.target.value),
                                      })
                                    }
                                    className="bp-input w-full"
                                  >
                                    <CustomValueNote
                                      value={(devices == null ? undefined : devices.capacityDisksPerGroup) ?? 6}
                                      presets={CAPACITY_DISKS_PER_GROUP_OPTIONS}
                                      format={(disks) => `${disks} Disk${disks > 1 ? "s" : ""}`}
                                    />
                                    {CAPACITY_DISKS_PER_GROUP_OPTIONS.map((disks) => (
                                      <option value={disks} key={disks}>
                                        {disks} Disk{disks > 1 ? "s" : ""}
                                      </option>
                                    ))}
                                  </select>
                                </div>
                                <div>
                                  <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">
                                    Capacity Disk Size (GB)
                                  </label>
                                  <select
                                    value={(devices == null ? undefined : devices.capacityDiskSizeGB) ?? 1600}
                                    onChange={(event) =>
                                      updateDevices({
                                        capacityDiskSizeGB: parseInt(event.target.value),
                                      })
                                    }
                                    className="bp-input w-full"
                                  >
                                    <CustomValueNote
                                      value={(devices == null ? undefined : devices.capacityDiskSizeGB) ?? 1600}
                                      presets={CAPACITY_DISK_SIZE_OPTIONS}
                                      format={formatDiskSize}
                                    />
                                    {CAPACITY_DISK_SIZE_OPTIONS.map((sizeGB) => (
                                      <option value={sizeGB} key={sizeGB}>
                                        {formatDiskSize(sizeGB)}
                                      </option>
                                    ))}
                                  </select>
                                </div>
                              </jsxRuntime.Fragment>
                            )}
                            <div className="col-span-full text-xs text-blueprint-text-secondary bg-blueprint-bg/40 rounded px-2 py-1">
                              Raw capacity:{" "}
                              <span className="text-blueprint-cyan font-mono">
                                {isEsa
                                  ? `${((((devices == null ? undefined : devices.nvmeDevices) ?? 4) * ((devices == null ? undefined : devices.nvmeDeviceSizeGB) ?? 1600) * cluster.hostCount) / 1024).toFixed(1)} TB`
                                  : `${((((devices == null ? undefined : devices.diskGroups) ?? 1) * ((devices == null ? undefined : devices.capacityDisksPerGroup) ?? 6) * ((devices == null ? undefined : devices.capacityDiskSizeGB) ?? 1600) * cluster.hostCount) / 1024).toFixed(1)} TB`}
                              </span>
                            </div>
                          </jsxRuntime.Fragment>
                        );
                      })()}
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        id={`ha-${cluster.id}`}
                        checked={cluster.haEnabled}
                        onChange={(event) =>
                          onUpdateCluster(cluster.id, {
                            haEnabled: event.target.checked,
                          })
                        }
                        className="w-4 h-4 rounded-sm border-blueprint-border bg-blueprint-bg text-blueprint-cyan focus:ring-blueprint-cyan"
                      />
                      <label htmlFor={`ha-${cluster.id}`} className="text-sm font-medium text-blueprint-text-secondary">
                        HA Enabled
                      </label>
                    </div>
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        id={`drs-${cluster.id}`}
                        checked={cluster.drsEnabled}
                        onChange={(event) =>
                          onUpdateCluster(cluster.id, {
                            drsEnabled: event.target.checked,
                          })
                        }
                        className="w-4 h-4 rounded-sm border-blueprint-border bg-blueprint-bg text-blueprint-cyan focus:ring-blueprint-cyan"
                      />
                      <label
                        htmlFor={`drs-${cluster.id}`}
                        className="text-sm font-medium text-blueprint-text-secondary"
                      >
                        DRS Enabled
                      </label>
                    </div>
                    <ClusterOriginSelect
                      clusterId={cluster.id}
                      origin={cluster.origin}
                      onChange={(origin) =>
                        onUpdateCluster(cluster.id, {
                          origin,
                        })
                      }
                    />
                  </div>
                  {availabilityZones && availabilityZones.length > 0 && onAutoAssignHosts && (
                    <div className="flex justify-end mb-2">
                      <button
                        onClick={() => onAutoAssignHosts(cluster.id)}
                        className="px-3 py-1.5 text-xs font-medium bg-cyan-500/20 text-cyan-400 border border-cyan-500/30 rounded-sm hover:bg-cyan-500/30 transition-colors flex items-center gap-1.5"
                      >
                        <WandSparkles size={14} />
                        Auto-Assign AZ & Rack
                      </button>
                    </div>
                  )}
                  <ClusterHostTable
                    cluster={cluster}
                    onUpdateHosts={onUpdateClusterHosts}
                    managementSubnet={managementSubnet}
                    dnsDomain={dnsDomain}
                    vmotionSubnet={vmotionSubnet}
                    vtepSubnet={vtepSubnet}
                    vsanSubnet={vsanSubnet}
                    managementGateway={managementGateway}
                    vmotionGateway={vmotionGateway}
                    vtepGateway={vtepGateway}
                    vsanGateway={vsanGateway}
                    nfsSubnet={nfsSubnet}
                    nfsGateway={nfsGateway}
                    storageType={clusterStorageType(cluster, managementDomain.storageType).type}
                    onUpdateSegmentGateway={onUpdateSegmentGateway}
                    startingHostIndex={managementDomain.clusters
                      .slice(0, clusterIndex)
                      .reduce((sum, previousCluster) => sum + previousCluster.hostCount, 0)}
                    storageColumnLabel={(() => {
                      const storageTypeName = clusterStorageType(cluster, managementDomain.storageType).type;
                      if (storageTypeName === "nfs") {
                        return "NFS IP";
                      } else if (storageTypeName === "fc-vmfs") {
                        return "Storage IP";
                      } else {
                        return "vSAN IP";
                      }
                    })()}
                    stretchedClusterEnabled={
                      ((stretchedForHostTable = cluster.stretchedCluster) == null
                        ? undefined
                        : stretchedForHostTable.enabled) || stretchedClusterEnabled
                    }
                    preferredSiteName={preferredSiteName}
                    secondarySiteName={secondarySiteName}
                    onHostSiteChange={(hostId, site) =>
                      onHostSiteChange == null ? undefined : onHostSiteChange(hostId, site, cluster.id)
                    }
                    availabilityZones={availabilityZones}
                    onHostPlacementChange={(hostId, placement) =>
                      onHostPlacementChange == null ? undefined : onHostPlacementChange(hostId, placement, cluster.id)
                    }
                  />
                  {onAddClusterStorage && onUpdateClusterStorage && onRemoveClusterStorage && (
                    <AdditionalStorageList
                      clusterId={cluster.id}
                      clusterName={cluster.name}
                      additionalStorage={cluster.additionalStorage || []}
                      onAdd={() => onAddClusterStorage(cluster.id)}
                      onUpdate={(storageIndex, updates) => onUpdateClusterStorage(cluster.id, storageIndex, updates)}
                      onRemove={(storageIndex) => onRemoveClusterStorage(cluster.id, storageIndex)}
                      accentColor="blueprint-cyan"
                      primaryStorageType={clusterStorageType(cluster, managementDomain.storageType).type}
                    />
                  )}
                  {vcfx.isConsolidatedDomain(managementDomain) && (
                    <SupervisorSettings
                      cluster={cluster}
                      domainClusterCount={managementDomain.clusters.length}
                      availabilityZones={availabilityZones}
                      onUpdate={(supervisorUpdates) =>
                        onUpdateCluster(cluster.id, {
                          supervisorCluster: {
                            ...cluster.supervisorCluster,
                            ...supervisorUpdates,
                          },
                        })
                      }
                      onAddCluster={onAddCluster}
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
          {onSetStorageModel && (
            <div className="flex rounded-lg border border-blueprint-border overflow-hidden">
              {["hci", "disaggregated", "mixed"].map((storageModel) => (
                <button
                  onClick={() => onSetStorageModel(storageModel)}
                  className={`px-3 py-1 text-xs font-medium transition-colors ${(managementDomain.storageModel ?? "hci") === storageModel ? "bg-blueprint-cyan/20 text-blueprint-cyan" : "bg-blueprint-bg-hover text-blueprint-text-dim hover:text-blueprint-white"}`}
                  key={storageModel}
                >
                  {storageModel === "hci" ? "HCI" : storageModel === "disaggregated" ? "Disaggregated" : "Mixed"}
                </button>
              ))}
            </div>
          )}
        </div>
        {(managementDomain.storageModel ?? "hci") === "disaggregated" && (
          <div className="mb-3 px-3 py-2 bg-purple-400/10 border border-purple-400/20 rounded-sm text-xs text-purple-300">
            Management clusters consume storage via HCI Mesh from the storage clusters below. No local vSAN on compute
            hosts.
          </div>
        )}
        <div className="grid grid-cols-1 gap-2 mb-3">
          {managementDomain.clusters.map((cluster) => {
            const storage = clusterStorageType(cluster, managementDomain.storageType);
            const typeLabel =
              storage.type === "vsan-esa"
                ? "vSAN ESA"
                : storage.type === "vsan-osa"
                  ? "vSAN OSA"
                  : storage.type === "fc-vmfs"
                    ? "FC-VMFS"
                    : "NFS";
            const capacity = storage.capacityTB ? `${storage.capacityTB} TB` : "";
            const details =
              storage.type === "nfs"
                ? storage.nfsServer
                  ? ` — ${capacity ? capacity + ", " : ""}${storage.nfsVersion || "v3"} ${storage.nfsServer}${storage.nfsExportPath || ""}`
                  : ` — ${capacity ? capacity + ", " : ""}${storage.nfsVersion || "v3"}${storage.datastoreName ? ", " + storage.datastoreName : ""}`
                : storage.type === "vsan-osa" || storage.type === "vsan-esa"
                  ? ` — ${capacity ? capacity + ", " : ""}FTT=${storage.ftt}${storage.datastoreName ? ", " + storage.datastoreName : ""}`
                  : storage.type === "fc-vmfs"
                    ? ` — ${capacity ? capacity + (storage.fcDatastoreName ? ", " : "") : ""}${storage.fcDatastoreName || ""}`
                    : capacity
                      ? ` — ${capacity}`
                      : "";
            return (
              <div
                className="flex items-center gap-2 px-3 py-1.5 bg-blueprint-bg-hover rounded text-xs"
                key={cluster.id}
              >
                <span className="text-blueprint-cyan font-medium">{cluster.name}:</span>
                <span className="text-blueprint-white">{typeLabel}</span>
                <span className="text-blueprint-text-dim">{details}</span>
              </div>
            );
          })}
        </div>
        <p className="text-xs text-blueprint-text-dim italic mb-3">
          Storage is configured per cluster. Expand each cluster above to change storage type and details.
        </p>
        {(managementDomain.storageModel ?? "hci") !== "hci" &&
          onAddStorageCluster &&
          onUpdateStorageCluster &&
          onRemoveStorageCluster && (
            <StorageClusterList
              storageClusters={managementDomain.storageClusters ?? []}
              onAdd={onAddStorageCluster}
              onUpdate={onUpdateStorageCluster}
              onRemove={onRemoveStorageCluster}
              availabilityZones={availabilityZones}
              faultDomains={faultDomains}
            />
          )}
      </div>
      <div className="mt-4 pt-4 border-t border-blueprint-border">
        <div className="grid grid-cols-4 gap-4 text-sm">
          <div className="bp-stat-card p-3">
            <div className="text-blueprint-cyan font-medium text-xs uppercase tracking-wider">Clusters</div>
            <div className="text-xl font-bold text-blueprint-white bp-mono">{totals.clusterCount}</div>
          </div>
          <div className="bp-stat-card p-3">
            <div className="text-blueprint-cyan font-medium text-xs uppercase tracking-wider">Total Hosts</div>
            <div className="text-xl font-bold text-blueprint-white bp-mono">{totals.totalHosts}</div>
          </div>
          <div className="bp-stat-card p-3">
            <div className="text-blueprint-cyan font-medium text-xs tracking-wider">TOTAL pCPUs</div>
            <div className="text-xl font-bold text-blueprint-white bp-mono">{totals.totalCpu}</div>
          </div>
          <div className="bp-stat-card p-3">
            <div className="text-blueprint-cyan font-medium text-xs uppercase tracking-wider">Total RAM</div>
            <div className="text-xl font-bold text-blueprint-white bp-mono">{totals.totalRamTB} TB</div>
          </div>
        </div>
      </div>
    </div>
  );
}
const APPLIANCE_SUBNET_MASKS = [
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
const APPLIANCE_SUBNET_MASK_VALUES = APPLIANCE_SUBNET_MASKS.map((option) => option.mask);
const NODE_SUBNET_MASKS = [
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
const NODE_SUBNET_MASK_VALUES = NODE_SUBNET_MASKS.map((option) => option.mask);
const APPLIANCE_COUNT_OPTIONS = [1, 2, 3, 4, 5, 6];
const SE_GROUP_OPTIONS = [1, 2, 3, 4, 5, 6, 8];
const SES_PER_GROUP_OPTIONS = [2, 3, 4, 5, 6, 8, 10];
const VCPUS_PER_SE_OPTIONS = [2, 4, 8, 16, 32];
const WLD_APPLIANCES = [
  {
    key: "vCenterServer",
    name: "vCenter Server",
    description: "vSphere management for workload domain",
    icon: Server,
    isClustered: false,
    isRequired: true,
  },
  {
    key: "nsxManager",
    name: "NSX Manager Cluster",
    description: "NSX-T management plane",
    icon: Network,
    isClustered: true,
    nodeCount: 3,
    hasVIP: true,
    isRequired: true,
  },
  {
    key: "nsxEdge",
    name: "NSX Edge Nodes",
    description: "NSX-T data plane",
    icon: Shield,
    isClustered: false,
    isArray: true,
    isRequired: true,
  },
  {
    key: "aviLoadBalancer",
    name: "AVI Load Balancer",
    description: "Application load balancing (optional)",
    icon: Layers,
    isClustered: true,
    nodeCount: 3,
    hasVIP: true,
    isRequired: false,
  },
  {
    key: "securityServicesPlatform",
    name: "Security Services Platform",
    description: "Distributed security services (optional)",
    icon: Shield,
    isClustered: false,
    isRequired: false,
  },
];
const DEFAULT_SUBNET_MASK = "255.255.255.0";
function WorkloadApplianceIps({
  applianceIPs,
  onUpdate,
  networkGateway = "",
  networkSubnetMask = DEFAULT_SUBNET_MASK,
  domainName = "workload",
  dnsDomain,
  vmRequirements,
  onUpdateVMRequirements,
  aviSeConfig,
  onUpdateAviSeConfig,
  managementSubnet,
  applianceSubnet,
  managementApplianceIPs,
  occupiedIPs = new Set(),
}) {
  var nsxManagersReq;
  var edgesForDeps;
  var vcenterForDeps;
  const dnsSuffix = (dnsDomain == null ? undefined : dnsDomain.trim()) || DEFAULT_DNS_DOMAIN;
  const version = useDesignStore((state) => state.design.version);
  const is91 = isVcf91(version ?? "");
  const nsxSharedWithManagement =
    is91 &&
    (nsxManagersReq = vmRequirements == null ? undefined : vmRequirements.nsxManagers) != null &&
    !!nsxManagersReq.sharedWithManagement;
  const [expandedSections, setExpandedSections] = React.useState(new Set(["vCenterServer", "nsxManager"]));
  const applianceNetwork = applianceSubnet || managementSubnet;
  const autoFillIps = React.useCallback(() => {
    var existingEdges;
    const cidr = applianceNetwork ? parseCidrBase(applianceNetwork) : null;
    if (!cidr) {
      return;
    }
    const gateway = `${cidr.baseOctets}.1`;
    const subnetMask = networkSubnetMask;
    let lastOctet = 19;
    if (managementApplianceIPs) {
      const usedOctets = ((mgmtIps) => {
        var nodes;
        const octets = [];
        const addOctet = (ip) => {
          if (!ip) {
            return;
          }
          const parts = ip.split(".");
          if (parts.length === 4) {
            octets.push(parseInt(parts[3], 10));
          }
        };
        const sddcManager = mgmtIps.sddcManager;
        addOctet(sddcManager == null ? undefined : sddcManager.ipAddress);
        const vcenter = mgmtIps.vCenterServer;
        addOctet(vcenter == null ? undefined : vcenter.ipAddress);
        const ssp = mgmtIps.securityServicesPlatform;
        addOctet(ssp == null ? undefined : ssp.ipAddress);
        for (const key of ["nsxManager", "vcfOperations", "vcfAutomation", "identityBroker", "aviLoadBalancer"]) {
          const appliance = mgmtIps[key];
          if (appliance != null && appliance.vip) {
            addOctet(appliance.vip);
          }
          if ((nodes = appliance == null ? undefined : appliance.nodes) != null) {
            nodes.forEach((node) => addOctet(node.ipAddress));
          }
        }
        if (mgmtIps.nsxEdge && Array.isArray(mgmtIps.nsxEdge)) {
          mgmtIps.nsxEdge.forEach((edge) => addOctet(edge.ipAddress));
        }
        return octets;
      })(managementApplianceIPs);
      if (usedOctets.length > 0) {
        lastOctet = Math.max(...usedOctets);
      }
    }
    let nextOctet = lastOctet + 1;
    const skipOccupied = () => {
      while (nextOctet <= 254 && occupiedIPs.has(`${cidr.baseOctets}.${nextOctet}`)) {
        nextOctet++;
      }
      return nextOctet;
    };
    const nextAppliance = (hostname) => {
      skipOccupied();
      const ipAddress = `${cidr.baseOctets}.${nextOctet}`;
      nextOctet++;
      return {
        hostname,
        ipAddress,
        subnetMask,
        gateway,
      };
    };
    const nextCluster = (prefix, nodeCount) => {
      const vip = `${cidr.baseOctets}.${nextOctet}`;
      nextOctet++;
      const nodes = Array.from(
        {
          length: nodeCount,
        },
        (unused, index) => nextAppliance(`${prefix}${String(index + 1).padStart(2, "0")}.${dnsSuffix}`),
      );
      return {
        vip,
        nodes,
      };
    };
    const edgeCount =
      ((existingEdges = applianceIPs == null ? undefined : applianceIPs.nsxEdge) == null
        ? undefined
        : existingEdges.length) || 2;
    const ips = {
      vCenterServer: nextAppliance(`${domainName}-vcenter.${dnsSuffix}`),
      nsxManager: nextCluster(`${domainName}-nsx-mgr`, 3),
      nsxEdge: Array.from(
        {
          length: edgeCount,
        },
        (unused, index) => nextAppliance(`${domainName}-nsx-edge-${String(index + 1).padStart(2, "0")}.${dnsSuffix}`),
      ),
    };
    onUpdate(ips);
  }, [
    applianceNetwork,
    networkSubnetMask,
    onUpdate,
    domainName,
    dnsSuffix,
    (edgesForDeps = applianceIPs == null ? undefined : applianceIPs.nsxEdge) == null ? undefined : edgesForDeps.length,
    managementApplianceIPs,
    occupiedIPs,
  ]);
  const previousNetwork = React.useRef(applianceNetwork);
  React.useEffect(() => {
    var vcenter;
    var nsxManager;
    if (
      previousNetwork.current !== applianceNetwork &&
      applianceNetwork &&
      (((vcenter = applianceIPs == null ? undefined : applianceIPs.vCenterServer) != null && vcenter.ipAddress) ||
        ((nsxManager = applianceIPs == null ? undefined : applianceIPs.nsxManager) != null && nsxManager.vip))
    ) {
      autoFillIps();
    }
    previousNetwork.current = applianceNetwork;
  }, [
    applianceNetwork,
    (vcenterForDeps = applianceIPs == null ? undefined : applianceIPs.vCenterServer) == null
      ? undefined
      : vcenterForDeps.ipAddress,
    applianceIPs == null ? undefined : applianceIPs.nsxManager,
    autoFillIps,
  ]);
  const toggleSection = (key) => {
    setExpandedSections((previous) => {
      const next = new Set(previous);
      if (next.has(key)) {
        next.delete(key);
      } else {
        next.add(key);
      }
      return next;
    });
  };
  const updateSingleAppliance = React.useCallback(
    (key, field, value) => {
      const current = applianceIPs == null ? undefined : applianceIPs[key];
      const update = {
        [key]: {
          hostname: (current == null ? undefined : current.hostname) || "",
          ipAddress: (current == null ? undefined : current.ipAddress) || "",
          subnetMask: (current == null ? undefined : current.subnetMask) || networkSubnetMask,
          gateway: (current == null ? undefined : current.gateway) || networkGateway,
          [field]: value,
        },
      };
      onUpdate(update);
    },
    [applianceIPs, onUpdate, networkGateway, networkSubnetMask],
  );
  const updateClusterAppliance = React.useCallback(
    (key, nodeIndex, field, value) => {
      var aviReq;
      var sspReq;
      const current = applianceIPs == null ? undefined : applianceIPs[key];
      const definition = WLD_APPLIANCES.find((candidate) => candidate.key === key);
      let nodeCount = (definition == null ? undefined : definition.nodeCount) || 3;
      if (
        key === "aviLoadBalancer" &&
        (aviReq = vmRequirements == null ? undefined : vmRequirements.aviLoadBalancer) != null &&
        aviReq.instanceCount
      ) {
        nodeCount = vmRequirements.aviLoadBalancer.instanceCount;
      } else if (
        key === "securityServicesPlatform" &&
        (sspReq = vmRequirements == null ? undefined : vmRequirements.securityServicesPlatform) != null &&
        sspReq.instanceCount
      ) {
        nodeCount = vmRequirements.securityServicesPlatform.instanceCount;
      }
      const nodes =
        (current == null ? undefined : current.nodes) ||
        Array.from(
          {
            length: nodeCount,
          },
          () => ({
            hostname: "",
            ipAddress: "",
            subnetMask: networkSubnetMask,
            gateway: networkGateway,
          }),
        );
      if (nodeIndex === "vip") {
        const update = {
          [key]: {
            ...current,
            vip: field === "ipAddress" ? value : (current == null ? undefined : current.vip) || "",
            vipHostname: field === "hostname" ? value : (current == null ? undefined : current.vipHostname) || "",
            nodes,
          },
        };
        onUpdate(update);
      } else {
        const nextNodes = nodes.map((node, index) => {
          if (index !== nodeIndex) {
            return node;
          }
          const nextNode = {
            ...node,
            [field]: value,
          };
          if (field === "ipAddress" && value && isValidIpv4(value)) {
            const gateway = defaultGatewayFor(value);
            const currentGateway = node.gateway || "";
            if (gateway && (!currentGateway || currentGateway === networkGateway)) {
              nextNode.gateway = gateway;
            }
          }
          return nextNode;
        });
        if (nodeIndex === 0 && value) {
          if (field === "hostname") {
            const match = value.match(/^(.+?)(\d+)(\..*)?$/);
            if (match) {
              const [, prefix, digits, suffix = ""] = match;
              const start = parseInt(digits, 10);
              const width = digits.length;
              for (let offset = 1; offset < nextNodes.length; offset++) {
                if (!nextNodes[offset].hostname) {
                  nextNodes[offset] = {
                    ...nextNodes[offset],
                    hostname: `${prefix}${String(start + offset).padStart(width, "0")}${suffix}`,
                  };
                }
              }
            }
          }
          if (field === "ipAddress" && isValidIpv4(value)) {
            const octets = value.split(".");
            const lastOctet = parseInt(octets[3], 10);
            for (let offset = 1; offset < nextNodes.length; offset++) {
              if (!nextNodes[offset].ipAddress && lastOctet + offset <= 254) {
                const ip = `${octets[0]}.${octets[1]}.${octets[2]}.${lastOctet + offset}`;
                nextNodes[offset] = {
                  ...nextNodes[offset],
                  ipAddress: ip,
                };
                const gateway = defaultGatewayFor(ip);
                if (gateway && (!nextNodes[offset].gateway || nextNodes[offset].gateway === networkGateway)) {
                  nextNodes[offset] = {
                    ...nextNodes[offset],
                    gateway,
                  };
                }
              }
            }
          }
        }
        const update = {
          [key]: {
            vip: (current == null ? undefined : current.vip) || "",
            vipHostname: (current == null ? undefined : current.vipHostname) || "",
            nodes: nextNodes,
          },
        };
        onUpdate(update);
      }
    },
    [applianceIPs, onUpdate, networkGateway, networkSubnetMask, vmRequirements],
  );
  const updateEdge = React.useCallback(
    (edgeIndex, field, value) => {
      const edges = (
        (applianceIPs == null ? undefined : applianceIPs.nsxEdge) || [
          {
            hostname: "",
            ipAddress: "",
            subnetMask: networkSubnetMask,
            gateway: networkGateway,
          },
          {
            hostname: "",
            ipAddress: "",
            subnetMask: networkSubnetMask,
            gateway: networkGateway,
          },
        ]
      ).map((edge, index) =>
        index === edgeIndex
          ? {
              ...edge,
              [field]: value,
            }
          : edge,
      );
      onUpdate({
        nsxEdge: edges,
      });
    },
    [applianceIPs, onUpdate, networkGateway, networkSubnetMask],
  );
  const addEdge = React.useCallback(() => {
    const edges = (applianceIPs == null ? undefined : applianceIPs.nsxEdge) || [];
    onUpdate({
      nsxEdge: [
        ...edges,
        {
          hostname: "",
          ipAddress: "",
          subnetMask: networkSubnetMask,
          gateway: networkGateway,
        },
      ],
    });
  }, [applianceIPs, onUpdate, networkGateway, networkSubnetMask]);
  const removeEdge = React.useCallback(
    (edgeIndex) => {
      const edges = (applianceIPs == null ? undefined : applianceIPs.nsxEdge) || [];
      if (!(edges.length <= 2)) {
        onUpdate({
          nsxEdge: edges.filter((edge, index) => index !== edgeIndex),
        });
      }
    },
    [applianceIPs, onUpdate],
  );
  const renderSingleAppliance = (appliance) => {
    var vcenterForFormFactor;
    var vcenterForVcpu;
    var sizeForVcpu;
    var vcenterForMemory;
    var sizeForMemory;
    var vcenterForStorage;
    var sizeForStorage;
    const ips = applianceIPs == null ? undefined : applianceIPs[appliance.key];
    const expanded = expandedSections.has(appliance.key);
    const Icon = appliance.icon;
    return (
      <div className="border border-blueprint-border rounded-lg overflow-hidden" key={appliance.key}>
        <div
          className="flex items-center justify-between p-3 bg-blueprint-bg-hover cursor-pointer"
          onClick={() => toggleSection(appliance.key)}
        >
          <div className="flex items-center gap-3">
            <Icon size={18} className="text-blueprint-amber" />
            <div>
              <span className="font-medium text-blueprint-white">{appliance.name}</span>
              <span className="text-xs text-blueprint-text-dim ml-2">{appliance.description}</span>
            </div>
            {appliance.isRequired && (
              <span className="text-xs bg-red-500/20 text-red-400 px-1.5 py-0.5 rounded-sm border border-red-500/30">
                Required
              </span>
            )}
          </div>
          <div className="flex items-center gap-2">
            {(ips == null ? undefined : ips.ipAddress) && (
              <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded-sm border border-green-500/30">
                {ips.ipAddress}
              </span>
            )}
            {expanded ? (
              <ChevronUp size={18} className="text-blueprint-text-dim" />
            ) : (
              <ChevronDown size={18} className="text-blueprint-text-dim" />
            )}
          </div>
        </div>
        {expanded && (
          <div className="p-4 bg-blueprint-bg-card">
            {appliance.key === "vCenterServer" && vmRequirements && onUpdateVMRequirements && (
              <div className="flex items-center gap-3 mb-3 pb-3 border-b border-blueprint-border">
                <label className="text-sm font-medium text-blueprint-text-secondary">Form Factor:</label>
                <select
                  value={
                    ((vcenterForFormFactor = vmRequirements.vCenterServer) == null
                      ? undefined
                      : vcenterForFormFactor.formFactor) || "medium"
                  }
                  onChange={(event) => {
                    const formFactor = event.target.value;
                    const vCenterServer = applyVcenterSize(vmRequirements.vCenterServer, formFactor);
                    onUpdateVMRequirements({
                      vCenterServer,
                    });
                  }}
                  className="bp-input px-3 py-1.5 text-sm"
                >
                  {Object.keys(VCENTER_SIZES).map((formFactor) => (
                    <option value={formFactor} key={formFactor}>
                      {formFactor.charAt(0).toUpperCase() + formFactor.slice(1).replace("-", " ")}
                    </option>
                  ))}
                </select>
                <span className="text-xs text-blueprint-text-dim">
                  {(sizeForVcpu =
                    VCENTER_SIZES[
                      ((vcenterForVcpu = vmRequirements.vCenterServer) == null
                        ? undefined
                        : vcenterForVcpu.formFactor) || "medium"
                    ]) == null
                    ? undefined
                    : sizeForVcpu.vcpu}{" "}
                  vCPU,{" "}
                  {(sizeForMemory =
                    VCENTER_SIZES[
                      ((vcenterForMemory = vmRequirements.vCenterServer) == null
                        ? undefined
                        : vcenterForMemory.formFactor) || "medium"
                    ]) == null
                    ? undefined
                    : sizeForMemory.memoryGB}{" "}
                  GB RAM,{" "}
                  {(sizeForStorage =
                    VCENTER_SIZES[
                      ((vcenterForStorage = vmRequirements.vCenterServer) == null
                        ? undefined
                        : vcenterForStorage.formFactor) || "medium"
                    ]) == null
                    ? undefined
                    : sizeForStorage.storageGB}{" "}
                  GB Storage
                </span>
              </div>
            )}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
              <div>
                <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">Hostname (FQDN)</label>
                <input
                  type="text"
                  value={(ips == null ? undefined : ips.hostname) || ""}
                  onChange={(event) => updateSingleAppliance(appliance.key, "hostname", event.target.value)}
                  placeholder={`${domainName}-${appliance.key.toLowerCase()}.${dnsSuffix}`}
                  className="bp-input w-full text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">IP Address</label>
                <input
                  type="text"
                  value={(ips == null ? undefined : ips.ipAddress) || ""}
                  onChange={(event) => updateSingleAppliance(appliance.key, "ipAddress", event.target.value)}
                  placeholder="10.0.200.10"
                  className="bp-input w-full text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">Subnet Mask</label>
                <select
                  value={(ips == null ? undefined : ips.subnetMask) || networkSubnetMask}
                  onChange={(event) => updateSingleAppliance(appliance.key, "subnetMask", event.target.value)}
                  className="bp-input w-full text-sm"
                >
                  {((ips == null ? undefined : ips.subnetMask) || networkSubnetMask) &&
                    !APPLIANCE_SUBNET_MASK_VALUES.includes(
                      (ips == null ? undefined : ips.subnetMask) || networkSubnetMask,
                    ) && (
                      <option value={(ips == null ? undefined : ips.subnetMask) || networkSubnetMask}>
                        {(ips == null ? undefined : ips.subnetMask) || networkSubnetMask} (imported)
                      </option>
                    )}
                  {APPLIANCE_SUBNET_MASKS.map(({ mask, label }) => (
                    <option value={mask} key={mask}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">Gateway</label>
                <input
                  type="text"
                  value={(ips == null ? undefined : ips.gateway) || networkGateway}
                  onChange={(event) => updateSingleAppliance(appliance.key, "gateway", event.target.value)}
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
  const applianceCount = (appliance) => {
    var aviReq;
    var sspReq;
    if (vmRequirements) {
      if (appliance.key === "aviLoadBalancer") {
        return (
          ((aviReq = vmRequirements.aviLoadBalancer) == null ? undefined : aviReq.instanceCount) ??
          appliance.nodeCount ??
          3
        );
      } else if (appliance.key === "securityServicesPlatform") {
        return (
          ((sspReq = vmRequirements.securityServicesPlatform) == null ? undefined : sspReq.instanceCount) ??
          appliance.nodeCount ??
          1
        );
      } else {
        return appliance.nodeCount || 3;
      }
    } else {
      return appliance.nodeCount || 3;
    }
  };
  const setApplianceCount = (key, count) => {
    if (onUpdateVMRequirements) {
      if (key === "aviLoadBalancer") {
        const avi = vmRequirements == null ? undefined : vmRequirements.aviLoadBalancer;
        onUpdateVMRequirements({
          aviLoadBalancer: {
            enabled: (avi == null ? undefined : avi.enabled) ?? true,
            formFactor: (avi == null ? undefined : avi.formFactor) ?? "medium",
            vcpu: (avi == null ? undefined : avi.vcpu) ?? 8,
            memoryGB: (avi == null ? undefined : avi.memoryGB) ?? 24,
            storageGB: (avi == null ? undefined : avi.storageGB) ?? 128,
            instanceCount: count,
          },
        });
      } else if (key === "securityServicesPlatform") {
        const ssp = vmRequirements == null ? undefined : vmRequirements.securityServicesPlatform;
        onUpdateVMRequirements({
          securityServicesPlatform: {
            enabled: (ssp == null ? undefined : ssp.enabled) ?? true,
            formFactor: (ssp == null ? undefined : ssp.formFactor) ?? "medium",
            vcpu: (ssp == null ? undefined : ssp.vcpu) ?? 4,
            memoryGB: (ssp == null ? undefined : ssp.memoryGB) ?? 8,
            storageGB: (ssp == null ? undefined : ssp.storageGB) ?? 64,
            instanceCount: count,
          },
        });
      }
    }
  };
  const renderClusterAppliance = (appliance) => {
    var nsxForFormFactor;
    var nsxForVcpu;
    var sizeForVcpu;
    var nsxForMemory;
    var sizeForMemory;
    var nsxForStorage;
    var sizeForStorage;
    const ips = applianceIPs == null ? undefined : applianceIPs[appliance.key];
    const expanded = expandedSections.has(appliance.key);
    const Icon = appliance.icon;
    const nodeCount = applianceCount(appliance);
    const canChangeCount = !appliance.isRequired && onUpdateVMRequirements;
    return (
      <div className="border border-blueprint-border rounded-lg overflow-hidden" key={appliance.key}>
        <div
          className="flex items-center justify-between p-3 bg-blueprint-bg-hover cursor-pointer"
          onClick={() => toggleSection(appliance.key)}
        >
          <div className="flex items-center gap-3">
            <Icon size={18} className="text-blueprint-amber" />
            <div>
              <span className="font-medium text-blueprint-white">{appliance.name}</span>
              <span className="text-xs text-blueprint-text-dim ml-2">{appliance.description}</span>
              <span className="text-xs text-blueprint-amber ml-2">
                ({nodeCount} node{nodeCount !== 1 ? "s" : ""})
              </span>
            </div>
            {appliance.isRequired ? (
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
            {((ips == null ? undefined : ips.vip) || (ips == null ? undefined : ips.vipHostname)) && (
              <span className="text-xs bg-purple-500/20 text-purple-400 px-2 py-1 rounded-sm border border-purple-500/30">
                VIP: {ips.vipHostname ? `${ips.vipHostname} (${ips.vip || "—"})` : ips.vip}
              </span>
            )}
            {expanded ? (
              <ChevronUp size={18} className="text-blueprint-text-dim" />
            ) : (
              <ChevronDown size={18} className="text-blueprint-text-dim" />
            )}
          </div>
        </div>
        {expanded && (
          <div className="p-4 bg-blueprint-bg-card space-y-4">
            {appliance.key === "nsxManager" && is91 && vmRequirements && onUpdateVMRequirements && (
              <label className="flex items-start gap-3 pb-3 border-b border-blueprint-border cursor-pointer">
                <input
                  type="checkbox"
                  className="mt-0.5"
                  checked={nsxSharedWithManagement}
                  onChange={(event) =>
                    onUpdateVMRequirements({
                      nsxManagers: {
                        ...vmRequirements.nsxManagers,
                        sharedWithManagement: event.target.checked,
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
            {appliance.key === "nsxManager" && !nsxSharedWithManagement && vmRequirements && onUpdateVMRequirements && (
              <div className="flex items-center gap-3 pb-3 border-b border-blueprint-border">
                <label className="text-sm font-medium text-blueprint-text-secondary">Form Factor:</label>
                <select
                  value={
                    ((nsxForFormFactor = vmRequirements.nsxManagers) == null
                      ? undefined
                      : nsxForFormFactor.formFactor) || "medium"
                  }
                  onChange={(event) => {
                    const formFactor = event.target.value;
                    const nsxManagers = applyNsxManagerSize(vmRequirements.nsxManagers, formFactor);
                    onUpdateVMRequirements({
                      nsxManagers,
                    });
                  }}
                  className="bp-input px-3 py-1.5 text-sm"
                >
                  {Object.keys(NSX_MANAGER_SIZES).map((formFactor) => (
                    <option value={formFactor} key={formFactor}>
                      {formFactor.charAt(0).toUpperCase() + formFactor.slice(1)}
                    </option>
                  ))}
                </select>
                <span className="text-xs text-blueprint-text-dim">
                  {(sizeForVcpu =
                    NSX_MANAGER_SIZES[
                      ((nsxForVcpu = vmRequirements.nsxManagers) == null ? undefined : nsxForVcpu.formFactor) ||
                        "medium"
                    ]) == null
                    ? undefined
                    : sizeForVcpu.vcpu}{" "}
                  vCPU,{" "}
                  {(sizeForMemory =
                    NSX_MANAGER_SIZES[
                      ((nsxForMemory = vmRequirements.nsxManagers) == null ? undefined : nsxForMemory.formFactor) ||
                        "medium"
                    ]) == null
                    ? undefined
                    : sizeForMemory.memoryGB}{" "}
                  GB RAM,{" "}
                  {(sizeForStorage =
                    NSX_MANAGER_SIZES[
                      ((nsxForStorage = vmRequirements.nsxManagers) == null ? undefined : nsxForStorage.formFactor) ||
                        "medium"
                    ]) == null
                    ? undefined
                    : sizeForStorage.storageGB}{" "}
                  GB Storage
                </span>
              </div>
            )}
            {canChangeCount && (
              <div className="pb-3 border-b border-blueprint-border">
                <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                  Number of Appliances
                </label>
                <select
                  value={nodeCount}
                  onChange={(event) => setApplianceCount(appliance.key, parseInt(event.target.value, 10))}
                  onClick={(event) => event.stopPropagation()}
                  className="bp-input w-32 text-sm"
                >
                  {Number.isFinite(nodeCount) && !APPLIANCE_COUNT_OPTIONS.includes(nodeCount) && (
                    <option value={nodeCount}>{nodeCount} (imported)</option>
                  )}
                  {APPLIANCE_COUNT_OPTIONS.map((count) => (
                    <option value={count} key={count}>
                      {count}
                    </option>
                  ))}
                </select>
              </div>
            )}
            {appliance.hasVIP && (
              <div className="pb-3 border-b border-blueprint-border">
                <label className="block text-xs font-medium text-purple-400 mb-2">Cluster VIP (Virtual IP)</label>
                <div className="flex gap-3">
                  <div>
                    <label className="block text-xs text-blueprint-text-dim mb-1">Hostname</label>
                    <input
                      type="text"
                      value={(ips == null ? undefined : ips.vipHostname) || ""}
                      onChange={(event) => updateClusterAppliance(appliance.key, "vip", "hostname", event.target.value)}
                      placeholder={`${appliance.key.toLowerCase()}-vip.${domainName}`}
                      className="bp-input w-64 text-sm border-purple-500/30! focus:ring-purple-500! focus:border-purple-500!"
                    />
                  </div>
                  <div>
                    <label className="block text-xs text-blueprint-text-dim mb-1">IP Address</label>
                    <input
                      type="text"
                      value={(ips == null ? undefined : ips.vip) || ""}
                      onChange={(event) =>
                        updateClusterAppliance(appliance.key, "vip", "ipAddress", event.target.value)
                      }
                      placeholder="10.0.200.50"
                      className="bp-input w-48 text-sm border-purple-500/30! focus:ring-purple-500! focus:border-purple-500!"
                    />
                  </div>
                </div>
              </div>
            )}
            {Array.from(
              {
                length: nodeCount,
              },
              (unused, nodeIndex) => {
                var nodesForHostname;
                var nodeForHostname;
                var nodesForIp;
                var nodeForIp;
                var nodesForMask;
                var nodeForMask;
                var nodesForImportCheck;
                var nodeForImportCheck;
                var nodesForPresetCheck;
                var nodeForPresetCheck;
                var nodesForOptionValue;
                var nodeForOptionValue;
                var nodesForOptionLabel;
                var nodeForOptionLabel;
                var nodesForGateway;
                var nodeForGateway;
                return (
                  <div className="grid grid-cols-1 md:grid-cols-5 gap-3 items-end" key={nodeIndex}>
                    <div className="md:col-span-1">
                      <span className="text-sm font-medium text-blueprint-text-secondary">Node {nodeIndex + 1}</span>
                    </div>
                    <div>
                      <label className="block text-xs text-blueprint-text-dim mb-1">Hostname</label>
                      <input
                        type="text"
                        value={
                          ((nodeForHostname =
                            (nodesForHostname = ips == null ? undefined : ips.nodes) == null
                              ? undefined
                              : nodesForHostname[nodeIndex]) == null
                            ? undefined
                            : nodeForHostname.hostname) || ""
                        }
                        onChange={(event) =>
                          updateClusterAppliance(appliance.key, nodeIndex, "hostname", event.target.value)
                        }
                        placeholder={`${domainName}-${appliance.key.toLowerCase()}-${nodeIndex + 1}.${dnsSuffix}`}
                        className="bp-input w-full text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-blueprint-text-dim mb-1">IP Address</label>
                      <input
                        type="text"
                        value={
                          ((nodeForIp =
                            (nodesForIp = ips == null ? undefined : ips.nodes) == null
                              ? undefined
                              : nodesForIp[nodeIndex]) == null
                            ? undefined
                            : nodeForIp.ipAddress) || ""
                        }
                        onChange={(event) =>
                          updateClusterAppliance(appliance.key, nodeIndex, "ipAddress", event.target.value)
                        }
                        placeholder={`10.0.200.${51 + nodeIndex}`}
                        className="bp-input w-full text-sm"
                      />
                    </div>
                    <div>
                      <label className="block text-xs text-blueprint-text-dim mb-1">Subnet</label>
                      <select
                        value={
                          ((nodeForMask =
                            (nodesForMask = ips == null ? undefined : ips.nodes) == null
                              ? undefined
                              : nodesForMask[nodeIndex]) == null
                            ? undefined
                            : nodeForMask.subnetMask) || networkSubnetMask
                        }
                        onChange={(event) =>
                          updateClusterAppliance(appliance.key, nodeIndex, "subnetMask", event.target.value)
                        }
                        className="bp-input w-full text-sm"
                      >
                        {(((nodeForImportCheck =
                          (nodesForImportCheck = ips == null ? undefined : ips.nodes) == null
                            ? undefined
                            : nodesForImportCheck[nodeIndex]) == null
                          ? undefined
                          : nodeForImportCheck.subnetMask) ||
                          networkSubnetMask) &&
                          !NODE_SUBNET_MASK_VALUES.includes(
                            ((nodeForPresetCheck =
                              (nodesForPresetCheck = ips == null ? undefined : ips.nodes) == null
                                ? undefined
                                : nodesForPresetCheck[nodeIndex]) == null
                              ? undefined
                              : nodeForPresetCheck.subnetMask) || networkSubnetMask,
                          ) && (
                            <option
                              value={
                                ((nodeForOptionValue =
                                  (nodesForOptionValue = ips == null ? undefined : ips.nodes) == null
                                    ? undefined
                                    : nodesForOptionValue[nodeIndex]) == null
                                  ? undefined
                                  : nodeForOptionValue.subnetMask) || networkSubnetMask
                              }
                            >
                              {((nodeForOptionLabel =
                                (nodesForOptionLabel = ips == null ? undefined : ips.nodes) == null
                                  ? undefined
                                  : nodesForOptionLabel[nodeIndex]) == null
                                ? undefined
                                : nodeForOptionLabel.subnetMask) || networkSubnetMask}{" "}
                              (imported)
                            </option>
                          )}
                        {NODE_SUBNET_MASKS.map(({ mask, label }) => (
                          <option value={mask} key={mask}>
                            {label}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs text-blueprint-text-dim mb-1">Gateway</label>
                      <input
                        type="text"
                        value={
                          ((nodeForGateway =
                            (nodesForGateway = ips == null ? undefined : ips.nodes) == null
                              ? undefined
                              : nodesForGateway[nodeIndex]) == null
                            ? undefined
                            : nodeForGateway.gateway) || networkGateway
                        }
                        onChange={(event) =>
                          updateClusterAppliance(appliance.key, nodeIndex, "gateway", event.target.value)
                        }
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
  const renderEdges = () => {
    const edges = (applianceIPs == null ? undefined : applianceIPs.nsxEdge) || [
      {
        hostname: "",
        ipAddress: "",
        subnetMask: networkSubnetMask,
        gateway: networkGateway,
      },
      {
        hostname: "",
        ipAddress: "",
        subnetMask: networkSubnetMask,
        gateway: networkGateway,
      },
    ];
    const expanded = expandedSections.has("nsxEdge");
    return (
      <div className="border border-blueprint-border rounded-lg overflow-hidden">
        <div
          className="flex items-center justify-between p-3 bg-blueprint-bg-hover cursor-pointer"
          onClick={() => toggleSection("nsxEdge")}
        >
          <div className="flex items-center gap-3">
            <Shield size={18} className="text-blueprint-amber" />
            <div>
              <span className="font-medium text-blueprint-white">NSX Edge Nodes</span>
              <span className="text-xs text-blueprint-text-dim ml-2">NSX-T data plane</span>
              <span className="text-xs text-blueprint-amber ml-2">({edges.length} nodes)</span>
            </div>
            <span className="text-xs bg-red-500/20 text-red-400 px-1.5 py-0.5 rounded-sm border border-red-500/30">
              Required
            </span>
          </div>
          <div className="flex items-center gap-2">
            {edges.filter((edge) => edge.ipAddress).length > 0 && (
              <span className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded-sm border border-green-500/30">
                {edges.filter((edge) => edge.ipAddress).length} configured
              </span>
            )}
            {expanded ? (
              <ChevronUp size={18} className="text-blueprint-text-dim" />
            ) : (
              <ChevronDown size={18} className="text-blueprint-text-dim" />
            )}
          </div>
        </div>
        {expanded && (
          <div className="p-4 bg-blueprint-bg-card space-y-3">
            {edges.map((edge, index) => (
              <div className="grid grid-cols-1 md:grid-cols-6 gap-3 items-end" key={index}>
                <div className="md:col-span-1 flex items-center gap-2">
                  <span className="text-sm font-medium text-blueprint-text-secondary">Edge {index + 1}</span>
                  {edges.length > 2 && (
                    <button onClick={() => removeEdge(index)} className="text-xs text-red-400 hover:text-red-300">
                      Remove
                    </button>
                  )}
                </div>
                <div>
                  <label className="block text-xs text-blueprint-text-dim mb-1">Hostname</label>
                  <input
                    type="text"
                    value={edge.hostname}
                    onChange={(event) => updateEdge(index, "hostname", event.target.value)}
                    placeholder={`${domainName}-nsx-edge-${index + 1}.${dnsSuffix}`}
                    className="bp-input w-full text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-blueprint-text-dim mb-1">IP Address</label>
                  <input
                    type="text"
                    value={edge.ipAddress}
                    onChange={(event) => updateEdge(index, "ipAddress", event.target.value)}
                    placeholder={`10.0.200.${60 + index}`}
                    className="bp-input w-full text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs text-blueprint-text-dim mb-1">Subnet</label>
                  <select
                    value={edge.subnetMask}
                    onChange={(event) => updateEdge(index, "subnetMask", event.target.value)}
                    className="bp-input w-full text-sm"
                  >
                    {edge.subnetMask && !NODE_SUBNET_MASK_VALUES.includes(edge.subnetMask) && (
                      <option value={edge.subnetMask}>{edge.subnetMask} (imported)</option>
                    )}
                    {NODE_SUBNET_MASKS.map(({ mask, label }) => (
                      <option value={mask} key={mask}>
                        {label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs text-blueprint-text-dim mb-1">Gateway</label>
                  <input
                    type="text"
                    value={edge.gateway}
                    onChange={(event) => updateEdge(index, "gateway", event.target.value)}
                    placeholder="10.0.200.1"
                    className="bp-input w-full text-sm"
                  />
                </div>
              </div>
            ))}
            <button onClick={addEdge} className="text-sm text-blueprint-amber hover:text-blueprint-amber/80">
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
          {applianceNetwork && (
            <button
              onClick={autoFillIps}
              className="flex items-center gap-2 px-3 py-1.5 text-sm bg-blueprint-amber/10 text-blueprint-amber border border-blueprint-amber/30 rounded-lg hover:bg-blueprint-amber/20 transition-colors"
              title="Auto-generate sequential IPs for all required appliances (offset past management domain)"
            >
              <WandSparkles size={14} />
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
        {WLD_APPLIANCES.filter((appliance) => appliance.isRequired && !appliance.isArray && !appliance.isClustered).map(
          (appliance) => renderSingleAppliance(appliance),
        )}
        {WLD_APPLIANCES.filter((appliance) => appliance.isRequired && appliance.isClustered).map((appliance) =>
          renderClusterAppliance(appliance),
        )}
        {renderEdges()}
      </div>
      <div className="space-y-3 pt-4 border-t border-blueprint-border">
        <h4 className="text-sm font-medium text-blueprint-text-secondary">Optional Appliances</h4>
        {WLD_APPLIANCES.filter((appliance) => !appliance.isRequired).map((appliance) =>
          appliance.isClustered ? renderClusterAppliance(appliance) : renderSingleAppliance(appliance),
        )}
        {onUpdateAviSeConfig &&
          (() => {
            const seConfig = {
              ...{
                enabled: false,
                seGroups: 1,
                sesPerGroup: 2,
                vcpusPerSe: 4,
              },
              ...aviSeConfig,
            };
            const totalSes = seConfig.enabled ? seConfig.seGroups * seConfig.sesPerGroup : 0;
            const expanded = expandedSections.has("aviServiceEngine");
            return (
              <div className="border border-blueprint-border rounded-lg overflow-hidden" key="aviServiceEngine">
                <div
                  className="flex items-center justify-between p-3 bg-blueprint-bg-hover cursor-pointer"
                  onClick={() => toggleSection("aviServiceEngine")}
                >
                  <div className="flex items-center gap-3">
                    <Layers size={18} className="text-blueprint-amber" />
                    <div>
                      <span className="font-medium text-blueprint-white">Avi Service Engine</span>
                      <span className="text-xs text-blueprint-text-dim ml-2">
                        Data plane for load balancing traffic
                      </span>
                      {seConfig.enabled && (
                        <span className="text-xs text-blueprint-amber ml-2">
                          ({totalSes} SE{totalSes !== 1 ? "s" : ""})
                        </span>
                      )}
                    </div>
                    <span className="text-xs bg-blueprint-amber/20 text-blueprint-amber px-1.5 py-0.5 rounded-sm border border-blueprint-amber/30">
                      Optional
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span
                      className={`text-xs px-2 py-0.5 rounded-sm border ${seConfig.enabled ? "bg-blueprint-cyan/20 text-blueprint-cyan border-blueprint-cyan/30" : "bg-blueprint-bg text-blueprint-text-dim border-blueprint-border"}`}
                    >
                      {seConfig.enabled ? "Enabled" : "Disabled"}
                    </span>
                    {expanded ? (
                      <ChevronUp size={18} className="text-blueprint-text-dim" />
                    ) : (
                      <ChevronDown size={18} className="text-blueprint-text-dim" />
                    )}
                  </div>
                </div>
                {expanded && (
                  <div className="p-4 bg-blueprint-bg-card space-y-3">
                    <div className="flex items-center gap-3 pb-3 border-b border-blueprint-border">
                      <label className="text-xs font-medium text-blueprint-text-secondary">
                        Enable Avi Service Engines
                      </label>
                      <button
                        onClick={(event) => {
                          event.stopPropagation();
                          onUpdateAviSeConfig({
                            ...seConfig,
                            enabled: !seConfig.enabled,
                          });
                        }}
                        className={`px-3 py-1 rounded-sm text-xs border transition-colors ${seConfig.enabled ? "bg-blueprint-cyan/20 text-blueprint-cyan border-blueprint-cyan/30 hover:bg-blueprint-cyan/30" : "bg-blueprint-bg text-blueprint-text-dim border-blueprint-border hover:border-blueprint-amber/50"}`}
                      >
                        {seConfig.enabled ? "Enabled" : "Enable"}
                      </button>
                      <span className="text-xs text-blueprint-text-dim">
                        Controllers are free — SEs are licensed at 1 SU/vCPU
                      </span>
                    </div>
                    {seConfig.enabled && (
                      <div className="grid grid-cols-3 gap-3">
                        <div>
                          <label className="block text-xs text-blueprint-text-dim mb-1">SE Groups</label>
                          <select
                            value={seConfig.seGroups}
                            onChange={(event) => {
                              event.stopPropagation();
                              onUpdateAviSeConfig({
                                ...seConfig,
                                seGroups: Number(event.target.value),
                              });
                            }}
                            className="bp-input w-full text-sm"
                          >
                            {Number.isFinite(seConfig.seGroups) && !SE_GROUP_OPTIONS.includes(seConfig.seGroups) && (
                              <option value={seConfig.seGroups}>{seConfig.seGroups} (imported)</option>
                            )}
                            {SE_GROUP_OPTIONS.map((groups) => (
                              <option value={groups} key={groups}>
                                {groups}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs text-blueprint-text-dim mb-1">SEs per Group</label>
                          <select
                            value={seConfig.sesPerGroup}
                            onChange={(event) => {
                              event.stopPropagation();
                              onUpdateAviSeConfig({
                                ...seConfig,
                                sesPerGroup: Number(event.target.value),
                              });
                            }}
                            className="bp-input w-full text-sm"
                          >
                            {Number.isFinite(seConfig.sesPerGroup) &&
                              !SES_PER_GROUP_OPTIONS.includes(seConfig.sesPerGroup) && (
                                <option value={seConfig.sesPerGroup}>{seConfig.sesPerGroup} (imported)</option>
                              )}
                            {SES_PER_GROUP_OPTIONS.map((count) => (
                              <option value={count} key={count}>
                                {count}
                              </option>
                            ))}
                          </select>
                        </div>
                        <div>
                          <label className="block text-xs text-blueprint-text-dim mb-1">vCPU per SE</label>
                          <select
                            value={seConfig.vcpusPerSe}
                            onChange={(event) => {
                              event.stopPropagation();
                              onUpdateAviSeConfig({
                                ...seConfig,
                                vcpusPerSe: Number(event.target.value),
                              });
                            }}
                            className="bp-input w-full text-sm"
                          >
                            {Number.isFinite(seConfig.vcpusPerSe) &&
                              !VCPUS_PER_SE_OPTIONS.includes(seConfig.vcpusPerSe) && (
                                <option value={seConfig.vcpusPerSe}>{seConfig.vcpusPerSe} (imported)</option>
                              )}
                            {VCPUS_PER_SE_OPTIONS.map((vcpus) => (
                              <option value={vcpus} key={vcpus}>
                                {vcpus}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    )}
                    {seConfig.enabled && (
                      <div className="flex items-center gap-4 bg-blueprint-bg-hover/50 rounded-sm px-3 py-2 text-xs text-blueprint-text-dim">
                        <span>
                          Total SEs: <span className="text-blueprint-white bp-mono font-medium">{totalSes}</span>
                        </span>
                        <span>
                          Service Units:{" "}
                          <span className="text-blueprint-cyan bp-mono font-medium">
                            {seConfig.seGroups * seConfig.sesPerGroup * seConfig.vcpusPerSe} SU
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
const VM_CLASSES = [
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
function SupervisorSettings({ cluster, domainClusterCount, availabilityZones, onUpdate, onAddCluster }) {
  var namespacesForCount;
  const supervisor = cluster.supervisorCluster;
  const version = useDesignStore((state) => state.design.version);
  const is91 = isVcf91(version);
  const containerServiceEnabled = ((supervisor == null ? undefined : supervisor.enabledRuntimes) ?? []).includes(
    "container-service",
  );
  const [showMultiZonePrompt, setShowMultiZonePrompt] = React.useState(false);
  const [missingClusters, setMissingClusters] = React.useState(0);
  const [openVmClassMenu, setOpenVmClassMenu] = React.useState(null);
  const vmClassMenuRef = React.useRef(null);
  React.useEffect(() => {
    function closeOnOutsideClick(mouseEvent) {
      if (vmClassMenuRef.current && !vmClassMenuRef.current.contains(mouseEvent.target)) {
        setOpenVmClassMenu(null);
      }
    }
    if (openVmClassMenu) {
      document.addEventListener("mousedown", closeOnOutsideClick);
    }
    return () => document.removeEventListener("mousedown", closeOnOutsideClick);
  }, [openVmClassMenu]);
  return (
    <div className="mt-3 p-3 rounded-lg border border-purple-500/20 bg-purple-500/5">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Container size={16} className="text-purple-400" />
          <span className="text-xs font-semibold text-blueprint-white">vSphere Supervisor</span>
          {(supervisor == null ? undefined : supervisor.enabled) && (
            <span className="px-2 py-0.5 text-[10px] font-medium bg-purple-500/20 text-purple-300 rounded-full uppercase">
              {supervisor.model === "high-availability" ? "HA" : "Simple"} ·{" "}
              {supervisor.zoneConfiguration === "multi-zone" ? "Multi-Zone" : "Single-Zone"}
            </span>
          )}
        </div>
        <label className="relative inline-flex items-center cursor-pointer">
          <input
            type="checkbox"
            className="sr-only peer"
            checked={(supervisor == null ? undefined : supervisor.enabled) || false}
            onChange={(event) => {
              if (event.target.checked) {
                onUpdate({
                  enabled: true,
                  model: "high-availability",
                  zoneConfiguration: "single-zone",
                  controlPlaneNodes: 3,
                  networkingStack: "nsx-vpc",
                  controlPlaneResources: {
                    size: "small",
                    ...SUPERVISOR_CONTROL_PLANE_SIZES.small,
                  },
                  namespaces: [],
                  vmServiceEnabled: true,
                  supervisorServices: [],
                });
              } else {
                onUpdate({
                  enabled: false,
                });
              }
            }}
          />
          <div className="w-9 h-5 bg-blueprint-bg-hover peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-blueprint-text-dim after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-purple-500 peer-checked:after:bg-white" />
        </label>
      </div>
      {(supervisor == null ? undefined : supervisor.enabled) && (
        <div className="mt-3 space-y-3">
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">Deployment Model</label>
              <select
                value={supervisor.model}
                onChange={(event) => {
                  const model = event.target.value;
                  onUpdate({
                    model,
                    controlPlaneNodes: model === "simple" ? 1 : 3,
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
                value={supervisor.zoneConfiguration}
                onChange={(event) => {
                  const zoneConfiguration = event.target.value;
                  onUpdate({
                    zoneConfiguration,
                  });
                  if (zoneConfiguration === "multi-zone" && domainClusterCount < 3) {
                    const missing = 3 - domainClusterCount;
                    setMissingClusters(missing);
                    setShowMultiZonePrompt(true);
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
                value={supervisor.networkingStack}
                onChange={(event) =>
                  onUpdate({
                    networkingStack: event.target.value,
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
                value={supervisor.controlPlaneResources.size}
                onChange={(event) => {
                  const size = event.target.value;
                  onUpdate({
                    controlPlaneResources: {
                      size,
                      ...SUPERVISOR_CONTROL_PLANE_SIZES[size],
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
                <span className="text-blueprint-white font-medium">{supervisor.controlPlaneNodes}</span> CP node
                {supervisor.controlPlaneNodes > 1 ? "s" : ""} ·{" "}
                <span className="text-blueprint-white font-medium">
                  {supervisor.controlPlaneResources.vcpuPerNode * supervisor.controlPlaneNodes}
                </span>{" "}
                vCPU ·{" "}
                <span className="text-blueprint-white font-medium">
                  {supervisor.controlPlaneResources.memoryGBPerNode * supervisor.controlPlaneNodes}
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
                  checked={supervisor.vmServiceEnabled}
                  onChange={(event) =>
                    onUpdate({
                      vmServiceEnabled: event.target.checked,
                    })
                  }
                />
                <div className="w-9 h-5 bg-blueprint-bg-hover peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-blueprint-text-dim after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-purple-500 peer-checked:after:bg-white" />
              </label>
            </div>
          </div>
          {is91 && (
            <div className="p-2 rounded bg-blueprint-cyan/10 border border-blueprint-cyan/30">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Boxes size={14} className="text-blueprint-cyan" />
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
                    checked={containerServiceEnabled}
                    onChange={(event) =>
                      onUpdate({
                        enabledRuntimes: event.target.checked ? ["vks-cluster", "container-service"] : ["vks-cluster"],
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
          {showMultiZonePrompt &&
            supervisor.zoneConfiguration === "multi-zone" &&
            domainClusterCount < 3 &&
            onAddCluster && (
              <div className="p-3 rounded-lg bg-purple-500/10 border border-purple-500/30">
                <p className="text-sm text-blueprint-white font-medium mb-1">Multi-zone requires 3 clusters</p>
                <p className="text-xs text-blueprint-text-secondary mb-3">
                  Multi-zone Supervisor requires 3 vSphere clusters (one per zone). You currently have{" "}
                  {domainClusterCount}. Create {missingClusters} additional cluster{missingClusters > 1 ? "s" : ""}?
                </p>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      for (let i = 0; i < missingClusters; i++) {
                        onAddCluster();
                      }
                      setShowMultiZonePrompt(false);
                    }}
                    className="px-3 py-1.5 text-xs font-medium bg-purple-500 text-white rounded hover:bg-purple-600 transition-colors"
                  >
                    Create {missingClusters} Cluster{missingClusters > 1 ? "s" : ""}
                  </button>
                  <button
                    onClick={() => setShowMultiZonePrompt(false)}
                    className="px-3 py-1.5 text-xs font-medium bg-blueprint-bg-hover text-blueprint-text-secondary rounded hover:text-blueprint-white transition-colors"
                  >
                    I'll add them manually
                  </button>
                </div>
              </div>
            )}
          {!showMultiZonePrompt &&
            supervisor.zoneConfiguration === "multi-zone" &&
            domainClusterCount < 3 &&
            onAddCluster && (
              <div className="flex items-center gap-2 p-2 rounded bg-blueprint-amber/10 border border-blueprint-amber/30">
                <TriangleAlert size={14} className="text-blueprint-amber shrink-0" />
                <p className="text-xs text-blueprint-amber flex-1">
                  Multi-zone Supervisor requires <strong>3 clusters</strong> (one per zone). This domain has{" "}
                  {domainClusterCount}.
                </p>
                <button
                  onClick={() => {
                    const missing = 3 - domainClusterCount;
                    for (let i = 0; i < missing; i++) {
                      onAddCluster();
                    }
                  }}
                  className="px-2 py-1 text-[10px] font-medium bg-blueprint-amber/20 text-blueprint-amber border border-blueprint-amber/40 rounded hover:bg-blueprint-amber/30 whitespace-nowrap"
                >
                  Create {3 - domainClusterCount} cluster{3 - domainClusterCount > 1 ? "s" : ""}
                </button>
              </div>
            )}
          {supervisor.zoneConfiguration === "multi-zone" && availabilityZones && availabilityZones.length > 0 && (
            <div className="p-2 rounded bg-purple-500/10 border border-purple-500/20">
              <p className="text-[10px] font-semibold text-purple-300 uppercase tracking-wider mb-1">
                Supervisor Zones → Enterprise Availability Zones
              </p>
              <div className="flex gap-3">
                {availabilityZones
                  .filter((zone) => zone.type !== "witness")
                  .slice(0, 3)
                  .map((zone, zoneIndex) => (
                    <div className="flex items-center gap-1.5 text-xs" key={zone.id}>
                      <span className="text-purple-400 font-medium">Zone {zoneIndex + 1}</span>
                      <span className="text-blueprint-text-dim">→</span>
                      <span className="text-blueprint-white">{zone.name}</span>
                      <span className="text-blueprint-text-dim">({zone.location || zone.type})</span>
                    </div>
                  ))}
              </div>
              <p className="text-[10px] text-blueprint-text-dim mt-1">
                Supervisor zones map to your configured enterprise availability zones. Each zone hosts one vSphere
                cluster.
              </p>
            </div>
          )}
          {supervisor.zoneConfiguration === "multi-zone" &&
            (!availabilityZones || availabilityZones.length === 0) &&
            domainClusterCount >= 3 && (
              <div className="p-2 rounded bg-blueprint-bg-hover border border-blueprint-border/30">
                <p className="text-[10px] text-blueprint-text-dim">
                  No enterprise availability zones configured. Configure AZs in the{" "}
                  <Link to="/enterprise" className="text-blueprint-cyan hover:underline">
                    Enterprise Features
                  </Link>{" "}
                  page to map Supervisor zones to physical locations.
                </p>
              </div>
            )}
          {supervisor.zoneConfiguration === "single-zone" && (
            <p className="text-[10px] text-blueprint-text-dim">
              Single-zone cannot be converted to multi-zone after deployment. Choose multi-zone if future zone expansion
              is needed.
            </p>
          )}
          {is91 && supervisor.zoneConfiguration === "multi-zone" && (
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
                  const namespaces = supervisor.namespaces || [];
                  onUpdate({
                    namespaces: [
                      ...namespaces,
                      {
                        id: crypto.randomUUID(),
                        name: `ns-${namespaces.length + 1}`,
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
            {(((namespacesForCount = supervisor.namespaces) == null ? undefined : namespacesForCount.length) ?? 0) ===
            0 ? (
              <p className="text-[10px] text-blueprint-text-dim">
                No namespaces configured. Add a namespace for workload isolation.
              </p>
            ) : (
              <div className="space-y-3">
                {supervisor.namespaces.map((namespace, namespaceIndex) => {
                  var storageClasses;
                  var ingressConfig;
                  var egressConfig;
                  const vmClasses = namespace.vmClasses || [];
                  return (
                    <div
                      className="p-2 rounded bg-blueprint-bg-hover border border-blueprint-border/30"
                      key={namespace.id}
                    >
                      <div className="flex items-center gap-2 mb-2">
                        <input
                          type="text"
                          value={namespace.name}
                          onChange={(event) => {
                            const namespaces = [...supervisor.namespaces];
                            namespaces[namespaceIndex] = {
                              ...namespaces[namespaceIndex],
                              name: event.target.value,
                            };
                            onUpdate({
                              namespaces,
                            });
                          }}
                          className="bp-input text-xs flex-1 min-w-0"
                          placeholder="Namespace name"
                        />
                        <input
                          type="text"
                          value={
                            ((storageClasses = namespace.storageClasses) == null
                              ? undefined
                              : storageClasses.join(", ")) || ""
                          }
                          onChange={(event) => {
                            const namespaces = [...supervisor.namespaces];
                            namespaces[namespaceIndex] = {
                              ...namespaces[namespaceIndex],
                              storageClasses: event.target.value
                                .split(",")
                                .map((className) => className.trim())
                                .filter(Boolean),
                            };
                            onUpdate({
                              namespaces,
                            });
                          }}
                          className="bp-input text-xs w-48"
                          placeholder="Storage classes"
                          title="Comma-separated storage class names"
                        />
                        <button
                          onClick={() => {
                            const namespaces = supervisor.namespaces.filter(
                              (unused, index) => index !== namespaceIndex,
                            );
                            onUpdate({
                              namespaces,
                            });
                          }}
                          className="p-1 text-blueprint-text-dim hover:text-red-400 transition-colors"
                          title="Remove namespace"
                        >
                          <Trash2 size={12} />
                        </button>
                      </div>
                      {supervisor.vmServiceEnabled && (
                        <div
                          className="mt-2 relative"
                          ref={openVmClassMenu === namespace.id ? vmClassMenuRef : undefined}
                        >
                          <button
                            type="button"
                            onClick={() => setOpenVmClassMenu(openVmClassMenu === namespace.id ? null : namespace.id)}
                            className="bp-input w-full text-xs text-left flex items-center justify-between"
                          >
                            <span className={vmClasses.length > 0 ? "text-blueprint-white" : "text-blueprint-text-dim"}>
                              {vmClasses.length > 0
                                ? `${vmClasses.length} VM class${vmClasses.length > 1 ? "es" : ""} selected`
                                : "Select VM classes..."}
                            </span>
                            <ChevronDown
                              size={14}
                              className={`text-blueprint-text-dim transition-transform ${openVmClassMenu === namespace.id ? "rotate-180" : ""}`}
                            />
                          </button>
                          {openVmClassMenu === namespace.id && (
                            <div className="absolute z-50 mt-1 w-full bg-blueprint-bg border border-blueprint-border rounded-lg shadow-lg max-h-64 overflow-y-auto">
                              <div className="px-2 py-1 text-[10px] font-semibold text-blueprint-text-secondary uppercase tracking-wider bg-blueprint-bg-hover border-b border-blueprint-border/30">
                                Best Effort
                              </div>
                              {VM_CLASSES.filter((vmClass) => !vmClass.guaranteed).map((vmClass) => (
                                <label
                                  className="flex items-center gap-2 px-2 py-1.5 hover:bg-blueprint-bg-hover cursor-pointer"
                                  key={vmClass.value}
                                >
                                  <input
                                    type="checkbox"
                                    checked={vmClasses.includes(vmClass.value)}
                                    onChange={(event) => {
                                      const nextVmClasses = event.target.checked
                                        ? [...vmClasses, vmClass.value]
                                        : vmClasses.filter((selected) => selected !== vmClass.value);
                                      const namespaces = [...supervisor.namespaces];
                                      namespaces[namespaceIndex] = {
                                        ...namespaces[namespaceIndex],
                                        vmClasses: nextVmClasses,
                                      };
                                      onUpdate({
                                        namespaces,
                                      });
                                    }}
                                    className="w-3.5 h-3.5 rounded border-blueprint-border text-purple-500 focus:ring-purple-500/30"
                                  />
                                  <span className="text-xs text-blueprint-white flex-1">{vmClass.label}</span>
                                  <span className="text-[10px] text-blueprint-text-dim">{vmClass.specs}</span>
                                </label>
                              ))}
                              <div className="px-2 py-1 text-[10px] font-semibold text-blueprint-text-secondary uppercase tracking-wider bg-blueprint-bg-hover border-y border-blueprint-border/30">
                                Guaranteed (Reserved)
                              </div>
                              {VM_CLASSES.filter((vmClass) => vmClass.guaranteed).map((vmClass) => (
                                <label
                                  className="flex items-center gap-2 px-2 py-1.5 hover:bg-blueprint-bg-hover cursor-pointer"
                                  key={vmClass.value}
                                >
                                  <input
                                    type="checkbox"
                                    checked={vmClasses.includes(vmClass.value)}
                                    onChange={(event) => {
                                      const nextVmClasses = event.target.checked
                                        ? [...vmClasses, vmClass.value]
                                        : vmClasses.filter((selected) => selected !== vmClass.value);
                                      const namespaces = [...supervisor.namespaces];
                                      namespaces[namespaceIndex] = {
                                        ...namespaces[namespaceIndex],
                                        vmClasses: nextVmClasses,
                                      };
                                      onUpdate({
                                        namespaces,
                                      });
                                    }}
                                    className="w-3.5 h-3.5 rounded border-blueprint-border text-purple-500 focus:ring-purple-500/30"
                                  />
                                  <span className="text-xs text-blueprint-white flex-1">{vmClass.label}</span>
                                  <span className="text-[10px] text-blueprint-text-dim">{vmClass.specs}</span>
                                </label>
                              ))}
                              {vmClasses.some((vmClass) => vmClass.startsWith("guaranteed-")) && (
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
                      {supervisor.networkingStack === "nsx-vpc" && (
                        <div className="mt-2 grid grid-cols-2 gap-2">
                          <div>
                            <label className="block text-[10px] text-blueprint-text-dim mb-0.5">Ingress CIDR</label>
                            <input
                              type="text"
                              value={
                                ((ingressConfig = namespace.networkConfig) == null
                                  ? undefined
                                  : ingressConfig.ingressCidr) || ""
                              }
                              onChange={(event) => {
                                const namespaces = [...supervisor.namespaces];
                                namespaces[namespaceIndex] = {
                                  ...namespaces[namespaceIndex],
                                  networkConfig: {
                                    ...namespaces[namespaceIndex].networkConfig,
                                    ingressCidr: event.target.value,
                                  },
                                };
                                onUpdate({
                                  namespaces,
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
                              value={
                                ((egressConfig = namespace.networkConfig) == null
                                  ? undefined
                                  : egressConfig.egressCidr) || ""
                              }
                              onChange={(event) => {
                                const namespaces = [...supervisor.namespaces];
                                namespaces[namespaceIndex] = {
                                  ...namespaces[namespaceIndex],
                                  networkConfig: {
                                    ...namespaces[namespaceIndex].networkConfig,
                                    egressCidr: event.target.value,
                                  },
                                };
                                onUpdate({
                                  namespaces,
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
const WLD_CPU_SOCKET_OPTIONS = [1, 2, 4];
const WLD_CORES_PER_SOCKET_OPTIONS = [8, 12, 16, 24, 32, 48, 64, 96, 128];
const WLD_RAM_GB_OPTIONS = [256, 384, 512, 768, 1024, 1536, 2048];
const WLD_FTT_OPTIONS = [0, 1, 2, 3];
const WLD_NVME_DEVICE_COUNT_OPTIONS = [2, 4, 6, 8, 10, 12, 16, 24];
const WLD_NVME_DEVICE_SIZE_OPTIONS = [400, 800, 1600, 3200, 3840, 6400, 7680, 15360];
const WLD_DISK_GROUP_OPTIONS = [1, 2, 3, 4, 5];
const WLD_CAPACITY_DISKS_PER_GROUP_OPTIONS = [1, 2, 3, 4, 5, 6, 7, 8, 10, 12];
const WLD_CAPACITY_DISK_SIZE_OPTIONS = [400, 800, 1200, 1600, 3200, 3840, 6400, 7680, 12000, 15360];
const WLD_STORAGE_TYPE_OPTIONS = ["vsan-esa", "vsan-osa", "fc-vmfs", "nfs"];
const WLD_STORAGE_TYPE_LABELS = {
  "vsan-esa": "vSAN ESA",
  "vsan-osa": "vSAN OSA",
  "fc-vmfs": "FC-VMFS",
  nfs: "NFS",
  iscsi: "iSCSI",
  fcoe: "FCoE",
  "nvme-tcp": "NVMe-oTCP",
  "nvme-fc": "NVMe-oFC",
};
const wldFormatRamGB = (gb) => (gb >= 1024 ? `${gb} GB (${Number((gb / 1024).toFixed(1))} TB)` : `${gb} GB`);
const wldFormatFtt = (ftt) =>
  ftt === 0 ? "FTT=0 (No redundancy)" : `FTT=${ftt} (Tolerate ${ftt} failure${ftt > 1 ? "s" : ""})`;
const wldFormatDiskSize = (gb) => (gb >= 1000 ? `${(gb / 1024).toFixed(1).replace(".0", "")} TB` : `${gb} GB`);
function WldHostCountInput({ value, min, max, onChange, label, hint }) {
  const [draft, setDraft] = React.useState(String(value));
  React.useEffect(() => setDraft(String(value)), [value]);
  const commit = () => {
    const parsed = parseInt(draft);
    if (parsed === value) {
      setDraft(String(value));
      return;
    }
    const clamped = isNaN(parsed) || parsed < min ? min : Math.min(parsed, max);
    setDraft(String(clamped));
    onChange(clamped);
  };
  return (
    <div>
      <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">{label}</label>
      <input
        type="text"
        inputMode="numeric"
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        onFocus={(event) => event.target.select()}
        onBlur={commit}
        onKeyDown={(event) => {
          if (event.key === "Enter") {
            commit();
          }
        }}
        className="bp-input w-full"
      />
      <p className="text-xs text-blueprint-text-dim mt-1">{hint}</p>
    </div>
  );
}
function WorkloadDomainCard({
  workloadDomain,
  expandedClusters,
  isExpanded,
  activeTab,
  networkGateway,
  managementSubnet,
  applianceSubnet,
  managementApplianceIPs,
  occupiedIPs,
  dnsDomain,
  vmotionSubnet,
  vtepSubnet,
  vsanSubnet,
  managementGateway,
  vmotionGateway,
  vtepGateway,
  vsanGateway,
  hostManagementSubnet,
  nfsSubnet,
  nfsGateway,
  onUpdateSegmentGateway,
  startingHostIndex = 0,
  onToggleExpanded,
  onSetActiveTab,
  onToggleClusterExpanded,
  onUpdateDomain,
  onRemoveDomain,
  onAddCluster,
  onUpdateCluster,
  onRemoveCluster,
  onUpdateClusterHosts,
  onUpdateApplianceIPs,
  stretchedClusterEnabled,
  enterpriseStretchedConfigured,
  onToggleStretched,
  onToggleClusterStretched,
  preferredSiteName,
  secondarySiteName,
  onHostSiteChange,
  availabilityZones,
  onHostPlacementChange,
  onAutoAssignHosts,
  onAddClusterStorage,
  onUpdateClusterStorage,
  onRemoveClusterStorage,
  onSetStorageModel,
  onAddStorageCluster,
  onUpdateStorageCluster,
  onRemoveStorageCluster,
  faultDomains,
  onUpdateSupervisor,
}) {
  var nsxAdvanced;
  const domain = workloadDomain;
  const labMode = useDesignStore((state) => state.design.labMode);
  const version = useDesignStore((state) => state.design.version);
  const totals = React.useMemo(() => {
    const clusters = domain.clusters;
    return {
      clusterCount: clusters.length,
      totalHosts: clusters.reduce((sum, cluster) => sum + cluster.hostCount, 0),
      totalCpu: clusters.reduce(
        (sum, cluster) => sum + cluster.hostCount * cluster.hostSpec.cpuSockets * cluster.hostSpec.coresPerSocket,
        0,
      ),
      totalRamTB: (
        clusters.reduce((sum, cluster) => sum + cluster.hostCount * cluster.hostSpec.ramGB, 0) / 1024
      ).toFixed(1),
    };
  }, [domain.clusters]);
  const edgeClusters = ((nsxAdvanced = domain.nsxAdvanced) == null ? undefined : nsxAdvanced.edgeClusters) || [];
  const domainSlug = domain.name.replace(/\s+/g, "-").toLowerCase();
  const dnsSuffix = (dnsDomain == null ? undefined : dnsDomain.trim()) || DEFAULT_DNS_DOMAIN;
  React.useEffect(() => {
    var applianceIps;
    const expectedHostnames = [];
    for (const edgeCluster of edgeClusters) {
      for (let member = 1; member <= edgeCluster.memberCount; member++) {
        expectedHostnames.push(`${domainSlug}-nsx-edge-${String(member).padStart(2, "0")}.${dnsSuffix}`);
      }
    }
    const currentEdges = ((applianceIps = domain.applianceIPs) == null ? undefined : applianceIps.nsxEdge) || [];
    const currentHostnames = currentEdges.map((edge) => edge.hostname);
    if (JSON.stringify(currentHostnames) === JSON.stringify(expectedHostnames)) {
      return;
    }
    const edgesByHostname = new Map(currentEdges.map((edge) => [edge.hostname, edge]));
    const nextEdges = expectedHostnames.map(
      (hostname) =>
        edgesByHostname.get(hostname) || {
          hostname,
          ipAddress: "",
          subnetMask: "255.255.255.0",
          gateway: networkGateway || "",
        },
    );
    onUpdateApplianceIPs({
      nsxEdge: nextEdges,
    });
  }, [edgeClusters, domainSlug, dnsSuffix]);
  return (
    <div className="bp-card p-6">
      <div className="flex justify-between items-start mb-4">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-blueprint-amber rounded-full shadow-[0_0_8px_rgba(243,156,18,0.5)]" />
          <input
            type="text"
            value={domain.name}
            onChange={(event) =>
              onUpdateDomain({
                name: event.target.value,
              })
            }
            className="text-lg font-semibold bg-transparent text-blueprint-white border-b border-transparent hover:border-blueprint-border focus:border-blueprint-cyan focus:outline-hidden"
          />
          <button
            onClick={onToggleExpanded}
            className="ml-2 p-1.5 text-blueprint-amber hover:text-blueprint-white rounded transition-colors"
          >
            {isExpanded ? <ChevronUp size={22} strokeWidth={2.5} /> : <ChevronDown size={22} strokeWidth={2.5} />}
          </button>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={onAddCluster}
            className="flex items-center gap-1 px-2 py-1 text-xs bg-blueprint-amber/10 text-blueprint-amber border border-blueprint-amber/30 rounded-sm hover:bg-blueprint-amber/20"
          >
            <Plus size={14} />
            Add Cluster
          </button>
          <div className="w-px h-6 bg-blueprint-border" />
          <button
            onClick={onRemoveDomain}
            className="flex items-center gap-1 px-2 py-1 text-xs text-red-400 hover:text-red-300 hover:bg-red-500/10 border border-red-500/30 rounded-sm transition-colors"
            title="Remove entire workload domain"
          >
            <Trash2 size={14} />
            Remove Domain
          </button>
        </div>
      </div>
      <div className="grid grid-cols-4 gap-4 text-sm">
        <div className="bp-stat-card p-3">
          <div className="text-blueprint-amber text-xs font-medium uppercase tracking-wider">Clusters</div>
          <div className="text-xl font-bold text-blueprint-white bp-mono">{totals.clusterCount}</div>
        </div>
        <div className="bp-stat-card p-3">
          <div className="text-blueprint-amber text-xs font-medium uppercase tracking-wider">Total Hosts</div>
          <div className="text-xl font-bold text-blueprint-white bp-mono">{totals.totalHosts}</div>
        </div>
        <div className="bp-stat-card p-3">
          <div className="text-blueprint-amber text-xs font-medium tracking-wider">TOTAL pCPUs</div>
          <div className="text-xl font-bold text-blueprint-white bp-mono">{totals.totalCpu}</div>
        </div>
        <div className="bp-stat-card p-3">
          <div className="text-blueprint-amber text-xs font-medium uppercase tracking-wider">Total RAM</div>
          <div className="text-xl font-bold text-blueprint-white bp-mono">{totals.totalRamTB} TB</div>
        </div>
      </div>
      {isExpanded && (
        <jsxRuntime.Fragment>
          <div className="flex gap-2 mb-4 mt-4">
            <button
              onClick={() => onSetActiveTab("clusters")}
              className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-colors ${activeTab === "clusters" ? "bg-blueprint-amber/20 text-blueprint-amber border border-blueprint-amber/30" : "bg-blueprint-bg-hover text-blueprint-text-secondary hover:text-blueprint-white border border-blueprint-border"}`}
            >
              <Server size={16} />
              Clusters & Hosts
            </button>
            <button
              onClick={() => onSetActiveTab("appliance-ips")}
              className={`flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-colors ${activeTab === "appliance-ips" ? "bg-blueprint-amber/20 text-blueprint-amber border border-blueprint-amber/30" : "bg-blueprint-bg-hover text-blueprint-text-secondary hover:text-blueprint-white border border-blueprint-border"}`}
            >
              <Settings size={16} />
              Appliance IPs
            </button>
            <Link
              to={`/nsx?domain=${domain.id}`}
              className="flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-lg transition-colors bg-blueprint-bg-hover text-blueprint-text-secondary hover:text-blueprint-white border border-blueprint-border"
            >
              <ExternalLink size={16} />
              NSX Config
            </Link>
          </div>
          {activeTab === "clusters" && (
            <div className="space-y-4 mb-4">
              {domain.clusters.map((cluster) => {
                var stretchedForToggle;
                var stretchedForLabel;
                var stretchedForHostTable;
                return (
                  <div className="border border-blueprint-border rounded-lg bg-blueprint-bg" key={cluster.id}>
                    <div
                      className="flex items-center justify-between p-3 bg-blueprint-bg-hover rounded-t-lg cursor-pointer"
                      onClick={() => onToggleClusterExpanded(`${domain.id}-${cluster.id}`)}
                    >
                      <div className="flex items-center gap-3">
                        <Server size={18} className="text-blueprint-amber" />
                        <div>
                          <input
                            type="text"
                            value={cluster.name}
                            onChange={(event) => {
                              event.stopPropagation();
                              onUpdateCluster(cluster.id, {
                                name: event.target.value,
                              });
                            }}
                            onClick={(event) => event.stopPropagation()}
                            className="font-medium bg-transparent text-blueprint-white border-b border-transparent hover:border-blueprint-border focus:border-blueprint-amber focus:outline-hidden"
                          />
                          <div className="text-xs text-blueprint-text-dim bp-mono">
                            {cluster.hostCount} hosts *{" "}
                            {cluster.hostSpec.cpuSockets * cluster.hostSpec.coresPerSocket * cluster.hostCount} CPU *{" "}
                            {((cluster.hostSpec.ramGB * cluster.hostCount) / 1024).toFixed(1)} TB RAM
                          </div>
                        </div>
                        {isBelowProductionMin(cluster.hostCount, version, labMode, false) && (
                          <BelowProdMinBadge minHosts={productionMinHosts(version, false)} />
                        )}
                      </div>
                      <div className="flex items-center gap-2 text-blueprint-text-secondary">
                        {(() => {
                          const storageTypeName = clusterStorageType(cluster, domain.storageType).type;
                          return storageTypeName === "vsan-osa" || storageTypeName === "vsan-esa";
                        })() && (
                          <div
                            className="flex items-center gap-2 mr-2"
                            onClick={(event) => event.stopPropagation()}
                            title="Toggle stretched vSAN for this cluster"
                          >
                            <label className="relative inline-flex items-center cursor-pointer">
                              <input
                                type="checkbox"
                                checked={
                                  ((stretchedForToggle = cluster.stretchedCluster) == null
                                    ? undefined
                                    : stretchedForToggle.enabled) || false
                                }
                                onChange={(event) =>
                                  onToggleClusterStretched == null
                                    ? undefined
                                    : onToggleClusterStretched(cluster.id, event.target.checked)
                                }
                                className="sr-only peer"
                              />
                              <div className="w-9 h-5 bg-blueprint-bg-hover peer-focus:outline-hidden rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:inset-s-[2px] after:bg-blueprint-text-dim after:border-blueprint-border after:border after:rounded-full after:h-4 after:w-4 after:transition-all peer-checked:bg-blueprint-amber/60" />
                            </label>
                            <span
                              className={`text-xs font-medium ${(stretchedForLabel = cluster.stretchedCluster) != null && stretchedForLabel.enabled ? "text-blueprint-amber" : "text-blueprint-text-dim"}`}
                            >
                              Stretched vSAN
                            </span>
                          </div>
                        )}
                        {domain.clusters.length > 1 && (
                          <button
                            onClick={(event) => {
                              event.stopPropagation();
                              onRemoveCluster(cluster.id);
                            }}
                            className="p-1.5 text-blueprint-text-dim hover:text-blueprint-amber transition-colors"
                            title="Remove cluster"
                          >
                            <Trash2 size={16} />
                          </button>
                        )}
                        <span className="p-1 text-blueprint-amber">
                          {expandedClusters[`${domain.id}-${cluster.id}`] ? (
                            <ChevronUp size={22} strokeWidth={2.5} />
                          ) : (
                            <ChevronDown size={22} strokeWidth={2.5} />
                          )}
                        </span>
                      </div>
                    </div>
                    {expandedClusters[`${domain.id}-${cluster.id}`] && (
                      <div className="p-4 bg-blueprint-bg">
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                          <WldHostCountInput
                            value={cluster.hostCount}
                            min={labMode ? 2 : 3}
                            max={64}
                            onChange={(hostCount) =>
                              onUpdateCluster(cluster.id, {
                                hostCount,
                              })
                            }
                            label="Host Count"
                            hint={labMode ? "Minimum 2 hosts (Lab Mode override)" : "Minimum 3 hosts for workload"}
                          />
                          <div>
                            <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">
                              pCPU Sockets per Host
                            </label>
                            <select
                              value={cluster.hostSpec.cpuSockets}
                              onChange={(event) =>
                                onUpdateCluster(cluster.id, {
                                  hostSpec: {
                                    ...cluster.hostSpec,
                                    cpuSockets: parseInt(event.target.value),
                                  },
                                })
                              }
                              className="bp-input w-full"
                            >
                              <CustomValueNote
                                value={cluster.hostSpec.cpuSockets}
                                presets={WLD_CPU_SOCKET_OPTIONS}
                                format={(sockets) => `${sockets} Socket${sockets > 1 ? "s" : ""}`}
                              />
                              {WLD_CPU_SOCKET_OPTIONS.map((sockets) => (
                                <option value={sockets} key={sockets}>
                                  {sockets} Socket{sockets > 1 ? "s" : ""}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">
                              Cores per Socket
                            </label>
                            <select
                              value={cluster.hostSpec.coresPerSocket}
                              onChange={(event) =>
                                onUpdateCluster(cluster.id, {
                                  hostSpec: {
                                    ...cluster.hostSpec,
                                    coresPerSocket: parseInt(event.target.value),
                                  },
                                })
                              }
                              className="bp-input w-full"
                            >
                              <CustomValueNote
                                value={cluster.hostSpec.coresPerSocket}
                                presets={WLD_CORES_PER_SOCKET_OPTIONS}
                                format={(cores) => `${cores} Cores`}
                              />
                              {WLD_CORES_PER_SOCKET_OPTIONS.map((cores) => (
                                <option value={cores} key={cores}>
                                  {cores} Cores
                                </option>
                              ))}
                            </select>
                          </div>
                          <div>
                            <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">
                              RAM per Host (GB)
                            </label>
                            <select
                              value={cluster.hostSpec.ramGB}
                              onChange={(event) =>
                                onUpdateCluster(cluster.id, {
                                  hostSpec: {
                                    ...cluster.hostSpec,
                                    ramGB: parseInt(event.target.value),
                                  },
                                })
                              }
                              className="bp-input w-full"
                            >
                              <CustomValueNote
                                value={cluster.hostSpec.ramGB}
                                presets={WLD_RAM_GB_OPTIONS}
                                format={(ramGB) => `${ramGB} GB`}
                              />
                              {WLD_RAM_GB_OPTIONS.map((ramGB) => (
                                <option value={ramGB} key={ramGB}>
                                  {wldFormatRamGB(ramGB)}
                                </option>
                              ))}
                            </select>
                          </div>
                          <div className="md:col-span-3">
                            <MemoryTieringSettings
                              hostSpec={cluster.hostSpec}
                              hostCount={cluster.hostCount}
                              onChange={(memoryTiering) =>
                                onUpdateCluster(cluster.id, {
                                  hostSpec: {
                                    ...cluster.hostSpec,
                                    memoryTiering,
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
                              const storage = clusterStorageType(cluster, domain.storageType);
                              const updateStorage = (updates) => {
                                onUpdateCluster(cluster.id, {
                                  storageType: {
                                    ...storage,
                                    ...updates,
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
                                      value={storage.type}
                                      onChange={(event) => {
                                        const type = event.target.value;
                                        onUpdateCluster(cluster.id, {
                                          storageType: {
                                            ...storage,
                                            type,
                                          },
                                        });
                                      }}
                                      className="bp-input w-full"
                                    >
                                      <CustomValueNote
                                        value={storage.type}
                                        presets={WLD_STORAGE_TYPE_OPTIONS}
                                        format={(type) => WLD_STORAGE_TYPE_LABELS[type]}
                                      />
                                      {WLD_STORAGE_TYPE_OPTIONS.map((type) => (
                                        <option value={type} key={type}>
                                          {WLD_STORAGE_TYPE_LABELS[type]}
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
                                      onFocus={(event) => event.target.select()}
                                      value={storage.capacityTB}
                                      onChange={(event) =>
                                        updateStorage({
                                          capacityTB: parseInt(event.target.value) || 1,
                                        })
                                      }
                                      className="bp-input w-full"
                                    />
                                  </div>
                                  {(storage.type === "vsan-osa" ||
                                    storage.type === "vsan-esa" ||
                                    storage.type === "nfs") && (
                                    <div>
                                      <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                                        Datastore Name
                                      </label>
                                      <input
                                        type="text"
                                        data-testid={`datastore-name-wld-${domain.id}-${domain.clusters.indexOf(cluster)}`}
                                        value={storage.datastoreName || ""}
                                        onChange={(event) =>
                                          updateStorage({
                                            datastoreName: event.target.value,
                                          })
                                        }
                                        placeholder={vcfx.datastorePlaceholder(
                                          domain,
                                          domain.clusters.indexOf(cluster),
                                          storage,
                                        )}
                                        className="bp-input w-full"
                                      />
                                    </div>
                                  )}
                                  {(storage.type === "vsan-osa" || storage.type === "vsan-esa") && (
                                    <div>
                                      <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                                        Failures to Tolerate
                                      </label>
                                      <select
                                        value={storage.ftt}
                                        onChange={(event) =>
                                          updateStorage({
                                            ftt: parseInt(event.target.value),
                                          })
                                        }
                                        className="bp-input w-full"
                                      >
                                        <CustomValueNote
                                          value={storage.ftt}
                                          presets={WLD_FTT_OPTIONS}
                                          format={(ftt) => `FTT=${ftt}`}
                                        />
                                        {WLD_FTT_OPTIONS.map((ftt) => (
                                          <option value={ftt} key={ftt}>
                                            {wldFormatFtt(ftt)}
                                          </option>
                                        ))}
                                      </select>
                                    </div>
                                  )}
                                  {(storage.type === "vsan-osa" || storage.type === "vsan-esa") && (
                                    <div>
                                      <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                                        RAID Type
                                      </label>
                                      <select
                                        value={storage.raidType}
                                        onChange={(event) =>
                                          updateStorage({
                                            raidType: event.target.value,
                                          })
                                        }
                                        className="bp-input w-full"
                                      >
                                        <option value="raid1">RAID-1 (Mirroring)</option>
                                        <option value="raid5">RAID-5 (Erasure Coding)</option>
                                        <option value="raid6">RAID-6 (Erasure Coding)</option>
                                      </select>
                                      <VsanEsaBadge storage={storage} />
                                    </div>
                                  )}
                                  {storage.type === "fc-vmfs" && (
                                    <jsxRuntime.Fragment>
                                      <div>
                                        <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                                          FC Datastore Name
                                        </label>
                                        <input
                                          type="text"
                                          value={storage.fcDatastoreName || ""}
                                          onChange={(event) =>
                                            updateStorage({
                                              fcDatastoreName: event.target.value,
                                            })
                                          }
                                          placeholder={vcfx.datastorePlaceholder(
                                            domain,
                                            domain.clusters.indexOf(cluster),
                                            storage,
                                          )}
                                          className="bp-input w-full"
                                        />
                                      </div>
                                      <div>
                                        <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                                          FC Target WWN <span className="text-blueprint-text-dim">(optional)</span>
                                        </label>
                                        <input
                                          type="text"
                                          value={storage.fcWwn || ""}
                                          onChange={(event) =>
                                            updateStorage({
                                              fcWwn: event.target.value,
                                            })
                                          }
                                          placeholder="50:00:09:72:08:00:00:01"
                                          className="bp-input w-full"
                                        />
                                      </div>
                                    </jsxRuntime.Fragment>
                                  )}
                                  {storage.type === "nfs" && (
                                    <jsxRuntime.Fragment>
                                      <div>
                                        <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                                          NFS Version
                                        </label>
                                        <select
                                          value={storage.nfsVersion || "v3"}
                                          onChange={(event) =>
                                            updateStorage({
                                              nfsVersion: event.target.value,
                                              ...(event.target.value === "v3"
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
                                          value={storage.nfsServer || ""}
                                          onChange={(event) =>
                                            updateStorage({
                                              nfsServer: event.target.value,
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
                                          value={storage.nfsExportPath || ""}
                                          onChange={(event) =>
                                            updateStorage({
                                              nfsExportPath: event.target.value,
                                            })
                                          }
                                          placeholder="/exports/vcf-datastore"
                                          className="bp-input w-full"
                                        />
                                      </div>
                                      {storage.nfsVersion === "v4.1" && (
                                        <jsxRuntime.Fragment>
                                          <div className="md:col-span-3">
                                            <label className="flex items-center gap-2 text-xs font-medium text-blueprint-text-secondary cursor-pointer">
                                              <input
                                                type="checkbox"
                                                checked={storage.nfsMultipathEnabled || false}
                                                onChange={(event) =>
                                                  updateStorage({
                                                    nfsMultipathEnabled: event.target.checked,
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
                                                checked={storage.nfsKerberosEnabled || false}
                                                onChange={(event) =>
                                                  updateStorage({
                                                    nfsKerberosEnabled: event.target.checked,
                                                  })
                                                }
                                                className="rounded-sm border-blueprint-border text-blueprint-cyan focus:ring-blueprint-cyan"
                                              />
                                              Enable Kerberos Authentication
                                            </label>
                                          </div>
                                          {storage.nfsKerberosEnabled && (
                                            <jsxRuntime.Fragment>
                                              <div>
                                                <label className="block text-xs font-medium text-blueprint-text-secondary mb-1">
                                                  Kerberos Realm
                                                </label>
                                                <input
                                                  type="text"
                                                  value={storage.nfsKerberosRealm || ""}
                                                  onChange={(event) =>
                                                    updateStorage({
                                                      nfsKerberosRealm: event.target.value,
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
                                                  value={storage.nfsKerberosKdc || ""}
                                                  onChange={(event) =>
                                                    updateStorage({
                                                      nfsKerberosKdc: event.target.value,
                                                    })
                                                  }
                                                  placeholder="kdc.corp.example.com"
                                                  className="bp-input w-full"
                                                />
                                              </div>
                                            </jsxRuntime.Fragment>
                                          )}
                                        </jsxRuntime.Fragment>
                                      )}
                                    </jsxRuntime.Fragment>
                                  )}
                                </div>
                              );
                            })()}
                          </div>
                          {(() => {
                            const storage = clusterStorageType(cluster, domain.storageType);
                            return storage.type === "vsan-esa" || storage.type === "vsan-osa";
                          })() &&
                            (() => {
                              const devices = cluster.hostSpec.storageDevices;
                              const storage = clusterStorageType(cluster, domain.storageType);
                              const isEsa = storage.type === "vsan-esa";
                              const updateDevices = (updates) => {
                                const nextDevices = {
                                  ...(devices || {}),
                                  ...updates,
                                };
                                onUpdateCluster(cluster.id, {
                                  hostSpec: {
                                    ...cluster.hostSpec,
                                    storageDevices: nextDevices,
                                  },
                                });
                                let rawCapacityTB;
                                if (isEsa) {
                                  const deviceCount = nextDevices.nvmeDevices ?? 4;
                                  const deviceSizeGB = nextDevices.nvmeDeviceSizeGB ?? 1600;
                                  rawCapacityTB = (deviceCount * deviceSizeGB * cluster.hostCount) / 1024;
                                } else {
                                  const diskGroups = nextDevices.diskGroups ?? 1;
                                  const disksPerGroup = nextDevices.capacityDisksPerGroup ?? 6;
                                  const diskSizeGB = nextDevices.capacityDiskSizeGB ?? 1600;
                                  rawCapacityTB = (diskGroups * disksPerGroup * diskSizeGB * cluster.hostCount) / 1024;
                                }
                                const roundedCapacityTB = Math.round(rawCapacityTB * 10) / 10;
                                if (hasOwnStorageType(cluster)) {
                                  onUpdateCluster(cluster.id, {
                                    storageType: {
                                      ...storage,
                                      capacityTB: roundedCapacityTB,
                                    },
                                  });
                                } else {
                                  onUpdateDomain({
                                    storageType: {
                                      ...domain.storageType,
                                      capacityTB: roundedCapacityTB,
                                    },
                                  });
                                }
                              };
                              return (
                                <jsxRuntime.Fragment>
                                  {isEsa ? (
                                    <jsxRuntime.Fragment>
                                      <div>
                                        <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">
                                          NVMe Devices per Host
                                        </label>
                                        <select
                                          value={(devices == null ? undefined : devices.nvmeDevices) ?? 4}
                                          onChange={(event) =>
                                            updateDevices({
                                              nvmeDevices: parseInt(event.target.value),
                                            })
                                          }
                                          className="bp-input w-full"
                                        >
                                          <CustomValueNote
                                            value={(devices == null ? undefined : devices.nvmeDevices) ?? 4}
                                            presets={WLD_NVME_DEVICE_COUNT_OPTIONS}
                                            format={(count) => `${count} Devices`}
                                          />
                                          {WLD_NVME_DEVICE_COUNT_OPTIONS.map((count) => (
                                            <option value={count} key={count}>
                                              {count} Devices
                                            </option>
                                          ))}
                                        </select>
                                      </div>
                                      <div>
                                        <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">
                                          NVMe Device Size (GB)
                                        </label>
                                        <select
                                          value={(devices == null ? undefined : devices.nvmeDeviceSizeGB) ?? 1600}
                                          onChange={(event) =>
                                            updateDevices({
                                              nvmeDeviceSizeGB: parseInt(event.target.value),
                                            })
                                          }
                                          className="bp-input w-full"
                                        >
                                          <CustomValueNote
                                            value={(devices == null ? undefined : devices.nvmeDeviceSizeGB) ?? 1600}
                                            presets={WLD_NVME_DEVICE_SIZE_OPTIONS}
                                            format={wldFormatDiskSize}
                                          />
                                          {WLD_NVME_DEVICE_SIZE_OPTIONS.map((sizeGB) => (
                                            <option value={sizeGB} key={sizeGB}>
                                              {wldFormatDiskSize(sizeGB)}
                                            </option>
                                          ))}
                                        </select>
                                      </div>
                                    </jsxRuntime.Fragment>
                                  ) : (
                                    <jsxRuntime.Fragment>
                                      <div>
                                        <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">
                                          Disk Groups per Host
                                        </label>
                                        <select
                                          value={(devices == null ? undefined : devices.diskGroups) ?? 1}
                                          onChange={(event) =>
                                            updateDevices({
                                              diskGroups: parseInt(event.target.value),
                                            })
                                          }
                                          className="bp-input w-full"
                                        >
                                          <CustomValueNote
                                            value={(devices == null ? undefined : devices.diskGroups) ?? 1}
                                            presets={WLD_DISK_GROUP_OPTIONS}
                                            format={(groups) => `${groups} Group${groups > 1 ? "s" : ""}`}
                                          />
                                          {WLD_DISK_GROUP_OPTIONS.map((groups) => (
                                            <option value={groups} key={groups}>
                                              {groups} Group{groups > 1 ? "s" : ""}
                                            </option>
                                          ))}
                                        </select>
                                      </div>
                                      <div>
                                        <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">
                                          Capacity Disks per Group
                                        </label>
                                        <select
                                          value={(devices == null ? undefined : devices.capacityDisksPerGroup) ?? 6}
                                          onChange={(event) =>
                                            updateDevices({
                                              capacityDisksPerGroup: parseInt(event.target.value),
                                            })
                                          }
                                          className="bp-input w-full"
                                        >
                                          <CustomValueNote
                                            value={(devices == null ? undefined : devices.capacityDisksPerGroup) ?? 6}
                                            presets={WLD_CAPACITY_DISKS_PER_GROUP_OPTIONS}
                                            format={(disks) => `${disks} Disk${disks > 1 ? "s" : ""}`}
                                          />
                                          {WLD_CAPACITY_DISKS_PER_GROUP_OPTIONS.map((disks) => (
                                            <option value={disks} key={disks}>
                                              {disks} Disk{disks > 1 ? "s" : ""}
                                            </option>
                                          ))}
                                        </select>
                                      </div>
                                      <div>
                                        <label className="block text-sm font-medium text-blueprint-text-secondary mb-1">
                                          Capacity Disk Size (GB)
                                        </label>
                                        <select
                                          value={(devices == null ? undefined : devices.capacityDiskSizeGB) ?? 1600}
                                          onChange={(event) =>
                                            updateDevices({
                                              capacityDiskSizeGB: parseInt(event.target.value),
                                            })
                                          }
                                          className="bp-input w-full"
                                        >
                                          <CustomValueNote
                                            value={(devices == null ? undefined : devices.capacityDiskSizeGB) ?? 1600}
                                            presets={WLD_CAPACITY_DISK_SIZE_OPTIONS}
                                            format={wldFormatDiskSize}
                                          />
                                          {WLD_CAPACITY_DISK_SIZE_OPTIONS.map((sizeGB) => (
                                            <option value={sizeGB} key={sizeGB}>
                                              {wldFormatDiskSize(sizeGB)}
                                            </option>
                                          ))}
                                        </select>
                                      </div>
                                    </jsxRuntime.Fragment>
                                  )}
                                  <div className="col-span-full text-xs text-blueprint-text-secondary bg-blueprint-bg/40 rounded px-2 py-1">
                                    Raw capacity:{" "}
                                    <span className="text-blueprint-amber font-mono">
                                      {isEsa
                                        ? `${((((devices == null ? undefined : devices.nvmeDevices) ?? 4) * ((devices == null ? undefined : devices.nvmeDeviceSizeGB) ?? 1600) * cluster.hostCount) / 1024).toFixed(1)} TB`
                                        : `${((((devices == null ? undefined : devices.diskGroups) ?? 1) * ((devices == null ? undefined : devices.capacityDisksPerGroup) ?? 6) * ((devices == null ? undefined : devices.capacityDiskSizeGB) ?? 1600) * cluster.hostCount) / 1024).toFixed(1)} TB`}
                                    </span>
                                  </div>
                                </jsxRuntime.Fragment>
                              );
                            })()}
                          <div className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              id={`wd-ha-${cluster.id}`}
                              checked={cluster.haEnabled}
                              onChange={(event) =>
                                onUpdateCluster(cluster.id, {
                                  haEnabled: event.target.checked,
                                })
                              }
                              className="w-4 h-4 rounded-sm border-blueprint-border bg-blueprint-bg text-blueprint-amber focus:ring-blueprint-amber"
                            />
                            <label
                              htmlFor={`wd-ha-${cluster.id}`}
                              className="text-sm font-medium text-blueprint-text-secondary"
                            >
                              HA Enabled
                            </label>
                          </div>
                          <div className="flex items-center gap-2">
                            <input
                              type="checkbox"
                              id={`wd-drs-${cluster.id}`}
                              checked={cluster.drsEnabled}
                              onChange={(event) =>
                                onUpdateCluster(cluster.id, {
                                  drsEnabled: event.target.checked,
                                })
                              }
                              className="w-4 h-4 rounded-sm border-blueprint-border bg-blueprint-bg text-blueprint-amber focus:ring-blueprint-amber"
                            />
                            <label
                              htmlFor={`wd-drs-${cluster.id}`}
                              className="text-sm font-medium text-blueprint-text-secondary"
                            >
                              DRS Enabled
                            </label>
                          </div>
                          <ClusterOriginSelect
                            clusterId={cluster.id}
                            origin={cluster.origin}
                            onChange={(origin) =>
                              onUpdateCluster(cluster.id, {
                                origin,
                              })
                            }
                          />
                        </div>
                        {availabilityZones && availabilityZones.length > 0 && onAutoAssignHosts && (
                          <div className="flex justify-end mb-2">
                            <button
                              onClick={() => onAutoAssignHosts(cluster.id)}
                              className="px-3 py-1.5 text-xs font-medium bg-amber-500/20 text-amber-400 border border-amber-500/30 rounded-sm hover:bg-amber-500/30 transition-colors flex items-center gap-1.5"
                            >
                              <WandSparkles size={14} />
                              Auto-Assign AZ & Rack
                            </button>
                          </div>
                        )}
                        <ClusterHostTable
                          cluster={cluster}
                          onUpdateHosts={(clusterId, hosts) => onUpdateClusterHosts(clusterId, hosts)}
                          managementSubnet={hostManagementSubnet}
                          dnsDomain={dnsDomain}
                          vmotionSubnet={vmotionSubnet}
                          vtepSubnet={vtepSubnet}
                          vsanSubnet={vsanSubnet}
                          managementGateway={managementGateway}
                          vmotionGateway={vmotionGateway}
                          vtepGateway={vtepGateway}
                          vsanGateway={vsanGateway}
                          nfsSubnet={nfsSubnet}
                          nfsGateway={nfsGateway}
                          storageType={clusterStorageType(cluster, domain.storageType).type}
                          networkPageLabel="WLD Network"
                          onUpdateSegmentGateway={onUpdateSegmentGateway}
                          startingHostIndex={
                            startingHostIndex +
                            domain.clusters
                              .slice(0, domain.clusters.indexOf(cluster))
                              .reduce((sum, previousCluster) => sum + previousCluster.hostCount, 0)
                          }
                          storageColumnLabel={(() => {
                            const storageTypeName = clusterStorageType(cluster, domain.storageType).type;
                            if (storageTypeName === "nfs") {
                              return "NFS IP";
                            } else if (storageTypeName === "fc-vmfs") {
                              return "Storage IP";
                            } else {
                              return "vSAN IP";
                            }
                          })()}
                          stretchedClusterEnabled={
                            ((stretchedForHostTable = cluster.stretchedCluster) == null
                              ? undefined
                              : stretchedForHostTable.enabled) || false
                          }
                          preferredSiteName={preferredSiteName}
                          secondarySiteName={secondarySiteName}
                          onHostSiteChange={(hostId, site) =>
                            onHostSiteChange == null ? undefined : onHostSiteChange(hostId, site, cluster.id)
                          }
                          availabilityZones={availabilityZones}
                          onHostPlacementChange={(hostId, placement) =>
                            onHostPlacementChange == null
                              ? undefined
                              : onHostPlacementChange(hostId, placement, cluster.id)
                          }
                        />
                        {onAddClusterStorage && onUpdateClusterStorage && onRemoveClusterStorage && (
                          <AdditionalStorageList
                            clusterId={cluster.id}
                            clusterName={cluster.name}
                            additionalStorage={cluster.additionalStorage || []}
                            onAdd={() => onAddClusterStorage(cluster.id)}
                            onUpdate={(storageIndex, updates) =>
                              onUpdateClusterStorage(cluster.id, storageIndex, updates)
                            }
                            onRemove={(storageIndex) => onRemoveClusterStorage(cluster.id, storageIndex)}
                            accentColor="blueprint-amber"
                            primaryStorageType={clusterStorageType(cluster, domain.storageType).type}
                          />
                        )}
                        {onUpdateSupervisor && (
                          <SupervisorSettings
                            cluster={cluster}
                            domainClusterCount={domain.clusters.length}
                            availabilityZones={availabilityZones}
                            onUpdate={(supervisorUpdates) => onUpdateSupervisor(cluster.id, supervisorUpdates)}
                            onAddCluster={onAddCluster}
                          />
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}
          {activeTab === "appliance-ips" && (
            <div className="mb-4">
              <WorkloadApplianceIps
                applianceIPs={domain.applianceIPs}
                onUpdate={onUpdateApplianceIPs}
                networkGateway={networkGateway}
                networkSubnetMask="255.255.255.0"
                domainName={domain.name.replace(/\s+/g, "-").toLowerCase()}
                dnsDomain={dnsSuffix}
                vmRequirements={domain.vmRequirements}
                onUpdateVMRequirements={(vmRequirementUpdates) =>
                  onUpdateDomain({
                    vmRequirements: {
                      ...domain.vmRequirements,
                      ...vmRequirementUpdates,
                    },
                  })
                }
                aviSeConfig={domain.aviSeConfig}
                onUpdateAviSeConfig={(aviSeConfig) =>
                  onUpdateDomain({
                    aviSeConfig,
                  })
                }
                managementSubnet={managementSubnet}
                applianceSubnet={applianceSubnet}
                managementApplianceIPs={managementApplianceIPs}
                occupiedIPs={occupiedIPs}
              />
            </div>
          )}
        </jsxRuntime.Fragment>
      )}
      <div className="mt-4 pt-4 border-t border-blueprint-border">
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-sm font-semibold text-blueprint-text-secondary">Storage Summary</h4>
          {onSetStorageModel && (
            <div className="flex rounded-lg border border-blueprint-border overflow-hidden">
              {["hci", "disaggregated", "mixed"].map((storageModel) => (
                <button
                  onClick={() => onSetStorageModel(storageModel)}
                  className={`px-3 py-1 text-xs font-medium transition-colors ${(domain.storageModel ?? "hci") === storageModel ? "bg-blueprint-amber/20 text-blueprint-amber" : "bg-blueprint-bg-hover text-blueprint-text-dim hover:text-blueprint-white"}`}
                  key={storageModel}
                >
                  {storageModel === "hci" ? "HCI" : storageModel === "disaggregated" ? "Disaggregated" : "Mixed"}
                </button>
              ))}
            </div>
          )}
        </div>
        <div className="grid grid-cols-1 gap-2 mb-3">
          {domain.clusters.map((cluster) => {
            const storage = clusterStorageType(cluster, domain.storageType);
            const typeLabel =
              storage.type === "vsan-esa"
                ? "vSAN ESA"
                : storage.type === "vsan-osa"
                  ? "vSAN OSA"
                  : storage.type === "fc-vmfs"
                    ? "FC-VMFS"
                    : "NFS";
            const capacity = storage.capacityTB ? `${storage.capacityTB} TB` : "";
            const details =
              storage.type === "nfs"
                ? storage.nfsServer
                  ? ` — ${capacity ? capacity + ", " : ""}${storage.nfsVersion || "v3"} ${storage.nfsServer}${storage.nfsExportPath || ""}`
                  : ` — ${capacity ? capacity + ", " : ""}${storage.nfsVersion || "v3"}${storage.datastoreName ? ", " + storage.datastoreName : ""}`
                : storage.type === "vsan-osa" || storage.type === "vsan-esa"
                  ? ` — ${capacity ? capacity + ", " : ""}FTT=${storage.ftt}${storage.datastoreName ? ", " + storage.datastoreName : ""}`
                  : storage.type === "fc-vmfs"
                    ? ` — ${capacity ? capacity + (storage.fcDatastoreName ? ", " : "") : ""}${storage.fcDatastoreName || ""}`
                    : capacity
                      ? ` — ${capacity}`
                      : "";
            return (
              <div
                className="flex items-center gap-2 px-3 py-1.5 bg-blueprint-bg-hover rounded text-xs"
                key={cluster.id}
              >
                <span className="text-blueprint-amber font-medium">{cluster.name}:</span>
                <span className="text-blueprint-white">{typeLabel}</span>
                <span className="text-blueprint-text-dim">{details}</span>
                {hasOwnStorageType(cluster) && (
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
        {(domain.storageModel ?? "hci") === "disaggregated" && (
          <div className="mb-3 px-3 py-2 bg-purple-400/10 border border-purple-400/20 rounded-sm text-xs text-purple-300">
            Compute clusters consume storage via HCI Mesh from the storage clusters below. No local vSAN on compute
            hosts.
          </div>
        )}
        {(domain.storageModel ?? "hci") !== "hci" &&
          onAddStorageCluster &&
          onUpdateStorageCluster &&
          onRemoveStorageCluster && (
            <StorageClusterList
              storageClusters={domain.storageClusters ?? []}
              onAdd={onAddStorageCluster}
              onUpdate={onUpdateStorageCluster}
              onRemove={onRemoveStorageCluster}
              availabilityZones={availabilityZones}
              faultDomains={faultDomains}
              startingHostIndex={
                startingHostIndex + domain.clusters.reduce((sum, cluster) => sum + cluster.hostCount, 0)
              }
            />
          )}
      </div>
    </div>
  );
}
const HOSTS_PER_RACK = 12;
// A workload domain's own network segment (WLD Network page), or {} when it has none.
const wldNet = (wld, key) => (wld && wld.networkConfig && wld.networkConfig[key]) || {};
function DomainEditor() {
  var stretchedForEnabled;
  var stretchedForConfigured;
  var stretchedForPreferred;
  var preferredSite;
  var stretchedForSecondary;
  var secondarySite;
  var azConfig;
  var faultDomainConfig;
  const instance = useActiveInstance();
  const fleetEnabled = useFleetEnabled();
  const enterpriseConfig = useEnterpriseConfig();
  const dnsDomain = dnsDomainOf(instance.networkConfig);
  const updateManagementHostCount = useDesignStore((state) => state.updateActiveInstanceManagementHostCount);
  const updateManagementHostSpec = useDesignStore((state) => state.updateActiveInstanceManagementHostSpec);
  const updateManagementStorage = useDesignStore((state) => state.updateActiveInstanceManagementStorage);
  const addManagementCluster = useDesignStore((state) => state.addActiveInstanceManagementCluster);
  const updateManagementCluster = useDesignStore((state) => state.updateActiveInstanceManagementCluster);
  const removeManagementCluster = useDesignStore((state) => state.removeActiveInstanceManagementCluster);
  const updateManagementClusterHosts = useDesignStore((state) => state.updateActiveInstanceManagementClusterHosts);
  const addWorkloadDomain = useDesignStore((state) => state.addActiveInstanceWorkloadDomain);
  const updateWorkloadDomain = useDesignStore((state) => state.updateActiveInstanceWorkloadDomain);
  const removeWorkloadDomain = useDesignStore((state) => state.removeActiveInstanceWorkloadDomain);
  const addWorkloadDomainCluster = useDesignStore((state) => state.addActiveInstanceWorkloadDomainCluster);
  const updateWorkloadDomainCluster = useDesignStore((state) => state.updateActiveInstanceWorkloadDomainCluster);
  const removeWorkloadDomainCluster = useDesignStore((state) => state.removeActiveInstanceWorkloadDomainCluster);
  const updateWorkloadDomainClusterHosts = useDesignStore(
    (state) => state.updateActiveInstanceWorkloadDomainClusterHosts,
  );
  const updateWorkloadDomainApplianceIps = useDesignStore(
    (state) => state.updateActiveInstanceWorkloadDomainApplianceIPs,
  );
  const addManagementClusterStorage = useDesignStore((state) => state.addActiveInstanceManagementClusterStorage);
  const updateManagementClusterStorage = useDesignStore((state) => state.updateActiveInstanceManagementClusterStorage);
  const removeManagementClusterStorage = useDesignStore((state) => state.removeActiveInstanceManagementClusterStorage);
  const addWorkloadClusterStorage = useDesignStore((state) => state.addActiveInstanceWorkloadClusterStorage);
  const updateWorkloadClusterStorage = useDesignStore((state) => state.updateActiveInstanceWorkloadClusterStorage);
  const removeWorkloadClusterStorage = useDesignStore((state) => state.removeActiveInstanceWorkloadClusterStorage);
  const setManagementStorageModel = useDesignStore((state) => state.setManagementStorageModel);
  const addManagementStorageCluster = useDesignStore((state) => state.addManagementStorageCluster);
  const updateManagementStorageCluster = useDesignStore((state) => state.updateManagementStorageCluster);
  const removeManagementStorageCluster = useDesignStore((state) => state.removeManagementStorageCluster);
  const setWorkloadDomainStorageModel = useDesignStore((state) => state.setWorkloadDomainStorageModel);
  const addWorkloadDomainStorageCluster = useDesignStore((state) => state.addWorkloadDomainStorageCluster);
  const updateWorkloadDomainStorageCluster = useDesignStore((state) => state.updateWorkloadDomainStorageCluster);
  const removeWorkloadDomainStorageCluster = useDesignStore((state) => state.removeWorkloadDomainStorageCluster);
  const setSupervisorCluster = useDesignStore((state) => state.setSupervisorCluster);
  const updateNetworkSegment = useDesignStore((state) => state.updateActiveInstanceNetworkSegment);
  const updateWldSegment = useDesignStore((state) => state.updateWldNetworkSegment);
  const updateSegmentGateway = React.useCallback(
    (segment, gateway) => {
      updateNetworkSegment(segment, {
        gateway,
      });
    },
    [updateNetworkSegment],
  );
  const occupiedIps = React.useMemo(() => {
    const ips = new Set();
    for (const cluster of instance.managementDomain.clusters || []) {
      for (const host of cluster.hosts || []) {
        if (host.ipAddress) {
          ips.add(host.ipAddress);
        }
      }
    }
    for (const domain of instance.workloadDomains || []) {
      for (const cluster of domain.clusters || []) {
        for (const host of cluster.hosts || []) {
          if (host.ipAddress) {
            ips.add(host.ipAddress);
          }
        }
      }
    }
    return ips;
  }, [instance.managementDomain.clusters, instance.workloadDomains]);
  const assignHostToSite = useDesignStore((state) => state.assignHostToSite);
  const setHostPlacement = useDesignStore((state) => state.setHostPlacement);
  const autoDistributeHostsToRacks = useDesignStore((state) => state.autoDistributeHostsToRacks);
  const toggleClusterStretched = useDesignStore((state) => state.toggleClusterStretched);
  const toggleWorkloadDomainStretched = useDesignStore((state) => state.toggleWorkloadDomainStretched);
  const rackOverflow = React.useMemo(() => {
    const managementHosts = instance.managementDomain.clusters.reduce((sum, cluster) => sum + cluster.hostCount, 0);
    const workloadHosts = instance.workloadDomains.reduce(
      (total, domain) => total + domain.clusters.reduce((sum, cluster) => sum + cluster.hostCount, 0),
      0,
    );
    const storageClusterHosts = instance.workloadDomains.reduce(
      (total, domain) => total + (domain.storageClusters ?? []).reduce((sum, cluster) => sum + cluster.hostCount, 0),
      0,
    );
    const totalHosts = managementHosts + workloadHosts + storageClusterHosts;
    const azConfig = enterpriseConfig == null ? undefined : enterpriseConfig.availabilityZones;
    let rackCount = 0;
    if (azConfig != null && azConfig.enabled && azConfig.zones) {
      for (const zone of azConfig.zones) {
        if (zone.racks && zone.racks.length > 0) {
          rackCount += zone.racks.length;
        } else if (zone.rackCount > 0) {
          rackCount += zone.rackCount;
        }
      }
    }
    if (rackCount === 0) {
      rackCount = Math.ceil(totalHosts / HOSTS_PER_RACK);
    }
    const capacity = rackCount * HOSTS_PER_RACK;
    if (totalHosts > capacity) {
      return {
        totalHosts,
        totalRacks: rackCount,
        totalCapacity: capacity,
        overflow: totalHosts - capacity,
      };
    } else {
      return null;
    }
  }, [
    instance.managementDomain.clusters,
    instance.workloadDomains,
    enterpriseConfig == null ? undefined : enterpriseConfig.availabilityZones,
  ]);
  const [expandedClusters, setExpandedClusters] = React.useState({});
  const [expandedDomains, setExpandedDomains] = React.useState({});
  const [activeTabs, setActiveTabs] = React.useState({});
  const toggleClusterExpanded = (key) => {
    setExpandedClusters((previous) => ({
      ...previous,
      [key]: !previous[key],
    }));
  };
  const toggleDomainExpanded = (domainId) => {
    setExpandedDomains((previous) => ({
      ...previous,
      [domainId]: !previous[domainId],
    }));
  };
  return (
    <div className="p-8">
      <div className="flex items-center gap-3 mb-8">
        <h1 className="text-3xl font-bold text-blueprint-white">Domains & Clusters</h1>
        {fleetEnabled && (
          <div className="flex items-center gap-2 px-3 py-1 bg-blueprint-cyan/10 border border-blueprint-cyan/30 rounded-full">
            <Cloud size={16} className="text-blueprint-cyan" />
            <span className="text-sm text-blueprint-cyan font-medium">
              {instance.instanceName}
              {!instance.isFleetInstance && " (Primary)"}
            </span>
          </div>
        )}
      </div>
      {rackOverflow && (
        <div className="mb-6 p-4 bg-red-500/10 border border-red-500/30 rounded-lg flex items-start gap-3">
          <TriangleAlert size={20} className="text-red-400 mt-0.5 shrink-0" />
          <div className="text-sm">
            <p className="text-red-400 font-semibold">Rack Capacity Exceeded</p>
            <p className="text-blueprint-text-secondary mt-1">
              You have <span className="text-red-400 font-mono font-bold">{rackOverflow.totalHosts}</span> hosts but
              only <span className="text-blueprint-white font-mono">{rackOverflow.totalRacks}</span> rack
              {rackOverflow.totalRacks !== 1 ? "s" : ""} configured ({rackOverflow.totalCapacity} slots at{" "}
              {HOSTS_PER_RACK} hosts/rack). You need{" "}
              <span className="text-red-400 font-mono font-bold">
                {Math.ceil(rackOverflow.totalHosts / HOSTS_PER_RACK)}
              </span>{" "}
              racks to accommodate all hosts, or reduce the host count by {rackOverflow.overflow}.
            </p>
          </div>
        </div>
      )}
      <ManagementDomainClusters
        managementDomain={instance.managementDomain}
        expandedClusters={expandedClusters}
        onToggleClusterExpanded={toggleClusterExpanded}
        onAddCluster={() => {
          const clusterId = crypto.randomUUID();
          addManagementCluster({
            id: clusterId,
          });
          setExpandedClusters((previous) => ({
            ...previous,
            [clusterId]: true,
          }));
        }}
        onUpdateCluster={updateManagementCluster}
        onRemoveCluster={removeManagementCluster}
        onUpdateHostCount={updateManagementHostCount}
        onUpdateHostSpec={updateManagementHostSpec}
        onUpdateStorage={updateManagementStorage}
        onUpdateClusterHosts={updateManagementClusterHosts}
        managementSubnet={instance.networkConfig.management.subnet}
        dnsDomain={dnsDomain}
        vmotionSubnet={instance.networkConfig.vmotion.subnet}
        vtepSubnet={instance.networkConfig.nsxOverlay.subnet}
        vsanSubnet={instance.networkConfig.vsan.subnet}
        managementGateway={instance.networkConfig.management.gateway}
        vmotionGateway={instance.networkConfig.vmotion.gateway}
        vtepGateway={instance.networkConfig.nsxOverlay.gateway}
        vsanGateway={instance.networkConfig.vsan.gateway}
        nfsSubnet={instance.networkConfig.nfs && instance.networkConfig.nfs.subnet}
        nfsGateway={instance.networkConfig.nfs && instance.networkConfig.nfs.gateway}
        onUpdateSegmentGateway={updateSegmentGateway}
        stretchedClusterEnabled={
          (stretchedForEnabled = enterpriseConfig == null ? undefined : enterpriseConfig.stretchedCluster) == null
            ? undefined
            : stretchedForEnabled.enabled
        }
        enterpriseStretchedConfigured={
          (stretchedForConfigured = enterpriseConfig == null ? undefined : enterpriseConfig.stretchedCluster) != null &&
          !!stretchedForConfigured.enabled
        }
        onToggleClusterStretched={toggleClusterStretched}
        preferredSiteName={
          (preferredSite =
            (stretchedForPreferred = enterpriseConfig == null ? undefined : enterpriseConfig.stretchedCluster) == null
              ? undefined
              : stretchedForPreferred.preferredSite) == null
            ? undefined
            : preferredSite.name
        }
        secondarySiteName={
          (secondarySite =
            (stretchedForSecondary = enterpriseConfig == null ? undefined : enterpriseConfig.stretchedCluster) == null
              ? undefined
              : stretchedForSecondary.secondarySite) == null
            ? undefined
            : secondarySite.name
        }
        onHostSiteChange={(hostId, site, clusterId) => assignHostToSite(hostId, site, clusterId)}
        availabilityZones={
          (azConfig = enterpriseConfig == null ? undefined : enterpriseConfig.availabilityZones) == null
            ? undefined
            : azConfig.zones
        }
        onHostPlacementChange={(hostId, placement, clusterId) => setHostPlacement(hostId, clusterId, placement)}
        onAutoAssignHosts={(clusterId) => autoDistributeHostsToRacks(clusterId)}
        onAddClusterStorage={(clusterId) => addManagementClusterStorage(clusterId)}
        onUpdateClusterStorage={(clusterId, storageIndex, updates) =>
          updateManagementClusterStorage(clusterId, storageIndex, updates)
        }
        onRemoveClusterStorage={(clusterId, storageIndex) => removeManagementClusterStorage(clusterId, storageIndex)}
        onSetStorageModel={setManagementStorageModel}
        onAddStorageCluster={() => addManagementStorageCluster()}
        onUpdateStorageCluster={updateManagementStorageCluster}
        onRemoveStorageCluster={removeManagementStorageCluster}
        faultDomains={
          (faultDomainConfig = enterpriseConfig == null ? undefined : enterpriseConfig.faultDomains) == null
            ? undefined
            : faultDomainConfig.domains
        }
      />
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-xl font-semibold text-blueprint-white">Workload Domains</h2>
        <button
          onClick={() => addWorkloadDomain()}
          title={
            vcfx.isConsolidated(instance)
              ? "Adds a VI workload domain next to the consolidated management domain"
              : undefined
          }
          className="flex items-center gap-2 px-4 py-2 bg-blueprint-cyan text-blueprint-bg font-medium rounded-lg hover:bg-blueprint-cyan/90 transition-colors disabled:opacity-40 disabled:cursor-not-allowed"
        >
          <Plus size={20} />
          Add Domain
        </button>
      </div>
      {vcfx.consolidatedWldNotice({
        jsx: jsxRuntime,
        view: instance,
      })}
      {instance.workloadDomains.length === 0 && vcfx.isConsolidated(instance) ? null : instance.workloadDomains
          .length === 0 ? (
        <div className="bg-blueprint-bg-card rounded-xl border-2 border-dashed border-blueprint-border p-8 text-center">
          <p className="text-blueprint-text-dim mb-4">No workload domains configured</p>
          <button
            onClick={() => addWorkloadDomain()}
            className="text-blueprint-cyan hover:text-blueprint-white transition-colors"
          >
            Add workload domain
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {instance.workloadDomains.map((domain, domainIndex) => {
            var applianceNetwork;
            var stretchedForDomain;
            var stretchedForConfigured;
            var stretchedForPreferred;
            var preferredSite;
            var stretchedForSecondary;
            var secondarySite;
            var azConfig;
            var faultDomainConfig;
            const managementHosts = instance.managementDomain.clusters.reduce(
              (sum, cluster) => sum + cluster.hostCount,
              0,
            );
            const precedingHosts = instance.workloadDomains
              .slice(0, domainIndex)
              .reduce(
                (total, precedingDomain) =>
                  total + precedingDomain.clusters.reduce((sum, cluster) => sum + cluster.hostCount, 0),
                0,
              );
            const startingHostIndex = managementHosts + precedingHosts;
            return (
              <WorkloadDomainCard
                workloadDomain={domain}
                expandedClusters={expandedClusters}
                isExpanded={expandedDomains[domain.id] || false}
                activeTab={activeTabs[domain.id] || "clusters"}
                networkGateway={instance.networkConfig.management.gateway}
                managementSubnet={instance.networkConfig.management.subnet}
                applianceSubnet={
                  (applianceNetwork = instance.networkConfig.applianceManagement) == null
                    ? undefined
                    : applianceNetwork.subnet
                }
                managementApplianceIPs={instance.managementDomain.applianceIPs}
                occupiedIPs={occupiedIps}
                dnsDomain={dnsDomain}
                // Host networks come from the domain's own WLD Network page; its vCenter and NSX
                // appliances (managementSubnet above) stay on the management domain's network.
                hostManagementSubnet={wldNet(domain, "management").subnet}
                vmotionSubnet={wldNet(domain, "vmotion").subnet}
                vtepSubnet={wldNet(domain, "nsxOverlay").subnet}
                vsanSubnet={wldNet(domain, "vsan").subnet}
                nfsSubnet={wldNet(domain, "nfs").subnet}
                managementGateway={wldNet(domain, "management").gateway}
                vmotionGateway={wldNet(domain, "vmotion").gateway}
                vtepGateway={wldNet(domain, "nsxOverlay").gateway}
                vsanGateway={wldNet(domain, "vsan").gateway}
                nfsGateway={wldNet(domain, "nfs").gateway}
                onUpdateSegmentGateway={(seg, gw) => updateWldSegment(domain.id, seg, { gateway: gw })}
                startingHostIndex={startingHostIndex}
                onToggleExpanded={() => toggleDomainExpanded(domain.id)}
                onSetActiveTab={(activeTab) =>
                  setActiveTabs((previous) => ({
                    ...previous,
                    [domain.id]: activeTab,
                  }))
                }
                onToggleClusterExpanded={toggleClusterExpanded}
                onUpdateDomain={(domainUpdates) => updateWorkloadDomain(domain.id, domainUpdates)}
                onRemoveDomain={() => removeWorkloadDomain(domain.id)}
                onAddCluster={() => {
                  const clusterId = crypto.randomUUID();
                  addWorkloadDomainCluster(domain.id, {
                    id: clusterId,
                  });
                  setExpandedClusters((previous) => ({
                    ...previous,
                    [`${domain.id}-${clusterId}`]: true,
                  }));
                }}
                onUpdateCluster={(clusterId, updates) => updateWorkloadDomainCluster(domain.id, clusterId, updates)}
                onRemoveCluster={(clusterId) => removeWorkloadDomainCluster(domain.id, clusterId)}
                onUpdateClusterHosts={(clusterId, hosts) =>
                  updateWorkloadDomainClusterHosts(domain.id, clusterId, hosts)
                }
                onUpdateApplianceIPs={(applianceIps) => updateWorkloadDomainApplianceIps(domain.id, applianceIps)}
                stretchedClusterEnabled={
                  ((stretchedForDomain = domain.stretchedCluster) == null ? undefined : stretchedForDomain.enabled) ||
                  false
                }
                enterpriseStretchedConfigured={
                  (stretchedForConfigured = enterpriseConfig == null ? undefined : enterpriseConfig.stretchedCluster) !=
                    null && !!stretchedForConfigured.enabled
                }
                onToggleStretched={(enabled) => toggleWorkloadDomainStretched(domain.id, enabled)}
                onToggleClusterStretched={toggleClusterStretched}
                preferredSiteName={
                  (preferredSite =
                    (stretchedForPreferred =
                      enterpriseConfig == null ? undefined : enterpriseConfig.stretchedCluster) == null
                      ? undefined
                      : stretchedForPreferred.preferredSite) == null
                    ? undefined
                    : preferredSite.name
                }
                secondarySiteName={
                  (secondarySite =
                    (stretchedForSecondary =
                      enterpriseConfig == null ? undefined : enterpriseConfig.stretchedCluster) == null
                      ? undefined
                      : stretchedForSecondary.secondarySite) == null
                    ? undefined
                    : secondarySite.name
                }
                onHostSiteChange={(hostId, site, clusterId) => assignHostToSite(hostId, site, clusterId)}
                availabilityZones={
                  (azConfig = enterpriseConfig == null ? undefined : enterpriseConfig.availabilityZones) == null
                    ? undefined
                    : azConfig.zones
                }
                onHostPlacementChange={(hostId, placement, clusterId) => setHostPlacement(hostId, clusterId, placement)}
                onAutoAssignHosts={(clusterId) => autoDistributeHostsToRacks(clusterId)}
                onAddClusterStorage={(clusterId) => addWorkloadClusterStorage(domain.id, clusterId)}
                onUpdateClusterStorage={(clusterId, storageIndex, updates) =>
                  updateWorkloadClusterStorage(domain.id, clusterId, storageIndex, updates)
                }
                onRemoveClusterStorage={(clusterId, storageIndex) =>
                  removeWorkloadClusterStorage(domain.id, clusterId, storageIndex)
                }
                onSetStorageModel={(storageModel) => setWorkloadDomainStorageModel(domain.id, storageModel)}
                onAddStorageCluster={() => addWorkloadDomainStorageCluster(domain.id)}
                onUpdateStorageCluster={(storageClusterId, updates) =>
                  updateWorkloadDomainStorageCluster(domain.id, storageClusterId, updates)
                }
                onRemoveStorageCluster={(storageClusterId) =>
                  removeWorkloadDomainStorageCluster(domain.id, storageClusterId)
                }
                faultDomains={
                  (faultDomainConfig = enterpriseConfig == null ? undefined : enterpriseConfig.faultDomains) == null
                    ? undefined
                    : faultDomainConfig.domains
                }
                onUpdateSupervisor={(clusterId, supervisorUpdates) =>
                  setSupervisorCluster(domain.id, clusterId, supervisorUpdates)
                }
                key={domain.id}
              />
            );
          })}
        </div>
      )}
    </div>
  );
}
export { DomainEditor as default };
