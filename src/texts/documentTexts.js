/*
 * The text of the exported Word documents in Swedish, keyed by the English text the exporters write.
 * See documentTranslate.js for how keys with {placeholders} match.
 *
 * Sections that only some documents or designs have live in ./documents/.
 *
 * Swedish house style: established English terms stay English with Swedish inflection (host, hostar,
 * workload, management domain, workload domain, control plane, appliance, deployment, site, siter),
 * product names and vSphere/NSX setting names and values stay as the product shows them, "ska" rather
 * than "skall" outside requirement statements, no long dashes. A value equal to its key keeps the text
 * in English on purpose.
 */

import { EXECUTIVE_BRIEF_TEXTS } from "./documents/executiveBrief.js";
import { HLD_OPTIONAL_TEXTS } from "./documents/hldOptional.js";
import { RUNBOOK_TEXTS } from "./documents/runbook.js";
import { TECHNICAL_SUMMARY_TEXTS } from "./documents/technicalSummary.js";

const KEEP = (...texts) => Object.fromEntries(texts.map((t) => [t, t]));

const MONTHS = {
  January: "januari",
  February: "februari",
  March: "mars",
  April: "april",
  May: "maj",
  June: "juni",
  July: "juli",
  August: "augusti",
  September: "september",
  October: "oktober",
  November: "november",
  December: "december",
};

