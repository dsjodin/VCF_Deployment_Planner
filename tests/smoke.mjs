// Smoke test for dist/VCFDeploymentPlanner.html: opens it from disk (file://) in headless Chromium and
// visits every page in three designs: standard, consolidated with NFS, and consolidated with a
// workload domain left over. Fails on a crashed page, a console error or an uncaught exception.
//
// Usage: npm run build && npm test   (needs Playwright with Chromium: npx playwright install chromium)

import { createRequire } from "node:module";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const { chromium } = createRequire(import.meta.url)("playwright");
const repo = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const url = pathToFileURL(join(repo, "dist", "VCFDeploymentPlanner.html")).href;

const routes = [
  "/",
  "/domains",
  "/management",
  "/network",
  "/wld-network",
  "/nsx",
  "/vpc",
  "/vks",
  "/architecture",
  "/sizing",
  "/validation",
  "/decisions",
  "/licensing",
  "/settings",
];

const nfs = (d) => {
  d.managementDomain.storageType = {
    type: "nfs",
    nfsVersion: "v3",
    nfsServer: "10.11.15.200",
    nfsExportPath: "/share/m01-ds-nfs01",
    capacityTB: 20,
  };
  d.networkConfig.nfs = {
    name: "NFS",
    vlanId: 1115,
    subnet: "10.11.15.0/24",
    gateway: "10.11.15.1",
    ipPoolStart: "10.11.15.101",
    ipPoolEnd: "10.11.15.116",
    mtu: 9000,
  };
};
const designs = {
  standard: (d) => {
    d.version = "9.1";
  },
  "consolidated-nfs": (d) => {
    d.version = "9.1";
    d.managementDomain.architecture = "consolidated";
    nfs(d);
  },
  "separated-vds-lag": (d) => {
    d.version = "9.1";
    d.managementDomain.clusters[0].hostSpec.nicCount = 6;
    d.managementDomain.vdsLayout = { profile: "storage-nsx-separation", switches: [{}, {}, { type: "lag" }] };
  },
  "standard-wld-vds": (d) => {
    d.version = "9.1";
    d.workloadDomains = [
      {
        id: "wld-1",
        name: "sfo-w01",
        clusters: [{ id: "c1", name: "sfo-w01-cl01", hostCount: 4, hostSpec: { nicCount: 6 } }],
        storageType: { type: "vsan-esa", ftt: 1 },
        vdsLayout: { profile: "storage-nsx-separation" },
        networkPoolName: "sfo-w01-np01",
        workloads: [],
      },
    ];
  },
  "consolidated-with-wld": null, // built through the UI below
};

const browser = await chromium.launch();
let failed = 0;
for (const [name, mutate] of Object.entries(designs)) {
  const page = await browser.newPage({ viewport: { width: 1400, height: 1000 } });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
  const go = async (route) => {
    await page.evaluate((r) => {
      location.hash = "#" + r;
    }, route);
    await page.waitForTimeout(800);
  };

  await page.goto(url + "#/");
  await page.waitForTimeout(1500);
  const skip = page.getByText("Skip Wizard");
  if (await skip.count()) await skip.click();
  if (mutate) {
    const raw = JSON.parse(await page.evaluate(() => localStorage.getItem("vcf-deployment-planner-design")));
    mutate(raw.state.design);
    await page.evaluate((v) => localStorage.setItem("vcf-deployment-planner-design", v), JSON.stringify(raw));
    await page.reload();
    await page.waitForTimeout(1500);
  } else {
    await go("/domains");
    await page.getByTestId("arch-standard").click();
    await page.getByText("Add workload domain").click();
    await page.getByTestId("arch-consolidated").click();
    if (!(await page.getByTestId("consolidated-wld-info").count())) errors.push("consolidated WLD info missing");
  }

  const crashed = [];
  for (const route of routes) {
    await go(route);
    if (/Something went wrong/.test(await page.innerText("body"))) crashed.push(route);
  }
  const ok = !crashed.length && !errors.length;
  if (!ok) failed++;
  console.log(
    `${ok ? "ok  " : "FAIL"} ${name}${crashed.length ? `  crashed: ${crashed.join(" ")}` : ""}${errors.length ? `  errors: ${errors.slice(0, 3).join(" | ")}` : ""}`,
  );
  await page.close();
}
await browser.close();
process.exit(failed ? 1 : 0);
