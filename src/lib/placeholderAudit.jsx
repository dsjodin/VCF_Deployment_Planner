import { vcfx } from "../vcfx/runtime.js";
import { aG as v } from "../main.jsx";
import "../vendor/reactflow.js";
import "../vendor/icons.js";
import "../vendor/cjs-helpers.js";
const s = v();
function d(r, e, a, t) {
  if (r && r.subnet === e.subnet) {
    const n = r.vlanId === e.vlanId;
    t.push({
      path: `Network › ${a} › Subnet`,
      kind: "untouched-default",
      detail: `Subnet ${r.subnet} is the shipped default${n ? ` (VLAN ${r.vlanId} also default)` : ""} — replace with the customer's real ${a} network`,
    });
  }
}
function p(r, e) {
  var o;
  var m;
  var c;
  var h;
  const a = r.networkConfig;
  if (!a) {
    return;
  }
  d(a.management, s.management, "Management", e);
  d(a.vmotion, s.vmotion, "vMotion", e);
  if (vcfx.usesVsan(r.managementDomain)) {
    d(a.vsan, s.vsan, "vSAN", e);
  }
  if (a.nfs) {
    d(a.nfs, vcfx.NFS_DEFAULTS.management, "NFS", e);
  }
  d(a.nsxOverlay, s.nsxOverlay, "NSX Overlay TEP", e);
  if (((o = a.dns) == null ? undefined : o.domainName) === s.dns.domainName) {
    e.push({
      path: "Network › DNS › Domain Name",
      kind: "untouched-default",
      detail: `DNS domain "${a.dns.domainName}" is the shipped default — replace with the customer's real domain`,
    });
  }
  const t = [s.dns.primary, s.dns.secondary];
  const n = [(m = a.dns) == null ? undefined : m.primary, (c = a.dns) == null ? undefined : c.secondary].filter(
    (l) => !!l && t.includes(l),
  );
  if (n.length > 0) {
    e.push({
      path: "Network › DNS › Servers",
      kind: "untouched-default",
      detail: `DNS server(s) ${n.join(", ")} are the shipped defaults — replace with the customer's real DNS servers`,
    });
  }
  const i = (((h = a.ntp) == null ? undefined : h.servers) ?? []).filter((l) => s.ntp.servers.includes(l));
  if (i.length > 0) {
    e.push({
      path: "Network › NTP › Servers",
      kind: "untouched-default",
      detail: `NTP server(s) ${i.join(", ")} are the shipped defaults — replace with the customer's real NTP servers`,
    });
  }
}
function u(r, e) {
  return {
    path: r,
    kind: "sentinel",
    detail: `No IP allocation — Word LLD renders [${e} FQDN] / [IP] placeholder rows`,
  };
}
function f(r, e) {
  const a = r.managementDomain;
  const t = a == null ? undefined : a.applianceIPs;
  if (t == null || !t.sddcManager) {
    e.push(u("Management Domain › SDDC Manager", "SDDC Manager"));
  }
  if (t == null || !t.vCenterServer) {
    e.push(u("Management Domain › vCenter Server", "vCenter Server"));
  }
  if (t == null || !t.nsxManager) {
    e.push(u("Management Domain › NSX Manager Cluster", "NSX Manager"));
  }
  if (t == null || !t.nsxEdge || t.nsxEdge.length === 0) {
    e.push(u("Management Domain › NSX Edge Nodes", "NSX Edge"));
  }
  const n = a == null ? undefined : a.operationsAndAutomation;
  if (n != null && n.vcfOperations && n.vcfOperations.mode !== "exclude" && (t == null || !t.vcfOperations)) {
    e.push(u("Management Domain › VCF Operations", "VCF Operations"));
  }
  if (n != null && n.vcfAutomation && n.vcfAutomation.mode !== "exclude" && (t == null || !t.vcfAutomation)) {
    e.push(u("Management Domain › VCF Automation", "VCF Automation"));
  }
  if (n != null && n.identityBroker && n.identityBroker.mode !== "exclude" && (t == null || !t.identityBroker)) {
    e.push(u("Management Domain › Identity Broker", "Identity Broker"));
  }
  for (const i of r.workloadDomains ?? []) {
    const o = i.applianceIPs;
    if (o == null || !o.vCenterServer) {
      e.push(u(`${i.name} › vCenter Server`, "vCenter Server"));
    }
    if (o == null || !o.nsxManager) {
      e.push(u(`${i.name} › NSX Manager Cluster`, "NSX Manager"));
    }
  }
}
function M(r) {
  const e = [];
  p(r, e);
  f(r, e);
  return e;
}
export { M as auditDesignPlaceholders };
