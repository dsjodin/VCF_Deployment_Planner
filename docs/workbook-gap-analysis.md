# Gap-analys: Broadcoms Planning and Preparation Workbook mot vcfdesign

Jämförelsen gäller *VCF 9.1.1/9.1.2 Planning and Preparation Workbook* (v1.9.1.200) mot den fångade vcfdesign-builden i `source/www`. Flik och rad anger var i workbooken uppgiften finns.

Status:

- **Saknas**: vcfdesign har ingen motsvarighet.
- **Delvis**: något finns, men inte det workbooken frågar efter.
- **Åtgärdad**: fixad i den här omgången med en patch i `tools/patches/`.

Verifiering:

- **Kod**: kontrollerad i den minifierade koden, och för åtgärdade punkter även i appen med Playwright.
- **Ej hittad**: ingen träff på rimliga sökord i koden. Det är troligt men inte bevisat att funktionen saknas.

## Sammanfattning

De största luckorna gäller nätverk och vDS. Workbooken modellerar varje trafiktyp med portgroup, teaming och uplink-mappning över upp till tre vDS, medan vcfdesign har en platt lista med segment och en hårdkodad vDS med två uplinks i bring-up-exporten. Det leder till att bring-up-JSON:en från vcfdesign bara fungerar för den enklaste nätdesignen. NFS-nätet och consolidated-läget är åtgärdade. Övriga punkter är listade nedan i ungefärlig prioritetsordning.

## 1. Storage och storage-nät

| Område | Workbook (flik, rad) | vcfdesign | Status | Verifiering |
|---|---|---|---|---|
| NFS-nät för MGMT: VLAN, MTU, gateway, IP-range | Deploy Management Domain 145–150 | Kortet visades bara efter import, inget sätt att skapa det. Nu finns det med aktivera/ta bort, validering och export | Åtgärdad | Kod + Playwright |
| NFS-portgroup och bind to vmknic | Deploy Management Domain 213, 280–284 | Nya fält på NFS-segmentet (`portGroupName`, `bindToVmknic`) | Åtgärdad | Kod + Playwright |
| NFS-nät för WLD (network pool) | Configure Management Domain 351, Deploy Workload Domain 79 | Saknades helt på WLD-nätsidan. Nu finns NFS-kort per WLD | Åtgärdad | Kod + Playwright |
| Bring-up-JSON för NFS-principal storage | Deploy Management Domain 211–213 | Exporten skrev alltid `vsanSpec`. Nu `nfsDatastoreSpec` och `NFS` i `networkSpecs` och `dvsSpecs` | Åtgärdad | Kod + Playwright |
| Bring-up-JSON för FC-principal storage | Deploy Management Domain 204–213 | Exporten skriver `vsanSpec` även för FC | Saknas | Kod. Exakt FC-schema för VCF Installer ej verifierat, därför inte patchat |
| vSAN data-in-transit-kryptering, rekey-läge och intervall | Deploy Management Domain 60, 208–210 | Inga fält | Saknas | Ej hittad |
| Auto-claim av HCL-inkompatibla diskar | Deploy Management Domain 61 | Inga fält | Saknas | Ej hittad |
| vSAN Storage Client- och vSAN storage cluster-nät (vSAN Max) | Deploy Workload Domain 105–127, Deploy Cluster 71–93 | Nämns bara i text i HLD och licensiering | Saknas | Kod |
| Datastore-namn | Deploy Management Domain 207 | Genereras i exporten (`<prefix>-cl01-ds-vsan01` / `-nfs01`) men kan inte matas in | Delvis | Kod |

## 2. vDS, portgroups och teaming

| Område | Workbook (flik, rad) | vcfdesign | Status | Verifiering |
|---|---|---|---|---|
| vDS-profil (Default, Storage Traffic Separation, Storage + NSX Separation) | Deploy Management Domain 215–218 | Inget val | Saknas | Ej hittad |
| Upp till tre vDS med namn, MTU, antal uplinks | Deploy Management Domain 220–254 | En vDS, hårdkodad i exporten (`<prefix>-cl01-vds01`, två uplinks) | Saknas | Kod |
| LAG/LACP (namn, läge, lastbalansering, timeout) | Deploy Management Domain 225–251 | Inga fält. Broadcom har KB om LACP-fel på NFS-nät i 9.1 | Saknas | Ej hittad |
| Uplink till vmnic-mappning | Deploy Management Domain 231–254 | `vmnic0/1` hårdkodat i exporten, oavsett antal NIC:ar | Saknas | Kod |
| Portgroup-namn per trafiktyp | Deploy Management Domain 255–284 | Genereras i exporten, kan bara anges för NFS | Delvis | Kod |
| Teaming och active/standby per trafiktyp | Deploy Management Domain 257–290 | Fast `loadbalance_loadbased` med båda uplinks aktiva | Saknas | Kod |
| NSX-läge (Enhanced Datapath Standard) och NSX-teaming | Deploy Management Domain 285–290 | Fast `ENS_INTERRUPT` och `LOADBALANCE_SRCID` i exporten | Saknas | Kod |
| Transport zones och Transport Node Profile | Deploy Workload Domain 323–343 | Inga fält | Saknas | Ej hittad |

## 3. IP-planering

