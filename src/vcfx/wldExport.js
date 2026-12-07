/*
 * Workload domain export for SDDC Manager (VCF 9.1 API): one bundle per workload domain with the
 * bodies of the three calls that create it, in order:
 *
 *   1. POST /v1/network-pools                 NetworkPool { name, networks[] }
 *   2. POST /v1/hosts (once per host)         HostCommissionSpec { fqdn, username, password,
 *                                             storageType, networkPoolId, networkPoolName }
 *   3. POST /v1/domains/validations, then
 *      POST /v1/domains                       DomainCreationSpec
 *   4. POST /v1/clusters (extra clusters)     { domainId, computeSpec } (one cluster per call)
 *
 * Shapes follow the SDDC Manager API 9.1 data structures (DomainCreationSpec, ClusterSpec,
 * HostSpec, VcenterSpec, NsxTSpec, NetworkSpec, VdsSpec, PortgroupSpec, NsxTClusterSpec,
 * NetworkPool, Network, IpPool, HostCommissionSpec). The field status of NetworkProfile,
 * UplinkProfile and IpAddressPoolSpec is taken from the API's example JSON, not from their field
 * tables, so the bundle tells the reader to run the validation call first.
 *
 * What the design does not hold (host IDs from commissioning, cluster image ID, appliance IP
 * addresses, passwords) is written as a placeholder in the bring-up export's style.
 */
import { byState, resolveLayout } from "./vds.js";
import { datastoreName } from "./datastore.js";

const PH = (what) => `<--ENTER-${what}-->`;
const pad = (n) => String(n).padStart(2, "0");
const slug = (s) =>
  String(s || "")
    .toLowerCase()
    .replace(/[^a-z0-9-]+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-|-$/g, "");

function ipToInt(ip) {
  const m = /^\s*(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})\s*$/.exec(ip || "");
  if (!m) return null;
  const o = m.slice(1).map(Number);
  return o.some((x) => x > 255) ? null : o[0] * 2 ** 24 + o[1] * 2 ** 16 + o[2] * 2 ** 8 + o[3];
}
const intToIp = (n) => [24, 16, 8, 0].map((s) => Math.floor(n / 2 ** s) % 256).join(".");
const isIp = (ip) => ipToInt(ip) !== null;

/** "10.0.103.0/24" -> { network: "10.0.103.0", mask: "255.255.255.0", cidr }, or null. */
function cidrParts(cidr) {
  const m = /^\s*([\d.]+)\/(\d{1,2})\s*$/.exec(cidr || "");
  if (!m || !isIp(m[1]) || Number(m[2]) > 32) return null;
  const bits = Number(m[2]);
  const size = 2 ** (32 - bits);
  const network = Math.floor(ipToInt(m[1]) / size) * size;
  return { network: intToIp(network), mask: intToIp(2 ** 32 - size), cidr: `${intToIp(network)}/${bits}` };
}

const VM_SIZES = { tiny: "tiny", small: "small", medium: "medium", large: "large", "extra-large": "xlarge" };
const NSX_SIZES = { small: "small", medium: "medium", large: "large", "extra-large": "xlarge" };
const COMMISSION_STORAGE = { "vsan-esa": "VSAN_ESA", "vsan-osa": "VSAN", nfs: "NFS", "fc-vmfs": "VMFS_FC" };

/** Short name used for the domain's objects: the first cluster's name without "-cl01", or the domain name. */
export function wldPrefix(wld, index = 0) {
  const c = (wld.clusters || [])[0];
  const fromCluster = slug(((c && c.name) || "").replace(/[-_]?(cl|cluster)[-_]?\d*$/i, ""));
  return fromCluster || slug(wld.name) || `w${pad(index + 1)}`;
}

const storageOf = (wld, cluster) => (cluster && cluster.storageType) || wld.storageType || {};

/** The workload domain seen as a design, so the vDS layout code can be reused. */
export const wldAsDesign = (wld, cluster = (wld.clusters || [])[0] || {}) => asDesign(wld, cluster);
const asDesign = (wld, cluster) => ({
  managementDomain: { ...wld, clusters: [{ ...cluster, storageType: storageOf(wld, cluster) }] },
  networkConfig: wld.networkConfig || {},
});

