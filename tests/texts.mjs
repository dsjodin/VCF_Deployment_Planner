// Checks the text catalogs in src/texts: every entry has English and Swedish, and both languages use
// the same placeholders. Run with `npm run test:texts` (also part of `npm test`).
import { DECISION_TEXTS, DECISION_TERMS } from "../src/texts/decisionCatalog.js";
import { DOCUMENT_LABELS } from "../src/texts/documentLabels.js";
import { DOCUMENT_TEXTS } from "../src/texts/documentTexts.js";

const LANGS = ["en", "sv"];
const problems = [];
const placeholders = (text) =>
  [...text.matchAll(/\{(\w+)(?:\|[^{}]*)?\}/g)]
    .map((m) => m[1])
    .filter((v, i, a) => a.indexOf(v) === i)
    .sort()
    .join(",");

function checkEntry(where, entry) {
  for (const lang of LANGS) {
    if (typeof entry[lang] !== "string" || !entry[lang].trim()) problems.push(`${where}: no ${lang} text`);
  }
  if (typeof entry.en === "string" && typeof entry.sv === "string") {
    const en = placeholders(entry.en);
    const sv = placeholders(entry.sv);
    if (en !== sv) problems.push(`${where}: placeholders differ (en: ${en || "none"}, sv: ${sv || "none"})`);
    if (/[—]/.test(entry.sv)) problems.push(`${where}: Swedish text has an em dash`);
  }
}

for (const [id, entry] of Object.entries(DECISION_TEXTS)) {
  for (const key of ["category", "decisionType"]) if (!entry[key]) problems.push(`${id}: no ${key}`);
  for (const field of ["decision", "rationale", "implications"]) checkEntry(`${id}.${field}`, entry[field] || {});
}
for (const [id, entry] of Object.entries(DECISION_TERMS)) checkEntry(`term ${id}`, entry);
for (const [id, entry] of Object.entries(DOCUMENT_LABELS)) checkEntry(`label ${id}`, entry);
// Document texts are keyed by their English text.
for (const [en, sv] of Object.entries(DOCUMENT_TEXTS)) checkEntry(`document text "${en.slice(0, 60)}"`, { en, sv });

const count = Object.keys(DECISION_TEXTS).length + Object.keys(DECISION_TERMS).length;
if (problems.length) {
  console.log(problems.join("\n"));
  console.log(`FAIL texts: ${problems.length} problem(s)`);
  process.exit(1);
}
console.log(
  `ok   texts (${count} decision texts and terms, ${Object.keys(DOCUMENT_LABELS).length} labels, ${Object.keys(DOCUMENT_TEXTS).length} document texts)`,
);
