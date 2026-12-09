import { P as c, H as i, W as f, T as z } from "../texts/docxLocalized.js";
import { g as y, P as b, a as C, T as F } from "./getFirewallRules.jsx";
import { b as H, aY as v, aZ as D, Y as _, Z as W } from "../main.jsx";
import { c as s, W as r, d as w, b as p, a as l, e as m } from "./wordCommon.jsx";
const N = {
  inbound: "Inbound",
  outbound: "Outbound",
  bidirectional: "Bidirectional",
  unspecified: "-",
};
function X(t) {
  return (
    "Note: the Broadcom ports portal publishes no dedicated License Server matrix — only its known flows (VCF Management Services / software depot, HCX Manager on 443/TCP) are listed; other components may also reach the License Server on 443/TCP." +
    (C(t).includes("brownfield-import")
      ? " Brownfield-import rows are a design heuristic (flows naming VCF Installer / Cloud Builder); Broadcom publishes no import-specific port matrix."
      : "") +
    " Verify the final rule set against Broadcom documentation (ports.broadcom.com, snapshot 2026-07-10) before firewall implementation."
  );
}
function $(t) {
  const n = new Map();
  for (const o of t) {
    const e = n.get(o.component) ?? [];
    e.push(o);
    n.set(o.component, e);
  }
  return [...n.entries()];
}
function k(t) {
  return t.topologies
    .filter((o) => o !== "base" && o !== "internal")
    .map((o) => F[o])
    .join(", ");
}
function ae(t) {
  const n = y(t);
  const o = C(t)
    .map((a) => F[a])
    .join(", ");
  const e = [
    s("Firewall Requirements", i.HEADING_2),
    new c({
      text: `The following port and protocol requirements apply to this design (${n.length} rules, active topology: ${o}). Rows are filtered to the components and topology features configured in this design. Source: Broadcom VMware Ports and Protocols portal (ports.broadcom.com).`,
      spacing: {
        after: r.small,
      },
    }),
  ];
  for (const [a, u] of $(n)) {
    e.push(
      new c({
        text: `${b[a]} (${u.length} rules)`,
        heading: i.HEADING_3,
        spacing: {
          before: r.medium,
          after: r.small,
        },
      }),
      w({
        width: {
          size: 100,
          type: f.PERCENTAGE,
        },
        rows: [
          p(["Service", "Port", "Protocol", "Direction", "Source", "Destination", "Topology"], {
            isHeader: true,
          }),
          ...u.map((d, G) =>
            p([d.service || d.description, d.port, d.protocol, N[d.direction], d.source, d.destination, k(d)], {
              rowIndex: G,
            }),
          ),
        ],
      }),
    );
  }
  e.push(
    new c({
      text: X(t),
      spacing: {
        before: r.medium,
        after: r.medium,
      },
    }),
  );
  return e;
}
function re(t) {
  const n = y(t);
  const o = [["Component", "Service", "Port", "Protocol", "Direction", "Source", "Destination", "Topology"]];
  for (const e of n) {
    o.push([
      b[e.component],
      e.service || e.description,
      e.port,
      e.protocol,
      N[e.direction],
      e.source,
      e.destination,
      k(e) || "Base",
    ]);
  }
  return o;
}
const Q =
  "VMware Cloud Foundation 9.1 Fleet Latency Logical Diagram Ver 2.0 (Broadcom, ports.broadcom.com/network-diagrams/VMware-Cloud-Foundation)";