function networkPool(wld, prefix, storageType, notes) {
  const nc = wld.networkConfig || {};
  const nets = [["VMOTION", nc.vmotion]];
  if (storageType === "vsan-esa" || storageType === "vsan-osa") nets.push(["VSAN", nc.vsan]);
  if (storageType === "nfs") nets.push(["NFS", nc.nfs]);
  const networks = [];
  for (const [type, seg] of nets) {
    const parts = seg && cidrParts(seg.subnet);
    if (!parts) {
      notes.push(`${type}: no subnet on the WLD Network page, so the network pool entry is a placeholder.`);
    }
    networks.push({
      type,
      vlanId: (seg && Number(seg.vlanId)) || 0,
      mtu: (seg && Number(seg.mtu)) || (type === "MANAGEMENT" ? 1500 : 9000),
      subnet: parts ? parts.network : PH(`${type}-SUBNET`),
      mask: parts ? parts.mask : PH(`${type}-MASK`),
      gateway: (seg && isIp(seg.gateway) && seg.gateway.trim()) || PH(`${type}-GATEWAY`),
      ipPools: [
        {
          start: (seg && isIp(seg.ipPoolStart) && seg.ipPoolStart.trim()) || PH(`${type}-POOL-START`),
          end: (seg && isIp(seg.ipPoolEnd) && seg.ipPoolEnd.trim()) || PH(`${type}-POOL-END`),
        },
      ],
    });
  }
  return { name: wld.networkPoolName || `${prefix}-np01`, networks };
}

function datastoreSpec(storage, clusterPrefix, nc, notes) {
  switch (storage.type) {
    case "vsan-esa":
    case "vsan-osa":
      return {
        vsanDatastoreSpec: {
          datastoreName: datastoreName(storage, clusterPrefix),
          failuresToTolerate: storage.ftt ?? 1,
          esaConfig: { enabled: storage.type === "vsan-esa" },
        },
      };
    case "nfs":
      return {
        nfsDatastoreSpecs: [
          {
            datastoreName: datastoreName(storage, clusterPrefix),
            nasVolume: {
              serverName: String(storage.nfsServer || PH("NFS-SERVER"))
                .split(/[,\s]+/)
                .filter(Boolean),
              path: storage.nfsExportPath || PH("NFS-EXPORT-PATH"),
              readOnly: false,
              enableBindToVmknic: !!nc.nfs && nc.nfs.bindToVmknic !== false,
            },
          },
        ],
      };
    case "fc-vmfs":
      return {
        vmfsDatastoreSpec: { fcSpec: [{ datastoreName: datastoreName(storage, clusterPrefix) }] },
      };
    default:
      notes.push(
        `Principal storage "${storage.type || "none"}" has no datastore mapping: datastoreSpec is a placeholder.`,
      );
      return { vmfsDatastoreSpec: { fcSpec: [{ datastoreName: PH("DATASTORE-NAME") }] } };
  }
}

