// Đo PHẦN DẠY của bài học - thứ mà audit-lesson-content.mjs không đo.
//
//   node scripts/lesson-quality-metrics.mjs                      # cả kho: tóm tắt + CSV
//   node scripts/lesson-quality-metrics.mjs <slug> [<slug>…]     # một đợt
//   node scripts/lesson-quality-metrics.mjs lib/cicd-lessons.ts  # mọi slug trong một tệp nguồn
//   node scripts/lesson-quality-metrics.mjs --csv=out.csv …      # ghi bảng từng bài
//
// Vì sao có: mọi cổng hiện hành đo cấu trúc và quiz (số khối, độ dài phương án,
// mã chạy được) và đều xanh, trong khi trung vị bài chỉ có 152 từ văn xuôi giải
// thích và 75% bài có không quá một khối `paragraph`. Script này in các proxy
// cho sáu tiêu chí ở CHUAN-CHAT-LUONG-BAI-HOC.md mục 1. Chúng là PROXY để tìm
// bài hời hợt, không phải mục tiêu: số từ cao không làm bài sâu hơn.
//
// Chỉ đọc lib/lessons-data (chạy `node scripts/generate-lesson-data.mjs` trước
// nếu vừa sửa nguồn). Không sinh lại dữ liệu, nên nhiều phiên chạy song song được.
// Luôn thoát 0: đây là thước đo, không phải cổng.

import { readFileSync, readdirSync, writeFileSync, existsSync } from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, "..");
const dataDir = path.join(root, "lib", "lessons-data");

const PRACTICE = new Set(["exercise", "sim", "aiLab", "scenario", "machine"]);
const VISUAL = new Set(["chart", "flow", "feynman"]);
const PROSE = new Set(["lead", "paragraph", "callout"]);
// Khối liệt kê: hai khối liền nhau mà không có paragraph nối là mục 2 luật 1.
const LISTY = new Set(["list", "conceptTable", "comparison", "closing"]);

