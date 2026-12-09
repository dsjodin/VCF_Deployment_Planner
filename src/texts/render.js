/*
 * Renders texts from the catalogs in src/texts.
 *
 * A text is a plain string per language. In it:
 *   {name}            inserts the parameter `name`
 *   {name|one|other}  picks `one` when the parameter is 1, otherwise `other` ("{n} {n|host|hosts}")
 * A parameter can be a number, a string, or a term reference { term: "id", params: {...} }, which is
 * rendered from the catalog's terms in the same language. A language that has no text for an entry
 * falls back to English.
 */

export const DOCUMENT_LANGUAGES = [
  { value: "en", label: "English" },
  { value: "sv", label: "Svenska" },
];

/** The text of a { en, sv } entry in the given language, English when that language is missing. */
export function inLanguage(entry, lang) {
  if (entry == null || typeof entry === "string") return entry;
  return entry[lang] ?? entry.en;
}

export function renderText(template, params, lang, terms) {
  if (typeof template !== "string") return template;
  return template.replace(/\{(\w+)(?:\|([^|{}]*)\|([^{}]*))?\}/g, (match, name, one, other) => {
    const value = params ? params[name] : undefined;
    if (one !== undefined) return Number(value) === 1 ? one : other;
    if (value && typeof value === "object" && typeof value.term === "string") {
      return renderText(inLanguage(terms[value.term], lang), value.params, lang, terms);
    }
    return value === undefined || value === null ? match : String(value);
  });
}