function clusterSpec(wld, cluster, ci, prefix, dnsDomain, notes) {
  const nc = wld.networkConfig || {};
  const storage = storageOf(wld, cluster);
  const cp = `${prefix}-cl${pad(ci + 1)}`;
  const layout = resolveLayout(asDesign(wld, cluster), `${prefix}`, { wld: true });
  // resolveLayout names switches after cluster 01; give later clusters their own names.
  const vdsName = (sw) => (ci === 0 ? sw.name : sw.name.replace(`${prefix}-cl01-`, `${cp}-`));
  const vmNics = layout.switches.flatMap((sw) =>
    sw.vmnics.map((id, u) => ({ id, vdsName: vdsName(sw), uplink: sw.uplinks[u] })),
  );
  const count = Math.max(Number(cluster.hostCount) || 0, 1);
  const hostSpecs = Array.from({ length: count }, (_, h) => ({
    id: PH(`HOST-ID-${cp.toUpperCase()}-ESX${pad(h + 1)}`),
    hostName: `${cp}-esx${pad(h + 1)}.${dnsDomain}`,
    hostNetworkSpec: { vmNics },
  }));

  const nsxSw = layout.switches[layout.nsx.vds];
  const overlay = nc.nsxOverlay;
  const tep = overlay && cidrParts(overlay.subnet);
  // One TEP pool per domain: later clusters reuse it by name (IpAddressPoolSpec creates or reuses).
  const tepPoolName = `${prefix}-tep01`;
  const uplinkProfileName = `${cp}-uplink-profile01`;
  const nsxUplink = (u) => u.replace(/^uplink(\d+)$/, "uplink-$1");
  if (!tep) notes.push("NSX Overlay TEP: no subnet on the WLD Network page, so the TEP pool is a placeholder.");

  const vdsSpecs = layout.switches.map((sw) => {
    const spec = { name: vdsName(sw), mtu: sw.mtu };
    const pgs = Object.values(layout.traffic)
      .filter((t) => t.vds === sw.index)
      .map((t) => ({
        name: t.portGroup.replace(`${prefix}-cl01-`, `${cp}-`),
        transportType: t.type,
        ...(sw.lag
          ? { teamingPolicy: "failover_explicit", activeUplinks: [sw.lag.name], standByUplinks: [] }
          : {
              teamingPolicy: t.teaming,
              activeUplinks: byState(t.uplinks, "active"),
              standByUplinks: byState(t.uplinks, "standby"),
            }),
      }));
    if (pgs.length) spec.portGroupSpecs = pgs;
    if (sw.index === layout.nsx.vds) {
      spec.nsxtSwitchConfig = {
        transportZones: [
          ...(layout.nsx.vlanTransportZone
            ? [{ name: layout.nsx.vlanTransportZone.name.trim() || "nsx-vlan-transportzone", transportType: "VLAN" }]
            : []),
          { name: `overlay-tz-${prefix}-nsx01`, transportType: "OVERLAY" },
        ],
        hostSwitchOperationalMode: layout.nsx.mode,
      };
    }
    if (sw.lag)
      spec.lagSpecs = [
        {
          name: sw.lag.name,
          uplinksCount: sw.uplinks.length,
          lacpMode: sw.lag.lacpMode,
          loadBalancingMode: sw.lag.loadBalancingMode,
          lacpTimeoutMode: sw.lag.lacpTimeoutMode,
        },
      ];
    return spec;
  });

  const teaming = nsxSw.lag
    ? { policy: "FAILOVER_ORDER", activeUplinks: [nsxSw.lag.name], standByUplinks: [] }
    : {
        policy: layout.nsx.teaming,
        activeUplinks: byState(layout.nsx.uplinks, "active").map(nsxUplink),
        standByUplinks: byState(layout.nsx.uplinks, "standby").map(nsxUplink),
      };

  return {
    name: cluster.name || `${cp}`,
    clusterImageId: PH("CLUSTER-IMAGE-ID"),
    hostSpecs,
    datastoreSpec: datastoreSpec(storage, cp, nc, notes),
    networkSpec: {
      vdsSpecs,
      nsxClusterSpec: {
        nsxTClusterSpec: {
          ipAddressPoolsSpec: [
            {
              name: tepPoolName,
              subnets: [
                {
                  cidr: tep ? tep.cidr : PH("TEP-CIDR"),
                  gateway: (overlay && isIp(overlay.gateway) && overlay.gateway.trim()) || PH("TEP-GATEWAY"),
                  ipAddressPoolRanges: [
                    {
                      start:
                        (overlay && isIp(overlay.ipPoolStart) && overlay.ipPoolStart.trim()) || PH("TEP-POOL-START"),
                      end: (overlay && isIp(overlay.ipPoolEnd) && overlay.ipPoolEnd.trim()) || PH("TEP-POOL-END"),
                    },
                  ],
                },
              ],
            },
          ],
          uplinkProfiles: [
            { name: uplinkProfileName, teamings: [teaming], transportVlan: (overlay && Number(overlay.vlanId)) || 0 },
          ],
        },
      },
      networkProfiles: [
        {
          name: `${cp}-network-profile01`,
          isDefault: true,
          nsxtHostSwitchConfigs: [
            {
              vdsName: vdsName(nsxSw),
              uplinkProfileName,
              ipAddressPoolName: tepPoolName,
              vdsUplinkToNsxUplink: nsxSw.uplinks.map((u) => ({ vdsUplinkName: u, nsxUplinkName: nsxUplink(u) })),
            },
          ],
        },
      ],
    },
    advancedOptions: { highAvailability: { enabled: cluster.haEnabled !== false } },
  };
}

