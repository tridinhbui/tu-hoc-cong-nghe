# Chuẩn chất lượng bài học — rubric, hình dạng bài, mã, quiz, giọng văn

> Viết ngày 2026-11-07 trên nhánh `main`, sau khi **đo** 1.513 bài trong
> `lib/lessons-data` (lệnh đo ở phụ lục). Đây là chuẩn nghiệm thu cho đợt nâng
> cấp chất lượng; nó bổ sung cho `AGENTS.md` (luật viết quiz) chứ không thay thế.
> Chỗ nào hai tài liệu nói khác nhau, `AGENTS.md` thắng về quiz, tài liệu này
> thắng về phần dạy.
>
> Kết quả đo baseline nằm ở `BAO-CAO-CHAT-LUONG-BAI-HOC.md`.

## 0. Vì sao cần chuẩn này — ba con số

Mọi cổng hiện có (`npm run audit:lessons`, `audit:exercises`, các test) đo
**cấu trúc và quiz**: số khối, số câu, độ dài phương án, mã chạy được. Chúng
đều xanh. Không cổng nào đo **phần dạy** — bài có giải thích cơ chế hay không.
Ba con số đo được hôm nay cho thấy khoảng trống ấy:

| Phép đo trên 1.513 bài | Kết quả |
|---|--:|
| Trung vị số từ văn xuôi giải thích (`lead` + `paragraph` + `callout`) | **152 từ** |
| Bài có **≤ 1 khối `paragraph`** | **1.131 (75%)** |
| Bài có khối mã (`code`/`exercise`) nhưng mã **không cho thấy đầu ra** | 149 / 159 |
| Bài có câu quiz kiểu *đọc mã / dự đoán đầu ra / tìm lỗi* | 37 / 1.513 |
| Bài có mục "sai lầm thường gặp" trong thân bài (ngoài `summary.commonMistake`) | 127 / 1.513 |
| Bài thuật toán nhắc tới độ phức tạp | 22 |

Một bài điển hình của đợt 2026 (id 1900+, 2000+) là: `lead` → một `conceptTable`
hoặc `feynman` → `exercise`/`aiLab` → `flow` → `scenario` → `closing`. Mọi khối
đều đúng loại, cổng tương tác xanh, và bài **không có đoạn nào nói cơ chế hoạt
động**. `viet-pipeline-dau-tien` (CI/CD bài 2) có 30 từ văn xuôi bên cạnh 39
dòng YAML không chú thích. Người học thấy *cái gì* mà không được giải thích *vì
sao*. Đây là khiếm khuyết chính của kho, và nó không lộ ra ở bất kỳ cổng nào.

Ngược lại, lớp bài gốc (id 1–300, Chặng 3–10 của lộ trình cá nhân) đạt chuẩn:
`sap-xep-tron-va-sap-xep-nhanh` và `bang-bam-hoat-dong-the-nao` có trực giác →
cơ chế → mã chạy được → bài tập thất bại trước khi thành công → tình huống →
chốt. Chuẩn dưới đây mô tả **cái những bài này đã làm**, không phải một lý
tưởng mới.

## 1. Rubric — sáu tiêu chí, thang 0–4, quy về 100

Điểm bài = Σ (trọng số × điểm tiêu chí / 4). Mục tiêu nghiệm thu: **≥ 85**.
Một bài có **bất kỳ lỗi kỹ thuật nghiêm trọng** (khẳng định sai, mã sai, đáp án
sai) thì không vượt 60 bất kể các tiêu chí khác — lỗi đó phải sửa trước.

