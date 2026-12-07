# Gap-analys: Broadcoms Planning and Preparation Workbook mot VCF Deployment Planner

Jämförelsen gäller *VCF 9.1.1/9.1.2 Planning and Preparation Workbook* (v1.9.1.200) mot den fångade VCFDesigner-builden i `source/www`. Kolumnen Planner beskriver läget i VCF Deployment Planner, forken i `src/`. Flik och rad anger var i workbooken uppgiften finns.

Status:

- **Saknas**: VCF Deployment Planner har ingen motsvarighet.
- **Delvis**: något finns, men inte det workbooken frågar efter.
- **Vilande**: medvetet bortprioriterad tills vidare, se `TODO.md`.
- **Åtgärdad**: fixad i forken. Logiken ligger i `src/vcfx/`, se *Hur ändringarna är byggda* nedan.

Verifiering:

- **Kod**: kontrollerad i koden, och för åtgärdade punkter även i appen med Playwright.
- **Ej hittad**: ingen träff på rimliga sökord i koden. Det är troligt men inte bevisat att funktionen saknas.

## Sammanfattning

De största luckorna gällde nätverk och vDS. Workbooken modellerar varje trafiktyp med portgroup, teaming och uplink-mappning över upp till tre vDS, medan VCFDesigner hade en hårdkodad vDS med två uplinks i bring-up-exporten. Det ledde till att bring-up-JSON:en bara fungerade för den enklaste nätdesignen. vDS-layouten för management- och workload-domänerna, NFS-nätet och consolidated-läget är nu åtgärdade. Därefter har följande kommit till:
- WLD-exporten mot SDDC Manager API.
- IP-intervallen för VCF Management Services och VCF Automation.
- Datastore-namn och vCenter-storlek.
- De obligatoriska 9.1-komponenterna.
- Rack per hall.
- Lastbalanseraren för VCF Operations HA.

Det som återstår är framför allt IPv6, FC som principal storage, vSAN data-in-transit, DHCP för Host Overlay och VPC-gatewayens nät. De är vilande på beslut, se `TODO.md`. Övriga punkter är listade nedan i ungefärlig prioritetsordning.

## 1. Storage och storage-nät

