/*
 * IP planning for the VCF 9.1 services runtime: the VCF Management Services (VCFMS) IP range and
 * the internal cluster CIDRs of VCF Management Services and VCF Automation.
 *
 * Workbook: Deploy Management Domain rows 121-123 (VCF Management Services IP Range: minimum 12,
 * recommended 30) and 177/190 (internal cluster CIDRs). VCF Installer API 9.1.1:
 * SddcVspClusterSpec.ipv4Pool (cidr, ipRange, addresses, excludedAddresses) and
 * internalClusterCidrIpv4 (198.18.0.0/15, 240.0.0.0/15 or 250.0.0.0/15), VcfAutomationSpec.
 * internalClusterCidr. Broadcom: the internal CIDR must not be in use anywhere in the environment.
 *
 * Stored on managementDomain.applianceIPs.vcfManagementServices: cidr and excludedAddresses (fields
 * the app already had), internalClusterCidr and automationInternalClusterCidr (new).
 *
 * VCF Automation IP range (workbook rows 126-128): 4 addresses for active nodes and 1 used when a
 * node is recreated during rolling upgrades. VcfAutomationSpec.ipPool is a list of addresses.
 * Stored on managementDomain.applianceIPs.vcfAutomation.ipRangeStart and ipRangeEnd (new).
 */

export const INTERNAL_CIDRS = ["198.18.0.0/15", "240.0.0.0/15", "250.0.0.0/15"];
export const DEFAULT_VCFMS_INTERNAL_CIDR = "198.18.0.0/15";
export const DEFAULT_AUTOMATION_INTERNAL_CIDR = "240.0.0.0/15";
export const VCFMS_MIN_IPS = 12;
export const VCFMS_RECOMMENDED_IPS = 30;
export const AUTOMATION_MIN_IPS = 5;

/**
 * VCF Operations HA (primary, replica, data) has no built-in VIP or load balancer. The bring-up JSON
 * writes vcfOperationsSpec.loadBalancerFqdn for HA, but that FQDN only answers once an external load
 * balancer fronts the nodes. Broadcom KB 442121; workbook Deploy Management Domain 169-170, 376-377.
 */
export const VCF_OPS_LB_NOTE =
  "VCF Operations has no built-in VIP. The cluster VIP and load balancer FQDN only work with an external load balancer in front of the primary, replica and data nodes, for example NSX Advanced Load Balancer (Avi) or F5. Without one the nodes work but the VIP FQDN does not answer (Broadcom KB 442121). Leave the VIP hostname empty when no load balancer is planned: the bring-up JSON then leaves out loadBalancerFqdn.";

export const VCF_OPS_LOAD_BALANCERS = [
  { id: "", label: "None planned" },
  { id: "avi", label: "NSX Advanced Load Balancer (Avi)" },
  { id: "f5", label: "F5 BIG-IP" },
  { id: "other", label: "Other" },
];

/** True when the design deploys VCF Operations as a three-node HA cluster (same rule as the bring-up export). */
export function vcfOpsIsHa(design) {
  const oa = design && design.managementDomain && design.managementDomain.operationsAndAutomation;
  if (!oa || oa.deploymentModel === "exclude" || (oa.vcfOperations && oa.vcfOperations.mode === "exclude"))
    return false;
  return oa.deploymentModel === "deploy-ha" || (oa.vcfOperations && oa.vcfOperations.mode === "ha");
}

function ipToInt(ip) {
  const m = /^\s*(\d{1,3})\.(\d{1,3})\.(\d{1,3})\.(\d{1,3})\s*$/.exec(ip || "");
  if (!m) return null;
  const o = m.slice(1).map(Number);
  if (o.some((x) => x > 255)) return null;
  return o[0] * 2 ** 24 + o[1] * 2 ** 16 + o[2] * 2 ** 8 + o[3];
}

/** "10.0.100.64/28" -> { first, last, size }, or null when not a valid IPv4 CIDR. */
export function parseCidr(cidr) {
  const m = /^\s*([\d.]+)\/(\d{1,2})\s*$/.exec(cidr || "");
  if (!m) return null;
  const ip = ipToInt(m[1]);
  const bits = Number(m[2]);
  if (ip === null || bits > 32) return null;
  const size = 2 ** (32 - bits);
  const first = Math.floor(ip / size) * size;
  return { first, last: first + size - 1, size };
}