function vcenterSpec(design, wld, prefix, dnsDomain) {
  const nc = design.networkConfig || {};
  const seg =
    nc.applianceManagement && cidrParts(nc.applianceManagement.subnet) ? nc.applianceManagement : nc.management;
  const parts = seg && cidrParts(seg.subnet);
  const vc = (wld.vmRequirements && wld.vmRequirements.vCenterServer) || {};
  return {
    name: `${prefix}-vc01`,
    networkDetailsSpec: {
      ipAddress: ipOr(wld.applianceIPs && wld.applianceIPs.vCenterServer, "VCENTER-IP"),
      dnsName: `${prefix}-vc01.${dnsDomain}`,
      gateway: (seg && isIp(seg.gateway) && seg.gateway.trim()) || PH("VCENTER-GATEWAY"),
      subnetMask: parts ? parts.mask : PH("VCENTER-SUBNET-MASK"),
    },
    rootPassword: PH("VCENTER-ROOT-PASSWORD"),
    datacenterName: `${prefix}-dc01`,
    vmSize: VM_SIZES[vc.formFactor] || "medium",
  };
}

function nsxTSpec(design, wld, prefix, dnsDomain, notes) {
  const nsx = wld.vmRequirements && wld.vmRequirements.nsxManagers;
  if (nsx && nsx.enabled === false) {
    notes.push(
      "NSX Managers are not enabled for this domain: nsxTSpec is left out. Add it if the domain needs its own NSX instance.",
    );
    return undefined;
  }
  const nc = design.networkConfig || {};
  const seg =
    nc.applianceManagement && cidrParts(nc.applianceManagement.subnet) ? nc.applianceManagement : nc.management;
  const parts = seg && cidrParts(seg.subnet);
  const count = nsx && Number(nsx.clusterSize) === 1 ? 1 : 3;
  const nsxIps = wld.applianceIPs && wld.applianceIPs.nsxManager;
  return {
    nsxManagerSpecs: Array.from({ length: count }, (_, i) => {
      const name = `${prefix}-nsx01${"abc"[i]}`;
      return {
        name,
        networkDetailsSpec: {
          ipAddress: ipOr(nsxIps && nsxIps.nodes && nsxIps.nodes[i], `NSX-MANAGER-${"ABC"[i]}-IP`),
          dnsName: `${name}.${dnsDomain}`,
          gateway: (seg && isIp(seg.gateway) && seg.gateway.trim()) || PH("NSX-GATEWAY"),
          subnetMask: parts ? parts.mask : PH("NSX-SUBNET-MASK"),
        },
      };
    }),
    vipFqdn: `${prefix}-nsx01.${dnsDomain}`,
    nsxManagerRootPassword: PH("NSX-ROOT-PASSWORD"),
    nsxManagerAdminPassword: PH("NSX-ADMIN-PASSWORD"),
    nsxManagerAuditPassword: PH("NSX-AUDIT-PASSWORD"),
    formFactor: NSX_SIZES[nsx && nsx.formFactor] || "medium",
  };
}

// Appliance addresses, when the design has them for this domain.
const ipOr = (entry, what) => (entry && isIp(entry.ipAddress) ? entry.ipAddress.trim() : PH(what));

const servers = (list) => list.map((x) => String(x || "").trim()).filter(Boolean);

