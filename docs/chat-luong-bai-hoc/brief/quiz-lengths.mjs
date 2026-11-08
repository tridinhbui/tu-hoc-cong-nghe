// Read-only helper for pilot writers: print option-length facts for one lesson
// straight from its TypeScript SOURCE file (works for lib/lessons.ts too).
//   node <this> lib/lessons.ts ham-dong-goi-mot-viec
// Run from the repo root.
import { readFileSync } from "fs";
import { createRequire } from "module";
const ts = createRequire(process.cwd() + "/package.json")("typescript");

const [file, slug] = process.argv.slice(2);
const src = readFileSync(file, "utf8");
const sf = ts.createSourceFile(file, src, ts.ScriptTarget.Latest, true);

function lit(n) {
  while (ts.isAsExpression(n) || ts.isParenthesizedExpression(n) || ts.isSatisfiesExpression?.(n)) n = n.expression;
  if (ts.isStringLiteral(n) || ts.isNoSubstitutionTemplateLiteral(n)) return n.text;
  if (ts.isNumericLiteral(n)) return Number(n.text);
  if (ts.isPrefixUnaryExpression(n) && n.operator === ts.SyntaxKind.MinusToken) return -lit(n.operand);
  if (n.kind === ts.SyntaxKind.TrueKeyword) return true;
  if (n.kind === ts.SyntaxKind.FalseKeyword) return false;
  if (ts.isArrayLiteralExpression(n)) return n.elements.map(lit);
  if (ts.isObjectLiteralExpression(n)) {
    const o = {};
    for (const p of n.properties) if (ts.isPropertyAssignment(p)) o[p.name.text ?? p.name.getText(sf).replace(/["']/g, "")] = lit(p.initializer);
    return o;
  }
  if (ts.isBinaryExpression(n) && n.operatorToken.kind === ts.SyntaxKind.PlusToken) return lit(n.left) + lit(n.right);
  return `<<${ts.SyntaxKind[n.kind]}>>`;
}

let found = null;
sf.forEachChild(function visit(n) {
  if (found) return;
  if (ts.isObjectLiteralExpression(n)) {
    const s = n.properties.find((p) => ts.isPropertyAssignment(p) && (p.name.text ?? "").replace(/["']/g, "") === "slug");
    if (s && ts.isStringLiteral(s.initializer) && s.initializer.text === slug) { found = lit(n); return; }
  }
  n.forEachChild(visit);
});
if (!found) { console.error("slug not found in " + file); process.exit(1); }

function report(label, options, correct) {
  const L = options.map((o) => o.length);
  const max = Math.max(...L), min = Math.min(...L), mean = L.reduce((a, b) => a + b, 0) / L.length;
  const uniqMax = L.filter((x) => x === max).length === 1, uniqMin = L.filter((x) => x === min).length === 1;
  const pos = L[correct] === max && uniqMax ? "LONGEST" : L[correct] === min && uniqMin ? "SHORTEST" : "middle";
  const band = L.every((x) => Math.abs(x - mean) <= 0.2 * mean) ? "in ±20%" : "OUT of ±20%";
  console.log(`${label}: lengths ${L.join("/")} correct=${correct}(${L[correct]}) → ${pos}; ${band}`);
}
console.log(`${found.id} ${found.slug}  sections=${(found.sections || []).length}`);
report("opening", found.openingOptions, found.correctOption);
if (found.practicePrompt) report("practice", found.practicePrompt.options, found.practicePrompt.correct);
(found.quiz || []).forEach((q, i) => report(`quiz[${i}]`, q.options, q.correct));
const pos = (found.quiz || []).map((q) => {
  const L = q.options.map((o) => o.length); const max = Math.max(...L), min = Math.min(...L);
  return L[q.correct] === max && L.filter((x) => x === max).length === 1 ? "L" : L[q.correct] === min && L.filter((x) => x === min).length === 1 ? "S" : "M";
});
console.log(`quiz correct-position-by-length: ${pos.join(" ")}  (aim: ~1 L, ~1 S, rest M across a batch)`);
console.log("section types: " + (found.sections || []).map((b, i) => `${i}:${b.type}`).join(" "));
