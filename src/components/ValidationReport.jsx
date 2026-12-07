import { j as e } from "../vendor/reactflow.js";
import {
  z as G,
  r as N,
  c as _Component,
  az as _Component2,
  a6 as S,
  T as V,
  af as U,
  aL as A,
  aj as I,
  aC as F,
  X as _Component4,
  q as M,
  ah as T,
  aq as X,
  N as L,
  s as B,
  ai as H,
} from "../vendor/icons.js";
import { b as O, a as C, L as W } from "../main.jsx";
import "../vendor/cjs-helpers.js";
const r = "https://csrc.nist.gov/publications/detail/sp/800-53/rev-5/final";
const t = "https://www.aicpa-cima.com/resources/landing/system-and-organization-controls-soc-suite-of-services";
const d = "https://docs-prv.pcisecuritystandards.org/PCI%20DSS/Standard/PCI-DSS-v4_0_1.pdf";
const m = "https://www.hhs.gov/hipaa/for-professionals/security/guidance/index.html";
const D = "https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-C/section-164.308";
const j =
  "https://techdocs.broadcom.com/us/en/vmware-cis/vsphere/vsphere/9-1/vsphere-resource-management/memory-tiering-over-nvme/memory-tiering-considerations-and-best-practices.html";
const _ = "https://www.vmware.com/docs/memtier-vcf9-perf";
const $ =
  "https://techdocs.broadcom.com/us/en/vmware-cis/vsphere/vsphere/9-1/vsphere-resource-management/memory-tiering-over-nvme/memory-tiering-configuration.html";
const K =
  "https://techdocs.broadcom.com/us/en/vmware-cis/vsphere/vsphere/9-1/vsphere-resource-management/memory-tiering-over-nvme.html";
const R =
  "https://blogs.vmware.com/cloud-foundation/2025/11/04/nvme-memory-tiering-design-and-sizing-on-vmware-cloud-foundation-9-part-1/";
const P =
  "https://techdocs.broadcom.com/us/en/vmware-cis/vcf/vcf-9-0-and-later/9-1/design/vmware-cloud-foundation-concepts/vcf-management-services-models.html";
