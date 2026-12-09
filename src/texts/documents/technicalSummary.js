/*
 * Swedish for the Technical Summary (LLD): host and appliance addressing, networks, DNS and NTP,
 * resource summary, and the optional sections for workload domains, storage, NSX, availability
 * zones, multi-rack, fleet and disaster recovery. See ../documentTexts.js for the house style.
 */

const KEEP = (...texts) => Object.fromEntries(texts.map((t) => [t, t]));

export const TECHNICAL_SUMMARY_TEXTS = {
  ...KEEP(
    "SDDC Manager",
    "vCenter Server",
    "NSX Manager",
    "NSX Edge",
    "VCF Operations",
    "VCF Automation",
    "VCF Management Services",
    "VCF Operations for Networks",
    "HA (High Availability)",
    "AVI Load Balancer",
    "Kerberos Realm",
    "Kerberos KDC",
    "Advertise Connected Segments",
    "Advertise Static Routes",
    "Advertise NAT IPs",
    "Advertise LB VIPs",
    "Transit Gateway",
    "Distributed Firewall (DFW)",
    "Fleet Manager",
    "Global Managers",
    "Local Managers",
    "Multiple Points in Time (MPIT)",
    "RPO (min)",
    "RTO (min)",
    "{name} - LLD",
  ),

  // ---------- document frame ----------------------------------------------------------------
  "IP Allocations & Deployment Specifications": "IP-adresser och installationsspecifikation",
  "Document Overview": "Om dokumentet",
  "This Low-Level Design (LLD) document provides the implementation details for the VCF deployment including IP address allocations, hostname configurations, and network specifications required for deployment.":
    "Det här dokumentet (Low-Level Design, LLD) beskriver detaljerna som behövs för att installera VCF: IP-adresser, hostnamn och nätverkskonfiguration.",
  "Deployment Summary": "Sammanfattning av installationen",
  "Management Domain Clusters": "Kluster i management domain",

  // ---------- hosts -----------------------------------------------------------------------------
  "ESX Host Configuration": "Konfiguration av ESX-hostar",
  "This section details the hostname and IP address configuration for all ESX hosts in the deployment.":
    "Avsnittet listar hostnamn och IP-adresser för alla ESX-hostar i installationen.",
  "Cluster: {name}": "Kluster: {name}",
  "Workload Domain: {name}": "Workload domain: {name}",
  "CPU Sockets": "CPU-socklar",
  "Total Cores": "Totalt antal kärnor",
  "Mgmt IP": "Mgmt-IP",
  "vMotion IP": "vMotion-IP",
  "vSAN IP": "vSAN-IP",
  "VTEP IP": "VTEP-IP",
  "[vSAN IP]": "[vSAN-IP]",
  "[VTEP IP]": "[VTEP-IP]",
  "Mgmt VLAN": "Mgmt-VLAN",
  "Mgmt Subnet": "Mgmt-subnät",
  "Mgmt Gateway": "Mgmt-gateway",
  "Management IP": "Management-IP",
  "Host {n}": "Host {n}",
  "[Host {n} FQDN]": "[FQDN för host {n}]",
  "[{name} {n} FQDN]": "[FQDN för {name} {n}]",
  "[Management IP]": "[Management-IP]",
  "[Subnet]": "[Subnät]",
  "[Gateway]": "[Gateway]",
  "[vMotion IP]": "[vMotion-IP]",

  // ---------- appliances --------------------------------------------------------------------------
  "Management Domain Appliances": "Appliances i management domain",
  "This section details the IP address and hostname configuration for all VCF management appliances.":
    "Avsnittet listar IP-adresser och hostnamn för alla management-appliances i VCF.",
  "This section details the IP address configuration for appliances in each workload domain.":
    "Avsnittet listar IP-adresserna för appliances i varje workload domain.",
  Node: "Nod",
  "Node {n}": "Nod {n}",
  "Subnet Mask": "Nätmask",
  "NSX Manager Cluster": "NSX Manager-kluster",
  "NSX Edge Nodes": "NSX Edge-noder",
  "Excluded Addresses": "Undantagna adresser",
  "IP Range (CIDR)": "IP-intervall (CIDR)",
  "(allocate /28 — 12 IPs min, /27 for 30)": "(tilldela /28 för minst 12 IP-adresser, /27 för 30)",
  "Fleet FQDN": "FQDN för fleet",
  "Instance FQDN": "FQDN för instans",
  "Runtime FQDN": "FQDN för runtime",
  "Supervisor Control Plane": "Supervisor control plane",
  "<Allocated by Supervisor>": "<Tilldelas av Supervisor>",
  "Model: {model}": "Modell: {model}",
  "High Availability (3 CP nodes)": "High Availability (3 CP-noder)",
  "Simple (1 CP node)": "Simple (1 CP-nod)",

  // ---------- operations and automation -----------------------------------------------------------
  "Overview of VCF Operations and Automation components, their deployment modes, and resource footprint.":
    "Översikt över komponenterna i VCF Operations och VCF Automation: installationsläge och resursbehov.",
  "Global Model": "Övergripande modell",
  "Per-Component Override": "Avvikelse per komponent",
  "Component Status": "Status per komponent",
  Excluded: "Ingår inte",
  "Not Configured": "Inte konfigurerad",
  "Automation Use Cases": "Användningsfall för automation",
  "Configured Use Cases": "Konfigurerade användningsfall",

  // ---------- storage -----------------------------------------------------------------------------
  "Detailed storage configuration for all clusters in the deployment.":
    "Lagringskonfigurationen för alla kluster i installationen.",
  "Management Domain Storage": "Lagring i management domain",
  "Storage Devices": "Lagringsenheter",
  "NVMe Endurance (DWPD)": "NVMe-uthållighet (DWPD)",
  "NVMe Device Size (GB)": "Storlek per NVMe-enhet (GB)",
  "NVMe Tier (GB)": "NVMe-nivå (GB)",
  "Raw Storage per Host (TB)": "Rå lagring per host (TB)",
  "Raw Capacity per Host (TB)": "Rå kapacitet per host (TB)",
  "External Storage (TB)": "Extern lagring (TB)",
  "Disaggregated Storage Clusters": "Disaggregerade lagringskluster",
  "NFS Export Path": "Exportsökväg för NFS",
  "Datastore Name": "Datastore-namn",

  // ---------- networks ----------------------------------------------------------------------------
  "Network Configuration": "Nätverkskonfiguration",
  "Detailed network segment configuration for the VCF deployment.": "Konfigurationen av nätverkssegmenten i VCF.",
  "NSX Architecture": "NSX-arkitektur",
  "Management Network": "Management-nätverk",
  "Network Name": "Nätverksnamn",
  "vMotion Network": "vMotion-nätverk",
  "vSAN Network": "vSAN-nätverk",
  "NSX Overlay (TEP) Network": "NSX overlay-nätverk (TEP)",
  "Edge Uplink Network": "Edge uplink-nätverk",
  "Edge TEP Network": "Edge TEP-nätverk",
  "VM Networks": "VM-nätverk",

  // ---------- NSX -------------------------------------------------------------------------------
  "NSX Advanced Networking": "Avancerad nätverkskonfiguration i NSX",
  "Advanced NSX networking configuration including gateways, edge clusters, VPCs, and security policies.":
    "Avancerad nätverkskonfiguration i NSX: gateways, Edge-kluster, VPC:er och säkerhetspolicyer.",
  "{name} NSX Configuration": "NSX-konfiguration för {name}",
  "Edge Nodes": "Edge-noder",
  "Transport Zones": "Transport zones",
  "Failover Mode": "Failover-läge",
  Subnets: "Subnät",
  "Next Hops": "Next hops",
  "NAT Rules": "NAT-regler",
  Translated: "Översatt",
  "NSX Segments": "NSX-segment",
  "VPC Projects": "VPC-projekt",
  "VPC Count": "Antal VPC:er",
  "E-W Firewall": "Öst-västlig brandvägg",
  Services: "Tjänster",
  Logged: "Loggas",
  Members: "Medlemmar",

  // ---------- stretched cluster -------------------------------------------------------------------
  "Configuration for stretched vSAN clusters spanning multiple sites with witness host.":
    "Konfigurationen för stretched vSAN cluster över flera siter med witness-host.",
  "Compute and storage span {a} and {b} as a single stretched vSAN cluster":
    "Compute och lagring sträcker sig över {a} och {b} som ett stretched vSAN cluster",
  "Compute and storage span {a} and {b} as a single stretched vSAN cluster.":
    "Compute och lagring sträcker sig över {a} och {b} som ett stretched vSAN cluster.",
  "the vSAN witness runs in {place}": "vSAN witness körs i {place}",
  "the inter-site link must sustain ≤{n} ms RTT at ≥{m} Gbps":
    "länken mellan siterna ska klara högst {n} ms RTT och minst {m} Gbps",
  "the inter-site link must sustain ≤{n} ms RTT": "länken mellan siterna ska klara högst {n} ms RTT",
  "the preferred site": "preferred site",
  "the secondary site": "secondary site",
  "a third failure domain": "en tredje failure domain",
  "Per-Cluster Stretch Configuration": "Stretched-konfiguration per kluster",
  "Witness Override": "Avvikande witness",

  // ---------- availability zones and multi-rack ----------------------------------------------------
  "Availability zone configuration for workload distribution and fault isolation.":
    "Konfigurationen av availability zones, som fördelar workloads och isolerar fel.",
  "Zone Distribution Policy": "Policy för fördelning över zoner",
  "VM Placement": "VM-placering",
  "Data Redundancy": "Dataredundans",
  "Rack Count": "Antal rack",
  "Network Latency to Other Zones (ms)": "Nätverkslatens till andra zoner (ms)",
  "Uplink Bandwidth (Gbps)": "Bandbredd för uplink (Gbps)",
  "Rack Name": "Racknamn",
  "Row Position": "Placering i raden",
  "Power Circuit": "Strömkrets",
  "ToR Switch {n}": "ToR-switch {n}",
  "Uplink Speed (Gbps)": "Hastighet för uplink (Gbps)",
  "Physical network topology and cross-rack interconnect configuration.":
    "Den fysiska nätverkstopologin och hur racken är sammankopplade.",
  "Topology Type": "Topologityp",
  "Cross-Rack VLANs": "VLAN mellan rack",

  // ---------- fleet ---------------------------------------------------------------------------------
  "Fleet Topology": "Fleet-topologi",
  "VCF fleet configuration and all VCF instances.": "Konfigurationen av VCF-fleeten och alla VCF-instanser.",
  "VCF fleet configuration including fleet manager and all VCF instances.":
    "Konfigurationen av VCF-fleeten, med Fleet Manager och alla VCF-instanser.",
  Placement: "Placering",
  "Stretched (2 sites + witness)": "Stretched (2 siter och witness)",
  "Single site": "En site",
  "VCF Instance": "VCF-instans",
  Registered: "Registrerad",
  "Stretched Networks": "Utsträckta nätverk",

  // ---------- DNS, NTP and resources ----------------------------------------------------------------
  "DNS & NTP Configuration": "DNS och NTP",
  "Primary DNS Server": "Primär DNS-server",
  "Secondary DNS Server": "Sekundär DNS-server",
  "NTP Server {n}": "NTP-server {n}",
  "Resource Summary": "Resurssammanställning",
  "Total Usable Storage (TB)": "Total användbar lagring (TB)",
  "Per-Domain Resource Breakdown": "Resurser per domän",
  "Per-Instance Resource Summary": "Resurser per instans",
  "Raw Storage (TB)": "Rå lagring (TB)",
  "Usable Storage (TB)": "Användbar lagring (TB)",
  "Effective Memory (GB)": "Effektivt minne (GB)",
  "Effective Memory (GB) {note}": "Effektivt minne (GB) {note}",
  "Total Effective Memory (GB)": "Totalt effektivt minne (GB)",
  "Total Effective Memory (GB) {note}": "Totalt effektivt minne (GB) {note}",
  "Appliance Resource Requirements": "Resursbehov för appliances",
  "Appliance vCPU": "vCPU för appliances",
  "Appliance RAM (GB)": "RAM för appliances (GB)",
  "Appliance Storage (GB)": "Lagring för appliances (GB)",
  "Appliance Breakdown": "Appliances i detalj",
  "Fleet Totals": "Summa för fleeten",
  "Total Hosts (Fleet)": "Totalt antal hostar (fleet)",
  "Total pCPUs (Fleet)": "Totalt antal pCPU:er (fleet)",
  "Total RAM (GB) (Fleet)": "Totalt RAM (GB) (fleet)",
  "Total Usable Storage (TB) (Fleet)": "Total användbar lagring (TB) (fleet)",
  "Total Effective Memory (GB) (Fleet)": "Totalt effektivt minne (GB) (fleet)",
  "Total Effective Memory (GB) {note} (Fleet)": "Totalt effektivt minne (GB) {note} (fleet)",

  // ---------- disaster recovery ---------------------------------------------------------------------
  "Site Protection & Disaster Recovery": "Site-skydd och katastrofåterställning",
  "Disaster recovery configuration including replication, protection groups, and recovery plans.":
    "DR-konfigurationen: replikering, protection groups och recovery plans.",
  "Workloads are protected from {a} to {b}": "Workloads skyddas från {a} till {b}",
  "the replication target RPO is {n} minutes": "RPO-målet för replikeringen är {n} minuter",
  "the protected site": "den skyddade siten",
  "the recovery site": "återställningssiten",
  "Protection Overview": "Översikt över skyddet",
  "Replication Servers": "Replikeringsservrar",
  "RPO (minutes)": "RPO (minuter)",
  "Network Compression": "Nätverkskomprimering",
  Encryption: "Kryptering",
  "Protection Groups": "Protection groups",
  "Target Site": "Mål-site",
  "Recovery Plans": "Recovery plans",
  "Auto-Failover": "Automatisk failover",
};
