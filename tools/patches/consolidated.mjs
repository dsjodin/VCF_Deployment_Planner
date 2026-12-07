// Consolidated architecture (management and workloads in the same domain) as a real mode instead
// of a label: switchable on the Domains page, explained in the UI, Supervisor on the management
// clusters, capacity left for workloads on the Sizing page, and consistent text in the wizard,
// visualizer, exports and design decisions. Logic lives in runtime.js (window.vcfx).
//
// Workbook reference: Prerequisite Checklist row 8, Configure Management Domain rows 88-272.

export const consolidatedPatches = [
  // ---- store access for runtime.js ----
  {
    chunk: 'index',
    why: 'expose the design store to runtime.js (window.vcfx.store)',
    find: 'be.subscribe(t=>t.design,()=>JD(),{equalityFn:dh});',
    replace: 'window.vcfx.store=be;be.subscribe(t=>t.design,()=>JD(),{equalityFn:dh});',
  },

  // ---- Domains page: management domain card ----
  {
    chunk: 'DomainEditor',
    why: 'management domain title shows "Consolidated Domain (Management + Workload)"',
    find: 'rounded-full shadow-[0_0_8px_rgba(0,206,209,0.5)]"}),"Management Domain"]})',
    replace: 'rounded-full shadow-[0_0_8px_rgba(0,206,209,0.5)]"}),window.vcfx.mgmtTitle({jsx:e,domain:s})]})',
  },
  {
    chunk: 'DomainEditor',
    why: 'Standard / Consolidated switch in the management domain header',
    find: 'children:[e.jsx("span",{className:"text-xs text-blueprint-text-dim",children:"Capacity-driven cluster scaling"}),',
    replace: 'children:[window.vcfx.architectureToggle({jsx:e,domain:s}),e.jsx("span",{className:"text-xs text-blueprint-text-dim",children:"Capacity-driven cluster scaling"}),',
  },
  {
    chunk: 'DomainEditor',
    why: 'consolidated explanation banner under the management domain header',
    find: '"Add Cluster"]})]})]}),j&&e.jsxs(',
    replace: '"Add Cluster"]})]})]}),window.vcfx.consolidatedBanner({jsx:e,domain:s}),j&&e.jsxs(',
  },
  {
    chunk: 'DomainEditor',
    why: 'Supervisor panel on management clusters in a consolidated design (merges like setSupervisorCluster)',
    find: 'accentColor:"blueprint-cyan",primaryStorageType:le(a,s.storageType).type})',
    replace:
      'accentColor:"blueprint-cyan",primaryStorageType:le(a,s.storageType).type}),' +
      'window.vcfx.isConsolidatedDomain(s)&&e.jsx(ps,{cluster:a,domainClusterCount:s.clusters.length,availabilityZones:Z,onUpdate:r=>G(a.id,{supervisorCluster:{...a.supervisorCluster,...r}}),onAddCluster:p})',
  },

  // ---- Domains page: workload domains section ----
  {
    chunk: 'DomainEditor',
    why: '"Add Domain" is disabled in a consolidated design',
    find: 'e.jsxs("button",{onClick:()=>ne(),className:"flex items-center gap-2 px-4 py-2 bg-blueprint-cyan text-blueprint-bg font-medium rounded-lg hover:bg-blueprint-cyan/90 transition-colors",children:',
    replace:
      'e.jsxs("button",{onClick:()=>ne(),disabled:window.vcfx.isConsolidated(s),' +
      'title:window.vcfx.isConsolidated(s)?"Consolidated design: workloads run in the management domain":void 0,' +
      'className:"flex items-center gap-2 px-4 py-2 bg-blueprint-cyan text-blueprint-bg font-medium rounded-lg hover:bg-blueprint-cyan/90 transition-colors disabled:opacity-40 disabled:cursor-not-allowed",children:',
  },
  {
    chunk: 'DomainEditor',
    why: 'consolidated notice instead of the empty workload domain state, warning when WLDs exist',
    find: 's.workloadDomains.length===0?e.jsxs("div",{className:"bg-blueprint-bg-card rounded-xl border-2 border-dashed border-blueprint-border p-8 text-center",children:[',
    replace:
      'window.vcfx.consolidatedWldNotice({jsx:e,view:s}),' +
      's.workloadDomains.length===0&&window.vcfx.isConsolidated(s)?null:' +
      's.workloadDomains.length===0?e.jsxs("div",{className:"bg-blueprint-bg-card rounded-xl border-2 border-dashed border-blueprint-border p-8 text-center",children:[',
  },

  // ---- WLD Network page ----
  {
    chunk: 'WldNetworkConfig',
    why: 'empty state points to the management networks in a consolidated design',
    find: 'children:"Add a workload domain from the Domain Editor or import from an Excel workbook to configure its network."',
    replace:
      'children:window.vcfx.isConsolidated(n)?"Consolidated design: workloads use the management domain networks. Add workload VM networks on the Network page, or VPCs on the VPC Networking page."' +
      ':"Add a workload domain from the Domain Editor or import from an Excel workbook to configure its network."',
  },

  // ---- VKS page ----
  {
    chunk: 'VKSConfig',
    why: 'count Supervisors on the consolidated management domain',
    find: 'o=w().workloadDomains||[]',
    replace: 'o=window.vcfx.vksDomains(w())',
  },
  {
    chunk: 'VKSConfig',
    why: 'empty-state hint mentions the consolidated management domain',
    find: '"Enable vSphere Supervisor on a workload domain from the"',
    replace: '"Enable vSphere Supervisor on a workload domain (or on a management cluster in a consolidated design) from the"',
  },

  // ---- Sizing page ----
  {
    chunk: 'SizingSummary',
    why: 'capacity left for workloads in a consolidated design',
    find: 'children:"Usable after redundancy"})]})]}),',
    replace: 'children:"Usable after redundancy"})]})]}),window.vcfx.consolidatedCapacityCard({jsx:e,sizing:r}),',
  },

  // ---- Visualizer and diagram exports ----
  {
    chunk: 'ArchitectureVisualizer',
    why: 'visualizer labels the consolidated domain as management + workload',
    find: 're.architecture==="consolidated"?"Consolidated":"Standard"',
    replace: 're.architecture==="consolidated"?"Consolidated: Management + Workload":"Standard"',
  },
  {
    chunk: 'ArchitectureVisualizer',
    why: 'topology view container label for the consolidated domain',
    find: 'data:{label:"Management Domain",type:"management-domain"',
    replace: 'data:{label:window.vcfx.isConsolidated(window.vcfx.activeView())?"Consolidated Domain (Management + Workload)":"Management Domain",type:"management-domain"',
  },
  {
    chunk: 'instanceForExport',
    why: 'diagram export (compact box) label',
    find: '"Mgmt Domain (Consolidated)"',
    replace: '"Consolidated Domain (Mgmt + Workload)"',
  },
  {
    chunk: 'instanceForExport',
    why: 'diagram export (storage view) label',
    find: 'qn(e.managementDomain.architecture==="consolidated"?"Management Domain (Consolidated)"',
    replace: 'qn(e.managementDomain.architecture==="consolidated"?"Consolidated Domain (Management + Workload)"',
  },
  {
    chunk: 'instanceForExport',
    why: 'diagram export (cluster view) label',
    find: 'const n=e.managementDomain.architecture==="consolidated"?"Management Domain (Consolidated)"',
    replace: 'const n=e.managementDomain.architecture==="consolidated"?"Consolidated Domain (Management + Workload)"',
  },

  // ---- Wizard text consistent with the validation rule sddc-min-mgmt-hosts ----
  {
    chunk: 'index',
    why: 'wizard card: real minimum host counts for consolidated',
    find: 'description:"Management + workloads share 1 cluster. 4+ hosts min."',
    replace: 'description:"Management + workloads share one domain. Min 2 hosts (NFS/FC) or 3 (vSAN) in the simple model, 4 for HA."',
  },
  {
    chunk: 'index',
    why: 'wizard card feature list: real minimum host counts',
    find: '"Ideal for smaller deployments","Minimum 4 hosts required"]',
    replace: '"Ideal for smaller deployments","Minimum 2 (NFS/FC) or 3 (vSAN) hosts simple, 4 for HA"]',
  },
  {
    chunk: 'index',
    why: 'wizard implication text: real minimum host counts',
    find: '"Consolidated → management and workloads share one cluster (minimum 4 hosts)."',
    replace: '"Consolidated → management and workloads share one domain (minimum 2 hosts NFS/FC or 3 vSAN in the simple model, 4 for HA)."',
  },

  // ---- Design decisions ----
  {
    chunk: 'designDecisionGenerator',
    why: 'resource pool and NSX decisions for consolidated designs',
    find: '"Dedicated hosts for management require additional hardware investment. Provides clear separation between management and workload resources.",decisionType:"Recommendation"}),',
    replace:
      '"Dedicated hosts for management require additional hardware investment. Provides clear separation between management and workload resources.",decisionType:"Recommendation"}),' +
      'window.vcfx.consolidatedDecisions(l).forEach(x=>i.push(x)),',
  },
];