const x = {
  "lab-mode-active": {
    source: "VCF Deployment Planner Internal",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale:
      "Lab/homelab mode relaxes production minimums (e.g. 2-host management domain) to allow smaller deployments for testing.",
  },
  "sddc-max-workload-domains": {
    source: "VCF 9.0 Configuration Maximums",
    sourceUrl: "https://knowledge.broadcom.com/external/article/318980",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "SDDC Manager supports a maximum of 23 workload domains (plus 1 management domain, 24 total).",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "CM-6",
        url: r,
      },
    ],
  },
  "sddc-min-mgmt-hosts": {
    source: "VCF 9.0 Configuration Maximums",
    sourceUrl: "https://knowledge.broadcom.com/external/article/318980",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale:
      "The management domain requires a minimum of 4 hosts in production (2 in lab mode) for SDDC Manager availability.",
    compliance: [
      {
        framework: "HIPAA",
        section: "§ 164.308(a)(7)(ii)",
        url: D,
      },
      {
        framework: "NIST 800-53",
        section: "CP-10",
        url: r,
      },
      {
        framework: "SOC 2",
        section: "A1.2",
        url: t,
      },
    ],
  },
  "sddc-max-clusters": {
    source: "VCF 9.0 Configuration Maximums",
    sourceUrl: "https://knowledge.broadcom.com/external/article/318980",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale:
      "Each workload domain supports up to 15 clusters. Exceeding this limit is not supported by SDDC Manager.",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "CM-6",
        url: r,
      },
    ],
  },
  "sddc-max-hosts": {
    source: "VCF 9.0 Configuration Maximums",
    sourceUrl: "https://knowledge.broadcom.com/external/article/318980",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "vSAN clusters support a maximum of 64 hosts; non-vSAN clusters support up to 96 hosts.",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "CM-6",
        url: r,
      },
    ],
  },
  "sddc-min-hosts": {
    source: "VCF 9.0 Configuration Maximums",
    sourceUrl: "https://knowledge.broadcom.com/external/article/318980",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "Minimum host count per cluster is required for vSAN fault tolerance and SDDC Manager operations.",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "CP-10",
        url: r,
      },
      {
        framework: "SOC 2",
        section: "A1.2",
        url: t,
      },
    ],
  },
  "vsan-ftt-erasure": {
    source: "vSAN Planning and Deployment Guide",
    sourceUrl: "https://knowledge.broadcom.com/external/article/318980",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale:
      "Erasure coding (RAID-5/6) requires specific minimum host counts — 4 hosts for RAID-5, 6 hosts for RAID-6.",
    compliance: [
      {
        framework: "HIPAA",
        section: "§ 164.308(a)(7)(ii)",
        url: D,
      },
      {
        framework: "NIST 800-53",
        section: "CP-10",
        url: r,
      },
      {
        framework: "NIST 800-53",
        section: "SC-36",
        url: r,
      },
      {
        framework: "SOC 2",
        section: "A1.2",
        url: t,
      },
    ],
  },
  "vsan-ftt-host-count": {
    source: "vSAN Planning and Deployment Guide",
    sourceUrl: "https://knowledge.broadcom.com/external/article/318980",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale:
      "The number of failures to tolerate (FTT) dictates the minimum host count: RAID-1 needs 2×FTT + 1 hosts.",
    compliance: [
      {
        framework: "HIPAA",
        section: "§ 164.308(a)(7)",
        url: m,
      },
      {
        framework: "NIST 800-53",
        section: "CP-10",
        url: r,
      },
      {
        framework: "NIST 800-53",
        section: "SC-36",
        url: r,
      },
      {
        framework: "SOC 2",
        section: "A1.2",
        url: t,
      },
    ],
  },
  "vsan-min-hosts-mgmt": {
    source: "VCF 9.0 Configuration Maximums",
    sourceUrl: "https://knowledge.broadcom.com/external/article/318980",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "Management domain vSAN clusters require a minimum of 4 hosts (3 in lab mode) for data availability.",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "CP-10",
        url: r,
      },
      {
        framework: "SOC 2",
        section: "A1.2",
        url: t,
      },
    ],
  },
  "vsan-ftt-mgmt": {
    source: "VCF 9.0 Configuration Maximums",
    sourceUrl: "https://knowledge.broadcom.com/external/article/318980",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "Management domain FTT settings are validated against the host count to ensure fault tolerance.",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "CP-10",
        url: r,
      },
      {
        framework: "SOC 2",
        section: "A1.2",
        url: t,
      },
    ],
  },
  "vsan-min-hosts": {
    source: "vSAN Planning and Deployment Guide",
    sourceUrl: "https://knowledge.broadcom.com/external/article/318980",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "Workload domain vSAN clusters require a minimum of 3 hosts (or 2 with a witness in lab mode).",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "CP-10",
        url: r,
      },
      {
        framework: "SOC 2",
        section: "A1.2",
        url: t,
      },
    ],
  },
  "vsan-max-hosts": {
    source: "vSAN Planning and Deployment Guide",
    sourceUrl: "https://knowledge.broadcom.com/external/article/318980",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "vSAN clusters have a maximum of 64 hosts. Stretched clusters count combined hosts across both sites.",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "CM-6",
        url: r,
      },
    ],
  },
  "esxi-max-ram-mgmt": {
    source: "VCF 9.0 Configuration Maximums",
    sourceUrl: "https://knowledge.broadcom.com/external/article/318980",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "ESX supports a maximum of 24 TB RAM per host. Exceeding this is unsupported.",
  },
  "esxi-max-ram": {
    source: "VCF 9.0 Configuration Maximums",
    sourceUrl: "https://knowledge.broadcom.com/external/article/318980",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "ESX supports a maximum of 24 TB RAM per host.",
  },
  "esxi-nfs-fc-min-hosts": {
    source: "VCF 9.0 / 9.1 / 9.1.1 Planning & Preparation Workbooks — calculated_mgmt_host_count",
    sourceUrl: "https://knowledge.broadcom.com/external/article/318980",
    vcfVersions: ["9.0", "9.0.1", "9.0.2", "9.1"],
    rationale:
      "The workbooks floor an FC/NFS management domain at 3 hosts on 9.0 and at 2 hosts on 9.1 and 9.1.1 (vSAN stays at 3).",
  },
  "nfs-mgmt-v4-not-allowed": {
    source: "VCF 9.0 Deployment Guide",
    sourceUrl: "https://knowledge.broadcom.com/external/article/318980",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale:
      "VMware requires NFS v3 for management domain principal storage. NFS v4.1 is only supported on workload domains.",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "CM-6",
        url: r,
      },
    ],
  },
  "nfs-kerberos-missing-realm": {
    source: "VMware vSphere Storage Guide",
    sourceUrl:
      "https://docs.vmware.com/en/VMware-vSphere/8.0/vsphere-storage/GUID-FAAB9B06-3F8C-4B8F-8022-8D4351847FC2.html",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "NFS v4.1 with Kerberos authentication requires a configured Kerberos realm for secure access.",
    compliance: [
      {
        framework: "HIPAA",
        section: "§ 164.312(d)",
        url: m,
      },
      {
        framework: "NIST 800-53",
        section: "IA-2",
        url: r,
      },
      {
        framework: "NIST 800-53",
        section: "SC-12",
        url: r,
      },
      {
        framework: "SOC 2",
        section: "CC6.1",
        url: t,
      },
    ],
  },
  "nfs-kerberos-missing-kdc": {
    source: "VMware vSphere Storage Guide",
    sourceUrl:
      "https://docs.vmware.com/en/VMware-vSphere/8.0/vsphere-storage/GUID-FAAB9B06-3F8C-4B8F-8022-8D4351847FC2.html",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "NFS v4.1 Kerberos requires a KDC (Key Distribution Center) server to issue authentication tickets.",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "IA-2",
        url: r,
      },
      {
        framework: "NIST 800-53",
        section: "SC-12",
        url: r,
      },
      {
        framework: "SOC 2",
        section: "CC6.1",
        url: t,
      },
    ],
  },
  "additional-storage-invalid-ftt": {
    source: "vSAN Planning and Deployment Guide",
    sourceUrl: "https://knowledge.broadcom.com/external/article/318980",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "Additional vSAN storage policies must have a valid FTT value that matches the cluster host count.",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "CP-10",
        url: r,
      },
      {
        framework: "SOC 2",
        section: "A1.2",
        url: t,
      },
    ],
  },
  "additional-storage-missing-nfs": {
    source: "VCF 9.0 Deployment Guide",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "NFS additional storage requires a server address and export path to be configured.",
  },
  "additional-storage-missing-fc": {
    source: "VCF 9.0 Deployment Guide",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "Fibre Channel additional storage requires WWNN/WWPN or LUN configuration.",
  },
  "disagg-no-clusters": {
    source: "VCF 9.0 Architecture Guide",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "Disaggregated storage configurations require at least one compute cluster to consume the storage.",
  },
  "disagg-invalid-type": {
    source: "VCF 9.0 Architecture Guide",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "Only vSAN HCI Mesh and external storage types are valid for disaggregated storage clusters.",
  },
  "disagg-ftt-mismatch": {
    source: "vSAN Planning and Deployment Guide",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale:
      "Disaggregated vSAN storage FTT policy must be compatible with the number of hosts in the storage cluster.",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "CP-10",
        url: r,
      },
      {
        framework: "SOC 2",
        section: "A1.2",
        url: t,
      },
    ],
  },
  "disagg-stretched-warning": {
    source: "VCF 9.0 Architecture Guide",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale:
      "Disaggregated storage in stretched cluster configurations requires additional planning for cross-site data availability.",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "CP-10",
        url: r,
      },
      {
        framework: "SOC 2",
        section: "A1.2",
        url: t,
      },
    ],
  },
  "network-duplicate-vlan": {
    source: "VCF 9.0 Network Design Guide",
    sourceUrl: "https://docs.vmware.com/en/VMware-Cloud-Foundation/index.html",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "Duplicate VLAN IDs across different network segments can cause traffic isolation failures.",
    compliance: [
      {
        framework: "PCI-DSS 4.0.1",
        section: "Req 1.3.1",
        url: d,
      },
      {
        framework: "HIPAA",
        section: "§ 164.312(e)(1)",
        url: m,
      },
      {
        framework: "NIST 800-53",
        section: "SC-7",
        url: r,
      },
      {
        framework: "SOC 2",
        section: "CC6.1",
        url: t,
      },
    ],
  },
  "network-vmotion-mtu": {
    source: "VMware vSphere Networking Guide",
    sourceUrl:
      "https://docs.vmware.com/en/VMware-vSphere/8.0/vsphere-networking/GUID-DE236CFC-A69B-4B87-8E5F-B2F0E69E251E.html",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "Jumbo frames (MTU 9000) are recommended for vMotion to optimize large-memory VM migrations.",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "SC-7",
        url: r,
      },
      {
        framework: "SOC 2",
        section: "CC6.7",
        url: t,
      },
    ],
  },
  "network-vsan-mtu": {
    source: "vSAN Network Design Guide",
    sourceUrl:
      "https://docs.vmware.com/en/VMware-vSphere/8.0/vsphere-networking/GUID-DE236CFC-A69B-4B87-8E5F-B2F0E69E251E.html",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "vSAN requires jumbo frames (MTU 9000) for optimal I/O performance and to avoid fragmentation.",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "SC-7",
        url: r,
      },
      {
        framework: "SOC 2",
        section: "CC6.7",
        url: t,
      },
    ],
  },
  "network-nsx-mtu": {
    source: "NSX Administration Guide",
    sourceUrl: "https://docs.vmware.com/en/VMware-NSX/index.html",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "NSX overlay encapsulation (Geneve) adds header overhead; MTU 9000 prevents packet fragmentation.",
    compliance: [
      {
        framework: "PCI-DSS 4.0.1",
        section: "Req 1.2.5",
        url: d,
      },
      {
        framework: "NIST 800-53",
        section: "SC-7",
        url: r,
      },
      {
        framework: "SOC 2",
        section: "CC6.7",
        url: t,
      },
    ],
  },
  "network-dns-primary": {
    source: "VCF 9.0 Deployment Guide",
    sourceUrl: "https://knowledge.broadcom.com/external/article/318980",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "A primary DNS server is required for SDDC Manager, vCenter, and NSX component name resolution.",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "SC-20",
        url: r,
      },
      {
        framework: "SOC 2",
        section: "CC7.2",
        url: t,
      },
    ],
  },
  "network-dns-secondary": {
    source: "VCF 9.0 Deployment Guide",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "A secondary DNS server provides redundancy — single DNS server failure would impact VCF operations.",
    compliance: [
      {
        framework: "HIPAA",
        section: "§ 164.308(a)(7)",
        url: m,
      },
      {
        framework: "NIST 800-53",
        section: "SC-20",
        url: r,
      },
      {
        framework: "NIST 800-53",
        section: "CP-10",
        url: r,
      },
      {
        framework: "SOC 2",
        section: "A1.2",
        url: t,
      },
      {
        framework: "SOC 2",
        section: "CC7.2",
        url: t,
      },
    ],
  },
  "network-ntp-required": {
    source: "VCF 9.0 Deployment Guide",
    sourceUrl: "https://knowledge.broadcom.com/external/article/318980",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale:
      "NTP is required for time synchronization across all VCF components. Drift causes certificate and authentication failures.",
    compliance: [
      {
        framework: "PCI-DSS 4.0.1",
        section: "Req 10.6.1",
        url: d,
      },
      {
        framework: "HIPAA",
        section: "§ 164.312(b)",
        url: m,
      },
      {
        framework: "NIST 800-53",
        section: "AU-8",
        url: r,
      },
      {
        framework: "NIST 800-53",
        section: "SC-45",
        url: r,
      },
      {
        framework: "SOC 2",
        section: "CC7.2",
        url: t,
      },
    ],
  },
  "network-ntp-redundancy": {
    source: "VCF 9.0 Deployment Guide",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "Multiple NTP servers prevent single-source time drift and meet high-availability best practices.",
    compliance: [
      {
        framework: "PCI-DSS 4.0.1",
        section: "Req 10.6.2",
        url: d,
      },
      {
        framework: "NIST 800-53",
        section: "AU-8",
        url: r,
      },
      {
        framework: "NIST 800-53",
        section: "CP-10",
        url: r,
      },
      {
        framework: "SOC 2",
        section: "CC7.2",
        url: t,
      },
    ],
  },
  "network-subnet-overlap": {
    source: "VCF 9.0 Network Design Guide",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "Overlapping subnets cause routing ambiguity and can disrupt management, vSAN, or vMotion traffic.",
    compliance: [
      {
        framework: "PCI-DSS 4.0.1",
        section: "Req 1.3.1",
        url: d,
      },
      {
        framework: "NIST 800-53",
        section: "SC-7",
        url: r,
      },
      {
        framework: "SOC 2",
        section: "CC6.1",
        url: t,
      },
    ],
  },
  "host-duplicate-hostname": {
    source: "VCF 9.0 Deployment Guide",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "Duplicate hostnames cause DNS resolution conflicts and SDDC Manager commissioning failures.",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "SC-20",
        url: r,
      },
    ],
  },
  "host-partial-config": {
    source: "VCF 9.0 Deployment Guide",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale:
      "Hosts with incomplete network configuration (missing hostname, IP, or gateway) will fail commissioning.",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "CM-6",
        url: r,
      },
      {
        framework: "SOC 2",
        section: "CC8.1",
        url: t,
      },
    ],
  },
  "host-reserved-ip": {
    source: "RFC 5735 / IANA Special-Purpose Addresses",
    sourceUrl: "https://www.rfc-editor.org/rfc/rfc5735",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale:
      "Reserved IP ranges (loopback, link-local, multicast) are not routable and cannot be used for host management.",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "SC-7",
        url: r,
      },
    ],
  },
  "host-ip-not-in-subnet": {
    source: "VCF 9.0 Network Design Guide",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "Host management IP must fall within the configured management subnet for proper routing.",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "SC-7",
        url: r,
      },
    ],
  },
  "host-missing-gateway": {
    source: "VCF 9.0 Deployment Guide",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "A default gateway is required for cross-subnet communication from each host.",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "SC-7",
        url: r,
      },
    ],
  },
  "host-gateway-not-in-subnet": {
    source: "VCF 9.0 Network Design Guide",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "The gateway IP must be within the same subnet as the host management IP for Layer 3 reachability.",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "SC-7",
        url: r,
      },
    ],
  },
  "host-ip-pool-exhaustion": {
    source: "VCF 9.0 Network Design Guide",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale:
      "If planned host count exceeds usable IPs in the management subnet, deployment will fail at commissioning.",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "CP-10",
        url: r,
      },
      {
        framework: "SOC 2",
        section: "A1.1",
        url: t,
      },
    ],
  },
  "ip-invalid-format": {
    source: "RFC 791 — Internet Protocol",
    sourceUrl: "https://www.rfc-editor.org/rfc/rfc791",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "IP addresses must conform to IPv4 dotted-decimal notation (four octets, 0-255).",
  },
  "ip-invalid-octet": {
    source: "RFC 791 — Internet Protocol",
    sourceUrl: "https://www.rfc-editor.org/rfc/rfc791",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "Each IP address octet must be between 0 and 255.",
  },
  "ip-duplicate": {
    source: "VCF 9.0 Deployment Guide",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "Duplicate IPs across any VCF component cause ARP conflicts and unpredictable network behavior.",
    compliance: [
      {
        framework: "PCI-DSS 4.0.1",
        section: "Req 1.2.1",
        url: d,
      },
      {
        framework: "NIST 800-53",
        section: "SC-7",
        url: r,
      },
      {
        framework: "SOC 2",
        section: "CC6.1",
        url: t,
      },
    ],
  },
  "capacity-cluster-overcommit": {
    source: "VCF 9.0 Sizing Guide",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale:
      "Management appliance resource requirements exceed the cluster capacity — the cluster cannot host all required VMs.",
    compliance: [
      {
        framework: "HIPAA",
        section: "§ 164.308(a)(7)",
        url: m,
      },
      {
        framework: "NIST 800-53",
        section: "CP-10",
        url: r,
      },
      {
        framework: "NIST 800-53",
        section: "SI-4",
        url: r,
      },
      {
        framework: "SOC 2",
        section: "A1.1",
        url: t,
      },
      {
        framework: "SOC 2",
        section: "CC7.1",
        url: t,
      },
    ],
  },
  "capacity-cluster-critical": {
    source: "VCF 9.0 Sizing Guide",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "Cluster resource utilization above 90% leaves insufficient headroom for host failures and maintenance.",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "SI-4",
        url: r,
      },
      {
        framework: "SOC 2",
        section: "A1.1",
        url: t,
      },
      {
        framework: "SOC 2",
        section: "CC7.1",
        url: t,
      },
    ],
  },
  "capacity-cluster-high": {
    source: "VCF 9.0 Sizing Guide",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "Resource utilization above 80% may not sustain N+1 host failure while maintaining SLA.",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "SI-4",
        url: r,
      },
      {
        framework: "SOC 2",
        section: "A1.1",
        url: t,
      },
      {
        framework: "SOC 2",
        section: "CC7.1",
        url: t,
      },
    ],
  },
  "capacity-cluster-moderate": {
    source: "VCF 9.0 Sizing Guide",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "Resource utilization above 70% — consider adding hosts to maintain operational headroom.",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "SI-4",
        url: r,
      },
      {
        framework: "SOC 2",
        section: "CC7.1",
        url: t,
      },
    ],
  },
  "capacity-storage-high": {
    source: "vSAN Sizing Guide",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "vSAN storage utilization above 70% impacts rebuild times and may trigger slack-space warnings.",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "SI-4",
        url: r,
      },
      {
        framework: "SOC 2",
        section: "CC7.1",
        url: t,
      },
    ],
  },
  "wd-infra-capacity-high": {
    source: "VCF 9.0 Sizing Guide",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "Workload domain infrastructure VM overhead consumes a large portion of available capacity.",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "SI-4",
        url: r,
      },
      {
        framework: "SOC 2",
        section: "A1.1",
        url: t,
      },
      {
        framework: "SOC 2",
        section: "CC7.1",
        url: t,
      },
    ],
  },
  "wd-infra-capacity-moderate": {
    source: "VCF 9.0 Sizing Guide",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale:
      "Infrastructure VM overhead is notable — review workload placement to ensure adequate remaining capacity.",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "SI-4",
        url: r,
      },
      {
        framework: "SOC 2",
        section: "CC7.1",
        url: t,
      },
    ],
  },
  "appliance-no-secondary-mgmt": {
    source: "VCF Operations Architecture Guide",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale:
      "Appliance nodes should not be placed in the management domain when a dedicated appliance domain exists.",
  },
  "appliance-drs-rules-summary": {
    source: "VCF Operations Architecture Guide",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "DRS anti-affinity rules must separate appliance instances across hosts for high availability.",
    compliance: [
      {
        framework: "HIPAA",
        section: "§ 164.308(a)(7)",
        url: m,
      },
      {
        framework: "NIST 800-53",
        section: "CP-10",
        url: r,
      },
      {
        framework: "NIST 800-53",
        section: "SC-36",
        url: r,
      },
      {
        framework: "SOC 2",
        section: "A1.2",
        url: t,
      },
    ],
  },
  "appliance-single-site": {
    source: "VCF Operations Architecture Guide",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "CA-mode appliances deployed at a single site lose their cross-site availability guarantee.",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "CP-10",
        url: r,
      },
      {
        framework: "SOC 2",
        section: "A1.2",
        url: t,
      },
    ],
  },
  "appliance-az-site-mismatch": {
    source: "VCF Operations Architecture Guide",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "Appliance nodes in CA mode should be distributed across different availability zones for resilience.",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "CP-10",
        url: r,
      },
      {
        framework: "SOC 2",
        section: "A1.2",
        url: t,
      },
    ],
  },
  "appliance-same-az": {
    source: "VCF Operations Architecture Guide",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "Placing all appliance replicas in the same availability zone defeats the purpose of CA mode.",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "CP-10",
        url: r,
      },
      {
        framework: "SOC 2",
        section: "A1.2",
        url: t,
      },
    ],
  },
  "appliance-rack-az-mismatch": {
    source: "VCF Operations Architecture Guide",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "Rack assignment should match the availability zone topology for consistent failure domains.",
  },
  "appliance-host-rack-mismatch": {
    source: "VCF Operations Architecture Guide",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "Appliance pinned to a specific host should be in the rack associated with that host.",
  },
  "appliance-vcf-ops-recommended": {
    source: "VCF Operations Architecture Guide",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale:
      "VCF Operations provides centralised monitoring and is recommended when any other VCF appliance is deployed.",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "SI-4",
        url: r,
      },
      {
        framework: "SOC 2",
        section: "CC7.1",
        url: t,
      },
    ],
  },
  "appliance-dep": {
    source: "VCF Operations Architecture Guide",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "Some appliances have hard dependencies on other appliances being deployed first.",
  },
  "appliance-ca-no-stretched": {
    source: "VCF Operations Architecture Guide",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale:
      "Continuous Availability (CA) mode requires multi-site infrastructure (stretched cluster or multiple AZs).",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "CP-10",
        url: r,
      },
      {
        framework: "SOC 2",
        section: "A1.2",
        url: t,
      },
    ],
  },
  "fleet-ops-secondary": {
    source: "VCF Fleet Architecture Guide",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale:
      "Fleet-primary appliances (e.g. VCF Operations) should only run on the first VCF instance to avoid duplication.",
  },
  "dfw-section-ordering": {
    source: "NSX Administration Guide",
    sourceUrl: "https://docs.vmware.com/en/VMware-NSX/index.html",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale:
      "NSX evaluates DFW categories in a fixed order: Ethernet > Emergency > Infrastructure > Environment > Application.",
    compliance: [
      {
        framework: "PCI-DSS 4.0.1",
        section: "Req 1.2.1",
        url: d,
      },
      {
        framework: "NIST 800-53",
        section: "SC-7",
        url: r,
      },
      {
        framework: "NIST 800-53",
        section: "AC-4",
        url: r,
      },
      {
        framework: "SOC 2",
        section: "CC6.1",
        url: t,
      },
      {
        framework: "SOC 2",
        section: "CC6.6",
        url: t,
      },
    ],
  },
  "dfw-scope-category-mismatch": {
    source: "NSX Administration Guide",
    sourceUrl: "https://docs.vmware.com/en/VMware-NSX/index.html",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale:
      "Project and VPC scopes only support Infrastructure/Environment/Application categories; Default Space supports all five.",
    compliance: [
      {
        framework: "PCI-DSS 4.0.1",
        section: "Req 1.3.2",
        url: d,
      },
      {
        framework: "NIST 800-53",
        section: "SC-7",
        url: r,
      },
      {
        framework: "NIST 800-53",
        section: "AC-4",
        url: r,
      },
      {
        framework: "SOC 2",
        section: "CC6.1",
        url: t,
      },
      {
        framework: "SOC 2",
        section: "CC6.6",
        url: t,
      },
    ],
  },
  "nsx-vpc-t0-active-active": {
    source: "NSX VPC Networking Guide — T0 Gateway HA Mode",
    sourceUrl: "https://docs.vmware.com/en/VMware-NSX/index.html",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale:
      "VPC gateway NAT rules require Active/Standby T0. Active/Active T0 breaks VPC NAT because stateful NAT sessions cannot be distributed across both nodes.",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "SC-7",
        url: r,
      },
    ],
  },
  "nsx-vpc-no-transit-gateway": {
    source: "NSX VPC Networking Guide",
    sourceUrl: "https://docs.vmware.com/en/VMware-NSX/index.html",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "The VPC networking model requires a transit gateway for inter-VPC and external routing.",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "SC-7",
        url: r,
      },
      {
        framework: "NIST 800-53",
        section: "AC-4",
        url: r,
      },
    ],
  },
  "nsx-vpc-dup-project": {
    source: "NSX VPC Networking Guide",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "Duplicate project names cause ambiguity in NSX Manager and API operations.",
  },
  "nsx-vpc-dup-vpc": {
    source: "NSX VPC Networking Guide",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "VPC names must be unique within a project for unambiguous policy and routing configuration.",
  },
  "nsx-vpc-no-subnets": {
    source: "NSX VPC Networking Guide",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "A VPC without subnets has no usable network segments and cannot host workloads.",
  },
  "nsx-vpc-cidr-overlap": {
    source: "NSX VPC Networking Guide",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "Overlapping CIDR blocks between subnets cause routing conflicts within the VPC.",
    compliance: [
      {
        framework: "PCI-DSS 4.0.1",
        section: "Req 1.3.1",
        url: d,
      },
      {
        framework: "NIST 800-53",
        section: "SC-7",
        url: r,
      },
      {
        framework: "SOC 2",
        section: "CC6.1",
        url: t,
      },
    ],
  },
  "nsx-vpc-nat-no-public": {
    source: "NSX VPC Networking Guide",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "NAT-mode VPCs require a public IP block for outbound SNAT and inbound DNAT rules.",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "SC-7",
        url: r,
      },
    ],
  },
  "nsx-vpc-avi-no-public": {
    source: "NSX VPC Networking Guide",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "Avi load balancer virtual services require public IPs allocated to the VPC.",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "SC-7",
        url: r,
      },
    ],
  },
  "nsx-vpc-gw-outside-cidr": {
    source: "NSX VPC Networking Guide",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "The subnet gateway IP must fall within the subnet CIDR range for proper routing.",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "SC-7",
        url: r,
      },
    ],
  },
  "nsx-gateways-no-edge-clusters": {
    source: "NSX Administration Guide",
    sourceUrl: "https://docs.vmware.com/en/VMware-NSX/index.html",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "Tier-0 and Tier-1 gateways require edge cluster nodes for north-south routing and services.",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "SC-7",
        url: r,
      },
      {
        framework: "NIST 800-53",
        section: "AC-4",
        url: r,
      },
    ],
  },
  "federation-requires-fleet": {
    source: "NSX Federation Design Guide",
    sourceUrl: "https://docs.vmware.com/en/VMware-NSX/index.html",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "NSX Federation spans multiple VCF instances — at least 2 instances are required.",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "CP-10",
        url: r,
      },
      {
        framework: "SOC 2",
        section: "A1.3",
        url: t,
      },
    ],
  },
  "federation-no-gms": {
    source: "NSX Federation Design Guide",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "Global Managers coordinate policy across federated sites; at least one must be configured.",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "CP-10",
        url: r,
      },
      {
        framework: "SOC 2",
        section: "A1.2",
        url: t,
      },
    ],
  },
  "federation-gm-single-site": {
    source: "NSX Federation Design Guide",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "Placing all Global Managers at a single site eliminates cross-site resilience.",
    compliance: [
      {
        framework: "HIPAA",
        section: "§ 164.308(a)(7)",
        url: m,
      },
      {
        framework: "NIST 800-53",
        section: "CP-10",
        url: r,
      },
      {
        framework: "SOC 2",
        section: "A1.2",
        url: t,
      },
      {
        framework: "SOC 2",
        section: "A1.3",
        url: t,
      },
    ],
  },
  "federation-gm-resources": {
    source: "NSX Federation Design Guide",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale:
      "Global Manager appliances have specific CPU/RAM requirements that must be factored into cluster sizing.",
    compliance: [
      {
        framework: "SOC 2",
        section: "A1.1",
        url: t,
      },
    ],
  },
  "dep-stretched-vsan-requires-witness": {
    source: "vSAN Stretched Cluster Guide",
    sourceUrl: "https://knowledge.broadcom.com/external/article/318980",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "A witness host arbitrates split-brain scenarios in stretched vSAN clusters.",
    compliance: [
      {
        framework: "HIPAA",
        section: "§ 164.308(a)(7)",
        url: m,
      },
      {
        framework: "NIST 800-53",
        section: "CP-10",
        url: r,
      },
      {
        framework: "SOC 2",
        section: "A1.2",
        url: t,
      },
    ],
  },
  "dep-nsx-federation-requires-edge": {
    source: "NSX Federation Design Guide",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "Federation uses edge infrastructure for inter-site data-plane connectivity.",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "SC-7",
        url: r,
      },
      {
        framework: "NIST 800-53",
        section: "CP-10",
        url: r,
      },
    ],
  },
  "dep-dfw-requires-security-groups": {
    source: "NSX Micro-Segmentation Guide",
    sourceUrl: "https://docs.vmware.com/en/VMware-NSX/index.html",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "DFW rules without security groups match all traffic, defeating zero-trust micro-segmentation.",
    compliance: [
      {
        framework: "PCI-DSS 4.0.1",
        section: "Req 1.3.2",
        url: d,
      },
      {
        framework: "HIPAA",
        section: "§ 164.312(e)(1)",
        url: m,
      },
      {
        framework: "NIST 800-53",
        section: "SC-7",
        url: r,
      },
      {
        framework: "NIST 800-53",
        section: "AC-4",
        url: r,
      },
      {
        framework: "SOC 2",
        section: "CC6.1",
        url: t,
      },
      {
        framework: "SOC 2",
        section: "CC6.6",
        url: t,
      },
    ],
  },
  "dep-avi-lb-requires-nsx-edge": {
    source: "NSX ALB (Avi) Deployment Guide",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "Avi service engines are deployed on NSX edge nodes and require edge cluster infrastructure.",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "SC-7",
        url: r,
      },
    ],
  },
  "stretched-vsan-native": {
    source: "vSAN Stretched Cluster Guide",
    sourceUrl: "https://knowledge.broadcom.com/external/article/318980",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale:
      "vSAN natively supports metro/stretched cluster; external storage vendor metro configuration is only needed for NFS/FC.",
  },
  "stretched-preferred-min-hosts": {
    source: "VCF 9.0 Configuration Maximums",
    sourceUrl: "https://knowledge.broadcom.com/external/article/318980",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "Each site in a stretched cluster requires a minimum of 3 hosts for vSAN fault tolerance.",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "CP-10",
        url: r,
      },
      {
        framework: "SOC 2",
        section: "A1.2",
        url: t,
      },
    ],
  },
  "stretched-secondary-min-hosts": {
    source: "VCF 9.0 Configuration Maximums",
    sourceUrl: "https://knowledge.broadcom.com/external/article/318980",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "The secondary site must also have at least 3 hosts to maintain vSAN availability during site failure.",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "CP-10",
        url: r,
      },
      {
        framework: "SOC 2",
        section: "A1.2",
        url: t,
      },
    ],
  },
  "stretched-min-total-hosts": {
    source: "VCF 9.0 Configuration Maximums",
    sourceUrl: "https://knowledge.broadcom.com/external/article/318980",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "Stretched clusters require a combined minimum of 6 management domain hosts (3 per site).",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "CP-10",
        url: r,
      },
      {
        framework: "SOC 2",
        section: "A1.2",
        url: t,
      },
    ],
  },
  "stretched-vendor-support": {
    source: "VCF 9.0 Architecture Guide",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "NFS/FC storage in stretched configurations requires vendor certification for metro replication.",
  },
  "stretched-wd": {
    source: "VCF 9.0 Architecture Guide",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "Per-workload-domain stretched vSAN must align with the enterprise stretched cluster configuration.",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "CP-10",
        url: r,
      },
    ],
  },
  "fd-az-max-data-azs": {
    source: "VCF 9.0 Architecture Guide",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "Stretched clusters support a maximum of 2 data availability zones (preferred + secondary).",
  },
  "fd-az-derived-count-mismatch": {
    source: "VCF 9.0 Architecture Guide",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "The configured AZ count should match the actual number of distinct sites derived from host placement.",
  },
  "fd-empty-names-stretched": {
    source: "VCF 9.0 Architecture Guide",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "Availability zone names are required for stretched cluster site mapping.",
  },
  "fd-rack-overlap": {
    source: "VCF 9.0 Architecture Guide",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "Rack IDs must be unique across fault domains to ensure proper failure domain isolation.",
  },
  "hcl-ram-mgmt": {
    source: "VCF Hardware Compatibility List",
    sourceUrl: "https://knowledge.broadcom.com/external/article/318980",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "Management domain hosts must meet the minimum RAM requirement for SDDC Manager and vCenter VMs.",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "CM-6",
        url: r,
      },
      {
        framework: "SOC 2",
        section: "A1.1",
        url: t,
      },
    ],
  },
  "hcl-cores-mgmt": {
    source: "VCF Hardware Compatibility List",
    sourceUrl: "https://knowledge.broadcom.com/external/article/318980",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "Management domain hosts must meet the minimum CPU core count for management workloads.",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "CM-6",
        url: r,
      },
      {
        framework: "SOC 2",
        section: "A1.1",
        url: t,
      },
    ],
  },
  "hcl-nic-mgmt": {
    source: "VCF Hardware Compatibility List",
    sourceUrl: "https://knowledge.broadcom.com/external/article/318980",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "Management domain NICs must meet the minimum speed requirement for VCF networking.",
    compliance: [
      {
        framework: "PCI-DSS 4.0.1",
        section: "Req 1.2.5",
        url: d,
      },
      {
        framework: "NIST 800-53",
        section: "SC-7",
        url: r,
      },
      {
        framework: "SOC 2",
        section: "CC6.7",
        url: t,
      },
    ],
  },
  "hcl-nic-recommended-mgmt": {
    source: "VCF Hardware Compatibility List",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "Higher NIC speeds are recommended for management domain performance and vSAN ESA support.",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "SC-7",
        url: r,
      },
    ],
  },
  "hcl-vsan-esa-nic-mgmt": {
    source: "vSAN ESA Requirements",
    sourceUrl: "https://knowledge.broadcom.com/external/article/318980",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "vSAN ESA requires minimum 25 Gbps NIC speed for its high-performance single-tier architecture.",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "SC-7",
        url: r,
      },
    ],
  },
  "hcl-storage-esa-nvme-mgmt": {
    source: "vSAN ESA Requirements",
    sourceUrl: "https://knowledge.broadcom.com/external/article/318980",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "vSAN ESA requires NVMe storage devices. SATA/SAS SSDs are not supported in ESA mode.",
  },
  "hcl-storage-osa-cache-mgmt": {
    source: "vSAN OSA Requirements",
    sourceUrl: "https://knowledge.broadcom.com/external/article/318980",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "vSAN OSA requires dedicated cache-tier devices (flash) in each disk group.",
  },
  "hcl-storage-osa-capacity-mgmt": {
    source: "vSAN OSA Requirements",
    sourceUrl: "https://knowledge.broadcom.com/external/article/318980",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "vSAN OSA requires capacity-tier devices in each disk group for data storage.",
  },
  "hcl-ram-wd": {
    source: "VCF Hardware Compatibility List",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "Workload domain hosts must meet minimum RAM requirements per VCF HCL.",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "CM-6",
        url: r,
      },
      {
        framework: "SOC 2",
        section: "A1.1",
        url: t,
      },
    ],
  },
  "hcl-cores-wd": {
    source: "VCF Hardware Compatibility List",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "Workload domain hosts must meet minimum CPU core count per VCF HCL.",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "CM-6",
        url: r,
      },
      {
        framework: "SOC 2",
        section: "A1.1",
        url: t,
      },
    ],
  },
  "hcl-nic-wd": {
    source: "VCF Hardware Compatibility List",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "Workload domain NICs must meet the minimum speed requirement.",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "SC-7",
        url: r,
      },
      {
        framework: "SOC 2",
        section: "CC6.7",
        url: t,
      },
    ],
  },
  "hcl-vsan-esa-nic-wd": {
    source: "vSAN ESA Requirements",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "Workload domain vSAN ESA clusters require minimum 25 Gbps NIC speed.",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "SC-7",
        url: r,
      },
    ],
  },
  "hcl-storage-esa-nvme-wd": {
    source: "vSAN ESA Requirements",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "Workload domain vSAN ESA clusters require NVMe storage devices.",
  },
  "hcl-storage-osa-cache-wd": {
    source: "vSAN OSA Requirements",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "Workload domain vSAN OSA disk groups require a cache-tier device.",
  },
  "hcl-storage-osa-capacity-wd": {
    source: "vSAN OSA Requirements",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "Workload domain vSAN OSA disk groups require capacity-tier devices.",
  },
  "migration-cpu-deprecated": {
    source: "VCF Hardware Compatibility List",
    sourceUrl: "https://knowledge.broadcom.com/external/article/318980",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale:
      "The detected CPU generation is approaching end-of-support — plan a hardware refresh before the deadline.",
  },
  "migration-cpu-unsupported": {
    source: "VCF Hardware Compatibility List",
    sourceUrl: "https://knowledge.broadcom.com/external/article/318980",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "The detected CPU generation is not on the VCF HCL — a hardware refresh is required before deployment.",
  },
  "migration-eligibility-blockers": {
    source: "VCF Migration Assessment Guide",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "One or more hardware/software requirements are not met for VCF migration.",
  },
  "migration-no-vsan": {
    source: "VCF 9.0 Deployment Guide",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale:
      "Imported environment uses external storage — verify it is VCF-certified for NFS or FC principal storage.",
  },
  "migration-no-vds": {
    source: "VCF 9.0 Deployment Guide",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "VCF requires vSphere Distributed Switch (VDS); environments using Standard Switch need migration.",
  },
  "migration-source-info": {
    source: "VCF Deployment Planner Internal",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "Informational record of the import source file and cluster used to seed this design.",
  },
  "posture-import-lifecycle": {
    source: "VCF 9.1 — Import an Existing vCenter to Create a Workload Domain",
    sourceUrl:
      "https://techdocs.broadcom.com/us/en/vmware-cis/vcf/vcf-9-0-and-later/9-1/building-your-private-cloud-infrastructure/working-with-workload-domains/import-an-existing-vcenter-to-create-a-workload-domain.html",
    vcfVersions: ["9.1"],
    rationale:
      "Imported clusters keep a native-vCenter lifecycle: adding hosts outside the vSphere Client is unavailable, so plan host add/remove around the existing vCenter.",
  },
  "posture-import-prereqs": {
    source: "VCF 9.1 — Import an Existing vCenter to Create a Workload Domain",
    sourceUrl:
      "https://techdocs.broadcom.com/us/en/vmware-cis/vcf/vcf-9-0-and-later/9-1/building-your-private-cloud-infrastructure/working-with-workload-domains/import-an-existing-vcenter-to-create-a-workload-domain.html",
    vcfVersions: ["9.1"],
    rationale:
      "SSH on the existing vCenter, FQDN-named ESX hosts, and whole-vCenter import (no subset) are checked before an import can proceed.",
  },
  "posture-imported-cluster": {
    source: "VCF 9.1 — Import an Existing vCenter to Create a Workload Domain",
    sourceUrl:
      "https://techdocs.broadcom.com/us/en/vmware-cis/vcf/vcf-9-0-and-later/9-1/building-your-private-cloud-infrastructure/working-with-workload-domains/import-an-existing-vcenter-to-create-a-workload-domain.html",
    vcfVersions: ["9.1"],
    rationale:
      "Clusters marked as imported keep a native-vCenter host lifecycle; the origin flag is user-asserted design intent, not a validated import readiness check.",
  },
  "upgrade-nsx-finalize-order": {
    source: "Broadcom VCF 9.1 upgrade demo walkthroughs (5.2→9.1 and 9.0.2→9.1)",
    sourceUrl: "https://youtu.be/p6AHbB8p0yY",
    vcfVersions: ["9.1"],
    rationale:
      "The auto-generated 5-step management-domain plan stages NSX in two parts; the NSX edges + finalize step must run only after every ESX host across every cluster is upgraded.",
  },
  "upgrade-vcfms-preallocate": {
    source: "Broadcom VCF 9.1 upgrade demo walkthroughs (5.2→9.1 and 9.0.2→9.1)",
    sourceUrl: "https://youtu.be/p6AHbB8p0yY",
    vcfVersions: ["9.1"],
    rationale: `The ~3 h VCFMS deploy collects a 12–30 address IP range, four FQDNs (services runtime, fleet components, instance components, identity broker), and a separate License Server FQDN — pre-allocate them before the change window. The management-domain VM count is not fixed: it follows the chosen VCFMS deployment model, so size the domain from the model rather than from a single figure. Keep at least 3 addresses of that range free after deployment: the VCF Inspector fling (1.300, Aug 2026) fails its pre-upgrade readiness check "Sufficient IPs for rolling upgrade (minimum 3 required)" when fewer remain, and Broadcom's planning table reserves the 13th–30th addresses for new components, scale-out and future runtime nodes.`,
  },
  "vcfms-fqdn-uppercase": {
    source:
      'Broadcom TechDocs — VCF 9.1 Planning and Preparation, "First VCF Instance FQDNs and IP addresses" (footnote *); KB 443464 "Correcting or changing FQDNs for VCF 9.1 Management services"',
    sourceUrl:
      "https://techdocs.broadcom.com/us/en/vmware-cis/vcf/vcf-9-0-and-later/9-1/planning-and-preparation/vcf-components-fqdns-and-ip-addresses/first-vcf-instance-fqdns-and-ip-addresses.html",
    vcfVersions: ["9.1"],
    rationale:
      "The VCF services runtime, fleet components, instance components, identity broker and VCF Automation FQDNs must be lowercase, and they cannot be renamed once VCF Management Services is deployed — a capital letter typed at design time becomes a redeploy. The VCF Inspector fling runs the same check as a pre-upgrade readiness rule.",
  },
  "upgrade-backup-precheck": {
    source: "Broadcom VCF 9.1 upgrade demo walkthroughs (5.2→9.1 and 9.0.2→9.1)",
    sourceUrl: "https://youtu.be/8NIrQFx04xw",
    vcfVersions: ["9.1"],
    rationale:
      "Component-level pre-checks fail without vCenter/NSX backup configuration; the demo pre-check errors were exactly this. Target-version and upgrade-readiness pre-checks run at the domain level.",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "CP-10",
        url: r,
      },
      {
        framework: "SOC 2",
        section: "A1.2",
        url: t,
      },
    ],
  },
  "vcfms-deployment-model-unset": {
    source: "Broadcom TechDocs — VCF Management Services Models (VCF 9.1)",
    sourceUrl: P,
    vcfVersions: ["9.1"],
    rationale:
      'The two documented models differ in control plane node count ("Single control plane node" vs "Three control plane nodes") and in worker sizing ("Worker node specification and count depend on the chosen deployment size"), so an unchosen model leaves the management-domain VCFMS footprint unsized for the upgrade change window. Info, never warning or error — an unmade decision must not block a design, and the selector that clears it is Enterprise-gated while this rule is not, so it must not weigh as a defect against a design whose owner has no control to act on it.',
    compliance: [
      {
        framework: "NIST 800-53",
        section: "CP-10",
        url: r,
      },
      {
        framework: "SOC 2",
        section: "A1.2",
        url: t,
      },
    ],
  },
  "vcfms-simple-not-production": {
    source: "Broadcom TechDocs — VCF Management Services Models (VCF 9.1)",
    sourceUrl: P,
    vcfVersions: ["9.1"],
    rationale:
      'The Simple model is documented as a "smaller footprint for testing and proof of concept deployments", and "loss of the single control plane node would require redeploying the cluster and restoring from backup" — so it is flagged on any non-lab design that selects it.',
    compliance: [
      {
        framework: "NIST 800-53",
        section: "CP-10",
        url: r,
      },
      {
        framework: "SOC 2",
        section: "A1.2",
        url: t,
      },
    ],
  },
  "upgrade-cloud-proxy-5x": {
    source: "Broadcom VCF 9.1 upgrade demo walkthrough (5.2→9.1)",
    sourceUrl: "https://youtu.be/8NIrQFx04xw",
    vcfVersions: ["9.1"],
    rationale:
      "A cloud proxy is required per VCF instance in 9.1; VCF 5.x environments have none, so a 5.x→9.1 move is a migration (new deploy + cloud-proxy per instance + workload migration), not an in-place upgrade.",
  },
  "upgrade-fleet-consolidation-order": {
    source:
      'williamlam.com (Jul 2026), "VCF 9.1 - VCF Instance Fleet Consolidation & Relocation" — practitioner-sourced',
    sourceUrl: "https://williamlam.com/2026/07/vcf-9-1-vcf-instance-fleet-consolidation-relocation.html",
    vcfVersions: ["9.1"],
    rationale:
      "There is currently no supported method to relocate a VCF 9.1 instance between fleets after upgrade (Day-N relocation is under product-management evaluation only), so on a multi-instance upgrade design every instance must be consolidated into the target VCF Operations before the change window — with a cloud proxy deployed per consolidated instance and no historical-metrics migration.",
  },
  "upgrade-back-in-time-check": {
    source:
      'williamlam.com (Jul 2026), "VCF 9.1 - vSphere Back-in-Time Support for Upgrade, Converge and Import" — practitioner-sourced',
    sourceUrl:
      "https://williamlam.com/2026/07/vcf-9-1-vsphere-back-in-time-support-for-upgrade-converge-and-import.html",
    vcfVersions: ["9.1"],
    rationale:
      'Source builds released after the 9.1.0 BOM ("back-in-time" — at post time vSphere 8.0U3j–3k and VCF 5.2.4) cannot run the Upgrade or Converge workflows against 9.1.0 until a future 9.1.x patch; Import is unaffected. The design records only the source version family, not the build, so the plan carries a check-the-build reminder.',
  },
  "licensing-core-minimum": {
    source: "Broadcom KB 313548 — Counting Cores for VMware Cloud Foundation and vSphere Foundation and TiBs for vSAN",
    sourceUrl: "https://knowledge.broadcom.com/external/article/313548/counting-cores-for-vmware-cloud-foundati.html",
    vcfVersions: ["9.1"],
    rationale:
      "VCF is licensed per physical core with a minimum of 16 cores per CPU — a CPU with fewer than 16 cores is still licensed at 16, so low-core CPUs inflate the licence count without adding capacity.",
  },
  "stretched-91-equal-site-hosts": {
    source: "VCF 9.1 — Stretching vSAN Clusters in VMware Cloud Foundation",
    sourceUrl:
      "https://techdocs.broadcom.com/us/en/vmware-cis/vcf/vcf-9-0-and-later/9-1/building-your-private-cloud-infrastructure/stretching-clusters.html",
    vcfVersions: ["9.1"],
    rationale:
      "Both availability zones must contain an equal number of hosts to ensure failover in case any of the availability zones goes down.",
  },
  "stretched-91-mgmt-cluster-first": {
    source: "VCF 9.1 — Stretching vSAN Clusters in VMware Cloud Foundation",
    sourceUrl:
      "https://techdocs.broadcom.com/us/en/vmware-cis/vcf/vcf-9-0-and-later/9-1/building-your-private-cloud-infrastructure/stretching-clusters.html",
    vcfVersions: ["9.1"],
    rationale:
      "The default management domain vSphere cluster must be stretched before a workload domain cluster can be stretched.",
  },
  "stretched-91-min-site-hosts": {
    source: "VCF 9.1 — Stretching vSAN Clusters in VMware Cloud Foundation",
    sourceUrl:
      "https://techdocs.broadcom.com/us/en/vmware-cis/vcf/vcf-9-0-and-later/9-1/building-your-private-cloud-infrastructure/stretching-clusters.html",
    vcfVersions: ["9.1"],
    rationale:
      "Both availability zones must contain an equal number of hosts, and each zone is an independent vSAN fault domain, so the per-cluster host minimum applies per zone: 3 hosts for FTT=1 / RAID-1 (2×FTT+1) and 6 hosts for FTT=2 / RAID-6 (erasure coding).",
  },
  "stretched-91-witness-esx-version": {
    source: "VCF 9.1 — Deploy and Configure vSAN Witness Host",
    sourceUrl:
      "https://techdocs.broadcom.com/us/en/vmware-cis/vcf/vcf-9-0-and-later/9-1/building-your-private-cloud-infrastructure/stretching-clusters/deploy-vsan-witness-host.html",
    vcfVersions: ["9.1"],
    rationale:
      "The witness appliance must run the same version of ESX as the ESX hosts in the stretched cluster; vSAN ESA clusters require a vSAN ESA witness appliance and OSA clusters an OSA appliance.",
  },
  "dr-91-replication-target-esa": {
    source: "VCF — Protection and Recovery 9.1 Release Notes",
    sourceUrl:
      "https://techdocs.broadcom.com/us/en/vmware-cis/vcf/protection-and-recovery/9-1/release-notes/protection-and-recovery-91-release-notes.html",
    vcfVersions: ["9.1"],
    rationale:
      "VCF 9.1 extends vSAN Replication to workloads on any source storage when the replication target is vSAN ESA.",
  },
  "dr-91-recovery-site-unnamed": {
    source: "VMware Live Cyber Recovery — DR, DR Test, and IRE Network Configurations",
    sourceUrl:
      "https://techdocs.broadcom.com/us/en/vmware-cis/live-recovery/live-cyber-recovery/saas/configuring-the-ransomware-recovery-isolated-recovery-environment/dr-dr-test-and-ire-network-configurations.html",
    vcfVersions: ["9.1"],
    rationale:
      "A recovery site needs its own network configuration (segments, VLANs, routing, firewalls, IP addressing) mapped from the protected site before failover can succeed.",
  },
  "dr-91-rpo-below-min": {
    source: "VCF — Protection and Recovery 9.1 Release Notes",
    sourceUrl:
      "https://techdocs.broadcom.com/us/en/vmware-cis/vcf/protection-and-recovery/9-1/release-notes/protection-and-recovery-91-release-notes.html",
    vcfVersions: ["9.1"],
    rationale:
      "Standard vSphere Replication minimum RPO is 5 minutes; a lower RPO needs Enhanced vSphere Replication with VMware Live Recovery.",
  },
  "dr-91-vlsr-licensing": {
    source: "VMware Live Recovery — VCF Protection and Recovery",
    sourceUrl:
      "https://techdocs.broadcom.com/us/en/vmware-cis/vcf/protection-and-recovery/9-1/release-notes/protection-and-recovery-91-release-notes.html",
    vcfVersions: ["9.1"],
    rationale:
      "VMware Live Site Recovery (formerly SRM) orchestration is licensed through the VMware Live Recovery add-on.",
  },
  "dr-91-no-protection-group": {
    source: "VMware Validated Solution — Site Protection and Disaster Recovery for VCF",
    sourceUrl:
      "https://techdocs.broadcom.com/us/en/vmware-cis/vcf/vvs/9-X/site-protection-and-disaster-recovery-for-vmware-cloud-foundation/detailed-design-for-site-protection-and-disaster-recovery/recovery-plan-for-site-recovery-manager-and-vsphere-replication.html",
    vcfVersions: ["9.1"],
    rationale:
      "A protection group is the unit of replication and failover; recovery plans recover the virtual machines in their protection groups, so site protection with no protection group has nothing to recover.",
  },
  "dr-91-group-rpo-below-min": {
    source: "VCF — Protection and Recovery 9.1 Release Notes",
    sourceUrl:
      "https://techdocs.broadcom.com/us/en/vmware-cis/vcf/protection-and-recovery/9-1/release-notes/protection-and-recovery-91-release-notes.html",
    vcfVersions: ["9.1"],
    rationale:
      "Standard vSphere Replication minimum RPO is 5 minutes; a protection group configured below that needs Enhanced vSphere Replication with VMware Live Recovery.",
  },
  "dr-91-plan-no-groups": {
    source: "VMware Validated Solution — Site Protection and Disaster Recovery for VCF",
    sourceUrl:
      "https://techdocs.broadcom.com/us/en/vmware-cis/vcf/vvs/9-X/site-protection-and-disaster-recovery-for-vmware-cloud-foundation/detailed-design-for-site-protection-and-disaster-recovery/recovery-plan-for-site-recovery-manager-and-vsphere-replication.html",
    vcfVersions: ["9.1"],
    rationale:
      "A recovery plan is the automated runbook that orchestrates failover of the virtual machines in its protection groups; a plan referencing no protection group recovers nothing.",
  },
  "dr-91-plan-rto-unset": {
    source: "VMware Validated Solution — Site Protection and Disaster Recovery for VCF",
    sourceUrl:
      "https://techdocs.broadcom.com/us/en/vmware-cis/vcf/vvs/9-X/site-protection-and-disaster-recovery-for-vmware-cloud-foundation/detailed-design-for-site-protection-and-disaster-recovery/recovery-plan-for-site-recovery-manager-and-vsphere-replication.html",
    vcfVersions: ["9.1"],
    rationale:
      "The recovery time objective bounds how long a recovery plan may take to fail over; the VVS reference design targets an RTO of 4 hours or less for management applications.",
  },
  "dr-91-ire-no-clean-room-network": {
    source: "VMware Cloud Foundation — IRE Design for On-Premises Ransomware Recovery",
    sourceUrl:
      "https://techdocs.broadcom.com/us/en/vmware-cis/vcf/vvs/9-X/on-prem-ransomware-recovery-for-vmware-cloud-foundation/detailed-design-for-site-protection-and-disaster-recovery/ire-design(1).html",
    vcfVersions: ["9.1"],
    rationale:
      "The on-prem VCF IRE design configures a Tier-1 gateway and IRE network segment in the NSX of the isolated workload domain, plus a DHCP service for that segment — the isolated recovery network the clean room runs on.",
  },
  "dr-91-ire-storage-not-esa": {
    source: "VMware Cloud Foundation — IRE Design for On-Premises Ransomware Recovery",
    sourceUrl:
      "https://techdocs.broadcom.com/us/en/vmware-cis/vcf/vvs/9-X/on-prem-ransomware-recovery-for-vmware-cloud-foundation/detailed-design-for-site-protection-and-disaster-recovery/ire-design(1).html",
    vcfVersions: ["9.1"],
    rationale:
      "The on-prem VCF IRE design is built on a vSAN Express Storage Architecture (ESA) storage cluster to hold the replicated virtual machines.",
  },
  "dr-91-ire-no-nsx-isolation": {
    source: "VMware Cloud Foundation — IRE Design for On-Premises Ransomware Recovery",
    sourceUrl:
      "https://techdocs.broadcom.com/us/en/vmware-cis/vcf/vvs/9-X/on-prem-ransomware-recovery-for-vmware-cloud-foundation/detailed-design-for-site-protection-and-disaster-recovery/ire-design(1).html",
    vcfVersions: ["9.1"],
    rationale: "Network isolation of the recovered workloads in the on-prem VCF IRE leverages VMware vDefend Firewall.",
  },
  "dr-91-ire-needs-replication": {
    source: "VMware Cloud Foundation — IRE Design for On-Premises Ransomware Recovery",
    sourceUrl:
      "https://techdocs.broadcom.com/us/en/vmware-cis/vcf/vvs/9-X/on-prem-ransomware-recovery-for-vmware-cloud-foundation/detailed-design-for-site-protection-and-disaster-recovery/ire-design(1).html",
    vcfVersions: ["9.1"],
    rationale:
      "The IRE is built on a vSAN ESA cluster to hold the replicated virtual machines; vSphere Replication is what populates the clean room, so orchestration alone leaves nothing to recover into it.",
  },
  "dr-91-ire-airgap-edr-conflict": {
    source: "VMware Live Cyber Recovery — What is an IRE/Clean Room; IRE Design for On-Premises Ransomware Recovery",
    sourceUrl:
      "https://techdocs.broadcom.com/us/en/vmware-cis/live-recovery/live-cyber-recovery/saas/configuring-the-ransomware-recovery-isolated-recovery-environment/what-is-an-ire-clean-room.html",
    vcfVersions: ["9.1"],
    rationale:
      "The IRE is disconnected from the production data center yet permits controlled outbound to an Endpoint Detection and Response (EDR) portal for behavioural analysis; a fully air-gapped posture removes that outbound path, so the two settings trade off.",
  },
  "dr-91-net-no-recovery-mapping": {
    source: "VMware Live Cyber Recovery — DR, DR Test, and IRE Network Configurations",
    sourceUrl:
      "https://techdocs.broadcom.com/us/en/vmware-cis/live-recovery/live-cyber-recovery/saas/configuring-the-ransomware-recovery-isolated-recovery-environment/dr-dr-test-and-ire-network-configurations.html",
    vcfVersions: ["9.1"],
    rationale:
      "Recovery-site network configuration spans network segments and VLANs, plus IP addressing schemes with possible IP remapping; failed-over workloads attach to recovery-site networks mapped from the protected site.",
  },
  "dr-91-net-unmapped": {
    source: "VMware Live Cyber Recovery — DR, DR Test, and IRE Network Configurations",
    sourceUrl:
      "https://techdocs.broadcom.com/us/en/vmware-cis/live-recovery/live-cyber-recovery/saas/configuring-the-ransomware-recovery-isolated-recovery-environment/dr-dr-test-and-ire-network-configurations.html",
    vcfVersions: ["9.1"],
    rationale:
      "Each protected-site network segment must map to a recovery-site segment (with its VLAN and IP addressing, re-IP where required) so failed-over workloads can attach at the recovery site.",
  },
  "dr-91-drtest-not-isolated": {
    source: "VMware Live Cyber Recovery — DR, DR Test, and IRE Network Configurations",
    sourceUrl:
      "https://techdocs.broadcom.com/us/en/vmware-cis/live-recovery/live-cyber-recovery/saas/configuring-the-ransomware-recovery-isolated-recovery-environment/dr-dr-test-and-ire-network-configurations.html",
    vcfVersions: ["9.1"],
    rationale:
      'A DR test typically runs in a "test bubble" that will not impact or interact with production site operations; the test network must be isolated for the test to be non-disruptive.',
  },
  "dr-91-drtest-no-network": {
    source: "VMware Validated Solution — Recovery Plan for Site Recovery Manager and vSphere Replication",
    sourceUrl:
      "https://techdocs.broadcom.com/us/en/vmware-cis/vcf/vvs/9-X/site-protection-and-disaster-recovery-for-vmware-cloud-foundation/detailed-design-for-site-protection-and-disaster-recovery/recovery-plan-for-site-recovery-manager-and-vsphere-replication.html",
    vcfVersions: ["9.1"],
    rationale:
      "When you create a recovery plan you must configure test network options; the recovery plans attach to an isolated test network during a non-disruptive DR test.",
  },
  "decision-gap": {
    source: "VCF Validated Design — HLD Template",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale: "Complete HLD coverage requires design decisions documented across all six architecture categories.",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "CM-6",
        url: r,
      },
      {
        framework: "SOC 2",
        section: "CC8.1",
        url: t,
      },
    ],
  },
  "backplane-speed-advisory": {
    source: "VMware VCF 9.0 Multi-Rack Networking Guide",
    sourceUrl: "https://docs.vmware.com/en/VMware-Cloud-Foundation/index.html",
    vcfVersions: ["9.0", "9.0.1", "9.0.2"],
    rationale:
      "100Gbps spine uplinks are best practice for multi-rack VCF deployments. Lower speeds (25G/40G) are functional but may become a bottleneck for east-west traffic under heavy workloads.",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "SC-7",
        url: r,
      },
    ],
  },
  "sddc-max-hosts-per-wld": {
    source: "VCF 9.1 Configuration Maximums",
    sourceUrl: "https://configmax.broadcom.com/guest?vmwareproduct=SDDC+Manager&release=9.1.0",
    vcfVersions: ["9.1"],
    rationale: "VCF 9.1 maximum of 2,500 ESXi hosts per VI workload domain (9.0 limit: 800).",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "CM-6",
        url: r,
      },
    ],
  },
  "sddc-max-vcenters-per-instance": {
    source: "VCF 9.1 Configuration Maximums",
    sourceUrl: "https://configmax.broadcom.com/guest?vmwareproduct=SDDC+Manager&release=9.1.0",
    vcfVersions: ["9.1"],
    rationale: "VCF 9.1 maximum of 40 vCenter Servers per VCF instance (9.0 limit: 25).",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "CM-6",
        url: r,
      },
    ],
  },
  "sddc-max-nsx-mgmt-clusters-per-instance": {
    source: "VCF 9.1 Configuration Maximums",
    sourceUrl: "https://configmax.broadcom.com/guest?vmwareproduct=SDDC+Manager&release=9.1.0",
    vcfVersions: ["9.1"],
    rationale: "VCF 9.1 maximum of 40 NSX-T management clusters per VCF instance (9.0 limit: 25).",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "CM-6",
        url: r,
      },
    ],
  },
  "nsx-shared-mgmt-compute-managers": {
    source: "VCF 9.1 NSX Configuration Maximums + VCF 9.1.0.0 Release Notes (What's New — NSX)",
    sourceUrl:
      "https://configmax.broadcom.com/guest?vmwareproduct=VMware%20Cloud%20Foundation&release=VMware%20Cloud%20Foundation%209.1&categories=NSX",
    vcfVersions: ["9.1"],
    rationale:
      "VCF 9.1 lets workload domains share the management NSX Manager. Each one adds its vCenter as a compute manager, and NSX caps compute managers per management cluster: Medium clustered 2, Medium single node 1, Large clustered 16, Large single node 8.",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "CM-6",
        url: r,
      },
    ],
  },
  "sddc-max-parallel-cluster-upgrades": {
    source: "VCF 9.1 Configuration Maximums",
    sourceUrl: "https://configmax.broadcom.com/guest?vmwareproduct=SDDC+Manager&release=9.1.0",
    vcfVersions: ["9.1"],
    rationale:
      "VCF 9.1 operational limit of 256 ESXi clusters upgraded in parallel; larger fleets batch the upgrade (no 9.0 predecessor).",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "CM-6",
        url: r,
      },
    ],
  },
  "vcenter-max-vcpus-per-vm": {
    source: "VCF 9.1 Configuration Maximums",
    sourceUrl: "https://configmax.broadcom.com/guest?vmwareproduct=vCenter&release=9.1.0",
    vcfVersions: ["9.1"],
    rationale: "VCF 9.1 Virtual SMP maximum of 960 virtual CPUs per virtual machine (9.0 limit: 768).",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "CM-6",
        url: r,
      },
    ],
  },
  "memtier-nvme-below-dram": {
    source: "vSphere Resource Management — Memory Tiering Considerations and Best Practices",
    sourceUrl: j,
    vcfVersions: ["9.0", "9.0.1", "9.0.2", "9.1"],
    rationale:
      'A tier smaller than DRAM is a supported configuration — tier size is set as tier_size_pct, whose documented range is 1 to 400 percent, and the worked example sets 50. The at-least-DRAM rule applies to the physical NVMe device ("NVMe sizes must be at least as large as the DRAM of the system"), which the design records no inventory for, so this is an advisory to confirm the device rather than a defect in the tier.',
    compliance: [
      {
        framework: "NIST 800-53",
        section: "CM-6",
        url: r,
      },
    ],
  },
  "memtier-ratio-out-of-range": {
    source: "vSphere Resource Management — Memory Tiering Configuration",
    sourceUrl: $,
    vcfVersions: ["9.0", "9.0.1", "9.0.2", "9.1"],
    rationale:
      'NVMe tiering is sized only as a percentage of DRAM, and the documented range is "a value between 1 and 400" for tier_size_pct — a DRAM:NVMe ratio of 0.01 to 4. A ratio outside that range has no corresponding setting on the host, so the effective memory reported for the design cannot be configured.',
    compliance: [
      {
        framework: "NIST 800-53",
        section: "CM-6",
        url: r,
      },
    ],
  },
  "memtier-tier-exceeds-max": {
    source: "vSphere Resource Management — Memory Tiering over NVMe",
    sourceUrl: K,
    vcfVersions: ["9.0", "9.0.1", "9.0.2", "9.1"],
    rationale:
      'Per docs the system "limits NVMe tiering capacity to the DRAM size at a 1:1 ratio, up to a maximum of 4 TB". How that ceiling interacts with a tier_size_pct above 100 is not documented, so a derived tier above 4 TB is reported as a warning to confirm against the platform rather than silently clamped.',
    compliance: [
      {
        framework: "NIST 800-53",
        section: "CM-6",
        url: r,
      },
    ],
  },
  "memtier-nvme-dedicated-devices": {
    source: "vSphere Resource Management — Memory Tiering Considerations and Best Practices",
    sourceUrl: j,
    vcfVersions: ["9.0", "9.0.1", "9.0.2", "9.1"],
    rationale:
      "Memory tiering needs locally attached NVMe devices dedicated to the tier — a physical NVMe drive must never be shared between memory tiering and vSAN. The design model records no per-device inventory for the tier, so this is an advisory to confirm the split rather than a detected overlap.",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "CM-6",
        url: r,
      },
    ],
  },
  "memtier-nvme-endurance": {
    source: "NVMe Memory Tiering Design and Sizing on VMware Cloud Foundation 9 (Part 1)",
    sourceUrl: R,
    vcfVersions: ["9.0", "9.0.1", "9.0.2", "9.1"],
    rationale:
      "Memory-tier devices are Mixed-Use Enterprise NVMe rated at 3 DWPD or higher (endurance class D, >=7300 TBW; performance class F or G) because the tier is written continuously.",
    compliance: [
      {
        framework: "NIST 800-53",
        section: "CM-6",
        url: r,
      },
    ],
  },
  "memtier-ratio-unvalidated": {
    source: "VCF 9.0 Memory Tiering Performance whitepaper",
    sourceUrl: _,
    vcfVersions: ["9.0", "9.0.1", "9.0.2", "9.1"],
    rationale:
      "1:1 is the default DRAM:NVMe ratio and the only ratio VMware tested in the performance whitepaper, so any other ratio carries no published performance data.",
  },
  "memtier-monster-vm": {
    source: "NVMe Memory Tiering Design and Sizing on VMware Cloud Foundation 9 (Part 1)",
    sourceUrl: R,
    vcfVersions: ["9.0", "9.0.1", "9.0.2", "9.1"],
    rationale:
      "Monster VMs — larger than 32 vCPUs and 512 GB DRAM — are not a documented fit for memory tiering. Both thresholds must be exceeded for a profile to qualify.",
  },
};
function Q(o) {
  if (x[o]) {
    return x[o];
  }
  let a = o;
  while (a.includes("-")) {
    a = a.substring(0, a.lastIndexOf("-"));
    if (x[a]) {
      return x[a];
    }
  }
}
function Y({ version: o, title: a }) {
  if (O(o)) {
    return (
      <span
        className="inline-flex items-center gap-1 px-1.5 py-0.5 rounded-sm border text-xs font-medium bg-blueprint-cyan/15 text-blueprint-cyan border-blueprint-cyan/30 bp-mono"
        title={a ?? "Validated against VCF 9.1 configuration maximums and defaults."}
      >
        <G size={10} />
        VCF 9.1
      </span>
    );
  } else {
    return null;
  }
}
const J = {
  error: {
    icon: S,
    color: "text-red-400",
    bgColor: "bg-red-500/20 border-red-500/30",
    label: "Error",
  },
  warning: {
    icon: V,
    color: "text-blueprint-amber",
    bgColor: "bg-blueprint-amber/20 border-blueprint-amber/30",
    label: "Warning",
  },
  info: {
    icon: U,
    color: "text-blueprint-cyan",
    bgColor: "bg-blueprint-cyan/20 border-blueprint-cyan/30",
    label: "Info",
  },
};
function se() {
  const o = C((s) => s.validation);
  const a = C((s) => s.design.version);
  const n = C((s) => s.design.migrationSource);
  const u = C((s) => s.forceRecalculate);
  const f = O(a) ? "VCF 9.1" : "VCF 9.0";
  const [c, h] = N.useState(false);
  const [i, v] = N.useState(false);
  const E = N.useCallback(() => {
    h(true);
    setTimeout(() => {
      u();
      h(false);
    }, 500);
  }, [u]);
  const p = o.filter((s) => s.severity === "error");
  const g = o.filter((s) => s.severity === "warning");
  const w = o.filter((s) => s.severity === "info");
  const b = o.length === 0;
  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-2">
        <h1 className="text-3xl font-bold text-blueprint-white">Validation Report</h1>
        <button
          onClick={E}
          disabled={c}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg font-medium transition-all ${c ? "bg-blueprint-cyan/20 text-blueprint-cyan cursor-wait" : "bg-blueprint-cyan/10 text-blueprint-cyan hover:bg-blueprint-cyan/20 border border-blueprint-cyan/30"}`}
        >
          <_Component size={18} className={c ? "animate-spin" : ""} />
          {c ? "Scanning..." : "Rescan"}
        </button>
      </div>
      <p className="text-blueprint-text-dim mb-8 bp-mono text-sm">
        Configuration checked against {f} limits and best practices
      </p>
      <div className="grid grid-cols-4 gap-4 mb-8">
        <div
          className={`rounded-xl p-6 border ${b ? "bg-green-500/20 border-green-500/30" : p.length > 0 ? "bg-red-500/20 border-red-500/30" : "bg-blueprint-amber/20 border-blueprint-amber/30"}`}
        >
          <div className="flex items-center gap-3">
            {b ? (
              <_Component2 className="text-green-400" size={32} />
            ) : p.length > 0 ? (
              <S className="text-red-400" size={32} />
            ) : (
              <V className="text-blueprint-amber" size={32} />
            )}
            <div>
              <p className="text-sm text-blueprint-text-dim">Status</p>
              <p className="text-lg font-semibold text-blueprint-white">
                {b ? "Valid" : p.length > 0 ? "Invalid" : "Warnings"}
              </p>
            </div>
          </div>
        </div>
        <div className="bp-card p-6">
          <p className="text-sm text-blueprint-text-dim">Errors</p>
          <p className="text-2xl font-bold text-red-400">{p.length}</p>
        </div>
        <div className="bp-card p-6">
          <p className="text-sm text-blueprint-text-dim">Warnings</p>
          <p className="text-2xl font-bold text-blueprint-amber">{g.length}</p>
        </div>
        <div className="bp-card p-6">
          <p className="text-sm text-blueprint-text-dim">Info</p>
          <p className="text-2xl font-bold text-blueprint-cyan">{w.length}</p>
        </div>
      </div>
      {b ? (
        <div className="bg-green-500/20 rounded-xl border border-green-500/30 p-8 text-center">
          <_Component2 className="mx-auto text-green-400 mb-4" size={48} />
          <h2 className="text-xl font-semibold text-green-300 mb-2">Design is Valid</h2>
          <p className="text-green-400">Your configuration meets all {f} requirements and limits.</p>
        </div>
      ) : (
        <div className="space-y-4">
          {p.length > 0 && (
            <div className="bp-card overflow-hidden">
              <div className="px-6 py-4 bg-red-500/20 border-b border-red-500/30">
                <h2 className="font-semibold text-red-300 flex items-center gap-2">
                  <S size={20} />
                  Errors ({p.length})
                </h2>
              </div>
              <div className="divide-y divide-blueprint-border/50">
                {p.map((s) => (
                  <div
                    style={{
                      contentVisibility: "auto",
                      containIntrinsicSize: "auto 80px",
                    }}
                    key={s.id}
                  >
                    <_Component3 result={s} version={a} onMigrationClick={() => v(true)} />
                  </div>
                ))}
              </div>
            </div>
          )}
          {g.length > 0 && (
            <div className="bp-card overflow-hidden">
              <div className="px-6 py-4 bg-blueprint-amber/20 border-b border-blueprint-amber/30">
                <h2 className="font-semibold text-blueprint-amber flex items-center gap-2">
                  <V size={20} />
                  Warnings ({g.length})
                </h2>
              </div>
              <div className="divide-y divide-blueprint-border/50">
                {g.map((s) => (
                  <div
                    style={{
                      contentVisibility: "auto",
                      containIntrinsicSize: "auto 80px",
                    }}
                    key={s.id}
                  >
                    <_Component3 result={s} version={a} onMigrationClick={() => v(true)} />
                  </div>
                ))}
              </div>
            </div>
          )}
          {w.length > 0 && (
            <div className="bp-card overflow-hidden">
              <div className="px-6 py-4 bg-blueprint-cyan/20 border-b border-blueprint-cyan/30">
                <h2 className="font-semibold text-blueprint-cyan flex items-center gap-2">
                  <U size={20} />
                  Information ({w.length})
                </h2>
              </div>
              <div className="divide-y divide-blueprint-border/50">
                {w.map((s) => (
                  <div
                    style={{
                      contentVisibility: "auto",
                      containIntrinsicSize: "auto 80px",
                    }}
                    key={s.id}
                  >
                    <_Component3 result={s} version={a} onMigrationClick={() => v(true)} />
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
      {i && n && <Z source={n} onClose={() => v(false)} />}
    </div>
  );
}
function Z({ source: o, onClose: a }) {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="absolute inset-0 bg-black/70" onClick={a} />
      <div className="relative bg-blueprint-bg-card border border-blueprint-border rounded-xl shadow-2xl w-full max-w-3xl max-h-[85vh] overflow-y-auto">
        <div className="sticky top-0 bg-blueprint-bg-card border-b border-blueprint-border px-6 py-4 flex items-center justify-between z-10">
          <div>
            <h2 className="text-xl font-bold text-blueprint-white">Migration Source Details</h2>
            <p className="text-sm text-blueprint-text-dim bp-mono mt-0.5">
              Imported from {o.sourceFileName || "unknown file"}
            </p>
          </div>
          <button
            onClick={a}
            className="p-2 hover:bg-blueprint-bg-hover rounded-lg transition-colors text-blueprint-text-dim hover:text-blueprint-white"
          >
            <_Component4 size={20} />
          </button>
        </div>
        <div className="p-6 space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bp-card p-4">
              <div className="flex items-center gap-2 mb-1">
                <M size={14} className="text-blueprint-cyan" />
                <span className="text-xs text-blueprint-text-dim">Hosts</span>
              </div>
              <p className="text-lg font-bold text-blueprint-white bp-mono">{o.detectedHostCount ?? "—"}</p>
            </div>
            <div className="bp-card p-4">
              <div className="flex items-center gap-2 mb-1">
                <T size={14} className="text-green-400" />
                <span className="text-xs text-blueprint-text-dim">Cores/Host</span>
              </div>
              <p className="text-lg font-bold text-blueprint-white bp-mono">{o.detectedCoresPerHost ?? "—"}</p>
            </div>
            <div className="bp-card p-4">
              <div className="flex items-center gap-2 mb-1">
                <X size={14} className="text-purple-400" />
                <span className="text-xs text-blueprint-text-dim">RAM/Host</span>
              </div>
              <p className="text-lg font-bold text-blueprint-white bp-mono">
                {o.detectedRamGB ? `${o.detectedRamGB} GB` : "—"}
              </p>
            </div>
            <div className="bp-card p-4">
              <div className="flex items-center gap-2 mb-1">
                <L size={14} className="text-blueprint-amber" />
                <span className="text-xs text-blueprint-text-dim">NIC Speed</span>
              </div>
              <p className="text-lg font-bold text-blueprint-white bp-mono">
                {o.detectedNicSpeedGbps ? `${o.detectedNicSpeedGbps} Gbps` : "—"}
              </p>
            </div>
          </div>
          <div className="bp-card overflow-hidden">
            <div className="px-4 py-3 bg-blueprint-bg-hover border-b border-blueprint-border">
              <h3 className="font-semibold text-blueprint-white flex items-center gap-2">
                <T size={16} className="text-blueprint-cyan" />
                Hardware Details
              </h3>
            </div>
            <div className="p-4 space-y-3">
              <_Component5
                label="Source Type"
                value={
                  o.sourceType === "rvtools"
                    ? "RVTools Export"
                    : o.sourceType === "vcf-planning-workbook"
                      ? "VCF Planning Workbook"
                      : "Manual"
                }
              />
              <_Component5 label="Cluster Name" value={o.originalClusterName} />
              <_Component5
                label="CPU Generation"
                value={o.cpuGeneration}
                badge={
                  o.cpuGenerationStatus === "supported"
                    ? {
                        text: "Supported",
                        color: "green",
                      }
                    : o.cpuGenerationStatus === "deprecated"
                      ? {
                          text: "Deprecated",
                          color: "amber",
                        }
                      : o.cpuGenerationStatus === "unsupported"
                        ? {
                            text: "Unsupported",
                            color: "red",
                          }
                        : undefined
                }
              />
              {o.cpuEndOfSupport && (
                <_Component5
                  label="CPU End of Support"
                  value={o.cpuEndOfSupport}
                  icon={<B size={14} className="text-blueprint-amber" />}
                />
              )}
              <_Component5 label="Storage Type" value={o.detectedStorageType} />
              <_Component5
                label="vSAN Detected"
                value={o.hasVsan === true ? "Yes" : o.hasVsan === false ? "No" : "—"}
              />
              <_Component5 label="VDS Detected" value={o.hasVds === true ? "Yes" : o.hasVds === false ? "No" : "—"} />
            </div>
          </div>
          <div className="bp-card overflow-hidden">
            <div className="px-4 py-3 bg-blueprint-bg-hover border-b border-blueprint-border">
              <h3 className="font-semibold text-blueprint-white flex items-center gap-2">
                <M size={16} className="text-green-400" />
                Detected Infrastructure
              </h3>
            </div>
            <div className="p-4 space-y-3">
              <_Component5
                label="NSX Managers"
                value={o.detectedNsxManagerCount !== undefined ? `${o.detectedNsxManagerCount} detected` : "—"}
              />
              <_Component5
                label="NSX Edges"
                value={o.detectedNsxEdgeCount !== undefined ? `${o.detectedNsxEdgeCount} detected` : "—"}
              />
              <_Component5
                label="Avi Service Engines"
                value={o.detectedAviSECount !== undefined ? `${o.detectedAviSECount} detected` : "—"}
              />
              <_Component5
                label="VCD Components"
                value={o.detectedVcdComponents === true ? "Detected" : o.detectedVcdComponents === false ? "None" : "—"}
              />
            </div>
          </div>
          <div className="bp-card overflow-hidden">
            <div className="px-4 py-3 bg-blueprint-bg-hover border-b border-blueprint-border">
              <h3 className="font-semibold text-blueprint-white flex items-center gap-2">
                <H size={16} className="text-blueprint-amber" />
                Migration Eligibility
              </h3>
            </div>
            <div className="p-4 space-y-3">
              <_Component5
                label="Management Domain Eligible"
                value={
                  o.eligibleForManagementDomain === true ? "Yes" : o.eligibleForManagementDomain === false ? "No" : "—"
                }
                badge={
                  o.eligibleForManagementDomain === true
                    ? {
                        text: "Eligible",
                        color: "green",
                      }
                    : o.eligibleForManagementDomain === false
                      ? {
                          text: "Not Eligible",
                          color: "red",
                        }
                      : undefined
                }
              />
              <_Component5
                label="Workload Domain Eligible"
                value={
                  o.eligibleForWorkloadDomain === true ? "Yes" : o.eligibleForWorkloadDomain === false ? "No" : "—"
                }
                badge={
                  o.eligibleForWorkloadDomain === true
                    ? {
                        text: "Eligible",
                        color: "green",
                      }
                    : o.eligibleForWorkloadDomain === false
                      ? {
                          text: "Not Eligible",
                          color: "red",
                        }
                      : undefined
                }
              />
              {o.eligibilityBlockers && o.eligibilityBlockers.length > 0 && (
                <div className="mt-4">
                  <p className="text-sm font-medium text-red-400 mb-2">Blockers ({o.eligibilityBlockers.length})</p>
                  <div className="space-y-2">
                    {o.eligibilityBlockers.map((n) => (
                      <div className="flex items-start gap-2 text-sm" key={n}>
                        <S size={14} className="text-red-400 mt-0.5 shrink-0" />
                        <span className="text-blueprint-text-secondary">{n}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
              {o.eligibilityWarnings && o.eligibilityWarnings.length > 0 && (
                <div className="mt-4">
                  <p className="text-sm font-medium text-blueprint-amber mb-2">
                    Warnings ({o.eligibilityWarnings.length})
                  </p>
                  <div className="space-y-2">
                    {o.eligibilityWarnings.map((n) => (
                      <div className="flex items-start gap-2 text-sm" key={n}>
                        <V size={14} className="text-blueprint-amber mt-0.5 shrink-0" />
                        <span className="text-blueprint-text-secondary">{n}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
          <div className="text-xs text-blueprint-text-dim text-right bp-mono">
            Imported: {o.importedAt ? new Date(o.importedAt).toLocaleString() : "—"}
          </div>
        </div>
      </div>
    </div>
  );
}
function _Component5({ label: o, value: a, badge: n, icon: u }) {
  const f = {
    green: "bg-green-500/20 text-green-400 border-green-500/30",
    amber: "bg-blueprint-amber/20 text-blueprint-amber border-blueprint-amber/30",
    red: "bg-red-500/20 text-red-400 border-red-500/30",
  };
  return (
    <div className="flex items-center justify-between py-1">
      <span className="text-sm text-blueprint-text-secondary flex items-center gap-2">
        {u}
        {o}
      </span>
      <div className="flex items-center gap-2">
        <span className="text-sm text-blueprint-white bp-mono">{a || "—"}</span>
        {n && <span className={`text-xs px-1.5 py-0.5 rounded-sm border ${f[n.color]}`}>{n.text}</span>}
      </div>
    </div>
  );
}
function _Component3({ result: o, version: a, onMigrationClick: n }) {
  var h;
  const u = J[o.severity];
  const _Component6 = u.icon;
  const c = Q(o.id);
  return (
    <div className="px-6 py-4 flex items-start gap-4">
      <_Component6 className={`${u.color} shrink-0 mt-0.5`} size={20} />
      <div className="flex-1 min-w-0">
        <p className="text-blueprint-white">{o.message}</p>
        {o.details && <p className="text-sm text-blueprint-text-secondary mt-1 bp-mono">{o.details}</p>}
        {c && (
          <div className="mt-2 space-y-1">
            {c.rationale && <p className="text-xs text-blueprint-text-dim italic">{c.rationale}</p>}
            <div className="flex flex-wrap items-center gap-2">
              {c.sourceUrl ? (
                <a
                  href={c.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-1 px-1.5 py-0.5 bg-indigo-500/10 text-indigo-400 rounded-sm text-xs hover:bg-indigo-500/20 transition-colors"
                >
                  <A size={10} />
                  {c.source}
                </a>
              ) : (
                <span className="flex items-center gap-1 px-1.5 py-0.5 bg-indigo-500/10 text-indigo-400 rounded-sm text-xs">
                  <A size={10} />
                  {c.source}
                </span>
              )}
              {c.vcfVersions.map((i) => (
                <span
                  className="px-1.5 py-0.5 bg-blueprint-bg-hover text-blueprint-text-dim rounded-sm text-xs bp-mono"
                  key={i}
                >
                  {i}
                </span>
              ))}
              {(h = c.compliance) == null
                ? undefined
                : h.map((i) =>
                    i.url ? (
                      <a
                        href={i.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center gap-1 px-1.5 py-0.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-sm text-xs hover:bg-emerald-500/20 transition-colors"
                        key={`${i.framework}-${i.section}`}
                      >
                        <I size={10} />
                        {i.framework} {i.section}
                      </a>
                    ) : (
                      <span
                        className="flex items-center gap-1 px-1.5 py-0.5 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-sm text-xs"
                        key={`${i.framework}-${i.section}`}
                      >
                        <I size={10} />
                        {i.framework} {i.section}
                      </span>
                    ),
                  )}
            </div>
          </div>
        )}
        <div className="flex items-center gap-4 mt-2 text-sm text-blueprint-text-dim">
          <Y version={a} />
          <span className="px-2 py-0.5 bg-blueprint-bg-hover rounded-sm text-xs font-medium uppercase">
            {o.category}
          </span>
          {o.impacts && o.impacts.length > 0 && (
            <span className="flex items-center gap-1">
              <span className="text-xs text-blueprint-text-dim">Impacts:</span>
              {o.impacts.map((i) => (
                <span className="px-1.5 py-0.5 bg-amber-500/10 text-amber-400 rounded-sm text-xs" key={i}>
                  {i}
                </span>
              ))}
            </span>
          )}
          {o.limit !== undefined && o.actual !== undefined && (
            <span>
              Limit: {o.limit} | Actual: {o.actual}
            </span>
          )}
          {o.link &&
            (o.link.label === "View Migration Details" && n ? (
              <button
                onClick={n}
                className="flex items-center gap-1 px-2 py-0.5 bg-blueprint-cyan/10 text-blueprint-cyan rounded-sm text-xs font-medium hover:bg-blueprint-cyan/20 transition-colors"
              >
                <F size={12} />
                {o.link.label}
              </button>
            ) : (
              <W
                to={o.link.path}
                className="flex items-center gap-1 px-2 py-0.5 bg-blueprint-cyan/10 text-blueprint-cyan rounded-sm text-xs font-medium hover:bg-blueprint-cyan/20 transition-colors"
              >
                <F size={12} />
                {o.link.label}
              </W>
            ))}
        </div>
      </div>
    </div>
  );
}
export { se as default };
