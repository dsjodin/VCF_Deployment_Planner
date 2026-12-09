import { P as m, H as v } from "../texts/docxLocalized.js";
import { a_ as s } from "../main.jsx";
import { c as C, e as f, W as o } from "./wordCommon.jsx";
const r = "(not set)";
function l(e) {
  if (!e) {
    return r;
  }
  const a = [e.name, e.location, e.vcenterEndpoint].filter(Boolean);
  if (a.length > 0) {
    return a.join(" — ");
  } else {
    return r;
  }
}
function u(e) {
  if (!e) {
    return r;
  }
  const a = e.ipRangeStart && e.ipRangeEnd ? `${e.ipRangeStart}–${e.ipRangeEnd}` : e.ipRangeStart || e.ipRangeEnd || "";
  const n = [a && `IP range ${a}`, e.prefix && `/${e.prefix}`, e.gateway && `gw ${e.gateway}`].filter(Boolean);
  if (n.length > 0) {
    return n.join(", ");
  } else {
    return r;
  }
}
function p(e) {
  var g;
  var d;
  const a = !!e.serviceMeshName && !!(e.serviceMeshName.trim().length > 0);
  const n = s.hcxManager.simple;
  const i = s.hcxIX.simple;
  const t = s.hcxNE.simple;
  const c = [
    ["Source site", l((g = e.pairing) == null ? undefined : g.local)],
    ["Target site", l((d = e.pairing) == null ? undefined : d.peer)],
    ["HCX Manager FQDN", e.managerFqdn || r],
    ["HCX Manager IP", e.managerIp || r],
    ["Management network profile", u(e.managementNetwork)],
    ["vMotion network profile", u(e.vmotionNetwork)],
    ["Service mesh", e.serviceMeshName || r],
    ["vSphere service account", e.serviceAccount || r],
    ["HCX Manager appliance", `${n.vcpu} vCPU / ${n.ramGB} GB RAM / ${n.storageGB} GB disk`],
  ];
  if (a) {
    c.push(
      ["HCX-IX (Interconnect)", `${i.vcpu} vCPU / ${i.ramGB} GB RAM / ${i.storageGB} GB disk`],
      ["HCX-NE (Network Extension)", `${t.vcpu} vCPU / ${t.ramGB} GB RAM / ${t.storageGB} GB disk`],
    );
  }
  return c;
}
const h =
  'HCX appliance sizing is grounded in the Broadcom HCX "Virtual Hardware Requirements for Appliances" table (techdocs.broadcom.com, VCF 9.0/9.1 HCX user guide). The IX + NE dataplane pair is sized per service mesh; scale up per Broadcom KB 88401 for larger MON-enabled estates. Verify against current Broadcom documentation before deployment.';
function B(e, a) {
  const n = e.hcx;
  if (!n) {
    return [];
  }
  const i = !!n.serviceMeshName && !!(n.serviceMeshName.trim().length > 0);
  return [
    C(
      "HCX Workload Mobility",
      (a == null ? undefined : a.headingLevel) ?? v.HEADING_2,
      (a == null ? undefined : a.pageBreakBefore) ?? false,
    ),
    new m({
      text:
        "This design includes VCF Operations HCX for workload mobility (migrations and disaster-recovery moves). HCX is provisioned and lifecycle-managed from VCF Operations. The HCX Manager appliance provides the control plane; a service mesh pairs this site with a destination and adds the HCX-IX (migration) and HCX-NE (network-extension) dataplane appliances." +
        (i
          ? ` Service mesh "${n.serviceMeshName}" is configured, so the IX + NE dataplane pair is included in sizing.`
          : " No service mesh is configured yet, so only the HCX Manager is included in sizing."),
      spacing: {
        after: o.small,
      },
    }),
    f(p(n)),
    new m({
      text: h,
      spacing: {
        before: o.medium,
        after: o.medium,
      },
    }),
  ];
}
function M(e) {
  const a = [["Setting", "Value"]];
  for (const [n, i] of p(e)) {
    a.push([n, i]);
  }
  a.push(["", ""]);
  a.push([h, ""]);
  return a;
}
export { M as b, B as c };
