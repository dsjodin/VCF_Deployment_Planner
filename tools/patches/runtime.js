/*
 * VCFDesigner offline: helpers for the feature patches in tools/patches/*.mjs.
 *
 * build-offline.mjs inlines this file as a classic <script> before the app bundle, so the
 * patches in the minified chunks stay one-line calls into window.vcfx and the logic lives here,
 * readable. React elements are built with the app's own jsx runtime, which each patch passes in.
 *
 * Reference: Broadcom "VCF 9.1.1/9.1.2 Planning and Preparation Workbook" (sheet + row in comments).
 */
(function () {
  'use strict';

  // ---------- storage helpers ----------------------------------------------------------------

  // A cluster's storage overrides the domain default (same rule as the app's clusterStorage chunk).
  const clusterStorage = (dom, c) => (c && c.storageType) || (dom && dom.storageType) || {};
  const clustersOf = (dom) => (dom && Array.isArray(dom.clusters) ? dom.clusters : []);

  /** True when any cluster in the domain has NFS as principal storage. */
  function principalNfs(dom) {
    if (!dom) return false;
    const cl = clustersOf(dom);
    if (!cl.length) return (dom.storageType || {}).type === 'nfs';
    return cl.some((c) => clusterStorage(dom, c).type === 'nfs');
  }

  /** True when NFS is used anywhere in the domain (principal or additional datastore). */
  function usesNfs(dom) {
    return principalNfs(dom) || clustersOf(dom).some((c) => (c.additionalStorage || []).some((s) => s && s.type === 'nfs'));
  }

  /** True when vSAN (OSA/ESA) is principal or additional storage anywhere in the domain. */
  function usesVsan(dom) {
    if (!dom) return true;
    const isVsan = (s) => !!s && typeof s.type === 'string' && s.type.startsWith('vsan');
    const cl = clustersOf(dom);
    if (!cl.length) return isVsan(dom.storageType);
    return cl.some((c) => isVsan(clusterStorage(dom, c)) || (c.additionalStorage || []).some(isVsan));
  }

  /** Principal storage of the first cluster, which is what VCF Installer deploys at bring-up. */
  const firstClusterStorage = (dom) => clusterStorage(dom, clustersOf(dom)[0]);

  const hostCountOf = (dom) => clustersOf(dom).reduce((n, c) => n + (c.hostCount || 0), 0);

  // ---------- IPv4 helpers -------------------------------------------------------------------

  function ipToInt(ip) {
    const m = /^\s*(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})\s*$/.exec(ip || '');
    if (!m) return null;
    const o = m.slice(1).map(Number);
    if (o.some((x) => x > 255)) return null;
    return ((o[0] << 24) >>> 0) + (o[1] << 16) + (o[2] << 8) + o[3];
  }

  /** Number of addresses in an inclusive start-end range, or null if either end is invalid. */
  function rangeSize(start, end) {
    const a = ipToInt(start);
    const b = ipToInt(end);
    return a === null || b === null || b < a ? null : b - a + 1;
  }

  // ---------- NFS network segment ------------------------------------------------------------

  // Defaults follow the app's own numbering (mgmt 100-106, WLD 110-115).
  // Workbook: Deploy Management Domain rows 145-150 (NFS Network), MTU 9000.
  const NFS_DEFAULTS = {
    management: { name: 'NFS', vlanId: 107, subnet: '10.0.107.0/24', gateway: '10.0.107.1', ipPoolStart: '10.0.107.10', ipPoolEnd: '10.0.107.254', mtu: 9000, bindToVmknic: true },
    workload: { name: 'NFS', vlanId: 116, subnet: '10.60.16.0/24', gateway: '10.60.16.1', ipPoolStart: '10.60.16.10', ipPoolEnd: '10.60.16.254', mtu: 9000, bindToVmknic: true },
  };

  /** Missing required fields on an NFS segment (VLAN 0 is allowed: untagged). */
  function nfsSegmentGaps(seg) {
    const gaps = [];
    if (!seg) return ['segment'];
    if (seg.vlanId === undefined || seg.vlanId === null || seg.vlanId === '') gaps.push('VLAN ID');
    if (!seg.subnet) gaps.push('subnet');
    if (!seg.gateway) gaps.push('gateway');
    if (!seg.ipPoolStart || !seg.ipPoolEnd) gaps.push('IP range');
    return gaps;
  }

  const LABEL = 'block text-sm font-medium text-blueprint-text-secondary mb-1';

  /**
   * The NFS card on the Network (management) and WLD Network pages.
   * opts: { jsx, Grid, RemoveIcon, AddIcon, segment, update(partial), enable(), remove(), needed, principal, scope, portGroupHint }
   */
  function nfsCard(opts) {
    const { jsx: e, Grid, RemoveIcon, AddIcon, segment, update, enable, remove, needed, principal, scope, portGroupHint } = opts;
    const title = 'NFS Storage Network';
    const why = principal
      ? `Required: NFS is principal storage in this ${scope}. VCF creates an NFS VMkernel adapter on every host.`
      : `NFS datastores are mounted in this ${scope}. A dedicated NFS VMkernel network is recommended.`;

    if (!segment) {
      if (!needed) return null;
      return e.jsx('div', {
        className: `border border-dashed rounded-lg p-5 bg-blueprint-bg-lighter ${principal ? 'border-blueprint-amber' : 'border-blueprint-border'}`,
        'data-testid': 'nfs-network-card-empty',
        children: e.jsxs('div', {
          className: 'flex items-center justify-between gap-4',
          children: [
            e.jsxs('div', {
              children: [
                e.jsx('h3', { className: 'font-semibold text-blueprint-white', children: title }),
                e.jsx('p', { className: `text-sm ${principal ? 'text-blueprint-amber' : 'text-blueprint-text-dim'}`, children: why }),
              ],
            }),
            e.jsxs('button', { onClick: enable, className: 'bp-btn-primary shrink-0', children: [e.jsx(AddIcon, { size: 16 }), 'Enable NFS Network'] }),
          ],
        }),
      });
    }

    const mtuNote = segment.mtu && segment.mtu < 9000
      ? e.jsx('p', { className: 'text-xs text-blueprint-amber mt-2', children: `MTU ${segment.mtu}: the workbook uses 9000 for NFS. Make sure the physical network and the NFS array agree.` })
      : null;
    const notNeeded = !needed
      ? e.jsx('p', { className: 'text-xs text-blueprint-amber mt-2', children: `No cluster in this ${scope} uses NFS, so this network is not required.` })
      : null;

    return e.jsxs('div', {
      className: 'border border-blueprint-border rounded-lg p-5 bg-blueprint-bg-lighter',
      'data-testid': 'nfs-network-card',
      children: [
        e.jsxs('div', {
          className: 'flex items-center justify-between mb-4',
          children: [
            e.jsxs('div', {
              children: [
                e.jsx('h3', { className: 'font-semibold text-blueprint-white', children: title }),
                e.jsx('p', { className: 'text-sm text-blueprint-text-dim', children: 'VMkernel network for NFS datastore traffic (VLAN, MTU, gateway, IP range per host)' }),
              ],
            }),
            e.jsx('button', { onClick: remove, className: 'p-2 text-blueprint-text-dim hover:text-blueprint-amber transition-colors', title: 'Remove NFS Network', children: e.jsx(RemoveIcon, { size: 20 }) }),
          ],
        }),
        e.jsx(Grid, { segment, onChange: update, networkType: 'nfs' }),
        e.jsxs('div', {
          className: 'grid grid-cols-1 md:grid-cols-2 gap-4 mt-4',
          children: [
            e.jsxs('div', {
              children: [
                e.jsx('label', { className: LABEL, children: 'Distributed PortGroup Name' }),
                e.jsx('input', {
                  type: 'text',
                  value: segment.portGroupName || '',
                  placeholder: portGroupHint || 'cl01-vds01-pg-nfs',
                  onChange: (ev) => update({ portGroupName: ev.target.value }),
                  className: 'bp-input w-full',
                  'data-testid': 'nfs-portgroup',
                }),
              ],
            }),
            e.jsxs('label', {
              className: 'flex items-center gap-2 text-sm text-blueprint-text-secondary cursor-pointer md:mt-6',
              children: [
                e.jsx('input', {
                  type: 'checkbox',
                  checked: segment.bindToVmknic !== false,
                  onChange: (ev) => update({ bindToVmknic: ev.target.checked }),
                  className: 'rounded-sm border-blueprint-border text-blueprint-cyan focus:ring-blueprint-cyan',
                  'data-testid': 'nfs-bind-vmknic',
                }),
                'Bind NFS datastore to the NFS VMkernel adapter (vmknic)',
              ],
            }),
          ],
        }),
        mtuNote,
        notNeeded,
      ],
    });
  }

  // ---------- validation ---------------------------------------------------------------------

  /** Extra validation findings, appended to the app's storage checks. `t` is the design/instance. */
  function storageNetworkIssues(t) {
    const out = [];
    if (!t || !t.managementDomain) return out;
    const mgmt = t.managementDomain;
    const nc = t.networkConfig || {};

    if (usesNfs(mgmt)) {
      const principal = principalNfs(mgmt);
      const seg = nc.nfs;
      const link = { path: '/network', label: 'Network Config' };
      if (!seg) {
        out.push({
          id: 'nfs-network-missing-mgmt',
          severity: principal ? 'error' : 'warning',
          category: 'storage',
          message: principal
            ? 'Management domain uses NFS as principal storage but no NFS network is configured (VLAN, MTU, gateway, IP range)'
            : 'Management domain mounts NFS datastores but no NFS network is configured',
          link,
        });
      } else {
        const gaps = nfsSegmentGaps(seg);
        if (gaps.length) {
          out.push({ id: 'nfs-network-incomplete-mgmt', severity: principal ? 'error' : 'warning', category: 'storage', message: `Management NFS network is missing: ${gaps.join(', ')}`, link });
        }
        const size = rangeSize(seg.ipPoolStart, seg.ipPoolEnd);
        const hosts = hostCountOf(mgmt);
        if (size !== null && size < hosts) {
          out.push({ id: 'nfs-network-pool-too-small-mgmt', severity: 'error', category: 'storage', message: `Management NFS IP range has ${size} addresses but the domain has ${hosts} hosts (one NFS VMkernel IP per host)`, link });
        }
      }
    }

    for (const wd of t.workloadDomains || []) {
      if (!usesNfs(wd)) continue;
      const seg = wd.networkConfig && wd.networkConfig.nfs;
      const link = { path: '/wld-network', label: 'WLD Network' };
      if (!seg) {
        out.push({
          id: `nfs-network-missing-wd-${wd.id}`,
          severity: 'warning',
          category: 'storage',
          message: `WD: ${wd.name} uses NFS but has no NFS network (needed for the network pool when commissioning hosts)`,
          link,
        });
      } else {
        const gaps = nfsSegmentGaps(seg);
        if (gaps.length) out.push({ id: `nfs-network-incomplete-wd-${wd.id}`, severity: 'warning', category: 'storage', message: `WD: ${wd.name} NFS network is missing: ${gaps.join(', ')}`, link });
        const size = rangeSize(seg.ipPoolStart, seg.ipPoolEnd);
        const hosts = hostCountOf(wd);
        if (size !== null && size < hosts) out.push({ id: `nfs-network-pool-too-small-wd-${wd.id}`, severity: 'error', category: 'storage', message: `WD: ${wd.name} NFS IP range has ${size} addresses but the domain has ${hosts} hosts`, link });
      }
    }
    return out;
  }

  // ---------- bring-up JSON (VCF Installer) ------------------------------------------------------
  // Shapes follow the VCF Installer spec for NFS principal storage:
  //   datastoreSpec.nfsDatastoreSpec { datastoreName, nasVolume { serverName[], path, readOnly, enableBindToVmknic } }
  //   networkSpecs[] entry with networkType "NFS", and "NFS" in dvsSpecs[].networks.

  function bringupDatastoreSpec(storage, prefix, design, fallback) {
    if (!storage || storage.type !== 'nfs') return fallback(storage, prefix);
    const seg = design && design.networkConfig && design.networkConfig.nfs;
    const servers = String(storage.nfsServer || '').split(/[,\s]+/).filter(Boolean);
    return {
      nfsDatastoreSpec: {
        datastoreName: storage.datastoreName || `${prefix}-cl01-ds-nfs01`,
        nasVolume: {
          serverName: servers,
          path: storage.nfsExportPath || '',
          readOnly: false,
          enableBindToVmknic: !!seg && seg.bindToVmknic !== false,
        },
      },
    };
  }

  function bringupNetworkSpecs(design, specs, buildSpec, pgPrefix) {
    const storage = firstClusterStorage(design.managementDomain);
    if (storage.type !== 'nfs') return specs;
    const out = specs.filter((s) => s.networkType !== 'VSAN');
    const seg = design.networkConfig && design.networkConfig.nfs;
    if (seg) out.push(buildSpec({ networkType: 'NFS', segment: seg, portGroupKey: seg.portGroupName || `${pgPrefix}-nfs`, includeRanges: true }));
    return out;
  }

  function bringupDvsSpecs(design, dvs) {
    const storage = firstClusterStorage(design.managementDomain);
    if (storage.type !== 'nfs' || !Array.isArray(dvs) || !dvs.length) return dvs;
    const seg = design.networkConfig && design.networkConfig.nfs;
    const first = { ...dvs[0], networks: dvs[0].networks.filter((n) => n !== 'VSAN') };
    if (seg) {
      first.networks.push('NFS');
      first.mtu = Math.max(first.mtu || 0, Math.trunc(seg.mtu || 1500));
    }
    return [first, ...dvs.slice(1)];
  }

  // ---------- exports ------------------------------------------------------------------------

  function excelExtraSegments(design) {
    const nc = (design && design.networkConfig) || {};
    return nc.nfs ? [{ name: 'NFS', segment: nc.nfs }] : [];
  }

  window.vcfx = {
    clusterStorage,
    principalNfs,
    usesNfs,
    usesVsan,
    rangeSize,
    NFS_DEFAULTS,
    nfsCard,
    storageNetworkIssues,
    bringupDatastoreSpec,
    bringupNetworkSpecs,
    bringupDvsSpecs,
    excelExtraSegments,
  };
})();