| # | Tiêu chí | Trọng số | 0 | 2 | 4 |
|---|---|--:|---|---|---|
| T1 | **Technical accuracy** | 25 | Có khẳng định sai hoặc mã sai | Đúng nhưng có chỗ mơ hồ, quá đơn giản hoá không báo trước, hoặc nhãn ngôn ngữ/mã sai | Mọi khẳng định đúng và đủ điều kiện; mã chạy, đầu ra khớp; nói rõ giới hạn của mô hình đơn giản hoá |
| T2 | **Conceptual depth** | 20 | Chỉ định nghĩa và liệt kê | Có trực giác nhưng cơ chế chỉ nêu, không giải thích từng bước | Trực giác → cơ chế từng bước → *vì sao* kỹ thuật hoạt động, *khi nào* dùng, *giới hạn* ở đâu |
| T3 | **Practical application** | 20 | Không có ví dụ cụ thể | Có ví dụ nhưng rời khỏi mạch bài, hoặc mã không cho thấy đầu ra | Ví dụ thật trong phần mềm thật; mã có đầu ra; ứng dụng gắn với việc người học sẽ làm |
| T4 | **Pedagogical quality** | 15 | Thứ tự rời rạc, heading không nối nhau | Có mạch nhưng nhảy bậc, hoặc tiền đề chưa dạy xuất hiện | Heading tạo thành chuỗi lập luận; độ khó tăng dần; nối với bài trước/sau bằng nội dung chứ không chỉ bằng câu "bài sau nói về" |
| T5 | **Exercises & assessments** | 10 | Quiz chỉ hỏi định nghĩa; bài tập chép được | Quiz có áp dụng nhưng không có câu đọc mã/dự đoán/tìm lỗi khi bài có mã | Mỗi phương án nhiễu là một sai lầm thật (AGENTS.md luật 3); bài có mã thì có ≥ 1 câu đọc mã/dự đoán đầu ra/tìm lỗi; `exercise` thất bại-trước-thành-công và phụ thuộc vào việc hiểu |
| T6 | **Clarity & visualization** | 10 | Khó đọc; khối hình không phục vụ nội dung | Rõ nhưng hình minh hoạ chung chung | Câu ngắn, thuật ngữ Anh giữ nguyên khi phổ biến; `flow`/`chart`/`feynman` cho thấy đúng cơ chế bài dạy |

Hai điểm neo để chấm nhất quán:

- **T2 không phải độ dài.** Bài 2.189 ký tự `nhanh-va-gop-ma` giải thích đủ một
  cơ chế (khoảng cách tăng theo thời gian → vòng phản hồi) và đạt 3–4. Bài dài
  gấp đôi mà toàn liệt kê thì 1.
- **T1 chấm cả nhãn.** Một khối JSON gắn `language: "javascript"` là lỗi T1
  (tìm thấy ở `go-loi-bang-log-va-ma-yeu-cau`); YAML gắn `text` là chấp nhận
  được vì `CodeLanguage` chưa có `yaml` — ghi vào tồn đọng, không trừ điểm.

## 2. Hình dạng bài — ánh xạ sang khối có sẵn

Yêu cầu gốc nêu chín phần (objectives, intuition, core concepts, how it works,
code, applications, mistakes, exercises, takeaways). Kho đã có đủ khối cho cả
chín; **không cần loại khối mới**, và không ép bài nào vào đủ chín phần.

| Phần | Khối trong kho | Bắt buộc khi |
|---|---|---|
| Learning objectives + vì sao | `whyItMatters` (trên cùng) + `lead` | luôn |
| Intuition | `paragraph` đầu sau heading đầu, hoặc `feynman.intro` | luôn |
| Core concepts | `conceptTable`, `comparison`, `paragraph` | luôn |
| **How it works** | **≥ 2 `paragraph` nối nhau hoặc `flow` có `detail` giải thích từng bước** | bài dạy một cơ chế (phần lớn bài kỹ thuật) |
| Code examples | `code` có `caption` nói *vì sao*, `runnable` khi python/js | bài có cú pháp/lệnh/cấu hình |
| Practical applications | `realWorldExample`, `scenario`, `sim` | luôn (đã có) |
| Common mistakes | `callout` có `label` dạng "Sai lầm thường gặp" / "Bẫy" **trong thân bài** | bài có mã hoặc quy trình; `summary.commonMistake` một dòng chưa đủ |
| Exercises | `exercise` / `machine` / `sim` / `aiLab` | luôn (đã có, cổng `MAX_MISSING_PRACTICE`) |
| Key takeaways | `keyTakeaways` + `closing` | luôn (đã có) |

