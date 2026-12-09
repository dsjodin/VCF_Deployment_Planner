/*
 * Fixed labels in the exported documents (headings, table headers), English and Swedish.
 *
 * The export sets the document language once with setDocumentLanguage() before it builds the
 * document; label() then answers in that language. Only the labels around the design decisions are
 * here so far: the rest of the HLD is still English.
 */

import { inLanguage, renderText } from "./render.js";

export const DOCUMENT_LABELS = {
  "decisions.heading": { en: "Design Decisions", sv: "Designbeslut" },
  "decisions.intro": {
    en: "The following design decisions have been documented for this deployment:",
    sv: "Följande designbeslut har dokumenterats för den här driftsättningen:",
  },
  "decisions.justification-prefix": { en: "Justification: ", sv: "Motivering: " },
  "decisions.col.id": { en: "Decision ID", sv: "Beslut-ID" },
  "decisions.col.decision": { en: "Design Decision", sv: "Designbeslut" },
  "decisions.col.justification": { en: "Design Justification", sv: "Motivering" },
  "decisions.col.implication": { en: "Design Implication", sv: "Konsekvens" },
  "decisions.col.type": { en: "Decision Type", sv: "Typ av beslut" },
  "decisions.type.Recommendation": { en: "Recommendation", sv: "Rekommendation" },
  "decisions.type.Fixed": { en: "Fixed", sv: "Fastställt" },
  "decisions.summary-line": { en: "{id} — {prefix}: ", sv: "{id}, {prefix}: " },
  "decisions.summary.architecture": { en: "The architecture approach", sv: "Arkitekturvalet" },
  "decisions.summary.compute": { en: "The compute configuration", sv: "Beräkningskonfigurationen" },
  "decisions.summary.storage": { en: "The storage strategy", sv: "Lagringsstrategin" },
  "decisions.summary.network": { en: "The network design", sv: "Nätverksdesignen" },
  "decisions.summary.security": { en: "The security posture", sv: "Säkerhetsnivån" },
  "decisions.summary.operations": { en: "The operational model", sv: "Driftmodellen" },
  "compliance.heading": { en: "Compliance Decisions", sv: "Beslut om regelefterlevnad" },
  "compliance.intro": {
    en: "The following design decisions address compliance and regulatory requirements:",
    sv: "Följande designbeslut hanterar krav på regelefterlevnad och regelverk:",
  },
  "compliance.col.id": { en: "ID", sv: "ID" },
  "compliance.col.decision": { en: "Decision", sv: "Beslut" },
  "compliance.col.justification": { en: "Justification", sv: "Motivering" },
  "compliance.col.implication": { en: "Implication", sv: "Konsekvens" },
};

let documentLanguage = "en";

export function setDocumentLanguage(lang) {
  documentLanguage = lang || "en";
}

export function getDocumentLanguage() {
  return documentLanguage;
}

/** A label in the current document language. Unknown ids return `fallback` (or the id). */
export function label(id, params, fallback) {
  const entry = DOCUMENT_LABELS[id];
  if (!entry) return fallback ?? id;
  return renderText(inLanguage(entry, documentLanguage), params, documentLanguage, {});
}
