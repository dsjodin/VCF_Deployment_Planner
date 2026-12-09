/*
 * Design decision texts, English and Swedish side by side.
 *
 * The generator (src/lib/designDecisionGenerator.jsx) decides WHICH decisions apply and with which
 * parameters; this file holds WHAT they say. Placeholders: see src/texts/render.js. Change a text
 * here and every design picks it up at its next export, unless someone edited that decision by hand.
 *
 * Keep the English texts as they are unless the wording is meant to change: decisions already saved
 * in a design are matched against them to know they were not edited.
 *
 * Swedish: product names and established terms stay in English with Swedish inflection
 * (vSAN-kluster, NSX Manager:s, runtime). Decisions are written as statements ("... driftsätts ...").
 */

export const DECISION_TEXTS = {
  // ---------- architecture ----------------------------------------------------------------------
  "architecture.standard": {
    category: "architecture",
    decisionType: "Recommendation",
    decision: {
      en: "Deploy Standard management architecture",
      sv: "Management-domänen byggs med standardarkitektur",
    },
    rationale: {
      en: "Standard architecture provides dedicated resources for management components, ensuring workload isolation and predictable management plane performance.",
      sv: "Standardarkitekturen ger management-komponenterna egna resurser. Därmed hålls de isolerade från arbetslasterna, och management-planet får förutsägbar prestanda.",
    },
    implications: {
      en: "Dedicated hosts for management require additional hardware investment. Provides clear separation between management and workload resources.",
      sv: "Egna värdar för management kräver mer hårdvara. I gengäld blir gränsen mellan management- och workload-resurser tydlig.",
    },
  },
  "architecture.consolidated": {
    category: "architecture",
    decisionType: "Recommendation",
    decision: {
      en: "Deploy Consolidated management architecture",
      sv: "Management-domänen byggs med konsoliderad arkitektur",
    },
    rationale: {
      en: "Consolidated architecture reduces hardware footprint by running management and initial workloads on shared infrastructure, suitable for smaller deployments or POCs.",
      sv: "Den konsoliderade arkitekturen kör management och de första arbetslasterna på gemensam infrastruktur. Det minskar mängden hårdvara och passar mindre miljöer och POC:er.",
    },
    implications: {
      en: "Management and workload VMs share compute resources. Capacity planning must account for both. Future expansion may require migration to standard architecture.",
      sv: "Management- och workload-VM:er delar på beräkningsresurserna, så kapacitetsplaneringen måste räkna med båda. En senare utbyggnad kan kräva en övergång till standardarkitektur.",
    },
  },
  "compute.consolidated-resource-pools": {
    category: "compute",
    decisionType: "Recommendation",
    decision: {
      en: "Separate management and workload capacity in the consolidated cluster with vSphere resource pools",
      sv: "Management- och workload-kapacitet separeras i det konsoliderade klustret med vSphere resource pools",
    },
    rationale: {
      en: "Management appliances (vCenter, NSX Manager, SDDC Manager, VCF Operations, VCF Automation) share hosts with workloads. A management resource pool with high shares and a CPU/memory reservation that matches the management footprint protects the control plane under contention, while workloads run in their own pool.",
      sv: "Management-appliancerna (vCenter, NSX Manager, SDDC Manager, VCF Operations, VCF Automation) delar värdar med arbetslasterna. En resource pool för management med höga shares och en CPU- och minnesreservation som motsvarar management-delens storlek skyddar kontrollplanet vid resursbrist. Arbetslasterna körs i en egen pool.",
    },
    implications: {
      en: "Reservations must be updated when appliances are added or resized. Do not place workload VMs at the cluster root next to the resource pools, since siblings with different share levels give unpredictable results.",
      sv: "Reservationerna måste uppdateras när appliances läggs till eller ändrar storlek. Workload-VM:er ska inte ligga direkt i klustrets rot bredvid resource pools, eftersom syskon med olika shares-nivåer ger oförutsägbara resultat.",
    },
  },
  "network.consolidated-workload-networking": {
    category: "network",
    decisionType: "Recommendation",
    decision: {
      en: "Connect workloads through NSX in the management domain (VPCs or segments on an NSX Edge cluster)",
      sv: "Arbetslasterna ansluts via NSX i management-domänen (VPC:er eller segment på ett NSX Edge-kluster)",
    },
    rationale: {
      en: "In a consolidated design there is no workload domain NSX instance. Workload networking is built on the management domain NSX Manager with an NSX Edge cluster, as in the workbook tab Configure Management Domain (NSX Edge cluster, VPC configuration).",
      sv: "I en konsoliderad design finns ingen egen NSX-instans för en workload-domän. Nätverket för arbetslasterna byggs på management-domänens NSX Manager med ett NSX Edge-kluster, enligt fliken Configure Management Domain i workbooken (NSX Edge cluster, VPC configuration).",
    },
    implications: {
      en: "Edge sizing and uplink/BGP design must cover workload north-south traffic as well as management. Plan the move to dedicated workload domains if workload networking outgrows the shared Edge cluster.",
      sv: "Dimensioneringen av Edge och designen av upplänkar och BGP måste täcka arbetslasternas nord-sydliga trafik utöver management. Övergången till dedikerade workload-domäner bör planeras om nätverket för arbetslasterna växer ur det delade Edge-klustret.",
    },
  },
  "architecture.vcf-version": {
    category: "architecture",
    decisionType: "Fixed",
    decision: {
      en: "Deploy VMware Cloud Foundation version {version}",
      sv: "VMware Cloud Foundation driftsätts i version {version}",
    },
    rationale: {
      en: "VCF {version} provides the latest features, security updates, and component versions. This version aligns with the organization's support and lifecycle requirements.",
      sv: "VCF {version} ger de senaste funktionerna, säkerhetsuppdateringarna och komponentversionerna. Versionen stämmer med organisationens krav på support och livscykel.",
    },
    implications: {
      en: "All components will be deployed at VCF {version} certified versions. Future upgrades will follow the VCF lifecycle management process.",
      sv: "Alla komponenter driftsätts i de versioner som är certifierade för VCF {version}. Framtida uppgraderingar följer VCF:s process för livscykelhantering.",
    },
  },

  // ---------- compute ---------------------------------------------------------------------------
  "compute.mgmt-hosts": {
    category: "compute",
    decisionType: "Recommendation",
    decision: {
      en: "Configure {hostCount} ESX hosts in the management domain with {cores} cores and {ramGB} GB RAM per host",
      sv: "Management-domänen får {hostCount} ESX-värdar med {cores} kärnor och {ramGB} GB RAM per värd",
    },
    rationale: {
      en: "Host sizing provides sufficient resources for all management VMs with overhead for HA failover. {sockets}-socket configuration balances licensing costs with compute density.",
      sv: "Värdarna är dimensionerade för alla management-VM:er med marginal för failover i HA. Konfigurationen med {sockets} sockets balanserar licenskostnad mot beräkningstäthet.",
    },
    implications: {
      en: "Total management domain capacity: {totalCores} cores, {totalRamGB} GB RAM. HA reservation reduces available capacity by one host equivalent.",
      sv: "Management-domänens totala kapacitet: {totalCores} kärnor och {totalRamGB} GB RAM. Reservationen för HA minskar den tillgängliga kapaciteten med motsvarande en värd.",
    },
  },
  "compute.ha": {
    category: "compute",
    decisionType: "Fixed",
    decision: {
      en: "Enable vSphere High Availability (HA) for all clusters",
      sv: "vSphere High Availability (HA) aktiveras för alla kluster",
    },
    rationale: {
      en: "HA ensures automatic VM restart in case of host failure, meeting availability requirements for management and workload VMs.",
      sv: "HA startar om VM:er automatiskt när en värd fallerar. Därmed uppfylls tillgänglighetskraven för både management- och workload-VM:er.",
    },
    implications: {
      en: "One host worth of resources is reserved for failover capacity. Admission control prevents over-commitment that would prevent VM restart during failure.",
      sv: "Resurser motsvarande en värd reserveras för failover. Admission control förhindrar en överallokering som annars skulle stoppa omstarten av VM:er vid ett fel.",
    },
  },
  "compute.drs": {
    category: "compute",
    decisionType: "Recommendation",
    decision: {
      en: "Enable vSphere Distributed Resource Scheduler (DRS) in fully automated mode",
      sv: "vSphere Distributed Resource Scheduler (DRS) aktiveras i helautomatiskt läge",
    },
    rationale: {
      en: "DRS automatically balances workload across cluster hosts, optimizing resource utilization and enabling automated host maintenance.",
      sv: "DRS fördelar lasten mellan klustrets värdar automatiskt. Det ger bättre resursutnyttjande och gör att värdar kan tas ur drift för underhåll utan manuella flyttar.",
    },
    implications: {
      en: "VMs may migrate between hosts based on resource demands. vMotion network must be properly sized for migration traffic.",
      sv: "VM:er kan flyttas mellan värdar efter resursbehov. vMotion-nätet måste därför vara dimensionerat för migreringstrafiken.",
    },
  },

  // ---------- storage ---------------------------------------------------------------------------
  "storage.primary-vsan": {
    category: "storage",
    decisionType: "Recommendation",
    decision: {
      en: "Deploy {storageType} as primary storage with {capacityTB} TB raw capacity",
      sv: "{storageType} används som primär lagring med {capacityTB} TB rå kapacitet",
    },
    rationale: {
      en: "vSAN provides integrated software-defined storage with tight vSphere integration. {architectureNote}",
      sv: "vSAN ger integrerad mjukvarudefinierad lagring med tät koppling till vSphere. {architectureNote}",
    },
    implications: {
      en: "Storage overhead for {raid} with FTT={ftt} reduces usable capacity. Regular monitoring of storage health and capacity is required.",
      sv: "Overhead för {raid} med FTT={ftt} minskar den användbara kapaciteten. Lagringens hälsa och kapacitet behöver övervakas löpande.",
    },
  },
  "storage.primary-external": {
    category: "storage",
    decisionType: "Recommendation",
    decision: {
      en: "Deploy {storageType} as primary storage with {capacityTB} TB raw capacity",
      sv: "{storageType} används som primär lagring med {capacityTB} TB rå kapacitet",
    },
    rationale: {
      en: "External storage provides separation of compute and storage layers, leveraging existing storage investments and expertise.",
      sv: "Extern lagring skiljer beräknings- och lagringsskikten åt och tar tillvara befintliga investeringar och kunskap om lagring.",
    },
    implications: {
      en: "Storage overhead for {raid} with FTT={ftt} reduces usable capacity. Regular monitoring of storage health and capacity is required.",
      sv: "Overhead för {raid} med FTT={ftt} minskar den användbara kapaciteten. Lagringens hälsa och kapacitet behöver övervakas löpande.",
    },
  },
  "storage.protection": {
    category: "storage",
    decisionType: "Recommendation",
    decision: {
      en: "Configure storage protection with FTT={ftt} using {raid} policy",
      sv: "Lagringen skyddas med FTT={ftt} och policyn {raid}",
    },
    rationale: {
      en: "FTT={ftt} provides tolerance for {ftt} simultaneous component {ftt|failure|failures}. {raidDescription} balances protection with capacity efficiency.",
      sv: "FTT={ftt} tål {ftt} {ftt|samtidigt komponentfel|samtidiga komponentfel}. {raidDescription} balanserar skydd mot kapacitetseffektivitet.",
    },
    implications: {
      en: "Storage efficiency is {efficiency} of raw capacity. Rebuild times depend on cluster size and workload.",
      sv: "Lagringseffektiviteten är {efficiency} av den råa kapaciteten. Tiden för återuppbyggnad beror på klustrets storlek och lasten.",
    },
  },
  "storage.mgmt-storage-model": {
    category: "storage",
    decisionType: "Recommendation",
    decision: {
      en: "Deploy {model} storage model for management domain using vSAN HCI Mesh",
      sv: "Management-domänen använder en {model} lagringsmodell med vSAN HCI Mesh",
    },
    rationale: {
      en: "{modelRationale}",
      sv: "{modelRationale}",
    },
    implications: {
      en: "{clusterCount} storage {clusterCount|cluster|clusters} with {hostCount} total hosts providing {capacityTB} TB capacity via HCI Mesh. No additional appliance VMs required.",
      sv: "{clusterCount} {clusterCount|lagringskluster|lagringskluster} med totalt {hostCount} värdar ger {capacityTB} TB kapacitet via HCI Mesh. Inga extra appliance-VM:er behövs.",
    },
  },
  "storage.wld-storage-model": {
    category: "storage",
    decisionType: "Recommendation",
    decision: {
      en: 'Deploy {model} storage model for "{domain}" using vSAN HCI Mesh',
      sv: '"{domain}" använder en {model} lagringsmodell med vSAN HCI Mesh',
    },
    rationale: {
      en: "{modelRationale}",
      sv: "{modelRationale}",
    },
    implications: {
      en: "{clusterCount} storage {clusterCount|cluster|clusters} with {hostCount} total hosts providing {capacityTB} TB capacity. HCI Mesh requires no additional appliance VMs.",
      sv: "{clusterCount} {clusterCount|lagringskluster|lagringskluster} med totalt {hostCount} värdar ger {capacityTB} TB kapacitet. HCI Mesh kräver inga extra appliance-VM:er.",
    },
  },

  // ---------- network ---------------------------------------------------------------------------
  "network.host-nics": {
    category: "network",
    decisionType: "Recommendation",
    decision: {
      en: "Configure {nicCount} x {nicSpeedGbps} Gbps network adapters per host",
      sv: "Varje värd får {nicCount} x {nicSpeedGbps} Gbps nätverkskort",
    },
    rationale: {
      en: "Multi-NIC configuration provides bandwidth for all traffic types (management, vMotion, vSAN, overlay) with redundancy for NIC failure.",
      sv: "Flera nätverkskort ger bandbredd för alla trafiktyper (management, vMotion, vSAN, overlay) och redundans om ett kort fallerar.",
    },
    implications: {
      en: "Physical switch ports and cabling must match host NIC configuration. Network team coordination required for VLAN and MTU configuration.",
      sv: "Fysiska switchportar och kablage måste motsvara värdarnas nätverkskort. VLAN och MTU behöver samordnas med nätverksteamet.",
    },
  },
  "network.jumbo-frames": {
    category: "network",
    decisionType: "Recommendation",
    decision: {
      en: "Enable Jumbo Frames (MTU 9000) for vSAN and vMotion networks",
      sv: "Jumbo frames (MTU 9000) aktiveras för vSAN- och vMotion-näten",
    },
    rationale: {
      en: "Jumbo frames reduce CPU overhead and improve throughput for high-bandwidth traffic like vMotion migrations and vSAN replication.",
      sv: "Jumbo frames minskar CPU-overhead och ökar genomströmningen för trafik med hög bandbredd, som vMotion-migreringar och vSAN-replikering.",
    },
    implications: {
      en: "End-to-end MTU configuration required on all network devices. MTU mismatch will cause connectivity issues.",
      sv: "MTU måste vara konfigurerad hela vägen genom alla nätverksenheter. Olika MTU längs vägen ger anslutningsproblem.",
    },
  },
  "network.nsx": {
    category: "network",
    decisionType: "Fixed",
    decision: {
      en: "Deploy NSX for software-defined networking and micro-segmentation",
      sv: "NSX driftsätts för mjukvarudefinierat nätverk och mikrosegmentering",
    },
    rationale: {
      en: "NSX provides overlay networking for workloads, enabling network virtualization independent of physical infrastructure. Micro-segmentation enhances security posture.",
      sv: "NSX ger arbetslasterna overlay-nätverk, och därmed virtualiseras nätverket oberoende av den fysiska infrastrukturen. Mikrosegmentering stärker säkerheten.",
    },
    implications: {
      en: "NSX Manager cluster requires resources in management domain. Network team training on NSX operations recommended.",
      sv: "NSX Manager-klustret kräver resurser i management-domänen. Nätverksteamet bör utbildas i drift av NSX.",
    },
  },

  // ---------- security --------------------------------------------------------------------------
  "security.rbac": {
    category: "security",
    decisionType: "Fixed",
    decision: {
      en: "Implement role-based access control (RBAC) for all VCF components",
      sv: "Rollbaserad åtkomstkontroll (RBAC) införs för alla VCF-komponenter",
    },
    rationale: {
      en: "RBAC ensures least-privilege access to infrastructure components, supporting compliance and security requirements.",
      sv: "RBAC ger åtkomst enligt principen om minsta behörighet till infrastrukturkomponenterna och stödjer därmed krav på regelefterlevnad och säkerhet.",
    },
    implications: {
      en: "Identity source integration required (Active Directory recommended). Access policies must be defined and maintained.",
      sv: "En identitetskälla måste integreras (Active Directory rekommenderas). Behörighetsreglerna måste definieras och förvaltas.",
    },
  },

  // ---------- operations ------------------------------------------------------------------------
  "operations.vcf-operations-ha": {
    category: "operations",
    decisionType: "Recommendation",
    decision: {
      en: "Deploy VCF Operations in {mode} mode for infrastructure monitoring",
      sv: "VCF Operations driftsätts i läget {mode} för övervakning av infrastrukturen",
    },
    rationale: {
      en: "HA deployment provides resilient monitoring with no single point of failure for the monitoring platform.",
      sv: "En HA-installation ger en robust övervakning där övervakningsplattformen saknar enskild felpunkt.",
    },
    implications: {
      en: "VCF Operations requires {nodeCount} {nodeCount|node|nodes} with associated compute, memory, and storage resources.",
      sv: "VCF Operations kräver {nodeCount} {nodeCount|nod|noder} med tillhörande beräknings-, minnes- och lagringsresurser.",
    },
  },
  "operations.vcf-operations-simple": {
    category: "operations",
    decisionType: "Recommendation",
    decision: {
      en: "Deploy VCF Operations in {mode} mode for infrastructure monitoring",
      sv: "VCF Operations driftsätts i läget {mode} för övervakning av infrastrukturen",
    },
    rationale: {
      en: "Simple deployment provides cost-effective monitoring suitable for smaller environments.",
      sv: "En enkel installation ger kostnadseffektiv övervakning som passar mindre miljöer.",
    },
    implications: {
      en: "VCF Operations requires {nodeCount} {nodeCount|node|nodes} with associated compute, memory, and storage resources.",
      sv: "VCF Operations kräver {nodeCount} {nodeCount|nod|noder} med tillhörande beräknings-, minnes- och lagringsresurser.",
    },
  },
  "operations.vcf-logs": {
    category: "operations",
    decisionType: "Recommendation",
    decision: {
      en: "Deploy VCF Operations for Logs in {mode} mode for centralized logging",
      sv: "VCF Operations for Logs driftsätts i läget {mode} för central loggning",
    },
    rationale: {
      en: "Centralized log aggregation enables troubleshooting, compliance auditing, and security analysis across all VCF components.",
      sv: "Central insamling av loggar gör felsökning, granskning av regelefterlevnad och säkerhetsanalys möjlig för alla VCF-komponenter.",
    },
    implications: {
      en: "Log retention policies must be defined. Storage sizing depends on log volume and retention requirements.",
      sv: "Regler för hur länge loggar sparas måste definieras. Lagringsbehovet beror på loggvolymen och kraven på lagringstid.",
    },
  },
  "operations.vcf-automation": {
    category: "operations",
    decisionType: "Recommendation",
    decision: {
      en: "Deploy VCF Automation in {mode} mode for self-service provisioning",
      sv: "VCF Automation driftsätts i läget {mode} för självbetjäning",
    },
    rationale: {
      en: "VCF Automation enables self-service infrastructure provisioning with governance controls, reducing operational overhead.",
      sv: "VCF Automation ger självbetjäning av infrastruktur med styrning och kontroll, och det minskar den manuella driftinsatsen.",
    },
    implications: {
      en: "Blueprint development and catalog management required. Integration with approval workflows recommended.",
      sv: "Blueprints måste tas fram och katalogen förvaltas. Integration med godkännandeflöden rekommenderas.",
    },
  },

  // ---------- Supervisor and VKS ----------------------------------------------------------------
  "architecture.supervisor-ha": {
    category: "architecture",
    decisionType: "Recommendation",
    decision: {
      en: 'Deploy Supervisor in High-Availability (3 CP node) mode on "{domain}"',
      sv: 'Supervisor driftsätts i läget High-Availability (3 CP-noder) på "{domain}"',
    },
    rationale: {
      en: "High-availability Supervisor provides 3 control plane nodes for production workloads, ensuring Kubernetes API availability during node failures or upgrades.",
      sv: "En Supervisor med hög tillgänglighet har 3 noder i kontrollplanet för produktionslaster. Därmed är Kubernetes API:t tillgängligt även när en nod fallerar eller uppgraderas.",
    },
    implications: {
      en: "Requires additional compute resources for 3 control plane VMs. Provides zero-downtime upgrades for the Supervisor control plane.",
      sv: "Kräver extra beräkningsresurser för 3 VM:er i kontrollplanet. Supervisors kontrollplan kan då uppgraderas utan avbrott.",
    },
  },
  "architecture.supervisor-simple": {
    category: "architecture",
    decisionType: "Recommendation",
    decision: {
      en: 'Deploy Supervisor in Simple (1 CP node) mode on "{domain}"',
      sv: 'Supervisor driftsätts i läget Simple (1 CP-nod) på "{domain}"',
    },
    rationale: {
      en: "Simple Supervisor with a single control plane node is suitable for development or non-critical environments. Can be scaled to HA post-deployment.",
      sv: "En enkel Supervisor med en nod i kontrollplanet passar utvecklingsmiljöer och miljöer som inte är kritiska. Den kan skalas upp till HA efter driftsättningen.",
    },
    implications: {
      en: "Single point of failure for the Kubernetes API. Suitable for non-production. Upgrade to HA requires a maintenance window.",
      sv: "Kubernetes API:t får en enskild felpunkt, så lösningen passar inte för produktion. En uppgradering till HA kräver ett servicefönster.",
    },
  },
  "architecture.supervisor-multi-zone": {
    category: "architecture",
    decisionType: "Fixed",
    decision: {
      en: 'Configure multi-zone Supervisor topology on "{domain}"',
      sv: 'Supervisor konfigureras med flera zoner på "{domain}"',
    },
    rationale: {
      en: "Multi-zone Supervisor distributes workloads across 3 vSphere clusters (one per zone), providing fault domain isolation at the cluster level.",
      sv: "En Supervisor med flera zoner fördelar arbetslasterna på 3 vSphere-kluster (ett per zon). Det ger isolering av feldomäner på klusternivå.",
    },
    implications: {
      en: "CRITICAL: Zone configuration is immutable after activation. Requires 3 vSphere clusters in the workload domain, one mapped to each zone.",
      sv: "KRITISKT: Zonkonfigurationen kan inte ändras efter aktiveringen. Workload-domänen behöver 3 vSphere-kluster, ett kopplat till varje zon.",
    },
  },
  "architecture.supervisor-single-zone": {
    category: "architecture",
    decisionType: "Fixed",
    decision: {
      en: 'Configure single-zone Supervisor topology on "{domain}"',
      sv: 'Supervisor konfigureras med en zon på "{domain}"',
    },
    rationale: {
      en: "Single-zone Supervisor runs all workloads within one vSphere cluster. Simpler to operate but no cluster-level fault isolation.",
      sv: "En Supervisor med en zon kör alla arbetslaster i ett vSphere-kluster. Den är enklare att driva men saknar isolering av fel på klusternivå.",
    },
    implications: {
      en: "CRITICAL: Single-zone cannot be converted to multi-zone post-deployment. Plan capacity within a single vSphere cluster.",
      sv: "KRITISKT: En zon kan inte göras om till flera zoner efter driftsättningen. Kapaciteten måste planeras inom ett vSphere-kluster.",
    },
  },
  "network.supervisor-nsx-vpc": {
    category: "network",
    decisionType: "Recommendation",
    decision: {
      en: 'Use NSX VPC (recommended for VCF 9) networking for Supervisor on "{domain}"',
      sv: 'Supervisor på "{domain}" använder nätverk med NSX VPC (rekommenderas för VCF 9)',
    },
    rationale: {
      en: "NSX VPC is the recommended networking stack for VCF 9 Supervisors. It provides project-level network isolation with simplified consumption via VPC constructs.",
      sv: "NSX VPC är den rekommenderade nätverksstacken för Supervisor i VCF 9. Den ger nätverksisolering per projekt och enklare konsumtion via VPC:er.",
    },
    implications: {
      en: "Requires NSX 4.2+ with VPC feature enabled. Each namespace can be assigned its own VPC for tenant-level isolation.",
      sv: "Kräver NSX 4.2 eller senare med VPC-funktionen aktiverad. Varje namespace kan få en egen VPC för isolering per tenant.",
    },
  },
  "network.supervisor-nsx-classic": {
    category: "network",
    decisionType: "Recommendation",
    decision: {
      en: 'Use NSX Classic networking for Supervisor on "{domain}"',
      sv: 'Supervisor på "{domain}" använder nätverk med NSX Classic',
    },
    rationale: {
      en: "NSX Classic provides overlay networking with distributed firewall. Suitable when existing NSX skills and policies are in place.",
      sv: "NSX Classic ger overlay-nätverk med distribuerad brandvägg. Det passar när det redan finns kunskap om NSX och etablerade policyer.",
    },
    implications: {
      en: "Requires NSX transport zones configured for the workload domain. Namespace networking uses NSX segments directly.",
      sv: "Kräver transportzoner i NSX för workload-domänen. Nätverket för namespaces använder NSX-segment direkt.",
    },
  },
  "network.supervisor-vds": {
    category: "network",
    decisionType: "Recommendation",
    decision: {
      en: 'Use {stackLabel} networking for Supervisor on "{domain}"',
      sv: 'Supervisor på "{domain}" använder nätverk med {stackLabel}',
    },
    rationale: {
      en: "VDS networking avoids NSX dependency but limits network isolation to VLAN-based segmentation. No overlay or micro-segmentation capabilities.",
      sv: "Nätverk med VDS undviker beroendet av NSX men begränsar isoleringen till segmentering med VLAN. Overlay och mikrosegmentering finns inte.",
    },
    implications: {
      en: "Limited to VLAN-backed networking. No east-west micro-segmentation between pods/VMs.",
      sv: "Begränsat till VLAN-baserade nät. Ingen mikrosegmentering av öst-västlig trafik mellan poddar och VM:er.",
    },
  },
  "network.supervisor-avi": {
    category: "network",
    decisionType: "Fixed",
    decision: {
      en: 'Deploy Avi Load Balancer (NSX ALB) for Supervisor ingress and L4 services on "{domain}"',
      sv: 'Avi Load Balancer (NSX ALB) driftsätts för ingress och L4-tjänster till Supervisor på "{domain}"',
    },
    rationale: {
      en: "Supervisor requires an external load balancer for Kubernetes API access, ingress controllers, and LoadBalancer-type services. Avi (NSX Advanced Load Balancer) is the supported solution for VCF 9.",
      sv: "Supervisor kräver en extern lastbalanserare för åtkomst till Kubernetes API:t, ingress controllers och tjänster av typen LoadBalancer. Avi (NSX Advanced Load Balancer) är den lösning som stöds i VCF 9.",
    },
    implications: {
      en: "Avi Controller cluster (3 nodes recommended for HA) must be deployed and configured before Supervisor activation. Service Engine VMs consume compute resources in the workload domain.",
      sv: "Avi Controller-klustret (3 noder rekommenderas för HA) måste driftsättas och konfigureras innan Supervisor aktiveras. Service Engine-VM:erna tar beräkningsresurser i workload-domänen.",
    },
  },
  "compute.vks-cluster-ha": {
    category: "compute",
    decisionType: "Recommendation",
    decision: {
      en: 'Deploy VKS cluster "{name}" with {controlPlaneCount} control plane and {workerCount} worker nodes (K8s {kubernetesVersion})',
      sv: 'VKS-klustret "{name}" driftsätts med {controlPlaneCount} noder i kontrollplanet och {workerCount} {workerCount|workernod|workernoder} (K8s {kubernetesVersion})',
    },
    rationale: {
      en: "Production VKS cluster with 3 control plane nodes for HA. {workerCount} worker nodes sized for workload requirements.",
      sv: "Ett VKS-kluster för produktion med 3 noder i kontrollplanet för HA. {workerCount} {workerCount|workernod|workernoder} är dimensionerade efter arbetslasternas behov.",
    },
    implications: {
      en: "VKS cluster consumes {vmCount} VMs in the target namespace. Kubernetes version {kubernetesVersion} must be available in the Supervisor content library.",
      sv: "VKS-klustret tar {vmCount} VM:er i mål-namespacet. Kubernetes version {kubernetesVersion} måste finnas i Supervisors content library.",
    },
  },
  "compute.vks-cluster-single": {
    category: "compute",
    decisionType: "Recommendation",
    decision: {
      en: 'Deploy VKS cluster "{name}" with {controlPlaneCount} control plane and {workerCount} worker nodes (K8s {kubernetesVersion})',
      sv: 'VKS-klustret "{name}" driftsätts med {controlPlaneCount} {controlPlaneCount|nod|noder} i kontrollplanet och {workerCount} {workerCount|workernod|workernoder} (K8s {kubernetesVersion})',
    },
    rationale: {
      en: "Development VKS cluster with single control plane node. {workerCount} worker nodes for workload testing.",
      sv: "Ett VKS-kluster för utveckling med en nod i kontrollplanet. {workerCount} {workerCount|workernod|workernoder} för test av arbetslaster.",
    },
    implications: {
      en: "VKS cluster consumes {vmCount} VMs in the target namespace. Kubernetes version {kubernetesVersion} must be available in the Supervisor content library.",
      sv: "VKS-klustret tar {vmCount} VM:er i mål-namespacet. Kubernetes version {kubernetesVersion} måste finnas i Supervisors content library.",
    },
  },

  // ---------- workload domains and sites --------------------------------------------------------
  "architecture.workload-domains": {
    category: "architecture",
    decisionType: "Recommendation",
    decision: {
      en: "Deploy {count} workload {count|domain|domains} for workload segregation",
      sv: "{count} {count|workload-domän|workload-domäner} driftsätts för att separera arbetslaster",
    },
    rationale: {
      en: "Workload domains provide isolation between different workload types, enabling independent lifecycle management and resource allocation.",
      sv: "Workload-domäner isolerar olika typer av arbetslaster från varandra. Därmed kan livscykel och resurstilldelning hanteras oberoende per domän.",
    },
    implications: {
      en: "Each workload domain requires dedicated vCenter and NSX Manager resources. Cross-domain networking requires proper configuration.",
      sv: "Varje workload-domän kräver egna resurser för vCenter och NSX Manager. Nätverk mellan domänerna kräver korrekt konfiguration.",
    },
  },
  "architecture.workload-domains-shared-nsx": {
    category: "architecture",
    decisionType: "Recommendation",
    decision: {
      en: "Deploy {count} workload {count|domain|domains} for workload segregation",
      sv: "{count} {count|workload-domän|workload-domäner} driftsätts för att separera arbetslaster",
    },
    rationale: {
      en: "Workload domains provide isolation between different workload types, enabling independent lifecycle management and resource allocation.",
      sv: "Workload-domäner isolerar olika typer av arbetslaster från varandra. Därmed kan livscykel och resurstilldelning hanteras oberoende per domän.",
    },
    implications: {
      en: "Each workload domain requires a dedicated vCenter. Workload domains marked as sharing the management NSX Manager deploy no NSX Manager of their own; the rest require dedicated NSX Manager resources. Cross-domain networking requires proper configuration.",
      sv: "Varje workload-domän kräver en egen vCenter. Workload-domäner som delar management-domänens NSX Manager får ingen egen NSX Manager, övriga kräver egna resurser för NSX Manager. Nätverk mellan domänerna kräver korrekt konfiguration.",
    },
  },
  "architecture.nsx-manager-sites": {
    category: "architecture",
    decisionType: "Recommendation",
    decision: {
      en: "Distribute NSX Manager nodes across preferred and secondary sites",
      sv: "NSX Manager-noderna fördelas mellan preferred site och secondary site",
    },
    rationale: {
      en: "NSX Manager is a 3-node cluster. Distributing 2 nodes to the preferred site and 1 to the secondary ensures management plane availability during a site failure.",
      sv: "NSX Manager är ett kluster med 3 noder. Med 2 noder på preferred site och 1 på secondary site är management-planet tillgängligt även när en site fallerar.",
    },
    implications: {
      en: "NSX Manager VIP will failover between sites. Inter-site latency must be below 10ms RTT for cluster health.",
      sv: "NSX Manager:s VIP flyttas mellan siterna vid failover. Latensen mellan siterna måste vara under 10 ms RTT för att klustret ska fungera.",
    },
  },
  "architecture.vcfms-placement": {
    category: "architecture",
    decisionType: "Recommendation",
    decision: {
      en: "Place the primary instance VCF Management Services (VCFMS) cluster on the preferred site",
      sv: "Klustret för VCF Management Services (VCFMS) i den primära instansen placeras på preferred site",
    },
    rationale: {
      en: "In VCF 9.1, Fleet Lifecycle and SDDC Lifecycle services run inside the VCF Management Services (VCFMS) cluster on the primary instance. Site-level lifecycle design must therefore account for that primary-instance cluster rather than a standalone appliance.",
      sv: "I VCF 9.1 körs tjänsterna Fleet Lifecycle och SDDC Lifecycle i klustret för VCF Management Services (VCFMS) i den primära instansen. Livscykeldesignen på site-nivå måste därför utgå från det klustret i stället för från en fristående appliance.",
    },
    implications: {
      en: "VCFMS is modeled as a six-node cluster with 3 control-plane nodes and 3 worker nodes. Detailed design must define how that primary-instance cluster is placed and recovered during a site event.",
      sv: "VCFMS är modellerat som ett kluster med sex noder: 3 noder i kontrollplanet och 3 workernoder. Den detaljerade designen måste beskriva hur klustret i den primära instansen placeras och återställs när en site fallerar.",
    },
  },
  "architecture.vcfms-placement-911": {
    category: "architecture",
    decisionType: "Recommendation",
    decision: {
      en: "Place the primary instance VCF Management Services (VCFMS) cluster on the preferred site",
      sv: "Klustret för VCF Management Services (VCFMS) i den primära instansen placeras på preferred site",
    },
    rationale: {
      en: "In VCF 9.1, Fleet Lifecycle and SDDC Lifecycle services run inside the VCF Management Services (VCFMS) cluster on the primary instance. Site-level lifecycle design must therefore account for that primary-instance cluster rather than a standalone appliance.",
      sv: "I VCF 9.1 körs tjänsterna Fleet Lifecycle och SDDC Lifecycle i klustret för VCF Management Services (VCFMS) i den primära instansen. Livscykeldesignen på site-nivå måste därför utgå från det klustret i stället för från en fristående appliance.",
    },
    implications: {
      en: "VCFMS is modeled as a {nodeCount}-node cluster with {controlPlaneNodes} control-plane {controlPlaneNodes|node|nodes} and {workerNodes} worker nodes (VCF 9.1.1 Planning and Preparation Workbook). Detailed design must define how that primary-instance cluster is placed and recovered during a site event.",
      sv: "VCFMS är modellerat som ett kluster med {nodeCount} noder: {controlPlaneNodes} {controlPlaneNodes|nod|noder} i kontrollplanet och {workerNodes} workernoder (VCF 9.1.1 Planning and Preparation Workbook). Den detaljerade designen måste beskriva hur klustret i den primära instansen placeras och återställs när en site fallerar.",
    },
  },
  "architecture.sddc-manager-placement": {
    category: "architecture",
    decisionType: "Recommendation",
    decision: {
      en: "Place SDDC Manager on the preferred site",
      sv: "SDDC Manager placeras på preferred site",
    },
    rationale: {
      en: "SDDC Manager is a single-node appliance without native clustering. Placing it on the preferred site ensures it remains available during secondary site maintenance.",
      sv: "SDDC Manager är en appliance med en nod och saknar inbyggd klustring. Placerad på preferred site förblir den tillgänglig när secondary site har underhåll.",
    },
    implications: {
      en: "SDDC Manager recovery during preferred site failure requires manual intervention or vSphere HA restart on the secondary site.",
      sv: "Om preferred site fallerar kräver återställningen av SDDC Manager en manuell åtgärd eller en omstart via vSphere HA på secondary site.",
    },
  },
  "architecture.cross-site-ha": {
    category: "architecture",
    decisionType: "Recommendation",
    decision: {
      en: "Implement cross-site management plane high availability strategy",
      sv: "Management-planet får en strategi för hög tillgänglighet mellan siterna",
    },
    rationale: {
      en: "Stretched cluster configurations require management appliances distributed across sites to maintain control plane operations during partial site failures.",
      sv: "Med stretched cluster måste management-appliancerna fördelas mellan siterna, så att kontrollplanet fungerar även när en del av en site fallerar.",
    },
    implications: {
      en: "Inter-site network bandwidth and latency requirements must meet VMware specifications. Witness host or third site may be required for vSAN stretched clusters.",
      sv: "Bandbredd och latens mellan siterna måste uppfylla VMware:s krav. En witness-värd eller en tredje site kan behövas för vSAN stretched cluster.",
    },
  },
  "architecture.selective-stretch": {
    category: "architecture",
    decisionType: "Recommendation",
    decision: {
      en: "Configure stretched vSAN selectively: {stretched} stretched; {nonStretched} non-stretched",
      sv: "Stretched vSAN används selektivt: {stretched} är stretched, {nonStretched} är inte stretched",
    },
    rationale: {
      en: "Per-domain stretched vSAN allows domains requiring cross-site availability to be stretched while keeping other domains on a single site for simpler operations and lower latency.",
      sv: "Stretched vSAN per domän gör att de domäner som behöver tillgänglighet över två siter kan sträckas, medan övriga domäner ligger på en site för enklare drift och lägre latens.",
    },
    implications: {
      en: "Stretched workload domains require minimum 6 hosts (3 per site) and share the enterprise witness host. Non-stretched domains operate independently of site topology.",
      sv: "Stretched workload-domäner kräver minst 6 värdar (3 per site) och delar den gemensamma witness-värden. Domäner som inte är stretched fungerar oberoende av site-topologin.",
    },
  },
  "architecture.appliance-azs": {
    category: "architecture",
    decisionType: "Recommendation",
    decision: {
      en: "Distribute management appliance nodes across availability zones for fault domain isolation",
      sv: "Noderna i management-appliancerna fördelas mellan availability zones för isolering av feldomäner",
    },
    rationale: {
      en: "Placing clustered appliance nodes in different availability zones ensures management plane survives an AZ failure.",
      sv: "När noderna i klustrade appliances ligger i olika availability zones klarar management-planet att en AZ fallerar.",
    },
    implications: {
      en: "Cross-AZ latency must remain within appliance cluster tolerance (typically <10ms RTT).",
      sv: "Latensen mellan AZ:er måste ligga inom vad applianceklustren tål (normalt under 10 ms RTT).",
    },
  },
  "architecture.appliance-racks": {
    category: "architecture",
    decisionType: "Recommendation",
    decision: {
      en: "Pin management appliances to specific racks for predictable network path",
      sv: "Management-appliancerna knyts till bestämda rack för en förutsägbar nätverksväg",
    },
    rationale: {
      en: "Rack-level placement ensures deterministic network hop count and bandwidth allocation for management traffic.",
      sv: "Placering per rack ger ett känt antal nätverkshopp och en bestämd bandbreddstilldelning för management-trafiken.",
    },
    implications: {
      en: "Rack-level placement reduces flexibility for DRS load balancing within the availability zone.",
      sv: "Placering per rack minskar DRS:s möjligheter att balansera lasten inom en availability zone.",
    },
  },
  "architecture.appliance-host-affinity": {
    category: "architecture",
    decisionType: "Recommendation",
    decision: {
      en: "Configure DRS VM-Host affinity rules for management plane placement control",
      sv: "DRS-regler för VM-Host affinity styr placeringen av management-planet",
    },
    rationale: {
      en: "VM-Host affinity rules ensure management VMs run on specific hosts, providing predictable resource allocation and network locality.",
      sv: "Regler för VM-Host affinity gör att management-VM:erna körs på bestämda värdar. Det ger förutsägbar resurstilldelning och nätverkslokalitet.",
    },
    implications: {
      en: 'DRS may not be able to evacuate VMs during host maintenance if "must" rules are used. Prefer "should" rules for flexibility.',
      sv: 'Med "must"-regler kan DRS ha svårt att flytta VM:er när en värd ska tas ur drift för underhåll. "Should"-regler är att föredra eftersom de ger mer flexibilitet.',
    },
  },

  // ---------- NSX Federation --------------------------------------------------------------------
  "architecture.nsx-global-manager": {
    category: "architecture",
    decisionType: "Recommendation",
    decision: {
      en: "Deploy NSX Global Manager in Active-Standby HA across sites",
      sv: "NSX Global Manager driftsätts med Active-Standby-HA mellan siterna",
    },
    rationale: {
      en: "Global Manager provides centralized policy management for NSX Federation. Active-Standby across sites ensures federation control plane survives a site failure.",
      sv: "Global Manager ger central policyhantering för NSX Federation. Med Active-Standby mellan siterna klarar federationens kontrollplan att en site fallerar.",
    },
    implications: {
      en: "Requires 6 nodes total (3 Active + 3 Standby). Inter-site latency must be below 150ms for RTEP.",
      sv: "Kräver totalt 6 noder (3 Active och 3 Standby). Latensen mellan siterna måste vara under 150 ms för RTEP.",
    },
  },
  "network.local-managers": {
    category: "network",
    decisionType: "Recommendation",
    decision: {
      en: "Register Local Managers with Global Manager for centralized policy management",
      sv: "Local Managers registreras i Global Manager för central policyhantering",
    },
    rationale: {
      en: "Local Manager registration enables Global Manager to push consistent network policies across all VCF instances.",
      sv: "När Local Managers är registrerade kan Global Manager distribuera enhetliga nätverkspolicyer till alla VCF-instanser.",
    },
    implications: {
      en: "Local Managers continue to operate independently during Global Manager unavailability.",
      sv: "Local Managers fortsätter att fungera självständigt när Global Manager inte är tillgänglig.",
    },
  },
  "network.stretched-segments": {
    category: "network",
    decisionType: "Recommendation",
    decision: {
      en: "Configure stretched segments for cross-site L2 connectivity",
      sv: "Stretched segments konfigureras för L2-anslutning mellan siterna",
    },
    rationale: {
      en: "Stretched segments enable VM mobility and workload migration across sites without IP address changes.",
      sv: "Stretched segments gör att VM:er och arbetslaster kan flyttas mellan siterna utan att byta IP-adress.",
    },
    implications: {
      en: "Cross-site traffic traverses RTEP tunnels. Bandwidth planning must account for inter-site east-west traffic.",
      sv: "Trafiken mellan siterna går genom RTEP-tunnlar. Bandbreddsplaneringen måste räkna med öst-västlig trafik mellan siterna.",
    },
  },

  // ---------- memory tiering --------------------------------------------------------------------
  "compute.memory-tiering": {
    category: "compute",
    decisionType: "Recommendation",
    decision: {
      en: "Enable NVMe memory tiering on {hostCount} ESX {hostCount|host|hosts} across {clusterCount} {clusterCount|cluster|clusters} at a DRAM:NVMe ratio of {ratios}",
      sv: "NVMe memory tiering aktiveras på {hostCount} {hostCount|ESX-värd|ESX-värdar} i {clusterCount} kluster med förhållandet {ratios} mellan DRAM och NVMe",
    },
    rationale: {
      en: "NVMe memory tiering became generally available in VMware Cloud Foundation 9.0 and extends physical DRAM with locally attached NVMe capacity. Per VMware documentation the default ratio is 1:1, doubling addressable host memory, and the NVMe tier must be at least as large as the DRAM it extends. {ratioNote} The VCF 9.0 Memory Tiering Performance whitepaper reports up to 2x VM density, up to 40% TCO saving, and under 10% performance loss across the VMmark, Login Enterprise, DVD Store, and HammerDB benchmark set.",
      sv: "NVMe memory tiering blev allmänt tillgängligt i VMware Cloud Foundation 9.0 och utökar det fysiska DRAM-minnet med lokalt anslutet NVMe. Enligt VMware:s dokumentation är standardförhållandet 1:1, vilket fördubblar värdens adresserbara minne, och NVMe-nivån måste vara minst lika stor som det DRAM den utökar. {ratioNote} Whitepapret VCF 9.0 Memory Tiering Performance rapporterar upp till dubbel VM-täthet, upp till 40 procent lägre TCO och under 10 procent prestandaförlust i testerna VMmark, Login Enterprise, DVD Store och HammerDB.",
    },
    implications: {
      en: "Sizing: per VMware guidance, candidate hosts should sit at or below 50% active memory relative to DRAM, with 10-30% typical; the whitepaper reports cold pages beginning to tier at roughly 80% DRAM consumption. Devices: per VMware documentation {nvmeDevices}. Workload design: the whitepaper reports that host large pages are disabled by default on an ESX host configured for memory tiering, which should be factored into database workload design; per VMware documentation memory overcommit must not be applied while tiering is activated. VCF 9.0 restricts the VM types that can run on a tiered host — security (SEV/SGX/TDX), low-latency, Fault Tolerance and nested-virtualisation VMs — and VCF 9.1 reportedly lifts most of those restrictions so that such VMs power on. Separately from those product restrictions, VMware guidance is not to place monster VMs (larger than 32 vCPUs and 512 GB DRAM) on tiered hosts; no VMware source states that this guidance changes in VCF 9.1, so it should be treated as applying to both versions. Operations: per VMware documentation vMotion of tiered VMs takes 1.5x to 2x longer, with measured switchover downtime reported under one second. Reporting: effective memory figures in this document are DRAM plus NVMe tier {beforeOverhead}; physical DRAM totals are reported separately and are never inflated by the tier.",
      sv: "Dimensionering: enligt VMware:s riktlinjer bör kandidatvärdarna ligga på högst 50 procent aktivt minne i förhållande till DRAM, normalt 10-30 procent. Whitepapret rapporterar att kalla sidor börjar flyttas till NVMe vid ungefär 80 procent DRAM-användning. Enheter: enligt VMware:s dokumentation {nvmeDevices}. Design av arbetslaster: whitepapret rapporterar att large pages är avstängda som standard på en ESX-värd med memory tiering, och det behöver vägas in i designen för databaslaster. Enligt VMware:s dokumentation får minnet inte överallokeras när tiering är aktiverat. VCF 9.0 begränsar vilka VM-typer som kan köras på en värd med tiering (säkerhet med SEV, SGX eller TDX, låg latens, Fault Tolerance och nästlad virtualisering), och VCF 9.1 ska enligt uppgift häva de flesta av begränsningarna så att sådana VM:er kan startas. Oberoende av de begränsningarna avråder VMware från att placera mycket stora VM:er (fler än 32 vCPU:er och 512 GB DRAM) på värdar med tiering. Ingen källa från VMware anger att det ändras i VCF 9.1, så riktlinjen bör gälla båda versionerna. Drift: enligt VMware:s dokumentation tar vMotion av VM:er med tiering 1,5 till 2 gånger längre tid, med ett uppmätt avbrott vid övergången på under en sekund. Rapportering: effektivt minne i det här dokumentet är DRAM plus NVMe-nivån {beforeOverhead}. Fysiskt DRAM redovisas separat och räknas aldrig upp med NVMe-nivån.",
    },
  },
};