const MISTAKE_RE = /(sai lầm|lỗi thường|nhầm|bẫy|cạm bẫy|hay gặp|thường gặp|common mistake)/i;
const COMPLEXITY_RE = /O\(|độ phức tạp|complexity/;
const OUTPUT_RE = /(kết quả|in ra|output|đầu ra|# →|\/\/ →|# =>|\/\/ =>|>>>)/;
const CODE_QUESTION_RE = /(đoạn mã|đoạn code|in ra gì|kết quả là|output|chạy đoạn|dòng nào|lỗi ở|bug|print\(|console\.log)/i;

const words = (s) => (s ? String(s).split(/\s+/).filter(Boolean).length : 0);

function sentences(s) {
  return String(s || "")
    .split(/(?<=[.!?])\s+/)
    .map((x) => x.trim().toLowerCase())
    .filter((x) => x.length > 25);
}

// Tỷ lệ bigram chung - đủ để bắt "cùng một câu viết lại" mà không kéo thư viện.
function similar(a, b) {
  const grams = (s) => {
    const w = s.split(/\s+/);
    const g = new Set();
    for (let i = 0; i < w.length - 1; i++) g.add(w[i] + " " + w[i + 1]);
    return g;
  };
  const A = grams(a), B = grams(b);
  if (!A.size || !B.size) return 0;
  let both = 0;
  for (const g of A) if (B.has(g)) both++;
  return (2 * both) / (A.size + B.size);
}

export function measureLesson(d) {
  const secs = d.sections || [];
  const types = secs.map((b) => b.type);
  const prose = secs.filter((b) => PROSE.has(b.type)).reduce((n, b) => n + words(b.text), 0);
  const listWords = secs.filter((b) => b.type === "list").reduce((n, b) => n + words(b.items.join(" ")), 0);

  let run = 0, maxListRun = 0;
  for (const t of types) {
    run = LISTY.has(t) ? run + 1 : 0;
    if (run > maxListRun) maxListRun = run;
  }

  const code = secs.filter((b) => b.type === "code");
  const exercises = secs.filter((b) => b.type === "exercise");
  const codeShowsOutput = code.some((b) => OUTPUT_RE.test((b.code || "") + " " + (b.caption || "")));
  const hasMistakeSection = secs.some(
    (b) => (b.type === "heading" || b.type === "callout") && MISTAKE_RE.test((b.label || "") + " " + (b.text || ""))
  );
  const hasComplexity = secs.some((b) => COMPLEXITY_RE.test(JSON.stringify(b)));

  const quiz = d.quiz || [];
  // Câu có rào mã (components/QuizQuestionText.tsx) là câu đọc mã theo định nghĩa;
  // biểu thức chỉ là lưới vét cho câu viết mã nội dòng.
  const codeQuestions = quiz.filter((q) => q.question.includes("```") || CODE_QUESTION_RE.test(q.question)).length;
  const quizExplMedian = quiz.length
    ? quiz.map((q) => (q.explanation || "").length).sort((a, b) => a - b)[quiz.length >> 1]
    : 0;

  // Câu gần trùng giữa các trường đứng ở vị trí khác nhau của giao diện (mục 2 luật 3).
  const fields = {
    whyItMatters: d.whyItMatters,
    explanation: d.explanation,
    keyIdea: d.summary?.keyIdea,
    lead: secs.find((b) => b.type === "lead")?.text,
    closing: (secs.find((b) => b.type === "closing")?.lines || []).join(" "),
    keyTakeaways: (d.keyTakeaways || []).join(" "),
  };
  const all = [];
  for (const [k, v] of Object.entries(fields)) for (const s of sentences(v)) all.push([k, s]);
  let repeated = 0;
  for (let i = 0; i < all.length; i++)
    for (let j = i + 1; j < all.length; j++)
      if (all[i][0] !== all[j][0] && similar(all[i][1], all[j][1]) >= 0.8) repeated++;

  // LessonSections tách `text` theo xuống dòng thành nhiều đoạn hiển thị, nên
  // một khối `paragraph` có thể là ba đoạn. Đếm đoạn hiển thị chứ không đếm
  // khối - nếu không, cách làm giàu bài mà không dịch chuyển khối thực hành
  // (CHUAN-CHAT-LUONG-BAI-HOC.md mục 3) sẽ không bao giờ hiện trên thước đo.
  const lines = (s) => String(s || "").split(/\n/).filter((x) => x.trim()).length;
  const paragraphs =
    secs.filter((b) => b.type === "paragraph").reduce((n, b) => n + lines(b.text), 0) +
    secs.filter((b) => b.type === "lead").reduce((n, b) => n + Math.max(0, lines(b.text) - 1), 0);

  return {
    id: d.id,
    slug: d.slug,
    track: d.resolvedTrack || d.track,
    difficulty: d.difficulty,
    blocks: secs.length,
    proseWords: prose,
    listWords,
    paragraphs,
    paragraphBlocks: types.filter((t) => t === "paragraph").length,
    headings: types.filter((t) => t === "heading").length,
    maxListRun,
    codeBlocks: code.length,
    exercises: exercises.length,
    codeShowsOutput: code.length ? codeShowsOutput : null,
    hasMistakeSection,
    hasComplexity,
    practice: types.filter((t) => PRACTICE.has(t)).length,
    visual: types.filter((t) => VISUAL.has(t)).length,
    quizCount: quiz.length,
    codeQuestions,
    quizExplMedian,
    repeatedSentences: repeated,
    types: types.join("|"),
  };
}

// Những dấu hiệu "hời hợt" đáng mở bài ra đọc. Không phải lỗi; là chỗ nên nhìn.
export function flags(m) {
  const f = [];
  if (m.paragraphs <= 1) f.push("≤1 paragraph");
  if (m.proseWords < 120) f.push(`văn xuôi ${m.proseWords} từ`);
  if (m.maxListRun >= 2) f.push(`${m.maxListRun} khối liệt kê liền`);
  if (m.codeBlocks && m.codeShowsOutput === false) f.push("mã không cho thấy đầu ra");
  if ((m.codeBlocks || m.exercises) && m.codeQuestions === 0) f.push("có mã, quiz không hỏi về mã");
  if (m.repeatedSentences) f.push(`${m.repeatedSentences} câu lặp giữa trường`);
  return f;
}

function slugsFromArgs(args) {
  const out = [];
  for (const a of args) {
    if (a.endsWith(".ts") || a.endsWith(".js")) {
      const src = readFileSync(path.resolve(root, a), "utf8");
      for (const m of src.matchAll(/["']?slug["']?\s*:\s*["']([^"']+)["']/g)) out.push(m[1]);
    } else out.push(a);
  }
  return out;
}

function main() {
  const argv = process.argv.slice(2);
  const csvArg = argv.find((a) => a.startsWith("--csv="));
  const args = argv.filter((a) => !a.startsWith("--"));
  if (!existsSync(dataDir)) {
    console.error("Chưa có lib/lessons-data - chạy `node scripts/generate-lesson-data.mjs` trước.");
    process.exit(2);
  }
  const slugs = args.length
    ? slugsFromArgs(args)
    : readdirSync(dataDir).filter((f) => f.endsWith(".json") && !f.startsWith("_")).map((f) => f.slice(0, -5));

  const rows = [];
  for (const slug of slugs) {
    const file = path.join(dataDir, `${slug}.json`);
    if (!existsSync(file)) {
      console.error(`bỏ qua: không có ${slug}.json`);
      continue;
    }
    rows.push(measureLesson(JSON.parse(readFileSync(file, "utf8"))));
  }
  if (!rows.length) return;

  const n = rows.length;
  const med = (k) => {
    const v = rows.map((r) => r[k]).filter((x) => typeof x === "number").sort((a, b) => a - b);
    return v.length ? v[v.length >> 1] : 0;
  };
  const pct = (pred) => `${Math.round((100 * rows.filter(pred).length) / n)}%`;
  const withCode = rows.filter((r) => r.codeBlocks > 0);

  console.log(`${n} bài`);
  console.log(`  văn xuôi giải thích (trung vị): ${med("proseWords")} từ   ·   paragraph (trung vị): ${med("paragraphs")}`);
  console.log(`  ≤1 paragraph: ${pct((r) => r.paragraphs <= 1)}   ·   <120 từ văn xuôi: ${pct((r) => r.proseWords < 120)}`);
  console.log(`  ≥2 khối liệt kê liền nhau: ${pct((r) => r.maxListRun >= 2)}`);
  console.log(`  có mục sai lầm thường gặp trong thân bài: ${pct((r) => r.hasMistakeSection)}`);
  console.log(
    `  bài có khối mã: ${withCode.length}  ·  trong đó mã cho thấy đầu ra: ${withCode.filter((r) => r.codeShowsOutput).length}` +
      `  ·  quiz có câu đọc mã: ${rows.filter((r) => r.codeQuestions > 0).length}`
  );
  console.log(`  câu lặp giữa các trường: ${pct((r) => r.repeatedSentences > 0)} bài có ≥1`);

  if (args.length) {
    console.log("");
    for (const r of rows) {
      const f = flags(r);
      console.log(`${String(r.id).padStart(5)} ${r.slug}`);
      console.log(`       ${r.proseWords} từ · ${r.paragraphs} paragraph · ${r.codeBlocks} code · ${r.exercises} exercise · quiz ${r.quizCount}${f.length ? "\n       → " + f.join("; ") : ""}`);
    }
  }

  if (csvArg) {
    const out = path.resolve(csvArg.slice("--csv=".length));
    const cols = Object.keys(rows[0]);
    const esc = (v) => (v == null ? "" : /[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v));
    writeFileSync(out, [cols.join(","), ...rows.map((r) => cols.map((c) => esc(r[c])).join(","))].join("\n") + "\n");
    console.log(`\nđã ghi ${out}`);
  }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) main();
