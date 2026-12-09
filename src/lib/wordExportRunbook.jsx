import { j as x, k as F, P as _, H as T, T as f, W as C } from "../texts/docxLocalized.js";
import { withDocumentLanguage } from "../texts/documentLabels.js";
import { aF as X, b as H } from "../main.jsx";
import { m as L, w as G, p as O, c as h, d as w, f as u, W as r, b as a } from "./wordCommon.jsx";
import "../vendor/reactflow.js";
import "../vendor/icons.js";
import "../vendor/cjs-helpers.js";
function v() {
  return new _({
    pageBreakBefore: true,
  });
}
function i(t) {
  return new _({
    text: t,
    heading: T.HEADING_2,
    spacing: {
      before: r.large,
      after: r.small,
    },
  });
}
function l(t) {
  return new _({
    children: [
      new f({
        text: t,
        bold: true,
      }),
    ],
    spacing: {
      before: r.medium,
      after: r.small,
    },
  });
}
function e(t, n, o) {
  const s = [
    new f({
      text: `${t}. `,
      bold: true,
    }),
    new f({
      text: n,
    }),
  ];
  if (o) {
    s.push(
      new f({
        text: `
   ${o}`,
        italics: true,
      }),
    );
  }
  return new _({
    children: s,
    spacing: {
      after: 120,
    },
    indent: {
      left: 360,
    },
  });
}
function g(t, n) {
  const o = [];
  if (n) {
    o.push(
      new _({
        children: [
          new f({
            text: n,
            italics: true,
          }),
        ],
        spacing: {
          after: 60,
        },
      }),
    );
  }
  o.push(
    new _({
      children: [
        new f({
          text: t,
          font: "Courier New",
          size: 20,
        }),
      ],
      shading: {
        fill: "F5F5F5",
      },
      spacing: {
        after: 120,
      },
      indent: {
        left: 360,
      },
    }),
  );
  return o;
}
function W(t) {
  const n = t.match(/^(\d+)\.?(\d*)/);
  if (n) {
    return parseFloat(`${n[1]}.${n[2] || "0"}`);
  } else {
    return 0;
  }
}
function I(t, n) {
  return W(t) >= n;
}
function U(t) {
  var c;
  var d;
  var S;
  var y;
  var k;
  var N;
  var b;
  var A;
  var D;
  var M;
  var V;
  var R;
  const n = t.enterpriseConfig;
  const o = n == null ? undefined : n.nsxAdvanced;
  const s = t.managementDomain.operationsAndAutomation;
  return {
    stretchedVSAN:
      ((c = n == null ? undefined : n.stretchedCluster) == null ? undefined : c.enabled) === true ||
      ((d = t.workloadDomains) == null
        ? undefined
        : d.some((P) => {
            var E;
            if ((E = P.stretchedCluster) == null) {
              return undefined;
            } else {
              return E.enabled;
            }
          })) === true,
    vpc:
      (o == null ? undefined : o.networkingModel) === "vpc" || (o == null ? undefined : o.networkingModel) === "both",
    automation:
      ((S = s == null ? undefined : s.vcfAutomation) == null ? undefined : S.mode) !== "exclude" &&
      ((y = s == null ? undefined : s.vcfAutomation) == null ? undefined : y.mode) !== undefined,
    federation:
      ((k = o == null ? undefined : o.federation) == null ? undefined : k.enabled) === true ||
      ((b = (N = t.fleetConfig) == null ? undefined : N.nsxFederation) == null ? undefined : b.enabled) === true,
    multiCluster:
      (((A = t.managementDomain.clusters) == null ? undefined : A.length) || 0) > 1 ||
      t.workloadDomains.some((P) => {
        var E;
        return (((E = P.clusters) == null ? undefined : E.length) || 0) > 1;
      }),
    availabilityZones: ((D = n == null ? undefined : n.availabilityZones) == null ? undefined : D.enabled) === true,
    siteProtection: ((M = t.siteProtection) == null ? undefined : M.enabled) === true,
    vks: ((V = t.vksConfig) == null ? undefined : V.enabled) === true,
    fleet: ((R = t.fleetConfig) == null ? undefined : R.enabled) === true,
  };
}
function m(t) {
  return new _({
    children: [
      new f({
        text: "☐ ",
      }),
      new f({
        text: t,
      }),
    ],
    spacing: {
      after: 100,
    },
    indent: {
      left: 360,
    },
  });
}
function p(t, n) {
  const o = t === "WARNING" ? "⚠ " : t === "TIP" ? "✅ " : "ℹ ";
  return new _({
    children: [
      new f({
        text: `${o}${t}: `,
        bold: true,
      }),
      new f({
        text: n,
      }),
    ],
    shading: {
      fill: t === "WARNING" ? "FFF3CD" : t === "TIP" ? "D4EDDA" : "CCE5FF",
    },
    spacing: {
      before: 120,
      after: 120,
    },
    indent: {
      left: 360,
      right: 360,
    },
  });
}
async function B(t, n, o) {
  return withDocumentLanguage(o, () => buildRunbookBlob(t, n, o));
}
async function buildRunbookBlob(t, n, o) {
  const s = U(t);
  const c = [await $(t, n, o), L(), q(t), z(t), K(), j(), Q(t), Z(t), J(t), Y(), ee(t), te(t), ae(t)];
  if (s.stretchedVSAN) {
    c.push(oe(t));
  }
  if (s.vpc) {
    c.push(se());
  }
  if (s.fleet) {
    c.push(ie(t));
  }
  if (s.vks) {
    c.push(ce(t));
  }
  c.push(ne(t.version), re(), le(s));
  const d = new x({
    features: {
      updateFields: true,
    },
    styles: {
      paragraphStyles: G(),
    },
    sections: c,
  });
  return F.toBlob(d);
}
async function he(t, n, o) {
  try {
    const s = await B(t, n, o);
    X.saveAs(s, `${t.name.replace(/\s+/g, "-").toLowerCase()}-operations-runbook.docx`);
  } catch (s) {
    throw new Error(
      `Failed to generate Operations Runbook document: ${s instanceof Error ? s.message : "Unknown error"}`,
    );
  }
}
async function $(t, n, o) {
  const { topElements: s, bottomElements: c } = await O(t.name, "Day-2 Operations Runbook", n, o);
  return {
    properties: {},
    children: [
      ...s,
      new _({
        text: "VMware Cloud Foundation",
        heading: T.HEADING_2,
        spacing: {
          before: 400,
          after: 100,
        },
      }),
      new _({
        text: "Operational Procedures and Troubleshooting Guide",
        spacing: {
          after: 200,
        },
      }),
      new _({
        children: [
          new f({
            text: "VCF Version: ",
            bold: true,
          }),
          new f({
            text: t.version || "5.2",
          }),
        ],
        spacing: {
          after: 100,
        },
      }),
      new _({
        children: [
          new f({
            text: "Document Version: ",
            bold: true,
          }),
          new f({
            text: "1.0",
          }),
        ],
        spacing: {
          after: 400,
        },
      }),
      ...c,
    ],
  };
}
function q(t) {
  var y;
  var k;
  var N;
  var b;
  var A;
  const n = t.managementDomain;
  const o = ((y = n.clusters) == null ? undefined : y.reduce((D, M) => D + M.hostCount, 0)) || 4;
  const s = [
    ...new Set(
      n.clusters.map((D) => {
        var M;
        var V;
        return (
          ((M = D.storageType) == null ? undefined : M.type) ??
          ((V = n.storageType) == null ? undefined : V.type) ??
          "vsan-esa"
        );
      }),
    ),
  ];
  const c = s.join(" / ");
  const d = s.some((D) => D.includes("vsan"));
  const S =
    ((A =
      (b = (N = (k = t.enterpriseConfig) == null ? undefined : k.nsxAdvanced) == null ? undefined : N.edgeClusters) ==
      null
        ? undefined
        : b[0]) == null
      ? undefined
      : A.memberCount) || 2;
  return {
    properties: {},
    children: [
      v(),
      h("1. Environment Overview"),
      new _({
        text: "This section documents the VCF environment configuration. Update these values as the environment evolves.",
        spacing: {
          after: r.medium,
        },
      }),
      i("1.1 Design Summary"),
      w({
        width: {
          size: 100,
          type: C.PERCENTAGE,
        },
        rows: [
          a(["Parameter", "Value"], {
            isHeader: true,
          }),
          a(["Design Name", t.name]),
          a(["VCF Version", t.version || "5.2"]),
          a(["Architecture", t.managementDomain.architecture || "Standard"]),
          a(["Management Domain Hosts", String(o)]),
          a(["Storage Type", c.toUpperCase()]),
          a(["NSX Edge Nodes", String(S)]),
          a(["Workload Domains", String(t.workloadDomains.length)]),
        ],
      }),
      u(r.medium),
      i("1.2 Management Components"),
      new _({
        text: "Record IP addresses and FQDNs for quick reference during operations:",
        spacing: {
          after: r.small,
        },
      }),
      w({
        width: {
          size: 100,
          type: C.PERCENTAGE,
        },
        rows: [
          a(["Component", "FQDN", "IP Address", "Notes"], {
            isHeader: true,
          }),
          a(["SDDC Manager", "_________________", "_________________", "Primary management interface"]),
          a(["vCenter Server", "_________________", "_________________", "Management domain vCenter"]),
          a(["NSX Manager VIP", "_________________", "_________________", "Cluster VIP for NSX"]),
          a(["NSX Manager 1", "_________________", "_________________", ""]),
          a(["NSX Manager 2", "_________________", "_________________", ""]),
          a(["NSX Manager 3", "_________________", "_________________", ""]),
          ...(d ? [a(["vSAN Witness", "_________________", "_________________", "If stretched cluster"])] : []),
        ],
      }),
      u(r.medium),
      i("1.3 Escalation Contacts"),
      w({
        width: {
          size: 100,
          type: C.PERCENTAGE,
        },
        rows: [
          a(["Role", "Name", "Contact", "Hours"], {
            isHeader: true,
          }),
          a(["VCF Platform Lead", "_________________", "_________________", ""]),
          a(["Network Team", "_________________", "_________________", ""]),
          a(["Storage Team", "_________________", "_________________", ""]),
          a(["Security Team", "_________________", "_________________", ""]),
          a(["Broadcom Support", "support.broadcom.com", "See KB 316857", "24/7"]),
        ],
      }),
      u(r.medium),
    ],
  };
}
function z(t) {
  const n = t.managementDomain;
  const s = [
    ...new Set(
      n.clusters.map((c) => {
        var d;
        var S;
        return (
          ((d = c.storageType) == null ? undefined : d.type) ??
          ((S = n.storageType) == null ? undefined : S.type) ??
          "vsan-esa"
        );
      }),
    ),
  ].some((c) => c.includes("vsan"));
  return {
    properties: {},
    children: [
      v(),
      h("2. Daily Health Monitoring"),
      new _({
        text: "Execute these checks daily to proactively identify issues before they impact operations.",
        spacing: {
          after: r.medium,
        },
      }),
      i("2.1 SDDC Manager Health Check"),
      l("Procedure:"),
      e(1, "Log into SDDC Manager UI", "Verify login succeeds and dashboard loads"),
      e(2, "Check Inventory > Hosts", 'All hosts should show "Active" status'),
      e(3, "Check Inventory > Tasks", "Review any failed or stuck tasks"),
      e(4, "Check Inventory > Bundles", "Note any available updates"),
      ...g(
        "dcli +server localhost +skip +username admin@local +password $PASSWD system-status current",
        "CLI health check:",
      ),
      p("NOTE", 'Expected output shows all services as "RUNNING". Any "STOPPED" service requires investigation.'),
      i("2.2 vCenter Health Check"),
      l("Procedure:"),
      e(1, "Log into vSphere Client"),
      e(2, "Check Hosts and Clusters view", "All hosts should be connected"),
      e(3, "Review Alarms", "Acknowledge or resolve any active alarms"),
      e(4, "Check vCenter > Monitor > vSphere Health", "All checks should pass"),
      ...g("service-control --status --all", "SSH to vCenter and verify services:"),
      i("2.3 NSX Health Check"),
      l("Procedure:"),
      e(1, "Log into NSX Manager UI"),
      e(2, "Check System > Appliances", 'All 3 nodes should show "Connected"'),
      e(3, "Check System > Fabric > Nodes", 'All transport nodes should be "Success"'),
      e(4, "Check System > Fabric > Edges", "Edge cluster should show healthy"),
      ...g("get cluster status", "SSH to NSX Manager:"),
      p(
        "TIP",
        "NSX cluster requires 2 of 3 nodes for quorum. Single node failure is tolerable but should be addressed promptly.",
      ),
      ...(s
        ? [
            i("2.4 vSAN Health Check"),
            l("Procedure:"),
            e(1, "In vSphere Client, select the vSAN cluster"),
            e(2, "Go to Monitor > vSAN > Skyline Health"),
            e(3, "Review all health checks - all should be green"),
            e(4, "Check capacity utilization < 70%"),
            ...g("esxcli vsan health cluster get", "From any ESX host:"),
            p(
              "WARNING",
              "vSAN capacity above 70% triggers degraded operations. Plan expansion when approaching this threshold.",
            ),
          ]
        : []),
      i("2.5 Daily Checklist"),
      m("SDDC Manager UI accessible and healthy"),
      m("vCenter shows all hosts connected"),
      m("NSX Manager cluster healthy (3/3 nodes)"),
      m("NSX Edge nodes operational"),
      ...(s ? [m("vSAN Skyline Health all green")] : []),
      m("No critical alarms active"),
      m("Backup jobs completed successfully"),
      m("Certificate expiration > 30 days"),
      u(r.medium),
    ],
  };
}
function K(t) {
  return {
    properties: {},
    children: [
      v(),
      h("3. Certificate Management"),
      new _({
        text: "VCF components use SSL certificates that must be monitored and renewed before expiration. Default certificate validity is 2 years.",
        spacing: {
          after: r.medium,
        },
      }),
      i("3.1 Certificate Inventory"),
      new _({
        text: "Track certificate expiration dates:",
        spacing: {
          after: r.small,
        },
      }),
      w({
        width: {
          size: 100,
          type: C.PERCENTAGE,
        },
        rows: [
          a(["Component", "Certificate Type", "Expiration Date", "Renewal Status"], {
            isHeader: true,
          }),
          a(["SDDC Manager", "Web UI", "_________________", ""]),
          a(["vCenter Server", "Machine SSL", "_________________", ""]),
          a(["NSX Manager", "API/Tomcat", "_________________", ""]),
          a(["NSX Manager", "Cluster", "_________________", ""]),
          a(["ESX Hosts", "Host Certificate", "_________________", ""]),
        ],
      }),
      u(r.small),
      i("3.2 Checking Certificate Expiration"),
      l("Via SDDC Manager UI:"),
      e(1, "Navigate to Administration > Security > Certificates"),
      e(2, "Review expiration dates for all components"),
      e(3, "Set calendar reminder 30 days before expiration"),
      l("Via CLI:"),
      ...g(
        "openssl s_client -connect <FQDN>:443 -servername <FQDN> 2>/dev/null | openssl x509 -noout -dates",
        "Check any component certificate:",
      ),
      i("3.3 Certificate Renewal Procedure"),
      p("WARNING", "Certificate renewal causes brief service interruption. Schedule during maintenance window."),
      l("SDDC Manager Certificate Renewal:"),
      e(1, "In SDDC Manager, go to Administration > Security > Certificates"),
      e(2, "Select SDDC Manager certificate"),
      e(3, 'Click "Generate CSR" or "Renew" (for VMCA-signed)'),
      e(4, "If using external CA, submit CSR and upload signed certificate"),
      e(5, "Verify SDDC Manager UI accessible after renewal"),
      l("NSX Manager Certificate Renewal:"),
      e(1, "Generate new certificate via SDDC Manager or NSX UI"),
      e(2, "In NSX Manager, go to System > Certificates"),
      e(3, "Import new certificate"),
      e(4, "Apply to API and Cluster services"),
      e(5, "Update SDDC Manager trust store:"),
      ...g(
        'curl -X PATCH "https://<sddc-manager>/v1/nsxt-managers/<nsxt-id>/connection" -H "Authorization: Bearer $TOKEN"',
        "Reconcile NSX certificate in SDDC Manager:",
      ),
      u(r.medium),
    ],
  };
}
function j() {
  return {
    properties: {},
    children: [
      v(),
      h("4. Password Management"),
      new _({
        text: "VCF tracks credentials for all components. Passwords should be rotated according to your security policy.",
        spacing: {
          after: r.medium,
        },
      }),
      i("4.1 Password Rotation Schedule"),
      w({
        width: {
          size: 100,
          type: C.PERCENTAGE,
        },
        rows: [
          a(["Account Type", "Rotation Frequency", "Last Rotated", "Next Due"], {
            isHeader: true,
          }),
          a(["SDDC Manager admin", "90 days", "_________________", "_________________"]),
          a(["vCenter administrator@vsphere.local", "90 days", "_________________", "_________________"]),
          a(["NSX admin", "90 days", "_________________", "_________________"]),
          a(["ESX root", "90 days", "_________________", "_________________"]),
          a(["Service accounts", "180 days", "_________________", "_________________"]),
        ],
      }),
      u(r.small),
      i("4.2 Password Rotation Procedure"),
      p("WARNING", "Coordinate password changes with SDDC Manager to maintain credential sync."),
      l("Via SDDC Manager (Recommended):"),
      e(1, "Navigate to Administration > Security > Password Management"),
      e(2, "Select the component credential to rotate"),
      e(3, 'Click "Rotate Password"'),
      e(4, "SDDC Manager automatically updates all references"),
      e(5, "Verify login with new password"),
      e(6, "Update password vault/manager with new credential"),
      i("4.3 Emergency Password Reset"),
      l("SDDC Manager vcf user password reset:"),
      e(1, "SSH to SDDC Manager as root"),
      e(2, "Run password reset:"),
      ...g("passwd vcf"),
      e(3, "Update SDDC Manager with new credential"),
      l("vCenter SSO administrator password reset:"),
      e(1, "SSH to vCenter as root"),
      e(2, "Run reset script:"),
      ...g("/usr/lib/vmware-vmdir/bin/vdcadmintool"),
      e(3, "Select option 3 to reset administrator password"),
      u(r.medium),
    ],
  };
}
function Q(t) {
  var o;
  const n = ((o = t.managementDomain.clusters) == null ? undefined : o.reduce((s, c) => s + c.hostCount, 0)) || 4;
  return {
    properties: {},
    children: [
      v(),
      h("5. Lifecycle Management and Patching"),
      new _({
        text: "VCF updates are orchestrated through SDDC Manager. Follow this process to maintain software currency.",
        spacing: {
          after: r.medium,
        },
      }),
      i("5.1 Pre-Upgrade Checklist"),
      m("Review release notes for target version"),
      m("Check VMware Compatibility Guide for hardware"),
      m("Verify backup of SDDC Manager is current"),
      m("Verify backup of vCenter is current"),
      m("Verify backup of NSX Manager is current"),
      m("vSAN health shows all green (no degraded objects)"),
      m(`All ${n} hosts are connected and responsive`),
      m("No active tasks in SDDC Manager"),
      m("Maintenance window scheduled and communicated"),
      m("Rollback plan documented"),
      i("5.2 Download and Stage Updates"),
      l("Online Environment:"),
      e(1, "In SDDC Manager, navigate to Lifecycle Management > Bundle Management"),
      e(2, 'Click "Download Now" for available bundles'),
      e(3, "Wait for download to complete"),
      l("Offline/Air-Gapped Environment:"),
      e(1, "Download Bundle Transfer Utility from Broadcom support"),
      e(2, "Run utility to download bundles to USB/portable media"),
      e(3, "Transfer to SDDC Manager and import"),
      i("5.3 Patching Sequence"),
      new _({
        text: "Always patch in this order to maintain component compatibility:",
        spacing: {
          after: r.small,
        },
      }),
      w({
        width: {
          size: 100,
          type: C.PERCENTAGE,
        },
        rows: [
          a(["Order", "Component", "Notes"], {
            isHeader: true,
          }),
          a(["1", "SDDC Manager", "Can be updated independently in VCF 5.2+"]),
          a(["2", "vCenter Server", "Management domain first, then workload domains"]),
          a(["3", "NSX Manager", "Cluster updated sequentially"]),
          a(["4", "ESX Hosts", I(t.version, 9) ? "Rolling updates via vLCM Images" : "Rolling updates via vLCM"]),
          a(["5", "vSAN", "If vSAN on-disk format upgrade needed"]),
        ],
      }),
      u(r.small),
      i("5.4 Apply Updates"),
      l("Procedure:"),
      e(1, "Navigate to Lifecycle Management > Update"),
      e(2, "Run Pre-check - resolve any failures before proceeding"),
      e(3, "Review update plan"),
      e(4, 'Click "Update" and confirm'),
      e(5, "Monitor progress in Tasks"),
      p("WARNING", "Do not interrupt the update process. ESX updates will reboot hosts sequentially."),
      i("5.5 Post-Update Validation"),
      m("All services running in SDDC Manager"),
      m("vCenter accessible and all hosts connected"),
      m("NSX Manager cluster healthy"),
      m("vSAN health checks passing"),
      m("Test VM vMotion between hosts"),
      m("Verify workload functionality"),
      u(r.medium),
    ],
  };
}
function Z(t) {
  var s;
  var c;
  const n = ((s = t.managementDomain.clusters) == null ? undefined : s.reduce((d, S) => d + S.hostCount, 0)) || 4;
  const o = ((c = t.managementDomain.clusters) == null ? undefined : c.length) || 1;
  return {
    properties: {},
    children: [
      v(),
      h("6. Capacity Management"),
      new _({
        text: "Monitor capacity utilization and plan expansion before reaching critical thresholds.",
        spacing: {
          after: r.medium,
        },
      }),
      i("6.1 Capacity Thresholds"),
      w({
        width: {
          size: 100,
          type: C.PERCENTAGE,
        },
        rows: [
          a(["Resource", "Current", "Warning (70%)", "Critical (85%)", "Action"], {
            isHeader: true,
          }),
          a(["pCPUs", "___ %", "___", "___", "Add hosts or optimize"]),
          a(["Memory", "___ %", "___", "___", "Add hosts or migrate VMs"]),
          a(["Storage", "___ %", "___", "___", "Add capacity or archive"]),
          a(["Host Count", `${n}`, "___", "___", "Scale-out cluster"]),
        ],
      }),
      u(r.small),
      i("6.2 Adding Hosts to Cluster"),
      p("NOTE", `Current environment has ${n} hosts across ${o} cluster(s). Maximum 64 hosts per cluster.`),
      l("Procedure:"),
      e(1, "Rack and cable new host per network design"),
      e(2, "Verify host meets VCF hardware requirements"),
      e(3, "Commission host in SDDC Manager:", "Inventory > Hosts > Commission"),
      e(4, 'Wait for host to reach "Active" state'),
      e(5, "Add host to target cluster:", "Domains > Select Domain > Actions > Add Host"),
      e(6, "Verify host joins cluster successfully"),
      i("6.3 Host Commission Troubleshooting"),
      new _({
        text: "Common commission failures and resolutions:",
        spacing: {
          after: r.small,
        },
      }),
      w({
        width: {
          size: 100,
          type: C.PERCENTAGE,
        },
        rows: [
          a(["Error", "Cause", "Resolution"], {
            isHeader: true,
          }),
          a(["License Expired", "ESX evaluation expired", "Apply valid license before commission"]),
          a(["Network Validation Failed", "VMkernel port issue", "Verify VLAN/IP config matches network pool"]),
          a(["SSH Connection Failed", "Firewall/credential issue", "Verify SSH enabled, password correct"]),
        ],
      }),
      u(r.medium),
    ],
  };
}
function J(t) {
  const n = t.managementDomain;
  const o = n.clusters.some((s) => {
    var c;
    var d;
    return (
      ((c = s.storageType) == null ? undefined : c.type) ??
      ((d = n.storageType) == null ? undefined : d.type) ??
      ""
    ).includes("vsan");
  });
  return {
    properties: {},
    children: [
      v(),
      h("7. Backup and Recovery"),
      new _({
        text: "Regular backups are critical for disaster recovery. Verify backups periodically.",
        spacing: {
          after: r.medium,
        },
      }),
      i("7.1 Backup Schedule"),
      w({
        width: {
          size: 100,
          type: C.PERCENTAGE,
        },
        rows: [
          a(["Component", "Frequency", "Retention", "Location", "Last Verified"], {
            isHeader: true,
          }),
          a(["SDDC Manager", "Daily", "7 days", "_________________", "_________________"]),
          a(["vCenter Server", "Daily", "7 days", "_________________", "_________________"]),
          a(["NSX Manager", "Daily", "7 days", "_________________", "_________________"]),
          ...(o ? [a(["vSAN Witness", "Weekly", "4 weeks", "_________________", "_________________"])] : []),
        ],
      }),
      u(r.small),
      i("7.2 Configure SDDC Manager Backup"),
      l("Procedure:"),
      e(1, "Navigate to Administration > Backup"),
      e(2, "Configure backup location (SFTP server)"),
      e(3, "Set schedule (recommend daily at 02:00)"),
      e(4, "Configure retention (recommend 7 days)"),
      e(5, "Test backup by running manual backup"),
      e(6, "Verify backup file exists on target"),
      i("7.3 Recovery Procedures"),
      p(
        "WARNING",
        "Recovery should be performed by experienced administrators. Contact Broadcom support for complex scenarios.",
      ),
      l("SDDC Manager Recovery:"),
      e(1, "Deploy new SDDC Manager from OVA"),
      e(2, "Configure networking to match original"),
      e(3, "Restore from backup:"),
      ...g("python /opt/vmware/sddc-support/sos --restore-backup --backup-file <path>"),
      e(4, "Verify SDDC Manager comes online"),
      e(5, "Validate inventory matches environment"),
      l("vCenter Recovery:"),
      e(1, "Deploy new vCenter from ISO/OVA"),
      e(2, "Restore from file-based backup"),
      e(3, "Reconcile with SDDC Manager:"),
      ...g('curl -X POST "https://<sddc-manager>/v1/vcf-services/vcenter/<id>/validate"'),
      u(r.medium),
    ],
  };
}
function Y(t) {
  return {
    properties: {},
    children: [
      v(),
      h("8. Incident Response and Troubleshooting"),
      new _({
        text: "Use this section for structured problem resolution and escalation.",
        spacing: {
          after: r.medium,
        },
      }),
      i("8.1 Severity Classification"),
      w({
        width: {
          size: 100,
          type: C.PERCENTAGE,
        },
        rows: [
          a(["Severity", "Definition", "Response Time", "Escalation"], {
            isHeader: true,
          }),
          a(["SEV-1", "Production down, no workaround", "15 minutes", "Immediate - all hands"]),
          a(["SEV-2", "Major impact, workaround exists", "1 hour", "Platform lead + vendor"]),
          a(["SEV-3", "Minor impact", "4 hours", "On-call engineer"]),
          a(["SEV-4", "Low impact, scheduled fix", "Next business day", "Standard queue"]),
        ],
      }),
      u(r.small),
      i("8.2 Common Issues and Resolution"),
      l("SDDC Manager Task Stuck:"),
      e(1, "Identify stuck task in SDDC Manager > Tasks"),
      e(2, "SSH to SDDC Manager as vcf user"),
      e(3, "Restart services:"),
      ...g(`sudo systemctl restart operationsmanager
sudo systemctl restart commonsvc`),
      e(4, "If task remains stuck, use API to remove:"),
      ...g('curl -X DELETE "https://<sddc-manager>/v1/tasks/<task-id>" -H "Authorization: Bearer $TOKEN"'),
      l("SDDC Manager UI Inaccessible (502 Error):"),
      e(1, "SSH to SDDC Manager"),
      e(2, "Check service status:"),
      ...g(`systemctl status nginx
systemctl status domainmanager`),
      e(3, "Review logs:"),
      ...g("tail -100 /var/log/vmware/vcf/domainmanager/domainmanager.log"),
      e(4, "Restart services if needed:"),
      ...g(`systemctl restart domainmanager
systemctl restart nginx`),
      l('Host Shows "Error" in SDDC Manager:'),
      e(1, "Check host connectivity from vCenter"),
      e(2, "Verify credentials sync:"),
      ...g(`curl -X PATCH "https://<sddc-manager>/v1/hosts/<host-id>" -d '{"operationType":"CREDENTIAL_UPDATE"}'`),
      e(3, "If persists, re-commission host (non-destructive)"),
      i("8.3 Log Collection for Support"),
      l("SoS Utility (Support Bundle):"),
      e(1, "SSH to SDDC Manager as vcf user"),
      e(2, "Run SoS utility:"),
      ...g(`sudo /opt/vmware/sddc-support/sos --health-check
sudo /opt/vmware/sddc-support/sos --collect-all-logs`),
      e(3, "Bundle is created in /var/log/vmware/vcf/support-bundle/"),
      e(4, "Upload to Broadcom support case"),
      u(r.medium),
    ],
  };
}
function ee(t) {
  var o;
  const n = ((o = t.managementDomain.clusters) == null ? undefined : o.reduce((s, c) => s + c.hostCount, 0)) || 4;
  return {
    properties: {},
    children: [
      v(),
      h("9. Shutdown and Startup Procedures"),
      new _({
        text: "Use these procedures for planned maintenance requiring full or partial environment shutdown.",
        spacing: {
          after: r.medium,
        },
      }),
      p(
        "WARNING",
        "Full stack shutdown causes complete service outage. Ensure proper authorization and communication.",
      ),
      i("9.1 Graceful Shutdown Sequence"),
      l("Step 1: Shutdown Workloads"),
      e(1, "Notify users of maintenance window"),
      e(2, "Gracefully shutdown all workload VMs"),
      e(3, "Or migrate workloads to alternate infrastructure"),
      l("Step 2: Shutdown Workload Domain Components"),
      e(4, "Shutdown workload domain vCenter (if separate)"),
      e(5, "Shutdown workload domain ESX hosts"),
      l("Step 3: Shutdown Management Domain"),
      e(6, "Shutdown VCF Operations VMs (if deployed)"),
      e(7, "Shutdown NSX Edge VMs"),
      e(8, "Shutdown NSX Manager VMs (all 3)"),
      e(9, "Shutdown vCenter Server"),
      e(10, "Shutdown SDDC Manager"),
      e(11, `Place ${n} ESX hosts in maintenance mode`),
      e(12, "Shutdown ESX hosts"),
      i("9.2 Startup Sequence"),
      l("Step 1: Start Management Infrastructure"),
      e(1, "Power on ESX hosts"),
      e(2, "Exit maintenance mode on all hosts"),
      e(3, "Wait for vSAN to rebuild (if applicable)"),
      e(4, "Power on vCenter Server VM"),
      e(5, "Verify vCenter services are running"),
      e(6, "Power on SDDC Manager VM"),
      e(7, "Verify SDDC Manager UI accessible"),
      l("Step 2: Start Network Layer"),
      e(8, "Power on NSX Manager VMs (all 3)"),
      e(9, "Wait for NSX cluster to form"),
      e(10, "Power on NSX Edge VMs"),
      e(11, "Verify network connectivity"),
      l("Step 3: Start Workloads"),
      e(12, "Power on workload domain vCenter (if separate)"),
      e(13, "Power on workload domain ESX hosts"),
      e(14, "Power on VCF Operations VMs"),
      e(15, "Power on workload VMs"),
      e(16, "Verify all services operational"),
      u(r.medium),
    ],
  };
}
function te(t) {
  var o;
  var s;
  var c;
  var d;
  var S;
  var y;
  var k;
  var N;
  const n =
    ((d =
      (c = (s = (o = t.enterpriseConfig) == null ? undefined : o.nsxAdvanced) == null ? undefined : s.edgeClusters) ==
      null
        ? undefined
        : c[0]) == null
      ? undefined
      : d.memberCount) || 2;
  return {
    properties: {},
    children: [
      v(),
      h("10. Network Operations (NSX)"),
      new _({
        text: "NSX provides software-defined networking for VCF. This section covers common network operations.",
        spacing: {
          after: r.medium,
        },
      }),
      i("10.1 Transport Node Management"),
      l("Verify Transport Node Status:"),
      e(1, "In NSX Manager, go to System > Fabric > Nodes > Host Transport Nodes"),
      e(2, 'All nodes should show "Success" configuration state'),
      e(3, 'Check N-VDS status shows "Up"'),
      ...g("get host-switches", "From NSX Manager CLI:"),
      i("10.2 Edge Cluster Operations"),
      new _({
        text: `This environment has ${n} Edge node(s) providing north-south routing and services.`,
        spacing: {
          after: r.small,
        },
      }),
      l("Edge Failover Test:"),
      e(1, "Identify active edge for Tier-0 gateway"),
      e(2, "In NSX Manager, go to System > Fabric > Nodes > Edge Transport Nodes"),
      e(3, 'Select active edge and click "Actions > Maintenance Mode"'),
      e(4, "Verify failover to standby edge"),
      e(5, "Test connectivity through Tier-0"),
      e(6, "Exit maintenance mode on original edge"),
      i("10.3 Distributed Firewall"),
      l("Review DFW Rule Hit Counts:"),
      e(1, "Go to Security > Distributed Firewall"),
      e(2, "Review rule hit counts - unused rules may indicate misconfiguration"),
      e(3, "Check for denied traffic in Security > Network Detection and Response"),
      l("Emergency: Disable DFW (use with caution):"),
      p("WARNING", "Disabling DFW removes all micro-segmentation. Use only for troubleshooting."),
      ...g("set firewall status disabled", "From NSX Manager CLI:"),
      ...((((N =
        (k =
          (y = (S = t.enterpriseConfig) == null ? undefined : S.multiRackNetwork) == null
            ? undefined
            : y.spineConfig) == null
          ? undefined
          : k.switches) == null
        ? undefined
        : N.length) ?? 0) > 0
        ? [
            i("Multi-Rack Backplane Monitoring"),
            new _({
              text: "This design uses a multi-rack topology with spine switches. 100Gbps spine uplinks are the common baseline for east-west-heavy deployments; lower speeds (25G/40G) function but should be monitored for congestion under heavy workloads.",
              spacing: {
                after: r.small,
              },
            }),
            e(1, "Monitor spine switch uplink utilisation via switch management interface or SNMP"),
            e(2, "Alert if sustained utilisation exceeds 70% on any spine uplink"),
            e(3, "Review east-west traffic patterns using NSX Flow Monitoring"),
            p(
              "TIP",
              "If spine uplinks are below 100Gbps and utilisation is consistently high, plan an upgrade to 100G optics and cabling during the next maintenance window.",
            ),
          ]
        : []),
      u(r.medium),
    ],
  };
}
function ae(t) {
  const n = t.managementDomain;
  const o = [
    ...new Set(
      n.clusters.map((d) => {
        var S;
        var y;
        return (
          ((S = d.storageType) == null ? undefined : S.type) ??
          ((y = n.storageType) == null ? undefined : y.type) ??
          "vsan-esa"
        );
      }),
    ),
  ];
  const s = o.join(" / ");
  if (o.some((d) => d.includes("vsan"))) {
    return {
      properties: {},
      children: [
        v(),
        h("11. Storage Operations (vSAN)"),
        new _({
          text: "vSAN provides hyper-converged storage. This section covers common vSAN operations.",
          spacing: {
            after: r.medium,
          },
        }),
        i("11.1 vSAN Health Monitoring"),
        l("Daily Health Check:"),
        e(1, "In vSphere Client, select vSAN cluster"),
        e(2, "Go to Monitor > vSAN > Skyline Health"),
        e(3, "Review all categories - all should be green"),
        e(4, "Address any yellow or red items"),
        l("Key Health Checks:"),
        w({
          width: {
            size: 100,
            type: C.PERCENTAGE,
          },
          rows: [
            a(["Check", "Healthy State", "Action if Failed"], {
              isHeader: true,
            }),
            a(["Cluster Health", "All hosts contributing", "Check network, rebuild cluster"]),
            a(["Data Health", "All objects accessible", "Run repair, add capacity"]),
            a(["Network Health", "vSAN network operational", "Check vmkernel ports"]),
            a(["Disk Health", "All disks healthy", "Replace failed disk"]),
          ],
        }),
        u(r.small),
        i("11.2 Host Maintenance with vSAN"),
        p("NOTE", "vSAN requires data migration before host maintenance. Allow adequate time."),
        l("Put Host in Maintenance Mode:"),
        e(1, "Right-click host > Maintenance Mode > Enter Maintenance Mode"),
        e(
          2,
          "Select vSAN data migration option:",
          "Full data migration (safest), Ensure accessibility, or No data migration",
        ),
        e(3, "Wait for data evacuation to complete"),
        e(4, "Perform maintenance"),
        e(5, "Exit maintenance mode"),
        e(6, "Monitor resync progress in vSAN health"),
        i("11.3 Disk Replacement"),
        l("Replace Failed Disk:"),
        e(1, "Identify failed disk in vSAN health"),
        e(2, "In vSphere Client, go to host > Configure > vSAN > Disk Management"),
        e(3, "Remove failed disk from disk group"),
        e(4, "Physically replace disk"),
        e(5, "Claim new disk to disk group"),
        e(6, "Monitor rebalancing in vSAN health"),
        u(r.medium),
      ],
    };
  } else {
    return {
      properties: {},
      children: [
        v(),
        h("11. Storage Operations"),
        new _({
          text: `This environment uses ${s.toUpperCase()} storage. Refer to your storage vendor documentation for operational procedures.`,
          spacing: {
            after: r.medium,
          },
        }),
        new _({
          text: "Key considerations:",
          spacing: {
            after: r.small,
          },
        }),
        m("Monitor datastore capacity via vCenter"),
        m("Coordinate maintenance windows with storage team"),
        m("Ensure storage paths are redundant"),
        m("Test failover scenarios periodically"),
        u(r.medium),
      ],
    };
  }
}
function ne(t) {
  const n = t ? I(t, 9) : false;
  const o = [
    ["SDDC Manager", "dcli +server localhost +skip system-status current", "Check system health"],
    ["SDDC Manager", "dcli +server localhost +skip system-status detailed", "Detailed component status"],
    ["SDDC Manager", "systemctl status domainmanager", "Check domain manager service"],
    ["SDDC Manager", "/opt/vmware/sddc-support/sos --health-check", "Run health diagnostics"],
    ["SDDC Manager", "/opt/vmware/sddc-support/sos --collect-all-logs", "Collect support bundle"],
    ["vCenter", "service-control --status --all", "Check all vCenter services"],
    ["vCenter", "service-control --start --all", "Start all services"],
    ["vCenter", "/usr/lib/vmware-vmdir/bin/vdcadmintool", "SSO admin password reset"],
    ["NSX Manager", "get cluster status", "Check cluster health"],
    ["NSX Manager", "get edge-clusters status", "Check edge cluster status"],
    ["NSX Manager", "get logical-routers", "List Tier-0/Tier-1 routers"],
    ["NSX Manager", "set firewall status enabled|disabled", "Toggle DFW"],
    ["ESX", "esxcli system version get", "Check ESX version"],
    ["ESX", "esxcli vsan health cluster get", "Check vSAN health"],
    ["ESX", "esxcli network nic list", "List physical NICs"],
    ["ESX", "esxcli storage vmfs extent list", "List datastores"],
    ["ESX", "vim-cmd hostsvc/maintenance_mode_enter", "Enter maintenance mode"],
    ["ESX", "vim-cmd hostsvc/maintenance_mode_exit", "Exit maintenance mode"],
  ];
  if (!n) {
    o.push(
      ["ESX", "esxcli hardware ipmi bmc get", "Check CIM/SFCB hardware monitoring"],
      ["vCenter", "esxcli storage vflash cache stats get", "Storage DRS cache stats"],
    );
  }
  if (n) {
    o.push(["ESX", "esxcli software vib list --rebooting-image", "Check vLCM image compliance"]);
  }
  return {
    properties: {},
    children: [
      v(),
      h("Appendix A: CLI Quick Reference"),
      new _({
        text: `Common CLI commands for VCF ${t || ""} component management:`,
        spacing: {
          after: r.small,
        },
      }),
      ...(n
        ? [
            p(
              "NOTE",
              "VCF 9.0+ removes: CIM/SFCB providers, vSphere Trust Authority, Storage DRS, NPIV, Integrated Windows Authentication, vLCM Baselines (replaced by vLCM Images), and RoCE v1. Commands for these features are excluded from this reference.",
            ),
          ]
        : []),
      w({
        width: {
          size: 100,
          type: C.PERCENTAGE,
        },
        rows: [
          a(["Component", "Command", "Purpose"], {
            isHeader: true,
          }),
          ...o.map(([s, c, d]) => a([s, c, d])),
        ],
      }),
      u(r.medium),
    ],
  };
}
function re() {
  const t = [
    ["SDDC Manager", "/var/log/vmware/vcf/domainmanager/", "Domain manager logs"],
    ["SDDC Manager", "/var/log/vmware/vcf/operationsmanager/", "Operations manager logs"],
    ["SDDC Manager", "/var/log/vmware/vcf/lcm/", "Lifecycle manager logs"],
    ["SDDC Manager", "/var/log/vmware/vcf/commonsvcs/", "Common services logs"],
    ["vCenter", "/var/log/vmware/vpxd/", "vCenter server logs"],
    ["vCenter", "/var/log/vmware/vsan-health/", "vSAN health service logs"],
    ["vCenter", "/var/log/vmware/sso/", "SSO/identity logs"],
    ["NSX Manager", "/var/log/proton/", "NSX management plane logs"],
    ["NSX Manager", "/var/log/nsx-syslog/", "NSX syslog"],
    ["NSX Manager", "/var/log/corfu/", "NSX database logs"],
    ["ESX", "/var/log/vmkernel.log", "VMkernel logs"],
    ["ESX", "/var/log/hostd.log", "Host daemon logs"],
    ["ESX", "/var/log/vsantraces/", "vSAN trace logs"],
  ];
  return {
    properties: {},
    children: [
      v(),
      h("Appendix B: Log File Locations"),
      new _({
        text: "Key log files for troubleshooting:",
        spacing: {
          after: r.medium,
        },
      }),
      w({
        width: {
          size: 100,
          type: C.PERCENTAGE,
        },
        rows: [
          a(["Component", "Log Path", "Contents"], {
            isHeader: true,
          }),
          ...t.map(([n, o, s]) => a([n, o, s])),
        ],
      }),
      u(r.small),
      p("TIP", 'Use "tail -f <logfile>" to monitor logs in real-time during troubleshooting.'),
      u(r.medium),
    ],
  };
}
function oe(t) {
  var c;
  var d;
  var S;
  const n = (c = t.enterpriseConfig) == null ? undefined : c.stretchedCluster;
  const o = ((d = n == null ? undefined : n.preferredSite) == null ? undefined : d.name) || "Preferred Site";
  const s = ((S = n == null ? undefined : n.secondarySite) == null ? undefined : S.name) || "Secondary Site";
  return {
    properties: {},
    children: [
      v(),
      h("Stretched vSAN Cluster Operations"),
      new _({
        text: `This design uses a stretched vSAN cluster across ${o} and ${s}. The following procedures are specific to stretched cluster maintenance.`,
        spacing: {
          after: r.medium,
        },
      }),
      i("Site Failover Procedure"),
      e(1, `Verify witness host connectivity from both ${o} and ${s}`),
      e(2, "In vCenter, navigate to vSAN > Stretched Cluster > Monitor"),
      e(3, "If a site is down, verify witness quorum and data accessibility"),
      e(4, "For planned maintenance: place site hosts in maintenance mode sequentially"),
      p("WARNING", "Never put all hosts from both sites in maintenance mode simultaneously."),
      i("Witness Host Maintenance"),
      e(1, "Verify vSAN cluster health is green"),
      e(2, "Evacuate the witness — data redundancy is temporarily reduced"),
      e(3, "Perform maintenance on witness host"),
      e(4, "Re-add witness and verify component sync completes"),
      u(r.medium),
    ],
  };
}
function se(t) {
  return {
    properties: {},
    children: [
      v(),
      h("NSX VPC Operations"),
      new _({
        text: "This design uses NSX VPC networking. The following procedures cover VPC-specific operations.",
        spacing: {
          after: r.medium,
        },
      }),
      i("Creating a New VPC"),
      e(1, "In NSX Manager, navigate to Networking > VPCs"),
      e(2, "Select the target Project"),
      e(3, 'Click "Add VPC" and configure subnets (Public, Private-VPC, or Private-TGW)'),
      e(4, "Assign transit gateway for external connectivity"),
      e(5, "Configure NAT rules if required"),
      i("Transit Gateway Maintenance"),
      e(1, "Check transit gateway health via NSX API or UI"),
      e(2, "Review routing table for unexpected entries"),
      e(3, "Verify NAT translations are functioning"),
      p("NOTE", "Changes to transit gateways affect all VPCs connected through them."),
      i("T0 Gateway HA Mode"),
      new _({
        text: "VPC mode requires Tier-0 gateways to use Active/Standby HA mode. Active/Active T0 breaks VPC gateway NAT rules because stateful NAT sessions cannot be distributed across both nodes.",
        spacing: {
          after: r.small,
        },
      }),
      e(1, "In NSX Manager, navigate to Networking > Tier-0 Gateways"),
      e(2, 'Verify each T0 gateway shows "Active Standby" HA Mode'),
      e(3, 'If a T0 shows "Active Active", reconfigure before enabling VPC networking'),
      p(
        "WARNING",
        "Changing T0 HA mode from Active/Active to Active/Standby causes a brief traffic interruption. Schedule during a maintenance window.",
      ),
      u(r.medium),
    ],
  };
}
function ie(t) {
  var s;
  var c;
  const n = (((c = (s = t.fleetConfig) == null ? undefined : s.vcfInstances) == null ? undefined : c.length) || 0) + 1;
  const o = H(t.version ?? "") ? "VCF Management Services (VCFMS)" : "Fleet Manager";
  return {
    properties: {},
    children: [
      v(),
      h("Fleet Management Operations"),
      new _({
        text: `This design manages a fleet of ${n} VCF instances. The following procedures cover fleet-specific operations.`,
        spacing: {
          after: r.medium,
        },
      }),
      i("Fleet Health Check"),
      e(1, `Log into ${o}`),
      e(2, 'Verify all instances report "Connected" status'),
      e(3, "Review fleet-wide alerts and compliance status"),
      e(4, "Check version consistency across instances"),
      i("Adding a New Instance to Fleet"),
      e(1, "Deploy new VCF instance with standard bring-up"),
      e(2, `Register instance with ${o} using SDDC Manager FQDN`),
      e(3, `Verify connectivity and health status in ${o}`),
      p("NOTE", "All instances in a fleet should run compatible VCF versions."),
      u(r.medium),
    ],
  };
}
function ce(t) {
  const o =
    t.workloadDomains
      .filter((s) =>
        s.clusters.some((c) => {
          var d;
          if ((d = c.supervisorCluster) == null) {
            return undefined;
          } else {
            return d.enabled;
          }
        }),
      )
      .map((s) => s.name ?? "Workload")
      .join(", ") || "configured workload domains";
  return {
    properties: {},
    children: [
      v(),
      h("Supervisor Cluster Operations"),
      new _({
        text: `This design enables vSphere Supervisor on ${o}. The following procedures cover Supervisor health monitoring, control plane management, and VKS cluster lifecycle.`,
        spacing: {
          after: r.medium,
        },
      }),
      i("Supervisor Health Monitoring"),
      e(1, "In vCenter, navigate to Workload Management > Supervisors"),
      e(2, 'Verify each Supervisor shows "Running" status with green health indicators'),
      e(3, "Check control plane VM status: all CP VMs should be powered on and responsive"),
      e(4, "Review Supervisor events for certificate expiry warnings or API server errors"),
      ...g(
        "kubectl get nodes --kubeconfig /path/to/supervisor-kubeconfig",
        "Verify Supervisor API server connectivity and node readiness",
      ),
      i("Control Plane VM Status Checks"),
      e(1, "In vCenter, locate Supervisor control plane VMs (named SupervisorControlPlaneVM)"),
      e(2, "Verify CPU and memory usage are within expected thresholds"),
      e(3, "Check VM storage consumption against allocated datastore capacity"),
      e(4, "For HA deployments, confirm all 3 CP VMs are running across separate hosts"),
      p(
        "WARNING",
        "Never manually power off or snapshot Supervisor control plane VMs. Use Workload Management UI for all lifecycle operations.",
      ),
      i("VKS Cluster Lifecycle"),
      l("Create a VKS Cluster"),
      e(1, "Ensure a vSphere Namespace exists with appropriate resource quotas and VM classes"),
      e(2, "Apply a ClusterClass-based Cluster manifest via kubectl to the Supervisor"),
      e(3, "Monitor provisioning: kubectl get cluster,machine -A --watch"),
      e(4, 'Retrieve kubeconfig: kubectl get secret <cluster>-kubeconfig -o jsonpath="{.data.value}" | base64 -d'),
      l("Scale a VKS Cluster"),
      e(1, "Edit the MachineDeployment replica count or patch the Cluster topology"),
      e(2, "Monitor new Machine objects and their provisioning status"),
      l("Upgrade a VKS Cluster"),
      e(1, "Verify the target Kubernetes version is available in the Supervisor content library"),
      e(2, "Update the Cluster manifest with the new version"),
      e(3, "Monitor the rolling upgrade — control plane nodes upgrade first, then workers"),
      p(
        "TIP",
        "Always upgrade Supervisor before upgrading VKS clusters. VKS clusters cannot run a newer Kubernetes version than the Supervisor supports.",
      ),
      i("Namespace Network Management (NSX VPC)"),
      new _({
        text: "When using NSX VPC networking, each Supervisor namespace can have its own ingress and egress CIDR blocks. These CIDRs define the IP address space for workload traffic entering and leaving the namespace. This section applies only to Supervisors configured with the NSX VPC networking stack.",
        spacing: {
          after: r.small,
        },
      }),
      l("Verify Namespace CIDR Allocation"),
      e(1, "In vCenter, navigate to Workload Management > Namespaces"),
      e(2, "Select the target namespace and review Network Configuration"),
      e(3, "Verify Ingress and Egress CIDRs do not overlap with other namespaces or infrastructure subnets"),
      l("Reclaim IP Addresses"),
      e(1, "Delete unused Services and Ingress objects within the namespace"),
      e(2, "Verify IP pool utilisation via NSX Manager VPC subnet view"),
      e(3, "If CIDR exhaustion is imminent, plan namespace expansion or workload redistribution"),
      p(
        "NOTE",
        "Namespace CIDRs are immutable after Supervisor activation. To change a CIDR, delete and recreate the namespace.",
      ),
      u(r.medium),
    ],
  };
}
function le(t) {
  const n = [
    ["Core VCF Operations", true],
    ["Health Monitoring", true],
    ["Certificate Management", true],
    ["Password Management", true],
    ["Lifecycle/Patching", true],
    ["Capacity Management", true],
    ["Backup & Recovery", true],
    ["Incident Response", true],
    ["Shutdown/Startup", true],
    ["Network Operations", true],
    ["Storage Operations", true],
    ["Stretched vSAN Cluster", t.stretchedVSAN],
    ["NSX VPC Networking", t.vpc],
    ["VCF Fleet Management", t.fleet],
    ["NSX Federation", t.federation],
    ["Availability Zones", t.availabilityZones],
    ["Site Protection/DR", t.siteProtection],
    ["VCF Automation", t.automation],
    ["Supervisor & VKS", t.vks],
  ];
  return {
    properties: {},
    children: [
      v(),
      h("Appendix C: Runbook Coverage Manifest"),
      new _({
        text: 'This runbook covers the features configured in this design. Sections marked "Included" have detailed procedures. Features not enabled are excluded.',
        spacing: {
          after: r.medium,
        },
      }),
      w({
        width: {
          size: 100,
          type: C.PERCENTAGE,
        },
        rows: [
          a(["Feature", "Status"], {
            isHeader: true,
          }),
          ...n.map(([o, s]) => a([o, s ? "✅ Included" : "— Not applicable"])),
        ],
      }),
      u(r.medium),
    ],
  };
}
export { he as exportToWordRunbook, B as exportToWordRunbookBlob };
