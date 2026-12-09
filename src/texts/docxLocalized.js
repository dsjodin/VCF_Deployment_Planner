/*
 * The docx library, with the classes that carry text translated into the document language.
 *
 * The Word exporters import docx from here instead of from src/vendor/docx.js. Paragraph, TextRun
 * and TableOfContents pass their text through translateText() (documentTranslate.js); everything
 * else is the library unchanged. With the document language English nothing is translated, so the
 * English documents are exactly what the exporters build.
 *
 * The letters are the export names of the bundled library: P Paragraph, T TextRun, e TableOfContents.
 */

import { P as Paragraph, T as TextRun, e as TableOfContents } from "../vendor/docx.js";
import { translateText } from "./documentTranslate.js";

export * from "../vendor/docx.js";

function translateOptions(options) {
  if (typeof options === "string") return translateText(options);
  if (!options || typeof options !== "object") return options;
  let result = options;
  if (typeof options.text === "string") result = { ...result, text: translateText(options.text) };
  // Strings among a run's children are text, except the field names docx uses there (PageNumber.CURRENT).
  const isText = (c) => typeof c === "string" && !/^[A-Z_]+$/.test(c);
  if (Array.isArray(options.children) && options.children.some(isText)) {
    result = { ...result, children: options.children.map((c) => (isText(c) ? translateText(c) : c)) };
  }
  return result;
}

class LocalizedParagraph extends Paragraph {
  constructor(options) {
    super(translateOptions(options));
  }
}

class LocalizedTextRun extends TextRun {
  constructor(options) {
    super(translateOptions(options));
  }
}

class LocalizedTableOfContents extends TableOfContents {
  constructor(alias, properties) {
    super(translateText(alias), properties);
  }
}

export { LocalizedParagraph as P, LocalizedTextRun as T, LocalizedTableOfContents as e };
