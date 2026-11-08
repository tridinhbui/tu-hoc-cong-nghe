// Prints, per pilot slug, each merged section index with its origin file.
import { readFileSync } from "fs";
import { createRequire } from "module"; const ts = createRequire(process.cwd() + "/package.json")("typescript");
import path from "path";
const root = process.cwd();
const slugs = readFileSync(process.argv[2], "utf8").trim().split("\n");
const PRACTICE = new Set(["exercise", "sim", "aiLab", "scenario", "machine"]);
// count additions blocks per slug per file by parsing each additions file's object literal
const idx = readFileSync("lib/lesson-block-additions/index.ts", "utf8");
const order = [...idx.matchAll(/^\s+([pqrt]\d\d): [A-Z0-9]+_ADDITIONS,/gm)].map((m) => m[1]);
function addCounts(file) {
  const src = readFileSync(`lib/lesson-block-additions/${file}.ts`, "utf8");
  const sf = ts.createSourceFile(file, src, ts.ScriptTarget.Latest, true);
  const out = {};
  sf.forEachChild(function visit(n) {
    if (ts.isVariableDeclaration(n) && n.initializer && ts.isObjectLiteralExpression(n.initializer)) {
      for (const p of n.initializer.properties) {
        if (ts.isPropertyAssignment(p) && ts.isArrayLiteralExpression(p.initializer)) {
          const key = p.name.text ?? p.name.getText(sf).replace(/["']/g, "");
          out[key] = p.initializer.elements.length;
        }
      }
    }
    n.forEachChild(visit);
  });
  return out;
}
const counts = Object.fromEntries(order.map((f) => [f, addCounts(f)]));
for (const slug of slugs) {
  const d = JSON.parse(readFileSync(`lib/lessons-data/${slug}.json`, "utf8"));
  const secs = d.sections;
  const adds = order.filter((f) => counts[f][slug]).map((f) => [f, counts[f][slug]]);
  const addTotal = adds.reduce((a, [, n]) => a + n, 0);
  const hasClosing = secs[secs.length - 1].type === "closing";
  const bodyLen = secs.length - addTotal - (hasClosing ? 1 : 0);
  const origin = [];
  for (let i = 0; i < bodyLen; i++) origin.push("source");
  for (const [f, n] of adds) for (let k = 0; k < n; k++) origin.push(`additions/${f}`);
  if (hasClosing) origin.push("source(closing)");
  const lastPractice = Math.max(-1, ...secs.map((b, i) => (PRACTICE.has(b.type) ? i : -1)));
  console.log(`\n## ${slug}  (id ${d.id}, ${secs.length} blocks; last practice index ${lastPractice})`);
  secs.forEach((b, i) =>
    console.log(`  ${String(i).padStart(2)} ${b.type.padEnd(12)} ${PRACTICE.has(b.type) ? "PRACTICE " : "         "}${origin[i]}${i > lastPractice && b.type !== "closing" ? "  [after last practice]" : ""}`)
  );
}