/** Bundle for one workload domain. */
export function workloadDomainBundle(design, wld, index = 0) {
  const notes = [];
  const prefix = wldPrefix(wld, index);
  const nc = wld.networkConfig || {};
  const dns = nc.dns || {};
  const mgmtDns = (design.networkConfig && design.networkConfig.dns) || {};
  const dnsDomain = String(dns.domainName || mgmtDns.domainName || "vcf.local").trim();
  const clusters = (wld.clusters || []).length ? wld.clusters : [{ name: `${prefix}-cl01`, hostCount: 3 }];
  const storageType = storageOf(wld, clusters[0]).type;
  if (!wld.networkConfig)
    notes.push("The WLD Network page has no networks for this domain: most network values are placeholders.");

  const pool = networkPool(wld, prefix, storageType, notes);
  const specs = clusters.map((c, ci) => clusterSpec(wld, c, ci, prefix, dnsDomain, notes));
  const commission = clusters.flatMap((c, ci) =>
    specs[ci].hostSpecs.map((h) => ({
      fqdn: h.hostName,
      username: "root",
      password: PH("ESX-ROOT-PASSWORD"),
      storageType:
        storageOf(wld, c).type === "nfs" && /4/.test(String(storageOf(wld, c).nfsVersion || ""))
          ? "NFS41"
          : COMMISSION_STORAGE[storageOf(wld, c).type] || PH("STORAGE-TYPE"),
      networkPoolName: pool.name,
      networkPoolId: PH("NETWORK-POOL-ID"),
    })),
  );

  let domainName = slug(wld.name).slice(0, 20);
  if (domainName.length < 3) domainName = `${prefix}`.slice(0, 20);
  const domain = {
    domainName,
    vcenterSpec: vcenterSpec(design, wld, prefix, dnsDomain),
    computeSpec: { clusterSpecs: [specs[0]], skipFailedHosts: false },
    deployWithoutLicenseKeys: true,
    dnsServers: servers([dns.primary, dns.secondary]).length
      ? servers([dns.primary, dns.secondary])
      : servers([mgmtDns.primary, mgmtDns.secondary]),
    ntpServers: servers((nc.ntp && nc.ntp.servers) || []).length
      ? servers(nc.ntp.servers)
      : servers((design.networkConfig && design.networkConfig.ntp && design.networkConfig.ntp.servers) || []),
  };
  const nsxt = nsxTSpec(design, wld, prefix, dnsDomain, notes);
  if (nsxt) domain.nsxTSpec = nsxt;

  const bundle = {
    workloadDomain: wld.name,
    notes,
    networkPool: pool,
    hostCommission: commission,
    domain,
  };
  if (specs.length > 1)
    bundle.additionalClusters = specs.slice(1).map((s) => ({
      domainId: PH("DOMAIN-ID"),
      computeSpec: { clusterSpecs: [s], skipFailedHosts: false },
    }));
  return bundle;
}

export const WLD_EXPORT_README = [
  "SDDC Manager API 9.1 bodies for each workload domain, in the order they are used:",
  "1. networkPool: POST /v1/network-pools. Note the returned id.",
  "2. hostCommission: POST /v1/hosts with all entries. Set networkPoolId to the pool's id.",
  "3. domain: set each hostSpecs[].id to the commissioned host's id (GET /v1/hosts?status=UNASSIGNED_USEABLE) and clusterImageId to a cluster image (GET /v1/personalities). Run POST /v1/domains/validations, then POST /v1/domains.",
  "4. additionalClusters: after the domain exists, set domainId and run POST /v1/clusters once per entry.",
  "Placeholders look like <--ENTER-...-->. Licensing is left to VCF Operations (deployWithoutLicenseKeys).",
  "networkProfiles and uplinkProfiles follow the API's example JSON: check them with the validation call.",
];

/** The whole export: one bundle per workload domain. */
export function workloadDomainExport(design) {
  const wlds = design.workloadDomains || [];
  return {
    readme: WLD_EXPORT_README,
    workloadDomains: wlds.map((w, i) => workloadDomainBundle(design, w, i)),
  };
}

/** Downloads the export as <design>-wld-91.json. */
export function downloadWorkloadDomainJson(design) {
  if (!(design.workloadDomains || []).length) throw new Error("The design has no workload domains to export");
  const blob = new Blob([JSON.stringify(workloadDomainExport(design), null, 2)], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = `${slug(design.name) || "vcf-design"}-wld-91.json`;
  document.body.appendChild(a);
  a.click();
  setTimeout(() => {
    URL.revokeObjectURL(a.href);
    a.remove();
  }, 1000);
}
