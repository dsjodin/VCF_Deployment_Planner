// Checks that a file differs from an earlier version only in the names of its local bindings: both
// versions are parsed, every binding is replaced by its position among the file's bindings, and the
// two syntax trees must then be the same. Formatting, comments and shorthand properties written out
// in full ({ s } -> { s: cluster }) are ignored; anything else, such as a reference that now resolves
// to a different binding, is reported.
//
//   node tools/check-rename.mjs <file> [git ref, default HEAD]

import { execFileSync } from "node:child_process";
import { readFile } from "node:fs/promises";
import { relative, resolve } from "node:path";
import { collectBindings, parseSource } from "./rename.mjs";

const SKIP = new Set([
  "start",
  "end",
  "loc",
  "range",
  "extra",
  "leadingComments",
  "trailingComments",
  "innerComments",
  "comments",
  "tokens",
  "shorthand",
]);

// JSX text as the JSX transform turns it into a string: lines trimmed where they meet a line break,
// empty lines dropped, the rest joined with single spaces.
function jsxText(value) {
  const lines = value.split(/\r\n|\n|\r/);
  let last = 0;
  lines.forEach((line, i) => /[^ \t]/.test(line) && (last = i));
  let str = "";
  lines.forEach((line, i) => {
    let t = line.replace(/\t/g, " ");
    if (i !== 0) t = t.replace(/^[ ]+/, "");
    if (i !== lines.length - 1) t = t.replace(/[ ]+$/, "");
    if (t) str += i !== last ? t + " " : t;
  });
  return str;
}

// JSX children with Prettier's line breaks and {" "} taken out: text and string literals merged.
function jsxChildren(children) {
  const out = [];
  for (const c of children) {
    let s = null;
    if (c.type === "JSXText") s = jsxText(c.value);
    else if (c.type === "JSXExpressionContainer" && c.expression.type === "StringLiteral") s = c.expression.value;
    else if (c.type === "JSXExpressionContainer" && c.expression.type === "JSXEmptyExpression") continue;
    if (s === null) out.push(c);
    else if (s !== "") typeof out.at(-1) === "string" ? (out[out.length - 1] += s) : out.push(s);
  }
  return out;
}

function canonical(code) {
  const ast = parseSource(code);
  const index = new Map();
  collectBindings(ast).forEach(({ ids }, i) => ids.forEach((id) => index.set(id, i)));
  const out = [];
  const walk = (node) => {
    if (Array.isArray(node)) {
      out.push("[");
      node.forEach(walk);
      out.push("]");
    } else if (node && typeof node.type === "string") {
      out.push(`(${node.type}`);
      if (index.has(node)) out.push(`#${index.get(node)}`);
      for (const key of Object.keys(node).sort()) {
        if (SKIP.has(key) || key === "type" || (key === "name" && index.has(node))) continue;
        out.push(key);
        const jsx = key === "children" && (node.type === "JSXElement" || node.type === "JSXFragment");
        walk(jsx ? jsxChildren(node[key]) : node[key]);
      }
      out.push(")");
    } else {
      out.push(JSON.stringify(node));
    }
  };
  walk(ast.program);
  return out;
}

const [file, ref = "HEAD"] = process.argv.slice(2);
if (!file) {
  console.error("usage: node tools/check-rename.mjs <file> [git ref]");
  process.exit(2);
}
const repo = resolve(import.meta.dirname, "..");
const before = execFileSync("git", ["show", `${ref}:${relative(repo, resolve(file))}`], {
  cwd: repo,
  encoding: "utf8",
  maxBuffer: 1 << 28,
});
const a = canonical(before);
const b = canonical(await readFile(file, "utf8"));
const n = Math.min(a.length, b.length);
let i = 0;
while (i < n && a[i] === b[i]) i++;
if (i === n && a.length === b.length) {
  console.log(`${file}: same as ${ref} apart from binding names`);
} else {
  console.error(`${file}: differs from ${ref} beyond binding names, at token ${i}:`);
  console.error(`  ${ref}: ${a.slice(Math.max(0, i - 12), i + 8).join(" ")}`);
  console.error(`  now : ${b.slice(Math.max(0, i - 12), i + 8).join(" ")}`);
  process.exit(1);
}
