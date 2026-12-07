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
 */

export const INTERNAL_CIDRS = ["198.18.0.0/15", "240.0.0.0/15", "250.0.0.0/15"];
export const DEFAULT_VCFMS_INTERNAL_CIDR = "198.18.0.0/15";
export const DEFAULT_AUTOMATION_INTERNAL_CIDR = "240.0.0.0/15";
export const VCFMS_MIN_IPS = 12;
export const VCFMS_RECOMMENDED_IPS = 30;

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
