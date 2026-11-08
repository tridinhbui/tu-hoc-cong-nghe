# Báo cáo chất lượng bài học — baseline (Phase 1) và pilot (Phase 3)

> **Cập nhật 2026-11-08:** pilot 15 bài — **mục 8**; Phase 4 đợt 1 (47 bài,
> Chặng 33–41 chuyên sâu, 70,8 → 91,0, 45/47 đạt ≥ 85) — **mục 9**. Tóm tắt:
> 9 bài có điểm cả hai lần đi từ 65,4 lên 78,3; chiều sâu (T2) 2,11 → 3,56;
> 0 lỗi nghiêm trọng còn lại; 7/15 bài đạt ≥ 85. Rào cản lên 85 cho mọi bài là
> ràng buộc chỉ số khối thực hành (8.3), cần một quyết định kỹ thuật trước Phase 4.

> Đo ngày 2026-11-07 trên `main` tại `08789eee`, cây làm việc sạch. Mọi con số
> toàn kho đến từ `node scripts/lesson-quality-metrics.mjs` trên 1.513 tệp
> `lib/lessons-data`; điểm rubric đến từ việc **đọc toàn văn 50 bài** chọn ngẫu
> nhiên phân tầng (seed 20261107), chấm theo `CHUAN-CHAT-LUONG-BAI-HOC.md` mục 1.
> Hai loại số này khác nhau về bản chất — loại một là proxy đo được trên cả
> kho, loại hai là đánh giá của người đọc trên 3,3% kho — và báo cáo ghi rõ
> con số nào thuộc loại nào. Không có bài nào được sửa trong đợt đo này.

## 1. Kết luận một trang

| | |
|---|---|
| Bài học | **1.513** (personal 1.036 · professional 415 · bonus 62), 7.627 câu quiz, 628 khối mã chạy trong CI |
| Cổng hiện có | **Tất cả xanh**: `audit:lessons`, `audit:exercises` (628/628), khối tương tác 0 hỏng, 0 bài thiếu thực hành/hình |
| Điểm rubric trên mẫu 50 bài | **trung bình 76,6 / trung vị 76,9** · **9/50 đạt ≥ 85** · 11/50 dưới 70 · **3/50 có lỗi kỹ thuật nghiêm trọng** |
| Tiêu chí yếu nhất | **T2 Conceptual depth: 2,44/4** — 29/50 bài ở mức 2 ("cơ chế chỉ nêu, không giải thích") |
| Nguyên nhân cấu trúc | **75% bài có ≤ 1 khối `paragraph`**; trung vị 152 từ văn xuôi giải thích. Bài được lắp từ khối tương tác đúng loại nhưng không có đoạn nói *vì sao* |
| Vùng yếu nhất | Chặng 30–66 cá nhân (740 bài): mean 72,7, **0/12 đạt**; professional 10–32: mean 71,9, 0/6 đạt |
| Vùng khoẻ nhất | Lớp bài gốc id 1–300: mean 83,3, 3/9 đạt; builder 33–41: mean 81,0 |

Kho này **không** có vấn đề về quiz-cấu-trúc hay mã-không-chạy — hai năng lượng
đã bỏ vào đó (xem `AGENTS.md`) đã trả kết quả. Vấn đề là **phần dạy**: bài cho
người học *thấy* (bảng, sơ đồ, tình huống) mà không *giải thích*. Rubric phát
hiện điều này ở T2 và T4; không cổng nào hiện có nhìn thấy nó, vì không cổng nào
đọc văn xuôi.

Ngoại suy thận trọng: 3/50 bài có lỗi kỹ thuật nghiêm trọng (khoảng tin cậy
rộng ở cỡ mẫu này, 1–17%) nghĩa là **cả kho có thể còn vài chục bài như vậy mà
chưa ai đọc tới**. Chúng không tìm được bằng script — ba lỗi tìm thấy đều là
*số đúng về hình thức, sai về nội dung* (phép tính ghi ra một số khác với số
dán nhãn; phương án trả lời một câu hỏi khác; nhân quả đảo). Chỉ đọc mới thấy.

## 2. Kiểm kê

### 2.1 Kho và nguồn

| Hạng mục | Số lượng | Ở đâu |
|---|--:|---|
| Bài học sinh ra | 1.513 | `lib/lessons-data/*.json` (sinh từ nguồn, không sửa tay, không trong git) |
| Nguồn: kho gốc | 445 bài | `lib/lessons.ts` (83.403 dòng) |
| Nguồn: 740 bài AI-cho-người-đi-làm (Chặng 30–66) | 152 tệp | `lib/ai-work-lessons/s<stage>-<a-d>.ts` |
| Nguồn: các chủ đề rời | 54 tệp, 6–10 bài/tệp | `lib/*-lessons.ts` |
| Khối thực hành/hình thêm sau | 86 tệp | `lib/lesson-block-additions/*.ts`, **nối vào trước `closing`** |
| Chặng | 67 (personal) + 41 (professional) | `lib/track-stages.ts` |
| Bài không thuộc chặng nào | 59 | bonus, id 1003–1054 (case study, masterclass) |
| Trang viết tay ngoài hệ dữ liệu | 2 | `app/bai-hoc/cac-hang-uu-tien-tai-nguyen`, `nguon-luc-cho-mot-lan-ra-mat` |
| Bản dịch tiếng Anh | 72 bài (4,8%) | `lib/lessons-i18n/en/` — `sections` theo vị trí |
| Quiz cuối bài | 7.627 câu (5/bài, tối đa 8) | |
| Khối mã | `code` 177 (59 chạy được) · `exercise` 508 (python 317, javascript 191) | |
| Khối theo loại | heading 2.574 · paragraph 1.956 · callout 1.454 · scenario 1.320 · list 1.126 · flow 1.042 · comparison 1.027 · feynman 987 · aiLab 748 · exercise 508 · chart 333 · conceptTable 244 · code 177 · sim 134 · formula 30 · machine 6 | |

Hai điều về cấu trúc đáng ghi cho người sửa:

