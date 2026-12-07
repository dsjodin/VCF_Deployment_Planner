// NFS storage network: configurable for the management domain and workload domains, validated,
// and carried into the VCF Installer bring-up JSON and the Excel export.
// Logic lives in runtime.js (window.vcfx); these patches only wire it in.
//
// Workbook reference: Deploy Management Domain rows 145-150 (NFS Network), 211-213 (NFS share,
// server, bind to vmknic) and 280-284 (Network Traffic: NFS portgroup and teaming).

export const nfsNetworkPatches = [
  // ---- store: allow removing the NFS segment (management and WLD) ----
  {
    chunk: 'index',
    why: 'NFS segment can be removed (active instance)',
    find: '(e==="edgeUplink"||e==="edgeTep"||e==="applianceManagement")&&!n',
    replace: '(e==="edgeUplink"||e==="edgeTep"||e==="applianceManagement"||e==="nfs")&&!n',
  },
  {
    chunk: 'index',
    why: 'NFS segment can be removed (design)',
    find: '(n==="edgeUplink"||n==="edgeTep"||n==="applianceManagement")&&!s',
    replace: '(n==="edgeUplink"||n==="edgeTep"||n==="applianceManagement"||n==="nfs")&&!s',
  },
  {
    chunk: 'index',
    why: 'WLD network segment can be removed (passing undefined)',
    find: 'return{...a,networkConfig:{...o,[s]:{...o[s],...r}}}',
    replace: 'return{...a,networkConfig:r===void 0?(({[s]:x,...y})=>y)(o):{...o,[s]:{...o[s],...r}}}',
  },

  // ---- Network page (management domain) ----
  {
    chunk: 'NetworkConfig',
    why: 'NFS network card with enable/remove, portgroup and vmknic binding',
    find: 'i.nfs&&e.jsx(k,{label:"NFS / Secondary Storage",description:"NFS datastore traffic (secondary storage network)",segment:i.nfs,onChange:t=>r("nfs",t),networkType:"nfs"},"nfs"),',
    replace:
      'window.vcfx.nfsCard({jsx:e,Grid:h,RemoveIcon:j,AddIcon:y,segment:i.nfs,update:t=>r("nfs",t),' +
      'enable:()=>r("nfs",window.vcfx.NFS_DEFAULTS.management),remove:()=>r("nfs",void 0),' +
      'needed:window.vcfx.usesNfs(a.managementDomain),principal:window.vcfx.principalNfs(a.managementDomain),' +
      'scope:"management domain",portGroupHint:"sfo-m01-cl01-vds01-pg-nfs"}),',
  },

  {
    chunk: 'NetworkConfig',
    why: 'hide the vSAN network when the management domain has no vSAN (workbook masks it)',
    find: 'ue.map(({key:t,label:s,description:n})=>',
    replace: 'ue.filter(x=>x.key!=="vsan"||window.vcfx.usesVsan(a.managementDomain)).map(({key:t,label:s,description:n})=>',
  },

  // ---- WLD Network page ----
  {
    chunk: 'WldNetworkConfig',
    why: 'hide the vSAN network when the workload domain has no vSAN',
    find: 'ne.map(({key:t,label:i,description:a})=>e.jsx(ae,',
    replace: 'ne.filter(x=>x.key!=="vsan"||window.vcfx.usesVsan(o)).map(({key:t,label:i,description:a})=>e.jsx(ae,',
  },
  {
    chunk: 'WldNetworkConfig',
    why: 'NFS network card for the selected workload domain',
    find: 'onChange:k=>p(l,t,k),networkType:t},t)),d.edgeUplink?',
    replace:
      'onChange:k=>p(l,t,k),networkType:t},t)),' +
      'window.vcfx.nfsCard({jsx:e,Grid:y,RemoveIcon:E,AddIcon:P,segment:d.nfs,update:k=>p(l,"nfs",k),' +
      'enable:()=>p(l,"nfs",window.vcfx.NFS_DEFAULTS.workload),remove:()=>p(l,"nfs",void 0),' +
      'needed:window.vcfx.usesNfs(o),principal:window.vcfx.principalNfs(o),scope:"workload domain",' +
      'portGroupHint:`${(o==null?void 0:o.name)||"wld01"}-cl01-vds01-pg-nfs`}),d.edgeUplink?',
  },

  // ---- validation ----
  {
    chunk: 'index',
    why: 'extra validation: NFS network (missing, incomplete, IP range < hosts) and consolidated checks',
    find: 's(o,`Mgmt > ${a.name} > Additional #${l+1}`)});return e}',
    replace: 's(o,`Mgmt > ${a.name} > Additional #${l+1}`)});return window.vcfx.validationIssues(t).forEach(x=>e.push(x)),e}',
  },

  // ---- bring-up JSON ----
  {
    chunk: 'bringupJsonExport',
    why: 'NFS principal storage gives nfsDatastoreSpec instead of vsanSpec',
    find: 'a.datastoreSpec=J(O(n.clusters[0],n.storageType),t)',
    replace: 'a.datastoreSpec=window.vcfx.bringupDatastoreSpec(O(n.clusters[0],n.storageType),t,e,J)',
  },
  {
    chunk: 'bringupJsonExport',
    why: 'NFS network in networkSpecs and dvsSpecs (VSAN dropped when not vSAN)',
    find: 'a.networkSpecs=ee(e,t),a.dvsSpecs=ne(e,t)',
    replace: 'a.networkSpecs=window.vcfx.bringupNetworkSpecs(e,ee(e,t),b,`${t}-cl01-vds01-pg`),a.dvsSpecs=window.vcfx.bringupDvsSpecs(e,ne(e,t))',
  },

  // ---- draft/placeholder audit before export ----
  {
    chunk: 'placeholderAudit',
    why: 'skip the vSAN default check when no vSAN is used, flag an untouched NFS default',
    find: 'd(a.vsan,s.vsan,"vSAN",e),',
    replace:
      '(window.vcfx.usesVsan(r.managementDomain)&&d(a.vsan,s.vsan,"vSAN",e)),' +
      'a.nfs&&d(a.nfs,window.vcfx.NFS_DEFAULTS.management,"NFS",e),',
  },

  // ---- Excel export ----
  {
    chunk: 'excelExport',
    why: 'NFS row in the Network sheet (vSAN row only when vSAN is used)',
    find: '{name:"vSAN",segment:e.networkConfig.vsan},{name:"NSX Overlay",segment:e.networkConfig.nsxOverlay}]',
    replace: '...window.vcfx.usesVsan(e.managementDomain)?[{name:"vSAN",segment:e.networkConfig.vsan}]:[],{name:"NSX Overlay",segment:e.networkConfig.nsxOverlay},...window.vcfx.excelExtraSegments(e)]',
  },
];
