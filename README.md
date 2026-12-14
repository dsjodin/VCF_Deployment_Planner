# VCF Deployment Planner

A planning tool for VMware Cloud Foundation 9.x deployments.

**To use it:** copy `dist/VCFDeploymentPlanner.html` anywhere (local disk, USB stick, file share) and double-click it.

## Features missing from the capture

These features were not in the original capture, so they show "Feature unavailable in this capture". That is the same behaviour as the server version:
Help, Disaster Recovery, Migration Planner, Workload Mobility, External Comparison, the Pricing/Refund pages, the **Document Pack** (ZIP) export and the **RVTools** import.
The VCF Planning and Preparation Workbook import works: the capture lacked the module that reads an Excel file's sheet names, so `src/lib/rvtoolsImport.jsx` now does that itself.
The HLD, Technical Summary (LLD), Executive Brief, Runbook, Excel, draw.io and JSON exports all work.

## Source code

VCF Deployment Planner is a fork of VCFDesigner. The original was only available as a minified Vite build (captured from a HAR file, kept untouched in `source/` for reference). There were no source maps, so the original names are lost: the code in `src/` was unminified with webcrack (minified `jsx()` calls turned back into JSX) and formatted with Prettier. Local variables still have short names such as `s` or `T`, except in `components/DomainEditor.jsx`, `components/ManagementComponents.jsx` and `lib/designDecisionGenerator.jsx`, which have been renamed. The other files follow (see `TODO.md`): until then, rename the ones you touch when you work in a file.

| Path | Contents |
|---|---|
| `src/main.jsx` | Entry: app shell, router (hash routing), design store, validation, wizard |
| `src/components/` | Pages and dialogs, one file per original lazy chunk (`DomainEditor.jsx`, `NetworkConfig.jsx`, ...) |
| `src/lib/` | Exports and generators without their own page (`bringupJsonExport.jsx`, `excelExport.jsx`, ...) |
| `src/vcfx/` | Features added in this fork: `runtime.js` (NFS network, consolidated mode), `vds.js` (vDS layout), `vcfServices.js` (VCF services IP planning), `vcenter.js` (management vCenter storage size), `datastore.js` (principal datastore names), `racks.js` (rack names and host placement), `wldExport.js` (workload domain export) |
| `src/texts/` | Document texts in English and Swedish: `decisionCatalog.js` (design decisions), `documentLabels.js` (headings and table headers around them), `documentTexts.js` and `documents/` (the rest of the Word documents, keyed by the English text), `documentTranslate.js` and `docxLocalized.js` (how it is applied), `render.js` (placeholders) |
| `src/components/VdsConfig.jsx` | The Distributed Switches card on the Network page |
| `src/vendor/` | Third-party libraries (React and React Flow, elkjs, xlsx, docx, icons), still as bundles |
| `src/styles/`, `src/assets/`, `src/index.html` | CSS, logo and the HTML template |

Large files: `main.jsx` has react-router and zustand bundled in. Replacing those and `src/vendor/` with npm packages is the next step to shrink the code you have to read.

## Building and testing

```sh
npm install
npm run build      # src/  ->  dist/VCFDeploymentPlanner.html
npm test           # checks the text catalogs, then opens the built file from disk and visits every page (needs Playwright with Chromium)
npm run format     # Prettier on src/, tools/ and tests/
npm run test:texts # only the text catalogs: English and Swedish present, same placeholders
```

`tools/build.mjs` bundles `src/` with esbuild into one classic inline script and inlines the CSS and logo, so the result works from `file://`.

`tools/rename.mjs` renames local bindings in one file from a map of old to new names, using Babel's scope analysis, and `tools/check-rename.mjs` checks that a file differs from `HEAD` only in binding names.

When the code moved from the minified build to `src/`, the new build was compared with the previous one: identical text on 17 pages in two designs, and identical bring-up JSON, Excel, Word (HLD, LLD, Executive Brief, Runbook) and draw.io exports.

## Features added in this fork