- **Vị trí khối thực hành là khoá CSDL** (`recordExercisePass(lessonId,
  blockIndex)`, `lib/exercise-passes.ts:17`). Chèn khối trước nó làm lượt qua đã
  lưu trỏ sai, không test nào đỏ. Vì khối thêm sau nối vào *trước `closing`*,
  mọi khối chèn vào thân bài gốc đều đẩy chúng. `scripts/check-section-shape.mjs`
  (mới) gác việc này bằng ảnh chụp.
- **Slug là URL cũ từ thời tài chính** ở một số bài đã đổi hết nội dung
  (`bac-thang-tien-gui` → "Tường lửa - mặc định là chặn"; `ir-khung-hoang-va-tin-xau`
  → DevRel). Không đổi slug — nó là khoá tiến độ và liên kết ngoài. Ghi để
  người sửa không tưởng đó là bài tài chính còn sót.

### 2.2 Proxy đo được trên cả kho

| Phép đo (`lesson-quality-metrics.mjs`) | Toàn kho | Ý nghĩa với rubric |
|---|--:|---|
| Văn xuôi giải thích, trung vị | 152 từ | T2 |
| Bài ≤ 1 khối `paragraph` | 1.131 (75%) | T2, T4 |
| Bài < 120 từ văn xuôi | 18% | T2 |
| Bài có ≥ 2 khối liệt kê liền nhau | 29% | T4, giọng văn |
| Bài có mục "sai lầm thường gặp" trong thân bài | 8% | T3 |
| Bài có khối `code` | 159 — trong đó mã cho thấy đầu ra: **10** | T3 |
| Bài có khối mã (`code`/`exercise`) mà quiz không hỏi gì về mã | 498 / 535 | T5 |
| Bài có ≥ 1 câu lặp gần nguyên văn giữa hai trường | 11% (332 trước khi siết ngưỡng) | giọng văn |
| Khối `code` không chạy được có lỗi cú pháp | 1 / 18 JS (là JSON dán nhãn `javascript`) | T1 |
| Bài có `exercise` mà `solution` không khớp hoặc `starter` qua sẵn | **0** / 628 | T1 — đã có cổng |

### 2.3 Theo vùng — proxy và điểm rubric cạnh nhau

Vùng gom theo id và chặng (đầy đủ từng chặng ở phụ lục A).

| Vùng | Bài | ≤1 paragraph | Văn xuôi (trung vị) | Có mã | Mẫu chấm | Mean rubric | ≥ 85 |
|---|--:|--:|--:|--:|--:|--:|--:|
| A. Cá nhân gốc, Chặng 1–10 (id 1–300) | 130 | 0–33% | 230–296 | 40–100% | 9 | **83,3** | 3 |
| B. Cá nhân Chặng 11–29 | 156 | 40–100% | 98–254 | 0–100% | 6 | 77,3 | 2 |
| C. Cá nhân Chặng 30–66, AI cho người đi làm (id 2000–2739) | 740 | 60–100% | 127–163 | 0–45% | 12 | **72,7** | **0** |
| C2. Vibecoding Chặng 67 | 10 | 100% | 141 | 100% | 2 | 80,6 | 1 |
| D. Professional Chặng 1–9 (id 41–200) | 180 | 20–100% | 143–193 | 50–73% | 8 | 74,8 | 1 |
| E. Professional Chặng 10–32 (id 1003–1500) | 205 | 14–100% | 112–186 | 20–100% | 6 | 71,9 | 0 |
| E2. Builder Chặng 33–41 (id 1900–1960) | 30 | 83–100% | **44–139** | 100% | 5 | 81,0 | 2 |
| F. Bonus | 62 | — | — | — | 2 | 73,1 | 0 |

Hai vùng cần đọc kỹ dòng của chúng:

- **E2** có văn xuôi *thấp nhất kho* (CI/CD trung vị 59 từ, Gỡ lỗi 44 từ) nhưng
  rubric lại khá (81), vì hai bài LLM security trong mẫu (1900, 1901) viết rất
  tốt. Ba bài Docker/LLMOps/CI trong mẫu nằm ở 68–80. Vùng này nhỏ, kỹ thuật,
  và là nơi "hình dạng khối" che khuyết điểm rõ nhất: `viet-pipeline-dau-tien`
  có 39 dòng YAML không chú thích và 30 từ giải thích.
- **C** là 49% kho. Rubric không đòi mã ở đây, nhưng T2 vẫn kẹt ở 2: bài nói
  *làm gì* (checklist) mà không nói *vì sao cách đó hoạt động* — ví dụ
  `dan-qua-dai-tro-ly-lan-lon-yeu-cau` dạy "bản dặn dài thì trợ lý bỏ sót"
  bằng ẩn dụ nhân viên mới, không một câu về cửa sổ ngữ cảnh hay vị trí chỉ thị
  ảnh hưởng tới mức được tuân theo.

## 3. Điểm rubric — 50 bài, phân bố theo tiêu chí

| Tiêu chí | Trọng số | Trung bình /4 | Phân bố 0·1·2·3·4 | Đọc thế nào |
|---|--:|--:|---|---|
| T1 Technical accuracy | 25 | **3,58** | 0·2·3·9·36 | Phần lớn đúng; 5 bài ≤ 2 là nơi có lỗi thật (mục 4) |
| T2 Conceptual depth | 20 | **2,44** | 0·0·29·20·1 | Điểm nghẽn. Chỉ **một** bài đạt 4 |
| T3 Practical application | 20 | 3,24 | 0·0·6·26·18 | Ổn; 6 bài 2 là bài kỹ thuật không có mã về đúng thứ nó dạy (CSS không có CSS, kiểm thử không có test) |
| T4 Pedagogical quality | 15 | 2,80 | 0·0·14·32·4 | Lặp cùng checklist qua feynman → list → flow → comparison; khái niệm xuất hiện lần đầu ở `closing` rồi bị hỏi trong quiz |
| T5 Exercises & assessments | 10 | 2,76 | 0·1·12·35·2 | Nhiễu tốt (công của AGENTS.md); **không bài nào có câu đọc mã**; 1 bài tập chép được |
| T6 Clarity & visualization | 10 | 3,36 | 0·0·3·26·21 | Tốt; vài bài dịch thuật ngữ thành từ Việt tự chế (mục 4, P2) |

