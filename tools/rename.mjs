// Scope-aware renaming of local bindings in one source file, for giving the unminified code readable
// names. Only the bindings named in the map change, with every reference to them; nothing else in the
// file is touched before Prettier formats it again.
//
//   node tools/rename.mjs --list <file> [from-to]   list bindings (declaration line, name, kind, uses)
//   node tools/rename.mjs <file> <map.json>          apply a map and format the file with Prettier
//
// The map is a JSON object from "<line>:<old name>" to the new name, where <line> is the line of the
// declaration as --list shows it, in the file as it is before this run. Keys that match nothing, and
// new names that would clash with a name already visible where the binding is used, stop the run
// before anything is written. Check the result with tools/check-rename.mjs.

import { readFile, writeFile } from "node:fs/promises";
import { parse } from "@babel/parser";
import _traverse from "@babel/traverse";
import * as prettier from "prettier";

const traverse = _traverse.default ?? _traverse;

export function parseSource(code) {
  return parse(code, { sourceType: "module", plugins: ["jsx"], errorRecovery: false });
}

// Every binding in the file, each with the identifier nodes that name it (declaration, references and
// reassignments).
export function collectBindings(ast) {
  const bindings = [];
  const seen = new Set();
  traverse(ast, {
    Scopable(path) {
      for (const [name, binding] of Object.entries(path.scope.bindings)) {
        if (seen.has(binding)) continue;
        seen.add(binding);
        const ids = new Set([binding.identifier]);
        for (const ref of binding.referencePaths) ids.add(ref.node);
        for (const v of binding.constantViolations) {
          const own = v.getBindingIdentifiers(true)[name];
          for (const id of [].concat(own ?? [])) ids.add(id);
          if (v.isUpdateExpression() && v.node.argument.type === "Identifier") ids.add(v.node.argument);
        }
        bindings.push({ name, binding, ids: [...ids] });
      }
    },
  });
  bindings.sort((a, b) => a.binding.identifier.start - b.binding.identifier.start);
  return bindings;
}

function ownerName(path) {
  const fn = path.scope.getFunctionParent()?.path ?? path.scope.getProgramParent().path;
  if (fn.isProgram()) return "(module)";
  if (fn.node.id) return fn.node.id.name;
  const parent = fn.parentPath;
  if (parent.isVariableDeclarator() && parent.node.id.type === "Identifier") return parent.node.id.name;
  return `(fn@${fn.node.loc.start.line})`;
}

async function list(file, range) {
  const ast = parseSource(await readFile(file, "utf8"));
  const [from, to] = range ? range.split("-").map(Number) : [1, Infinity];
  for (const { name, binding, ids } of collectBindings(ast)) {
    const line = binding.identifier.loc.start.line;
    if (line < from || line > to) continue;
    console.log(`${line}:${name}\t${binding.kind}\t${ids.length - 1}\t${ownerName(binding.path)}`);
  }
}

// Names a new name must not take inside the binding's scope: bindings it would shadow or be shadowed by,
// and outer or global names used where it is visible.
function clash(binding, newName) {
  if (binding.scope.hasOwnBinding(newName)) return `already declared in the same scope`;
  for (const ref of binding.referencePaths) {
    const other = ref.scope.getBinding(newName);
    if (other && other !== binding) return `shadowed by ${newName} at line ${other.identifier.loc.start.line}`;
  }
  let hit = null;
  binding.scope.path.traverse({
    "ReferencedIdentifier|BindingIdentifier"(p) {
      if (hit || p.node.name !== newName) return;
      const other = p.scope.getBinding(newName);
      if (!other || !isInside(other.scope, binding.scope))
        hit = `captures ${newName} used at line ${p.node.loc.start.line}`;
    },
  });
  return hit;
}

function isInside(scope, outer) {
  for (let s = scope; s; s = s.parent) if (s === outer) return true;
  return false;
}