const intToIp = (n) => [24, 16, 8, 0].map((s) => Math.floor(n / 2 ** s) % 256).join(".");
const overlaps = (a, b) => a.first <= b.last && b.first <= a.last;
const contains = (outer, inner) => outer.first <= inner.first && inner.last <= outer.last;

const vcfmsOf = (design) =>
  (design.managementDomain &&
    design.managementDomain.applianceIPs &&
    design.managementDomain.applianceIPs.vcfManagementServices) ||
  {};

export const vcfmsInternalCidr = (design) => vcfmsOf(design).internalClusterCidr || DEFAULT_VCFMS_INTERNAL_CIDR;
export const automationInternalCidr = (design) =>
  vcfmsOf(design).automationInternalClusterCidr || DEFAULT_AUTOMATION_INTERNAL_CIDR;

/** Addresses the VCFMS range gives, after excluded addresses inside it. */
export function vcfmsPoolSize(design) {
  const v = vcfmsOf(design);
  const range = parseCidr(v.cidr);
  if (!range) return null;
  const excluded = new Set(
    (v.excludedAddresses || []).map(ipToInt).filter((x) => x !== null && x >= range.first && x <= range.last),
  );
  return range.size - excluded.size;
}

/** SddcVspClusterSpec.ipv4Pool: the designed range, or the export's old placeholder range. */
export function vcfmsIpv4Pool(design, fallback) {
  const v = vcfmsOf(design);
  if (!parseCidr(v.cidr)) return fallback;
  const pool = { cidr: v.cidr.trim() };
  if (v.excludedAddresses && v.excludedAddresses.length) pool.excludedAddresses = [...v.excludedAddresses];
  return pool;
}

const automationOf = (design) =>
  (design.managementDomain &&
    design.managementDomain.applianceIPs &&
    design.managementDomain.applianceIPs.vcfAutomation) ||
  {};

/**
 * The VCF Automation range as { first, last, size }, null when no range is set, or { error } when
 * the addresses are not valid or the end comes before the start.
 */
export function automationRange(design) {
  const a = automationOf(design);
  if (!a.ipRangeStart && !a.ipRangeEnd) return null;
  const first = ipToInt(a.ipRangeStart);
  const last = ipToInt(a.ipRangeEnd);
  if (first === null || last === null) return { error: "not a valid IPv4 address" };
  if (last < first) return { error: "the end address comes before the start address" };
  return { first, last, size: last - first + 1 };
}

/** VcfAutomationSpec.ipPool: every address in the designed range, or the export's old fallback. */
export function automationIpPool(design, fallback) {
  const r = automationRange(design);
  if (!r || r.error) return fallback;
  return Array.from({ length: Math.min(r.size, 256) }, (_, i) => intToIp(r.first + i));
}

/** Single IPs the design gives appliances (ipAddress and vip fields), with a label for messages. */
function applianceAddresses(design) {
  const out = [];
  let key;
  const walk = (node, label) => {
    if (Array.isArray(node)) return node.forEach((n, i) => walk(n, `${label} ${i + 1}`));
    if (!node || typeof node !== "object") return;
    for (const field of ["ipAddress", "vip"]) {
      const ip = ipToInt(node[field]);
      if (ip !== null) out.push({ key, label: node.hostname || label, ip, text: node[field].trim() });
    }
    for (const [k, v] of Object.entries(node)) if (v && typeof v === "object") walk(v, `${label} ${k}`);
  };
  const ips = (design.managementDomain && design.managementDomain.applianceIPs) || {};
  for (const [k, v] of Object.entries(ips)) {
    key = k;
    if (k !== "vcfManagementServices") walk(v, k);
  }
  return out;
}

const automationDeployed = (design) => {
  const oa = design.managementDomain.operationsAndAutomation;
  if (!oa) return false;
  return (
    oa.deploymentModel !== "exclude" &&
    (oa.vcfOperations || {}).mode !== "exclude" &&
    (oa.vcfAutomation || {}).mode !== "exclude"
  );
};