Ba luật hình dạng đo được:

1. **Không hai khối liệt kê liền nhau mà thiếu đoạn nối.** `list`, `conceptTable`,
   `comparison`, `closing` là khối liệt kê. Hai khối như vậy đứng cạnh nhau cần
   một `paragraph` ở giữa nói chúng liên hệ thế nào. (Hiện 3 bài vi phạm ở mức
   ba khối liền; mức hai khối phổ biến hơn và là mục tiêu của đợt này.)
2. **Heading là một mệnh đề, không phải nhãn.** "Cái bẫy thứ nhất: chuỗi nhìn như
   số" dẫn lập luận; "Khái niệm" thì không. Đọc riêng các heading của bài phải ra
   được dàn ý lập luận.
3. **Mỗi ý xuất hiện một lần.** `whyItMatters`, `lead`, `explanation` (câu mở
   đầu), `summary.keyIdea`, `closing` và `keyTakeaways` đứng ở sáu vị trí khác
   nhau của giao diện và được phép *nhắc lại* ý chính — nhưng không được là cùng
   một câu. 332 bài hiện có ít nhất một câu gần trùng (≥ 0,8) giữa hai trường.
   Khi sửa, viết lại câu ở vị trí sau sao cho nó **thêm** một góc nhìn.

## 3. Nâng cấp bài: sửa thế nào mà không phá dữ liệu người học

Đây là ràng buộc quan trọng nhất của đợt này và dễ quên nhất.

**Vị trí khối thực hành là khoá cơ sở dữ liệu.** `recordExercisePass(lesson,
blockIndex)` lưu lượt qua của `exercise | sim | aiLab | scenario | machine` theo
**chỉ số trong mảng `sections` đã gộp**, và bằng chứng kỹ năng cũng khoá
`lessonId:blockIndex` (AGENTS.md, mục "Interactive blocks", luật 6). Chèn một
`paragraph` **trước** một khối thực hành làm mọi lượt qua đã lưu trỏ sang khối
khác — không test nào đỏ.

Vì vậy, với bài **đã có người học** (toàn bộ kho hiện tại), chỉ ba thao tác được
phép trên `sections`:

| Thao tác | Dịch chuyển chỉ số? | Dùng khi |
|---|---|---|
| **Làm giàu trong khối**: viết dài hơn `paragraph.text`, `callout.text`, `code.caption`, `flow.steps[].detail`, `exercise.explanation`, `hints` | Không | Mặc định — phần lớn chiều sâu còn thiếu nằm ở đây |
| **Thay 1 đổi 1**: đổi một `list` thành `paragraph`, một `heading` nhãn thành heading mệnh đề, một `code` không chú thích thành `code` có chú thích | Không | Khi khối cũ là chỗ đứng đúng nhưng nội dung yếu |
| **Chèn SAU khối thực hành cuối cùng** | Không với khối đã lưu | Khi thật sự cần thêm khối (ví dụ `callout` sai lầm thường gặp trước `closing`) |

Chèn **trước** một khối thực hành chỉ được làm khi đồng thời viết migration cho
`lesson_block_passes`/bằng chứng kỹ năng — việc đó nằm ngoài phạm vi đợt này.
Script `scripts/check-section-shape.mjs` (phụ lục) so danh sách (loại, chỉ số)
của các khối thực hành với một **ảnh chụp** lấy trước khi sửa, và đỏ khi một
khối cũ đổi chỗ. `lib/lessons-data` không nằm trong git nên không so với HEAD
được; ảnh chụp `scripts/section-shape-snapshot.json` được commit cùng đợt đã
duyệt để làm mốc cho đợt sau.