async function apply(file, mapFile) {
  const code = await readFile(file, "utf8");
  const map = JSON.parse(await readFile(mapFile, "utf8"));
  const ast = parseSource(code);
  const used = new Set();
  const edits = [];
  const errors = [];
  for (const { name, binding, ids } of collectBindings(ast)) {
    const key = `${binding.identifier.loc.start.line}:${name}`;
    const newName = map[key];
    if (newName === undefined) continue;
    used.add(key);
    if (!/^[A-Za-z_$][\w$]*$/.test(newName)) errors.push(`${key}: "${newName}" is not an identifier`);
    const problem = newName === name ? null : clash(binding, newName);
    if (problem) errors.push(`${key} -> ${newName}: ${problem}`);
    for (const id of ids) edits.push({ id, name, newName });
  }
  for (const key of Object.keys(map)) if (!used.has(key)) errors.push(`${key}: no such binding`);
  // Two bindings given the same new name: the inner one must not catch a reference to the outer one.
  const renamed = collectBindings(ast).filter(
    ({ name, binding }) => map[`${binding.identifier.loc.start.line}:${name}`],
  );
  for (const outer of renamed) {
    const newName = map[`${outer.binding.identifier.loc.start.line}:${outer.name}`];
    for (const inner of renamed) {
      if (inner === outer || map[`${inner.binding.identifier.loc.start.line}:${inner.name}`] !== newName) continue;
      if (inner.binding.scope === outer.binding.scope)
        errors.push(`${newName}: given to two bindings in the same scope`);
      else if (
        isInside(inner.binding.scope, outer.binding.scope) &&
        outer.binding.referencePaths.some((r) => isInside(r.scope, inner.binding.scope))
      )
        errors.push(
          `${newName}: the binding at line ${inner.binding.identifier.loc.start.line} would hide the one at line ${outer.binding.identifier.loc.start.line}`,
        );
    }
  }
  if (errors.length) {
    console.error(errors.join("\n"));
    process.exit(1);
  }

  // Shorthand properties and specifiers need the old name kept as the key or exported name.
  const parents = new Map();
  traverse(ast, {
    enter(p) {
      if (p.node.type === "Identifier" || p.node.type === "JSXIdentifier") parents.set(p.node, p);
    },
  });
  const text = edits.map(({ id, name, newName }) => {
    const p = parents.get(id);
    let prop = p?.parentPath;
    if (prop?.isAssignmentPattern() && prop.node.left === id) prop = prop.parentPath;
    if (prop?.isObjectProperty() && prop.node.shorthand && prop.node.key !== id)
      return { id, out: `${name}: ${newName}` };
    // { clusterId: s } -> { clusterId }, and { size: s = 4 } -> { size = 4 }
    if (prop?.isObjectProperty() && !prop.node.computed && prop.node.key !== id && prop.node.key.name === newName)
      return { id, out: newName, start: prop.node.key.start };
    if (
      p?.parentPath?.isExportSpecifier() &&
      p.parentPath.node.local === id &&
      p.parentPath.node.exported.start === id.start
    )
      return { id, out: `${newName} as ${name}`, end: p.parentPath.node.end };
    if (
      p?.parentPath?.isImportSpecifier() &&
      p.parentPath.node.local === id &&
      p.parentPath.node.imported.start === id.start
    )
      return { id, out: `${name} as ${newName}`, start: p.parentPath.node.start };
    return { id, out: newName };
  });
  const spans = new Map();
  for (const t of text) {
    const start = t.start ?? t.id.start;
    const end = t.end ?? t.id.end;
    spans.set(`${start}:${end}`, { start, end, out: t.out });
  }
  let result = code;
  for (const s of [...spans.values()].sort((a, b) => b.start - a.start)) {
    result = result.slice(0, s.start) + s.out + result.slice(s.end);
  }
  const options = (await prettier.resolveConfig(file)) ?? {};
  result = await prettier.format(result, { ...options, filepath: file });
  await writeFile(file, result);
  console.log(`${file}: renamed ${used.size} bindings, ${spans.size} identifiers`);
}

const args = process.argv.slice(2);
if (import.meta.url === `file://${process.argv[1]}`) {
  if (args[0] === "--list") await list(args[1], args[2]);
  else if (args.length === 2) await apply(args[0], args[1]);
  else {
    console.error("usage: node tools/rename.mjs --list <file> [from-to] | <file> <map.json>");
    process.exit(2);
  }
}
