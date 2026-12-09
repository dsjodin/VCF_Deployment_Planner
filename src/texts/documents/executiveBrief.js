/*
 * Swedish for the Executive Brief (HLD template "executive-brief"). See ../documentTexts.js.
 *
 * The English brief quotes analyst studies; the figures and sources are kept as they are and only
 * the wording around them is translated.
 */

export const EXECUTIVE_BRIEF_TEXTS = {
  "Executive Brief": "Executive Brief",
  "Prepared for:": "Framtagen för:",
  "Key Metrics at a Glance": "Nyckeltal i korthet",
  "VCF Instances": "VCF-instanser",
  "Usable Storage": "Användbar lagring",
  "Compute Memory": "Minne för compute",
  "CPU Cores": "CPU-kärnor",
  "Management Domains": "Management domains",
  "Estimated 3-Year ROI": "Uppskattad ROI på 3 år",
  "Estimated Payback Period": "Uppskattad återbetalningstid",
  "10 months (IDC, 2024)": "10 månader (IDC, 2024)",

  "This document presents the design for a modern private cloud platform based on VMware Cloud Foundation {v} for {customer}. The proposed architecture consolidates compute, storage, networking, and security into a unified, software-defined platform — reducing infrastructure complexity while enabling cloud-like agility within {customer2}'s own data centres.":
    "Dokumentet beskriver designen av en privat molnplattform byggd på VMware Cloud Foundation {v} för {customer}. Arkitekturen samlar compute, lagring, nätverk och säkerhet i en mjukvarudefinierad plattform. Det minskar komplexiteten i infrastrukturen och ger samma flexibilitet som i ett publikt moln, i de egna datacentren hos {customer2}.",
  "VMware's 2025 TCO analysis demonstrates that VCF deployments achieve 51% lower total cost of ownership compared to traditional three-tier infrastructure. IDC's Business Value study (2024, Doc #US52312224) further reports a 564% three-year return on investment with payback within 10 months, alongside 34% lower infrastructure costs and 53% improvement in infrastructure team efficiency. The design detailed in this document delivers {tb} TB of usable storage, {gb} GB of compute memory, and {cores} CPU cores across {hosts} hosts — with built-in capacity for growth.":
    "Enligt VMware:s TCO-analys från 2025 ger VCF 51 procent lägre total ägandekostnad än en traditionell infrastruktur i tre lager. IDC:s Business Value-studie (2024, Doc #US52312224) redovisar 564 procents avkastning på tre år med återbetalning inom 10 månader, 34 procent lägre infrastrukturkostnad och 53 procent effektivare infrastrukturteam. Designen i det här dokumentet ger {tb} TB användbar lagring, {gb} GB minne och {cores} CPU-kärnor fördelat på {hosts} hostar, med utrymme för tillväxt.",
  "The {model} architecture model {description}.": "Arkitekturmodellen {model} {description}.",
  "optimises hardware investment by sharing management and workload resources — ideal for cost-efficient deployments":
    "utnyttjar hårdvaran bättre genom att management och workloads delar resurser, och passar när kostnaden ska hållas nere",
  "separates management infrastructure from business workloads for maximum stability and security isolation — the recommended approach for enterprise production environments":
    "skiljer management-infrastrukturen från verksamhetens workloads, vilket ger bäst stabilitet och isolering och är det rekommenderade valet för produktionsmiljöer",

  "Business Drivers and Strategic Context": "Drivkrafter och strategiskt sammanhang",
  "Reducing Operational Complexity": "Mindre komplex drift",
  "Modern enterprises face a growing infrastructure management challenge. Disparate tools, fragmented vendor relationships, and manual operational processes consume disproportionate IT staff time. According to Forrester's Total Economic Impact study on VCF Automation (2024), organisations reduced infrastructure-related IT tickets by 60% through automated self-service provisioning. This design consolidates {customer}'s infrastructure into a single platform with unified lifecycle management.":
    "Infrastrukturen blir allt svårare att förvalta. Många verktyg, splittrade leverantörsrelationer och manuella rutiner tar en oproportionerligt stor del av IT-personalens tid. Enligt Forresters Total Economic Impact-studie om VCF Automation (2024) minskade organisationerna sina infrastrukturärenden med 60 procent genom automatiserad self-service. Den här designen samlar infrastrukturen hos {customer} i en plattform med gemensam livscykelhantering.",
  "Controlling Infrastructure Costs": "Kontroll över infrastrukturkostnaderna",
  "Infrastructure spending continues to grow at 5–8% annually while budgets remain flat. A unified platform approach consolidates licensing, reduces hardware sprawl, and optimises resource utilisation. VMware's 2025 TCO analysis shows VCF delivers 51% lower total cost of ownership versus traditional infrastructure, while IDC's 2024 Business Value study found 42% lower three-year cost of operations. The proposed {n}-host design maximises resource utilisation through software-defined pooling.":
    "Kostnaderna för infrastruktur ökar med 5 till 8 procent per år medan budgetarna ligger still. En gemensam plattform samlar licenserna, minskar mängden hårdvara och ger bättre resursutnyttjande. VMware:s TCO-analys från 2025 visar 51 procent lägre total ägandekostnad än traditionell infrastruktur, och IDC:s Business Value-studie från 2024 visar 42 procent lägre driftkostnad över tre år. Den föreslagna designen med {n} hostar utnyttjar resurserna väl genom att poola dem i mjukvara.",
  "Addressing the Skills Gap": "Kompetensbristen",
  "With infrastructure engineers increasingly difficult to recruit and retain, automation is essential. This design incorporates lifecycle automation that significantly reduces the operational effort required to manage {n} hosts — allowing skilled staff to focus on higher-value activities rather than routine maintenance and patching.":
    "Det blir allt svårare att rekrytera och behålla infrastrukturtekniker, och det gör automation nödvändig. Designen har automatiserad livscykelhantering som minskar insatsen för att förvalta {n} hostar. Därmed kan personalen lägga sin tid på annat än rutinunderhåll och patchning.",
  "Hybrid Cloud Readiness": "Förberett för hybridmoln",
  "This design positions {customer} for a hybrid operating model. VMware Cloud Foundation provides consistent infrastructure and operations across on-premises and public cloud environments, enabling workload portability without application refactoring. {rest}":
    "Designen förbereder {customer} för en hybrid driftmodell. VMware Cloud Foundation ger samma infrastruktur och drift i egna datacenter och i publika moln, så att workloads kan flyttas utan att applikationerna behöver byggas om. {rest}",
  "The fleet architecture further enables centralised management across multiple sites and instances.":
    "Fleet-arkitekturen gör det dessutom möjligt att förvalta flera siter och instanser centralt.",
  "The stretched cluster design provides site-level resilience while maintaining this hybrid-ready posture.":
    "Stretched cluster ger tålighet mot att en site går ner, utan att möjligheten till hybriddrift påverkas.",
  "Licence portability ensures workloads can move between private and public cloud based on cost, performance, or compliance requirements.":
    "Licenserna är flyttbara, så workloads kan flyttas mellan privat och publikt moln utifrån kostnad, prestanda eller krav på compliance.",
  "The fleet architecture further enables centralised management across multiple sites and instances. {rest}":
    "Fleet-arkitekturen gör det dessutom möjligt att förvalta flera siter och instanser centralt. {rest}",

  "Financial Impact and ROI Analysis": "Ekonomisk effekt och ROI",
  "The following cost reduction categories have been validated against industry benchmarks from IDC and Forrester studies of VMware Cloud Foundation deployments. Financial projections should be refined during engagement scoping based on {customer}'s specific cost structure.":
    "Kostnadsminskningarna nedan är jämförda med branschsiffror från IDC:s och Forresters studier av VMware Cloud Foundation. Prognoserna bör förfinas när uppdraget avgränsas, utifrån kostnadsstrukturen hos {customer}.",
  "Infrastructure Cost Reduction (34–55%)": "Lägre infrastrukturkostnad (34–55 %)",
  "Consolidation through higher resource utilisation reduces capital expenditure. IDC's 2024 Business Value study found VCF deployments achieve 34% lower infrastructure costs with savings of approximately $800 per VM through server consolidation and elimination of standalone storage arrays. VMware's 2025 TCO analysis reports up to 55% infrastructure cost reduction when including hardware, networking, and storage consolidation benefits.":
    "Bättre resursutnyttjande och konsolidering minskar investeringarna. IDC:s Business Value-studie från 2024 visar 34 procent lägre infrastrukturkostnad, ungefär $800 per VM, tack vare serverkonsolidering och att fristående lagringsarrayer kan tas bort. VMware:s TCO-analys från 2025 redovisar upp till 55 procent lägre infrastrukturkostnad när konsolideringen av hårdvara, nätverk och lagring räknas med.",
  "Operational Efficiency Gains (53–77%)": "Effektivare drift (53–77 %)",
  "Automated lifecycle management, self-service provisioning, and unified monitoring reduce manual operational tasks. IDC (2024) reports 53% improvement in infrastructure team efficiency. Forrester's VCF Automation study (2024) found 50% faster VM deployment, 60% reduction in infrastructure-related support tickets, and provisioning staff requirements reduced from six personnel to zero through self-service automation. Forrester's VCF Operations study (2024) reports 77% average operational efficiency gains across upgrade, chargeback, and reporting workflows.":
    "Automatiserad livscykelhantering, self-service och gemensam övervakning minskar det manuella driftarbetet. IDC (2024) redovisar 53 procent effektivare infrastrukturteam. Forresters studie om VCF Automation (2024) visar 50 procent snabbare installation av VM:er, 60 procent färre supportärenden om infrastruktur och att behovet av personal för provisionering gick från sex personer till noll med self-service. Forresters studie om VCF Operations (2024) redovisar i genomsnitt 77 procent effektivare arbete med uppgraderingar, internfakturering och rapportering.",
  "Downtime Cost Avoidance": "Undvikna kostnader för driftstopp",
  "IDC's 2024 Business Value study found that VCF deployments experience 98% less unplanned downtime. Forrester's VCF Automation study (2024) separately reports 73% reduction in unplanned downtime. This represents significant risk-adjusted savings proportional to {customer}'s hourly downtime cost.":
    "IDC:s Business Value-studie från 2024 visar 98 procent mindre oplanerade driftstopp med VCF. Forresters studie om VCF Automation (2024) redovisar 73 procent mindre oplanerade driftstopp. Besparingen står i proportion till vad en timmes driftstopp kostar för {customer}.",
  "Industry Benchmark Ranges": "Branschsiffror",
  Conservative: "Försiktig",
  Expected: "Förväntad",
  Optimistic: "Optimistisk",
  "3-Year ROI": "ROI på 3 år",
  "171% (Forrester, 2022)": "171 % (Forrester, 2022)",
  "564% (IDC, 2024)": "564 % (IDC, 2024)",
  "610% (IDC NSX study)": "610 % (IDC:s studie om NSX)",
  "Payback Period": "Återbetalningstid",
  "12 months (ESG, 2024)": "12 månader (ESG, 2024)",
  "9 months (Forrester, 2022)": "9 månader (Forrester, 2022)",
  "Infrastructure Cost Reduction": "Lägre infrastrukturkostnad",
  "34% (IDC, 2024)": "34 % (IDC, 2024)",
  "47% (ESG, 2024)": "47 % (ESG, 2024)",
  "51% (VMware TCO, 2025)": "51 % (VMware TCO, 2025)",
  "55% (VMware TCO, 2025)": "55 % (VMware TCO, 2025)",
  "Operational Cost Reduction": "Lägre driftkostnad",
  "42% (IDC, 2024)": "42 % (IDC, 2024)",
  "53% (IDC, 2024)": "53 % (IDC, 2024)",
  "77% (Forrester Ops, 2024)": "77 % (Forrester Ops, 2024)",
  'Sources: VMware by Broadcom, "VCF Total Cost of Ownership" (2025); IDC, "The Business Value of VMware Cloud Foundation," Doc #US52312224 (2024); Forrester Consulting, "Total Economic Impact of VCF Automation" (2024); Forrester Consulting, "Total Economic Impact of VCF Operations" (2024); ESG/Omdia, "Analyzing the Economic Benefits of VCF" (2024). All studies commissioned by VMware/Broadcom. Actual results will vary based on {customer}\'s specific environment and operational practices.':
    'Källor: VMware by Broadcom, "VCF Total Cost of Ownership" (2025); IDC, "The Business Value of VMware Cloud Foundation", Doc #US52312224 (2024); Forrester Consulting, "Total Economic Impact of VCF Automation" (2024); Forrester Consulting, "Total Economic Impact of VCF Operations" (2024); ESG/Omdia, "Analyzing the Economic Benefits of VCF" (2024). Alla studier är beställda av VMware/Broadcom. Det faktiska utfallet beror på miljön och arbetssätten hos {customer}.',

  "Risk Reduction and Compliance": "Lägre risk och bättre compliance",
  "Automated Lifecycle Management": "Automatiserad livscykelhantering",
  "One of the most significant risk vectors in enterprise infrastructure is unpatched or inconsistently patched systems. In VCF 9.1, fleet lifecycle and SDDC lifecycle run inside the VCF Management Services (VCFMS) cluster on the primary instance, alongside identity, log management, LCM, and Depot services. This design applies that lifecycle-services model across all {n} hosts, reducing the manual coordination and extended maintenance windows traditionally required for infrastructure updates.":
    "En av de största riskerna i en infrastruktur är system som inte är patchade, eller patchade olika. I VCF 9.1 körs fleet lifecycle och SDDC lifecycle i klustret VCF Management Services (VCFMS) i den primära instansen, tillsammans med tjänsterna för identitet, logghantering, LCM och Depot. Designen använder de livscykeltjänsterna för alla {n} hostar, och därmed minskar den manuella samordningen och de långa servicefönster som uppdateringar annars kräver.",
  "One of the most significant risk vectors in enterprise infrastructure is unpatched or inconsistently patched systems. VMware Cloud Foundation's SDDC Manager automates the entire update lifecycle across compute, storage, networking, and management components with validated, pre-tested update bundles. This design implements automated lifecycle management for all {n} hosts, eliminating the manual coordination and extended maintenance windows traditionally required for infrastructure updates.":
    "En av de största riskerna i en infrastruktur är system som inte är patchade, eller patchade olika. SDDC Manager i VMware Cloud Foundation automatiserar hela uppdateringen av compute, lagring, nätverk och management med validerade och förtestade uppdateringspaket. Designen har automatiserad livscykelhantering för alla {n} hostar, och därmed försvinner den manuella samordningen och de långa servicefönster som uppdateringar annars kräver.",
  "Zero-Trust Security Architecture": "Säkerhetsarkitektur enligt zero trust",
  "NSX provides distributed firewall and micro-segmentation capabilities that enforce security policies at the individual workload level. Unlike perimeter-only security models, this approach prevents lateral movement between compromised workloads by default. The design includes distributed firewall policies applied to every virtual machine, micro-segmentation between application tiers, encrypted east-west traffic within the data centre, and intrusion detection at the hypervisor level.":
    "NSX har distributed firewall och mikrosegmentering som tillämpar säkerhetsregler på varje enskild workload. Till skillnad från ett skydd som bara finns i perimetern stoppar det som standard att en angripare rör sig vidare från en komprometterad workload. Designen har regler i distributed firewall för varje virtuell maskin, mikrosegmentering mellan applikationslagren, krypterad east-west-trafik i datacentret och intrångsdetektering i hypervisorn.",
  "Business Continuity": "Kontinuitet",
  "The design implements stretched clustering across two sites with automated failover, providing near-zero RPO and RTO for business-critical workloads. This ensures {customer}'s critical services remain available even during a complete site failure.":
    "Designen har stretched cluster mellan två siter med automatisk failover, vilket ger RPO och RTO nära noll för verksamhetskritiska workloads. Därmed är de kritiska tjänsterna hos {customer} tillgängliga även om en hel site går ner.",
  "The design implements host-level high availability with automated VM restart, vSphere HA admission control, and FTT={n} component failure tolerance in the storage tier. This ensures {customer}'s workloads are automatically recovered from hardware failures without manual intervention.":
    "Designen har hög tillgänglighet på host-nivå med automatisk omstart av VM:er, admission control i vSphere HA och FTT={n} i lagringen. Därmed startas workloads hos {customer} om automatiskt efter hårdvarufel, utan manuella åtgärder.",
  "Compliance and Audit Readiness": "Compliance och revision",
  "VMware's compliance capabilities provide continuous compliance monitoring with automated drift detection and remediation. The platform monitors the environment against defined security baselines and automatically corrects configuration deviations — ensuring that {customer}'s infrastructure remains audit-ready at all times rather than requiring periodic remediation efforts before assessments.":
    "VMware:s funktioner för compliance övervakar miljön löpande, upptäcker avvikelser i konfigurationen och rättar dem automatiskt mot definierade säkerhetsbaslinjer. Därmed är infrastrukturen hos {customer} alltid redo för revision, i stället för att behöva städas upp inför varje granskning.",

  "Operational Transformation": "Förändrad drift",
  "The most visible operational transformation is provisioning speed. Current infrastructure provisioning typically requires 3–5 business days involving multiple teams. VMware Cloud Foundation Automation reduces this to under 30 minutes through a self-service catalogue with pre-approved templates.":
    "Den tydligaste förändringen är hur snabbt infrastruktur kan levereras. I dag tar en beställning normalt 3–5 arbetsdagar och involverar flera team. Med VMware Cloud Foundation Automation tar det under 30 minuter, via en self-service-katalog med förgodkända mallar.",
  "Operational Metric": "Driftmått",
  "Current State (Typical)": "Nuläge (typiskt)",
  "With VCF": "Med VCF",
  "VM Provisioning": "Leverans av VM",
  "3–5 business days": "3–5 arbetsdagar",
  "< 30 minutes": "< 30 minuter",
  "New Environment Setup": "Uppsättning av ny miljö",
  "2–4 weeks": "2–4 veckor",
  "1–2 hours": "1–2 timmar",
  "Infrastructure Patching": "Patchning av infrastruktur",
  "2–4 weeks per cycle": "2–4 veckor per omgång",
  "Automated, rolling": "Automatiserad, rullande",
  "Capacity Reporting": "Kapacitetsrapportering",
  "Manual, monthly": "Manuell, månadsvis",
  "Real-time dashboard": "Dashboard i realtid",
  "Incident Detection": "Upptäckt av incidenter",
  "Reactive (user-reported)": "Reaktiv (användarna rapporterar)",
  "Proactive (AI-driven)": "Proaktiv (AI-driven)",
  "Compliance Audit Prep": "Förberedelse för compliance-revision",
  "2–3 weeks per audit": "2–3 veckor per revision",
  "Continuous, automated": "Löpande, automatiserad",
  "Developer Self-Service": "Self-service för utvecklare",
  "VCF Automation provides a governance-controlled service catalogue where development teams request infrastructure resources without raising tickets. Standardised blueprints enforce organisational policies (sizing, security, tagging) while eliminating the bottleneck of manual provisioning queues.":
    "VCF Automation har en styrd tjänstekatalog där utvecklingsteamen beställer infrastruktur utan att skriva ärenden. Standardiserade blueprints följer organisationens regler (storlek, säkerhet, taggning), och köerna till manuell provisionering försvinner.",
  "Predictive Operations": "Förutseende drift",
  "VCF Operations applies machine learning to infrastructure telemetry, identifying performance anomalies and capacity constraints before they impact services. This shifts the operations model from reactive incident response to proactive optimisation. IDC's 2024 Business Value study found VCF deployments experience 98% less unplanned downtime, while Forrester's VCF Operations study (2024) reports a fivefold reduction in relative downtime.":
    "VCF Operations använder maskininlärning på telemetrin från infrastrukturen och hittar prestandaavvikelser och kapacitetsbrist innan tjänsterna påverkas. Driften går därmed från att reagera på incidenter till att förebygga dem. IDC:s Business Value-studie från 2024 visar 98 procent mindre oplanerade driftstopp, och Forresters studie om VCF Operations (2024) redovisar en femfaldig minskning av den relativa stilleståndstiden.",

  "Design Summary": "Sammanfattning av designen",
  "The proposed architecture deploys VMware Cloud Foundation {v} using a {model} deployment model across {n} hosts.":
    "Arkitekturen bygger på VMware Cloud Foundation {v} med arkitekturmodellen {model} på {n} {n|host|hostar}.",
  "This is a fleet deployment managed through the VCF Management Services (VCFMS) cluster on the primary instance, encompassing {n} VCF instances with centralised fleet lifecycle, SDDC lifecycle, identity, and log-management services.":
    "Det är en fleet som förvaltas via klustret VCF Management Services (VCFMS) i den primära instansen. Den omfattar {n} VCF-instanser med centrala tjänster för fleet lifecycle, SDDC lifecycle, identitet och logghantering.",
  "This is a fleet deployment managed by VCF Fleet Manager, encompassing {n} VCF instances with centralised lifecycle management, identity services, and certificate administration.":
    "Det är en fleet som förvaltas av VCF Fleet Manager. Den omfattar {n} VCF-instanser med central livscykelhantering, identitetstjänster och certifikathantering.",
  "{n} VKS clusters are pre-configured for container workloads.":
    "{n} VKS-kluster är förberedda för containerbaserade workloads.",
  "{n} VKS cluster are pre-configured for container workloads.":
    "{n} VKS-kluster är förberett för containerbaserade workloads.",
  "Management Hosts": "Management-hostar",
  "Total ESX Hosts": "Totalt antal ESX-hostar",
  "Storage Platform": "Lagringsplattform",
  "vSAN Express Storage Architecture": "vSAN Express Storage Architecture",
  "vSAN Original Storage Architecture": "vSAN Original Storage Architecture",
  "Usable Storage Capacity": "Användbar lagringskapacitet",
  "See sizing document": "Se dimensioneringsunderlaget",
  "Data Protection Level": "Dataskyddsnivå",
  "Survives {n} simultaneous hardware failures without data loss": "Klarar {n} samtidiga hårdvarufel utan dataförlust",
  "Survives {n} simultaneous hardware failure without data loss": "Klarar {n} hårdvarufel utan dataförlust",
  "Network Virtualisation": "Nätverksvirtualisering",
  "Kubernetes Supervisor": "Kubernetes Supervisor",
  "Enabled on {n} workload domains": "Aktiverad i {n} workload domains",
  "Enabled on {n} workload domain": "Aktiverad i {n} workload domain",
  "The design includes stretched vSAN clustering across two data sites with an independent witness host, providing site-level failover capability for mission-critical workloads.":
    "Designen har stretched vSAN cluster mellan två datasiter med en fristående witness-host, så att verksamhetskritiska workloads kan köras vidare om en site går ner.",
  "The design includes vSphere Supervisor for Kubernetes workload management, providing developer self-service through namespaces, VM classes, and declarative cluster provisioning.":
    "Designen har vSphere Supervisor för Kubernetes-workloads, med self-service för utvecklare via namespaces, VM classes och deklarativ uppsättning av kluster.",
  "A detailed technical design document (High-Level Design) accompanies this executive overview and provides the complete specifications required for implementation.":
    "Till den här sammanfattningen hör ett detaljerat tekniskt designdokument (High-Level Design) med den fullständiga specifikationen för genomförandet.",

  "Implementation Roadmap": "Plan för genomförandet",
  "The following high-level roadmap outlines the key phases and milestones for the infrastructure deployment. Durations are indicative estimates that should be validated during project scoping.":
    "Planen nedan visar de viktigaste faserna och milstolparna. Tiderna är uppskattningar som ska stämmas av när projektet avgränsas.",
  Phase: "Fas",
  Duration: "Tid",
  "Key Activities": "Huvudaktiviteter",
  Milestone: "Milstolpe",
  "{a}–{b} weeks": "{a}–{b} veckor",
  "{text} (includes +{a}–{b} weeks for stretched cluster and witness site commissioning)":
    "{text} (inklusive {a}–{b} veckor för uppsättning av stretched cluster och witness-site)",
  "(includes +1–2 weeks for stretched cluster and witness site commissioning)":
    "(inklusive 1–2 veckor för uppsättning av stretched cluster och witness-site)",
  "{text} (includes +{a}–{b} weeks for {n}-instance fleet integration)":
    "{text} (inklusive {a}–{b} veckor för att integrera en fleet med {n} instanser)",
  "{text} (parallel with Phase 1)": "{text} (parallellt med fas 1)",
  "1. Design Validation": "1. Validering av designen",
  "Detailed design review, site readiness assessment, network preparation":
    "Granskning av den detaljerade designen, bedömning av siternas beredskap, förberedelse av nätverket",
  "Design sign-off": "Designen godkänd",
  "2. Hardware Procurement": "2. Upphandling av hårdvara",
  "Server, storage, and network hardware ordering and delivery":
    "Beställning och leverans av servrar, lagring och nätverk",
  "Hardware on-site": "Hårdvaran på plats",
  "3. Infrastructure Build": "3. Uppbyggnad av infrastrukturen",
  "Hardware installation, VCF deployment": "Installation av hårdvara, installation av VCF",
  "Hardware installation, VCF deployment, {extra}": "Installation av hårdvara, installation av VCF, {extra}",
  "fleet manager integration": "integration med fleet management",
  "identity federation": "identitetsfederering",
  "certificate administration": "certifikathantering",
  "witness site commissioning": "uppsättning av witness-site",
  "cross-site validation": "verifiering mellan siterna",
  ", stretched cluster commissioning": ", uppsättning av stretched cluster",
  "stretched cluster commissioning": "uppsättning av stretched cluster",
  "fleet manager integration, identity federation, certificate administration":
    "integration med fleet management, identitetsfederering, certifikathantering",
  "witness site commissioning, cross-site validation": "uppsättning av witness-site, verifiering mellan siterna",
  "platform validation": "verifiering av plattformen",
  "Platform operational": "Plattformen i drift",
  "{n}. Workload Migration": "{n}. Migrering av workloads",
  "Phased workload migration, testing, cutover": "Migrering av workloads i etapper, test, omläggning",
  "Migration complete": "Migreringen klar",
  "{n}. Optimisation": "{n}. Optimering",
  "{text}, stretched cluster commissioning": "{text}, uppsättning av stretched cluster",
  "Performance tuning, monitoring, knowledge transfer": "Prestandajustering, övervakning, kunskapsöverföring",
  Handover: "Överlämning",
  "Total estimated duration: {a}–{b} weeks from procurement to full operational capability.":
    "Uppskattad total tid: {a}–{b} veckor från upphandling till full drift.",

  "Recommendations and Next Steps": "Rekommendation och nästa steg",
  "Based on the analysis presented in this document, we recommend that {customer} proceed with the VMware Cloud Foundation {v} deployment as designed. The proposed architecture addresses {customer2}'s requirements for infrastructure modernisation, operational efficiency, and security compliance, and aligns with industry best practices as validated by independent research from IDC and Forrester.":
    "Utifrån analysen i dokumentet rekommenderar vi att {customer} genomför installationen av VMware Cloud Foundation {v} enligt designen. Arkitekturen svarar mot kraven hos {customer2} på modernisering av infrastrukturen, effektivare drift och säkerhet och följer etablerad praxis enligt oberoende studier från IDC och Forrester.",
  "Recommended Next Steps": "Rekommenderade nästa steg",
  "Executive approval of the infrastructure investment": "Ledningens godkännande av investeringen",
  "Hardware procurement based on the Bill of Materials (provided separately)":
    "Upphandling av hårdvara enligt materialförteckningen (levereras separat)",
  "Network and facility preparation per the pre-requisites checklist":
    "Förberedelse av nätverk och lokaler enligt checklistan för förutsättningar",
  "Project kick-off and implementation scheduling": "Projektstart och tidsplanering av genomförandet",
  "The accompanying High-Level Design and Low-Level Design documents provide the complete technical specifications required for implementation planning.":
    "Tillhörande High-Level Design och Low-Level Design innehåller den fullständiga tekniska specifikationen för planeringen av genomförandet.",

  "Glossary of Terms": "Ordlista",
  "The following terms are used throughout this document. Definitions are provided in business context for non-technical readers.":
    "Följande begrepp används i dokumentet. Förklaringarna är skrivna för läsare utan teknisk bakgrund.",
  Term: "Begrepp",
  Definition: "Förklaring",
  "Private Cloud": "Privat moln",
  "Organisation-owned infrastructure operated with cloud-like automation and self-service":
    "Infrastruktur som organisationen äger och driver med samma automation och self-service som i ett publikt moln",
  "Software-Defined": "Mjukvarudefinierad",
  "Hardware capabilities managed through software, enabling automation and flexibility":
    "Hårdvarans funktioner styrs med mjukvara, vilket gör automation och flexibilitet möjlig",
  "Micro-segmentation": "Mikrosegmentering",
  "Security that protects individual applications rather than just the network perimeter":
    "Säkerhet som skyddar varje enskild applikation och inte bara nätverkets perimeter",
  "Lifecycle Management": "Livscykelhantering",
  "Automated process for keeping all infrastructure software current and secure":
    "Automatiserad process som håller all infrastrukturmjukvara uppdaterad och säker",
  "Workload Domain": "Workload domain",
  "An isolated resource pool dedicated to a specific set of business applications":
    "En isolerad resurspool för en viss grupp av verksamhetens applikationer",
  "High Availability": "Hög tillgänglighet",
  "Automatic recovery from hardware failures without manual intervention":
    "Automatisk återhämtning efter hårdvarufel utan manuella åtgärder",
  "Fleet Management": "Fleet management",
  "Centralised management of multiple infrastructure environments from a single console":
    "Central förvaltning av flera infrastrukturmiljöer från en och samma konsol",
  "A resource pool spanning two physical sites for disaster resilience":
    "En resurspool som spänner över två fysiska siter för att klara att en site går ner",
  "Software-defined storage that uses local disks in servers instead of external storage arrays":
    "Mjukvarudefinierad lagring som använder servrarnas lokala diskar i stället för externa lagringsarrayer",
  "Software-defined networking providing virtual networks and built-in security":
    "Mjukvarudefinierat nätverk med virtuella nät och inbyggd säkerhet",

  "Sources and References": "Källor och referenser",
  "{n}. {item}": "{n}. {item}",
  "{n} cores": "{n} kärnor",
  "Forrester Consulting": "Forrester Consulting",
  IDC: "IDC",
  "commissioned by Broadcom": "beställd av Broadcom",
  "commissioned by VMware": "beställd av VMware",
  "ESG (now Omdia/Informa)": "ESG (numera Omdia/Informa)",
  "Doc #{id}": "Doc #{id}",
  "{month} {year} (Spotlight update {month2} {year2})": "{month} {year} (Spotlight-uppdatering {month2} {year2})",
  "The financial benchmarks and industry statistics cited in this document are drawn from the following published analyst studies. All studies were commissioned by VMware or Broadcom.":
    "De ekonomiska jämförelsetal och branschsiffror som dokumentet hänvisar till kommer från följande publicerade analytikerstudier. Alla studier är beställda av VMware eller Broadcom.",
  "Key findings:": "Viktigaste resultat:",
  "VMware by Broadcom": "VMware by Broadcom",
  "Forrester Consulting, commissioned by Broadcom": "Forrester Consulting, beställd av Broadcom",
  "Forrester Consulting, commissioned by VMware": "Forrester Consulting, beställd av VMware",
  "IDC, commissioned by Broadcom": "IDC, beställd av Broadcom",
  "ESG (now Omdia/Informa), commissioned by Broadcom": "ESG (numera Omdia/Informa), beställd av Broadcom",
  "July 2024 (Spotlight update October 2025)": "Juli 2024 (Spotlight-uppdatering oktober 2025)",
  "September 2025": "September 2025",
  "April 2024": "April 2024",
  "August 2024": "Augusti 2024",
  "March 2022": "Mars 2022",
  "51% TCO savings versus traditional three-tier infrastructure; 55% infrastructure cost reduction.":
    "51 procent lägre TCO än traditionell infrastruktur i tre lager, 55 procent lägre infrastrukturkostnad.",
  "50% faster VM deployment; 60% reduction in infrastructure-related support tickets; 73% reduction in unplanned downtime.":
    "50 procent snabbare installation av VM:er, 60 procent färre supportärenden om infrastruktur, 73 procent mindre oplanerade driftstopp.",
  "77% average operational efficiency gain; fivefold reduction in relative downtime.":
    "77 procent effektivare drift i genomsnitt, femfaldig minskning av den relativa stilleståndstiden.",
  "564% three-year ROI; 10-month payback; 34% lower infrastructure costs; 42% lower cost of operations; 53% infrastructure team efficiency; 98% less unplanned downtime.":
    "564 procents ROI på tre år, återbetalning på 10 månader, 34 procent lägre infrastrukturkostnad, 42 procent lägre driftkostnad, 53 procent effektivare infrastrukturteam, 98 procent mindre oplanerade driftstopp.",
  "171% ROI; $4.8M security benefit; $2.6M compute and storage efficiency benefit. Based on 7 customer interviews.":
    "171 procents ROI, $4,8M i nytta för säkerheten, $2,6M i effektivare compute och lagring. Bygger på intervjuer med 7 kunder.",
  "114% five-year ROI; 47% reduction in capital expenditure; 17.6% reduction in TCO.":
    "114 procents ROI på fem år, 47 procent lägre investeringar, 17,6 procent lägre TCO.",
  ...Object.fromEntries(
    [
      "VMware Cloud Foundation Total Cost of Ownership",
      "The Total Economic Impact of VMware Cloud Foundation Automation",
      "The Total Economic Impact of VMware Cloud Foundation Operations",
      "The Business Value of VMware Cloud Foundation",
      "The Total Economic Impact of VMware Cloud Foundation",
      "Analyzing the Economic Benefits of VMware Cloud Foundation",
    ].map((title) => [title, title]),
  ),
  "This design is configured for LAB/HOMELAB use and does not meet production requirements.":
    "Designen är konfigurerad för labb- eller hemmamiljö och uppfyller inte kraven för produktion.",
};