export const DOCUMENT_TEXTS = {
  ...HLD_OPTIONAL_TEXTS,
  ...EXECUTIVE_BRIEF_TEXTS,
  ...TECHNICAL_SUMMARY_TEXTS,
  ...RUNBOOK_TEXTS,

  // A bullet item: the bullet stays, the item is translated on its own.
  "• {item}": "• {item}",

  // Unused phrases from the original executive summary (kept so the catalog covers the source).
  "The architecture approach": "Arkitekturvalet",
  "enables the organisation to": "gör det möjligt för organisationen att",
  "The compute configuration": "Compute-konfigurationen",
  "delivers business value by": "ger verksamhetsnytta genom att",
  "The storage strategy": "Lagringsstrategin",
  "supports business continuity through": "stödjer kontinuiteten genom",
  "The network design": "Nätverksdesignen",
  "reduces operational risk by": "minskar driftrisken genom att",
  "The security posture": "Säkerheten",
  "protects the business by": "skyddar verksamheten genom att",
  "The operational model": "Driftmodellen",
  "improves efficiency through": "ger effektivare drift genom",
  // ---------- terms that stay English -----------------------------------------------------------
  ...KEEP(
    "vSphere HA",
    "vSphere DRS",
    "DRS Automation Level",
    "Fully Automated",
    "Partially Automated",
    "Manual",
    "HA Admission Control",
    "Host Failures to Tolerate",
    "Cluster Resource Percentage",
    "Slot Policy",
    "Dedicated Failover Hosts",
    "Failures to Tolerate (FTT)",
    "Primary FTT (PFTT)",
    "Secondary FTT (SFTT)",
    "Site Affinity",
    "Force Provisioning",
    "Object Space Reservation",
    "Route based on originating port",
    "Route based on physical NIC load",
    "Load-Based",
    "RAID1",
    "RAID5",
    "RAID6",
    "RAID-1",
    "RAID-5",
    "RAID-6",
    "VSAN-ESA",
    "VSAN-OSA",
    "vMotion",
    "vSAN",
    "NSX Overlay",
    "NSX Overlay TEP",
    "Supervisor",
    "EXCLUDE",
    "SIMPLE",
    "HA",
    "medium",
    "small",
    "large",
    "xlarge",
    "tiny",
    "TCP",
    "UDP",
    "TCP, UDP",
    "ICMP",
    "VCF Operations Collector",
    "VCF Operations for Networks Collector",
    "VCF Management Services (VCFMS)",
    "License Server",
    "mgmt-cluster-01",
    "Connected",
    "Disconnected",
  ),

  // ---------- document frame (cover, headers, footers, control) ---------------------------------
  CONFIDENTIAL: "KONFIDENTIELLT",
  INTERNAL: "INTERNT",
  PUBLIC: "PUBLIKT",
  RESTRICTED: "BEGRÄNSAD",
  Page: "Sida",
  of: "av",
  "Version {v}": "Version {v}",
  "Document Version: {v}": "Dokumentversion: {v}",
  "Date: {date}": "Datum: {date}",
  ...Object.fromEntries(Object.entries(MONTHS).map(([en, sv]) => [`{n} ${en} {year}`, `{n} ${sv} {year}`])),
  ...Object.fromEntries(
    Object.entries(MONTHS).map(([en, sv]) => [`${en} {year}`, `${sv[0].toUpperCase()}${sv.slice(1)} {year}`]),
  ),
  ...Object.fromEntries(Object.entries(MONTHS).map(([en, sv]) => [en, sv])),
  "High-Level Design Document": "High-Level Design",
  "Low-Level Design Document": "Low-Level Design",
  "DRAFT — contains {n} placeholder values": "UTKAST: innehåller {n} {n|platshållare|platshållare}",
  "DRAFT — contains {n} placeholder value": "UTKAST: innehåller {n} platshållare",
  DRAFT: "UTKAST",
  "Table of Contents": "Innehåll",
  'To update page numbers: Press Ctrl+A (select all), then press F9. Or right-click the table and select "Update Field" → "Update entire table".':
    'Uppdatera sidnumren så här: tryck Ctrl+A (markera allt) och sedan F9. Du kan också högerklicka på innehållsförteckningen och välja "Uppdatera fält" och "Uppdatera hela tabellen".',
  "Document Control": "Dokumentinformation",
  "Version History": "Versionshistorik",
  Version: "Version",
  Date: "Datum",
  Author: "Författare",
  Changes: "Ändringar",
  "Initial draft": "Första utkast",
  "Document Approval": "Godkännande",
  "The following stakeholders have reviewed and approved this document:":
    "Följande personer har granskat och godkänt dokumentet:",
  Role: "Roll",
  Name: "Namn",
  Signature: "Signatur",
  "Technical Lead": "Teknisk ansvarig",
  "Project Manager": "Projektledare",
  "Customer Sponsor": "Beställare",
  "Solution Architect": "Lösningsarkitekt",
  "Distribution List": "Sändlista",
  "This document is distributed to the following recipients:": "Dokumentet distribueras till följande mottagare:",
  Organization: "Organisation",
  "Customer Contact": "Kontaktperson hos kunden",
  "Customer Organization": "Kundorganisation",

  // ---------- generic table words ---------------------------------------------------------------
  Metric: "Mått",
  Value: "Värde",
  Setting: "Inställning",
  Property: "Egenskap",
  Requirement: "Krav",
  Priority: "Prioritet",
  High: "Hög",
  Medium: "Medel",
  Low: "Låg",
  Yes: "Ja",
  No: "Nej",
  Enabled: "Aktiverad",
  Disabled: "Inaktiverad",
  none: "ingen",
  None: "Ingen",
  Purpose: "Syfte",
  Service: "Tjänst",
  Port: "Port",
  Protocol: "Protokoll",
  Direction: "Riktning",
  Source: "Källa",
  Destination: "Mål",
  Topology: "Topologi",
  Inbound: "Inkommande",
  Outbound: "Utgående",
  Bidirectional: "Båda riktningarna",
  Resource: "Resurs",
  Total: "Totalt",
  TOTAL: "TOTALT",
  Category: "Kategori",
  Component: "Komponent",
  Type: "Typ",
  Capacity: "Kapacitet",
  Notes: "Kommentar",
  Basis: "Underlag",
  Cluster: "Kluster",
  Hosts: "Hostar",
  Sockets: "Sockets",
  Appliance: "Appliance",
  Site: "Site",
  Constraint: "Krav",
  "Max RTT": "Max RTT",
  Hostname: "Hostnamn",
  "IP Address": "IP-adress",
  Location: "Plats",
  "Form Factor": "Storlek",
  "Memory (GB)": "Minne (GB)",
  "Host Count": "Antal hostar",
  "Host Group": "Host group",
  "Fault Domain": "Fault domain",
  "Site Name": "Sitenamn",
  vCPU: "vCPU",
  "RAM (GB)": "RAM (GB)",
  "Storage (GB)": "Lagring (GB)",

  // ---------- executive summary -----------------------------------------------------------------
  "Executive Summary": "Sammanfattning",
  "This High-Level Design (HLD) document describes the architecture and design for a VMware Cloud Foundation {v} deployment for {customer}. The design provides a comprehensive software-defined data center (SDDC) solution that delivers integrated compute, storage, networking, and management capabilities.":
    "Det här dokumentet (High-Level Design, HLD) beskriver arkitekturen och designen för en VMware Cloud Foundation {v}-miljö för {customer}. Designen är ett komplett software-defined data center (SDDC) där compute, lagring, nätverk och management hänger ihop i en plattform.",
  "the organization": "organisationen",
  "Project Scope": "Omfattning",
  "The scope of this design encompasses the complete VMware Cloud Foundation infrastructure including the management domain with {n} hosts using a {model} architecture model. The design addresses all aspects of the VCF deployment including networking, storage, security, and operations management.":
    "Designen omfattar hela VMware Cloud Foundation-infrastrukturen: management domain med {n} {n|host|hostar} och arkitekturmodellen {model}. Den täcker alla delar av VCF-miljön, det vill säga nätverk, lagring, säkerhet och drift.",
  "The scope of this design encompasses the complete VMware Cloud Foundation infrastructure including the management domain with {n} hosts using a {model} architecture model, and {m} workload domains for production workloads. The design addresses all aspects of the VCF deployment including networking, storage, security, and operations management.":
    "Designen omfattar hela VMware Cloud Foundation-infrastrukturen: management domain med {n} {n|host|hostar} och arkitekturmodellen {model}, och {m} workload domains för produktion. Den täcker alla delar av VCF-miljön, det vill säga nätverk, lagring, säkerhet och drift.",
  "The scope of this design encompasses the complete VMware Cloud Foundation infrastructure including the management domain with {n} hosts using a {model} architecture model, and {m} workload domain for production workloads. The design addresses all aspects of the VCF deployment including networking, storage, security, and operations management.":
    "Designen omfattar hela VMware Cloud Foundation-infrastrukturen: management domain med {n} {n|host|hostar} och arkitekturmodellen {model}, och {m} workload domain för produktion. Den täcker alla delar av VCF-miljön, det vill säga nätverk, lagring, säkerhet och drift.",
  consolidated: "konsoliderad",
  standard: "standard",
  "Deployment Objectives": "Mål för installationen",
  "• Deploy a production-ready VMware Cloud Foundation infrastructure":
    "• En VMware Cloud Foundation-infrastruktur som är redo för produktion",
  "• Provide high availability and fault tolerance for all management components":
    "• Hög tillgänglighet och feltolerans för alla management-komponenter",
  "• Enable automated workload provisioning and lifecycle management":
    "• Automatiserad provisionering av workloads och automatiserad livscykelhantering",
  "• Implement software-defined networking with NSX for security and micro-segmentation":
    "• Software-defined networking med NSX för säkerhet och mikrosegmentering",
  "• Deliver {tb} TB of storage capacity using {type}": "• {tb} TB lagringskapacitet med {type}",
  "• Deliver scalable storage capacity using {type}": "• Skalbar lagringskapacitet med {type}",
  "• Meet defined capacity requirements with planned growth capability":
    "• Uppfyllda kapacitetskrav med utrymme för planerad tillväxt",
  "• Implement stretched vSAN clustering across availability zones for site-level resilience":
    "• Stretched vSAN cluster mellan availability zones, så att miljön klarar att en site går ner",
  "Key Metrics": "Nyckeltal",
  "VCF Version": "VCF-version",
  "Architecture Model": "Arkitekturmodell",
  Consolidated: "Konsoliderad",
  Standard: "Standard",
  "Management Domain Hosts": "Hostar i management domain",
  "Workload Domains": "Workload domains",
  "Total Hosts": "Totalt antal hostar",
  "Total pCPU Capacity (Physical Cores)": "Total pCPU-kapacitet (fysiska kärnor)",
  "Total Memory (GB)": "Totalt minne (GB)",
  "Total Storage (TB)": "Total lagring (TB)",
  "Primary Storage Type": "Primär lagringstyp",
  "Stretched Cluster": "Stretched cluster",
  "Data Sites": "Datasiter",
  "2 (Preferred + Secondary)": "2 (preferred och secondary)",
  "Critical Success Factors": "Kritiska framgångsfaktorer",
  "• All VCF management components deployed and operational":
    "• Alla management-komponenter i VCF är installerade och i drift",
  "• Network connectivity validated across all VLANs and segments":
    "• Nätverksanslutningen är verifierad för alla VLAN och segment",
  "• Storage pools provisioned with required capacity and redundancy":
    "• Lagringen är uppsatt med den kapacitet och redundans som krävs",
  "• Successful workload migration or deployment validation":
    "• Migrering eller installation av workloads är verifierad",
  "• Operations monitoring and alerting configured and tested":
    "• Övervakning och larm i VCF Operations är konfigurerade och testade",

  // ---------- requirements ----------------------------------------------------------------------
  Requirements: "Krav",
  "This section documents the requirements that drive the VCF design decisions. Requirements are categorized as Business, Technical, and Solution-specific.":
    "Avsnittet beskriver de krav som styr designbesluten. Kraven är indelade i verksamhetskrav, tekniska krav och lösningskrav.",
  "Business Requirements": "Verksamhetskrav",
  "Business requirements define the organizational objectives and drivers for the VCF deployment.":
    "Verksamhetskraven beskriver organisationens mål och skälen till att VCF införs.",
  "{customer} requires a private cloud infrastructure to support business-critical applications":
    "{customer} behöver en privat molninfrastruktur för verksamhetskritiska applikationer",
  "The organization requires a private cloud infrastructure to support business-critical applications":
    "Organisationen behöver en privat molninfrastruktur för verksamhetskritiska applikationer",
  "The solution must provide high availability with minimal downtime":
    "Lösningen skall ha hög tillgänglighet och minimal driftstörning",
  "Infrastructure must be scalable to accommodate future growth":
    "Infrastrukturen skall kunna skalas för framtida tillväxt",
  "The platform must support automated provisioning and self-service capabilities":
    "Plattformen skall stödja automatiserad provisionering och self-service",
  "Security and compliance requirements must be met for all workloads":
    "Krav på säkerhet och compliance skall uppfyllas för alla workloads",
  "Technical Requirements": "Tekniska krav",
  "Technical requirements specify the infrastructure capabilities needed to support business objectives.":
    "De tekniska kraven anger vad infrastrukturen behöver klara för att verksamhetskraven ska uppfyllas.",
  "Minimum {n} CPU capacity (physical cores) for compute workloads": "Minst {n} fysiska CPU-kärnor för workloads",
  "Minimum N/A CPU capacity (physical cores) for compute workloads": "CPU-kapacitet för workloads (ej beräknad)",
  "Minimum {n} GB memory for virtualized workloads": "Minst {n} GB minne för virtualiserade workloads",
  "Minimum {n} GB physical DRAM memory for virtualized workloads":
    "Minst {n} GB fysiskt DRAM för virtualiserade workloads",
  "Minimum {n} TB usable storage capacity": "Minst {n} TB användbar lagringskapacitet",
  "Network throughput minimum of {n} Gbps per host": "Minst {n} Gbps nätverkskapacitet per host",
  "Storage must provide FTT={n} redundancy": "Lagringen skall ha redundans enligt FTT={n}",
  "All management components must be highly available": "Alla management-komponenter skall vara högtillgängliga",
  "Minimum {n} GB effective memory {note} — physical DRAM extended by NVMe-backed tiered memory. NVMe tier capacity must be at least as large as the DRAM it extends.":
    "Minst {n} GB effektivt minne {note}, det vill säga fysiskt DRAM utökat med memory tiering på NVMe. NVMe-nivån skall vara minst lika stor som det DRAM den utökar.",
  "Solution Requirements": "Lösningskrav",
  "Solution requirements define the specific VMware Cloud Foundation configuration parameters.":
    "Lösningskraven anger de konfigurationsval i VMware Cloud Foundation som designen bygger på.",
  "VMware Cloud Foundation version {v} deployment": "VMware Cloud Foundation version {v}",
  "Consolidated architecture deployment model": "Konsoliderad arkitektur",
  "Standard architecture deployment model": "Standardarkitektur",
  "{type} for primary storage": "{type} som primär lagring",
  "NSX for network virtualization and security": "NSX för nätverksvirtualisering och säkerhet",
  "VCF Operations for monitoring and capacity management": "VCF Operations för övervakning och kapacitetshantering",
  "VCF Automation for workload provisioning": "VCF Automation för provisionering av workloads",

  // ---------- design overview -------------------------------------------------------------------
  "Design Overview": "Designöversikt",
  "Figure: {name}": "Figur: {name}",
  "VCF Hierarchy Overview": "Översikt av VCF-hierarkin",
  "Management Domain Architecture": "Arkitektur för management domain",
  "Compute Architecture": "Compute-arkitektur",
  "Storage Architecture": "Lagringsarkitektur",
  "Network Architecture": "Nätverksarkitektur",
  "Operations & Automation Map": "Karta över Operations och Automation",
  "Site Topology": "Sitetopologi",
  "VCF hierarchy showing {name} with {n} management cluster(s) and {m} workload domain(s) in fleet configuration.":
    "VCF-hierarkin för {name} med {n} {n|management-kluster|management-kluster} och {m} {m|workload domain|workload domains} i fleet-konfigurationen.",
  "Design Objectives": "Designmål",
  "The design objectives establish the foundational goals and success criteria for this VMware Cloud Foundation deployment. These objectives align with the organization's strategic IT initiatives and define the expected outcomes from the infrastructure investment. Each objective has been validated against business requirements and technical feasibility to ensure a successful deployment that delivers measurable value.":
    "Designmålen anger vad VMware Cloud Foundation-miljön ska uppnå och hur man ser att den gör det. Målen utgår från organisationens IT-strategi och beskriver vad investeringen i infrastruktur förväntas ge. Varje mål är stämt av mot verksamhetskraven och mot vad som är tekniskt genomförbart.",
  "• Private Cloud Infrastructure:": "• Privat molninfrastruktur:",
  "Deploy a highly available, enterprise-grade private cloud infrastructure based on VMware Cloud Foundation. This provides a consistent operational model across all infrastructure domains, enabling workload mobility and simplified management through a unified software-defined data center (SDDC) platform.":
    "En högtillgänglig privat molninfrastruktur byggd på VMware Cloud Foundation. Alla domäner drivs på samma sätt, och det gör att workloads kan flyttas mellan dem och att förvaltningen blir enklare i en gemensam SDDC-plattform.",
  "• Software-Defined Infrastructure:": "• Mjukvarudefinierad infrastruktur:",
  "Deliver software-defined compute, storage, and networking capabilities that abstract physical resources into programmable pools. This approach enables infrastructure agility, automated provisioning, and policy-driven resource allocation while reducing dependency on hardware-specific configurations.":
    "Compute, lagring och nätverk levereras som mjukvara, och de fysiska resurserna samlas i pooler som styrs med policyer. Därmed kan infrastrukturen provisioneras automatiskt, och beroendet av hårdvaruspecifik konfiguration minskar.",
  "• Workload Automation:": "• Automatisering av workloads:",
  "Enable automated workload provisioning and lifecycle management through VCF Automation. This empowers development teams with self-service capabilities, standardized deployment blueprints, and governance controls that accelerate application delivery while maintaining compliance.":
    "VCF Automation sköter provisionering och livscykelhantering av workloads. Utvecklingsteamen beställer själva via self-service och standardiserade blueprints, och styrningen i plattformen gör att reglerna följs utan att leveransen bromsas.",
  "• Operational Excellence:": "• Effektiv drift:",
  "Implement comprehensive monitoring, alerting, and operations management through VCF Operations. This provides proactive capacity planning, performance optimization, and predictive analytics to maximize infrastructure efficiency and prevent service disruptions.":
    "VCF Operations står för övervakning, larm och driftstöd. Det ger kapacitetsplanering i förväg, underlag för prestandaoptimering och prognoser som gör att störningar kan förebyggas.",
  "• Scalable Capacity:": "• Skalbar kapacitet:",
  "Meet current capacity requirements while providing headroom for planned growth and workload expansion. The modular architecture enables non-disruptive scaling of compute, storage, and network resources as business demands evolve.":
    "Dagens kapacitetskrav uppfylls med marginal för planerad tillväxt. Arkitekturen är modulär, så compute, lagring och nätverk kan byggas ut utan avbrott när behoven ändras.",
  "• Security and Compliance:": "• Säkerhet och compliance:",
  "Ensure robust security posture through NSX micro-segmentation, distributed firewall policies, and zero-trust network architecture. This enables granular workload isolation, regulatory compliance, and defense-in-depth security without compromising application performance.":
    "Säkerheten bygger på mikrosegmentering med NSX, regler i distributed firewall och en zero trust-arkitektur för nätverket. Det ger finmaskig isolering av workloads och säkerhet i flera lager, och kraven från regelverken kan uppfyllas utan att applikationernas prestanda påverkas.",
  "Design Assumptions": "Antaganden",
  "The following assumptions represent prerequisites and environmental conditions that must be in place for successful deployment. These have been documented during the discovery and planning phases and should be validated prior to implementation.":
    "Följande antaganden är förutsättningar som måste vara uppfyllda för att installationen ska lyckas. De har tagits fram under kartläggning och planering och bör stämmas av innan implementationen börjar.",
  "• All server hardware meets VMware VCF Hardware Compatibility List (HCL) requirements":
    "• All serverhårdvara finns med i VMware:s Hardware Compatibility List (HCL) för VCF",
  "• Physical network infrastructure is pre-configured per VCF networking requirements":
    "• Det fysiska nätverket är förberett enligt VCF:s nätverkskrav",
  "• DNS and NTP services are available and properly configured":
    "• DNS och NTP finns tillgängliga och är rätt konfigurerade",
  "• Required IP addresses and VLANs have been allocated per the design specifications":
    "• IP-adresser och VLAN är tilldelade enligt designen",
  "• Active Directory or LDAP is available for identity federation (if required)":
    "• Active Directory eller LDAP finns tillgängligt för identitetsfederering (om det behövs)",
  "• Appropriate licenses for all VMware products have been procured":
    "• Licenser för alla VMware-produkter är upphandlade",
  "• Physical datacenter meets power, cooling, and rack space requirements":
    "• Datacentret uppfyller kraven på ström, kyla och rackutrymme",
  "Design Constraints": "Begränsningar",
  "• VCF Version: {v}": "• VCF-version: {v}",
  "• Architecture Model: {model}": "• Arkitekturmodell: {model}",
  "• Primary Storage Type: {type}": "• Primär lagringstyp: {type}",
  "• Design must adhere to VMware Cloud Foundation validated design principles":
    "• Designen ska följa VMware Cloud Foundations validerade designprinciper",
  "• Hardware must be sourced from VMware-certified vendors":
    "• Hårdvaran ska komma från leverantörer som är certifierade av VMware",
  "• Network design must comply with VCF networking requirements including MTU and VLAN specifications":
    "• Nätverksdesignen ska uppfylla VCF:s nätverkskrav, bland annat för MTU och VLAN",
  "• Storage design must meet VCF requirements for boot and capacity devices":
    "• Lagringsdesignen ska uppfylla VCF:s krav på boot- och kapacitetsenheter",

  // ---------- management domain -----------------------------------------------------------------
  "Management Domain Design": "Design av management domain",
  "The management domain serves as the control plane for the entire VMware Cloud Foundation environment. In VCF 9.1, the standalone Fleet Manager appliance is replaced by Fleet Lifecycle and SDDC Lifecycle services running inside the VCF Management Services (VCFMS) cluster on the primary instance. Together with vCenter Server and NSX Manager, these services form the management plane while preserving management-domain isolation from workload domains.":
    "Management domain är control plane för hela VMware Cloud Foundation-miljön. I VCF 9.1 ersätts den fristående Fleet Manager-appliancen av tjänsterna Fleet Lifecycle och SDDC Lifecycle, som körs i klustret VCF Management Services (VCFMS) i den primära instansen. Tillsammans med vCenter Server och NSX Manager utgör de management plane, och management domain hålls fortfarande isolerad från workload domains.",
  "Management Domain Configuration": "Konfiguration av management domain",
  "The management domain configuration defines the foundational architecture that supports all VCF operations. The architecture model selection (Standard vs. Consolidated) balances resource efficiency against management plane isolation requirements. High Availability and Distributed Resource Scheduler settings ensure management workloads remain operational during host failures and are optimally placed for performance.":
    "Konfigurationen av management domain är grunden för all drift av VCF. Valet av arkitekturmodell (standard eller konsoliderad) väger resurseffektivitet mot hur väl management plane behöver isoleras. Inställningarna för HA och DRS gör att management-komponenterna fortsätter att fungera när en host går ner och att de placeras där prestandan blir bäst.",
  "Cluster Count": "Antal kluster",
  "Total Host Count": "Totalt antal hostar",
  "HA Enabled": "HA aktiverat",
  "DRS Enabled": "DRS aktiverat",
  "vCenter Server Design": "Design av vCenter Server",
  "vCenter Server provides the centralized management control point for ESX hosts, virtual machines, and associated resources. In VCF 9.1, the management domain vCenter is paired with Fleet Lifecycle and SDDC Lifecycle services running inside the VCF Management Services (VCFMS) cluster on the primary instance. Each workload domain deploys a dedicated vCenter Server to maintain administrative boundaries and support independent lifecycle management. This architecture enables role-based access control, separate backup policies, and workload-specific configuration.":
    "vCenter Server är den centrala administrationspunkten för ESX-hostar, virtuella maskiner och tillhörande resurser. I VCF 9.1 arbetar vCenter i management domain tillsammans med tjänsterna Fleet Lifecycle och SDDC Lifecycle i klustret VCF Management Services (VCFMS) i den primära instansen. Varje workload domain får en egen vCenter Server, så att administrationen hålls åtskild och livscykeln kan hanteras per domän. Det ger rollbaserad behörighet, separata backup-policyer och konfiguration anpassad till respektive workload.",
  "NSX Manager Design": "Design av NSX Manager",
  "NSX delivers software-defined networking across the entire VCF infrastructure, providing network virtualization, security, and automation capabilities. Deployed as a highly available three-node cluster, NSX Manager serves as the management and control plane for all network services. NSX enables micro-segmentation for workload isolation, distributed firewall for east-west traffic inspection, and overlay networking for multi-tenancy and workload mobility.":
    "NSX står för software-defined networking i hela VCF-infrastrukturen, med nätverksvirtualisering, säkerhet och automation. NSX Manager installeras som ett högtillgängligt kluster med tre noder och är management plane och control plane för alla nätverkstjänster. Med NSX får man mikrosegmentering för att isolera workloads, distributed firewall för att granska east-west-trafik och overlay-nätverk för multi-tenancy och flytt av workloads.",

  // ---------- compute ---------------------------------------------------------------------------
  "The compute architecture defines the server hardware specifications and cluster configurations that provide the processing power and memory for all workloads. Hardware standardization across hosts simplifies operations, ensures predictable performance, and enables effective resource pooling. The specifications have been sized to accommodate both management components and projected workload requirements with appropriate overhead for growth.":
    "Compute-arkitekturen anger serverhårdvaran och klusterkonfigurationen som ger CPU och minne till alla workloads. När alla hostar har samma hårdvara blir driften enklare, prestandan förutsägbar och resurserna lättare att poola. Specifikationen är dimensionerad för både management-komponenterna och de workloads som planeras, med marginal för tillväxt.",
  "Host Hardware Specifications": "Hårdvaruspecifikation för hostar",
  "Host hardware specifications have been selected to balance performance, capacity, and cost-effectiveness while meeting VMware compatibility requirements. The processor configuration provides sufficient computational power for virtualized workloads with room for consolidation. Memory sizing accounts for both running workloads and vSphere overhead, while network adapter specifications ensure bandwidth availability for all traffic types including vMotion, vSAN, and workload traffic.":
    "Hårdvaran är vald för att balansera prestanda, kapacitet och kostnad och uppfyller VMware:s kompatibilitetskrav. Processorerna räcker för de virtualiserade workloads som planeras och lämnar utrymme för konsolidering. Minnet är dimensionerat för både workloads och vSphere-overhead, och nätverkskorten ger bandbredd för alla trafiktyper, bland annat vMotion, vSAN och trafik från workloads.",
  "pCPU Sockets": "pCPU-sockets",
  "Cores per Socket": "Kärnor per socket",
  "Total Cores per Host": "Kärnor per host",
  "RAM per Host (GB)": "RAM per host (GB)",
  "NIC Count": "Antal nätverkskort",
  "NIC Speed (Gbps)": "Nätverkskortens hastighet (Gbps)",
  "Cluster Configuration": "Klusterkonfiguration",
  "Cluster configuration determines how physical hosts are organized into logical resource pools. Each cluster operates as an independent failure domain with shared storage and network connectivity. The cluster design supports workload mobility through vMotion, automated resource balancing via DRS, and fault tolerance through HA restart capabilities. These features combine to deliver the high availability and performance consistency expected from enterprise infrastructure.":
    "Klusterkonfigurationen bestämmer hur de fysiska hostarna grupperas i logiska resurspooler. Varje kluster är en egen feldomän med gemensam lagring och gemensamt nätverk. Klustren stödjer flytt av workloads med vMotion, automatisk lastbalansering med DRS och omstart av VM:er med HA när en host går ner. Tillsammans ger det den tillgänglighet och jämna prestanda som krävs av en produktionsmiljö.",
  "This design deploys {n} ESX hosts across {m} cluster(s) in the management domain. The cluster configuration below defines the resource management behavior.":
    "Designen har {n} {n|ESX-host|ESX-hostar} i {m} kluster i management domain. Klusterkonfigurationen nedan styr hur resurserna hanteras.",
  "HA/DRS Settings": "Inställningar för HA och DRS",

  // ---------- storage ---------------------------------------------------------------------------
  "The storage architecture provides the persistent data tier for the VCF environment. Storage design decisions directly impact application performance, data protection capabilities, and operational costs. VMware vSAN delivers software-defined storage integrated with the hypervisor layer, eliminating the need for external storage arrays while providing enterprise-grade features including encryption, deduplication, and compression.":
    "Lagringsarkitekturen är det beständiga datalagret i VCF-miljön. Valen här påverkar direkt applikationernas prestanda, dataskyddet och driftkostnaden. VMware vSAN är mjukvarudefinierad lagring inbyggd i hypervisorn. Därmed behövs ingen extern lagringsarray, och kryptering, deduplicering och komprimering finns inbyggt.",
  "Storage Overview": "Översikt av lagringen",
  "VMware vSAN ESA (Express Storage Architecture) provides next-generation software-defined storage with enhanced performance and efficiency. vSAN ESA leverages modern NVMe storage devices and includes native compression and deduplication enabled by default, providing improved storage efficiency and reduced capacity requirements.":
    "VMware vSAN ESA (Express Storage Architecture) är nästa generations vSAN, med bättre prestanda och effektivitet. vSAN ESA bygger på NVMe-enheter och har komprimering och deduplicering påslaget som standard. Det ger bättre lagringseffektivitet och ett mindre kapacitetsbehov.",
  "Storage Configuration": "Lagringskonfiguration",
  "Storage configuration parameters define the data protection level and space efficiency trade-offs. The Failures to Tolerate (FTT) setting determines how many simultaneous component failures the system can sustain without data loss. RAID policy selection balances protection overhead against usable capacity. These settings apply to the default storage policy; custom policies can be created for workloads with specific performance or availability requirements.":
    "Lagringskonfigurationen väger dataskydd mot utnyttjad kapacitet. Inställningen Failures to Tolerate (FTT) avgör hur många samtidiga komponentfel lagringen klarar utan dataförlust. Valet av RAID-policy väger skyddets overhead mot användbar kapacitet. Inställningarna gäller standardpolicyn, och egna policyer kan skapas för workloads med särskilda krav på prestanda eller tillgänglighet.",
  "Management Domain — {name}": "Management domain: {name}",
  "Storage Type": "Lagringstyp",
  "Capacity (TB)": "Kapacitet (TB)",
  "RAID Type": "RAID-typ",
  "Deduplication & Compression": "Deduplicering och komprimering",
  "Enabled (ESA default)": "Aktiverad (standard i ESA)",
  "Storage Policies": "Storage policies",
  "Storage policies in vSAN enable per-workload customization of data protection and performance characteristics. The default policy defined during VCF deployment applies to management components. Post-deployment, administrators can create additional policies for different workload tiers—for example, higher FTT for mission-critical applications or stripe width adjustments for I/O-intensive workloads.":
    "Med storage policies i vSAN kan dataskydd och prestanda anpassas per workload. Standardpolicyn som sätts vid installationen av VCF gäller management-komponenterna. Efter installationen kan administratörerna skapa fler policyer för olika nivåer av workloads, till exempel högre FTT för verksamhetskritiska applikationer eller en annan stripe width för I/O-intensiva workloads.",

  // ---------- network ---------------------------------------------------------------------------
  "The network architecture provides connectivity for all VCF components and workloads. Network design encompasses physical switching, VLAN segmentation, IP addressing, and infrastructure services. Proper network configuration is critical for VCF operation—management traffic, vMotion, vSAN replication, and workload overlay traffic each have specific bandwidth and latency requirements that must be satisfied.":
    "Nätverksarkitekturen ger anslutning till alla VCF-komponenter och workloads. Den omfattar fysiska switchar, VLAN-segmentering, IP-adressering och infrastrukturtjänster. VCF fungerar inte utan ett korrekt konfigurerat nätverk: management-trafik, vMotion, vSAN-replikering och overlay-trafik från workloads har var och en krav på bandbredd och latens som måste uppfyllas.",
  "VLAN Configuration": "VLAN-konfiguration",
  "VLAN configuration provides Layer 2 segmentation for different traffic types within the VCF environment. Each network segment serves a specific purpose: management traffic for component communication, vMotion for live migration, vSAN for storage replication, and overlay networks for workload connectivity. VLAN isolation enhances security by controlling traffic flow and enables QoS policies for traffic prioritization.":
    "VLAN ger segmentering på lager 2 mellan trafiktyperna i VCF-miljön. Varje segment har ett eget syfte: management-trafik mellan komponenterna, vMotion för livemigrering, vSAN för lagringsreplikering och overlay-nät för workloads. Isoleringen med VLAN styr vilka trafikflöden som är möjliga, och det gör det också möjligt att prioritera trafik med QoS.",
  "Network Segment": "Nätverkssegment",
  Management: "Management",
  "Management — vCenter, NSX Manager, host management": "Management: vCenter, NSX Manager, management av hostar",
  "vMotion — live VM migration traffic": "vMotion: trafik för livemigrering av VM:er",
  "vSAN — storage traffic and replication": "vSAN: lagringstrafik och replikering",
  "NSX Overlay — TEP transport for GENEVE encapsulation": "NSX Overlay: TEP-transport med GENEVE-inkapsling",
  "IP Addressing": "IP-adressering",
  "IP addressing defines the network identity for all VCF components and services. The addressing scheme must accommodate initial deployment components plus anticipated growth in hosts, workloads, and additional domains. Proper IP planning prevents addressing conflicts and enables efficient network management and troubleshooting.":
    "IP-adresseringen ger alla VCF-komponenter och tjänster deras identitet i nätverket. Adressplanen måste rymma komponenterna i den första installationen och den förväntade tillväxten i hostar, workloads och nya domäner. En genomtänkt IP-plan förhindrar adresskonflikter och gör nätverket lättare att förvalta och felsöka.",
  "DNS Configuration": "DNS-konfiguration",
  "DNS services are critical infrastructure dependencies for VCF. All management components require forward and reverse DNS resolution for proper operation. In VCF 9.1, this includes the VCF Management Services (VCFMS) cluster and its lifecycle services on the primary instance. The DNS configuration must be validated prior to deployment so those services, vCenter Server, and NSX Manager can resolve and communicate consistently.":
    "VCF är helt beroende av DNS. Alla management-komponenter kräver uppslag både framåt och bakåt. I VCF 9.1 gäller det även klustret VCF Management Services (VCFMS) och dess livscykeltjänster i den primära instansen. DNS-konfigurationen måste verifieras före installationen, så att de tjänsterna, vCenter Server och NSX Manager kan slå upp och nå varandra.",
  "DNS services are critical infrastructure dependencies for VCF. All management components require forward and reverse DNS resolution for proper operation. The DNS configuration must be validated prior to deployment to ensure SDDC Manager, vCenter Server, and NSX Manager can resolve and communicate with each other.":
    "VCF är helt beroende av DNS. Alla management-komponenter kräver uppslag både framåt och bakåt. DNS-konfigurationen måste verifieras före installationen, så att SDDC Manager, vCenter Server och NSX Manager kan slå upp och nå varandra.",
  "NTP Configuration": "NTP-konfiguration",
  "Time synchronization via NTP ensures all VCF components operate with consistent timestamps. Accurate time is essential for certificate validation, log correlation, and distributed system coordination. All hosts and management appliances synchronize to the configured NTP sources.":
    "Tidssynkronisering med NTP gör att alla VCF-komponenter har samma tid. Rätt tid är ett krav för att certifikat ska kunna valideras, för att loggar ska gå att jämföra och för att de distribuerade tjänsterna ska fungera. Alla hostar och management-appliances synkroniserar mot de konfigurerade NTP-källorna.",
  "Specific VLAN assignments, subnet allocations, IP address pools, DNS server addresses, and NTP server addresses are documented in the accompanying Low-Level Design (LLD) document.":
    "VLAN, subnät, IP-pooler och adresser till DNS- och NTP-servrar finns i tillhörande Low-Level Design (LLD).",
  "Physical Switch Prerequisites": "Förutsättningar för fysiska switchar",
  "The following physical switch configurations must be completed prior to VCF deployment:":
    "Följande konfiguration av de fysiska switcharna ska vara klar innan VCF installeras:",
  "• Configure trunk ports on ToR switches allowing VLANs: {list}":
    "• Trunkportar på ToR-switcharna som tillåter VLAN: {list}",
  "• Set MTU 9216 on all ports carrying {list} traffic": "• MTU 9216 på alla portar som bär trafik för {list}",
  "• Enable LLDP on all host-facing ports": "• LLDP aktiverat på alla portar mot hostar",
  "• Configure port-channel/LAG for NIC redundancy": "• Port-channel/LAG för redundans mellan nätverkskorten",
  "VDS Uplink Profile": "Uplink-profil för VDS",
  "The following table defines the Virtual Distributed Switch uplink configuration for each traffic type:":
    "Tabellen visar uplink-konfigurationen i vSphere Distributed Switch för varje trafiktyp:",
  "Traffic Type": "Trafiktyp",
  "VDS Port Group": "Portgrupp i VDS",
  "Uplink Assignment": "Uplinks",
  "Teaming Policy": "Teaming policy",
  "vmnic{n} + vmnic{m} (Active-Active)": "vmnic{n} + vmnic{m} (Active-Active)",
  "vmnic{n} + vmnic{m} (Active-Standby)": "vmnic{n} + vmnic{m} (Active-Standby)",

  // ---------- firewall and latency --------------------------------------------------------------
  "Firewall Requirements": "Brandväggskrav",
  "The following port and protocol requirements apply to this design ({n} rules, active topology: {topology}). Rows are filtered to the components and topology features configured in this design. Source: Broadcom VMware Ports and Protocols portal (ports.broadcom.com).":
    "Följande krav på portar och protokoll gäller för designen ({n} regler, aktiv topologi: {topology}). Bara de rader som gäller designens komponenter och topologi är med. Källa: Broadcoms portal VMware Ports and Protocols (ports.broadcom.com).",
  Base: "Base",
  "Stretched / Witness": "Stretched / Witness",
  "{name} ({n} rules)": "{name} ({n} regler)",
  "{name} ({n} rule)": "{name} ({n} regel)",
  "Note: the Broadcom ports portal publishes no dedicated License Server matrix — only its known flows (VCF Management Services / software depot, HCX Manager on 443/TCP) are listed; other components may also reach the License Server on 443/TCP. Verify the final rule set against Broadcom documentation (ports.broadcom.com, snapshot {date}) before firewall implementation.":
    "Obs: Broadcoms portportal har ingen egen matris för License Server. Bara de kända flödena (VCF Management Services/software depot och HCX Manager på 443/TCP) finns med, och andra komponenter kan också behöva nå License Server på 443/TCP. Stäm av de slutliga reglerna mot Broadcoms dokumentation (ports.broadcom.com, ögonblicksbild {date}) innan brandväggen konfigureras.",
  "Fleet Latency Requirements": "Latenskrav i fleet",
  "The following maximum round-trip latency (RTT) requirements apply to this VCF {v} fleet ({n} constraints). Source: VMware Cloud Foundation {v2} Fleet Latency Logical Diagram Ver 2.0 (Broadcom, ports.broadcom.com/network-diagrams/VMware-Cloud-Foundation).":
    "Följande krav på maximal latens (RTT) gäller för VCF {v}-fleeten ({n} krav). Källa: VMware Cloud Foundation {v2} Fleet Latency Logical Diagram Ver 2.0 (Broadcom, ports.broadcom.com/network-diagrams/VMware-Cloud-Foundation).",
  "Cross-instance (primary ↔ secondary)": "Mellan instanser (primär ↔ sekundär)",
  "VCF Automation ↔ all managed components": "VCF Automation ↔ alla hanterade komponenter",
  "VCF Operations ↔ all managed components": "VCF Operations ↔ alla hanterade komponenter",
  "License Server ↔ consumers": "License Server ↔ klienter",
  "Real-Time Metrics / Logs ↔ sources": "Real-Time Metrics/Logs ↔ källor",
  "Minimum bandwidth, Edge deployments (NSX ↔ ESX)": "Minsta bandbredd, Edge-installationer (NSX ↔ ESX)",
  "Components newly added to the {v} fleet-latency envelope: {list}.":
    "Komponenter som är nya i latenskraven för {v}: {list}.",
  ...KEEP(
    "Management services (LCM / Depot / vIDB) ↔ vCenter / SDDC Manager / NSX",
    "VCF Operations Collector ↔ vCenter / SDDC / NSX",
    "NSX Manager ↔ vCenter",
    "vCenter ↔ SDDC Manager",
    "NSX Manager ↔ NSX Edge",
    "Long-distance vMotion (vCenter ↔ vCenter)",
    "Enhanced Linked Mode (vCenter ↔ vCenter)",
    "vIDB",
    "Real-Time Metrics",
    "Logs",
    "Depot",
  ),

  // ---------- operations and automation ---------------------------------------------------------
  "Operations & Automation": "Operations och Automation",
  "Operations and automation components provide the tooling required for effective infrastructure management at scale. VCF Operations delivers monitoring, alerting, and capacity analytics while VCF Automation enables self-service provisioning with governance controls. Together, these platforms transform manual infrastructure operations into a streamlined, policy-driven operational model.":
    "Komponenterna för drift och automation är verktygen som gör att infrastrukturen går att förvalta i stor skala. VCF Operations står för övervakning, larm och kapacitetsanalys, och VCF Automation för self-service med styrning. Tillsammans ersätter de manuella rutiner med en policystyrd drift.",
  "Deployment Model": "Installationsmodell",
  "The deployment model determines how operations components are distributed across the infrastructure. Enterprise deployments typically separate analytics and collection functions for scalability, while smaller environments may use consolidated configurations. The selected model balances operational complexity against resource requirements.":
    "Installationsmodellen avgör hur driftkomponenterna fördelas i infrastrukturen. Större miljöer delar normalt upp analys och insamling för att kunna skala, medan mindre miljöer kan samla dem. Den valda modellen väger komplexiteten i driften mot resursbehovet.",
  "This design deploys operations components using the {model} deployment model, which has been selected based on the scale and redundancy requirements of the environment.":
    "Designen installerar driftkomponenterna enligt modellen {model}, som är vald utifrån miljöns storlek och krav på redundans.",
  "Operations Appliances": "Appliances för drift",
  "The following table summarizes the operations appliances deployed as part of this design. Each appliance is sized according to VMware recommendations for the selected deployment model.":
    "Tabellen sammanfattar de appliances för drift som ingår i designen. Varje appliance är dimensionerad enligt VMware:s rekommendationer för den valda installationsmodellen.",
  "Deployment Mode": "Installationsläge",
  "VCF Operations (formerly vRealize Operations) provides continuous monitoring and analytics for the entire infrastructure stack. The platform collects metrics from all VCF components, applies machine learning for anomaly detection and capacity forecasting, and provides actionable recommendations for optimization. Custom dashboards and alerting enable proactive infrastructure management and rapid issue resolution.":
    "VCF Operations (tidigare vRealize Operations) övervakar och analyserar hela infrastrukturen löpande. Plattformen samlar in mätvärden från alla VCF-komponenter, använder maskininlärning för att hitta avvikelser och göra kapacitetsprognoser och ger konkreta förslag på optimering. Egna dashboards och larm gör att problem kan upptäckas tidigt och lösas snabbt.",
  "VCF Automation (formerly vRealize Automation) enables Infrastructure as Code and self-service provisioning capabilities. Development teams can request infrastructure through a service catalog with standardized blueprints that enforce organizational policies. Approval workflows, quota management, and lease policies provide governance without impeding agility.":
    "VCF Automation (tidigare vRealize Automation) ger Infrastructure as Code och self-service. Utvecklingsteamen beställer infrastruktur i en tjänstekatalog med standardiserade blueprints som följer organisationens regler. Godkännandeflöden, kvoter och lease-tider ger styrning utan att bromsa arbetet.",
  "VCF Automation Use Cases": "Användningsfall för VCF Automation",
  "Automation use cases to be defined during detailed design phase.":
    "Användningsfallen för automation tas fram i den detaljerade designen.",

  // ---------- sizing ----------------------------------------------------------------------------
  "Resource Sizing Summary": "Sammanfattning av dimensioneringen",
  "The resource sizing summary provides a consolidated view of infrastructure requirements for capacity planning and procurement. These calculations account for management overhead, high availability reservations, and planned growth headroom. The sizing data enables accurate infrastructure ordering and validates that the design meets stated capacity objectives.":
    "Sammanfattningen ger en samlad bild av resursbehovet, som underlag för kapacitetsplanering och upphandling. Beräkningarna räknar med management-overhead, reservationer för HA och marginal för planerad tillväxt. Därmed går det att beställa rätt infrastruktur och kontrollera att designen uppfyller kapacitetsmålen.",
  "Total Resource Requirements": "Totalt resursbehov",
  "The following table presents the aggregate resource requirements across all domains and management components. These figures represent the minimum infrastructure requirements to support the designed configuration.":
    "Tabellen visar det samlade resursbehovet för alla domäner och management-komponenter. Siffrorna är det minsta som krävs för att bära den designade konfigurationen.",
  "Management Domain": "Management domain",
  "Total pCPUs": "Totalt antal pCPU:er",
  "Total RAM (GB)": "Totalt RAM (GB)",
  "Combined Management Resource Summary": "Samlat resursbehov för management",
  "The following table summarises the combined resource requirements for all management appliances and infrastructure management VMs. This represents the total management plane overhead.":
    "Tabellen sammanfattar resursbehovet för alla management-appliances och management-VM:er. Det är den totala overheaden för management plane.",
  "Management Appliances": "Management-appliances",
  "Management VMs": "Management-VM:er",
  "Combined Total": "Totalt",
  "Appliance Resources": "Resurser per appliance",
  "The table below details the resource requirements for each management appliance. These resources are consumed from the management domain capacity and must be factored into host sizing calculations.":
    "Tabellen visar resursbehovet för varje management-appliance. Resurserna tas från kapaciteten i management domain och måste räknas in när hostarna dimensioneras.",

  // ---------- licensing -------------------------------------------------------------------------
  "Licensing Architecture": "Licensiering",
  "This section describes the VMware Cloud Foundation 9 licensing model applied to this design, including the licensed core count methodology, vSAN storage capacity entitlement, and selected add-on licences with their architectural rationale.":
    "Avsnittet beskriver hur licensmodellen för VMware Cloud Foundation 9 tillämpas på designen: hur antalet licensierade kärnor räknas, hur mycket vSAN-kapacitet som ingår och vilka tilläggslicenser som är valda och varför.",
  "VCF 9 Licensing Model": "Licensmodellen i VCF 9",
  "VMware Cloud Foundation 9 is licensed per physical CPU core across all ESX hosts in all domains. Broadcom enforces a minimum of 16 cores per CPU socket for licensing purposes, regardless of the physical core count or BIOS configuration. Each licensed core delivers the full VCF stack: vSphere (compute virtualisation), vSAN (software-defined storage at 1 TiB/core, pooled), NSX (base networking), Supervisor & VKS (Kubernetes), VCF Operations (Operations, Automation, Log Insight), and VMware HCX for workload mobility. Legacy standalone editions of vSAN, NSX, and VCF Operations are no longer available for new contracts under Broadcom's consolidated portfolio.":
    "VMware Cloud Foundation 9 licensieras per fysisk CPU-kärna på alla ESX-hostar i alla domäner. Broadcom räknar minst 16 kärnor per CPU-socket, oavsett hur många kärnor processorn har eller hur BIOS är inställt. Varje licensierad kärna ger hela VCF-stacken: vSphere (compute-virtualisering), vSAN (1 TiB per kärna, gemensam pool), NSX (grundläggande nätverk), Supervisor och VKS (Kubernetes), VCF Operations (Operations, Automation, Log Insight) och VMware HCX för flytt av workloads. Fristående utgåvor av vSAN, NSX och VCF Operations går inte längre att teckna nya avtal för i Broadcoms konsoliderade portfölj.",
  "vSAN storage capacity is included at 1 TiB per licensed core, pooled across all clusters and domains. Dedicated storage-only cluster hosts (vSAN Max / disaggregated architecture) also require VCF licences — their cores contribute to both the licensed core count and the vSAN TiB entitlement pool. Where total raw vSAN capacity exceeds the bundled entitlement, a vSAN Add-on by TiB licence is required (minimum 8 TiB per CPU socket, then 1 TiB increments).":
    "I licensen ingår 1 TiB vSAN-kapacitet per licensierad kärna, i en pool som delas av alla kluster och domäner. Hostar i rena lagringskluster (vSAN Max eller disaggregerad arkitektur) kräver också VCF-licenser, och deras kärnor räknas både i antalet licensierade kärnor och i poolen av vSAN-kapacitet. Om den totala råa vSAN-kapaciteten överstiger det som ingår krävs licensen vSAN Add-on by TiB (minst 8 TiB per CPU-socket, därefter i steg om 1 TiB).",
  "Licensing Infrastructure (VCF {v})": "Licensinfrastruktur (VCF {v})",
  "License Server — Centralised licensing service for the fleet — deploys from the VCF Management Services (VCFMS) workflow as its own separate self-managed VM (1 IP + FQDN), but is not part of the VCFMS cluster. Relicensing assigns a primary VCF licence plus the vSAN add-on to each vCenter. Included in the base subscription — no separate licence. Its footprint is counted in the Management VM appliance layer (see Management VMs / Sizing), not here.":
    "License Server är den centrala licenstjänsten för fleeten. Den installeras från arbetsflödet i VCF Management Services (VCFMS) som en egen, självförvaltad VM (1 IP-adress och FQDN), men ingår inte i VCFMS-klustret. Vid omlicensiering tilldelas varje vCenter en primär VCF-licens och tillägget för vSAN. License Server ingår i grundabonnemanget och kräver ingen egen licens. Dess resursbehov räknas i lagret för management-VM:er (se Management-VM:er och dimensionering), inte här.",
  "Licensing mode: {mode}. {description} The registration mode is a customer decision — confirm connectivity constraints with the platform security team before bring-up.":
    "Licensläge: {mode}. {description} Registreringsläget är kundens beslut. Stäm av begränsningarna i anslutningen med plattformens säkerhetsansvariga före bring-up.",
  "Preferred. The fleet registers with the VCF Business Services console and reports licence usage automatically.":
    "Förstahandsvalet. Fleeten registreras i VCF Business Services-konsolen och rapporterar licensanvändningen automatiskt.",
  "For restricted environments: manual file round-trips with the VCF Business Services console (registration file → verification file → confirmation file), then the licence file is imported and assigned.":
    "För miljöer med begränsad anslutning: filer skickas manuellt fram och tillbaka med VCF Business Services-konsolen (registreringsfil, verifieringsfil, bekräftelsefil), och sedan importeras och tilldelas licensfilen.",
  "Licensed Core Count": "Antal licensierade kärnor",
  "Formula applied: licensed_cores = max(cores_per_socket, 16) × cpu_sockets × host_count. Total licensed cores for this design: {n}.":
    "Formel: licensierade kärnor = max(kärnor per socket, 16) × antal sockets × antal hostar. Totalt antal licensierade kärnor i designen: {n}.",
  "Domain / Cluster Type": "Domän/klustertyp",
  "Cores/Socket": "Kärnor/socket",
  "Licensed Cores": "Licensierade kärnor",
  "vSAN Storage Capacity Entitlement": "vSAN-kapacitet som ingår i licensen",
  "The table below compares the bundled vSAN TiB entitlement against the total raw vSAN capacity configured across compute clusters (HCI) and dedicated storage-only clusters. Bundled entitlement: {e} TiB (1 TiB × {n} licensed cores).":
    "Tabellen jämför den vSAN-kapacitet som ingår i licensen med den totala råa vSAN-kapaciteten i compute-kluster (HCI) och rena lagringskluster. Ingår i licensen: {e} TiB (1 TiB × {n} licensierade kärnor).",
  "Compute Clusters (HCI)": "Compute-kluster (HCI)",
  "{n} TiB": "{n} TiB",
  "Bundled with licensed cores": "Ingår med de licensierade kärnorna",
  "Bundled Entitlement (1 TiB/core)": "Ingår i licensen (1 TiB/kärna)",
  "All licensed vSphere hosts": "Alla licensierade vSphere-hostar",
  "Total Raw vSAN Capacity": "Total rå vSAN-kapacitet",
  "✓  Covered ({n} TiB headroom)": "✓  Täcks ({n} TiB marginal)",
  "✓ Covered ({n} TiB headroom)": "✓ Täcks ({n} TiB marginal)",
  "⚠ {n} TiB overage — add-on required": "⚠ {n} TiB över, tilläggslicens krävs",
  "All vSAN capacity in this design is covered within the bundled entitlement. No additional vSAN capacity licences are required.":
    "All vSAN-kapacitet i designen ryms i det som ingår i licensen. Inga extra licenser för vSAN-kapacitet behövs.",
  "Estimated Annual Licence Cost": "Uppskattad årlig licenskostnad",
  "The following indicative figures use Broadcom list pricing as of 2025-2026. Actual costs are determined through ELA negotiation and vary based on discount tier, contract term, and support level. These estimates are provided for budgeting and programme planning purposes only.":
    "Siffrorna nedan är indikativa och bygger på Broadcoms listpriser för 2025-2026. De faktiska kostnaderna bestäms i förhandlingen om ELA och beror på rabattnivå, avtalstid och supportnivå. Uppskattningen är bara avsedd som underlag för budget och planering.",
  "Est. Annual Cost": "Uppskattad årskostnad",
  "Base VCF 9 Bundle": "VCF 9, grundpaket",
  "{n} cores × ~$350/core/yr": "{n} kärnor × ~$350/kärna/år",
  "Estimated Annual Total": "Uppskattad årskostnad totalt",
  "{n} licensed cores": "{n} licensierade kärnor",
  "Pricing shown reflects configured list prices. Actual costs depend on your agreement with Broadcom/VMware.":
    "Priserna är de konfigurerade listpriserna. De faktiska kostnaderna beror på avtalet med Broadcom/VMware.",

  // ---------- appendices ------------------------------------------------------------------------
  Appendices: "Bilagor",
  "The appendices provide detailed reference information for implementation teams. This includes complete IP address allocations, VLAN assignments, and terminology definitions. These tables serve as authoritative references during deployment and ongoing operations.":
    "Bilagorna innehåller referensinformation för dem som genomför installationen: IP-adresser, VLAN och begrepp. Tabellerna är referensen under installationen och i den löpande driften.",
  "Appendix A: Network Segment Overview": "Bilaga A: Översikt av nätverkssegment",
  "The following table describes the network segments used in this design. Specific VLAN IDs, subnets, and gateway addresses are documented in the Low-Level Design (LLD) document.":
    "Tabellen beskriver nätverkssegmenten i designen. VLAN-ID, subnät och gateway-adresser finns i Low-Level Design (LLD).",
  "Appendix B: Design Decisions": "Bilaga B: Designbeslut",
  "Appendix C: Glossary": "Bilaga C: Ordlista",
  "The following terminology is used throughout this document:": "Följande begrepp används i dokumentet:",
  "• VCF - VMware Cloud Foundation: The integrated software platform for private cloud":
    "• VCF - VMware Cloud Foundation: den integrerade mjukvaruplattformen för privat moln",
  "• SDDC - Software-Defined Data Center: Virtualized compute, storage, and networking infrastructure":
    "• SDDC - Software-Defined Data Center: virtualiserad infrastruktur för compute, lagring och nätverk",
  "• vSAN - VMware Virtual SAN: Software-defined storage using local host drives":
    "• vSAN - VMware Virtual SAN: mjukvarudefinierad lagring på hostarnas lokala diskar",
  "• vSAN ESA - vSAN Express Storage Architecture: Next-generation vSAN with enhanced performance":
    "• vSAN ESA - vSAN Express Storage Architecture: nästa generations vSAN med bättre prestanda",
  "• NSX - VMware NSX: Network virtualization and security platform":
    "• NSX - VMware NSX: plattform för nätverksvirtualisering och säkerhet",
  "• FTT - Failures to Tolerate: Number of simultaneous failures a vSAN policy can sustain":
    "• FTT - Failures to Tolerate: antal samtidiga fel som en vSAN-policy klarar",
  "• HA - High Availability: vSphere feature providing VM restart on host failure":
    "• HA - High Availability: funktion i vSphere som startar om VM:er när en host går ner",
  "• DRS - Distributed Resource Scheduler: vSphere feature for automated workload balancing":
    "• DRS - Distributed Resource Scheduler: funktion i vSphere som fördelar lasten automatiskt",
  "• HCL - Hardware Compatibility List: VMware-certified hardware for VCF deployment":
    "• HCL - Hardware Compatibility List: hårdvara som VMware har certifierat för VCF",
  "• PFTT - Primary Failures to Tolerate: Number of site-level failures a stretched vSAN policy can sustain (always 1)":
    "• PFTT - Primary Failures to Tolerate: antal fel på site-nivå som en stretched vSAN-policy klarar (alltid 1)",
  "• SFTT - Secondary Failures to Tolerate: Number of component failures within each site that the policy can sustain":
    "• SFTT - Secondary Failures to Tolerate: antal komponentfel inom varje site som policyn klarar",
  "• Witness Host - A lightweight ESX appliance deployed at a third site to provide quorum for stretched clusters":
    "• Witness Host - en lätt ESX-appliance på en tredje site som ger quorum för stretched clusters",

  // ---------- memory tiering --------------------------------------------------------------------
  "NVMe Memory Tiering": "NVMe memory tiering",
  "DRAM per Host (GB)": "DRAM per host (GB)",
  "Tier Size (tier_size_pct)": "Nivåns storlek (tier_size_pct)",
  "NVMe Tier per Host (GB)": "NVMe-nivå per host (GB)",
  "Effective Memory per Host (GB) {note}": "Effektivt minne per host (GB) {note}",
  "(before tiering overhead)": "(före overhead för tiering)",
  "{pct}% ({ratio} DRAM:NVMe)": "{pct} % ({ratio} DRAM:NVMe)",
  "The following clusters enable NVMe memory tiering. Effective memory figures are reported as DRAM plus NVMe tier {note}.":
    "Följande kluster använder NVMe memory tiering. Effektivt minne redovisas som DRAM plus NVMe-nivån {note}.",
  "Per VMware documentation, the NVMe must be locally attached and dedicated Mixed-Use Enterprise media rated 3 DWPD or higher, endurance class D or above (7300 TBW or more) and performance class F or G, and the same physical NVMe drive must not be mixed between memory tiering and vSAN.":
    "Enligt VMware:s dokumentation måste NVMe-enheten vara lokalt ansluten och dedikerad, av typen Mixed-Use Enterprise med minst 3 DWPD, endurance class D eller högre (minst 7300 TBW) och performance class F eller G. Samma fysiska NVMe-enhet får inte delas mellan memory tiering och vSAN.",

  // ---------- stretched cluster and enterprise resilience ---------------------------------------
  "Stretched vSAN Storage": "Stretched vSAN",
  "This deployment uses stretched vSAN clustering to replicate data across two sites for site-level resilience. The stretched storage policy ensures data availability during a complete site failure.":
    "Miljön använder stretched vSAN cluster som replikerar data mellan två siter. Därmed klarar miljön att en hel site går ner, och den stretched storage policyn gör att data fortsatt är tillgängligt.",
  "Stretched topology across {a} and {b} with vSAN witness in {c}":
    "Stretched-topologi mellan {a} och {b} med vSAN witness på {c}",
  "For complete stretched cluster configuration including site details, witness host, and network latency requirements, see the":
    "Hela konfigurationen av stretched cluster, med siter, witness-host och latenskrav, finns i avsnittet",
  "section.": ".",
  "Enterprise Resilience Architecture": "Arkitektur för hög tillgänglighet",
  "This section documents the enterprise resilience features configured for this deployment. These features extend the standard VCF architecture with site-level redundancy, fault isolation across availability zones, and multi-rack network connectivity to deliver the highest levels of infrastructure availability.":
    "Avsnittet beskriver de funktioner för tillgänglighet som är konfigurerade i miljön. De bygger ut standardarkitekturen i VCF med redundans på site-nivå, felisolering mellan availability zones och nätverk över flera rack.",
  "This deployment implements {list} to deliver enhanced resilience and fault isolation across the infrastructure.":
    "Miljön använder {list} för högre tillgänglighet och bättre felisolering.",
  "stretched vSAN clustering": "stretched vSAN cluster",
  "{n} availability zones": "{n} availability zones",
  "{name} multi-rack networking": "nätverk över flera rack ({name})",
  "Stretched vSAN Cluster": "Stretched vSAN cluster",
  "Stretched vSAN clustering extends a single vSAN cluster across two geographically separated data sites with a witness host at a third site providing quorum. This architecture enables transparent workload failover between sites and ensures data availability during a complete site failure. The stretched cluster maintains synchronous data replication between sites, with the witness host arbitrating split-brain scenarios.":
    "Ett stretched vSAN cluster sträcker ett vSAN-kluster över två geografiskt åtskilda siter, med en witness-host på en tredje site som ger quorum. Workloads kan då startas om på den andra siten utan manuella steg, och data är tillgängligt även när en hel site går ner. Data replikeras synkront mellan siterna, och witness-hosten avgör vilken sida som fortsätter vid split-brain.",
  "Site Configuration": "Sitekonfiguration",
  "Preferred Site": "Preferred site",
  "Secondary Site": "Secondary site",
  "Witness Host Configuration": "Konfiguration av witness-host",
  "The witness host is a lightweight ESX appliance deployed at a third site, separate from both data sites. It participates in the vSAN cluster as a witness-only component, providing the tiebreaker vote for cluster quorum without storing workload data. The witness host must have network connectivity to both data sites within the specified latency requirements.":
    "Witness-hosten är en lätt ESX-appliance på en tredje site, skild från båda datasiterna. Den ingår i vSAN-klustret enbart som witness och ger den avgörande rösten för quorum, utan att lagra data från workloads. Witness-hosten måste nå båda datasiterna inom de angivna latenskraven.",
  "Witness Network Configuration": "Nätverkskonfiguration för witness",
  "Management VLAN": "Management-VLAN",
  "Management Subnet": "Management-subnät",
  "Management Gateway": "Management-gateway",
  "Witness Traffic VLAN": "VLAN för witness-trafik",
  "Witness Traffic Subnet": "Subnät för witness-trafik",
  "Witness Traffic Gateway": "Gateway för witness-trafik",
  "Network Latency Requirements": "Latenskrav",
  "Network latency between data sites and to the witness host directly impacts stretched cluster performance and data consistency. VMware specifies strict latency requirements: data site-to-site latency must remain below 5ms RTT for production workloads, while witness site latency may be up to 200ms RTT. Bandwidth between data sites must be sufficient for synchronous vSAN replication traffic.":
    "Latensen mellan datasiterna och till witness-hosten påverkar direkt prestandan och datakonsistensen i ett stretched cluster. VMware har strikta krav: latensen mellan datasiterna ska vara under 5 ms RTT för produktion, och till witness-siten får den vara upp till 200 ms RTT. Bandbredden mellan datasiterna måste räcka för den synkrona replikeringen i vSAN.",
  "Max Data Site Latency (ms)": "Max latens mellan datasiter (ms)",
  "Max Witness Latency (ms)": "Max latens till witness (ms)",
  "Min Bandwidth (Gbps)": "Minsta bandbredd (Gbps)",
  "Recommended MTU": "Rekommenderad MTU",
  "Stretched Storage Policy": "Stretched storage policy",
  "The stretched storage policy governs how data is replicated across sites in a stretched vSAN cluster. The Primary Failures to Tolerate (PFTT) value is always 1, ensuring data survives a complete site failure. The Secondary Failures to Tolerate (SFTT) value determines additional redundancy within each site for component-level failures. Site affinity controls whether VMs preferentially read from a specific site's data copies.":
    "Den stretched storage policyn styr hur data replikeras mellan siterna i ett stretched vSAN cluster. Primary Failures to Tolerate (PFTT) är alltid 1, så att data finns kvar om en hel site går ner. Secondary Failures to Tolerate (SFTT) anger den extra redundansen inom varje site för komponentfel. Site affinity styr om VM:er i första hand läser från en viss sites kopior.",
  "Policy Name": "Policynamn",
  "Fault domains define failure containment boundaries. Mode: {mode}.":
    "Fault domains avgränsar hur långt ett fel sprider sig. Läge: {mode}.",
  "Distribute workloads across {n} availability zones for fault isolation":
    "Fördela workloads över {n} availability zones för felisolering",
};
