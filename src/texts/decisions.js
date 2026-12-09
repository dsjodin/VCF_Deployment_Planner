/*
 * Design decisions built from the catalog (decisionCatalog.js), and their rendering in the
 * document language.
 *
 * A generated decision carries its English text (what the UI shows and what is saved in the design)
 * plus `templateId` and `params`. At export, a decision whose saved text still matches the English
 * template is rendered again in the document language. A decision someone edited, or wrote by hand,
 * no longer matches and is exported as written.
 */

import { DECISION_TEXTS, DECISION_TERMS } from "./decisionCatalog.js";
import { inLanguage, renderText } from "./render.js";

const FIELDS = ["decision", "rationale", "implications"];

/** A term from the catalog in the given language, for code that needs the bare text. */
export function decisionTerm(id, lang = "en", params) {
  return renderText(inLanguage(DECISION_TERMS[id], lang), params, lang, DECISION_TERMS);
}

function renderFields(entry, params, lang) {
  const out = {};
  for (const field of FIELDS) out[field] = renderText(inLanguage(entry[field], lang), params, lang, DECISION_TERMS);
  return out;
}

/** A decision from the catalog, with its English text. `extra` adds fields such as relatedRequirements. */
export function buildDecision(templateId, params = {}, extra = {}) {
  const entry = DECISION_TEXTS[templateId];
  if (!entry) throw new Error(`Unknown design decision template: ${templateId}`);
  return {
    category: entry.category,
    ...renderFields(entry, params, "en"),
    decisionType: entry.decisionType,
    ...extra,
    templateId,
    params,
  };
}

const sameText = (a, b) => FIELDS.every((field) => (a[field] || "") === (b[field] || ""));

/**
 * The decision in the document language. `generated` is the current generator output for the
 * design: a decision saved before decisions carried a template is matched against it by its
 * English text.
 */
export function localizeDecision(decision, lang, generated = []) {
  if (!decision || !lang || lang === "en") return decision;
  let templateId = decision.templateId;
  let params = decision.params;
  if (!templateId) {
    const match = generated.find((g) => g.templateId && sameText(g, decision));
    if (!match) return decision;
    ({ templateId, params } = match);
  }
  const entry = DECISION_TEXTS[templateId];
  if (!entry || !sameText(renderFields(entry, params, "en"), decision)) return decision;
  return { ...decision, ...renderFields(entry, params, lang) };
}

export function localizeDecisions(decisions, lang, generated = []) {
  if (!Array.isArray(decisions) || !lang || lang === "en") return decisions;
  return decisions.map((d) => localizeDecision(d, lang, generated));
}
