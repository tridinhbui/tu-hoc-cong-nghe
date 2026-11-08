// Gác vị trí khối thực hành khi sửa nội dung bài.
//
//   node scripts/check-section-shape.mjs --snapshot            # chụp cả kho vào scripts/section-shape-snapshot.json
//   node scripts/check-section-shape.mjs                       # so cả kho với ảnh chụp
//   node scripts/check-section-shape.mjs <slug> [<slug>…]      # so một đợt
//
// Vì sao có: recordExercisePass(lessonId, blockIndex) và bằng chứng kỹ năng
// (lib/practical-skill.ts) lưu lượt qua của exercise | sim | aiLab | scenario |
// machine theo CHỈ SỐ trong mảng `sections`. Chèn một `paragraph` trước một
// khối thực hành làm mọi lượt qua đã lưu của người học trỏ sang khối khác, và
// không test hay audit nào đỏ (AGENTS.md, "Interactive blocks", luật 6).
//
// lib/lessons-data không nằm trong git, nên không so với HEAD được; so với ảnh
// chụp. Quy trình: chụp trước khi sửa một đợt, sửa, sinh lại dữ liệu, chạy lại
// script. Ảnh chụp được commit cùng đợt đã được duyệt để lần sau có mốc.
//
// Đỏ (thoát 1) khi một bài có khối thực hành đổi chỉ số hoặc đổi loại, hoặc mất
// một khối thực hành đã có. Thêm khối thực hành SAU khối cuối cùng thì xanh.
// Bài mới (không có trong ảnh chụp) thì xanh và được in ra để biết.

import { readFileSync, readdirSync, writeFileSync, existsSync } from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const dataDir = path.join(root, "lib", "lessons-data");
const snapshotFile = path.join(__dirname, "section-shape-snapshot.json");

const PRACTICE = new Set(["exercise", "sim", "aiLab", "scenario", "machine"]);

function shapeOf(lesson) {
  return (lesson.sections || [])
    .map((b, i) => (PRACTICE.has(b.type) ? `${i}:${b.type}` : null))
    .filter(Boolean);
}

function readAll() {
  const out = {};
  for (const f of readdirSync(dataDir)) {
    if (!f.endsWith(".json") || f.startsWith("_")) continue;
    const d = JSON.parse(readFileSync(path.join(dataDir, f), "utf8"));
    out[d.slug] = shapeOf(d);
  }
  return out;
}

const argv = process.argv.slice(2);
if (!existsSync(dataDir)) {
  console.error("Chưa có lib/lessons-data - chạy `node scripts/generate-lesson-data.mjs` trước.");
  process.exit(2);
}

if (argv.includes("--snapshot")) {
  const shapes = readAll();
  writeFileSync(snapshotFile, JSON.stringify(shapes, null, 0) + "\n");
  console.log(`đã chụp ${Object.keys(shapes).length} bài vào ${path.relative(root, snapshotFile)}`);
  process.exit(0);
}

if (!existsSync(snapshotFile)) {
  console.error("Chưa có ảnh chụp - chạy `node scripts/check-section-shape.mjs --snapshot` TRƯỚC khi sửa.");
  process.exit(2);
}

const snapshot = JSON.parse(readFileSync(snapshotFile, "utf8"));
const current = readAll();
const slugs = argv.length ? argv : Object.keys(current);

let bad = 0, fresh = 0, checked = 0;
for (const slug of slugs) {
  const now = current[slug];
  if (!now) {
    console.error(`không có ${slug}.json`);
    bad++;
    continue;
  }
  const before = snapshot[slug];
  if (!before) {
    fresh++;
    console.log(`mới   ${slug}  (${now.length} khối thực hành, chưa có trong ảnh chụp)`);
    continue;
  }
  checked++;
  // Mọi khối cũ phải còn đúng chỉ số và loại; khối thêm ở cuối thì được.
  const ok = before.every((k, i) => now[i] === k);
  if (!ok) {
    bad++;
    console.log(`ĐỔI   ${slug}`);
    console.log(`      trước: ${before.join(" ") || "(không)"}`);
    console.log(`      sau:   ${now.join(" ") || "(không)"}`);
  }
}

console.log(`\n${checked} bài so với ảnh chụp · ${bad} bài đổi vị trí khối thực hành · ${fresh} bài mới`);
if (bad) {
  console.log("Chèn trước khối thực hành làm lượt qua đã lưu của người học trỏ sang khối khác. Làm giàu trong khối, thay 1 đổi 1, hoặc chèn sau khối thực hành cuối (CHUAN-CHAT-LUONG-BAI-HOC.md mục 3).");
}
process.exit(bad ? 1 : 0);