/** Every subnet the design uses, with a label for messages. */
function designSubnets(design) {
  const out = [];
  const nc = design.networkConfig || {};
  for (const [key, seg] of Object.entries(nc)) {
    if (Array.isArray(seg)) {
      seg.forEach((s, i) => s && s.subnet && out.push({ label: s.name || `${key} ${i + 1}`, cidr: s.subnet }));
    } else if (seg && typeof seg === "object" && seg.subnet) {
      out.push({ label: seg.name || key, cidr: seg.subnet });
    }
  }
  for (const wld of design.workloadDomains || []) {
    for (const [key, seg] of Object.entries(wld.networkConfig || {})) {
      if (seg && typeof seg === "object" && seg.subnet)
        out.push({ label: `${wld.name || "WLD"} ${seg.name || key}`, cidr: seg.subnet });
    }
  }
  return out;
}

export function vcfServicesIssues(design) {
  if (!design || !String(design.version || "").startsWith("9.1") || !design.managementDomain) return [];
  const out = [];
  const link = { path: "/management", label: "VCF Management Services" };
  const push = (id, severity, message) => out.push({ id, severity, category: "network", message, link });
  const v = vcfmsOf(design);

  // VCF Operations and its cloud proxy are deployed new on the first instance (workbook Deploy
  // Management Domain 161-180); with them excluded the bring-up JSON leaves out vcfOperationsSpec,
  // vcfOperationsCollectorSpec and licenseServerSpec.
  const oa = design.managementDomain.operationsAndAutomation;
  if (oa && design.isFirstInstance !== false) {
    const opsLink = { path: "/management", label: "Operations & Automation" };
    if (oa.deploymentModel === "exclude" || (oa.vcfOperations && oa.vcfOperations.mode === "exclude"))
      out.push({
        id: "vcf-operations-excluded",
        severity: "error",
        category: "appliance",
        message:
          "VCF Operations is excluded, but VCF 9.1 deploys it with the management domain. Choose HA or Simple: the bring-up JSON otherwise leaves out VCF Operations, its cloud proxy and the license server",
        link: opsLink,
      });
    else if (oa.vcfOperationsCollector && oa.vcfOperationsCollector.mode === "exclude")
      out.push({
        id: "vcf-operations-collector-excluded",
        severity: "error",
        category: "appliance",
        message: "VCF Operations Collector (cloud proxy) is excluded, but VCF 9.1 deploys it with VCF Operations",
        link: opsLink,
      });
  }

  if (design.isFirstInstance !== false && vcfOpsIsHa(design)) {
    const ops = (design.managementDomain.applianceIPs && design.managementDomain.applianceIPs.vcfOperations) || {};
    const vipFqdn = String(ops.vipHostname || "").trim();
    const lbLink = { path: "/management", label: "Appliance IP Configuration" };
    if (vipFqdn && !ops.loadBalancer)
      out.push({
        id: "vcf-operations-vip-without-load-balancer",
        severity: "warning",
        category: "appliance",
        message: `VCF Operations VIP FQDN "${vipFqdn}" is set, but no external load balancer is planned. VCF Operations has no built-in VIP, so the FQDN will not answer after bring-up (KB 442121). Choose the load balancer (Avi, F5, other) or leave the VIP hostname empty`,
        link: lbLink,
      });
    else if (!vipFqdn)
      out.push({
        id: "vcf-operations-load-balancer",
        severity: "info",
        category: "appliance",
        message:
          "VCF Operations HA has no VIP FQDN, so the bring-up JSON leaves out loadBalancerFqdn and the cluster is reached on the node FQDNs. For one endpoint, put an external load balancer (Avi, F5) in front of the primary, replica and data nodes and enter its VIP (KB 442121)",
        link: lbLink,
      });
  }

  if (!v.cidr) {
    push(
      "vcfms-ip-range-missing",
      "warning",
      `No VCF Management Services IP range: the bring-up JSON falls back to 10 addresses (.80-.89) in the management subnet, below the minimum of ${VCFMS_MIN_IPS}. Set a /28 (minimum) or /27 (scale-out) range`,
    );
  } else if (!parseCidr(v.cidr)) {
    push("vcfms-ip-range-invalid", "error", `VCF Management Services IP range "${v.cidr}" is not a valid IPv4 CIDR`);
  } else {
    const range = parseCidr(v.cidr);
    const size = vcfmsPoolSize(design);
    if (size < VCFMS_MIN_IPS)
      push(
        "vcfms-ip-range-too-small",
        "error",
        `VCF Management Services IP range ${v.cidr} gives ${size} addresses, minimum is ${VCFMS_MIN_IPS}`,
      );
    else if (size < VCFMS_RECOMMENDED_IPS)
      push(
        "vcfms-ip-range-no-scale-out",
        "info",
        `VCF Management Services IP range ${v.cidr} gives ${size} addresses: enough to deploy, but Broadcom recommends ${VCFMS_RECOMMENDED_IPS} for scale-out (a /27)`,
      );
    const nc = design.networkConfig || {};
    const homes = [nc.management, nc.applianceManagement].filter(Boolean).map((s) => parseCidr(s.subnet));
    if (homes.length && !homes.some((h) => h && contains(h, range)))
      push(
        "vcfms-ip-range-outside-network",
        "warning",
        `VCF Management Services IP range ${v.cidr} is not inside the management or appliance management subnet`,
      );
  }

  const vcfmsRange = parseCidr(v.cidr);
  const appliances = applianceAddresses(design);
  if (vcfmsRange) {
    const hits = appliances.filter((x) => x.ip >= vcfmsRange.first && x.ip <= vcfmsRange.last);
    if (hits.length)
      push(
        "vcfms-ip-range-conflict",
        "error",
        `VCF Management Services IP range ${v.cidr} contains appliance addresses: ${hits.map((h) => `${h.label} (${h.text})`).join(", ")}`,
      );
  }

  if (automationDeployed(design)) {
    const a = automationOf(design);
    const r = automationRange(design);
    const label = r && !r.error ? `${a.ipRangeStart.trim()}-${a.ipRangeEnd.trim()}` : "";
    if (!r) {
      push(
        "automation-ip-range-missing",
        "warning",
        `No VCF Automation IP range: the bring-up JSON falls back to placeholder addresses (.50-.54) in the management subnet. Set a range of at least ${AUTOMATION_MIN_IPS} addresses (4 active nodes and 1 for rolling upgrades)`,
      );
    } else if (r.error) {
      push("automation-ip-range-invalid", "error", `VCF Automation IP range: ${r.error}`);
    } else {
      if (r.size < AUTOMATION_MIN_IPS)
        push(
          "automation-ip-range-too-small",
          "error",
          `VCF Automation IP range ${label} gives ${r.size} addresses, minimum is ${AUTOMATION_MIN_IPS} (4 active nodes and 1 for rolling upgrades)`,
        );
      const nc = design.networkConfig || {};
      const homes = [nc.management, nc.applianceManagement].filter(Boolean).map((s) => parseCidr(s.subnet));
      if (homes.length && !homes.some((h) => h && contains(h, r)))
        push(
          "automation-ip-range-outside-network",
          "warning",
          `VCF Automation IP range ${label} is not inside the management or appliance management subnet`,
        );
      if (vcfmsRange && overlaps(vcfmsRange, r))
        push(
          "automation-ip-range-overlap-vcfms",
          "error",
          `VCF Automation IP range ${label} overlaps the VCF Management Services IP range ${v.cidr}`,
        );
      // VCF Automation's own node addresses may lie in its range, so they are not counted.
      const hits = appliances.filter((x) => x.key !== "vcfAutomation" && x.ip >= r.first && x.ip <= r.last);
      if (hits.length)
        push(
          "automation-ip-range-conflict",
          "error",
          `VCF Automation IP range ${label} contains appliance addresses: ${hits.map((h) => `${h.label} (${h.text})`).join(", ")}`,
        );
    }
  }

  const vsp = vcfmsInternalCidr(design);
  const auto = automationInternalCidr(design);
  if (vsp === auto)
    push(
      "internal-cidr-duplicate",
      "error",
      `VCF Management Services and VCF Automation use the same internal cluster CIDR (${vsp}). Each must be unique in the environment`,
    );
  for (const [name, cidr] of [
    ["VCF Management Services", vsp],
    ["VCF Automation", auto],
  ]) {
    const internal = parseCidr(cidr);
    const hits = designSubnets(design).filter((s) => {
      const r = parseCidr(s.cidr);
      return r && overlaps(r, internal);
    });
    if (hits.length)
      push(
        `internal-cidr-overlap-${name === "VCF Automation" ? "automation" : "vcfms"}`,
        "error",
        `${name} internal cluster CIDR ${cidr} overlaps ${hits.map((h) => `${h.label} (${h.cidr})`).join(", ")}. Choose ${INTERNAL_CIDRS.filter((c) => c !== vsp && c !== auto).join(" or ") || "another range"} on the Management page`,
      );
  }
  return out;
}
