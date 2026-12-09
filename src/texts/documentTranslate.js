/*
 * Translates the text of the exported Word documents.
 *
 * The exporters build their documents in English. When the document language is not English, every
 * text that goes into a Paragraph, TextRun or table of contents (see docxLocalized.js) is looked up
 * in DOCUMENT_TEXTS (documentTexts.js), keyed by the English text:
 *
 *   "Physical Switch Prerequisites": "Förutsättningar för fysiska switchar"
 *   "{count} hosts per cluster": "{count} {count|host|hostar} per kluster"
 *
 * A key with {name} placeholders matches any text of that shape; the captured values are inserted in
 * the translation, translated themselves when the catalog knows them (a list "a, b" item by item).
 * Placeholders named n, m, count, v or year (optionally with a digit: n2) match only a number such as
 * 4, 9.1 or 1,024; any other name matches any text. Leading and trailing spaces are kept as they were.
 *
 * A text the catalog does not know is left in English and recorded, so a test can list what is
 * missing (documentTextMisses()). A value equal to its key keeps a term in English on purpose.
 */

import { DOCUMENT_TEXTS } from "./documentTexts.js";
import { renderText } from "./render.js";

let language = "en";
const exact = new Map();
const patterns = [];
const misses = new Map();
const localized = new Set();
const NUMERIC = /^(n|m|count|v|year)\d?$/;

for (const [en, translations] of Object.entries(DOCUMENT_TEXTS)) {
  const entry = typeof translations === "string" ? { sv: translations } : translations;
  if (!/\{\w+\}/.test(en)) {
    exact.set(en, entry);
    continue;
  }
  const names = [];
  const source = en
    .split(/(\{\w+\})/)
    .map((part) => {
      const m = part.match(/^\{(\w+)\}$/);
      if (!m) return part.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      names.push(m[1]);
      return NUMERIC.test(m[1]) ? "(\\d[\\d.,]*)" : "([\\s\\S]+?)";
    })
    .join("");
  patterns.push({ regex: new RegExp(`^${source}$`), names, entry, literal: en.replace(/\{\w+\}/g, "").length });
}
// The most specific pattern (the most fixed text) wins.
patterns.sort((a, b) => b.literal - a.literal);

export function setTranslationLanguage(lang) {
  language = lang || "en";
  localized.clear();
}

/** Marks a text as already in the document language (texts rendered from the other catalogs). */
export function markLocalized(text) {
  if (language !== "en" && typeof text === "string") localized.add(text.trim());
  return text;
}

function lookup(core, depth = 0) {
  const hit = exact.get(core);
  if (hit && hit[language] !== undefined) return hit[language];
  if (depth > 3) return undefined;
  for (const p of patterns) {
    const m = core.match(p.regex);
    if (!m || p.entry[language] === undefined) continue;
    const params = {};
    p.names.forEach((name, i) => {
      params[name] = translateFragment(m[i + 1], depth + 1);
    });
    return renderText(p.entry[language], params, language, {});
  }
  return undefined;
}

function translateFragment(value, depth) {
  const core = value.trim();
  if (!core) return value;
  const direct = lookup(core, depth);
  if (direct !== undefined) return value.replace(core, direct);
  // The last value of a sentence carries its full stop ("… to the recovery site.").
  if (core.endsWith(".")) {
    const bare = lookup(core.slice(0, -1), depth);
    if (bare !== undefined) return value.replace(core, `${bare}.`);
  }
  if (core.includes(", "))
    return value
      .split(", ")
      .map((part) => translateFragment(part, depth))
      .join(", ");
  // Unknown inserted text: often a name from the design, sometimes a missing entry; listed either way.
  if (isText(core) && !localized.has(core)) misses.set(core, (misses.get(core) ?? 0) + 1);
  return value;
}

/** The text in the document language. English, and texts the catalog does not know, pass unchanged. */
export function translateText(text) {
  if (language === "en" || typeof text !== "string") return text;
  const [, lead, core, trail] = text.match(/^(\s*)([\s\S]*?)(\s*)$/);
  if (!core || localized.has(core)) return text;
  // Clauses joined into one sentence ("a; b; c."): each clause on its own, written as sentences of
  // their own in the translation, when the catalog knows every clause. Tried before the patterns, as
  // a pattern for the first clause would otherwise take the rest of the sentence as its value.
  if (core.includes("; ") && !exact.has(core)) {
    const known = core
      .replace(/\.$/, "")
      .split("; ")
      .map((clause) => lookup(clause));
    if (known.every((t) => t !== undefined)) return lead + known.map(capitalize).join(". ") + "." + trail;
  }
  const translated = lookup(core);
  if (translated !== undefined) return lead + translated + trail;
  // Several paragraphs in one run: each paragraph on its own.
  if (core.includes("\n\n")) return lead + core.split("\n\n").map(translateText).join("\n\n") + trail;
  // A list such as "VMware by Broadcom, September 2025": item by item, when the catalog knows every
  // item that has words (a half-translated sentence would be worse than an English one).
  if (core.includes(", ")) {
    const parts = core.split(", ");
    const known = parts.map((part) => lookup(part.trim()));
    if (known.some((t) => t !== undefined) && parts.every((part, i) => known[i] !== undefined || !isText(part))) {
      return lead + parts.map((part, i) => known[i] ?? part).join(", ") + trail;
    }
  }
  if (isText(core)) misses.set(core, (misses.get(core) ?? 0) + 1);
  return text;
}

// Sentence case, leaving names such as vSAN and vCenter as they are written.
const capitalize = (t) => (/^\p{Ll}(?!\p{Lu})/u.test(t) ? t.charAt(0).toUpperCase() + t.slice(1) : t);

// Worth listing as untranslated: words, not ids, numbers or links.
const isText = (s) => /[a-z]{3,}/.test(s) && !/^https?:\/\/\S+$/.test(s.trim());

/** Whether the catalog has a text for `text` in the current language (keeping it English counts). */
export function hasTranslation(text) {
  if (language === "en") return true;
  const core = String(text).trim();
  return !core || localized.has(core) || lookup(core) !== undefined;
}

/** Texts that went into a document untranslated since the last call (for tests and catalog work). */
export function documentTextMisses() {
  const list = [...misses.keys()];
  misses.clear();
  return list;
}

if (typeof globalThis !== "undefined") globalThis.__vcfDocumentTextMisses = documentTextMisses;