const q = [
  {
    constraint: "Cross-instance (primary ↔ secondary)",
    maxRtt: "≤ 300 ms",
  },
  {
    constraint: "VCF Automation ↔ all managed components",
    maxRtt: "≤ 300 ms",
  },
  {
    constraint: "VCF Operations ↔ all managed components",
    maxRtt: "≤ 300 ms",
  },
  {
    constraint: "Management services (LCM / Depot / vIDB) ↔ vCenter / SDDC Manager / NSX",
    maxRtt: "≤ 300 ms",
  },
  {
    constraint: "License Server ↔ consumers",
    maxRtt: "≤ 300 ms",
  },
  {
    constraint: "VCF Operations Collector ↔ vCenter / SDDC / NSX",
    maxRtt: "≤ 50 ms",
  },
  {
    constraint: "Real-Time Metrics / Logs ↔ sources",
    maxRtt: "≤ 50 ms",
  },
  {
    constraint: "NSX Manager ↔ vCenter",
    maxRtt: "≤ 50 ms",
  },
  {
    constraint: "vCenter ↔ SDDC Manager",
    maxRtt: "≤ 100 ms",
  },
  {
    constraint: "NSX Manager ↔ NSX Edge",
    maxRtt: "≤ 150 ms",
  },
  {
    constraint: "Long-distance vMotion (vCenter ↔ vCenter)",
    maxRtt: "≤ 150 ms",
  },
  {
    constraint: "Enhanced Linked Mode (vCenter ↔ vCenter)",
    maxRtt: "≤ 150 ms",
  },
  {
    constraint: "Minimum bandwidth, Edge deployments (NSX ↔ ESX)",
    maxRtt: "10 Mbps",
  },
];
const Y = ["vIDB", "Real-Time Metrics", "Logs", "License Server", "Depot"];
function I(t) {
  if (H(t)) {
    return q;
  } else {
    return [];
  }
}
function ie(t) {
  const n = I(t.version ?? "");
  return [
    s("Fleet Latency Requirements", i.HEADING_2),
    new c({
      text: `The following maximum round-trip latency (RTT) requirements apply to this VCF 9.1 fleet (${n.length} constraints). Source: ${Q}.`,
      spacing: {
        after: r.small,
      },
    }),
    w({
      width: {
        size: 100,
        type: f.PERCENTAGE,
      },
      rows: [
        p(["Constraint", "Max RTT"], {
          isHeader: true,
        }),
        ...n.map((e, a) =>
          p([e.constraint, e.maxRtt], {
            rowIndex: a,
          }),
        ),
      ],
    }),
    new c({
      spacing: {
        before: r.small,
        after: r.medium,
      },
      children: [
        new z({
          text: `Components newly added to the 9.1 fleet-latency envelope: ${Y.join(", ")}.`,
          italics: true,
        }),
      ],
    }),
  ];
}
function se(t) {
  const n = I(t.version ?? "");
  const o = [["Constraint", "Max RTT"]];
  for (const e of n) {
    o.push([e.constraint, e.maxRtt]);
  }
  return o;
}
function h(t) {
  const n = W(t);
  return `${n.nodeCount} nodes — ${n.vcpu} vCPU / ${n.ramGB} GB / ~${(n.storageGB / 1000).toFixed(1)} TB`;
}
function K(t) {
  const n =
    "Sizing source: Broadcom's VCF 9.1.1 Planning and Preparation Workbook (published 11 Sep 2026), including the first-instance data allowance.";
  switch (t.vcfmsDeploymentModel) {
    case "simple":
      return `Simple model — "Single control plane node." In VCF 9.1.1 the Planning and Preparation Workbook sizes a Day-0 Simple deployment with two worker nodes; Broadcom notes that day-N components such as log management "requires adding more worker nodes." Broadcom scopes Simple as a "Smaller footprint for testing and proof of concept deployments." Workbook sizing (Small): ${h("SimpleSmall")}. ${n}`;
    case "ha":
      return `High Availability model — "Three control plane nodes." and "Worker node specification and count depend on the chosen deployment size." HA "Requires additional resources." Workbook sizing: Small is ${h("HA-Small")}; Medium is ${h("HA-Medium")}; Large is ${h("HA-Large")}. This design's own sizing tables model the HA footprint at the Medium size. ${n}`;
    default:
      return 'The VCFMS deployment model is not recorded on this design yet. In VCF 9.1.1, Simple is "Single control plane node." with two Day-0 worker nodes per the Planning and Preparation Workbook; High Availability is "Three control plane nodes." where "Worker node specification and count depend on the chosen deployment size." Record the model before sizing the management domain.';
  }
}
function V(t) {
  if (_(t.version ?? "")) {
    return K(t);
  }
  switch (t.vcfmsDeploymentModel) {
    case "simple":
      return 'Simple model — "Single control plane node." plus "Three worker nodes." (four nodes in the management domain). Broadcom scopes Simple as a "Smaller footprint for testing and proof of concept deployments." Workbook sizing (Small): 40 vCPU / 82 GB RAM / ~3.0 TB disk including the first-instance data allowance (Planning & Preparation Workbook lookup tables).';
    case "ha":
      return `High Availability model — "Three control plane nodes." and "Worker node specification and count depend on the chosen deployment size." No fixed VM count exists for HA: size the management domain against the chosen deployment size, and budget for the documented implication that HA "Requires additional resources." Workbook sizing: Medium is 6 nodes — 84 vCPU / 174 GB / ~3.6 TB; Large is 7 nodes — 120 vCPU / 234 GB / ~4.4 TB (both include the first-instance data allowance; Planning & Preparation Workbook lookup tables). A Small HA variant (3 control nodes with Small workers) also exists via the API. This design's own sizing tables model the HA footprint at the Medium size.`;
    default:
      return 'Footprint depends on the VCFMS deployment model, which this design has not recorded. Simple is "Single control plane node." plus "Three worker nodes." (four nodes); High Availability is "Three control plane nodes." where "Worker node specification and count depend on the chosen deployment size." and which "Requires additional resources." Record the model before sizing the management domain.';
  }
}
function M(t) {
  return [
    {
      phase: "1. VCF Operations",
      action: "Upgrade VCF Operations first (Admin UI → Software Update → .pak)",
      notes:
        'Ops cluster taken offline (~30 min). From 9.0.x, deployed cloud proxies upgrade automatically alongside Ops. Broadcom pairs "VCF Operations & cloud proxy" as a single ordered step, and BLOG-B (2026-06-18, "How to Upgrade to VMware Cloud Foundation 9.1") says a proxy is deployed only where one is missing: "If the environment does not have a cloud proxy in the first VCF instance of the fleet where VCF Operations is hosted, one must be deployed to complete the upgrade process." So on a fleet that already carries a proxy from its 9.0 build, the deploy-cloud-proxy step may be skippable — treat it as conditional, not automatic. [UNVERIFIED: no Broadcom page states outright that the 9.0 upgrade itself leaves a proxy behind; confirm per-instance before scoping the window.]',
    },
    {
      phase: "2. SDDC Manager",
      action: "Run pre-check, then upgrade SDDC Manager (~20 min)",
      notes: "From 9.0.2 this runs inside VCF Operations lifecycle; from 5.x it runs in the SDDC Manager UI.",
    },
    {
      phase: "3. Software depot re-auth + binary management",
      action: "Re-authorize the software depot (new in 9.1), then download the 9.1 binaries",
      notes:
        'Register the instance with the VCF Business Services console using the SDDC Manager ID → paste the activation code back into VCF Ops. Binary classes: upgrade / patch / install. Broadcom documents binary management as the parent lifecycle topic and the depot as its mechanism — "you perform lifecycle management of VCF components by using the VCF Operations UI and the software depot component, which handles binaries for all VCF components" — so treat depot-connection-mode and binary download as two actions inside one topic, not two independent configuration steps. Upgraded fleets do not inherit the config: "if you upgraded from VCF 5.2 or 9.0.x to version 9.1, you need to follow a procedure to configure your software depot."',
    },
    {
      phase: "4. Deploy VCF Management Services (VCFMS)",
      action: `Deploy the VCF services runtime (~3 h in the demo lab) — ${V(t)}`,
      notes:
        'Collects the IP range and five FQDNs — services runtime, fleet component, instance component, identity broker, and License Server (see VCFMS Deployment Inputs). License Server deploys from the same workflow but is a separate VM, NOT part of VCFMS. Settle the DNS and internal-CIDR constraints first — see VCFMS Network & DNS Constraints. [UNVERIFIED: the demo did not state which VCFMS model it deployed, and the deploy doc states no VM count, so treat ~3 h as a floor rather than a model-independent figure — the HA model "Requires additional resources."]',
    },
    {
      phase: "5. Management-domain component upgrade",
      action: "Run the auto-generated 5-step domain plan via VCF Ops lifecycle",
      notes:
        "SDDC Manager → NSX Manager (stage 1) → vCenter (reduced-downtime) → ESX (vLCM 9.1 image) → NSX edges + finalize. NSX finalize ONLY after all ESX hosts across all clusters are upgraded. NSX Federation detours first — see Upgrade Scope & Detours.",
    },
    {
      phase: "6. Relicense",
      action: "Relicense via the guided registration workflow (8 steps)",
      notes: "Connected (preferred) or disconnected mode; assign a primary license + vSAN add-on to vCenter.",
    },
    {
      phase: "7. Post-upgrade tail",
      action: "Run the post-upgrade tasks the sequencer leaves until last",
      notes:
        "Broadcom closes the 9.1 task list with VMware Tools, virtual-machine compatibility, vSAN on-disk format and vSAN File Service (see Post-Upgrade Tasks). These are guest- and datastore-level and are commonly scheduled outside the core change window.",
    },
  ];
}
const A = [
  {
    step: "1",
    component: "SDDC Manager",
    method: "In-place upgrade",
  },
  {
    step: "2",
    component: "NSX Manager cluster",
    method: "Stage 1 of a two-stage NSX upgrade",
  },
  {
    step: "3",
    component: "vCenter",
    method:
      "Reduced-downtime upgrade (deploy new target → copy config → switchover; prep/switchover independently schedulable)",
  },
  {
    step: "4",
    component: "ESX hosts",
    method:
      "vLCM: import ESX 9.1 depot → build 9.1 vLCM image → import into VCF Ops → remediate hosts (all/per-cluster/per-host selectable)",
  },
  {
    step: "5",
    component: "NSX edges + finalize",
    method: "Stage 2 — finalize NSX only after ALL ESX hosts across ALL clusters are upgraded",
  },
];
const P = [
  [
    "Target-version pre-check",
    "Domain-level check that the estate can reach the specific 9.1 target (BOM compatibility for the chosen release).",
  ],
  [
    "Upgrade-readiness pre-check",
    "Version-agnostic health check of the domain (component health independent of the target version).",
  ],
  [
    "Component-level pre-check",
    "Per-component checks; demo failures shown were missing vCenter / NSX backup configuration.",
  ],
  [
    "Backup-config gating",
    "vCenter and NSX backup configuration must be present or the pre-check fails — configure backups before starting.",
  ],
];
const T = [
  ["VCF Ops FQDN + admin password", "Target VCF Operations instance the services runtime registers against."],
  [
    "IP range (min 12, max 30 addresses)",
    'CIDR block managed internally by VCF; used for deploy, scale, and upgrade of the services runtime. Broadcom: "A minimum of 12 IP addresses are required for deployment (/28 CIDR block). A recommended number of 30 IP addresses in total can be added… (/27 CIDR block)."',
  ],
  [
    "Services runtime FQDN",
    'FQDN #1 of 5 — the VCF services runtime. Broadcom: "This FQDN must resolve to a unique IP outside of the VCF services runtime IP range. The hostname from this FQDN is prefixed to the names of its node VMs and related objects."',
  ],
  [
    "Fleet components FQDN",
    'FQDN #2 of 5 — "FQDN of the fleet-level components: fleet lifecycle, Salt RaaS, software depot."',
  ],
  [
    "Instance components FQDN",
    'FQDN #3 of 5 — "FQDN of the instance-level components: SDDC lifecycle, Salt master, real-time metrics, real-time metrics store, and telemetry."',
  ],
  [
    "Identity broker FQDN",
    'FQDN #4 of 5 — a distinct required input, confirmed against deploy-vcf-management-services.html, which states under its own heading: "You must provide one FQDN for identity broker and one FQDN for license server." Collected CONDITIONALLY — Broadcom gates the option on there being no VCF Identity Broker already deployed, or on a Workspace ONE Access instance being present. A 9.0.x identity broker in appliance mode skips 9.1 deployment and is upgraded later.',
  ],
  [
    "VCF services runtime password",
    'Credential for the deployed services runtime — "Password for the local administrative accounts vmware-system-user and admin@local."',
  ],
  [
    "License Server FQDN",
    "FQDN #5 of 5. License Server deploys from the same workflow as its own separate VM — NOT part of VCFMS. Broadcom flags the license server as IPv4-only.",
  ],
  [
    "Deployment size — UI vs API",
    'Quoting deploy-vcf-management-services.html verbatim: "With the UI, you deploy Small size VCF management services. With the API, you configure the sizing of the VCF services runtime in the vspClusterSpec parameter. You can choose between suitable for production environments, highly available Medium and Large deployment sizes." And: "The VCF services runtime sizing determines the sizing of all remaining components. You do not specify the size of separate components." Per docs, then, a production highly-available runtime may only be reachable through an API-driven VcfManagementComponentsSpec JSON file rather than the guided upgrade UI. [UNVERIFIED: the page does not map its Small/Medium/Large sizes onto the Simple/High Availability models named on the VCF Management Services Models page — confirm the pairing before committing a size.] Settle UI-vs-API before the change window.',
  ],
];
const E = [
  [
    "Strictly lowercase DNS (forward AND reverse)",
    'Per BLOG-A (2026-07-28, "Modernizing Infrastructure: VCF 9.0.x to 9.1 Upgrade Guide"): "All existing and new network assignments must utilize strictly lowercase Forward and Reverse DNS records." The deploy doc repeats the rule per component type — "Do not use capital letters in the FQDNs." Audit existing A and PTR records for mixed case before the window; this bites estates whose DNS was populated by hand. [Enforcement may have softened: BLOG-E (williamlam.com, 2026-07) reports the July Express Patch adds pre-check tolerance for "case-insensitive FQDNs" — practitioner-sourced and unconfirmed by any reviewed Broadcom page, so plan to the lowercase rule and treat the relaxation as a fallback, not a licence.]',
  ],
  [
    "Internal CIDR 198.18.0.0/15 must not overlap",
    "deploy-vcf-management-services.html names 198.18.0.0/15 as the internal CIDR block of the VCF services runtime. Check every customer network — including transit, storage and out-of-band ranges — for overlap with 198.18.0.0/15 at design time.",
  ],
  [
    "Collision fallbacks: 240.0.0.0/15 or 250.0.0.0/15",
    'Same source, continued: "If this subnet is in use on your network, you must change the internal CIDR block for VCF management services to 240.0.0.0/15 or 250.0.0.0/15." KB 440630 names the same two alternates. Pick and record the fallback in the design — it is set at deploy time.',
  ],
  [
    "172.17.0.0/16 in use → License Server ≥ 9.1.0.0200",
    'Per KB 440630: "If you are using an IP or DNS server in the 172.17.0.0/16 range, you must use a license server of version 9.1.0.0200 or above." Same KB: "the license server must have an A record and PTR in your DNS server."',
  ],
  [
    "IP-band contiguity is gated by target version (UI)",
    'deploy-vcf-management-services.html gates the UI capability on the TARGET version, so this is not a blanket allowance. Below the gate: "With the UI, for target versions 9.1.0.0 through 9.1.0.300, you allocate a /28 or a /27 CIDR block." — a clean contiguous block IS a prerequisite there. At or above it: "With the UI, for target versions 9.1.0.400 and later: You can now exclude IP addresses from the provided CIDR block (comma-separated list)" and "You can now provide a comma-separated list of IP addresses. The IP addresses can be contiguous or non-contiguous." The API carries no such version gate — "With the API, you can use CIDR, an IP range, or a list of IP addresses (can be non-contiguous)", with excludedAddresses as the JSON key for the exclusion list. Plan a scavenged non-contiguous pool ONLY for a UI-driven deploy to 9.1.0.400 or later, or for an API-driven deploy; otherwise reserve a clean /28 or /27. [Corroboration: BLOG-E (williamlam.com, 2026-07) reports the July Express Patch — SDDC Manager and VCF Operations 9.1.0.0400 — as the release where "IP Lists are now available directly in the VCF Installer UI".]',
  ],
];
const O = [
  [
    "Fleet consolidation is pre-upgrade only",
    `Per BLOG-C (williamlam.com, 2026-07, "VCF Instance Fleet Consolidation & Relocation"): "there is currently no supported method to relocate" an existing VCF 9.1 instance between fleets — Day-N relocation is only "being evaluated by product management for a future VCF 9.1 release". Any instance that should live under this fleet's VCF Operations must therefore be consolidated BEFORE its 9.1 upgrade: a 9.0.x instance is removed from its 9.0 VCF Operations and added to the target 9.1 VCF Operations; a 5.x instance follows one of three Aria Operations paths (no Aria Operations / standard / VCF Aware Mode), with Aria Operations first updated to minimum version 8.18 / 9.0. The same post makes the cloud proxy mandatory for this scenario — a "VCF Operations Cloud Proxy is deployed within each relocated VCF Instance" before the upgrade — and notes that historical Aria Operations metrics do not migrate between instances. Practitioner-sourced, not vendor-doc-backed: confirm against Broadcom's consolidation documentation for the actual source topology before committing the fleet design.`,
  ],
  [
    "Back-in-time sources cannot Upgrade or Converge",
    `Per BLOG-D (williamlam.com, 2026-07, "vSphere Back-in-Time Support for Upgrade, Converge and Import"): a source build released AFTER the 9.1.0 target BOM is "back-in-time" and cannot run the Upgrade or Converge workflows against 9.1.0 — at the time of the post that means vSphere 8.0 Update 3j–3k and VCF 5.2.4, while 8.0U3–3i and VCF 5.2.0–5.2.3 are fully supported. Import is unaffected (it preserves current versions; floor is vSphere 8.0 Update 3a or later), and future VCF 9.1.x patch releases are expected to enable the blocked workflows. Scope: the post covers vSphere 8.0.x and VCF 5.2.x sources — applying the same principle to a 9.0.x patch released after 9.1.0 GA is this plan's inference, not a statement of the post. Check the actual source BUILD against the 9.1.0 BOM before committing a change window. Practitioner-sourced, not vendor-doc-backed: confirm against the Broadcom interoperability matrix for the exact source build.`,
  ],
  [
    "Workload domains are a Day-N procedure",
    'Per upgrading-cloud-foundation.html: "Upgrading your workload domains is not a mandatory part of the upgrade and can be performed later as a Day-N procedure." Scope and schedule VI workload domains as their own change, separate from this management-domain plan.',
  ],
  [
    "NSX Federation is a separate upgrade path",
    'Broadcom lists "Upgrading NSX Global Manager Nodes in a Federated Environment" as its own numbered task ahead of the NSX Manager (local manager) steps, and BLOG-B (2026-06-18, "How to Upgrade to VMware Cloud Foundation 9.1") says: "if you are using NSX Federation see Upgrading NSX Global Manager Nodes prior to initiating the NSX local manager upgrade." A federated estate therefore carries an extra Global Manager window BEFORE the standard spine reaches NSX.',
  ],
  [
    "Cloud proxy — conditional, not automatic",
    'Broadcom pairs "VCF Operations & cloud proxy" as one ordered step, and BLOG-B (2026-06-18, "How to Upgrade to VMware Cloud Foundation 9.1") qualifies it: "If the environment does not have a cloud proxy in the first VCF instance of the fleet where VCF Operations is hosted, one must be deployed to complete the upgrade process." Where a proxy already exists the deploy step may be skippable. [UNVERIFIED: no Broadcom page reviewed states outright that the 9.0 upgrade itself leaves a proxy behind — verify per instance.]',
  ],
  [
    "Collector groups are a structure, not an upgrade phase",
    `Broadcom's 9.1 cloud-proxy page (configuring-cloud-proxies-in-vrealize-operations-cloud.html, on the upgrade path) makes a structural statement only: "For high availability or load balancing, you deploy two or more cloud proxies to create a cloud proxy group." The 9.1 fleet-management page frames it as optional — "In VCF 9.1, you can achieve high availability (HA) and can implement effective load balancing by deploying additional cloud proxies and creating cloud proxy groups." [UNVERIFIED: no reviewed Broadcom page — not the 9.1 upgrade task list, the VCF Operations upgrade sub-task list, nor either 9.1 upgrade blog — places a collector-group / cloud-proxy-group step at an ordered position in the upgrade sequence, so this is deliberately NOT numbered as a phase above.] Size and site collector groups as part of the Operations design, and confirm against your own fleet before adding time to the change window.`,
  ],
];
const R = [
  [
    "VMware Tools 13.1",
    'Broadcom lists "Upgrade VMware Tools to 13.1" among the closing 9.1 upgrade tasks. Guest-level and per-VM; usually rolled out in waves after the platform window closes.',
  ],
  [
    "Virtual machine compatibility (VM hardware version)",
    'Broadcom lists "Upgrade Virtual Machines" / virtual-machine compatibility upgrade as a closing task. A VM hardware-version bump needs a guest power cycle — schedule with application owners, not with the platform window.',
  ],
  [
    "vSAN on-disk format versions",
    'Broadcom lists "Upgrade vSAN On-Disk Format Versions" as a closing task. An on-disk format upgrade may drive a rolling data evacuation — size the window against cluster slack, not against host count.',
  ],
  [
    "vSAN File Service",
    'Broadcom lists "Upgrade vSAN File Service" as the final closing task. Applies only where File Service is enabled.',
  ],
];
const S = [
  {
    component: "VCF Operations",
    inPlace: {
      label: "~30 min",
      minutes: 30,
    },
    migration: {
      label: "~30 min",
      minutes: 30,
    },
  },
  {
    component: "SDDC Manager",
    inPlace: {
      label: "~20 min",
      minutes: 20,
    },
    migration: {
      label: "not stated",
      minutes: null,
    },
  },
  {
    component: "Domain pre-check",
    inPlace: {
      label: "5–10 min",
      minutes: 8,
    },
    migration: {
      label: "5–15 min",
      minutes: 10,
    },
  },
  {
    component: "VCFMS deploy",
    inPlace: {
      label: "~3 h",
      minutes: 180,
    },
    migration: {
      label: "~3 h",
      minutes: 180,
    },
  },
  {
    component: "NSX Manager (stage 1)",
    inPlace: {
      label: "38 min",
      minutes: 38,
    },
    migration: {
      label: "~1 h",
      minutes: 60,
    },
  },
  {
    component: "vCenter (reduced-downtime)",
    inPlace: {
      label: "45 min",
      minutes: 45,
    },
    migration: {
      label: "1 h 06",
      minutes: 66,
    },
  },
  {
    component: "ESX (5 hosts, rolling)",
    inPlace: {
      label: "52 min",
      minutes: 52,
    },
    migration: {
      label: "52 min",
      minutes: 52,
    },
  },
  {
    component: "NSX edges + finalize",
    inPlace: {
      label: "8 min (no edges)",
      minutes: 8,
    },
    migration: {
      label: "39 min (2 edge nodes)",
      minutes: 39,
    },
  },
];
const B = `GROUNDED (Broadcom official 9.1 upgrade demo walkthroughs, 5.2→9.1 and 9.0.2→9.1, transcribed 2026-07-09): the core upgrade spine, the auto-generated 5-step management-domain plan, the pre-check taxonomy (target-version vs readiness vs component-level, backup-config gating), the VCFMS deployment inputs (12–30 IP CIDR + FQDN set), the depot re-authorization via the VCF Business Services console, the connected/disconnected relicensing modes, and the per-component timings. Timings are DEMO-LAB observations on a 5-host management domain — treat as planning estimates, not vendor SLAs. DOC-BACKED (Broadcom 9.1 documentation, retrieved 2026-07-29): the five-FQDN set including the identity-broker FQDN and its conditional availability, the lowercase forward/reverse DNS rule, the 198.18.0.0/15 internal CIDR and its 240.0.0.0/15 / 250.0.0.0/15 fallbacks, the 172.17.0.0/16 → License Server 9.1.0.0200 caveat, the version-gated non-contiguous IP pool and excludedAddresses, the Small-vs-Medium/Large UI-vs-API sizing split, the Simple and High Availability VCFMS models and their node counts, the workload-domain Day-N scoping, the NSX Global Manager (Federation) detour, and the post-upgrade tail (VMware Tools 13.1, VM compatibility, vSAN on-disk format, vSAN File Service). Sources: techdocs.broadcom.com …/9-1/deployment/upgrading-cloud-foundation.html, …/upgrading-cloud-foundation/deploy-vcf-management-services.html, …/9-1/design/vmware-cloud-foundation-concepts/vcf-management-services-models.html and …/upgrading-cloud-foundation/upgrade-backup-and-restore/configuring-cloud-proxies-in-vrealize-operations-cloud.html; Broadcom KB 440630; and TWO DISTINCT blogs.vmware.com/cloud-foundation posts, cited separately above as BLOG-A — 2026-07-28 "Modernizing Infrastructure: VCF 9.0.x to 9.1 Upgrade Guide" (lowercase-DNS rule, post-upgrade tail) — and BLOG-B — 2026-06-18 "How to Upgrade to VMware Cloud Foundation 9.1" (conditional cloud-proxy deploy, NSX Global Manager ordering). PRACTITIONER-SOURCED (williamlam.com, a practitioner blog, not vendor documentation — each carried with its caveat stated inline): BLOG-C — 2026-07 "VCF Instance Fleet Consolidation & Relocation" (fleet consolidation is pre-upgrade only; no supported Day-N relocation between fleets; cloud proxy per relocated instance; historical metrics do not migrate); BLOG-D — 2026-07 "vSphere Back-in-Time Support for Upgrade, Converge and Import" (back-in-time source builds — vSphere 8.0U3j–3k, VCF 5.2.4 — cannot Upgrade/Converge to 9.1.0; Import unaffected); BLOG-E — 2026-07 "July Express Patch is More Than Security Fixes" (EP2 = SDDC Manager + VCF Operations 9.1.0.0400, delivering UI IP Lists; reported case-insensitive-FQDN pre-check tolerance). WORKBOOK-RESOLVED (2026-08-01): the Small / Medium / Large ↔ Simple / High Availability mapping and per-size VCFMS node specs are read from the Planning & Preparation Workbook's own lookup tables (Simple = Small, 1 control node; High Availability = 3 control nodes at Small HA / Medium / Large; workers 3 / 3 / 4) — previously item (d) of this footnote. REMAINING [UNVERIFIED]: (a) whether the 9.0 upgrade itself leaves a cloud proxy in place, making the 9.1 deploy-cloud-proxy step skippable; (b) a distinct collector-group upgrade step between VCF Operations and SDDC Manager — no reviewed Broadcom page names one, so collector groups are carried in Upgrade Scope & Detours as a structural note and are NOT numbered as a phase; (c) binary management as a step separate from the software depot — Broadcom documents binary management as the parent topic and the depot as its mechanism, so the two are folded into one phase here; (d) which VCFMS model the demo lab deployed — the ~3 h VCFMS figure is therefore a floor, and the management-domain footprint above is stated from the design's own recorded model rather than assumed (the size↔model mapping itself is now workbook-resolved, see above). PRODUCT: this is a DESIGN-TIME upgrade plan, not a live orchestrator — it does not replace Broadcom's built-in upgrade sequencer.`;
function x(t) {
  const n = Math.floor(t / 60);
  const o = t % 60;
  if (n === 0) {
    return `${o} min`;
  } else if (o === 0) {
    return `${n} h`;
  } else {
    return `${n} h ${String(o).padStart(2, "0")} min`;
  }
}
function L(t) {
  return S.reduce((n, o) => {
    const e = t === "migration" ? o.migration : o.inPlace;
    return n + (e.minutes ?? 0);
  }, 0);
}
function U(t) {
  const n = v(t.importSourceVersion);
  const o = D(t.importSourceVersion);
  if (n === "migration") {
    return `The existing fleet is on ${o}. ${o} to 9.1 is a MIGRATION, not an in-place upgrade: deploy a new VCF 9.1 fleet and migrate workloads across (a cloud proxy is also required per instance in 9.1, which 5.x environments do not have). This section documents the grounded 9.1 target-build sequence, pre-checks, and change window; use the Migration-Wave Planner for the workload move itself.`;
  } else {
    return `The existing fleet is on ${o}. This is an IN-PLACE upgrade to 9.1 following the grounded phased spine below: VCF Operations first, then SDDC Manager, software-depot re-authorization and binary download, the VCF Management Services (VCFMS) deploy, the auto-generated 5-step management-domain component plan, relicensing, and the post-upgrade tail. Scope covers the MANAGEMENT DOMAIN only — VI workload domains are a Day-N change (see Upgrade Scope & Detours). This is a design-time PLAN, not a live orchestrator — Broadcom's built-in sequencer executes the run.`;
  }
}
const j = ["Phase", "Action", "Notes"];
const J = ["Step", "Component", "Method"];
const Z = ["Component", "Est. window", "Basis (demo lab, 5-host mgmt domain)"];
function g(t, n) {
  return w({
    width: {
      size: 100,
      type: f.PERCENTAGE,
    },
    rows: [
      p(t, {
        isHeader: true,
      }),
      ...n.map((o, e) =>
        p(o, {
          rowIndex: e,
        }),
      ),
    ],
  });
}
function le(t) {
  const n = v(t.importSourceVersion);
  const o = x(L(n));
  return {
    children: [
      s("Upgrade Plan", i.HEADING_1, true),
      l(U(t), {
        after: r.medium,
      }),
      s("Upgrade Sequence", i.HEADING_2),
      l(
        "The 9.1 upgrade proceeds in the phases below. Order matters: VCF Operations first, and the management-domain component plan (phase 5) runs only after VCFMS is deployed.",
        {
          after: r.small,
        },
      ),
      g(
        j,
        M(t).map((a) => [a.phase, a.action, a.notes]),
      ),
      s("Upgrade Scope & Detours", i.HEADING_2),
      l(
        "What this plan does NOT cover, and where the standard spine forks. Each item below is its own change window and its own approval — scope them before committing a date.",
        {
          after: r.small,
        },
      ),
      m(O),
      s("Management-Domain Component Plan (5 steps)", i.HEADING_2),
      l(
        "The SDDC Manager upgrade auto-generates this 5-step plan. NSX is two-stage: edges and finalize (step 5) run only after every ESX host across every cluster is upgraded.",
        {
          after: r.small,
        },
      ),
      g(
        J,
        A.map((a) => [a.step, a.component, a.method]),
      ),
      s("Pre-flight Checks", i.HEADING_2),
      l(
        "Two domain-level pre-checks plus per-component checks gate the upgrade. Configure vCenter and NSX backups before starting — the demo failures were missing backup configuration.",
        {
          after: r.small,
        },
      ),
      m(P),
      s("VCFMS Deployment Inputs", i.HEADING_2),
      l(
        `The VCF Management Services deploy (~3 h in the demo lab) collects the following. Management-domain footprint: ${V(t)} Pre-allocate the IP range and all five FQDNs before the change window.`,
        {
          after: r.small,
        },
      ),
      m(T),
      s("VCFMS Network & DNS Constraints", i.HEADING_2),
      l(
        "Settle these before the change window — each one can force an IP-plan or DNS-zone change that is slow to make under a maintenance clock.",
        {
          after: r.small,
        },
      ),
      m(E),
      s("Software Depot Re-authorization", i.HEADING_2),
      l(
        "New in 9.1: register the VCF instance with the VCF Business Services console using the SDDC Manager ID, then paste the returned activation code back into VCF Operations. Binary classes are upgrade, patch, and install.",
        {
          after: r.small,
        },
      ),
      s("Relicensing", i.HEADING_2),
      l(
        "Relicensing runs through a guided 8-step registration workflow. Connected mode (preferred) registers directly; disconnected mode round-trips a registration file → verification file → confirmation file with the Business Services console, then imports the license file and assigns a primary license plus the vSAN add-on to vCenter.",
        {
          after: r.small,
        },
      ),
      s("Post-Upgrade Tasks", i.HEADING_2),
      l(
        "Broadcom closes the 9.1 task list with the guest- and datastore-level work below. It is outside the change-window estimate that follows — plan it as a series of smaller follow-up changes.",
        {
          after: r.small,
        },
      ),
      m(R),
      s("Estimated Change Window", i.HEADING_2),
      l(
        `Per-component estimates below, drawn from the ${n === "migration" ? "5.2→9.1" : "9.0.2→9.1"} demo walkthrough (5-host management domain). Indicative total: ${o} of active work (serial phases; excludes soak/validation time and any not-stated steps). These are planning estimates, not SLAs.`,
        {
          after: r.small,
        },
      ),
      g(
        Z,
        S.map((a) => {
          const u = n === "migration" ? a.migration : a.inPlace;
          return [a.component, u.label, "Broadcom 9.1 upgrade demo (transcribed 2026-07-09)"];
        }),
      ),
      new c({
        text: B,
        spacing: {
          before: r.medium,
          after: r.medium,
        },
      }),
    ],
  };
}
function de(t) {
  const n = v(t.importSourceVersion);
  const o = [["Section", "Item", "Detail"]];
  o.push(["Overview", D(t.importSourceVersion), U(t)]);
  for (const e of M(t)) {
    o.push(["Upgrade Sequence", e.phase, `${e.action} — ${e.notes}`]);
  }
  for (const [e, a] of O) {
    o.push(["Upgrade Scope & Detours", e, a]);
  }
  for (const e of A) {
    o.push(["Domain Component Plan", `Step ${e.step}: ${e.component}`, e.method]);
  }
  for (const [e, a] of P) {
    o.push(["Pre-flight Checks", e, a]);
  }
  for (const [e, a] of T) {
    o.push(["VCFMS Deployment Inputs", e, a]);
  }
  for (const [e, a] of E) {
    o.push(["VCFMS Network & DNS Constraints", e, a]);
  }
  o.push([
    "Software Depot Re-auth",
    "Business Services console",
    "Register via SDDC Manager ID → paste activation code into VCF Ops. Classes: upgrade / patch / install.",
  ]);
  o.push([
    "Relicensing",
    "Connected vs disconnected",
    "Guided 8-step workflow; disconnected round-trips registration → verification → confirmation files; assign primary license + vSAN add-on to vCenter.",
  ]);
  for (const [e, a] of R) {
    o.push(["Post-Upgrade Tasks", e, a]);
  }
  for (const e of S) {
    const a = n === "migration" ? e.migration : e.inPlace;
    o.push(["Estimated Change Window", e.component, a.label]);
  }
  o.push([
    "Estimated Change Window",
    "Indicative total",
    `${x(L(n))} of active work (serial phases; demo lab, 5-host mgmt domain; not an SLA)`,
  ]);
  o.push(["", "", ""]);
  o.push([B, "", ""]);
  return o;
}
export { ie as a, le as b, ae as c, re as d, se as e, X as f, de as g };