/** Words and sentences that the decisions above insert as parameters ({ term: "id" }). */
export const DECISION_TERMS = {
  "storage.esa-note": {
    en: "ESA architecture offers improved performance and simplified management.",
    sv: "ESA-arkitekturen ger bättre prestanda och enklare hantering.",
  },
  "storage.osa-note": {
    en: "OSA provides proven reliability for production workloads.",
    sv: "OSA har beprövad tillförlitlighet för produktionslaster.",
  },
  "storage.raid1-description": {
    en: "RAID-1 (mirroring)",
    sv: "RAID-1 (spegling)",
  },
  "storage.erasure-coding-description": {
    en: "RAID-5/6 (erasure coding)",
    sv: "RAID-5/6 (erasure coding)",
  },
  "storage-model.disaggregated": {
    en: "disaggregated",
    sv: "disaggregerad",
  },
  "storage-model.mixed": {
    en: "mixed",
    sv: "blandad",
  },
  "storage-model.mgmt-disaggregated-rationale": {
    en: "Disaggregated storage separates compute and storage into independent clusters, enabling independent scaling of each resource type.",
    sv: "Disaggregerad lagring delar upp beräkning och lagring i separata kluster, så att varje resurstyp kan skalas för sig.",
  },
  "storage-model.mgmt-mixed-rationale": {
    en: "Mixed mode combines HCI compute clusters with dedicated storage clusters, providing flexibility for workloads requiring local and remote storage.",
    sv: "Blandat läge kombinerar HCI-kluster för beräkning med dedikerade lagringskluster. Det ger flexibilitet för arbetslaster som behöver både lokal och fjärransluten lagring.",
  },
  "storage-model.wld-disaggregated-rationale": {
    en: "Disaggregated storage enables independent scaling of compute and storage capacity. Compute-only clusters consume vSAN capacity from dedicated storage clusters via HCI Mesh.",
    sv: "Disaggregerad lagring gör att beräknings- och lagringskapacitet kan skalas var för sig. Kluster med enbart beräkning använder vSAN-kapacitet från dedikerade lagringskluster via HCI Mesh.",
  },
  "storage-model.wld-mixed-rationale": {
    en: "Mixed mode provides both local HCI storage and remote HCI Mesh storage, suitable for workloads with varying storage locality requirements.",
    sv: "Blandat läge ger både lokal HCI-lagring och fjärransluten lagring via HCI Mesh. Det passar arbetslaster med olika krav på var lagringen finns.",
  },
  "supervisor-stack.vds": {
    en: "vSphere Distributed Switch",
    sv: "vSphere Distributed Switch",
  },
  "tiering.default-ratio": {
    en: "This design adopts that documented default; published results in the VCF 9.0 Memory Tiering Performance whitepaper are reported at 1:1.",
    sv: "Den här designen använder det dokumenterade standardförhållandet. De publicerade resultaten i whitepapret VCF 9.0 Memory Tiering Performance gäller förhållandet 1:1.",
  },
  "tiering.custom-ratio": {
    en: "This design departs from the documented default ({ratios}); published results in the VCF 9.0 Memory Tiering Performance whitepaper are reported at 1:1 only, so this ratio should be proven under the customer's own workload before production use.",
    sv: "Den här designen avviker från det dokumenterade standardförhållandet ({ratios}). De publicerade resultaten i whitepapret VCF 9.0 Memory Tiering Performance gäller bara förhållandet 1:1, så det här förhållandet bör verifieras med kundens egna arbetslaster före produktion.",
  },
  "tiering.nvme-devices": {
    en: "the NVMe must be locally attached and dedicated Mixed-Use Enterprise media rated 3 DWPD or higher, endurance class D or above (7300 TBW or more) and performance class F or G, and the same physical NVMe drive must not be mixed between memory tiering and vSAN",
    sv: "måste NVMe-enheten vara lokalt ansluten och dedikerad, av typen Mixed-Use Enterprise med minst 3 DWPD, uthållighetsklass D eller högre (minst 7300 TBW) och prestandaklass F eller G. Samma fysiska NVMe-enhet får inte delas mellan memory tiering och vSAN",
  },
  "tiering.before-overhead": {
    en: "(before tiering overhead)",
    sv: "(före overhead för tiering)",
  },
};
