// Kiểm và gộp hồ sơ audit Phase 1. Chỉ đọc; ghi bảng tổng hợp vào audit/_tong-hop/.
//   node docs/chat-luong-bai-hoc/brief/gop-audit.mjs            # toàn bộ đơn vị
//   node docs/chat-luong-bai-hoc/brief/gop-audit.mjs L012-1 …   # chỉ các đơn vị này
// Thoát 1 khi có bài thiếu hồ sơ, hồ sơ sai schema, hay tổng điểm tính sai.
import { readFileSync, writeFileSync, existsSync, mkdirSync } from "fs";

const DIR = "docs/chat-luong-bai-hoc/";
const A = DIR + "audit/";
const U = A + "_don-vi/";
const units = JSON.parse(readFileSync(DIR + "audit-don-vi-2026-11-30.json", "utf8")).units;
const want = process.argv.slice(2);
const sel = want.length ? units.filter((u) => want.includes(u.unit)) : units;

const W = { T1: 25, T2: 20, T3: 20, T4: 15, T5: 10, T6: 10 };
const MUC = ["Critical", "High", "Medium", "Low"];
const TIN = ["da-xac-minh", "nghi-ngo", "chua-kiem"];
const read = (p) => (existsSync(p) ? JSON.parse(readFileSync(p, "utf8")) : null);
const problems = [];
const rows = [];
const p0 = [];

for (const u of sel) {
  const pbA = read(U + u.unit + ".phan-bien-a.json") || [];
  const pbB = read(U + u.unit + ".phan-bien-b.json") || [];
  const ng = read(U + u.unit + ".nguon.json");
  const c2 = read(U + u.unit + ".cham-2.json") || [];
  for (const l of u.lessons) {
    let r;
    try { r = read(A + l.slug + ".json"); } catch (e) { problems.push(`${l.slug}: JSON hỏng (${e.message})`); continue; }
    if (!r) { problems.push(`${l.slug}: thiếu hồ sơ (${u.unit})`); continue; }
    if (r.slug !== l.slug) problems.push(`${l.slug}: slug trong hồ sơ là ${r.slug}`);
    if (r.doc_toan_van !== true) problems.push(`${l.slug}: doc_toan_van != true`);
    const sc = r.scores || {};
    let tot = 0;
    for (const k of Object.keys(W)) {
      if (!Number.isInteger(sc[k]) || sc[k] < 0 || sc[k] > 4) problems.push(`${l.slug}: ${k} không hợp lệ (${sc[k]})`);
      tot += ((sc[k] || 0) * W[k]) / 4;
    }
    const crit = (r.findings || []).some((f) => f.muc_do === "Critical");
    if (crit !== !!r.critical) problems.push(`${l.slug}: critical=${r.critical} nhưng findings ${crit ? "có" : "không có"} Critical`);
    const expect = crit ? Math.min(60, tot) : tot;
    if (Math.abs(expect - r.total) > 0.01) problems.push(`${l.slug}: total ${r.total} ≠ ${expect} tính từ scores`);
    for (const f of r.findings || []) {
      if (!MUC.includes(f.muc_do)) problems.push(`${l.slug}: muc_do lạ "${f.muc_do}"`);
      if (!TIN.includes(f.tin_cay)) problems.push(`${l.slug}: tin_cay lạ "${f.tin_cay}"`);
      if (!f.where || !f.quote) problems.push(`${l.slug}: finding thiếu where/quote`);
    }
    const verdicts = (f) => [pbA, pbB].map((pb) => pb.find((v) => v.slug === l.slug && v.where === f.where)?.verdict || "-");
    for (const f of (r.findings || []).filter((f) => f.muc_do === "Critical" || f.muc_do === "High")) {
      const [va, vb] = verdicts(f);
      const ket = va === "xac-nhan" && (vb === "xac-nhan" || vb === "-") ? "xac-nhan"
        : [va, vb].includes("bac-bo") && ![va, vb].includes("xac-nhan") ? "bac-bo"
        : va === "-" && vb === "-" ? "chua-phan-bien" : "tranh-chap";
      p0.push({ slug: l.slug, id: r.id, unit: u.unit, muc_do: f.muc_do, loai: f.loai, where: f.where, quote: f.quote, vi_sao: f.vi_sao, de_xuat: f.de_xuat, phan_bien_a: va, phan_bien_b: vb, ket_luan: ket });
    }
    for (const c of (ng?.claims || []).filter((c) => c.slug === l.slug && ["sai", "het-han"].includes(c.ket_luan) && ["Critical", "High"].includes(c.muc_do))) {
      if (p0.some((x) => x.slug === l.slug && x.where === c.where)) continue;
      const [va, vb] = verdicts(c);
      const ket = va === "xac-nhan" && (vb === "xac-nhan" || vb === "-") ? "xac-nhan"
        : [va, vb].includes("bac-bo") && ![va, vb].includes("xac-nhan") ? "bac-bo"
        : va === "-" && vb === "-" ? "chua-phan-bien" : "tranh-chap";
      p0.push({ slug: l.slug, id: r.id, unit: u.unit, muc_do: c.muc_do, loai: c.ket_luan === "het-han" ? "thoi-diem" : "nguon", where: c.where, quote: c.quote, vi_sao: c.ghi_chu, de_xuat: c.de_xuat, nguon: (c.nguon || []).map((s) => s.url).join(" "), phan_bien_a: va, phan_bien_b: vb, ket_luan: ket });
    }
    const second = c2.find((x) => x.slug === l.slug);
    rows.push({
      id: r.id, slug: l.slug, unit: u.unit, region: u.region, stage: u.stage, ...sc, total: r.total,
      critical: !!r.critical, total_2: second?.total ?? "", n_crit: (r.findings || []).filter((f) => f.muc_do === "Critical").length,
      n_high: (r.findings || []).filter((f) => f.muc_do === "High").length,
      chan_khoi: (r.findings || []).filter((f) => f.can_them_khoi_truoc_thuc_hanh).length,
      nguon_can_tra: (r.cau_can_tra_nguon || []).length, da_tra_nguon: ng ? "co" : "",
    });
  }
}

