/*
 * Swedish for the HLD sections that only some designs have: enterprise resilience (availability
 * zones, multi-rack), add-on licences, storage details, NSX topology and security policy, workload
 * domains, Supervisor, fleet and disaster recovery. See ../documentTexts.js.
 */

export const HLD_OPTIONAL_TEXTS = {
  // ---------- network table rows ----------------------------------------------------------------
  "vmnic{n} (Active)": "vmnic{n} (Active)",
  "Edge Uplink": "Edge Uplink",
  "Edge TEP Overlay": "Edge TEP Overlay",
  "Appliance Management": "Appliance Management",
  "Management — SDDC Manager, vCenter, NSX Manager, host management":
    "Management: SDDC Manager, vCenter, NSX Manager, management av hostar",
  "Appliance Management — vCenter Server, VCF Management Services (VCFMS), License Server dedicated management":
    "Appliance Management: eget management-nät för vCenter Server, VCF Management Services (VCFMS) och License Server",
  "Appliance Management — vCenter Server, SDDC Manager dedicated management":
    "Appliance Management: eget management-nät för vCenter Server och SDDC Manager",
  "Management appliance traffic (vCenter, VCF Management Services (VCFMS), License Server)":
    "Trafik från management-appliances (vCenter, VCF Management Services (VCFMS), License Server)",
  "Management appliance traffic (vCenter, SDDC Manager)": "Trafik från management-appliances (vCenter, SDDC Manager)",
  "NSX Edge Uplink — north/south routing via edge nodes": "NSX Edge Uplink: north-south-routing via Edge-noderna",
  "NSX Edge TEP — edge overlay transport": "NSX Edge TEP: overlay-transport för Edge",
  "Management traffic": "Management-trafik",
  "vMotion traffic": "vMotion-trafik",
  "vSAN storage traffic": "vSAN-lagringstrafik",
  "NSX overlay transport": "NSX overlay-transport",
  "NSX Edge uplink traffic": "Uplink-trafik för NSX Edge",
  "NSX Edge TEP overlay traffic": "Overlay-trafik för NSX Edge TEP",
  "IP Pool Start": "IP-pool, start",
  "IP Pool End": "IP-pool, slut",
  "NTP Servers: {list}": "NTP-servrar: {list}",
  "Primary DNS": "Primär DNS",
  "Secondary DNS": "Sekundär DNS",
  "Not configured": "Inte konfigurerad",
  "Search Domains": "Sökdomäner",
  Subnet: "Subnät",
  Gateway: "Gateway",
  Network: "Nätverk",
  Address: "Adress",

  // ---------- enterprise resilience: stretched, availability zones, fault domains ---------------
  "Per-Cluster Stretched Configuration": "Stretched-konfiguration per kluster",
  "The following clusters have per-cluster witness host and storage policy overrides:":
    "Följande kluster har egen witness-host och egen storage policy:",
  "Witness Hostname": "Witness-hostnamn",
  "Witness IP": "Witness-IP",
  "Witness Location": "Witness-plats",
  "Witness Form Factor": "Witness-storlek",
  "Storage Policy": "Storage policy",
  "Availability Zones": "Availability zones",
  "Availability Zone": "Availability zone",
  "Availability zones provide fault isolation by distributing infrastructure across independent failure domains. Each zone operates with its own power, cooling, and network paths, ensuring that a failure in one zone does not impact workloads in other zones. Zone-aware workload placement policies automatically distribute VMs across zones for maximum resilience.":
    "Availability zones isolerar fel genom att infrastrukturen fördelas på oberoende feldomäner. Varje zon har egen ström, kyla och egna nätverksvägar, så ett fel i en zon påverkar inte workloads i de andra. Placeringsregler som känner till zonerna fördelar VM:er mellan dem automatiskt.",
  "Zone Type": "Zontyp",
  "Zone Count": "Antal zoner",
  "VM Placement Strategy": "Placeringsstrategi för VM:er",
  "Data Redundancy Policy": "Policy för dataredundans",
  "Zone Name": "Zonnamn",
  Racks: "Rack",
  "Latency (ms)": "Latens (ms)",
  "Uplink (Gbps)": "Uplink (Gbps)",
  "Failover Priority": "Failover-prioritet",
  "Zones are prioritized in the following failover order:": "Zonerna har följande ordning vid failover:",
  "Fault Domains": "Fault domains",
  "Domain Name": "Domännamn",
  Derived: "Härledd",
  "Rack IDs": "Rack-ID",
  "Implement stretched vSAN clustering across availability zones for site-level resilience":
    "Stretched vSAN cluster mellan availability zones, så att miljön klarar att en site går ner",
  "Deploy multi-rack networking for cross-rack host connectivity and redundancy":
    "Nätverk över flera rack för anslutning och redundans mellan hostar i olika rack",
  "PFTT - Primary Failures to Tolerate: Number of site-level failures a stretched vSAN policy can sustain (always 1)":
    "PFTT - Primary Failures to Tolerate: antal fel på site-nivå som en stretched vSAN-policy klarar (alltid 1)",
  "SFTT - Secondary Failures to Tolerate: Number of component failures within each site that the policy can sustain":
    "SFTT - Secondary Failures to Tolerate: antal komponentfel inom varje site som policyn klarar",
  "Witness Host - A lightweight ESX appliance deployed at a third site to provide quorum for stretched clusters":
    "Witness Host - en lätt ESX-appliance på en tredje site som ger quorum för stretched clusters",
  "Availability Zone - An isolated failure domain within the infrastructure, typically aligned with physical racks, rooms, or sites":
    "Availability Zone - en isolerad feldomän i infrastrukturen, normalt knuten till fysiska rack, rum eller siter",
  "Leaf-Spine - A two-tier network topology where every leaf switch connects to every spine switch, providing predictable latency and bandwidth":
    "Leaf-Spine - en nätverkstopologi i två lager där varje leaf-switch är ansluten till varje spine-switch, vilket ger förutsägbar latens och bandbredd",
  "• Availability Zone - An isolated failure domain within the infrastructure, typically aligned with physical racks, rooms, or sites":
    "• Availability Zone - en isolerad feldomän i infrastrukturen, normalt knuten till fysiska rack, rum eller siter",
  "• Leaf-Spine - A two-tier network topology where every leaf switch connects to every spine switch, providing predictable latency and bandwidth":
    "• Leaf-Spine - en nätverkstopologi i två lager där varje leaf-switch är ansluten till varje spine-switch, vilket ger förutsägbar latens och bandbredd",

  // ---------- multi-rack networking -------------------------------------------------------------
  "Multi-Rack Network Design": "Nätverksdesign för flera rack",
  "Multi-Rack Networking": "Nätverk över flera rack",
  "Multi-Rack Topology": "Topologi för flera rack",
  "The multi-rack network design provides connectivity between hosts distributed across multiple physical racks. This topology ensures that all VCF traffic types — management, vMotion, vSAN, and NSX overlay — can traverse rack boundaries with the required bandwidth and latency characteristics. The network design supports both stretched Layer 2 and routed Layer 3 topologies depending on the deployment requirements.":
    "Nätverksdesignen för flera rack ansluter hostar som står i olika fysiska rack. Topologin gör att alla trafiktyper i VCF (management, vMotion, vSAN och NSX overlay) kan gå mellan racken med den bandbredd och latens som krävs. Designen stödjer både utsträckt lager 2 och routat lager 3, beroende på kraven.",
  "This deployment implements a {topology} multi-rack network topology to connect hosts distributed across multiple racks.":
    "Miljön använder topologin {topology} för att ansluta hostar i flera rack.",
  "Core/Agg/Access": "Core/Agg/Access",
  "Core/Aggregation/Access": "Core/Aggregation/Access",
  "L3 Leaf-Spine": "L3 Leaf-Spine",
  "Pure L3 Leaf-Spine": "Ren L3 Leaf-Spine",
  "L2 over L3 (VXLAN)": "L2 över L3 (VXLAN)",
  "Routing Protocol": "Routingprotokoll",
  "Spine Switches": "Spine-switchar",
  "BGP Configuration": "BGP-konfiguration",
  "Local AS": "Lokalt AS",
  "Remote AS": "Remote AS",
  "Address Families": "Address families",
  "Source Address": "Källadress",
  Keepalive: "Keepalive",
  "Hold Time": "Hold time",
  "External BGP Neighbors (eBGP)": "Externa BGP-grannar (eBGP)",
  "Local BGP Neighbors (iBGP)": "Lokala BGP-grannar (iBGP)",
  "VXLAN Configuration": "VXLAN-konfiguration",
  "Multicast Group": "Multicast-grupp",
  "VTEP Count": "Antal VTEP",
  "Cross-Rack VLAN Configuration": "VLAN mellan rack",
  "Stretched Across Racks": "Utsträckt över rack",
  "Routed at ToR": "Routat i ToR",
  "Anycast Gateway": "Anycast gateway",
  Stretched: "Stretched",
  "For full BGP/VXLAN configuration details, see the": "Hela konfigurationen av BGP och VXLAN finns i avsnittet",

  // ---------- licensing: add-ons and summary ----------------------------------------------------
  "Enables Distributed Firewall (DFW) for micro-segmentation and Zero Trust lateral traffic control within and between workload domains.":
    "Ger Distributed Firewall (DFW) för mikrosegmentering och zero trust-kontroll av trafik inom och mellan workload domains.",
  "Adds Advanced Threat Protection to the DFW tier: Intrusion Detection/Prevention System (IDS/IPS), network sandbox detonation, and Network Detection and Response (NDR).":
    "Lägger till Advanced Threat Protection i DFW: IDS/IPS, sandlåda för att analysera misstänkta filer i nätverket och Network Detection and Response (NDR).",
  "NSX Advanced Load Balancer provides Layer 4–7 load balancing and Kubernetes ingress. Required for VKS deployments using NSX VPC topology.":
    "NSX Advanced Load Balancer ger lastbalansering på lager 4–7 och ingress för Kubernetes. Krävs för VKS med NSX VPC-topologi.",
  "Supervisor & VKS with Tanzu Application Platform (TAP) delivers developer self-service portals, supply-chain security guardrails, and workload policy management. Supervisor is a first-class VCF 9 component — VKS base is bundled with VCF; Avi and NSX licences are required when Supervisor is enabled.":
    "Supervisor och VKS med Tanzu Application Platform (TAP) ger portaler för self-service till utvecklare, skydd i leveranskedjan för mjukvara och policystyrning av workloads. Supervisor är en fullvärdig komponent i VCF 9: grundutgåvan av VKS ingår i VCF, men licenser för Avi och NSX krävs när Supervisor aktiveras.",
  "VMware Live Recovery (formerly SRM) orchestrates DR workflows across sites, manages RPO/RTO SLA compliance, and replaces per-protected-VM perpetual licensing with the VCF subscription model.":
    "VMware Live Recovery (tidigare SRM) styr DR-flödena mellan siter och följer upp RPO och RTO mot avtalade nivåer. Licensen per skyddad VM ersätts av VCF:s abonnemangsmodell.",
  "Advanced Cyber Compliance (GA November 2025) provides continuous regulatory posture assessment and audit evidence for frameworks including NIST, ISO 27001, and CIS Benchmarks.":
    "Advanced Cyber Compliance (GA i november 2025) bedömer löpande hur väl miljön följer regelverk och tar fram revisionsunderlag för bland annat NIST, ISO 27001 och CIS Benchmarks.",
  "the organisation": "organisationen",
  "vDefend Firewall (micro-segmentation and Zero Trust lateral traffic control)":
    "vDefend Firewall (mikrosegmentering och zero trust-kontroll av intern trafik)",
  "vDefend Firewall + Advanced Threat Protection (IDS/IPS, sandboxing, network detection and response)":
    "vDefend Firewall och Advanced Threat Protection (IDS/IPS, sandlåda, network detection and response)",
  "NSX Advanced Load Balancer (application load balancing and Kubernetes ingress)":
    "NSX Advanced Load Balancer (lastbalansering av applikationer och ingress för Kubernetes)",
  "Supervisor & VKS with Tanzu Platform (developer self-service, supply chain security, and Kubernetes workload management)":
    "Supervisor och VKS med Tanzu Platform (self-service för utvecklare, säkerhet i leveranskedjan och förvaltning av Kubernetes-workloads)",
  "VMware Live Recovery (DR orchestration and workload protection)":
    "VMware Live Recovery (styrning av DR och skydd av workloads)",
  "Advanced Cyber Compliance (regulatory posture management)": "Advanced Cyber Compliance (uppföljning mot regelverk)",
  "Licensing Rationalisation": "Samlad licensiering",
  "The VCF 9 subscription model consolidates networking (NSX), software-defined storage (vSAN), Kubernetes platform (VKS), monitoring (VCF Operations), and automation (VCF Automation) into a single per-core subscription for {customer}, replacing multiple standalone product licences and eliminating associated procurement and compliance overhead.":
    "Abonnemangsmodellen i VCF 9 samlar nätverk (NSX), mjukvarudefinierad lagring (vSAN), Kubernetes (VKS), övervakning (VCF Operations) och automation (VCF Automation) i ett abonnemang per kärna för {customer}. Det ersätter flera fristående produktlicenser och den upphandling och licensuppföljning som hör till dem.",
  "This design licenses approximately {n} cores of VMware Cloud Foundation 9, with an estimated annual subscription investment of approximately {cost}.{rest}":
    "Designen licensierar ungefär {n} kärnor av VMware Cloud Foundation 9, med en uppskattad årlig abonnemangskostnad på ungefär {cost}.{rest}",
  "This design licenses approximately {n} cores of VMware Cloud Foundation 9, with an estimated annual subscription investment of approximately {cost}.":
    "Designen licensierar ungefär {n} kärnor av VMware Cloud Foundation 9, med en uppskattad årlig abonnemangskostnad på ungefär {cost}.",
  "Additional vSAN storage capacity ({n} TiB beyond the base entitlement) requires a capacity add-on at an estimated additional investment of {cost} per year.{rest}":
    "Den extra vSAN-kapaciteten ({n} TiB utöver det som ingår) kräver en tilläggslicens för kapacitet till en uppskattad extra kostnad av {cost} per år.{rest}",
  "Additional vSAN storage capacity ({n} TiB beyond the base entitlement) requires a capacity add-on at an estimated additional investment of {cost} per year.":
    "Den extra vSAN-kapaciteten ({n} TiB utöver det som ingår) kräver en tilläggslicens för kapacitet till en uppskattad extra kostnad av {cost} per år.",
  "vSAN storage capacity is fully covered within the base subscription ({n} TiB bundled entitlement, {m} TiB configured — no additional capacity licences required).{rest}":
    "vSAN-kapaciteten ryms helt i grundabonnemanget ({n} TiB ingår, {m} TiB konfigurerat), så inga extra licenser för kapacitet behövs.{rest}",
  "vSAN storage capacity is fully covered within the base subscription ({n} TiB bundled entitlement, {m} TiB configured — no additional capacity licences required).":
    "vSAN-kapaciteten ryms helt i grundabonnemanget ({n} TiB ingår, {m} TiB konfigurerat), så inga extra licenser för kapacitet behövs.",
  "Capability add-ons selected for this design include: {list}.": "Designen har följande tilläggslicenser: {list}.",
  "All cost figures are indicative estimates for planning purposes only. Actual pricing requires a Broadcom Enterprise Licence Agreement (ELA) negotiation. Costs vary significantly based on contract terms, discount tiers, and support level.":
    "Alla kostnader är uppskattningar som bara är avsedda för planering. Det faktiska priset bestäms i förhandlingen om ett Enterprise Licence Agreement (ELA) med Broadcom och varierar mycket med avtalsvillkor, rabattnivå och supportnivå.",
  "VCF 9 Base Subscription": "VCF 9, grundabonnemang",
  "Per-core add-on": "Tillägg per kärna",
  "vSAN Capacity Add-on": "Tillägg för vSAN-kapacitet",
  "{n} service units": "{n} service units",
  "{n} Service Units": "{n} service units",
  "{n} TiB overage": "{n} TiB över",
  "Licensing Cost Summary": "Sammanfattning av licenskostnaden",
  "The following table summarises the estimated annual VMware Cloud Foundation 9 licensing investment for this design. The VCF subscription consolidates compute virtualisation, software-defined storage, networking, Kubernetes, monitoring, and automation into a single per-core licence.":
    "Tabellen sammanfattar den uppskattade årliga licenskostnaden för VMware Cloud Foundation 9 i designen. VCF-abonnemanget samlar compute-virtualisering, mjukvarudefinierad lagring, nätverk, Kubernetes, övervakning och automation i en licens per kärna.",
  "Note: This design requires a vSAN Add-on by TiB for the {n} TiB capacity overage. Minimum purchase is 8 TiB per CPU socket; above the minimum, licences are sold in 1 TiB increments. Estimated additional annual cost: {cost}.":
    "Obs: Designen kräver vSAN Add-on by TiB för de {n} TiB som överstiger det som ingår. Minsta köp är 8 TiB per CPU-socket, och över det säljs licenserna i steg om 1 TiB. Uppskattad extra årskostnad: {cost}.",
  "Storage Cluster": "Lagringskluster",
  "Storage Cluster: {name}": "Lagringskluster: {name}",
  "{n} cores → {m} TiB added to entitlement pool": "{n} kärnor → {m} TiB läggs till i poolen",
  "Full TAP stack": "Hela TAP-stacken",
  "All workloads": "Alla workloads",
  "Add-on Licences": "Tilläggslicenser",
  "The following add-on licences have been selected for this design. Each entry includes the architectural rationale that drove the selection decision.":
    "Följande tilläggslicenser är valda för designen, med den arkitektoniska motiveringen för varje val.",
  Status: "Status",
  Configuration: "Konfiguration",
  "Architectural Rationale": "Arkitektonisk motivering",
  "(see total)": "(se totalt)",
  Optional: "Valfri",
  Included: "Ingår",
  Selected: "Vald",
  Required: "Krävs",

  // ---------- storage details -------------------------------------------------------------------
  "NFS Version": "NFS-version",
  "NFS Server": "NFS-server",
  "FC Datastore": "FC-datastore",
  "The deployment uses NFS {version} as the primary storage platform, providing the required capacity and performance for VCF management and workload components.":
    "Miljön använder NFS {version} som primär lagring, med den kapacitet och prestanda som management-komponenterna och workloads i VCF behöver.",
  "The deployment uses NFS {version} with Kerberos authentication as the primary storage platform, providing the required capacity and performance for VCF management and workload components.":
    "Miljön använder NFS {version} med Kerberos-autentisering som primär lagring, med den kapacitet och prestanda som management-komponenterna och workloads i VCF behöver.",
  "The deployment uses {type} as the primary storage platform, providing the required capacity and performance for VCF management and workload components.":
    "Miljön använder {type} som primär lagring, med den kapacitet och prestanda som management-komponenterna och workloads i VCF behöver.",
  "VMware vSAN provides software-defined storage by aggregating local storage devices from ESX hosts into a shared datastore. The design implements vSAN with the specified FTT (Failures to Tolerate) policy to ensure data availability. vSAN storage policies can be customized per workload for specific performance and availability requirements.":
    "VMware vSAN är mjukvarudefinierad lagring som samlar ESX-hostarnas lokala enheter i en gemensam datastore. Designen använder vSAN med den angivna FTT-policyn (Failures to Tolerate) för att data ska vara tillgängligt. Storage policies i vSAN kan anpassas per workload efter krav på prestanda och tillgänglighet.",
  Architecture: "Arkitektur",
  "vSAN Express Storage Architecture (ESA)": "vSAN Express Storage Architecture (ESA)",
  "vSAN Original Storage Architecture (OSA)": "vSAN Original Storage Architecture (OSA)",
  "NVMe Devices per Host": "NVMe-enheter per host",
  "NVMe Device Size": "Storlek per NVMe-enhet",
  "Raw Storage per Host": "Rå lagring per host",
  "Total Raw Capacity": "Total rå kapacitet",
  "Disk Groups per Host": "Diskgrupper per host",
  "Capacity Disks per Group": "Kapacitetsdiskar per grupp",
  "Capacity Disk Size": "Storlek per kapacitetsdisk",
  "Cache Disks per Group": "Cachediskar per grupp",
  "Cache Disk Size": "Storlek per cachedisk",
  "Raw Capacity per Host": "Rå kapacitet per host",
  "{n} x {m} GB per group": "{n} x {m} GB per grupp",
  "Additional Storage by Cluster": "Ytterligare lagring per kluster",
  "The following clusters have additional storage configurations beyond their primary storage.":
    "Följande kluster har lagring utöver den primära.",
  "Disaggregated Storage (vSAN HCI Mesh)": "Disaggregerad lagring (vSAN HCI Mesh)",
  "The following domains use disaggregated or mixed storage models. Dedicated storage clusters provide vSAN capacity to compute clusters via HCI Mesh. HCI Mesh is a zero-appliance vSAN feature — no additional VMs are deployed.":
    "Följande domäner använder disaggregerad eller blandad lagring. Dedikerade lagringskluster ger vSAN-kapacitet till compute-kluster via HCI Mesh. HCI Mesh är en funktion i vSAN som inte kräver några appliances, så inga extra VM:er installeras.",
  Disaggregated: "Disaggregerad",
  Mixed: "Blandad",
  "vSAN Type": "vSAN-typ",
  "Storage Model": "Lagringsmodell",
  "HCI (Integrated)": "HCI (integrerad)",
  "Disaggregated (HCI Mesh)": "Disaggregerad (HCI Mesh)",
  "Mixed (HCI + HCI Mesh)": "Blandad (HCI och HCI Mesh)",
  "Primary Storage": "Primär lagring",
  "Stretched vSAN": "Stretched vSAN",
  "Storage Clusters": "Lagringskluster",
  "RAM per Host": "RAM per host",
  "Storage Capacity (TB)": "Lagringskapacitet (TB)",
  "Storage (ESA)": "Lagring (ESA)",
  "Disk Groups": "Diskgrupper",
  "Cache Disk": "Cachedisk",
  "Capacity Disks": "Kapacitetsdiskar",
  "Witness Host": "Witness-host",
  Configured: "Konfigurerad",
  "Dedicated storage clusters provide vSAN capacity to compute clusters via HCI Mesh.":
    "Dedikerade lagringskluster ger vSAN-kapacitet till compute-kluster via HCI Mesh.",
  "physical DRAM": "fysiskt DRAM",

  // ---------- NSX logical topology --------------------------------------------------------------
  "NSX Logical Topology": "Logisk topologi i NSX",
  "The following section describes the NSX logical networking topology including Tier-0 and Tier-1 gateways, edge clusters, BGP peering, VPC networking, and federation configuration.":
    "Avsnittet beskriver den logiska nätverkstopologin i NSX: Tier-0- och Tier-1-gateways, Edge-kluster, BGP-peering, VPC-nätverk och federation.",
  "Networking Model:": "Nätverksmodell:",
  "VPC Networking": "VPC-nätverk",
  "VPC + Segment Networking": "VPC- och segmentnätverk",
  "Segment Networking": "Segmentnätverk",
  "Tier-0 Gateways": "Tier-0-gateways",
  "HA Mode": "HA-läge",
  "Edge Cluster": "Edge-kluster",
  "BGP Enabled": "BGP aktiverat",
  "BGP Local AS": "Lokalt BGP-AS",
  "External Interfaces": "Externa interface",
  "Tier-1 Gateways": "Tier-1-gateways",
  "Connected Tier-0": "Ansluten Tier-0",
  "Connected Segments": "Anslutna segment",
  "Static Routes": "Statiska routes",
  "Edge Clusters": "Edge-kluster",
  "Member Count": "Antal medlemmar",
  "Network Segments": "Nätverkssegment",
  "Transport Zone": "Transport zone",
  "Connected Gateways": "Anslutna gateways",
  "Tier-0 Gateway": "Tier-0-gateway",
  "Neighbor Address": "Grannens adress",
  "Keepalive (s)": "Keepalive (s)",
  "Hold Time (s)": "Hold time (s)",
  "Transit Gateways": "Transit gateways",
  "Provider Gateway": "Provider gateway",
  Firewall: "Brandvägg",
  "External IP Block": "Externt IP-block",
  "VPC Projects & Subnets": "VPC-projekt och subnät",
  "{text}  |  Transit Gateway: {id}": "{text}  |  Transit gateway: {id}",
  "East-West Firewall": "East-west-brandvägg",
  "Avi Load Balancer": "Avi Load Balancer",
  "DHCP Service": "DHCP-tjänst",
  "Enabled Services:": "Aktiverade tjänster:",
  "Subnet Name": "Subnätnamn",
  "Gateway IP": "Gateway-IP",
  "Access Mode": "Åtkomstläge",
  Public: "Public",
  Private: "Private",
  "Private - TGW": "Private - TGW",
  "NSX Federation": "NSX Federation",
  "Global Manager Mode": "Läge för Global Manager",
  "Global Manager Cluster Size": "Klusterstorlek för Global Manager",
  "Local Managers Registered": "Registrerade Local Managers",
  "Local Manager Registrations": "Registrerade Local Managers",
  "Instance ID": "Instans-ID",
  "Local Manager IP": "IP för Local Manager",
  "Stretched Network Segments": "Utsträckta nätverkssegment",
  "Segment Name": "Segmentnamn",
  "Spanning Locations": "Platser",

  // ---------- NSX security policy (DFW) ---------------------------------------------------------
  "NSX Security Policy": "Säkerhetspolicy i NSX",
  "This section documents the NSX Distributed Firewall (DFW) configuration including security groups and firewall rule sections used for micro-segmentation.":
    "Avsnittet beskriver konfigurationen av NSX Distributed Firewall (DFW), med de säkerhetsgrupper och regelsektioner som används för mikrosegmentering.",
  "DFW Configuration": "Konfiguration av DFW",
  "DFW Enabled": "DFW aktiverad",
  "Default Rule": "Standardregel",
  Allow: "Allow",
  Drop: "Drop",
  Reject: "Reject",
  "Security Groups": "Säkerhetsgrupper",
  "DFW Sections": "DFW-sektioner",
  "Total Rules": "Antal regler",
  "Policy Matrix": "Policymatris",
  "Source groups (rows) vs destination groups (columns). Cell shows the effective action based on first-match rule evaluation.":
    "Källgrupper (rader) mot målgrupper (kolumner). Cellen visar den åtgärd som gäller enligt den första regel som matchar.",
  "The following security groups are defined for use in DFW rules:":
    "Följande säkerhetsgrupper är definierade för reglerna i DFW:",
  "Group Name": "Gruppnamn",
  Criteria: "Kriterier",
  "DFW Section: {name}": "DFW-sektion: {name}",
  "Category:": "Kategori:",
  "Scope:": "Scope:",
  Project: "Projekt",
  "Default Space": "Default Space",
  "Rules:": "Regler:",
  "Rule Name": "Regelnamn",
  Action: "Åtgärd",
  Compliance: "Compliance",
  "Compliance Summary": "Sammanfattning av compliance",
  "DFW rules tagged with compliance framework references:":
    "Regler i DFW som är kopplade till ett ramverk för compliance:",
  Framework: "Ramverk",
  Rule: "Regel",
  Section: "Sektion",
  Recommendation: "Rekommendation",
  "General Security": "Allmän säkerhet",

  // ---------- workload domains ------------------------------------------------------------------
  "Workload Domain Design": "Design av workload domains",
  "Workload domains provide isolated resource pools for customer workloads, separate from the management domain. Each workload domain operates with dedicated vCenter Server and NSX Manager instances, enabling independent lifecycle management and administrative boundaries. Organizations can create multiple workload domains to align with business units, security requirements, or application tiers.":
    "Workload domains är isolerade resurspooler för verksamhetens workloads, åtskilda från management domain. Varje workload domain har egen vCenter Server och egen NSX Manager, så livscykeln kan hanteras separat och administrationen hållas åtskild. Man kan skapa flera workload domains efter verksamhetsområden, säkerhetskrav eller applikationslager.",
  "Workload domains provide isolated resource pools for customer workloads, separate from the management domain. Each workload domain operates with a dedicated vCenter Server. In VCF 9.1 a workload domain either deploys its own NSX Manager instance or joins the management domain's NSX Manager, which reduces the resources needed to run NSX. Organizations can create multiple workload domains to align with business units, security requirements, or application tiers.":
    "Workload domains är isolerade resurspooler för verksamhetens workloads, åtskilda från management domain. Varje workload domain har en egen vCenter Server. I VCF 9.1 får en workload domain antingen en egen NSX Manager eller ansluts till NSX Manager i management domain, vilket minskar resursbehovet för NSX. Man kan skapa flera workload domains efter verksamhetsområden, säkerhetskrav eller applikationslager.",
  "This design includes {n} workload domain(s) to support production workloads with the configurations detailed below.":
    "Designen har {n} {n|workload domain|workload domains} för produktion, med den konfiguration som beskrivs nedan.",
  "No workload domains are included in this initial design. Workload domains can be added post-deployment through the SDDC Lifecycle services in VCF Management Services (VCFMS) to accommodate production workloads as requirements are finalized.":
    "Den här första designen har inga workload domains. De kan läggas till efter installationen via tjänsterna för SDDC Lifecycle i VCF Management Services (VCFMS), när kraven på produktionen är klara.",
  "No workload domains are included in this initial design. Workload domains can be added post-deployment through SDDC Manager to accommodate production workloads as requirements are finalized.":
    "Den här första designen har inga workload domains. De kan läggas till efter installationen via SDDC Manager, när kraven på produktionen är klara.",
  "Workload Domain {name}": "Workload domain {name}",
  // Headings that the pattern above would otherwise turn into "Workload domain Hosts".
  "Workload Domain Hosts": "Hostar i workload domains",
  "Workload Domain Appliances": "Appliances i workload domains",
  "Workload Domain Architecture": "Arkitektur för workload domain",
  "Workload Domain Architecture - {name}": "Arkitektur för workload domain {name}",
  Clusters: "Kluster",
  "{n} x {m} Gbps NICs": "{n} x {m} Gbps nätverkskort",
  "Workload Domain Infrastructure VMs": "Infrastruktur-VM:er i workload domains",
  "Each workload domain deploys its own infrastructure VMs (vCenter Server, NSX Manager cluster, and optionally Edge nodes, Avi Load Balancer, and Security Services). These resources are consumed from the workload domain cluster capacity.":
    "Varje workload domain har egna infrastruktur-VM:er (vCenter Server, NSX Manager-kluster och vid behov Edge-noder, Avi Load Balancer och säkerhetstjänster). Resurserna tas från klusterkapaciteten i respektive workload domain.",
  "The management domain serves as the control plane for the entire VMware Cloud Foundation environment. It hosts all critical management components including SDDC Manager, vCenter Server, NSX Manager, and optional operations tools. This domain is architecturally separated from workload domains to ensure management plane stability and security isolation. The management domain design directly impacts the organization's ability to manage, monitor, and maintain the private cloud infrastructure effectively.":
    "Management domain är control plane för hela VMware Cloud Foundation-miljön. Där körs alla kritiska management-komponenter: SDDC Manager, vCenter Server, NSX Manager och valfria driftverktyg. Domänen är skild från workload domains för att management plane ska vara stabil och isolerad. Hur management domain designas avgör hur väl organisationen kan förvalta, övervaka och underhålla det privata molnet.",
  "vCenter Server provides the centralized management control point for ESX hosts, virtual machines, and associated resources. In VCF, the management domain vCenter orchestrates all SDDC Manager operations and manages the management workloads. Each workload domain deploys a dedicated vCenter Server to maintain administrative boundaries and support independent lifecycle management. This architecture enables role-based access control, separate backup policies, and workload-specific configuration.":
    "vCenter Server är den centrala administrationspunkten för ESX-hostar, virtuella maskiner och tillhörande resurser. I VCF styr vCenter i management domain alla åtgärder från SDDC Manager och förvaltar management-komponenterna. Varje workload domain får en egen vCenter Server, så att administrationen hålls åtskild och livscykeln kan hanteras per domän. Det ger rollbaserad behörighet, separata backup-policyer och konfiguration anpassad till respektive workload.",
  "DNS services are critical infrastructure dependencies for VCF. All management components require forward and reverse DNS resolution for proper operation. The DNS configuration must be validated prior to deployment, as SDDC Manager uses DNS extensively for component discovery and communication.":
    "VCF är helt beroende av DNS. Alla management-komponenter kräver uppslag både framåt och bakåt. DNS-konfigurationen måste verifieras före installationen, eftersom SDDC Manager använder DNS för att hitta och kommunicera med komponenterna.",

  // ---------- operations: affinity and automation use cases -------------------------------------
  "DRS Affinity Rules": "DRS-regler för affinity",
  "The following DRS affinity rules are configured to control appliance VM placement on specific hosts or host groups:":
    "Följande DRS-regler styr placeringen av appliances på bestämda hostar eller host groups:",
  "Management Cluster": "Management-kluster",
  "Rule Type": "Regeltyp",
  "VM Group": "VM group",
  Scope: "Scope",
  Preferred: "Preferred",
  "Identity Broker": "Identity Broker",
  "The following VCF Automation use cases have been identified for this deployment:":
    "Följande användningsfall för VCF Automation är identifierade för miljön:",
  "Cloud Templates - Infrastructure-as-code blueprints for consistent multi-tier application deployments":
    "Cloud Templates - blueprints som infrastruktur som kod för enhetlig installation av applikationer i flera lager",
  "ABX Extensibility - Custom action-based extensibility scripts triggered by lifecycle events":
    "ABX Extensibility - egna skript (action-based extensibility) som startas av händelser i livscykeln",
  "Service Catalog Items - Self-service catalog entries for developer and operator consumption":
    "Service Catalog Items - poster i self-service-katalogen för utvecklare och drift",
  "Custom Resources - Third-party resource types managed through the VCF Automation resource lifecycle":
    "Custom Resources - resurstyper från tredje part som förvaltas genom resurslivscykeln i VCF Automation",
  "Event Broker - Event-driven automation triggered by infrastructure and application state changes":
    "Event Broker - händelsestyrd automation som startas när infrastrukturens eller applikationernas tillstånd ändras",
  "Pipelines - CI/CD-style automation pipelines for infrastructure provisioning and day-2 operations":
    "Pipelines - automationsflöden i CI/CD-stil för provisionering av infrastruktur och day 2-drift",

  // ---------- Supervisor and VKS ----------------------------------------------------------------
  "Supervisor & Kubernetes Platform": "Supervisor och Kubernetes-plattform",
  "The vSphere Supervisor provides a Kubernetes control plane embedded in vSphere, enabling declarative management of VMs, containers, and Kubernetes clusters. This section details the Supervisor configuration for each workload domain where it is enabled.":
    "vSphere Supervisor är ett Kubernetes control plane inbyggt i vSphere, som gör att VM:er, containrar och Kubernetes-kluster kan förvaltas deklarativt. Avsnittet beskriver Supervisor-konfigurationen för varje workload domain där den är aktiverad.",
  "Supervisor Overview": "Översikt av Supervisor",
  "The following table summarizes the Supervisor configuration across all enabled workload domains:":
    "Tabellen sammanfattar Supervisor-konfigurationen i alla workload domains där den är aktiverad:",
  Model: "Modell",
  "Zone Config": "Zoner",
  Networking: "Nätverk",
  "CP Size": "CP-storlek",
  "CP Nodes": "CP-noder",
  Simple: "Simple",
  "Multi-Zone": "Multi-Zone",
  "Single-Zone": "Single-Zone",
  "NSX Classic": "NSX Classic",
  "NSX VPC": "NSX VPC",
  VDS: "VDS",
  "{name} — Supervisor Detail": "{name}: Supervisor i detalj",
  "Control Plane Resources": "Resurser för control plane",
  "High Availability (3 nodes)": "High Availability (3 noder)",
  "Simple (1 node)": "Simple (1 nod)",
  "Zone Configuration": "Zonkonfiguration",
  "Multi-Zone (3 vSphere clusters)": "Multi-Zone (3 vSphere-kluster)",
  "Single-Zone (1 vSphere cluster)": "Single-Zone (1 vSphere-kluster)",
  "Networking Stack": "Nätverksstack",
  "NSX VPC (Recommended)": "NSX VPC (rekommenderas)",
  "Control Plane Size": "Storlek på control plane",
  "vCPU per CP Node": "vCPU per CP-nod",
  "Memory per CP Node": "Minne per CP-nod",
  "Storage per CP Node": "Lagring per CP-nod",
  "Control Plane Nodes": "Noder i control plane",
  "Supervisor Version": "Supervisor-version",
  "VM Service": "VM Service",
  "VM Service is enabled on this Supervisor, allowing declarative VM lifecycle management through the Kubernetes API. Platform teams can define VM classes and publish them to namespaces for developer self-service.":
    "VM Service är aktiverad i den här Supervisor, så att VM:ers livscykel kan styras deklarativt via Kubernetes API:t. Plattformsteamen definierar VM classes och publicerar dem i namespaces för self-service.",
  "VM Service is not enabled on this Supervisor. VMs are managed through traditional vSphere workflows.":
    "VM Service är inte aktiverad i den här Supervisor. VM:er förvaltas på det vanliga sättet i vSphere.",
  Namespaces: "Namespaces",
  "This Supervisor has {n} namespace(s) configured for workload isolation and resource governance.":
    "Den här Supervisor har {n} {n|namespace|namespaces} för isolering av workloads och styrning av resurser.",
  "No namespaces have been pre-configured. Namespaces will be created post-deployment based on workload requirements.":
    "Inga namespaces är förkonfigurerade. De skapas efter installationen utifrån behoven.",
  Namespace: "Namespace",
  "Storage Classes": "Storage classes",
  "CPU Quota": "CPU-kvot",
  "Memory Quota": "Minneskvot",
  "Storage Quota": "Lagringskvot",
  "VM Classes": "VM classes",
  "Ingress CIDR": "Ingress-CIDR",
  "Egress CIDR": "Egress-CIDR",
  Unlimited: "Obegränsad",
  "VKS Clusters": "VKS-kluster",
  "{n} VKS cluster(s) are provisioned on this Supervisor:": "{n} VKS-kluster är uppsatta i den här Supervisor:",
  "Cluster Name": "Klusternamn",
  "K8s Version": "K8s-version",
  "Worker Nodes": "Worker-noder",
  "Supervisor Services": "Supervisor Services",
  "{n} Supervisor Service(s) are enabled, providing certified Kubernetes operators for infrastructure and application services:":
    "{n} Supervisor {n|Service|Services} är aktiverade, med certifierade Kubernetes-operatorer för infrastruktur- och applikationstjänster:",

  // ---------- fleet ------------------------------------------------------------------------------
  "Fleet Architecture Overview": "Översikt av fleet-arkitekturen",
  "This VCF fleet deployment comprises {n} VCF instance(s) operating as a unified private cloud infrastructure. The fleet architecture enables centralized operations management while providing distributed compute and storage resources across multiple sites or organizational units.":
    "Fleeten består av {n} {n|VCF-instans|VCF-instanser} som fungerar som en gemensam privat molninfrastruktur. Fleet-arkitekturen ger central drift, medan compute och lagring är fördelade på flera siter eller organisatoriska enheter.",
  "This VCF fleet deployment{name} comprises {n} VCF instance(s) operating as a unified private cloud infrastructure. The fleet architecture enables centralized operations management while providing distributed compute and storage resources across multiple sites or organizational units.":
    "Fleeten{name} består av {n} {n|VCF-instans|VCF-instanser} som fungerar som en gemensam privat molninfrastruktur. Fleet-arkitekturen ger central drift, medan compute och lagring är fördelade på flera siter eller organisatoriska enheter.",
  "Fleet Composition": "Fleetens sammansättning",
  "The following table summarizes each VCF instance in this fleet deployment:":
    "Tabellen sammanfattar varje VCF-instans i fleeten:",
  "Instance Name": "Instansnamn",
  "Workload Hosts": "Workload-hostar",
  "Primary (Fleet Controller)": "Primär (fleet controller)",
  Secondary: "Sekundär",
  Primary: "Primär",
  Instances: "Instanser",
  "Fleet Management Model": "Förvaltningsmodell för fleeten",
  "In this fleet deployment, the primary instance hosts all fleet-wide Operations & Automation components ({list}). Secondary instances operate autonomously for compute and storage workloads but report to the centralized operations platform on the primary instance.":
    "I fleeten kör den primära instansen alla gemensamma komponenter för Operations och Automation ({list}). De sekundära instanserna kör compute och lagring självständigt men rapporterar till den centrala driftplattformen i den primära instansen.",
  "VCF Operations, VCF Automation, VCF Operations for Networks, VCF Management Services, and License Server":
    "VCF Operations, VCF Automation, VCF Operations for Networks, VCF Management Services och License Server",
  "VCF Operations, VCF Automation, VCF Operations for Logs, VCF Operations for Networks, and Identity Broker":
    "VCF Operations, VCF Automation, VCF Operations for Logs, VCF Operations for Networks och Identity Broker",
  "Fleet Operations & Automation": "Operations och Automation i fleeten",
  "Fleet-wide Operations & Automation components are deployed on the primary instance ({name}) and provide centralized observability, automation, and identity services for all instances in the fleet.":
    "De gemensamma komponenterna för Operations och Automation körs i den primära instansen ({name}) och ger övervakning, automation och identitetstjänster för alla instanser i fleeten.",
  "Fleet-Controlled Operations": "Drift som styrs från fleeten",
  "This VCF instance operates as a secondary instance within a fleet deployment. Operations & Automation components ({list}) are managed centrally by the fleet primary instance and are not deployed locally to this instance.":
    "Den här VCF-instansen är en sekundär instans i en fleet. Komponenterna för Operations och Automation ({list}) förvaltas centralt från fleetens primära instans och installeras inte lokalt.",
  "This architecture provides centralized observability and automation across the entire fleet while reducing management overhead and appliance footprint on secondary instances.":
    "Det ger central övervakning och automation för hela fleeten och minskar management-overheaden och antalet appliances i de sekundära instanserna.",
  "Local Components:": "Lokala komponenter:",
  "vCenter Server, NSX Manager, and NSX Edge are deployed locally to this instance for autonomous workload management. Fleet Lifecycle and SDDC Lifecycle services remain on the primary instance in the VCF Management Services (VCFMS) cluster.":
    "vCenter Server, NSX Manager och NSX Edge installeras lokalt i instansen så att workloads kan förvaltas självständigt. Tjänsterna Fleet Lifecycle och SDDC Lifecycle ligger kvar i klustret VCF Management Services (VCFMS) i den primära instansen.",
  "SDDC Manager, vCenter Server, NSX Manager, and NSX Edge are deployed locally to this instance for autonomous workload management.":
    "SDDC Manager, vCenter Server, NSX Manager och NSX Edge installeras lokalt i instansen så att workloads kan förvaltas självständigt.",
  "Role:": "Roll:",
  "Primary Instance (Fleet Controller)": "Primär instans (fleet controller)",
  "Secondary Instance": "Sekundär instans",
  "Management Hosts:": "Management-hostar:",
  "{name} - Fleet HLD": "{name} - Fleet HLD",
  "{name} - Fleet Executive Brief": "{name} - Fleet Executive Brief",

  // ---------- disaster recovery -----------------------------------------------------------------
  "Disaster Recovery": "Katastrofåterställning (DR)",
  "VMware Live Site Recovery + vSphere Replication": "VMware Live Site Recovery och vSphere Replication",
  "VMware Live Site Recovery (orchestration)": "VMware Live Site Recovery (orkestrering)",
  "vSphere Replication only": "Enbart vSphere Replication",
  "Not specified": "Inte angivet",
  "Protection Type": "Skyddstyp",
  "Recovery Site": "Återställningssite",
  "Recovery Site Location": "Återställningssitens plats",
  "Target RPO": "Mål för RPO",
  "Not set": "Inte satt",
  "Target RTO": "Mål för RTO",
  "Site protection through VMware Live Recovery — VMware Live Site Recovery orchestration (formerly SRM) over vSphere Replication, with a paired recovery site.":
    "Siteskydd med VMware Live Recovery: VMware Live Site Recovery (tidigare SRM) styr återställningen över vSphere Replication, mot en parad återställningssite.",
  "VCF 9.1 extends vSAN Replication to workloads on any source storage when the replication target is vSAN ESA. Standard vSphere Replication minimum RPO is 5 minutes.":
    "I VCF 9.1 kan vSAN Replication användas för workloads på vilken källagring som helst, när målet är vSAN ESA. Den minsta RPO:n med vanlig vSphere Replication är 5 minuter.",

  // ---------- appendices ------------------------------------------------------------------------
  "Appendix A: IP Address Allocation": "Bilaga A: IP-adresser",
  "The following table documents all IP address allocations for VCF management components. These addresses should be reserved in organizational IPAM systems and configured in DNS prior to deployment.":
    "Tabellen visar alla IP-adresser för management-komponenterna i VCF. Adresserna ska reserveras i organisationens IPAM och läggas in i DNS före installationen.",
  "Appendix B: VLAN Assignment": "Bilaga B: VLAN",
  "The following table documents VLAN assignments for all VCF network segments. Physical switch configurations must align with these assignments prior to deployment.":
    "Tabellen visar VLAN för alla nätverkssegment i VCF. De fysiska switcharna ska vara konfigurerade efter dem före installationen.",
  "NSX Manager VIP": "NSX Manager VIP",
  "VCF Operations VIP": "VCF Operations VIP",
  "VCF Automation VIP": "VCF Automation VIP",
  "NSX Manager {n}": "NSX Manager {n}",
  "NSX Edge {n}": "NSX Edge {n}",
  "VCF Operations {n}": "VCF Operations {n}",
  "VCF Automation {n}": "VCF Automation {n}",

  // ---------- bare list items (before the bullet is added) --------------------------------------
  "Enable LLDP on all host-facing ports": "LLDP aktiverat på alla portar mot hostar",
  "Configure port-channel/LAG for NIC redundancy": "Port-channel/LAG för redundans mellan nätverkskorten",
  "Configure trunk ports on ToR switches allowing VLANs: {list}":
    "Trunkportar på ToR-switcharna som tillåter VLAN: {list}",
  "Set MTU 9216 on all ports carrying {list} traffic": "MTU 9216 på alla portar som bär trafik för {list}",
  "Deploy a production-ready VMware Cloud Foundation infrastructure":
    "En VMware Cloud Foundation-infrastruktur som är redo för produktion",
  "Provide high availability and fault tolerance for all management components":
    "Hög tillgänglighet och feltolerans för alla management-komponenter",
  "Enable automated workload provisioning and lifecycle management":
    "Automatiserad provisionering av workloads och automatiserad livscykelhantering",
  "Implement software-defined networking with NSX for security and micro-segmentation":
    "Software-defined networking med NSX för säkerhet och mikrosegmentering",
  "Deliver {tb} TB of storage capacity using {type}": "{tb} TB lagringskapacitet med {type}",
  "Deliver scalable storage capacity using {type}": "Skalbar lagringskapacitet med {type}",
  "Meet defined capacity requirements with planned growth capability":
    "Uppfyllda kapacitetskrav med utrymme för planerad tillväxt",
  "All VCF management components deployed and operational":
    "Alla management-komponenter i VCF är installerade och i drift",
  "Network connectivity validated across all VLANs and segments":
    "Nätverksanslutningen är verifierad för alla VLAN och segment",
  "Storage pools provisioned with required capacity and redundancy":
    "Lagringen är uppsatt med den kapacitet och redundans som krävs",
  "Successful workload migration or deployment validation": "Migrering eller installation av workloads är verifierad",
  "Operations monitoring and alerting configured and tested":
    "Övervakning och larm i VCF Operations är konfigurerade och testade",
  "The organization": "Organisationen",
  "Private Cloud Infrastructure": "Privat molninfrastruktur",
  "Software-Defined Infrastructure": "Mjukvarudefinierad infrastruktur",
  "Workload Automation": "Automatisering av workloads",
  "Operational Excellence": "Effektiv drift",
  "Scalable Capacity": "Skalbar kapacitet",
  "Security and Compliance": "Säkerhet och compliance",
  "All server hardware meets VMware VCF Hardware Compatibility List (HCL) requirements":
    "All serverhårdvara finns med i VMware:s Hardware Compatibility List (HCL) för VCF",
  "Physical network infrastructure is pre-configured per VCF networking requirements":
    "Det fysiska nätverket är förberett enligt VCF:s nätverkskrav",
  "DNS and NTP services are available and properly configured":
    "DNS och NTP finns tillgängliga och är rätt konfigurerade",
  "Required IP addresses and VLANs have been allocated per the design specifications":
    "IP-adresser och VLAN är tilldelade enligt designen",
  "Active Directory or LDAP is available for identity federation (if required)":
    "Active Directory eller LDAP finns tillgängligt för identitetsfederering (om det behövs)",
  "Appropriate licenses for all VMware products have been procured":
    "Licenser för alla VMware-produkter är upphandlade",
  "Physical datacenter meets power, cooling, and rack space requirements":
    "Datacentret uppfyller kraven på ström, kyla och rackutrymme",
  "Design must adhere to VMware Cloud Foundation validated design principles":
    "Designen ska följa VMware Cloud Foundations validerade designprinciper",
  "Hardware must be sourced from VMware-certified vendors":
    "Hårdvaran ska komma från leverantörer som är certifierade av VMware",
  "Network design must comply with VCF networking requirements including MTU and VLAN specifications":
    "Nätverksdesignen ska uppfylla VCF:s nätverkskrav, bland annat för MTU och VLAN",
  "Storage design must meet VCF requirements for boot and capacity devices":
    "Lagringsdesignen ska uppfylla VCF:s krav på boot- och kapacitetsenheter",
  "VCF - VMware Cloud Foundation: The integrated software platform for private cloud":
    "VCF - VMware Cloud Foundation: den integrerade mjukvaruplattformen för privat moln",
  "SDDC - Software-Defined Data Center: Virtualized compute, storage, and networking infrastructure":
    "SDDC - Software-Defined Data Center: virtualiserad infrastruktur för compute, lagring och nätverk",
  "vSAN - VMware Virtual SAN: Software-defined storage using local host drives":
    "vSAN - VMware Virtual SAN: mjukvarudefinierad lagring på hostarnas lokala diskar",
  "vSAN ESA - vSAN Express Storage Architecture: Next-generation vSAN with enhanced performance":
    "vSAN ESA - vSAN Express Storage Architecture: nästa generations vSAN med bättre prestanda",
  "NSX - VMware NSX: Network virtualization and security platform":
    "NSX - VMware NSX: plattform för nätverksvirtualisering och säkerhet",
  "FTT - Failures to Tolerate: Number of simultaneous failures a vSAN policy can sustain":
    "FTT - Failures to Tolerate: antal samtidiga fel som en vSAN-policy klarar",
  "HA - High Availability: vSphere feature providing VM restart on host failure":
    "HA - High Availability: funktion i vSphere som startar om VM:er när en host går ner",
  "DRS - Distributed Resource Scheduler: vSphere feature for automated workload balancing":
    "DRS - Distributed Resource Scheduler: funktion i vSphere som fördelar lasten automatiskt",
  "HCL - Hardware Compatibility List: VMware-certified hardware for VCF deployment":
    "HCL - Hardware Compatibility List: hårdvara som VMware har certifierat för VCF",
  "with Kerberos authentication": "med Kerberos-autentisering",
  "Failed to generate Word document: {message}": "Word-dokumentet kunde inte skapas: {message}",
  "Unknown error": "Okänt fel",
};