| Område | Workbook (flik, rad) | vcfdesign | Status | Verifiering |
|---|---|---|---|---|
| Tre management-nät: ESX, VM och VCF management | Deploy Management Domain 45–46, 105–119 | Management plus valfritt "Appliance Management" (blir `FLEET_MANAGEMENT` i exporten). VM management delar segment med ESX management | Delvis | Kod |
| VCF Management Services IP Range (min 12, rek. 30 IP) | Deploy Management Domain 121–123 | VCFMS-noder finns i appliance-IP:erna, men ingen range med storleksråd | Delvis | Kod |
| VCF Automation IP Range (4 aktiva + 1 vid rolling upgrade) | Deploy Management Domain 126–128 | Ingen separat range | Delvis | Kod |
| IPv6 och dual stack för management, vMotion och storage | Deploy Management Domain 49–51, 100–144, Deploy Workload Domain 84–124 | Ingen IPv6 alls | Saknas | Ej hittad |
| IP-tilldelning för Host Overlay (IP Pool eller DHCP) | Deploy Management Domain 154 | Bara pool | Delvis | Kod |
| Interna kluster-CIDR:er (198.18.0.0/15, 240.0.0.0/15) | Deploy Management Domain 177, 190 | Hårdkodade konstanter i exporten, kan inte ändras vid krock | Delvis | Kod |
| VPC Gateway Connectivity: VLAN och CIDR för Distributed Transit Gateway | Deploy Management Domain 53–54, 304–306 | Transit gateway finns på VPC-sidan | Delvis | Kod |

## 4. Deployment och befintliga komponenter

| Område | Workbook (flik, rad) | vcfdesign | Status | Verifiering |
|---|---|---|---|---|
| Depot (online/offline, värd, port) | Deploy Management Domain 9–13 | Bara i brandväggsregler och upgrade-plan | Saknas | Kod |
| Proxy för depot (protokoll, FQDN, port, autentisering) | Deploy Management Domain 14–20 | Inga fält | Saknas | Ej hittad |
| Återanvänd befintlig VCF Operations, vCenter, VCF Automation | Deploy Management Domain 31–34 | Existing fleet finns. Befintlig vCenter/Operations bara i brownfield-validering | Delvis | Kod |
| Deployment model (simple/HA) och storlek | Deploy Management Domain 39–40 | Finns (`operationsAndAutomation.deploymentModel`, storlek per komponent) | Finns | Kod |
| Appliance-storlekar via API (VCF Ops, Cloud Proxy, vCenter, NSX) | Deploy Management Domain 317–328 | Finns delvis. vCenter exporteras som fast `small`/`lstorage` | Delvis | Kod |

## 5. Day-N och post-deploy

| Område | Workbook (flik, rad) | vcfdesign | Status | Verifiering |
|---|---|---|---|---|
| SFTP-backup för SDDC Manager och NSX | Configure Management Domain 20–30 | Nämns i runbook-exporten, inga fält | Delvis | Kod |
| CA-signerade certifikat (Microsoft CA, OpenSSL) | Configure Management Domain 32–87 | Text i runbook, inga fält | Delvis | Kod |
| NSX Edge cluster, uplinks och BGP för MGMT-domänen | Configure Management Domain 88–193 | NSX- och VPC-sidorna har Tier-0, Edge och BGP för MGMT | Finns | Kod |
| Supervisor på MGMT-domänen | Configure Management Domain 241–272 | Fanns bara för WLD-kluster. Nu även för MGMT-kluster i consolidated | Åtgärdad | Kod + Playwright |
| Network pool per WLD (vMotion, vSAN, NFS) | Deploy Workload Domain 79–127 | WLD-nät finns. NFS tillagt. Pool-namn och IPv6 saknas | Delvis | Kod |

## 6. Consolidated (MGMT och WLD i samma domän)

| Område | Workbook (flik, rad) | vcfdesign före | Efter | Verifiering |
|---|---|---|---|---|
| Val av arkitektur efter wizarden | Prerequisite Checklist 8 | Bara i wizarden, ingen action för att ändra | Växel Standard/Consolidated på Domains-sidan | Playwright |
| Hur domänen presenteras | Configure Management Domain 88 ("MGMT Workload Domain") | Etikett "(Consolidated)" | "Consolidated Domain (Management + Workload)" med förklaring i UI, visualizer och diagramexport | Playwright |
| Workload-domäner i en consolidated design | | Kunde läggas till utan varning | *Add Domain* spärrad, varning och valideringsregel om WLD:er finns | Playwright |
| Supervisor/VKS | Configure Management Domain 241–272 | Bara på WLD-kluster | På MGMT-kluster, och VKS-sidan räknar in domänen | Playwright |
| Kapacitet för workloads | | Ingen | Kort på Sizing: kapacitet efter N+1 minus management-VM:ar och appliances | Playwright |
| Minsta antal hostar | Prerequisite Checklist 8 (2 NFS/FC, 3 vSAN simple, 4 HA) | Wizarden sa "4+", valideringen tillät 2/3 | Wizardtexterna följer valideringen | Kod |
| Resurspooler och NSX för workloads | Configure Management Domain 88–238 | Inga design decisions | Två nya design decisions | Playwright |

Kvar att göra för consolidated:

- Fältet "Minimum 4 hosts required" under host count i klusterkortet följer deployment model (HA = 4) och säger inte att simple tillåter 2 eller 3.
- Valideringsregeln HC-07 i wizarden säger fortfarande att ett consolidated-kluster kräver 4 hostar.
- Kapacitetskortet reserverar management 1:1 mot fysiska kärnor, samma antagande som appens egen utnyttjandevarning. För en mer realistisk bild behövs en egen kvot för management.

## Hur ändringarna är byggda

Repot har ingen källkod, bara den fångade builden. Ändringarna ligger därför som patchar:

- `tools/patches/runtime.js`: läsbar logik (`window.vcfx`) som byggsteget lägger in före bundlen.
- `tools/patches/nfs-network.mjs` och `tools/patches/consolidated.mjs`: korta strängpatchar mot de minifierade chunkarna som anropar runtime.

Varje patch ska träffa exakt en gång, och bygget avbryts om en chunk saknas. Därmed går en ny fångst sönder högljutt i stället för att tyst tappa funktioner.