Điểm toàn bộ 50 bài ở `docs/chat-luong-bai-hoc/rubric-baseline-2026-11-07.json` (sẽ chuyển vào repo cùng
đợt pilot để làm mốc trước/sau). Bốn người chấm độc lập, cùng bài hiệu chuẩn
(`bang-bam-hoat-dong-the-nao` ≈ 90); chưa chấm chéo cùng một bài giữa hai người,
nên **sai số giữa người chấm chưa đo** — pilot sẽ làm việc này (mục 6, bước 6).

## 4. Danh sách vấn đề theo mức ưu tiên

**P0 — sai, phải sửa trước khi làm gì khác.** Mọi lỗi dưới đây đã được xác
nhận lại bằng cách mở đúng tệp JSON sau khi người chấm báo.

| Bài | Lỗi | Bằng chứng | Sửa |
|---|---|---|---|
| `trung-binh-cua-cac-trung-binh-dung-hay-sai-khi-gop-bao-cao` (2633) | Hai phương án nhiễu ghi phép tính cho ra **số khác** số dán nhãn | `quiz[0].options[2]`: "380 nghìn, bằng (500 × 400 + 300 × 100) ÷ 500" → thực ra **460**; `practicePrompt.options[2]`: "320 nghìn, bằng (600 × 800 + 200 × 200) ÷ 1.000" → **520** | Đổi 380→460, 320→520 ở phương án và câu tương ứng trong `explanation`. Đáp án đúng (340, 280) không sai |
| `ghi-chu-ve-ban-de-tra-loi-dung-giong` (2248) | **Bốn phương án trả lời một câu hỏi khác** | `quiz[4]` hỏi "kiểm xem phần giới thiệu có hiệu quả bằng cách nào", phương án: "Bản tóm tắt gọn giữ điều đã chốt…", "Vì công cụ tự động xoá cuộc trò chuyện…"; `explanation` nói về "thử với việc thật / hỏi công cụ thích bản nào / 100 chữ / chờ công cụ tự sửa" | Viết lại bốn phương án theo câu hỏi và lời giải hiện có, tại nguồn `lib/ai-work-lessons/s42-*.ts` |
| `bon-chi-so-cach-doi-lam-viec` (172) | Nhân quả đảo trong đáp án được khoá | `quiz[0]` khoá "mỗi lần nhỏ nên tìm nguyên nhân nhanh và quay lại rẻ" là lý do *tỷ lệ hỏng* thấp — quay lại rẻ giảm *thời gian khôi phục*, không giảm tỷ lệ hỏng. Phương án nhiễu "thay đổi nhỏ ít khả năng chứa lỗi hơn" chính là điều `callout` của bài nói ("rủi ro nằm ở kích thước thay đổi") | Khoá sang phương án kích-thước-thay-đổi, viết lại `explanation` tách hai chỉ số; thêm tên gốc (change failure rate, time to restore, DORA) — `conceptTable.en` hiện ghi "velocity"/"stability" |
| `ham-dong-goi-mot-viec` (11) | **Bài tập qua được mà không làm bài tập** | `starter` in sai duy nhất ở `"Xin chao"`; sửa một dấu → khớp `expectedOutput` không cần viết `chao(ten)` | Đổi `expectedOutput` phụ thuộc vào hàm (ví dụ in thêm `chao("  an  ") == chao("AN")` hoặc gọi hàm trong vòng lặp qua danh sách) — AGENTS.md "Make the output depend on the work" |
| `go-loi-bang-log-va-ma-yeu-cau` (1943) | Khối JSON dán nhãn `javascript` | `node --check` lỗi; là khối `code` duy nhất trong 18 khối JS không chạy được bị lỗi cú pháp | `language: "json"` |
| `danh-sach-kiem-suc-khoe-nghe-nghiep` (384) | `practicePrompt` khoá ngược với luật chính bài dạy | Khoá "chọn cái làm một lần rồi có tác dụng mãi", gọi "nhắm vào rủi ro có nhiều dấu hiệu nhất" là sai; `exercise` và `flow` của chính bài dạy "chọn mục điểm thấp nhất" | Viết lại câu hỏi để hai luật không mâu thuẫn, hoặc khoá theo luật bài dạy |
| `on-tap-quy-loi-ich-tuong-lai-ve-hien-tai` (1047) | Trộn hai mô hình, cùng gọi là 0,33 | `formula` gọi r là "xác suất lời hứa hỏng trong một kỳ" nhưng dùng 1/(1+r)^n; đọc theo xác suất thì (1−0,15)^8 = 0,27; cùng 1/1,2^8 = 0,23 gọi là "một phần năm" ở chart và "gần một phần tư" ở scenario | Chọn một mô hình, nói rõ xấp xỉ, thống nhất con số |

**P1 — thiếu phần dạy, là việc chính của đợt nâng cấp.**

