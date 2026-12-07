# VCF Deployment Planner

A planning tool for VMware Cloud Foundation 9.x deployments, forked from VCFDesigner. It runs fully offline as **one HTML file**. You don't need a web server, PowerShell or a network connection.

**To use it:** copy `dist/VCFDeploymentPlanner.html` anywhere (local disk, USB stick, file share) and double-click it.

## Why the PowerShell server is no longer needed

The original package (`source/`) shipped `START-OFFLINE.cmd` + `server.ps1`, a small localhost web server. It had nothing to compute. It existed only because the captured Vite build can't run from `file://`:

| Problem on `file://` | Fix in `dist/VCFDeploymentPlanner.html` |
|---|---|
| `<script type="module">` and lazy `import()` chunks are blocked by the browser (origin `null`) | All JS chunks are bundled into one classic inline script |
| Absolute URLs (`/assets/…`, `/logo.svg`, a few plain links) point at the drive root | CSS and logo are inlined, Vite's chunk preloader is disabled, and plain links are routed in the app |
| React Router uses real URL paths (`/domains`, `/nsx`, …) | Switched to hash routing (`VCFDeploymentPlanner.html#/domains`) |

The Content-Security-Policy is kept as a `<meta>` tag, so the page still cannot contact external hosts.

## Moving your existing designs

The app keeps designs in the browser's storage, under keys that start with `vcf-deployment-planner`. Designs saved in an earlier `VCFDesigner.html`, or while running on `http://127.0.0.1:8765`, don't show up automatically.

1. In the old version, go to **Export → JSON** for each design.
2. In `VCFDeploymentPlanner.html`, use **Import**.

JSON exports and `.vcfdesign` files from VCFDesigner import as before, and an Excel report from either name is still recognised as a report and not as a planning workbook.

Keep JSON exports as backups. In some browsers (notably Firefox), renaming or moving the HTML file can give it a fresh, empty storage area.

## Features missing from the capture

These features were not in the original capture, so they show "Feature unavailable in this capture". That is the same behaviour as the server version:
Help, Disaster Recovery, Migration Planner, Workload Mobility, External Comparison, the Pricing/Refund pages, and the **Document Pack** (ZIP) export.
The HLD, Technical Summary (LLD), Executive Brief, Runbook, Excel, draw.io and JSON exports all work.

## Source code

VCF Deployment Planner is a fork of VCFDesigner. The original was only available as a minified Vite build (captured from a HAR file, kept untouched in `source/` for reference). There were no source maps, so the original names are lost: the code in `src/` was unminified with webcrack (minified `jsx()` calls turned back into JSX) and formatted with Prettier. Local variables still have short names such as `s` or `T`. Renaming them is planned (see `TODO.md`): until then, rename the ones you touch when you work in a file.

| Path | Contents |
|---|---|
| `src/main.jsx` | Entry: app shell, router (hash routing), design store, validation, wizard |
| `src/components/` | Pages and dialogs, one file per original lazy chunk (`DomainEditor.jsx`, `NetworkConfig.jsx`, ...) |
| `src/lib/` | Exports and generators without their own page (`bringupJsonExport.jsx`, `excelExport.jsx`, ...) |
| `src/vcfx/` | Features added in this fork: `runtime.js` (NFS network, consolidated mode), `vds.js` (vDS layout), `vcfServices.js` (VCF services IP planning), `vcenter.js` (management vCenter storage size), `datastore.js` (principal datastore names), `racks.js` (rack names and host placement), `wldExport.js` (workload domain export) |
| `src/components/VdsConfig.jsx` | The Distributed Switches card on the Network page |
| `src/vendor/` | Third-party libraries (React and React Flow, xlsx, docx, icons), still minified bundles |
| `src/styles/`, `src/assets/`, `src/index.html` | CSS, logo and the HTML template |

Large files: `components/ArchitectureVisualizer.jsx` has the elkjs graph layout library bundled in, and `main.jsx` has react-router and zustand bundled in. Replacing those and `src/vendor/` with npm packages is the next step to shrink the code you have to read.

## Building and testing

```sh
npm install
npm run build      # src/  ->  dist/VCFDeploymentPlanner.html
npm test           # opens the built file from disk and visits every page (needs Playwright with Chromium)
npm run format     # Prettier on src/, tools/ and tests/
```

`tools/build.mjs` bundles `src/` with esbuild into one classic inline script and inlines the CSS and logo, so the result works from `file://`.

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
- **Consolidated architecture**: a Standard/Consolidated switch on the Domains page. In consolidated mode the management domain is shown as "Consolidated Domain (Management + Workload)", Supervisor can run on management clusters, and Sizing shows the capacity left for workloads, with adjustable management oversubscription and workload vCPU per core. VI workload domains can still be added, which is how a consolidated design normally grows. Validation then suggests Standard once the management domain no longer runs workloads.

`docs/workbook-gap-analysis.md` compares the app with Broadcom's VCF 9.1 Planning and Preparation Workbook and lists what is still missing. `TODO.md` lists the planned work and the items on hold.
