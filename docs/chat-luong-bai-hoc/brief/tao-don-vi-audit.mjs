// Chia 156 lô của lo-audit-2026-11-30.json thành đơn vị audit ≤ 3 bài (một agent
// một đơn vị) và ghi audit-don-vi-2026-11-30.json. Chạy từ gốc repo:
//   node docs/chat-luong-bai-hoc/brief/tao-don-vi-audit.mjs
import { readFileSync, writeFileSync } from "fs";
const dir = "docs/chat-luong-bai-hoc/";
const m = JSON.parse(readFileSync(dir + "lo-audit-2026-11-30.json", "utf8"));
// Chủ đề dễ hết hạn: luật, thuế, ngân hàng, giá, phiên bản công cụ — luôn qua lượt nguồn.
const TIME_SENSITIVE = /lib\/(vn-|personal-banking|fraud-safety|crypto|income-growth|work-ai-|mobile-apps-vn|work-tech-map|ai-marketing)/;
const units = []; let k = 0;
for (const b of m.batches) {
  for (let i = 0; i < b.lessons.length; i += 3) {
    const ls = b.lessons.slice(i, i + 3);
    units.push({
      unit: `${b.id}-${i / 3 + 1}`, lo: b.id, region: b.region, track: b.track, stage: b.stage,
      nguon: ls.some((l) => TIME_SENSITIVE.test(l.source)),
      lessons: ls.map((l) => ({ ...l, cham2: k++ % 10 === 0 })),
    });
  }
}
writeFileSync(dir + "audit-don-vi-2026-11-30.json", JSON.stringify({ generated: "2026-11-30", count: units.length, units }, null, 1));
console.log(units.length, "đơn vị;", units.filter((u) => u.nguon).length, "qua lượt nguồn;",
  units.flatMap((u) => u.lessons).filter((l) => l.cham2).length, "bài chấm đôi theo mẫu");