| # | Vấn đề | Phạm vi đo được | Sửa theo chuẩn mục |
|---|---|--:|---|
| P1-1 | Bài không có đoạn giải thích cơ chế (≤ 1 `paragraph`), cơ chế nằm trong `openingQuestion.explanation` dài 900 ký tự hoặc trong lời giải quiz thay vì thân bài | 1.131 bài; nặng nhất Chặng 30–66, prof 1–6, builder 38–41 | Chuẩn §2 bảng "How it works", §3 "làm giàu trong khối" |
| P1-2 | Khái niệm xuất hiện lần đầu ở `closing` rồi bị hỏi trong quiz (`may-ao` inlining; `cong-cu-giam-thiet-hai` vòng lặp retry; `nghe-giai-doan-giua` 3/5 câu; `dinh-gia-dich-vu-freelance` giá theo gói) | 5/50 mẫu | Đưa vào thân bài, `closing` chỉ chốt |
| P1-3 | Bài kỹ thuật không có mã về đúng thứ nó dạy: `cac-tang-kiem-thu` không có test, `mo-hinh-hop-le-vien-dem` không có CSS (`box-sizing` không được nhắc), `sql-nang-cao-join-va-window-function` (Khó) không có một câu SQL — window function không bao giờ hiện ra | 37 bài có từ khoá lập trình/SQL trong tiêu đề mà 0 khối mã | Chuẩn §4 |
| P1-4 | Mã không cho thấy đầu ra | 149/159 bài có `code` | §4.2: `# →` hoặc caption nêu đầu ra |
| P1-5 | Không bài nào trong mẫu có câu quiz đọc mã / dự đoán đầu ra / tìm lỗi | 498/535 bài có mã | §5.1 |
| P1-6 | Hai cách sắp thứ tự trong một bài (`chi-phi-va-cache-cho-llm`: diagram "cache trước, hạn mức sau" vs flow "hạn mức trước mọi việc"); lời–mã không khớp (`sap-xep-tron-va-sap-xep-nhanh` nói "tại chỗ", mã cấp ba mảng mới) | 2 tìm thấy | §4.9 |
| P1-7 | Quá đơn giản hoá không báo (`duong-gang`: thêm người "không đổi được gì"; `cong-cu-giam-thiet-hai`: timeout là tiền đề của cả bulkhead; `container-la-gi`: `ps aux` thấy tiến trình container chỉ đúng trên Linux host; `javascript-chay-o-dau`: phông chữ "tải từ tên miền khác bình thường" — @font-face bị CORS) | 5/50 mẫu, T1 = 3 | §1 T1 cột 4: "nói rõ giới hạn của mô hình đơn giản hoá" |

**P2 — giọng văn và nhất quán.**

| # | Vấn đề | Phạm vi |
|---|---|---|
| P2-1 | Lặp cùng checklist qua `feynman` → `list` → `flow` → `comparison` → `keyTakeaways`; `lead` chép nguyên `whyItMatters` | 29% bài có ≥ 2 khối liệt kê liền; 11% có câu lặp giữa trường |
| P2-2 | Thuật ngữ Anh phổ biến bị dịch thành từ Việt tự chế, không kèm từ gốc: "tiêm lệnh" (SQL injection), "ghim phiên bản" không nhắc lockfile, "gắn thẳng" (inlining), "chuyển kho mã" không nhắc `blame`, "biểu mẫu" không nhắc FormData | 6/50 mẫu; `image-nho-va-an-toan` là bài giữ đúng |
| P2-3 | Phương án nhiễu kéo dài cho đủ độ dài làm hỏng tiếng Việt: "phân tán quyền truy cập lực nên rốt cuộc", "ước tínhxác hơn", "theo dõibáo" | 3/50 mẫu, tất cả ở professional 10–32 |
| P2-4 | "mã hoá" dùng cho *encoding* (base64) đọc như mâu thuẫn với *encryption* | 1 |
| P2-5 | Khối YAML/Dockerfile dán `text` vì `CodeLanguage` chưa có `yaml`/`dockerfile` | builder 38–40 |

## 5. Những gì đã kiểm, và những gì chưa

| Đã kiểm | Cách |
|---|---|
| 628 khối mã chạy được: lời giải khớp đầu ra, mã khởi đầu không qua sẵn | `npm run audit:exercises` (exit 0) |
| 18 khối `code` JS không chạy được: cú pháp | `node --check` từng khối |
| 0 khối `code` Python không chạy được (tất cả Python đều `runnable`) | `compile()` |
| 50 bài: toàn văn, 6 tiêu chí, đối chiếu `correct` với lời giải, chạy lại mọi mã | 4 người chấm độc lập |
| 7 lỗi P0: mở lại tệp JSON, đọc nguyên văn | tay |

| Chưa kiểm | Vì sao / cần gì |
|---|---|
| 1.463 bài còn lại về T1 | Không có cách máy; cần đọc. Ước lượng từ mẫu: **vài chục bài có lỗi nghiêm trọng** |
| `bash`, `sql`, `html`, `css` trong khối `code` (≈ 100 khối) | Không có bộ chấm; `verify-exercises` không chạm tới |
| Hiển thị trên trình duyệt sau khi sửa | Pilot sẽ mở từng bài |
| Sai số giữa người chấm | Pilot: 3 bài chấm chéo |
| 380 câu `lib/level-exams.ts` | Ngoài phạm vi bài học; `audit-level-exam-length.mjs` chỉ in |
| 2 trang viết tay | Nội dung trong JSX, không đo bằng script này |

## 6. Đề xuất pilot — 15 bài

Chọn để **mỗi vùng và mỗi dạng lỗi có một đại diện**, và để mọi P0 đã tìm thấy
được sửa trong pilot. Cột "điểm" là rubric baseline khi có.