const WRITE = !want.length || process.env.GHI === "1";
if (WRITE) mkdirSync(A + "_tong-hop", { recursive: true });
const csv = (arr) => {
  if (!arr.length) return "";
  const keys = Object.keys(arr[0]);
  const esc = (v) => (/[",\n]/.test(String(v)) ? `"${String(v).replace(/"/g, '""')}"` : String(v));
  return [keys.join(","), ...arr.map((o) => keys.map((k) => esc(o[k] ?? "")).join(","))].join("\n") + "\n";
};
const tag = want.length ? "-" + want.join("_") : "";
if (WRITE) {
  writeFileSync(A + `_tong-hop/diem${tag}.csv`, csv(rows));
  writeFileSync(A + `_tong-hop/critical-high${tag}.json`, JSON.stringify(p0, null, 1));
}

const n = rows.length;
const mean = n ? rows.reduce((s, r) => s + r.total, 0) / n : 0;
const by = (k) => p0.filter((x) => x.ket_luan === k).length;
console.log(`${n}/${sel.flatMap((u) => u.lessons).length} bài có hồ sơ · mean ${mean.toFixed(1)} · ≥85: ${rows.filter((r) => r.total >= 85).length} · <70: ${rows.filter((r) => r.total < 70).length} · critical: ${rows.filter((r) => r.critical).length}`);
console.log(`Critical/High: ${p0.length} — xác nhận ${by("xac-nhan")} · bác bỏ ${by("bac-bo")} · tranh chấp ${by("tranh-chap")} · chưa phản biện ${by("chua-phan-bien")}`);
const pairs = rows.filter((r) => r.total_2 !== "");
if (pairs.length) console.log(`Chấm đôi: ${pairs.length} bài · lệch trung bình ${(pairs.reduce((s, r) => s + Math.abs(r.total - r.total_2), 0) / pairs.length).toFixed(1)} · lớn nhất ${Math.max(...pairs.map((r) => Math.abs(r.total - r.total_2)))}`);
if (problems.length) { console.log(`\n${problems.length} vấn đề hồ sơ:`); for (const p of problems.slice(0, 60)) console.log("  " + p); process.exit(1); }
