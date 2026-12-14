# Kế hoạch audit toàn kho và nâng cấp toàn diện nội dung học

> Viết 2026-11-30 trên `main` tại `882ceba4`, cây sạch. Mọi con số ở đây là đo
> hôm nay, không chép từ báo cáo cũ. Kế hoạch này **nối tiếp** chương trình đã
> chạy ở `CHUAN-CHAT-LUONG-BAI-HOC.md` (chuẩn) và `BAO-CAO-CHAT-LUONG-BAI-HOC.md`
> (pilot + đợt 1–3), không thay thế chúng. Chỗ nào nói khác: `AGENTS.md` thắng
> về quiz, `CHUAN-…` thắng về phần dạy, tài liệu này thắng về **thứ tự và cách
> chạy**.
>
> Chạy bằng ultracode (workflow nhiều agent). Mục 11 là prompt dán vào.

## 0. Phạm vi — CHỈ NỘI DUNG

Được sửa (là nội dung):

| Loại | Ở đâu |
|---|---|
| Phần dạy, quiz, lời giải, câu mở đầu, câu luyện tập, bài tập | `lib/lessons.ts`, `lib/*-lessons.ts`, `lib/ai-work-lessons/*.ts`, `lib/lesson-block-additions/*.ts` (một người điều phối áp), `lib/lesson-quiz-overrides.js` (chỉ `quiz`) |
| Bản dịch bài | `lib/lessons-i18n/en/*.json` (theo vị trí) |
| Dữ liệu nội dung phụ thuộc bài | `lib/recall-schedule.ts` (thẻ ôn chép `keyTakeaways`), từ khoá `lib/widget-topics.ts` |
| Đề thi thăng cấp | `lib/level-exams.ts` (380 câu, có chấm điểm, chưa có cổng) |
| Hồ sơ audit, brief, script kiểm lô | `docs/chat-luong-bai-hoc/` |

**Không** sửa: component, route, `lib/` ngoài các tệp trên, schema, migration,
thuật toán xáo phương án lúc dựng, loại khối mới, `CodeLanguage`, CSS. Mọi
phát hiện thuộc loại tính năng được **ghi vào tồn đọng** (mục 10), không làm.

Hệ quả quan trọng nhất của ràng buộc này: **không gỡ được ràng buộc chỉ số khối
thực hành** (báo cáo §8.3 đề xuất khoá ổn định — đó là tính năng). Vì vậy mọi
lượt sửa vẫn chỉ được: làm giàu trong khối, thay 1-đổi-1, chèn sau khối thực
hành cuối (chuẩn §3). Trần thực tế của T4/T6 là ~3,3 — chấp nhận, không lách.

## 1. Hiện trạng đo được hôm nay

| | |
|---|--:|
| Bài trong `lib/lessons-data` | **1.513** (personal 1.036 · professional 415 · bonus 62) |
| Đã nâng cấp và chấm lại độc lập (pilot + đợt 1–3) | **148** |
| **Còn lại** | **1.365** |
| Bài có bản dịch tiếng Anh còn lại | 69 / 72 |
| Văn xuôi giải thích, trung vị | 158 từ (baseline 152) |
| Bài ≤ 1 `paragraph` | 66% (baseline 75%) |
| Bài có mã · có đầu ra · quiz có câu đọc mã | 239 · 101 · 164 |
| `correctOption = 0` (câu mở đầu) | **1.384 / 1.513** |
| `practicePrompt.correct = 0` | **1.424 / 1.513** |
| Cổng hiện có (`audit:lessons` vi/en, `audit:exercises`, test) | xanh ở `882ceba4` |

Còn lại theo vùng (vùng như báo cáo §2.3):

| Vùng | Tổng | Còn | Có bản EN | Mean rubric baseline (mẫu) |
|---|--:|--:|--:|--:|
| A. Cá nhân Chặng 1–10 | 138 | 136 | 11 | 83,3 |
| B. Cá nhân Chặng 11–29 | 148 | 147 | 0 | 77,3 |
| C. Cá nhân Chặng 30–66 (AI cho người đi làm) | 740 | 737 | 0 | **72,7** |
| C2. Vibecoding Chặng 67 | 10 | 10 | 10 | 80,6 |
| D. Nghề Chặng 5–9 (1–4 đã xong) | 190 | 105 | 0 | 74,8 |
| E. Nghề Chặng 10–32 | 171 | 169 | 28 | 71,9 |
| E2. Nghề Chặng 33+ | 54 | 2 | 0 | 81,0 |
| F. Bonus | 62 | 59 | 20 | 73,1 |