| # | Bài | Vùng · độ khó | Điểm | Vì sao chọn | Nguồn |
|---|---|---|--:|---|---|
| 1 | `viet-pipeline-dau-tien` (1931) | E2 CI/CD · TB | — | 30 từ văn xuôi, 39 dòng YAML không chú thích, 0 paragraph | `lib/cicd-lessons.ts` |
| 2 | `doc-thong-bao-loi-va-stack-trace` (1941) | E2 Gỡ lỗi · TB | — | 35 từ; bài nền của cả chặng | `lib/debugging-lessons.ts` |
| 3 | `go-loi-bang-log-va-ma-yeu-cau` (1943) | E2 Gỡ lỗi · TB | — | P0 nhãn JSON; 42 từ | `lib/debugging-lessons.ts` |
| 4 | `chi-phi-va-cache-cho-llm` (1912) | E2 LLMOps · TB | 71,3 | 0 paragraph; hai thứ tự mâu thuẫn; cơ chế nằm ở lời giải 900 ký tự | `lib/builder-llmops-lessons.ts` |
| 5 | `image-nho-va-an-toan` (1922) | E2 Docker · TB | 80,0 | 0 paragraph nhưng thuật ngữ đúng — bài "gần đạt" để đo chi phí nâng lên 85 | `lib/docker-lessons.ts` |
| 6 | `sql-nang-cao-join-va-window-function` (1496) | E · **Khó** · **đã dịch** | — | SQL nâng cao không có SQL; hai câu quiz gần trùng; thử luật bản dịch | `lib/data-tools-lessons.ts` + `lessons-i18n/en` |
| 7 | `may-ao-lam-gi-tu-ma-nguon-toi-lenh-may` (1471) | E · Khó | 58,8 | Thấp nhất vùng E; inlining dạy ở `closing`; không có JIT/deopt | `lib/runtime-internals-lessons.ts` |
| 8 | `bon-chi-so-cach-doi-lam-viec` (172) | D · TB | 56,3 | P0 nhân quả; thiếu tên DORA | `lib/lessons.ts` |
| 9 | `cac-tang-kiem-thu` (66) | D · TB | 68,8 | Bài kiểm thử không có test | `lib/lessons.ts` |
| 10 | `ham-dong-goi-mot-viec` (11) | A · TB | 90,0 | P0 bài tập chép được; bài đã tốt — đo "sửa nhỏ không phá" | `lib/lessons.ts` |
| 11 | `sap-xep-tron-va-sap-xep-nhanh` (254) | A · Khó | — | Lời–mã không khớp; mẫu để chốt chuẩn §4.9 | `lib/lessons.ts` |
| 12 | `danh-sach-kiem-suc-khoe-nghe-nghiep` (384) | B · Dễ | 61,3 | P0 practicePrompt ngược bài | `lib/occupational-health-lessons.ts` |
| 13 | `trung-binh-cua-cac-trung-binh-dung-hay-sai-khi-gop-bao-cao` (2633) | C · TB | 53,8 | P0 số học | `lib/ai-work-lessons/s61-c.ts` |
| 14 | `ghi-chu-ve-ban-de-tra-loi-dung-giong` (2248) | C · Dễ | 48,8 | P0 phương án lệch câu hỏi; thấp nhất mẫu | `lib/ai-work-lessons/s42-b.ts` |
| 15 | `dan-qua-dai-tro-ly-lan-lon-yeu-cau` (2363) | C · Dễ | — | 38 từ; đại diện 740 bài: ẩn dụ đúng, cơ chế vắng | `lib/ai-work-lessons/s48-a.ts` |

Phân bố: 5 builder, 2 prof-other, 2 prof-core, 2 cá nhân gốc, 1 cá nhân giữa,
3 AI-cho-người-đi-làm; 3 Khó, 9 TB, 3 Dễ; 7 P0 nằm trong 6 bài của pilot
(1047 không vào pilot — bonus, sửa riêng một dòng).

Quy trình cho pilot đúng như chuẩn §7, với ba điểm cụ thể:

1. `node scripts/check-section-shape.mjs --snapshot` **đã chạy** trên cây sạch;
   ảnh chụp ở `scripts/section-shape-snapshot.json`. Sau mỗi bài sửa: sinh lại
   dữ liệu, chạy `check-section-shape.mjs <slug>`.
2. Bài 6 là bài duy nhất đã dịch: sửa `lib/lessons-i18n/en/sql-nang-cao-join-va-window-function.json`
   cùng vị trí; `npm run audit:lessons:en` phải xanh.
3. Chấm lại 15 bài bằng người khác người sửa; **3 bài** (1931, 2363, 172) chấm
   bởi hai người để đo sai số giữa người chấm.

**Chi phí ước lượng**: một bài từ 55–70 lên ≥ 85 cần viết 150–300 từ văn xuôi
có nội dung, một đoạn mã có đầu ra, một câu quiz đọc mã, và kiểm lại mọi khẳng
định — tương đương một bài học viết lại một phần ba. Pilot 15 bài là mốc để đo
con số đó trước khi hứa gì về 1.513.

## 7. Phase 4 chia đợt thế nào (đợt 1 đã làm — mục 9)

Theo tệp nguồn, một người một tệp (AGENTS.md), ưu tiên theo điểm rubric vùng ×
số người học chạm tới:

| Đợt | Phạm vi | Bài | Lý do thứ tự |
|---|---|--:|---|
| 1 | Builder 33–41: `lib/{cicd,docker,debugging,builder-*}-lessons.ts` | 30 | Văn xuôi thấp nhất kho; kỹ thuật thuần; nhỏ nên đo được |
| 2 | Professional Chặng 1–6 trong `lib/lessons.ts` (id 41–200 phần ≤1 paragraph) | ≈ 120 | 82–100% ≤1 paragraph; lộ trình chuyên sâu bắt đầu ở đây |
| 3 | Cá nhân Chặng 11–29 | 156 | mean 77; nhiều bài gần ngưỡng |
| 4–11 | Chặng 30–66, 152 tệp, 20 bài/đợt | 740 | Lớn nhất, đồng dạng nhất — guideline từ pilot bài 13–15 áp thẳng; đo mỗi đợt bằng `lesson-quality-metrics.mjs <tệp>` |
| 12 | Cá nhân gốc 1–10 | 130 | Đã tốt nhất; chỉ sửa P1-4/P1-5 (đầu ra, câu đọc mã) |
| 13 | Bonus + 2 trang viết tay | 64 | Cuối |

Mỗi đợt kết thúc bằng: `lesson-quality-metrics.mjs` trước/sau, `check-section-shape`,
`check-lesson-batch`, rubric trên **mọi bài** của đợt bởi người không sửa (pilot cho
thấy mẫu 20% không đủ — mục 8), một lượt sửa hẹp, và người thứ ba xác nhận. **Không
tự nâng điểm sau khi viết lại** — điểm sau là của người chấm lại.

## 8. Kết quả pilot (Phase 3) — 2026-11-08

### 8.1 Đã làm gì

15 bài ở mục 6, chưa commit. Năm người viết song song, mỗi người giữ riêng tệp
nguồn của mình; brief ở chuẩn §3 và §5. Sau đó:

1. Sinh lại dữ liệu; **0/1.513 bài đổi vị trí khối thực hành** (`check-section-shape.mjs`
   so với ảnh chụp lấy trước khi sửa). Tiến độ đã lưu của người học không bị
   trỏ sai khối nào.
2. Bốn người chấm lại **không phải người viết, không được xem điểm cũ**; ba bài
   chấm hai lần để đo sai số giữa người chấm.
