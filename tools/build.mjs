// Builds dist/VCFDeploymentPlanner.html, one self-contained file that opens from disk (file://) with no
// web server or network access.
//
//   src/main.jsx        entry: app shell, router, design store, validation
//   src/components/     pages and dialogs (one file per original lazy chunk)
//   src/lib/            exports, generators and helpers without their own page
//   src/vcfx/runtime.js NFS network and consolidated mode (window-free module)
//   src/texts/          document texts (design decisions, labels) in English and Swedish
//   src/vendor/         third-party libraries, still as minified bundles
//   src/styles/, src/assets/, src/index.html
//
// esbuild bundles everything into one classic inline script (file:// blocks module scripts and
// lazy import()), and the CSS and logo are inlined too. Routing uses the URL hash.
//
// Usage: npm install && npm run build   ->   dist/VCFDeploymentPlanner.html

import { build } from "esbuild";
import { mkdir, readFile, readdir, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const repo = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const src = join(repo, "src");
const outFile = join(repo, "dist", "VCFDeploymentPlanner.html");

const result = await build({
  entryPoints: [join(src, "main.jsx")],
  bundle: true,
  format: "iife",
  minify: true,
  charset: "utf8",
  target: "es2020",
  legalComments: "none",
  jsx: "automatic",
  // React's jsx runtime is bundled inside vendor/reactflow.js; see vendor/jsx-runtime.js.
  alias: { "react/jsx-runtime": join(src, "vendor", "jsx-runtime.js") },
  loader: { ".svg": "dataurl" },
  // vendor/docx.js has a Node-only require("buffer") fallback that never runs in a browser.
  external: ["buffer"],
  logLevel: "error",
  write: false,
});
// Keep the inline script from being closed or comment-escaped early by the HTML parser.
const js = result.outputFiles[0].text.replace(/<\/(script)/gi, "<\\/$1").replace(/<!--/g, "\\x3C!--");

const styles = join(src, "styles");
let css = "";
for (const name of ["reactflow.css", "index.css"]) css += (await readFile(join(styles, name), "utf8")) + "\n";
css = css.replace(/<\/(style)/gi, "<\\/$1");

const logo = "data:image/svg+xml;base64," + (await readFile(join(src, "assets", "logo.svg"))).toString("base64");

// A few plain <a href="/..."> links bypass the router; turn them into hash routes on click.
const linkShim = `<script>
      document.addEventListener('click', function (e) {
        var a = e.target.closest && e.target.closest('a[href^="/"]:not([href^="//"])');
        if (!a || e.defaultPrevented) return;
        e.preventDefault();
        location.hash = '#' + a.getAttribute('href');
      });
    </script>`;

// Function replacers, so "$" sequences in the bundle are not treated as replacement patterns.
const html = (await readFile(join(src, "index.html"), "utf8"))
  .replace("%LOGO%", () => logo)
  .replace("%HEAD%", () => `${linkShim}\n    <style>\n${css}</style>`)
  .replace("%BODY%", () => `<script>\n${js}</script>`);

await mkdir(dirname(outFile), { recursive: true });
await writeFile(outFile, html);
const files = (await readdir(src, { recursive: true })).filter((f) => /\.jsx?$/.test(f)).length;
console.log(`Wrote ${outFile} from ${files} source files (${(html.length / 1024 / 1024).toFixed(1)} MB)`);