Đã tạo sẵn (Phase 0, mục 3):

- `docs/chat-luong-bai-hoc/ton-kho-2026-11-30.json` — 1.513 dòng: id, slug,
  track, chặng, vùng, **tệp nguồn**, đã nâng cấp chưa (kèm điểm sau), có bản EN.
- `docs/chat-luong-bai-hoc/lo-audit-2026-11-30.json` — **156 lô** (1–10 bài/lô)
  phủ đúng 1.365 bài còn lại, gom theo chặng; một tệp nguồn ngoài
  `lib/lessons.ts` không bao giờ bị chia qua hai lô (luật "một người một tệp").

## 2. Lấy gì từ cách làm tham khảo, bỏ gì

Bản tham khảo (audit kho tài chính) có bốn ý đúng, áp thẳng:

1. **Ba vòng: discovery → deep audit → adversarial review**, tổng hợp điểm chỉ
   sau vòng ba. Ở đây: Phase 0 → Phase 1 → Phase 1c.
2. **Mọi phát hiện có bằng chứng**: vị trí chính xác, trích nguyên văn, vì sao
   sai, nguồn chính thống, đề xuất sửa, **mức độ** (Critical/High/Medium/Low) và
   **độ tin cậy**. Phân biệt *đã xác minh / nghi ngờ / chưa kiểm*.
3. **Không bịa nguồn, không bịa kết quả**; bài nào không đọc được thì ghi là
   không đọc được, không lặng lẽ bỏ qua.
4. **Thử 2 lô trước** rồi mới chạy cả đợt, và **chỉ sửa nội dung**.

Bốn chỗ phải đổi cho repo này:

| Bản tham khảo | Ở đây | Vì sao |
|---|---|---|
| Nguồn: CFA, GARP, IFRS, FASB, SEC | Tài liệu chính thức của công nghệ: docs Python/Node/MDN/PostgreSQL/Git/Docker, RFC, OWASP, NIST, docs nhà cung cấp AI; **văn bản pháp luật VN** cho thuế, ngân hàng, lừa đảo, dữ liệu cá nhân | Kho này dạy công nghệ |
| Thang 100 điểm, 7 tiêu chí mới | **Giữ rubric T1–T6** của chuẩn §1 | 148 bài đã chấm bằng T1–T6; đổi thước giữa chừng làm mọi so sánh trước/sau vô nghĩa |
| "Độ tin cậy nguồn 20%" | Gộp vào **T1** như một yêu cầu bằng chứng, không thành trọng số | Bài không có trường trích dẫn, và thêm trường là tính năng. Bằng chứng nằm trong hồ sơ audit, không trong bài |
| 7 agent chuyên môn cho mỗi bài | **1 người audit/lô làm đủ 7 lăng kính**, cộng 3 lượt chuyên biệt chỉ nơi cần (mục 4.2) | 7 × 1.365 ≈ 9.500 agent cho phần lớn việc trùng nhau; pilot cho thấy một người đọc toàn văn bắt được phần lớn lỗi |

Bảy lăng kính của bản tham khảo ánh xạ thế này:

| Lăng kính | Chấm ở |
|---|---|
| Độ chính xác kỹ thuật | T1 |
| Xác minh nguồn & sự kiện | T1 + lượt "nguồn & thời điểm" (4.2) |
| Chất lượng sư phạm | T2, T4 |
| Kiến trúc chương trình | **Phase 2**, theo chặng chứ không theo bài |
| Tính ứng dụng thực tế | T3 |
| Biên tập, thuật ngữ | T6 + bảng thuật ngữ Phase 2 |
| Đánh giá, quiz | T5 + cổng độ dài sẵn có |

**Critical** = bất kỳ: khẳng định sai, mã sai/không chạy, đáp án khoá sai, lời
giải mâu thuẫn đáp án, bài tập qua được mà không làm, **nguồn hoặc API không tồn
tại**, thông tin pháp lý/giá/hạn mức đã hết hiệu lực. Bài có Critical bị chặn
trần 60 bất kể điểm khác (chuẩn §1).