3. Lượt sửa hẹp cho đúng các lỗi người chấm lại tìm thấy.
4. Người thứ ba xác nhận từng lỗi: **31/31 đã sửa**; tìm thêm 5 lỗi nhỏ, đã sửa
   (một trong số đó là câu luyện tập SQL có phương án nhiễu cũng ra đúng số —
   câu hỏi giờ loại trừ rõ cách đó).

### 8.2 Điểm trước và sau

Điểm "sau" là của người chấm lại, **chấm trước lượt sửa hẹp**. Lượt sửa không
được chấm lại toàn bài, và báo cáo không nâng điểm theo nó — 31 lỗi đã sửa là
thông tin, không phải điểm.

| Bài | Trước | Sau | T1 T2 T3 T4 T5 T6 (sau) |
|---|--:|--:|---|
| `trung-binh-cua-cac-trung-binh-…` (2633) | 53,8 | **93,8** | 4 4 4 3 3 4 |
| `viet-pipeline-dau-tien` (1931) | — | 87,5 (người 2: 81,3) | 3 4 4 3 4 3 |
| `doc-thong-bao-loi-va-stack-trace` (1941) | — | 87,5 | 3 4 4 3 4 3 |
| `cac-tang-kiem-thu` (66) | 68,8 | 86,3 | 4 4 3 3 3 3 |
| `sap-xep-tron-va-sap-xep-nhanh` (254) | — | 86,3 | 3 4 3 4 4 3 |
| `go-loi-bang-log-va-ma-yeu-cau` (1943) | — | 85,0 | 3 4 4 3 3 3 |
| `image-nho-va-an-toan` (1922) | 80,0 | 85,0 | 3 4 4 3 3 3 |
| `may-ao-lam-gi-…` (1471) | 58,8 | 80,0 | 3 4 3 3 3 3 |
| `dan-qua-dai-tro-ly-lan-lon-yeu-cau` (2363) | — | 80,0 (người 2: 78,8) | 3 4 3 3 3 3 |
| `chi-phi-va-cache-cho-llm` (1912) | 71,3 | 78,8 | 2 4 4 3 3 3 |
| `sql-nang-cao-join-va-window-function` (1496) | — | 75,0 | 3 3 3 3 3 3 |
| `bon-chi-so-cach-doi-lam-viec` (172) | 56,3 | 72,5 (người 2: 66,3) | 3 3 3 3 3 2 |
| `ghi-chu-ve-ban-de-tra-loi-dung-giong` (2248) | 48,8 | 72,5 | 3 3 3 3 2 3 |
| `ham-dong-goi-mot-viec` (11) | 90,0 | **72,5** | 3 3 3 3 2 3 |
| `danh-sach-kiem-suc-khoe-nghe-nghiep` (384) | 61,3 | 63,8 | 2 3 3 3 2 2 |

| Tổng hợp | Trước | Sau |
|---|--:|--:|
| 9 bài có điểm cả hai lần — trung bình | 65,4 | **78,3** |
| … T2 Conceptual depth | 2,11 | **3,56** |
| … T1 / T3 / T4 / T5 | 2,67 / 3,00 / 2,56 / 2,33 | 3,00 / 3,33 / 3,00 / 2,67 |
| … T6 Clarity | 3,11 | **2,89** (giảm) |
| 15 bài — trung bình / đạt ≥ 85 | — | 80,4 / **7 bài** |
| Lỗi kỹ thuật nghiêm trọng | 3 trong 9 bài | **0** |
| Văn xuôi giải thích, trung vị (proxy) | 128 từ | 595 từ |
| Bài ≤ 1 đoạn giải thích (proxy) | 13/15 | 1/15 |
| Bài có câu quiz đọc mã (proxy) | 3/15 | 8/15 |

Đọc bảng này thế nào:

- **Điểm nghẽn đã đo ở Phase 1 được gỡ**: T2 từ 2,11 lên 3,56. Ba lỗi nghiêm
  trọng (2633, 2248, 172) đã sửa và không ai tìm thấy lỗi nghiêm trọng mới.
- **Mục tiêu ≥ 85 cho mọi bài chưa đạt**: 7/15. Pilot không chứng minh được
  rằng mọi bài lên được 85 trong ràng buộc hiện tại (8.3).
- **T6 giảm.** Bài dài gấp 4–5 lần, và vì không thêm được khối, phần thêm dồn vào
  `lead` và `paragraph` dày — ba bài builder không có heading nào. Người chấm trừ
  điểm đúng chỗ đó.
- **`ham-dong-goi-mot-viec` 90 → 72,5 không phải do bài xấu đi** nhiều như con số
  nói: hai lần chấm do hai người khác nhau, và sai số đo được giữa hai người là
  tới 6 điểm. Nhưng 17,5 điểm vượt sai số: người chấm sau bắt được hai thứ người
  trước bỏ qua (gợi ý 2 là cả lời giải; lời giải quiz nói sai về tốc độ hàm
  trong CPython). Cả hai đã sửa. Bài học: một điểm baseline đơn lẻ là một lần đọc,
  không phải sự thật về bài.
- **Sai số giữa người chấm: 1,3 – 6,3 điểm** trên ba bài chấm đôi. Ngưỡng 85 đọc
  với dung sai đó (chuẩn §6.1 mục 5).

### 8.3 Điều pilot cho thấy về kế hoạch Phase 4

1. **Ràng buộc chỉ số khối là trần của chất lượng.** Mọi khuyết điểm "không sửa
   được" mà người sửa báo cáo đều cùng một gốc: thêm heading, tách đoạn dày, thêm
   `flow` vào mạch chính hay callout "Bẫy" đều cần thêm khối trước khối thực hành.
   Đề xuất kỹ thuật, **chưa làm, cần bạn quyết**: cho mỗi khối thực hành một khoá
   ổn định (trường `key` sinh một lần từ `slug:type:chỉ-số-hiện-tại`), lưu
   `exercise_passes` và bằng chứng kỹ năng theo khoá, kèm migration chuyển dữ liệu
   cũ. Khi đó thân bài thêm/bớt khối tự do, và Phase 4 làm được bài 85+ thay vì
   bài 78.