**Bài đã dịch** (72 tệp trong `lib/lessons-i18n/en/`): `sections` của bản dịch
là **theo vị trí**. Đổi loại khối hay số khối ở bản Việt mà không sửa cùng chỗ ở
bản Anh làm toàn bộ thân bài tiếng Anh rơi về tiếng Việt. Làm giàu trong khối
thì bản Anh **không tự cập nhật** — phần mới chỉ hiện với người đọc tiếng Việt
cho tới khi tệp `en` được sửa cùng. `scripts/build-translation-index.mjs` bắt
lệch cấu trúc; nó không bắt lệch nội dung.

**Không đổi** `id`, `slug`, `track`, thứ tự bài, `correct`/`correctOption` (trừ
khi sửa lỗi có bằng chứng, xem AGENTS.md luật 4).

**Chỗ viết**: nội dung dạy sửa thẳng trong tệp nguồn (`lib/lessons.ts` hoặc
`lib/*-lessons.ts`, `lib/ai-work-lessons/*.ts`); quiz sửa qua
`lib/lesson-quiz-overrides.js` nếu bài đã có override, còn không thì sửa tại
nguồn. `lib/lessons-data/*.json` là **sinh ra**, không sửa tay.

### 3.1 Bài học từ pilot về ràng buộc này

Ràng buộc trên là nguyên nhân của khuyết điểm phổ biến nhất sau pilot. Không
thêm được khối trước khối thực hành, người viết dồn cả phần cơ chế vào **một
khối `lead` dài 4–5 đoạn** — và ba trong năm bài builder bị người chấm lại trừ
T4 vì "không có heading nào, mọi khái niệm nằm trong một lead". Cách làm đúng
trong giới hạn hiện tại, theo thứ tự ưu tiên:

1. **Thay 1 đổi 1 một khối lặp ý** (thường là `list` hay `comparison` chỉ nhắc
   lại `flow`/`feynman`) thành `paragraph` mang phần cơ chế. Đừng thay `heading`.
2. `lead` tối đa **hai đoạn**: trực giác và câu hỏi bài sẽ trả lời. Cơ chế nằm
   ở `paragraph`.
3. Trong một `paragraph` nhiều đoạn, mỗi đoạn mở bằng **cụm in đậm** nêu luận
   điểm (`**Vị trí.** …`) — đó là tiêu đề phụ đọc lướt được.
4. `feynman` và mọi khối thực hành trừ khối chính hiển thị trong mục gập "Học
   sâu hơn" (`lib/lesson-block-budget.ts`). Trực giác viết trong `feynman` là
   trực giác phần lớn người học không thấy.

Gỡ ràng buộc tận gốc là việc kiến trúc, không phải việc nội dung: cho mỗi khối
thực hành một khoá ổn định (ví dụ trường `key`) và lưu lượt qua theo khoá đó
thay cho chỉ số. Đề xuất ở `BAO-CAO-CHAT-LUONG-BAI-HOC.md` mục 8.

## 4. Chuẩn mã ví dụ

1. **Chạy được, và được chạy.** `python`/`javascript` đặt `runnable: true`;
   `npm run audit:exercises` chạy mọi `solution`. Mã khác (`bash`, `sql`,
   `html`, `css`, `json`) không có cổng chạy — người viết tự chạy và ghi đầu ra
   vào `caption`.
2. **Đầu ra nhìn thấy được.** Mã in ra thì chú thích `# → 251` cạnh dòng in,
   hoặc `caption` nêu đầu ra. Hiện 149/159 bài có mã không cho thấy đầu ra; người
   học phải *tin* bài viết thay vì *thấy*.
3. **`caption` nói vì sao, không tả lại mã.** "Cùng dấu +, hai kết quả khác hẳn
   nhau - và không dòng nào báo lỗi" (bài 3) là mẫu. "Ví dụ về chuyển kiểu" thì
   không.
4. **Trường hợp biên khi nó là bài học.** Chuỗi rỗng, số 0, danh sách một phần
   tử, `None` — nêu khi lỗi thật xảy ra ở đó; không liệt kê cho đủ.
5. **Độ phức tạp cho thuật toán và cấu trúc dữ liệu**, nêu cả thời gian và bộ
   nhớ, và nêu *vì sao* (bước nào lặp bao nhiêu lần). Không gắn O(n) vào bài
   không phải thuật toán.