## 3. Phase 0 — Chuẩn bị (một phiên, không song song)

| # | Việc | Trạng thái |
|---|---|---|
| 0.1 | Tồn kho + manifest 156 lô | **xong** (mục 1) |
| 0.2 | `node scripts/generate-lesson-data.mjs`, rồi `npm run audit:lessons && npm run audit:lessons:en && npm run audit:exercises && npx vitest run --testTimeout=30000` — ghi kết quả làm mốc | chưa |
| 0.3 | `node scripts/check-section-shape.mjs --snapshot` trên cây sạch | chưa |
| 0.4 | Brief v3 trong `docs/chat-luong-bai-hoc/brief/`: thêm `0-audit.md` (schema mục 4.3, mức độ, độ tin cậy, quy tắc nguồn), sửa `2-cham-lai.md` cùng schema | chưa |
| 0.5 | Script kiểm lô cho agent tự chạy, đọc **chỉ** `lib/lessons-data` + tệp nguồn của lô (không sinh lại dữ liệu): độ dài phương án vi/en cho đúng bài của lô (cả `quiz`, `practicePrompt`, `openingOptions`), cờ `lesson-quality-metrics`, `check-section-shape <slug…>`, xác thực JSON audit theo schema | chưa |
| 0.6 | Script áp bản vá cho `lib/lessons.ts`: người viết nộp JSON vá theo bài, script áp với kiểm id/slug/track/số khối/loại khối thực hành/số câu quiz (đợt 1–3 đã có trong scratchpad cũ, không có trong repo — dựng lại) | chưa |
| 0.7 | **Hiệu chuẩn**: 3 bài mốc (`bang-bam-hoat-dong-the-nao`, `kieu-du-lieu-co-ban`, `nhanh-va-gop-ma`) với điểm từng tiêu chí ghi sẵn; chấm lại 12 bài đợt 1–2 bằng brief đã sửa mốc để đo lệch tuyệt đối (báo cáo §10.3, §11.3 còn treo) | chưa |

## 4. Phase 1 — Audit toàn kho, chỉ đọc

1.365 bài, 156 lô. **Không sửa tệp nào.** Đầu ra là hồ sơ, mỗi lô một tệp
`docs/chat-luong-bai-hoc/audit/<lô>.json` — ghi xuống đĩa ngay khi xong để chạy
tiếp được nếu workflow dừng.

### 4.1 Người audit (một agent một lô)

Đọc **toàn văn** từng bài đã sinh (`lib/lessons-data/<slug>.json`) — không đọc
lướt, không suy từ tiêu đề. Với mỗi bài:

