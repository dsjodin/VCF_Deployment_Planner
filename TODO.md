# TODO

Planerat arbete och vilande punkter. Status per workbook-rad finns i `docs/workbook-gap-analysis.md`.

## Planerat

- **Begripliga variabelnamn**: koden i `src/` är uppackad från en minifierad build, så lokala variabler heter fortfarande `s`, `T`, `U` och så vidare. Byt dem mot beskrivande namn fil för fil, och börja med de filer vi ändrar oftast. `DomainEditor.jsx`, `ManagementComponents.jsx` och `designDecisionGenerator.jsx` är klara. Kvar är:
  - `StorageClusterPanel.jsx`;
  - `bringupJsonExport.jsx`;
  - store-delen av `main.jsx`;
  - `ArchitectureVisualizer.jsx` (elkjs ligger numera i `src/vendor/elk.js`). Dela gärna upp filen i flera komponenter efter namnbytet, när det går att se var gränserna ska gå.

  Ett namnbyte ska inte ändra beteendet. Byt namn med `tools/rename.mjs`, som använder Babels scope-analys och bara rör de bindningar som står i namnkartan (`--list` visar filens bindningar med deklarationsrad). Kontrollera sedan med `tools/check-rename.mjs` att filen bara skiljer sig från HEAD i bindningsnamn. Kontrollen jämför syntaxträden, så den fångar en referens som hamnat på fel bindning även när builden ser likadan ut. esbuild ger ingen byte-identisk build efter ett namnbyte, så kör också smoke-testet och jämför sidtexten mot builden före bytet. Exporterna (bring-up-JSON, WLD-JSON, Excel) behöver jämföras när filen själv bygger en export.

- **Dokumenttexter på svenska**: texterna i HLD, LLD och övriga exporter ligger hårdkodade i exportkoden. De flyttas till katalogerna i `src/texts/`, där engelska och svenska står sida vid sida, och styrs av valet Document Language under Settings. Designbesluten är klara (`decisionCatalog.js`, med rubriker och tabellhuvuden i `documentLabels.js`). Kvar, i den här ordningen:
  - `hldContent.jsx`: översikt, omfattning, krav och mål (cirka 90 texter);
  - resten av `wordExport.jsx` (HLD-dokumentet, cirka 230 texter);
  - `wordExportRunbook.jsx` och `upgradePlanExportSections.jsx`;
  - `wordExportLLD.jsx`.

  Byt namn i en fil innan texterna lyfts ut, så att villkoren går att läsa. Den engelska exporten ska vara oförändrad efteråt: jämför texten i den exporterade docx-filen före och efter. `npm run test:texts` kontrollerar att varje text har båda språken och samma platshållare. En sida i appen där man kan redigera mallarna kan byggas ovanpå katalogen senare.

  Sparade beslut tappar idag `decisionType` när de läggs till från Settings, så i exporten står alla beslut som Recommendation. Det fanns före katalogen och är inte rättat än.

## Vid behov

- **Befintlig VCF Operations** (Deploy Management Domain 31): workbooken låter bring-up återanvända en VCF Operations som redan finns. Idag förutsätter designen en ny VCF Operations på första instansen, vilket stämmer för en ny fleet. Vi bygger stöd bara om någon ska ansluta en ny instans till en befintlig VCF Operations.

## Vilande

Bortprioriterat tills vidare. Tas upp igen när det finns ett beslut eller ett behov:
- IPv6 och dual stack för management, vMotion och storage.
- FC som principal storage i bring-up-JSON:en. Exporten skriver `vsanSpec` även för FC, och VCF Installers FC-schema är inte verifierat.
- vSAN data-in-transit-kryptering, rekey-läge och intervall.
- DHCP för Host Overlay (idag bara IP-pool).
- VPC Gateway Connectivity: VLAN och CIDR för Distributed Transit Gateway.

## Beslut som styr designen

- LACP är inte standard. Det finns som val i vDS-kortet men är markerat som icke-standard.
- VCF Operations HA kräver en extern lastbalanserare (KB 442121). Bring-up-JSON:en skriver `loadBalancerFqdn` bara när en VIP-FQDN är angiven.
- En consolidated design får ha VI workload domains. Det är så den normalt växer.