6. **Nhãn ngôn ngữ đúng.** JSON là `json`, cấu hình YAML dùng `text` (ghi tồn
   đọng: thêm `yaml` vào `CodeLanguage` là việc riêng), shell là `bash`.
7. **Không API lỗi thời, không mẫu thiếu an toàn** — `eval`, nối chuỗi vào SQL,
   `innerHTML` với dữ liệu người dùng — trừ khi bài đang *dạy* vì sao chúng
   nguy hiểm, và khi đó phải nói rõ.
8. **Mã không dài hơn ý.** Một ví dụ 6 dòng cho thấy một cơ chế tốt hơn 40 dòng
   trông "chuyên sâu". `viet-pipeline-dau-tien` có 39 dòng YAML không chú thích:
   cắt còn phần dạy sự kiện–job–bước–`needs`, chú thích từng nhóm.
9. **Nhất quán giữa lời và mã.** `sap-xep-tron-va-sap-xep-nhanh` nói sắp xếp
   nhanh "sắp tại chỗ" rồi đưa cài đặt tạo ba mảng mới. Hoặc mã phân hoạch tại
   chỗ, hoặc `caption` nói "bản này dễ đọc, không tại chỗ; bản tại chỗ là lý do
   nó nhanh".

## 5. Chuẩn quiz và bài tập

Luật 1–6 trong `AGENTS.md` (độ dài phương án, nhiễu là sai lầm thật, không
nhiễu vô nghĩa, không mâu thuẫn bài khác) **vẫn là luật**; mọi bài sửa phải qua
`npm run audit:lessons` và `scripts/check-lesson-batch.mjs <tệp>`. Chuẩn này
thêm ba điều về *nội dung* câu hỏi:

1. **Bài có mã thì có ≥ 1 câu đọc mã.** Dạng: "Đoạn mã này in ra gì?", "Dòng nào
   gây lỗi?", "Sửa một chỗ nào để đúng?". Hiện 37/1.513 bài có câu như vậy;
   trong 535 bài có khối mã thì gần như không bài nào hỏi về chính đoạn mã đó.
   Phương án là đầu ra hoặc tên dòng — và vẫn phải theo luật độ dài.

   **Mã trong `question` phải nằm trong rào ba dấu huyền**:
   `"Đoạn mã này in ra gì?\n```\ndef f(x):\n    return x\n\nprint(f(1))\n```"`.
   `components/QuizQuestionText.tsx` hiển thị phần trong rào thành khối mã ở cả
   năm nơi có câu hỏi (trang bài, điểm giữa bài, `/kiem-tra`, thi vượt chặng,
   ôn câu sai). Ngoài rào, xuống dòng bị gộp — trước pilot mọi câu hỏi là
   `<p>{q.question}</p>` và Python mất thụt lề. Bản đầu của component đoán mã
   bằng dòng trống và cắt mất dòng `print` ở chính câu đầu tiên đem thử; vì vậy
   ranh giới là thứ tác giả viết ra. `lib/__tests__/quiz-question-code.test.tsx`
   đỏ khi một câu có xuống dòng mà không có đúng một cặp rào.
2. **Ưu tiên câu "vì sao" và "khi nào" hơn câu "là gì".** Một câu định nghĩa cho
   mỗi bài là đủ; bốn câu còn lại hỏi áp dụng, so sánh, hệ quả, chẩn đoán.
3. **`explanation` nói vì sao phương án sai là sai** khi điều đó không hiển
   nhiên — bài 254 làm mẫu: "ba lựa chọn còn lại đều mô tả đúng ưu điểm của sắp
   xếp trộn". Đây là chỗ dạy thêm, không phải chỗ lặp lại đáp án.

Bài tập `exercise`: giữ nguyên luật "mã khởi đầu chạy được nhưng sai" và "đầu ra
phụ thuộc vào việc hiểu" (AGENTS.md, mục Code blocks). Thêm: `explanation` của
bài tập (hiện sau khi qua) nói **vì sao** mã khởi đầu sai, không chỉ sai ở đâu.