1. Chấm T1–T6 theo chuẩn §1, bám ba bài mốc.
2. **Chạy** mọi đoạn mã: python/js trong `code`, `exercise`, và mã trong rào
   ``` ``` ``` ở `question`; `bash`/`sql`/`html`/`css`/`json` chạy hoặc kiểm cú
   pháp bằng công cụ có sẵn trên máy (sqlite3, `node --check`, `python3 -c`),
   ghi rõ đoạn nào không chạy được và vì sao.
3. Đối chiếu từng `correct`/`correctOption` với `explanation` của chính câu đó
   và với thân bài (AGENTS.md luật 4).
4. Ghi mọi khẳng định **có thể kiểm chứng** mà mình không chắc, kèm câu hỏi cần
   tra — lượt 4.2 tra chúng.
5. Ghi mâu thuẫn với bài khác mà mình biết (luật 5) — Phase 2 tổng hợp.

### 4.2 Ba lượt chuyên biệt — chỉ nơi cần

| Lượt | Áp cho | Làm gì |
|---|---|---|
| **Nguồn & thời điểm** | Mọi khẳng định 4.1 bước 4; và toàn bộ bài thuộc chủ đề dễ hết hạn: thuế, ngân hàng, lừa đảo, crypto, thị trường công nghệ VN, giá/hạn mức/phiên bản công cụ AI, pháp luật dữ liệu (các tệp `vn-*`, `personal-banking`, `fraud-safety`, `crypto`, `income-growth`, `work-ai-*`) | WebSearch/WebFetch tới **nguồn chính thống**, ghi URL đã mở thật và câu trích ≤ 15 từ. Không tìm được nguồn thì ghi "chưa xác minh", không hạ thành "sai" |
| **Phản biện (adversarial)** | Mọi phát hiện Critical và High | Agent khác, không xem lập luận của người audit, chỉ nhận vị trí + nguyên văn + lời buộc; cố **bác bỏ**. Kết luận: `xác nhận` / `bác bỏ` / `chưa đủ bằng chứng`. Chỉ `xác nhận` mới vào danh sách sửa P0 |
| **Chấm đôi** | 10% số bài, chọn ngẫu nhiên có seed, cộng mọi bài điểm 80–90 | Người thứ hai chấm độc lập; báo sai số giữa người chấm (đợt trước 0–10 điểm) |

### 4.3 Schema một bài trong hồ sơ

```json
{
  "slug": "…", "id": 0, "lo": "L001", "doc_toan_van": true,
  "scores": {"T1":0,"T2":0,"T3":0,"T4":0,"T5":0,"T6":0}, "total": 0,
  "critical": false,
  "findings": [{
    "where": "quiz[2].options[1]", "quote": "nguyên văn",
    "loai": "ky-thuat|dap-an|ma|nguon|thoi-diem|su-pham|bien-tap|quiz",
    "vi_sao": "…", "nguon": "URL đã mở thật hoặc null", "de_xuat": "…",
    "muc_do": "Critical|High|Medium|Low",
    "tin_cay": "da-xac-minh|nghi-ngo|chua-kiem",
    "can_them_khoi_truoc_thuc_hanh": false
  }],
  "ma_da_chay": [{"where":"…","ket_qua":"khop|lech|khong-chay-duoc","ghi_chu":"…"}],
  "cau_can_tra_nguon": ["…"],
  "mau_thuan_bai_khac": [{"slug":"…","noi_dung":"…"}]
}
```

`can_them_khoi_truoc_thuc_hanh` đánh dấu khuyết điểm **không sửa được** trong
phạm vi chỉ-nội-dung — để báo cáo đếm riêng, không để người viết lách.

### 4.4 Audit ngoài `lib/lessons-data`

| Kho | Cách |
|---|---|
| `lib/level-exams.ts`, 380 câu, 14 cấp | Lô riêng: đáp án đúng, lời giải, độ dài phương án (`scripts/audit-level-exam-length.mjs` chỉ in) |
| 2 trang viết tay `app/bai-hoc/{cac-hang-uu-tien-tai-nguyen,nguon-luc-cho-mot-lan-ra-mat}` | Đọc JSX, chấm T1/T5; **chỉ ghi phát hiện** — sửa JSX là sửa mã ứng dụng, cần bạn duyệt riêng |
| 72 bản dịch EN | Cùng lô với bài Việt: đúng vị trí `options` so với `correct`, dấu thập phân, nội dung khớp bản Việt hiện tại |

## 5. Phase 2 — Kiến trúc chương trình (theo chặng, sau Phase 1)

Một agent mỗi nhóm 4–6 chặng, đọc **hồ sơ Phase 1 + tiêu đề, `whyItMatters`,
`keyTakeaways`, heading** của mọi bài trong nhóm (không đọc lại toàn văn):

1. **Tiền đề dạy sau khi dùng**: khái niệm bị hỏi/dùng ở bài N nhưng chỉ dạy ở
   bài > N, hoặc chỉ xuất hiện ở `closing`.
2. **Trùng lặp**: hai bài dạy cùng một cơ chế với cùng ví dụ (giữa track
   personal và professional là nơi nhiều nhất).
3. **Mâu thuẫn giữa bài** (AGENTS.md luật 5) — gom từ `mau_thuan_bai_khac`.
4. **Lỗ hổng**: chủ đề tiêu đề chặng hứa mà không bài nào dạy. **Chỉ ghi** —
   kế hoạch này không thêm bài (chuẩn §8).
5. **Bảng thuật ngữ**: thuật ngữ Anh giữ nguyên hay dịch, thống nhất toàn kho
   (P2-2 báo cáo); ra `docs/chat-luong-bai-hoc/thuat-ngu.md` để người viết Phase 4 dùng.

Thứ tự bài và `id` **không đổi** (khoá tiến độ). Phát hiện về thứ tự chỉ được
sửa bằng nội dung: thêm một câu dạy tiền đề vào bài đang dùng nó.

## 6. Phase 3 — Tổng hợp, phân loại, báo cáo audit

Một agent tổng hợp, ra `BAO-CAO-AUDIT-TOAN-KHO-2026-12.md` gồm đúng tám phần
của bản tham khảo:

A. Tóm tắt chất lượng toàn kho · B. Tồn kho + độ phủ (bài nào đọc toàn văn, bài
nào không và vì sao) · C. Bảng điểm từng bài (CSV) · D. Danh sách Critical đã
xác nhận, xếp hạng · E. Lỗ hổng, trùng lặp, mâu thuẫn · F. Audit nguồn và thời
điểm · G. Lộ trình sửa có ưu tiên · H. Bài chuẩn mẫu (gold standard) mỗi vùng.

Phân loại để sửa:

| Hạng | Điều kiện | Việc ở Phase 4 |
|---|---|---|
| **P0** | Critical đã qua phản biện | Sửa ngay, đợt riêng, trước mọi việc khác |
| **R — viết lại** | < 70, hoặc T2 ≤ 2 | Vòng đầy đủ: viết → chấm lại → sửa hẹp → xác nhận |
| **N — sửa hẹp** | 70–84 | Chỉ sửa đúng danh sách phát hiện, rồi xác nhận |
| **G — giữ** | ≥ 85, không Critical | Không đụng, trừ việc cơ học ở 7.3 |

**Điểm dừng 1 (bạn duyệt)**: đọc báo cáo, chốt danh sách P0 và số bài R/N trước
khi tốn token sửa.

## 7. Phase 4 — Nâng cấp

### 7.1 Đợt P0

Mỗi lỗi một sửa nhỏ, đúng chỗ. Luật: **sửa con số trong phương án, không dời
khoá sang phương án gần nhất** (AGENTS.md luật 4). Sửa cả bản EN nếu có. Người
thứ ba xác nhận từng lỗi.

### 7.2 Đợt R và N — quy trình chuẩn §7, với các ràng buộc đã trả giá để học

1. **Một người viết một tệp nguồn.** `lib/lessons.ts` (358 bài còn lại): viết
   **bản vá JSON theo bài** vào `docs/chat-luong-bai-hoc/vá/<lô>/<slug>.json`,
   một người điều phối áp bằng script 0.6 — không cho nhiều agent cùng sửa tệp
   83.000 dòng.
2. `lib/lesson-block-additions/*` dùng chung giữa bài: người viết **báo** chỉnh
   sửa, người điều phối áp bằng `apply_additions.py` (khớp đúng số lần).
3. Chuyển phát hiện Phase 1 cho người viết **ngay từ đầu** (đợt 1 làm vậy: lỗi
   sau viết giảm từ 31/15 bài xuống 18/47 bài).
4. Không chèn khối trước khối thực hành; `check-section-shape` phải xanh từng lô.
5. Bài có bản EN: sửa cùng vị trí trong `lib/lessons-i18n/en/<slug>.json`;
   `options` dựng đáp-án-đầu rồi **hoán vị về đúng `correct` bằng helper**, không
   bằng tay (19 tệp từng sai ở đây).
6. Độ dài phương án: mục tiêu ~¼ dài nhất, ~¼ ngắn nhất, còn lại ở giữa, cho
   **cả ba** trường `quiz`, `practicePrompt`, `openingOptions`. Sửa mẹo độ dài
   bằng cách **viết lại phương án nhiễu**, không cắt đáp án đúng.
7. Chấm lại bởi người **không viết**, mọi bài; bài 80–90 thêm người thứ hai.
8. Sửa hẹp → người thứ ba xác nhận. Không tự nâng điểm.
9. Sau mỗi đợt, người điều phối: sinh lại dữ liệu một lần, đồng bộ
   `lib/recall-schedule.ts` theo (slug, chỉ số) và từ khoá widget, chạy cổng
   toàn kho (mục 8). **Cổng toàn kho không bao giờ chạy song song.**

### 7.3 Việc nội dung cơ học, toàn kho (một agent, sau khi các đợt R/N xong)

| Việc | Phạm vi | Cách |
|---|---|---|
| **Đáp án câu mở đầu / câu luyện tập ở vị trí 0** | 1.384 + 1.424 bài | Đảo thứ tự phương án **trong dữ liệu nguồn** và cập nhật `correctOption`/`correct` cho khớp — là sửa dữ liệu, không đổi thuật toán dựng. Đồng thời hoán vị `openingOptions`/`practicePrompt.options` trong mọi bản EN. Phân bố đích ~¼ mỗi vị trí. Làm **sau** R/N để không xung đột với người viết |
| Câu đọc mã cho bài có mã mà quiz không hỏi về mã | phần còn lại sau R/N | Thay 1 câu định nghĩa bằng câu đọc mã, mã trong rào |
| Đề thi thăng cấp | 380 câu | Theo phát hiện 4.4 |

## 8. Phase 5 — Cổng cuối và báo cáo

```
node scripts/generate-lesson-data.mjs
npm run audit:lessons && npm run audit:lessons:en && npm run audit:exercises
node scripts/check-section-shape.mjs
node scripts/lesson-quality-metrics.mjs --csv=docs/chat-luong-bai-hoc/sau-toan-kho.csv
npx tsc --noEmit && npx vitest run --testTimeout=30000
```

Cộng: mở 20 bài ngẫu nhiên trên trình duyệt (desktop + 375px), như pilot §8.4.
Viết mục kết quả vào báo cáo Phase 3: điểm trước/sau theo vùng, số Critical còn
lại (đích 0), số bài ≥ 85, số khuyết điểm bị chặn bởi ràng buộc khối.

**Điểm dừng 2**: commit chỉ khi bạn yêu cầu (mỗi đợt một commit để dễ hoàn tác).

## 9. Thứ tự đợt sửa (Phase 4)

Theo điểm rubric vùng × số người học chạm tới, giữ thứ tự báo cáo §7 cho phần
còn lại:

1. P0 toàn kho
2. D — Nghề Chặng 5–9 (105 bài, `lib/lessons.ts`) — tiếp đúng chỗ đợt 3 dừng
3. E — Nghề Chặng 10–32 (169 bài, 28 có bản EN)
4. B — Cá nhân Chặng 11–29 (147 bài)
5. C — Cá nhân Chặng 30–66 (737 bài, 152 tệp nhỏ, đồng dạng) — chia 4 đợt
6. A — Cá nhân Chặng 1–10 (136 bài, đã tốt nhất — phần lớn sẽ là hạng N/G)
7. C2, E2, F — Vibecoding, 2 bài nghề còn lại, Bonus

Trong mỗi đợt, lô hạng R đi trước lô hạng N.

## 10. Ngoài phạm vi — ghi lại, không làm (là tính năng)

| Việc | Vì sao cần, ghi để sau |
|---|---|
| Khoá ổn định cho khối thực hành + migration | Gỡ trần T4/T6; báo cáo §8.3 |
| Xáo câu mở đầu/luyện tập lúc dựng | 7.3 sửa bằng dữ liệu; xáo lúc dựng bền hơn nhưng là mã |
| `yaml`/`dockerfile` trong `CodeLanguage` | P2-5 |
| Tắt ligature phông mã (`<=` thành `≤`) | báo cáo §8.5 |
| Liên kết "Xem video bài giảng" tìm "Tự học tài chính…" | báo cáo §8.5 |
| Sửa JSX 2 trang viết tay | 4.4 |
| Trường trích dẫn nguồn trong bài | mục 2 |

## 11. Chạy bằng ultracode

### 11.1 Chi phí ước lượng (đo từ đợt 3: ≈ 127 nghìn token/bài cho vòng đầy đủ)

| Phase | Ước lượng |
|---|--:|
| 1 — audit 1.365 bài (~30k/bài) + nguồn (~300 bài) + phản biện (~15% bài) + chấm đôi 10% | ≈ 55–65M |
| 2 + 3 — kiến trúc, tổng hợp | ≈ 3–5M |
| 4 — R (giả định ~40% = 550 bài × ~100k, vì baseline đã có) | ≈ 55M |
| 4 — N (~45% = 600 bài × ~35k) | ≈ 21M |
| 7.3 + 5 | ≈ 5M |
| **Tổng** | **≈ 140–150M token** |

Tỷ lệ R/N chỉ biết sau Phase 1 — đó là lý do điểm dừng 1.

**Đo thật ở lượt thử Phase 1 (2026-11-30, 4 đơn vị, 12 bài):** 14 agent,
1,76M token, 12 phút — khoảng **147 nghìn token mỗi bài**, gấp ~5 lần ước lượng
30k ở bảng trên (con số token gồm cả phần ngữ cảnh đọc lại mỗi lượt, và mỗi bài
có hai người phản biện khi có Critical/High). Phase 1 cho 1.365 bài vì thế ước
khoảng **190–200M token**, không phải 55–65M. Chất lượng lượt thử: 100/100 câu
trích đúng nguyên văn, phản biện bác 3/19 lời buộc, chấm đôi lệch 0,8 điểm.

### 11.2 Hình dạng workflow

- **Một workflow cho mỗi phase**, không một workflow cho cả chương trình: điểm
  dừng 1 nằm giữa, và mỗi phase cần đọc kết quả phase trước.
- Phase 1: `pipeline(lô → audit → [nguồn nếu cần] → phản biện cho Critical/High)`;
  chấm đôi chạy song song. Mỗi agent **ghi hồ sơ lô xuống đĩa** trước khi trả
  kết quả; script tổng hợp đọc từ đĩa, không từ bộ nhớ workflow.
- **Đọc manifest từ tệp** (`lo-audit-2026-11-30.json`) trong script, hoặc truyền
  `args` là mảng thật. Bản tham khảo chết ngay lần đầu vì `batches.reduce is not
  a function` — `args` bị truyền dưới dạng chuỗi JSON.
- **Chạy thử 2 lô trước** (đề xuất `L` của một chặng nghề trong `lib/lessons.ts`
  và một lô Chặng 30–66), đọc hồ sơ bằng mắt, sửa brief, rồi mới chạy 154 lô còn lại.
- Phase 4 sửa trong **worktree riêng mỗi đợt** (không mỗi lô — `lib/lessons.ts`
  đi qua bản vá nên không cần), symlink `node_modules`. Agent chỉ chạy script kiểm
  lô (0.5); chỉ người điều phối sinh lại dữ liệu và chạy cổng toàn kho.
- Lô 1 bài (chặng chỉ còn 1 bài) gộp lúc chạy với lô cùng vùng nếu khác tệp nguồn.

### 11.3 Prompt dán vào

```
ultracode — Thực hiện KE-HOACH-AUDIT-NANG-CAP-TOAN-DIEN.md, bắt đầu từ Phase 0
rồi Phase 1–3, DỪNG ở điểm dừng 1 (mục 6) để tôi duyệt báo cáo trước khi sửa.

Ràng buộc cứng:
- CHỈ nội dung (mục 0). Không sửa component, route, schema, thuật toán dựng.
  Phát hiện thuộc loại tính năng ghi vào mục 10.
- Phase 1–3 chỉ đọc: không sửa tệp bài nào.
- Mọi phát hiện có vị trí, nguyên văn, mức độ, độ tin cậy; nguồn là URL đã mở
  thật; không bịa nguồn hay kết quả; bài không đọc được thì ghi rõ.
- Mọi Critical/High qua một agent phản biện độc lập trước khi vào danh sách P0.
- Giữ rubric T1–T6 của CHUAN-CHAT-LUONG-BAI-HOC.md mục 1, ba bài mốc ở 0.7.
- Đọc manifest lô từ docs/chat-luong-bai-hoc/lo-audit-2026-11-30.json; chạy thử
  2 lô, kiểm hồ sơ, rồi mới chạy toàn bộ.
- Ghi hồ sơ từng lô xuống docs/chat-luong-bai-hoc/audit/ ngay khi xong.
- Không chạy generate-lesson-data / audit:lessons song song. Không commit.
```

Sau khi bạn duyệt báo cáo: một lệnh ultracode thứ hai cho Phase 4 theo thứ tự
mục 9, mỗi đợt dừng lại báo kết quả trước khi sang đợt sau.