- **NFS storage network**: configurable on the Network and WLD Network pages (VLAN, subnet, gateway, IP range, MTU, portgroup, bind to vmknic), validated, and written to the VCF Installer bring-up JSON (`nfsDatastoreSpec`, `NFS` network) and the Excel export.
- **Distributed switches**: a vDS card on the Network page with the workbook profiles (Default, Storage / NSX traffic separation, Custom), up to three vDS, uplink-to-vmnic mapping, optional LAG (LACP, marked as non-standard), portgroup name and teaming per traffic type, the NSX switch mode, and an optional VLAN transport zone on the NSX switch. Written to `dvsSpecs` and `networkSpecs` in the bring-up JSON and validated. Designs without vDS settings export exactly as before.
- **VCF services IP planning**: the VCF Management Services IP range (CIDR and excluded addresses) now reaches the bring-up JSON instead of a fixed 10-address placeholder, with size checks (minimum 12, 30 for scale-out). The internal cluster CIDRs of VCF Management Services and VCF Automation can be changed (198.18.0.0/15, 240.0.0.0/15, 250.0.0.0/15) and are checked against the design's networks. The VCF Automation IP range (start and end, at least 5 addresses: 4 active nodes and 1 for rolling upgrades) is written to `vcfAutomationSpec.ipPool`, and both ranges are checked against each other and against the appliance addresses.
- **Workload domain export**: *VCF Workload Domain JSON (9.1)* in the export dialog writes, per workload domain, the SDDC Manager API bodies for the network pool, host commissioning, domain creation and extra clusters. Values the design does not hold (host IDs, cluster image, appliance IPs, passwords) are placeholders. The WLD Network page has its own vDS card and network pool name.
- **Datastore names**: each cluster's principal datastore name (vSAN, NFS, FC) can be entered on the Domains page. Left empty, the exports write the generated name (`<prefix>-cl01-ds-vsan01` and so on). The name goes to the bring-up JSON and the workload domain export, and validation flags the same name on two clusters of one domain.
- **Management vCenter size**: the form factor chosen under Management VMs is saved and written as `vcenterSpec.vmSize` in the bring-up JSON (medium when none is chosen, the same size sizing counts; the export used to write a fixed `small`). The storage size (Default, lstorage, xlstorage) is chosen next to it, written as `storageSize`, and sizing counts the disk from the workbook's table (lstorage when none is chosen, as the export has always deployed).
- **Host table follows the storage**: the storage column and gateway row in the host table on the Domains page use the NFS network when principal storage is NFS, and a workload domain's host table uses that domain's own networks from the WLD Network page.
- **VCF 9.1 required components**: VCF Operations, VCF Management Services and the License Server are listed under Required Appliances. VCF Operations and its collector can't be excluded on the first instance, and Identity Broker is one FQDN and IP in the VCF Management Services card, as in 9.1.
- **VCF Operations load balancer**: VCF Operations 9.x has no built-in VIP, so HA needs an external load balancer (Broadcom KB 442121). The Appliance IP page notes this and has an "External load balancer" choice (None planned, NSX Advanced Load Balancer, F5 BIG-IP, Other). The bring-up JSON writes `loadBalancerFqdn` only when a VIP FQDN is entered, and validation warns when a VIP FQDN has no load balancer.
- **Racks and host placement**: rack names are entered per zone (hall) as a list, such as 102, 133, 134, 144. Zones and racks apply to every domain in the VCF instance. Hosts get their AZ and rack in the host table or with Auto-Assign, which now also works in a new design, and the Architecture view labels racks "Hall 1 · Rack 102".
- **Documents in Swedish**: *Document Language* under Settings > Client Information sets the language of the Word documents: Standard HLD, Technical Summary, Executive Brief and Operations Runbook. The exporters still build their text in English. `src/texts/docxLocalized.js` wraps the docx classes so that every paragraph, text run and table of contents is looked up in `src/texts/documentTexts.js` (with `documents/` for the larger sections), keyed by the English text, with `{placeholders}` for values. The design decisions come from `src/texts/decisionCatalog.js`, English and Swedish side by side, and a decision edited by hand is exported as written. Names and values from the design stay as entered. A text the catalog does not know stays English and is listed by `globalThis.__vcfDocumentTextMisses()` in the browser console after an export. Not yet translated: the upgrade plan, migration plan and HCX sections (only in designs that have them), and the labels drawn inside the diagram images.
- **Consolidated architecture**: a Standard/Consolidated switch on the Domains page. In consolidated mode the management domain is shown as "Consolidated Domain (Management + Workload)", Supervisor can run on management clusters, and Sizing shows the capacity left for workloads, with adjustable management oversubscription and workload vCPU per core. VI workload domains can still be added, which is how a consolidated design normally grows. Validation then suggests Standard once the management domain no longer runs workloads.

`docs/workbook-gap-analysis.md` compares the app with Broadcom's VCF 9.1 Planning and Preparation Workbook and lists what is still missing. `TODO.md` lists the planned work and the items on hold.