2. **Viết lại sinh lỗi**: 31 lỗi trên 15 bài viết lại, phát hiện bởi người chấm
   lại, không phải bởi người viết hay bởi cổng nào. Quy trình mỗi đợt đã sửa
   theo (chuẩn §7): chấm lại mọi bài, sửa hẹp, người thứ ba xác nhận.
3. **Chi phí thật**: mỗi bài cần khoảng ba lượt đọc độc lập (viết, chấm, xác
   nhận) ngoài lượt viết. Với 1.513 bài, Phase 4 là việc nhiều tuần; thứ tự đợt
   ở mục 7 vẫn đúng, nhưng nên làm điểm 1 trước đợt 1.

### 8.4 Thay đổi ngoài nội dung bài (vì sao cần)

| Thay đổi | Vì sao |
|---|---|
| `components/QuizQuestionText.tsx` + gắn vào 5 nơi hiển thị câu hỏi | Câu hỏi là `<p>{q.question}</p>` ở mọi nơi: Python mất thụt lề. Mã trong câu hỏi giờ viết trong rào ```` ``` ```` và hiển thị thành khối mã. Câu không có rào hiển thị y như cũ |
| `lib/__tests__/quiz-question-code.test.tsx` | Đỏ khi một câu có xuống dòng mà thiếu rào; giữ hành vi tách của component |
| `scripts/lesson-quality-metrics.mjs`, `check-section-shape.mjs`, `section-shape-snapshot.json` | Thước đo phần dạy và cổng vị trí khối (mục 2) |
| 9 tệp `lib/lesson-block-additions/*.ts` (chỉ chữ trong khối có sẵn) | Khối thêm sau lặp lại đúng lỗi vừa sửa ở thân bài (nhân quả DORA, "chấn thương không đau", luật chọn mục) |

Kiểm trên trình duyệt: worktree tạm với D1 cục bộ và tài khoản `@example.test`
chỉ tồn tại trong tệp sqlite đó (đã xoá worktree). Cả 15 trang trả 200, không
lỗi; câu đọc mã hiển thị đúng thụt lề ở desktop và 375px; khối SQL cuộn ngang
bên trong, trang không tràn; bản tiếng Anh của bài SQL phục vụ đúng, không lẫn
tiếng Việt. **Chưa kiểm bằng mắt** 14 bài còn lại ở 375px và các nơi hiển thị
câu hỏi ngoài trang bài (`/kiem-tra`, thi vượt chặng, ôn câu sai) — chúng dùng
cùng component, có test, nhưng chưa ai mở.

### 8.5 Còn tồn tại

| Vấn đề | Ở đâu | Ghi chú |
|---|---|---|
| 8/15 bài pilot dưới 85 | 8.2 | Phần lớn cần thêm khối — 8.3 điểm 1 |
| Phông mã gộp `<=` thành `≤` | mọi khối mã trên site (JetBrains Mono, ligature bật) | Người mới không biết phải gõ gì. Một dòng CSS `font-variant-ligatures: none` cho `pre, code`; chưa đổi vì là thay đổi toàn site |
| Liên kết "Xem video bài giảng" tìm kiếm YouTube với "Tự học tài chính …" | `LessonPageLayout`, mọi bài | Sót từ thời tài chính |
| `runtime-internals-lessons.ts`: đáp án đúng dài nhất 40% (trần tệp 35%) | bài 1472–1474, ngoài pilot | Có từ trước (50% ở HEAD); audit toàn kho vẫn xanh |
| Tham chiếu vị trí bằng danh từ khác "phương án" ("cặp đầu") lọt cổng | `OPTION_POSITION_RE` | Mở rộng biểu thức thì ồn; để người đọc bắt |
| P0 bài 1047 (`on-tap-quy-loi-ich-…`) | mục 4 | Ngoài pilot, chưa sửa |
| Câu hỏi trong `lib/level-exams.ts` (380 câu) | — | Ngoài phạm vi bài học |

## 9. Phase 4, đợt 1 — Chặng 33–41 chuyên sâu (2026-11-08)

### 9.1 Phạm vi và quy trình

Chặng 33–41 có 54 bài (LLM API, RAG, agent, evals, bảo mật LLM, LLMOps,
Docker, CI/CD, gỡ lỗi). 5 bài đã làm ở pilot; 2 bài bảo mật (1900, 1901) đạt
92,5 từ baseline nên giữ nguyên. **47 bài** được làm, chưa commit.

1. **Baseline** trên bản gốc đã lưu: 4 người chấm, cả 47 bài (không lấy mẫu).
2. **Viết**: 9 người, mỗi người một tệp nguồn, theo brief v2 (bài học pilot:
   `lead` tối đa hai đoạn, đổi khối lặp ý thành `paragraph`/`heading`, rào mã
   trong câu hỏi, đọc lại từng câu chú thích so với mã, nhiễu không được đúng).
   Lỗi kỹ thuật baseline tìm thấy được **chuyển ngay cho người viết** trong lúc
   họ còn viết, thay vì để dành cho lượt sửa sau.
3. Chỉnh sửa tệp additions (khối thêm sau) do một người giữ, áp bằng script
   khẳng định mỗi chuỗi khớp đúng một lần: 9 tệp, khoảng 50 chỗ.
4. **Chấm lại** cả 47 bài bởi 5 người không viết, không xem điểm cũ; 5 bài
   chấm đôi.
5. **Sửa hẹp** 18 lỗi người chấm lại tìm thấy (3 người theo tệp).
6. **Xác nhận** bởi 2 người thứ ba: 18/18 đã sửa; 7 lỗi nhỏ mới, đã sửa.

### 9.2 Kết quả

| | Baseline | Sau viết lại (chấm lại) |
|---|--:|--:|
| Trung bình / trung vị | 70,8 / 71,3 | **91,0 / 93,8** |
| Đạt ≥ 85 | 1 / 47 | **45 / 47** |
| Thấp nhất | 47,5 | 82,5 |
| Lỗi nghiêm trọng | 1 | **0** |
| Lỗi kỹ thuật nhỏ | 53 | 18 → **0 sau sửa** (đã xác nhận) |
| T1 / T2 / T3 | 3,11 / 2,55 / 3,30 | 3,68 / 3,91 / 3,98 |
| T4 / T5 / T6 | 2,15 / 2,85 / 2,79 | **3,13** / 3,72 / **3,00** |
| Văn xuôi giải thích, trung vị (proxy) | 127 từ | 557 từ |
| Bài ≤ 1 đoạn giải thích (proxy) | 42 / 47 | 0 / 47 |
| Bài có câu quiz đọc mã (proxy) | 2 / 47 | 46 / 47 |
| Mã cho thấy đầu ra (proxy) | 7 / 44 | 24 / 44 |
| Khối mã chạy trong CI (toàn kho) | 631 | 637 |

Điểm "sau" là của người chấm lại, **trước lượt sửa hẹp**; 18 lỗi sửa sau đó
không được cộng thành điểm. Sai số giữa hai người chấm: 1,25–5 điểm trên 5 bài
chấm đôi. Hai bài dưới 85 (82,5): `chi-phi-va-do-tre-llm` và
`cache-va-song-song-trong-pipeline` — cả hai bị trừ vì lỗi kỹ thuật nhỏ đã sửa
ở bước 5, nên điểm thật có thể đã qua ngưỡng, nhưng chưa ai chấm lại.

### 9.3 Đợt 1 dạy thêm gì

- **Brief v2 có hiệu quả**: pilot 7/15 đạt, đợt 1 45/47. Khác biệt lớn nhất là
  biết trước những lỗi người viết hay mắc (dồn `lead`, chú thích sai lệch mã,
  nhiễu đúng một phần) và kiểm chúng ngay khi viết.
- **T4/T6 vẫn là trần** (3,13 và 3,00). Năm người chấm cùng nêu một khuyết điểm:
  ít tiêu đề, đoạn dày nhiều tiêu đề phụ in đậm. Đây đúng là ràng buộc chỉ số
  khối (8.3 điểm 1) — đợt 1 xác nhận nó là thứ duy nhất còn giữ bài ở dưới 95.
- **Ví dụ thực tế viết từ trí nhớ đều đúng** — hơn 60 trường hợp có tên (sự cố,
  CVE, bài báo, luật) được hai lớp người kiểm, không cái nào sai. Hai cái được
  sửa vì quá tay về con số (GSM1k "tới 13%"; ngày rollback GPT-4o).
- **Xác nhận bắt được điều chấm lại bỏ sót**: lựa chọn commit thay thế của
  `git bisect` không phụ thuộc giờ tạo commit như bài viết, mà theo khoảng cách
  rồi theo mã băm — người xác nhận dựng lại kho 10 lần để chứng minh.
- **Chi phí đo được**: khoảng **140 nghìn token mỗi bài** cho cả quy trình
  (baseline 0,9M · viết 2,6M · chấm lại 1,3M · sửa 1,0M · xác nhận 0,8M, cho
  47 bài). Bỏ baseline thì khoảng 120 nghìn. 1.449 bài còn lại ≈ 175–200 triệu
  token — tức nhiều phiên làm việc, mỗi phiên một hai đợt.

### 9.4 Tồn đọng của đợt 1

| Vấn đề | Ghi chú |
|---|---|
| Ít tiêu đề, đoạn dày | Cần thêm khối — 8.3 điểm 1 |
| `lib/vn-standards-tax-lessons.ts` vẫn coi Nghị định 13 là văn bản hiện hành | Ngoài đợt; Luật 91/2025/QH15 có hiệu lực từ 01/01/2026 |
| Tên bài 1945 đổi thành "Phân tích sau sự cố và kiểm thử hồi quy" | Tên phần chặng trong `lib/track-stages.ts` và từ điển vẫn ghi "viết lại sự cố" |
| `llm-nhin-tu-phia-api`: bài tập qua được bằng `slice(-6)` | Chấm theo đầu ra không ép được cấu trúc |
| 3 bài evals: đáp án đúng câu mở đầu là ngắn nhất (4/6 bài trong tệp) | Có từ trước; audit toàn kho vẫn xanh |
| `pipeline-du-lieu-cho-ai`, `du-an-bot-…`: `realWorldExample` vẫn là ví dụ minh hoạ | Người sửa không biết trường hợp thật nào đủ chắc để dẫn |

## Phụ lục A — từng chặng

`docs/chat-luong-bai-hoc/theo-chang-2026-11-07.csv` (107 chặng × 8 cột). Mười chặng mỏng nhất theo
văn xuôi trung vị, để chọn đợt:

| Track | Chặng | Bài | Văn xuôi | ≤1 para | Có mã |
|---|---|--:|--:|--:|--:|
| prof | 41 Gỡ lỗi có phương pháp | 6 | 44 | 100% | 100% |
| prof | 40 CI/CD | 6 | 59 | 100% | 100% |
| prof | 39 Docker | 6 | 87 | 100% | 100% |
| prof | 38 Pipeline dữ liệu & LLMOps | 6 | 88 | 100% | 100% |
| pers | 22 Marketing với AI | 6 | 98 | 100% | 17% |
| pers | 23 AI Agent | 4 | 107 | 100% | 75% |
| prof | 23 Kỹ năng nghề kỹ sư | 4 | 112 | 75% | 25% |
| prof | 16 Nghiên cứu & thiết kế | 9 | 118 | 78% | 67% |
| prof | 25 Tư duy phân tích dữ liệu | 6 | 120 | 100% | 50% |
| prof | 14 Xác thực, phân quyền | 11 | 124 | 82% | 36% |

## Phụ lục B — lệnh tái tạo

```
npm run audit:lessons && npm run audit:exercises         # cổng hiện có (xanh, 2026-11-07)
node scripts/lesson-quality-metrics.mjs --csv=bang.csv   # proxy toàn kho
node scripts/lesson-quality-metrics.mjs lib/cicd-lessons.ts
node scripts/check-section-shape.mjs --snapshot          # đã chạy; commit cùng pilot
```

Mẫu 50 bài: seed 20261107, phân tầng theo 8 vùng ở mục 2.3, hạn ngạch
9·6·12·2·8·6·5·2; danh sách ở `docs/chat-luong-bai-hoc/mau-50-bai.json`.