| Område | Workbook (flik, rad) | Planner | Status | Verifiering |
|---|---|---|---|---|
| NFS-nät för MGMT: VLAN, MTU, gateway, IP-range | Deploy Management Domain 145–150 | Kortet visades bara efter import, inget sätt att skapa det. Nu finns det med aktivera/ta bort, validering och export | Åtgärdad | Kod + Playwright |
| NFS-portgroup och bind to vmknic | Deploy Management Domain 213, 280–284 | Nya fält på NFS-segmentet (`portGroupName`, `bindToVmknic`) | Åtgärdad | Kod + Playwright |
| NFS-nät för WLD (network pool) | Configure Management Domain 351, Deploy Workload Domain 79 | Saknades helt på WLD-nätsidan. Nu finns NFS-kort per WLD | Åtgärdad | Kod + Playwright |
| Hosttabellen på Domains & Clusters följer principal storage och domänens nät | Deploy Management Domain 145–150, Deploy Workload Domain 79 | Storage-kolumnen ("NFS IP") och gateway-raden hämtades från vSAN-nätet även med NFS. WLD:ns hosttabell visade management-domänens nät och skrev gateway-ändringar dit. Nu används NFS-nätet för NFS (med hänvisning till Network-sidan om det saknas) och WLD:ns egna nät från WLD Network | Åtgärdad | Kod + Playwright |
| Bring-up-JSON för NFS-principal storage | Deploy Management Domain 211–213 | Exporten skrev alltid `vsanSpec`. Nu `nfsDatastoreSpec` och `NFS` i `networkSpecs` och `dvsSpecs` | Åtgärdad | Kod + Playwright |
| Bring-up-JSON för FC-principal storage | Deploy Management Domain 204–213 | Exporten skriver `vsanSpec` även för FC | Saknas, vilande | Kod. Exakt FC-schema för VCF Installer ej verifierat |
| vSAN data-in-transit-kryptering, rekey-läge och intervall | Deploy Management Domain 60, 208–210 | Inga fält | Saknas, vilande | Ej hittad |
| Auto-claim av HCL-inkompatibla diskar | Deploy Management Domain 61 | Inga fält | Saknas | Ej hittad |
| vSAN Storage Client- och vSAN storage cluster-nät (vSAN Max) | Deploy Workload Domain 105–127, Deploy Cluster 71–93 | Nämns bara i text i HLD och licensiering | Saknas | Kod |
| Datastore-namn | Deploy Management Domain 207 | Fältet Datastore Name per kluster för vSAN och NFS (FC hade redan ett). Tomt fält ger det genererade namnet (`<prefix>-cl01-ds-vsan01` / `-nfs01` / `-fc01`). Namnet skrivs till bring-up-JSON:en och WLD-exporten (där FC-namnet tidigare tappades). Excel-importens datastore-namn sparas. Validering: fel vid samma namn på två kluster i en domän, varning vid över 42 tecken eller `% / \` | Åtgärdad | Kod + Playwright |

## 2. vDS, portgroups och teaming

| Område | Workbook (flik, rad) | Planner | Status | Verifiering |
|---|---|---|---|---|
| vDS-profil (Default, Storage Traffic Separation, NSX Traffic Separation, Storage + NSX Separation, Custom) | Deploy Management Domain 215–218 | Kortet *Distributed Switches* på Network-sidan, lagras som `managementDomain.vdsLayout` | Åtgärdad för MGMT | Kod + Playwright |
| Upp till tre vDS med namn, MTU, antal uplinks | Deploy Management Domain 220–254 | Per vDS i kortet, skrivs till `dvsSpecs`. Utan inställningar blir exporten som förut (en vDS, två uplinks) | Åtgärdad för MGMT | Kod + Playwright, export identisk för befintliga designer |
| LAG/LACP (namn, läge, lastbalansering, timeout) | Deploy Management Domain 225–251 | `lagSpecs` enligt API 9.1.1, `failover_explicit` och `FAILOVER_ORDER` enligt KB 419362. Validering: LACP-vDS utan NSX (KB 423327). Mappningen vmnic till uplink med LAG är inte dokumenterad, valideringen påminner om det | Åtgärdad för MGMT, delvis verifierad | Kod + Playwright |
| Uplink till vmnic-mappning | Deploy Management Domain 231–254 | Per uplink i kortet. Validering: samma vmnic på två vDS, fler NIC:ar än hosten har | Åtgärdad för MGMT | Kod + Playwright |
| Portgroup-namn per trafiktyp | Deploy Management Domain 255–284 | Per trafiktyp i kortet | Åtgärdad för MGMT | Kod + Playwright |
| Teaming och active/standby per trafiktyp | Deploy Management Domain 257–290 | Lastbalansering och Active/Standby/Unused per uplink. Validering: ingen aktiv uplink | Åtgärdad för MGMT | Kod + Playwright |
| NSX-läge och NSX-teaming | Deploy Management Domain 285–290 | Operational mode (Standard, Enhanced Datapath Standard, Enhanced Datapath Dedicated), teaming och uplinks | Åtgärdad för MGMT | Kod + Playwright |
| vDS, portgroups och teaming för WLD-kluster | Deploy Workload Domain, Deploy Cluster 175–240 | Samma vDS-kort som för management finns nu på WLD Network-sidan, per WLD (`vdsLayout` på domänen). Skrivs till den nya WLD-exporten (vdsSpecs, vmNics, NSX uplink profile och network profile) och valideras som för management | Åtgärdad | Kod + Playwright |
| Transport zones och Transport Node Profile | Deploy Workload Domain 323–343, Deploy Cluster 241–254 | Management: overlay-zonen skrivs som förut, och en VLAN transport zone kan slås på för NSX-switchen i vDS-kortet (standardnamn `nsx-vlan-transportzone`, som i Broadcoms example02). Management-arket i workbooken har inget fält för VLAN-zonen. Valideringen föreslår zonen (info) när domänen är consolidated eller har en distributed transit gateway. Att den krävs för distributed transit gateway är inte verifierat mot NSX 9-dokumentationen. WLD: overlay-zonen `overlay-tz-<prefix>-nsx01`, valbar VLAN-zon, TEP-pool, uplink profile och network profile skrivs i WLD-exporten | Åtgärdad (uplink och network profile följer API:ts exempel, kontrollera med validerings-API:t) | Kod + Playwright |

## 3. IP-planering

| Område | Workbook (flik, rad) | Planner | Status | Verifiering |
|---|---|---|---|---|
| Tre management-nät: ESX, VM och VCF management | Deploy Management Domain 45–46, 105–119 | Management plus valfritt "Appliance Management" (blir `FLEET_MANAGEMENT` i exporten). VM management delar segment med ESX management | Delvis | Kod |
| VCF Management Services IP Range (min 12, rek. 30 IP) | Deploy Management Domain 121–123 | Fälten för CIDR och undantagna adresser fanns, men exporten använde dem inte och skrev alltid .80–.89 (10 adresser, under minimum). Nu skrivs `vspClusterSpec.ipv4Pool` från fälten, med antal adresser i UI:t och validering (saknas, ogiltig, under 12, under 30, utanför management-nätet) | Åtgärdad | Kod + Playwright |
| VCF Automation IP Range (4 aktiva + 1 vid rolling upgrade) | Deploy Management Domain 126–128 | Start- och slutadress i VCF Management Services-panelen på Management-sidan. Exporten skriver alla adresser i intervallet till `vcfAutomationSpec.ipPool` (utan intervall: de gamla platshållarna .50–.54). Validering: saknas, ogiltigt, färre än 5 adresser, utanför management-nätet, överlapp med VCFMS-intervallet eller med appliance-adresser. VCFMS-intervallet kontrolleras nu också mot appliance-adresser | Åtgärdad | Kod + Playwright |
| IPv6 och dual stack för management, vMotion och storage | Deploy Management Domain 49–51, 100–144, Deploy Workload Domain 84–124 | Ingen IPv6 alls | Saknas, vilande | Ej hittad |
| IP-tilldelning för Host Overlay (IP Pool eller DHCP) | Deploy Management Domain 154 | Bara pool | Delvis, vilande | Kod |
| Interna kluster-CIDR:er (198.18.0.0/15, 240.0.0.0/15, 250.0.0.0/15) | Deploy Management Domain 177, 190 | Valbara för VCF Management Services och VCF Automation på Management-sidan. Validering: samma CIDR för båda, eller överlapp med ett nät i designen | Åtgärdad | Kod + Playwright |
| VPC Gateway Connectivity: VLAN och CIDR för Distributed Transit Gateway | Deploy Management Domain 53–54, 304–306 | Transit gateway finns på VPC-sidan | Delvis, vilande | Kod |

## 4. Deployment och befintliga komponenter

| Område | Workbook (flik, rad) | Planner | Status | Verifiering |
|---|---|---|---|---|
| Depot (online/offline, värd, port) | Deploy Management Domain 9–13 | Bara i brandväggsregler och upgrade-plan. Ingår inte i bring-up-JSON:en (SddcSpec 9.1.1 har inga depot-fält), sätts i VCF Installer | Saknas, påverkar inte exporten | Kod + API-dokumentation |
| Proxy för depot (protokoll, FQDN, port, autentisering) | Deploy Management Domain 14–20 | Inga fält. Ingår inte i bring-up-JSON:en, sätts i VCF Installer | Saknas, påverkar inte exporten | API-dokumentation |
| Återanvänd befintlig VCF Operations, vCenter, VCF Automation | Deploy Management Domain 31–34 | Existing fleet finns. Befintlig vCenter/Operations bara i brownfield-validering | Delvis | Kod |
| Obligatoriska 9.1-komponenter i Appliance IP och Operations & Automation | Deploy Management Domain 161–182, 364–370 | VCF Operations låg under Optional Appliances och VCFMS och License Server i en egen sektion efter den, så de såg valfria ut. Nu ligger de under Required Appliances i 9.1. Identity Broker var ett eget kluster med tre noder och VIP. I 9.1 är den en FQDN och en IP i VCFMS-kortet (samma fält, `identityBroker.vipHostname` och `vip`, som exporten redan läser). Auto-fill fyller i Identity Broker och License Server. Exclude går inte att välja för VCF Operations och Collector (Cloud Proxy) på första instansen, och en design där de är exkluderade ger ett fel i valideringen | Åtgärdad | Kod + Playwright |
| Rack per hall och placering av hostar | Additional Racks | Rack skapades som Rack 1, Rack 2 från ett antal. Nu anges racknamnen per zon (hall) som en lista, till exempel 102, 133, 134, 144, och ett rack som behåller sitt namn behåller sin tilldelning. Valet av AZ och rack i hosttabellen, och Auto-Assign, sparades inte i en ny design där inga hostar ännu var ifyllda. Det är rättat. Architecture-vyn visar racken som "Hall 1 · Rack 102". Zoner och rack gäller alla domäner i instansen (management och workload), och hosttabellen hänvisar till Enterprise Features när inga finns | Åtgärdad | Kod + Playwright |
| Extern lastbalanserare för VCF Operations HA | Deploy Management Domain 169–170, 376–377, Broadcom KB 442121 | VCF Operations 9.x har ingen inbyggd VIP. Bring-up-JSON:en skriver `loadBalancerFqdn` för HA, men FQDN:en svarar först när en extern lastbalanserare (Avi, F5) ligger framför noderna. Notis vid VIP-fältet och i Operations & Automation-tabellen. Valet "External load balancer" (None planned, Avi, F5, Other) sparas i `applianceIPs.vcfOperations.loadBalancer`. Exporten skriver `loadBalancerFqdn` bara när en VIP-FQDN är angiven. Validering: varning när VIP-FQDN finns men ingen lastbalanserare är vald, info när HA saknar VIP-FQDN | Åtgärdad | Kod + Playwright |
| Deployment model (simple/HA) och storlek | Deploy Management Domain 39–40 | Finns (`operationsAndAutomation.deploymentModel`, storlek per komponent) | Finns | Kod |
| Appliance-storlekar via API (VCF Ops, Cloud Proxy, vCenter, NSX) | Deploy Management Domain 317–328 | Finns delvis. Management-vCenter: storleken väljs under Management VMs och sparas nu i designen. Bring-up-JSON:en skriver samma storlek som sizingen räknar med (default medium, tidigare fast `small`; extra-large blir `xlarge`). Storage size (Default, lstorage, xlstorage) väljs bredvid storleken. Utan val blir det `lstorage`, som exporten alltid har skrivit, och Default utelämnar fältet. Sizingen räknar nu vCenter-disken från workbookens tabell (Static Reference Tables 48–73) i stället för default-disken, så management-vCenter blir 2233 GB i stället för 915 GB vid medium. WLD-vCenter räknas som förut | Åtgärdad för vCenter | Kod + API-dokumentation |

## 5. Day-N och post-deploy

| Område | Workbook (flik, rad) | Planner | Status | Verifiering |
|---|---|---|---|---|
| SFTP-backup för SDDC Manager och NSX | Configure Management Domain 20–30 | Nämns i runbook-exporten, inga fält | Delvis | Kod |
| CA-signerade certifikat (Microsoft CA, OpenSSL) | Configure Management Domain 32–87 | Text i runbook, inga fält | Delvis | Kod |
| NSX Edge cluster, uplinks och BGP för MGMT-domänen | Configure Management Domain 88–193 | NSX- och VPC-sidorna har Tier-0, Edge och BGP för MGMT | Finns | Kod |
| Supervisor på MGMT-domänen | Configure Management Domain 241–272 | Fanns bara för WLD-kluster. Nu även för MGMT-kluster i consolidated | Åtgärdad | Kod + Playwright |
| Network pool per WLD (vMotion, vSAN, NFS) | Deploy Workload Domain 79–127 | WLD-nät finns. NFS tillagt. Pool-namnet väljs på WLD Network-sidan (default `<prefix>-np01`) och poolen skrivs i WLD-exporten. IPv6 saknas | Åtgärdad utom IPv6 | Kod + Playwright |

### WLD-export (SDDC Manager API)

VCFDesigner hade bara bring-up-exporten för management-domänen. Exportdialogen har nu *VCF Workload Domain JSON (9.1)*, med ett paket per WLD som innehåller kropparna till de anrop som skapar domänen, i ordning:

1. `networkPool` till `POST /v1/network-pools`.
2. `hostCommission` till `POST /v1/hosts`.
3. `domain` till `POST /v1/domains/validations` och därefter `POST /v1/domains`.
4. `additionalClusters` till `POST /v1/clusters`, en per extra kluster. API:t tar bara ett kluster när domänen skapas.

Formen följer datastrukturerna i SDDC Manager API 9.1. Det designen inte innehåller blir platshållare (`<--ENTER-...-->`): host-ID efter commissioning, cluster image ID, IP-adresser för vCenter och NSX Manager samt lösenord. Licenser lämnas till VCF Operations (`deployWithoutLicenseKeys`). Alla kluster i en domän delar samma TEP-pool. Fältstatus för network profile, uplink profile och IP-pool är hämtad från API:ts exempel, inte från fälttabellerna, så paketet ska köras genom validerings-API:t innan det används.

## 6. Consolidated (MGMT och WLD i samma domän)

| Område | Workbook (flik, rad) | VCFDesigner före | Efter | Verifiering |
|---|---|---|---|---|
| Val av arkitektur efter wizarden | Prerequisite Checklist 8 | Bara i wizarden, ingen action för att ändra | Växel Standard/Consolidated på Domains-sidan | Playwright |
| Hur domänen presenteras | Configure Management Domain 88 ("MGMT Workload Domain") | Etikett "(Consolidated)" | "Consolidated Domain (Management + Workload)" med förklaring i UI, visualizer och diagramexport | Playwright |
| Workload-domäner i en consolidated design | | Kunde läggas till utan varning | VI workload domains kan läggas till, vilket är det normala sättet att växa ur consolidated. Tomvyn och en notis förklarar det, och valideringen ger info (inte varning) om att byta till Standard när management-domänen inte längre kör arbetslaster | Playwright |
| Supervisor/VKS | Configure Management Domain 241–272 | Bara på WLD-kluster | På MGMT-kluster, och VKS-sidan räknar in domänen | Playwright |
| Kapacitet för workloads | Management Domain Sizing 7–35 | Ingen | Kort på Sizing: kapacitet efter N+1 minus management-VM:ar och appliances, med valbar oversubscription för management och workloads | Playwright |
| Minsta antal hostar | Prerequisite Checklist 8 (2 NFS/FC, 3 vSAN simple, 4 HA) | Wizarden sa "4+", valideringen tillät 2/3, men host count-fältet höjde allt under 4 till 4 | En gemensam regel (`vcfx.mgmtMinHosts`) för fältet, hjälptexten, valideringen och wizardkontrollen HC-07. Wizarden ger 2 hostar för NFS/FC i consolidated på 9.1 | Playwright |
| Resurspooler och NSX för workloads | Configure Management Domain 88–238 | Inga design decisions | Två nya design decisions | Playwright |

Kapacitetskortet följer workbookens flik Management Domain Sizing: CPU och RAM på N−1 hostar, med valbar oversubscription för management (`sizing_cpu_oversubscription` och `sizing_ram_oversubscription`, 1:1 som default precis som i workbookens exempel) och en valbar kvot vCPU per kärna för workloads (default 4:1). Med standardvärdena blir siffrorna desamma som förut. Workbookens 30 % "Host Rebuild and Operations Reserve" gäller bara vSAN-kapaciteten och används inte för CPU och RAM. För storage drar appens usable-kapacitet redan av skyddspolicyn och slack (30 % ESA, 25 % OSA), som motsvarar den reserven. Behovet räknas som i workbooken: VM-diskar plus swap-filer (VM:arnas RAM) plus tillväxt (default 10 %, valbar).

## Hur ändringarna är byggda

Ändringarna gjordes först som strängpatchar mot den fångade, minifierade builden. Repot är nu en fork med uppackad källkod i `src/`, och patcharna är vanliga ändringar i koden:

- `src/vcfx/runtime.js`: logiken för NFS-nätet och consolidated-läget.
- Anropen `vcfx.<namn>` ligger i sidorna där de används, till exempel `src/components/NetworkConfig.jsx`, `src/components/DomainEditor.jsx` och `src/lib/bringupJsonExport.jsx`.
- `src/vcfx/vds.js` och `src/components/VdsConfig.jsx`: vDS-layouten för management-domänen. Schemat följer VCF Installer API 9.1.1 (DvsSpec, LagSpec, TeamingSpec, SddcNetworkSpec) och Broadcoms exempel `domainSpec-sfo-m01-example02.json` med tre vDS.
- `src/vcfx/wldExport.js`: export för workload-domäner till SDDC Manager API 9.1 (network pool, host commission, domain, extra kluster).
- `src/vcfx/vcenter.js`: management-vCenterns storage size och disk per storlek (workbookens tabell).
- `src/vcfx/vcfServices.js`: IP-intervallen för VCF Management Services och VCF Automation samt interna kluster-CIDR:er (VspClusterSpec och VcfAutomationSpec i API 9.1.1). Även reglerna för de obligatoriska 9.1-komponenterna och lastbalanseraren för VCF Operations HA (KB 442121).
- `src/vcfx/datastore.js`: principal datastore-namn per kluster, standardnamn och validering.
- `src/vcfx/racks.js`: racknamn per zon, rackid som behålls vid namnändring och hostlistan som Auto-Assign och placeringen i hosttabellen använder.

Varje ändring verifieras med `npm run build`, `npm test` (smoke-test över fem designer) och ett Playwright-skript mot den byggda filen. Ändringar som rör bring-up-JSON:en jämförs dessutom fält för fält mot exporten före ändringen.