## 6. Giọng văn — tiêu chí nghiệm thu bắt buộc

Mẫu đạt chuẩn trong kho: bài 3 (`kieu-du-lieu-co-ban`), 245, 254, 70. Đọc chúng
trước khi viết.

| Luật | Đạt | Không đạt |
|---|---|---|
| Trực giác trước, thuật ngữ sau | "Mọi cấu trúc khác đều đi TÌM … Bảng băm thì TÍNH" rồi mới "hệ số tải" | Mở bài bằng định nghĩa |
| Heading là mạch lập luận | "Xung đột là hàm của thời gian" → "Vòng luẩn quẩn" | "Khái niệm" → "Ví dụ" → "Lưu ý" |
| Không chuỗi liệt kê | `list` ba ý rồi `paragraph` nói hệ quả | `conceptTable` → `list` → `comparison` liền nhau |
| Không lặp ý | `closing` thêm góc nhìn: "mọi nhược điểm đều là hệ quả trực tiếp của điều đó" | `closing` chép lại `keyIdea` |
| Không câu chung chung | — | "Điều này rất quan trọng trong thực tế." |
| Vì sao / khi nào / giới hạn | "Cả hai cùng bậc, nhưng hằng số chênh nhau đủ để quyết định" | Chỉ nêu "nhanh hơn" |
| Thuật ngữ Anh phổ biến giữ nguyên | pull request, cache, index, pipeline, token | "yêu cầu kéo", "bộ đệm" đứng một mình không kèm từ gốc |
| Tiếng Việt tự nhiên | Câu 15–25 từ, chủ ngữ rõ | Câu dịch máy, "được thực hiện bởi" |

Một kiểm tra nhanh trước khi nộp: **đọc to `lead` + các `heading` + `closing`**.
Nếu nghe như một người đang giải thích cho đồng nghiệp, giọng đạt. Nếu nghe như
mục lục, chưa.

## 6.1 Năm thứ pilot cho thấy mà chuẩn bản đầu chưa nói

Đo trên 15 bài pilot, chấm lại bởi người không viết (chi tiết ở báo cáo mục 8):

1. **Viết lại sinh lỗi mới.** 15 bài viết lại mang theo 26 lỗi kỹ thuật nhỏ mà
   người chấm lại tìm thấy — khoảng 1,7 lỗi mỗi bài, dù người viết đã chạy mọi
   đoạn mã. Lỗi không nằm ở mã mà ở câu chữ xung quanh: chú thích tả một bước
   mã không có, sơ đồ nói "chỉ chép hai thứ" khi Dockerfile chép ba, lời giải
   gọi phương án bằng vị trí ("cặp đầu"). **Mỗi bài viết lại phải qua một lượt
   kiểm độc lập trước khi tính là xong.**
2. **Phương án nhiễu "đúng một phần"** là lỗi quiz phổ biến nhất sau viết lại.
   Người viết càng hiểu sâu càng dễ viết nhiễu có thật trong một bối cảnh khác
   ("Gọi hàm không nhanh hơn" — sai với CPython). Sau khi viết, đọc từng nhiễu
   và hỏi: một người hiểu bài có bảo vệ được câu này không?
3. **Lặp ý giữa các trường tăng khi bài dài ra.** Người viết thêm cơ chế vào
   thân bài rồi giữ nguyên `whyItMatters`, `summary`, `realWorldExample` cũ, nên
   cùng một câu xuất hiện tới sáu lần. Viết lại thân bài thì đọc lại cả sáu trường.
4. **Tham chiếu vị trí không chỉ dùng chữ "phương án".** "cặp đầu" lọt qua
   `OPTION_POSITION_RE`. Mở rộng biểu thức sang danh từ khác thì ồn (phần lớn
   "ý thứ tư" là liệt kê nội dung), nên đây là việc của người đọc, không của cổng.
5. **Điểm có nhiễu ±6.** Hai người chấm độc lập lệch nhau 1,25–6,25 điểm trên
   cùng bài. Một bài 80–90 điểm chưa nói chắc được là trên hay dưới ngưỡng 85;
   bài trong khoảng đó cần người chấm thứ hai trước khi kết luận.

## 7. Quy trình một đợt

1. **Chọn đợt** theo tệp nguồn (một người viết một tệp — AGENTS.md). Brief và
   công cụ cho từng vai ở `docs/chat-luong-bai-hoc/brief/`.
2. **Đo trước**: `node scripts/lesson-quality-metrics.mjs <tệp|slug…>` ghi số từ
   văn xuôi, số `paragraph`, chuỗi liệt kê, đầu ra của mã, câu đọc mã, câu trùng.
   Chấm rubric tay cho mỗi bài, ghi vào bảng đợt.
3. **Sửa** theo mục 3 (không dịch chuyển khối thực hành). Nếu có baseline,
   chuyển lỗi kỹ thuật của nó cho người viết **ngay khi họ còn viết** — đợt 1
   làm vậy và lượt chấm lại chỉ còn 18 lỗi nhỏ trên 47 bài (pilot: 31 trên 15).
4. **Đo sau**: cùng lệnh; `scripts/check-section-shape.mjs` phải xanh;
   `scripts/check-lesson-batch.mjs <tệp>` cho quiz của đợt.
5. **Cổng toàn kho một lần cuối** (không chạy song song):
   `npm run audit:lessons && npm run audit:exercises && npm run audit:lessons:en && npx vitest run`.
6. **Chấm lại rubric** bằng người *khác* người sửa — mọi bài của đợt, không chỉ
   một mẫu: pilot cho thấy viết lại sinh trung bình 1,7 lỗi mỗi bài (§6.1).
   Bài 80–90 điểm: thêm người chấm thứ hai.
7. **Một lượt sửa hẹp** cho đúng các lỗi kỹ thuật người chấm lại tìm thấy, rồi
   một người thứ ba xác nhận từng lỗi đã sửa — không chấm lại toàn bài, và
   không nâng điểm theo lượt sửa.
8. **Không commit, không push, không deploy** khi chưa được yêu cầu. Không đánh
   dấu bài "đạt" khi chưa chấm lại ở bước 6.

## 8. Những điều cố ý không làm

- **Không thêm loại khối hay thành phần UI mới.** Chín phần đều ánh xạ được.
  Khối `predict` (dự đoán đầu ra có khoá kết quả) là việc riêng đã ghi ở
  `CONTENT-EXPANSION-ROADMAP.md` P2-1.
- **Không ép mọi bài 740 bài Chặng 30–66 có mã.** Chúng dạy người đi làm dùng
  AI; rubric T3 cho chúng là "ví dụ thật trong công việc thật", không phải mã.
- **Không viết dài để đạt số từ.** Số từ là *proxy* để tìm bài hời hợt, không
  phải mục tiêu. Bài 2.189 ký tự có thể đạt 4/4 chiều sâu.
- **Không đổi `correct` để khớp lời giải** — sửa con số trong phương án
  (AGENTS.md luật 4).
- **Không thêm bài mới** trong đợt này.

## Phụ lục — lệnh đo

```
node scripts/lesson-quality-metrics.mjs                       # toàn kho: tóm tắt
node scripts/lesson-quality-metrics.mjs --csv=bang.csv        # … kèm bảng từng bài
node scripts/lesson-quality-metrics.mjs <slug>… | lib/x.ts    # một đợt, in cờ từng bài
node scripts/check-section-shape.mjs --snapshot               # chụp TRƯỚC khi sửa
node scripts/check-section-shape.mjs <slug>…                  # sau khi sinh lại dữ liệu: khối thực hành không đổi chỗ
```

Hai script này được thêm cùng tài liệu; chúng chỉ đọc `lib/lessons-data` (và
ảnh chụp), không sinh lại dữ liệu, nên chạy được song song từ nhiều phiên. Sinh
lại dữ liệu (`node scripts/generate-lesson-data.mjs`) vẫn chạy một lần, một nơi.
