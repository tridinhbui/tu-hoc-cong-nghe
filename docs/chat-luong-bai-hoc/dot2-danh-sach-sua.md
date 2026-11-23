## kieu-du-lieu-la-gi
### Technical errors (fix ALL)
- where: sections[conceptTable] Số nguyên
  quote: Phạm vi hữu hạn, nên cộng vượt giới hạn thì giá trị quay vòng
  why wrong: Stated as universal; Python int (used in this lesson's own exercise) is unbounded, and signed overflow in C is undefined behaviour, not guaranteed wraparound.
  suggested fix: "Ở nhiều ngôn ngữ (C, Java) phạm vi hữu hạn và cộng vượt giới hạn có thể quay vòng; int của Python thì không giới hạn - bài sau nói kỹ."
### Defects (fix only the cheap ones listed in the brief)
- [T4] Two list-type blocks separated only by a heading, no bridging paragraph (shape rule 1). — evidence: conceptTable "Bốn kiểu nền tảng..." → heading → comparison
- [T6] Only visual block renders in the collapsed 'Học sâu hơn'; main body has no flow/chart. — evidence: feynman "Cùng một dãy bit, ba lời khai kiểu, ba kết quả"
- [T5] Two definition questions; exercise is a one-step int() conversion plus int(…,2)/chr(). — evidence: Q1 "Kiểu dữ liệu của một giá trị quyết định điều gì?"; Q3 "Ngôn ngữ kiểu tĩnh khác kiểu động ở điểm nào?"
- [voice] Same points repeated across fields rather than adding a new angle. — evidence: application "Number(\"\") của JavaScript ra 0"; caption "vì Number(\"\") ra 0"; Q7 explanation repeats callout's ISO sentence

## so-nguyen-va-tran-so
### Technical errors (fix ALL)
- (none)
### Defects (fix only the cheap ones listed in the brief)
- [T1/T4] Penalises leaving (a+b)/2 on a 64-bit view counter, while quiz 6's own explanation says 64 bit is "đủ xa để không phải nghĩ tới nữa". View counts never get near 2^63, so the 'good' branch teaches a contrived lesson that contradicts the quiz. — evidence: scenario giu-nguyen: "kiểm thử với hai mốc sát trần 64 bit cho thấy (a + b) / 2 quay vòng ra số âm"
- [T4] Integer division is a second topic bolted onto the overflow argument. The heading chain jumps from wrap-around to truncation with no link. — evidence: heading "Chia số nguyên bỏ phần lẻ, không làm tròn"
- [T6] Dense. The per-language survey (Java/Go/C#/Rust/Swift/C/Python/JS) is a list in prose form. — evidence: paragraph under "Quay vòng, chứ không phải chặn lại" carries three \n-separated sub-paragraphs (clock, two's complement, per-language behaviour)
- [T6] Refers to a colour the renderer may not assign. Minor. — evidence: chart caption "Đường xanh là giá trị máy đọc ra"
- [voice] The same idea is repeated across five fields. — evidence: "không báo lỗi" / "không báo gì" in whyItMatters, explanation, keyTakeaways, summary.commonMistake, code comment

## so-thuc-va-sai-so
### Technical errors (fix ALL)
- where: sections[5] comparison.left
  quote: Sai số nằm ở chữ số thứ mười sáu.
  why wrong: The callout two blocks earlier says the error of 0,1 + 0,2 sits at the 17th significant digit (0.30000000000000004 - the 4 is the 17th digit); the lesson contradicts itself.
  suggested fix: Say "chữ số có nghĩa thứ mười bảy" in both places.
### Defects (fix only the cheap ones listed in the brief)
- [T1] For adding amounts that are already whole cents, rounding to 2 decimals after each addition does keep the total right; the bad ending only holds once multiplication (discount/tax) is involved. Partly-correct distractor in the scenario. — evidence: "Làm tròn hai chữ số sau mỗi phép cộng để sai số không tích lại" -> "làm tròn sau mỗi bước tạo sai số mới theo chiều khác"
- [T1] A few thousand double additions of invoice-sized amounts drift around 1e-12, not 0,01; a cent of drift needs per-invoice rounding or huge sums. The scenario overstates float accumulation. — evidence: "Cuối ngày, tổng các hoá đơn lệch 0,01" from "Sai số số thực tích luỹ qua hàng nghìn phép cộng"
- [T5] Two unrelated one-line edits; the threshold line passes by typing True, and the cent part is just *3. The output does not depend on understanding float error. — evidence: exercise task: sửa phép so sánh thành ngưỡng + "tong_xu = gia_xu * 3"
- [T6] Near-identical sentence in lead and summary.keyIdea; the flow block also retells the top diagram and the opening explanation step for step. — evidence: lead "Số thực đổi độ chính xác lấy dải giá trị." / keyIdea "Số thực đổi độ chính xác lấy dải giá trị rộng"
- [T4] The "how to do it right" half of the argument has no heading of its own, and there is no 'Sai lầm thường gặp' callout in the body. — evidence: only two headings; the fix (isclose, Decimal, integer cents) has no heading and lives in a code caption

## van-ban-unicode-va-ma-hoa
### Technical errors (fix ALL)
- where: sections[11] scenario, node cat-byte, choice 2
  quote: Giữ cột 50 byte, bắt khách viết tên không dấu
  why wrong: The scenario's own setup says the name is cut to 20 bytes ('cắt họ tên còn 20 byte cho vừa ô in'); 50 bytes appears from nowhere and the limit is a print box, not a column.
  suggested fix: Giữ giới hạn 20 byte, bắt khách viết tên không dấu
### Defects (fix only the cheap ones listed in the brief)
- [T1] Cutting at character 90 of a 200-unit limit implies ~2.2 bytes/char, contradicting the lesson's own (correct, measured 1.30) figure 'trung bình chỉ khoảng 1,3 byte mỗi ký tự' and '200 ký tự ... chừng 260 tới 300 byte'. — evidence: Ô nhập giới hạn hai trăm ký tự nhưng cắt mất chữ ở ký tự thứ chín mươi
- [T1] Unverified/partial: true when the connection is utf8mb4 and the column utf8mb3; with a utf8mb3 connection MySQL instead truncates the value at the 4-byte character. Presented as the single behaviour. — evidence: ở chế độ không strict, ký tự bị thay bằng dấu hỏi và mất luôn
- [T4] The lesson (quiz Q4, summary.formula 'Cắt theo ký tự người đọc') tells the learner to limit/cut by grapheme but never shows how to count graphemes (Intl.Segmenter, regex \X); all code counts code points or bytes. Emoji ZWJ sequences, where graphemes and code points diverge, are never mentioned. — evidence: Ký tự người đọc thấy, vì đó là thứ người dùng đang đếm
- [T6] The diagram drops code points, which the lesson's conceptTable, explanation and keyTakeaways all teach as the fourth unit ('Bốn đơn vị đo, bốn con số'). — evidence: diagram: "Ký tự người đọc thấy - 1 hình" → "Đơn vị mã" → "Byte" → "Ba con số khác nhau"
- [T6] The densest mechanism of the lesson sits in one block; fine content but long for a single paragraph block. — evidence: sections[4] paragraph: four bold sub-paragraphs (byte layout, two Vietnamese ranges, 1,3 byte average, why design is good)

## gia-tri-rong-va-cai-bay-null
### Technical errors (fix ALL)
- (none)
### Defects (fix only the cheap ones listed in the brief)
- [T1] Unverified/overstated causation: Rust began 2006 and its Option comes from the ML tradition; Swift and Rust designers never framed these types as a reply to Hoare's 2009 talk. The Hoare facts (ALGOL W 1965, QCon London 2009, 'so easy to implement', forty years) are correct. — evidence: Kotlin, Swift và Rust ra đời sau đều chọn tách kiểu có thể rỗng ra riêng - một câu trả lời trực tiếp cho bài nói ấy
- [T1] The keyTakeaway contradicts the lesson's own SQL paragraph ('Trong SQL, rỗng không làm sập mà làm sai số liệu'). JS null + 1 also silently gives 1. — evidence: Mọi phép toán trên giá trị rỗng đều là chỗ chương trình có thể dừng đột ngột.
- [T6] The arrows chain two alternative choices as if they were consecutive steps, so the diagram reads as 'store null, then store zero, then stats skew'. — evidence: diagram: 'Lưu là rỗng - giữ nguyên sự thật: không biết' → 'Lưu là số không - bịa ra một câu trả lời' → 'Mọi thống kê phía sau lệch theo'
- [T4] The comparison of boundary checks against scattered checks arrives with no bridging prose, and the SQL three-valued logic that two quiz items and the scenario test has no SQL example in the body. — evidence: callout 'Khi kiểu nói thật' → comparison 'Chặn ở cửa vào / Kiểm tra rải rác' → code
- [T6] The first section is only a table. The intuition ('không biết' vs 'bằng không') appears in the opening explanation and in the collapsed feynman, not in body prose. — evidence: heading 'Rỗng là "không biết", không phải "bằng không"' followed directly by conceptTable

## bien-tham-chieu-va-ban-sao
### Technical errors (fix ALL)
- where: explanation (opening)
  quote: chỉ ở những kiểu giá trị như struct của Go hay C# thì phép gán mới chép nội dung
  why wrong: Overgeneral 'chỉ': assignment also copies contents for C++ std::vector, Go arrays, Swift arrays, etc.
  suggested fix: "còn ở những kiểu giá trị - như struct của Go hay C# - phép gán chép nội dung."
- where: scenario node dung-chung, good choice
  quote: Mặc định là rỗng, rồi tạo danh sách mới bên trong thân hàm
  why wrong: "rỗng" reads as an empty list, i.e. the very bug (=[]); the correct fix is a None default.
  suggested fix: "Mặc định là None, rồi tạo danh sách mới bên trong thân hàm"
### Defects (fix only the cheap ones listed in the brief)
- [T5] Not a misconception anyone holds (rule 3). — evidence: opening option "Giữ nguyên, nhưng chỉ khi danh sách A chưa bị sửa lần nào"
- [voice] Minor repetition between fields. — evidence: whyItMatters "người ta đi tìm nguyên nhân ở chỗ dữ liệu sai" / Q5 explanation "Người tìm lỗi đọc quanh chỗ dữ liệu sai"

## du-lieu-bat-bien
### Technical errors (fix ALL)
- (none)
### Defects (fix only the cheap ones listed in the brief)
- [voice] Near-verbatim sentence in two fields. whyItMatters, openingOptions[0] and summary.keyIdea also all restate 'read the value where it is created'. — evidence: lead "thứ bạn nhận lại là khả năng biết chắc - và trong một hệ thống lớn, biết chắc đáng giá hơn nhiều" vs feynman oneLiner "Bất biến đổi khả năng sửa lấy khả năng biết chắc, và trong hệ thống lớn, biết chắc đáng giá hơn."
- [T4] The argument lives in bold lead-ins inside one block, not in the heading chain. — evidence: only two headings; the first paragraph block packs four bolded sub-points (reading, sharing, threads, React change detection)
- [T5] Two of six assessment items test the same point, and quiz 2 and 5 are definitional. — evidence: quiz 4 "Khai báo const trong JavaScript khoá được cái gì?" duplicates practicePrompt on const gio.push
- [T6] A two-column comparison is drawn as a causal chain. The arrow between the halves means nothing. — evidence: diagram: "Giá trị hiện tại phụ thuộc toàn bộ lịch sử" → "Dữ liệu bất biến - tạo mới thay vì sửa"
- [T2] The cost-reducing mechanism is named but not explained. — evidence: "các cấu trúc bất biến tốt dùng chung phần không đổi (structural sharing)"

## luoc-do-du-lieu-la-hop-dong
### Technical errors (fix ALL)
- where: sections[2] paragraph, "Thêm là an toàn" có giới hạn
  quote: Bên đọc theo VỊ TRÍ - đọc CSV theo số thứ tự cột, hay lệnh INSERT INTO bang VALUES (...) không liệt kê tên cột
  why wrong: INSERT ... VALUES without a column list is a positional WRITER, not a reader; it breaks because the column count changes on write. Listing it as a reader muddles the reader/writer distinction the paragraph is building.
  suggested fix: Use SELECT * read by column index as the positional-reader example, and move the INSERT case next to the NOT NULL writer case.
### Defects (fix only the cheap ones listed in the brief)
- [T5] The keyed answer puts stop-writing BEFORE confirming no readers, the reverse of the order the body teaches. It is still the best of the four options, but a careful learner sees the two orders contradict each other. — evidence: Quiz Q4 key "Ngừng ghi, xác nhận không còn ai đọc, rồi mới xoá hẳn" vs body "Chỉ ngừng ghi trường cũ khi số liệu ... cho thấy không còn ai đọc nó" and feynman "Đo còn ai đọc, ngừng ghi, chờ thêm, rồi xoá"
- [T5] "chữ số không đứng đầu" reads naturally as "digits that are not leading", the opposite of the intended "leading zeros". Write "chữ số 0 đứng đầu" as the body does. — evidence: Quiz Q2 option "Vì lưu dạng số sẽ làm mất các chữ số không đứng đầu"
- [T1] Deleting a field breaks presence (claim 1) and arguably nullability (claim 3), not claims 1 and 2. Loose wording. — evidence: "Đổi tên làm sai điều thứ nhất, đổi kiểu làm sai điều thứ hai, xoá làm sai cả hai."
- [T6] Feynman renders inside the collapsed "Học sâu hơn", so the main body has no visible flow/chart. The expand/contract steps would make a natural flow. — evidence: feynman "Lược đồ như hợp đồng thuê nhà" is the only visual block
- [T4] The same rename walkthrough appears three times. — evidence: practicePrompt (đổi tên sdt) repeats the scenario and the expand/contract paragraph almost exactly

## dinh-dang-trao-doi-du-lieu
### Technical errors (fix ALL)
- where: sections[2] conceptTable, Nhị phân
  quote: loại không có lược đồ (MessagePack, BSON) chỉ gọn hơn JSON
  why wrong: BSON adds types JSON lacks (UTC datetime, int32/int64, binary, ObjectId, decimal128) and is often NOT smaller than JSON because of length prefixes and explicit array indices; MessagePack also distinguishes int/float/binary and has a timestamp extension. 'Only more compact' is wrong on both counts for BSON.
  suggested fix: loại không có lược đồ (MessagePack, BSON) không mang lược đồ nhưng có thêm vài kiểu JSON thiếu, như số nguyên, nhị phân, ngày giờ; về độ gọn thì tuỳ dữ liệu
- where: sections[10] closing, line 2
  quote: thứ mà cả ba định dạng đều không mang nổi: thời gian, múi giờ
  why wrong: Schema-based binary formats the lesson itself names carry time natively: Protobuf google.protobuf.Timestamp, Avro timestamp-millis/micros logical types, Parquet TIMESTAMP; BSON has a datetime type. It also contradicts the lesson's own 'Loại đi kèm lược đồ (Protobuf, Avro, Parquet) giữ kiểu chặt chẽ'.
  suggested fix: Bài sau vào thứ mà CSV và JSON đều không mang nổi: thời gian và múi giờ
- where: sections[conceptTable].concepts[Nhị phân].def
  quote: loại không có lược đồ (MessagePack, BSON) chỉ gọn hơn JSON
  why wrong: BSON is not reliably smaller than JSON (its own spec notes it can be larger, due to length prefixes and field names), and its main gain is extra types (date, int32/int64, binary, ObjectId), not size. MessagePack also has a timestamp extension. "Chỉ gọn hơn" misstates both.
  suggested fix: "loại không có lược đồ (MessagePack, BSON) thường gọn hơn JSON và có thêm vài kiểu như ngày hay nhị phân, nhưng không kiểm kiểu theo lược đồ".
### Defects (fix only the cheap ones listed in the brief)
- [T6] Ambiguous Vietnamese: 'các chữ số không đứng đầu' reads as 'the digits that are not leading'. Should be 'mất các số 0 ở đầu'. — evidence: Mã số bị hiểu thành số và mất các chữ số không đứng đầu
- [T2] Binary formats get one table row; why they are faster (no text-to-number parsing, field tags/schema known in advance) is never explained, yet quiz Q3 and the summary formula test when to choose them. — evidence: Nhị phân ... Gọn và phân tích nhanh, nhưng không đọc bằng mắt được.
- [T5] The exercise names the exact line; the fix is deleting int( ... ). Fail-first holds, but it barely depends on understanding. — evidence: Mã khởi đầu ép cả mã sang số nguyên. Hãy sửa chỗ đó.
- [T6] Contradicts the conceptTable's split into schema and schemaless binaries. — evidence: feynman row Nhị phân: "Kiểu chặt chẽ, gọn và nhanh, lược đồ đi kèm"
- [T6] Same sentence repeated across three fields instead of adding a new angle (§2 rule 3). — evidence: subtitle "Chọn định dạng là chọn thứ mình chấp nhận đánh mất" / closing "Chọn định dạng là chọn thứ chấp nhận đánh mất" / feynman oneLiner "Chọn định dạng là chọn xem bên nhận phải đoán gì"
- [T5] The task points at the exact line to change; deleting int() passes without having to understand anything. — evidence: task "Mã khởi đầu ép cả mã sang số nguyên. Hãy sửa chỗ đó."
- [T2] Why binary is faster/smaller and when its versioning cost bites is never explained; the binary third of the title is listed rather than taught. — evidence: binary formats covered only by one conceptTable row and quiz 3
- [T6] It restates the table and is hidden under "Học sâu hơn"; the shipping analogy is never developed. — evidence: feynman "Ba cách gửi hàng, ba thứ có thể mất" rows repeat the conceptTable
- [T5] Weak distractors in quiz 3 and quiz 4. — evidence: "Khi hai bên viết bằng hai ngôn ngữ lập trình khác nhau"; "Vì nó tự xoá các dòng trùng nhau khi mở tệp"
- [T6] Minor filler. — evidence: callout "chúng tốn đúng một phút để viết ra"

## thoi-gian-va-mui-gio
### Technical errors (fix ALL)
- (none)
### Defects (fix only the cheap ones listed in the brief)
- [T1] Overgeneralized: only appointments falling in the affected window (late March 2023) were off. The rest of the Lebanon case is correct: the delay was announced 23 Mar and reversed days later, with tzdata 2023b then 2023c. — evidence: Lịch hẹn nào đã đổi sẵn sang UTC theo luật cũ đều lệch một tiếng
- [T5] No hands-on code task even though the lesson has Python code; the 86,400-second bug is described but never exercised. — evidence: sections: only a scenario as practice; no exercise
- [T4] Two of the three bolded sub-points sit under a heading that does not name them; the lesson has only two headings for five ideas. — evidence: heading 'Ngày không phải một điểm, mà là một khoảng' then paragraph covering offset-vs-zone and past-vs-future
- [T3] The most common real task (a day-bucketed SQL query in a named zone, e.g. AT TIME ZONE) is shown only as a scenario choice, never as code. — evidence: scenario 'Hỏi múi giờ rồi cắt ngày theo giờ Việt Nam'
- [T6] The flow largely re-tells the comparison block and the top diagram (UTC stored, offset added at display) without adding the DST mechanics. — evidence: flow 'Một đơn hàng, một mốc duy nhất, nhiều cách đọc'

## dinh-danh-khoa-tu-tang-va-ma-ngau-nhien
### Technical errors (fix ALL)
- (none)
### Defects (fix only the cheap ones listed in the brief)
- [T1] Second insert also lands at 0; caption is incomplete though not false. — evidence: caption "lần thứ năm và lần thứ tám còn chèn lên tận đầu" vs output [0, 0, 1, 1, 0, 5, 1, 0]
- [T1] True for BIGINT; plain INT auto-increment is 4 bytes - unqualified. — evidence: comparison "Số nguyên 8 byte"
- [T5] Lesson has runnable code but no fail-before-pass task. — evidence: no exercise block; practice is the scenario only
- [T6] Only visual sits in the collapsed section; body has no flow/chart for the B-tree insert mechanism. — evidence: feynman "Số thứ tự quán phở và vé số quay ngẫu nhiên"
- [T5] Weak distractor. — evidence: opening option "Cơ sở dữ liệu phải quét toàn bảng mỗi lần cấp một định danh mới"

## bang-quan-he-va-khoa-ngoai
### Technical errors (fix ALL)
- where: sections[4] paragraph, bold point "Phải bật mới có"
  quote: PostgreSQL và MySQL InnoDB luôn kiểm khoá ngoại đã khai.
  why wrong: Overstated. MySQL has SET foreign_key_checks = 0, which mysqldump output uses routinely, and PostgreSQL skips FK triggers under session_replication_role = replica. The lesson's own point is that a constraint can sit 'only on paper'.
  suggested fix: "PostgreSQL và MySQL InnoDB kiểm mặc định (MySQL vẫn tắt được bằng foreign_key_checks = 0, hay gặp khi nạp dump); SQLite thì không, trừ khi..."
### Defects (fix only the cheap ones listed in the brief)
- [T4] Most of the lesson sits under one heading, so the headings do not carry the argument. — evidence: heading 2 is followed by one paragraph block with five bolded sub-points (rationale, mechanism, index cost, PRAGMA, many-to-many)
- [T6] Core content is hidden in a callout. Soft delete (tested in quiz 4) is a separate idea packed into it. — evidence: callout "Xoá bản ghi cha thì làm gì với bản ghi con" holds two paragraphs: the three ON DELETE actions plus soft delete
- [T6] Generic. The flow block later does the real mechanism work. — evidence: diagram "Bảng khách hàng ... → Không còn đơn hàng nào không có chủ"
- [T3] Practises the inverse of the orphan hunt the lesson is about. The task text admits this ("Đảo chiều cùng kỹ thuật này"). — evidence: sim mission left-join-null asks for customers WITHOUT orders

## chuan-hoa-va-du-lieu-lap
### Technical errors (fix ALL)
- (none)
### Defects (fix only the cheap ones listed in the brief)
- [T6] The same test is stated almost verbatim in the callout, the feynman intro and quiz Q3's explanation. — evidence: callout "hai giá trị này có bao giờ khác nhau mà cả hai vẫn đúng không?" / feynman intro "hai giá trị này có lúc nào khác nhau mà cả hai vẫn đúng không?"
- [T6] Same sentence in five fields; the closing does add an angle, but the rest do not. — evidence: title / lead / keyIdea / keyTakeaways[0] / opening explanation all restate "mỗi sự thật chỉ nên nằm ở đúng một chỗ"
- [T5] Fails before it passes, but the skill is a dict lookup; it does not exercise the normalise-vs-snapshot judgement that is the lesson's real point. — evidence: exercise: replace d["khach_id"] with khach[d["khach_id"]] and accumulate a dict
- [T6] Collapsed under "Học sâu hơn", so the main body has no visible visual. — evidence: feynman table is the only visual block after the top diagram
- [T4] The next-lesson link is a teaser rather than a content bridge (e.g. the JOIN cost the lesson just showed is what indexes pay for). — evidence: "Bài sau nói về thứ quyết định câu truy vấn ... chỉ mục."

## chi-muc-va-toc-do-truy-van
### Technical errors (fix ALL)
- (none)
### Defects (fix only the cheap ones listed in the brief)
- [T1] Stated as absolute with no caveat. Skip scan exists (SQLite after ANALYZE on a low-cardinality leading column, MySQL 8.0.13+, Oracle, PostgreSQL 18), so a leading-column-less filter can use the index. The quiz Q1 key (SCAN don) is correct for the given schema without ANALYZE, verified on SQLite 3.50. — evidence: lọc riêng theo ngay thì không, vì các dòng cùng ngày nằm rải khắp cây
- [T3] The 'real world' slot is an analogy, not a real system or incident; the real-software part is carried only by the SQLite EXPLAIN code. — evidence: realWorldExample company: "Bảng tra cứu cuối sách"
- [T4] Four distinct mechanisms under one heading in one block; only two headings in the whole lesson, so the heading outline does not show the argument. — evidence: sections[2] paragraph covers full scan, B-tree pages, tree height, composite column order and function-wrapped predicates
- [T6] Two alternative paths drawn as sequential steps with arrows; reads as if a scan precedes the index lookup. — evidence: diagram: "Không có chỉ mục - quét từng dòng" → "Có chỉ mục - nhảy thẳng tới vùng cần đọc" → "Thời gian gần như không tăng theo cỡ bảng"
- [T4] The exercise practises binary search over a Python list rather than anything about database indexes (column order, function predicates, EXPLAIN); the SQL practice sits in the collapsed sim. — evidence: Hãy viết lại bằng tìm nhị phân (một dạng của chỉ mục có thứ tự)

## giao-dich-va-tinh-toan-ven
### Technical errors (fix ALL)
- (none)
### Defects (fix only the cheap ones listed in the brief)
- [T4] The atomicity exercise comes after the isolation section, so the lesson jumps back to the first topic; the flow after it then re-teaches atomicity again. — evidence: sections: heading on isolation/read-then-write → callout outbox → exercise 'Chuyển tiền hoặc không có gì xảy ra'
- [T6] A very dense block: four isolation phenomena, the defaults of two DBMSs, lost update and pessimistic vs optimistic locking all sit in one paragraph. Correct, but heavy for the reader. — evidence: paragraph 'Mức cô lập là thoả thuận về việc nhìn thấy... Hai cách sửa, chọn theo mức tranh chấp...'
- [T4] The body never says to try writes inside BEGIN…ROLLBACK first. The sim (collapsed) is only loosely tied to the lesson. — evidence: sim task: 'Bài nói thao tác ghi nên có điều kiện chặt và nên thử trong giao dịch trước khi tin'
- [T5] Good and fail-first, but it rehearses in-memory rollback rather than a DB transaction or the lost-update fix the second half teaches; nothing practises FOR UPDATE or the conditional UPDATE. — evidence: exercise snapshot/restore of a dict
- [T6] The same atomicity story appears three times (diagram, code caption, flow). — evidence: diagram and flow both: BEGIN → trừ A → hỏng → quay lui

## chat-luong-du-lieu
### Technical errors (fix ALL)
- where: quiz[1].explanation
  quote: Giữ lại một mẫu dữ liệu hỏng để đối chiếu là việc nên làm, nhưng việc đó làm được trong lúc dọn.
  why wrong: Refutes an option that does not exist among the four; leftover from an earlier option set.
  suggested fix: Delete the sentence or rewrite against the actual distractors (khoá bảng / tốn thời gian / nguồn ngừng ghi).
### Defects (fix only the cheap ones listed in the brief)
- [T3] Generic, not a named case; also attributes the spike only to forms, whereas 1 Jan is also the convention for unknown birth dates (e.g. migration records). — evidence: realWorldExample company "Ngày sinh mùng một tháng một"
- [voice] Same sentence three times. — evidence: whyItMatters "Mã hỏng thì có ngoại lệ, có nhật ký, có người báo"; lead "Mã hỏng thì ném ngoại lệ"; Q1 explanation "Mã hỏng thì có ngoại lệ và có người báo"
- [T4] One very long list-shaped block; dense. — evidence: paragraph with **Thiếu**/**Trùng**/**Ngoài khoảng**/**Phân bố lạ**

## nhat-ky-va-dau-vet-he-thong
### Technical errors (fix ALL)
- (none)
### Defects (fix only the cheap ones listed in the brief)
- [T4] The heading promises three things and the block delivers four. Log levels are a different topic packed under it. — evidence: heading "Ba thứ biến một dòng rời rạc thành một mắt xích" followed by four bolded points, the fourth being "Mức nhật ký quyết định ghi bao nhiêu"
- [T6] Dense. Request-ID propagation, clock sync, context and levels are each worth a step. — evidence: the single paragraph block under heading 1 is about 330 words with four sub-paragraphs
- [T1] The code shows extraction breaking, not a count. The wording is loose. — evidence: code comment "# → lại  (ai đó sửa câu, phép đếm hỏng lặng lẽ)"
- [T5] The exercise is close to fill-in-the-blank and tests little beyond dict counting. — evidence: starter has "# TODO: đếm riêng các dòng có level == \"ERROR\"" and hint 2 gives the exact condition
- [voice] Motif repetition across fields. — evidence: "hai giờ sáng" in flow title, paragraph context, closing; "thiết kế trước" in whyItMatters and summary.keyIdea

## sao-luu-va-khoi-phuc
### Technical errors (fix ALL)
- where: sections[2] conceptTable, RPO
  quote: Muốn RPO một ngày thì sao lưu hằng đêm là đủ
  why wrong: The lesson's own model (data captured at backup START, usable only after it FINISHES) gives a worst case of 24 h plus the backup duration; quiz Q4 computes 1 day 0:10 and the window runs to 1 day 0:30. A nightly backup therefore does not meet a one-day RPO by itself.
  suggested fix: "RPO một ngày thì sao lưu hằng đêm gần đủ - trường hợp xấu nhất là một ngày cộng thời gian chạy bản sao lưu".
### Defects (fix only the cheap ones listed in the brief)
- [T1] True for snapshot-style dumps (pg_dump), stated as a universal law; physical base backups plus WAL restore to a point at the END of the backup. The quiz says it is an assumption; the takeaway should too. — evidence: keyTakeaways: "Một bản sao chỉ dùng được khi đã chạy xong, và nó chứa dữ liệu tại lúc bắt đầu chạy."
- [T4] The fourth item is not a way a backup dies; it breaks the heading's promise. — evidence: heading "Ba cách một bản sao lưu chết lặng lẽ" followed by four bold items, the fourth "Sao lưu không thay được giao dịch"
- [T6] The same-server lesson is taught three times; practicePrompt adds nothing new. — evidence: practicePrompt (sao lưu cùng máy chủ) and the scenario's "tin"/"giu" branches
- [T5] Weak distractor that no learner would pick; the other quiz items are good, including a code-reading item with arithmetic distractors. — evidence: Quiz Q5 option "Số bảng đã đổi cấu trúc kể từ lần sao lưu gần nhất"
- [T1] Stated as universal; true for snapshot-consistent dumps (pg_dump, mysqldump --single-transaction) but not for file-level copies without a snapshot. The simplification's limit is never stated. — evidence: keyTakeaways "Một bản sao chỉ dùng được khi đã chạy xong, và nó chứa dữ liệu tại lúc bắt đầu chạy."
- [T4] The fourth item is not a way a backup dies; it breaks the heading's promise. — evidence: heading "Ba cách một bản sao lưu chết lặng lẽ" then a fourth bolded part "**Sao lưu không thay được giao dịch.**"
- [T5] Several distractors are easy eliminations rather than real misconceptions. — evidence: "Vì luật buộc mọi doanh nghiệp giữ mọi bản sao lưu bảy năm"; quiz 5 options "Mức nén mà công cụ sao lưu đạt được"
- [T6] The timed-restore-is-your-real-RTO idea is repeated across paragraph, application, summary and quiz. — evidence: "Thời gian bấm được chính là RTO thật của bạn" / application "Con số đó là thời gian ngừng thật sự của bạn" / quiz 5
- [T5] It renders collapsed under "Học sâu hơn"; most readers will not reach the only hands-on task. — evidence: sim "db-snapshot" is the second practice block

## du-lieu-ca-nhan-va-toi-thieu-hoa
### Technical errors (fix ALL)
- (none)
### Defects (fix only the cheap ones listed in the brief)
- [T5] Quiz Q2 distractor is partly true, and the lesson itself teaches it ('Thời hạn phải phủ cả bản sao trong nhật ký, bản sao lưu'). Option 3 ('giá trị cũ của cột đã xoá ở trong nhật ký') has the same problem. A learner who understood the lesson could defend both. — evidence: Vì tên vẫn còn được lưu lại trong bản sao lưu của bảng dữ liệu
- [T5] Near-absurdity distractor ('không bao giờ ... bất kỳ'), eliminated on sight. — evidence: Vì nhật ký thì không bao giờ được mã hoá bởi bất kỳ hệ thống nào
- [T4] Logs as a leak point (wide read access, separate store) is tested but the body only mentions logs in passing inside the conceptTable 'Thời hạn' definition. — evidence: Q4: "Vì nó được lưu lâu, sao chép nhiều nơi và nhiều người đọc được"
- [T6] Same idea as the same sentence in four fields plus the title (§2 rule 3). — evidence: "Trường duy nhất chắc chắn không rò rỉ là trường bạn không lưu." / oneLiner "Trường bạn không lưu là trường duy nhất chắc chắn không bao giờ rò rỉ." / explanation "Thứ duy nhất không bao giờ rò rỉ là thứ không tồn tại" / closing "Không thu thập là lớp duy nhất không bao giờ hỏng"
- [T1] Checked against my knowledge: consistent (law passed 26/6/2025, effective 1/1/2026; Decree 13/2023 before it). Sweeney 87% / Weld case also correct. Listed only to record it was checked. — evidence: Luật Bảo vệ dữ liệu cá nhân số 91/2025/QH15 có hiệu lực từ 01/01/2026

## on-tap-nen-tang-du-lieu
### Technical errors (fix ALL)
- where: sections[2] paragraph (Tầng một)
  quote: Điểm chung là chúng im lặng. Không cái nào ném ngoại lệ; chúng cho ra một giá trị trông hợp lý.
  why wrong: The list it summarizes includes null ('rỗng là vắng mặt câu trả lời'), and lesson 25 of this same stage teaches that dereferencing null throws NullPointerException, TypeError or AttributeError. Integer overflow also raises in many places, e.g. PostgreSQL 'integer out of range' and Rust debug builds. The claim contradicts the stage it reviews (rule 5).
  suggested fix: Qualify it: 'Phần lớn chúng không báo lỗi ở chỗ sinh ra: tràn số và sai số thực cho ra một giá trị trông hợp lý, còn rỗng chỉ sập ở chỗ dùng, cách xa chỗ nó lọt vào.'
### Defects (fix only the cheap ones listed in the brief)
- [T1] Oversimplified: positional readers (SELECT * into tuples, INSERT without a column list) and strict schema validators do break. It should say 'thường an toàn' and name the exception. — evidence: Bên đọc cũ bỏ qua trường nó không biết, nên thêm trường cho phép rỗng không phá vỡ gì.
- [T5] Hot replicas are never mentioned in this lesson's body; the distractor and its rebuttal rely on material outside the review. — evidence: quiz[2] explanation: 'Bản sao nóng thì ngược lại, nhận lệnh xoá gần như ngay.'
- [T5] The review has no hands-on practice besides a scenario, and several quiz items are recall ('Bốn nhóm...', 'Nguyên tắc quan trọng nhất'). — evidence: quiz[0] 'Vì sao cùng một dãy bit lại cho hai giá trị khác nhau?'; no exercise
- [T4] Reached after choosing only ONE of the two questions, yet it asserts both were resolved. — evidence: scenario node 'cuoi': 'Biên bản đã ghi lại cả múi giờ lẫn kiểu mã khách.'
- [T6] Review paragraphs are long semicolon chains of recalled facts. They read as a list in prose rather than a synthesis. — evidence: paragraph Tầng một: one sentence carries int32 overflow, 0.1 floats, three text units and null

## phan-bo-chi-phi-tra-truoc
### Technical errors (fix ALL)
- (none)
### Defects (fix only the cheap ones listed in the brief)
- [T1] Ambiguous: an hourly service's cost is the same on cash and accrual basis, so amortized A vs B is already one basis; the real pitfall is average vs marginal cost and utilisation (stated elsewhere). practicePrompt's keyed answer rests on this framing. — evidence: callout "so chi phí mỗi request giữa một dịch vụ trả trước và một dịch vụ trả theo giờ là so hai thang đo khác nhau, trừ khi quy cả hai về cùng một cách ghi nhận"
- [T1] That is depreciation of an owned asset, not amortization of a prepaid commitment; conflated without saying so. — evidence: "Giảm dần cho kỳ đầu gánh nhiều hơn, hợp khi giá trị dùng được giảm theo thời gian như phần cứng mua đứt"
- [T5] Not a coherent misconception. — evidence: openingOptions "Tăng 50 triệu ÷ số tháng còn lại"
- [T5] Question compares two methods. — evidence: quiz[3].explanation "Cả ba cách đều cho cùng một tổng"

## ghi-ngay-hay-ghi-theo-lo-va-do-tre-du-lieu
### Technical errors (fix ALL)
- where: quiz[1].question code
  quote: chu_ky, chay_mat = timedelta(hours=1), timedelta(minutes=12)
  why wrong: The snippet asks "đoạn mã này in ra gì?" but omits `from datetime import datetime, timedelta`. Run as shown, it raises NameError, so strictly none of the options is the output.
  suggested fix: Add the import line at the top of the fenced snippet.
### Defects (fix only the cheap ones listed in the brief)
- [T1] Generalises a toy 40 ms/1 ms model into a factual claim about streaming pipelines. This oversimplification is not flagged. — evidence: scenario bad-bo-lo: "Ghi ngay cho mọi thứ đắt hơn hàng chục lần"
- [T2] Write batching and batch-vs-streaming pipelines are different things, joined without saying so. Streaming systems also micro-batch, and the lesson never mentions it. — evidence: heading 1 (per-write fixed cost, SQLite BEGIN/COMMIT) vs heading 2 (staleness of an hourly ETL batch)
- [voice] One recommendation repeated about eight times. The closing restates the scenario's 'nửa ngày → năm phút' line. — evidence: "số liệu tính tới" in diagram, summary.action, application.message, quiz 2, quiz 5, code caption, scenario good, closing
- [voice] Verbatim duplication. — evidence: callout "một bảng thống kê chậm năm phút thì không ai nhận ra" = quiz 3 explanation "một bảng thống kê chậm năm phút thì không ai nhận ra"
- [T6] Two alternatives are drawn as sequential steps. — evidence: diagram "Ghi ngay: ... → Theo lô: ..."

## mang-may-tinh-va-goi-tin
### Technical errors (fix ALL)
- (none)
### Defects (fix only the cheap ones listed in the brief)
- [T5] One of five graded questions is a copy of the formative one. — evidence: Quiz Q3 "Vì sao mã chạy tốt trên máy cá nhân lại hay hỏng khi lên mạng thật?" duplicates practicePrompt with near-identical distractors (cấu hình yếu hơn, biên dịch khác)
- [T4] The body shows what each layer carries but never says why layering exists (independent replacement); the concept is tested without being taught. — evidence: Quiz Q5 "Vì sao mạng được chia thành nhiều tầng?" key "Để mỗi tầng đổi được mà không phá vỡ những tầng còn lại"
- [T1] Without preamble and inter-frame gap (another 20 bytes) this is frame size, not bytes on the wire. The code caption hedges with "tối thiểu"; the quiz explanation does not. — evidence: Quiz Q1 explanation "100 byte dữ liệu thành 158 byte trên dây"
- [T1] The router replies with an ICMP Time Exceeded from its IP address; the name comes from traceroute's reverse DNS lookup. Small imprecision. — evidence: application: "mỗi bộ định tuyến làm TTL về 0 sẽ báo ngược lại tên mình"
- [T6] Inconsistent naming across the lesson's code. — evidence: exercise uses arrival/got/seq/payload/upto while the rest of the lesson uses Vietnamese identifiers

## dia-chi-ip-va-ten-mien
### Technical errors (fix ALL)
- where: sections[scenario].nodes.bat-dau / cho
  quote: Chiều thứ Sáu ... "Hạ thời gian sống xuống vài phút, chờ qua 24 giờ" → "Sáng thứ Bảy, mọi nơi đã làm mới bản ghi với giá trị ngắn."
  why wrong: Lowering a 24 h TTL on Friday afternoon and waiting 24 h lands on Saturday afternoon; on Saturday morning caches filled on Friday evening still hold the 24 h record. The good path contradicts the lesson's own rule (wait at least the old TTL).
  suggested fix: Make it "Chiều thứ Bảy" (or lower the TTL on Thursday afternoon).
### Defects (fix only the cheap ones listed in the brief)
- [T4] Ports and the debugging advice sit under a heading about DNS answer records; the heading outline does not cover them. — evidence: heading "Một câu trả lời DNS gồm kiểu bản ghi, giá trị và thời gian sống" followed by paragraph "**Địa chỉ đưa tới máy, cổng đưa tới tiến trình.**"
- [T4] The flow repeats the resolution chain already taught in sections[2]; it would explain the mechanism better before the scenario rather than as a recap. — evidence: sections[8] flow placed after the scenario
- [T6] Same instruction repeated in three fields. — evidence: "hạ thời gian sống từ trước, sớm hơn ít nhất bằng thời gian sống cũ" (explanation) / "sớm hơn ít nhất bằng thời gian sống cũ" (Q1 explanation) / "sớm hơn ít nhất bằng TTL cũ" (callout)
- [T2] Split-horizon/private addresses drive the practicePrompt and quiz Q3 but the body gives them one clause; private ranges and NAT are never named. — evidence: mạng nội bộ trả về địa chỉ nội bộ còn bên ngoài trả về địa chỉ công cộng
- [T5] Acceptable for a networking lesson without runnable code, and quiz Q4 (TTL arithmetic on dig output) is a strong reading question. — evidence: No exercise; practice is one scenario
- [T6] Lowering TTL in advance is said about five times. — evidence: "sớm hơn ít nhất bằng thời gian sống cũ" appears in explanation, callout, quiz 1 explanation; quiz 5 and the scenario test the same idea
- [T4] Ports and troubleshooting sit under a heading about DNS record anatomy; only two headings for the whole lesson. — evidence: heading "Một câu trả lời DNS gồm kiểu bản ghi, giá trị và thời gian sống" followed by the paragraph "**Địa chỉ đưa tới máy, cổng đưa tới tiến trình.**"
- [T6] The flow restates the resolution path already explained in the second paragraph instead of adding detail. — evidence: flow "Từ một cái tên tới một địa chỉ..." after the scenario
- [T5] Weak distractors that nobody holds as a misconception. — evidence: "Quy định tốc độ tối đa mà kết nối tới dịch vụ đó được dùng"; "Vì địa chỉ được sinh lại mỗi lần hỏi để tránh bị dò tìm từ bên ngoài"
- [T1] Acceptable but a shell transcript would normally be labelled bash; not deducted. — evidence: code block language "text" for a "$ dig ..." shell session

## tcp-va-udp
### Technical errors (fix ALL)
- where: sections[2] paragraph (Bắt tay trước khi gửi)
  quote: Cái giá là một vòng đi về trước byte dữ liệu đầu tiên - khoảng 150 ms nếu máy chủ ở nửa kia địa cầu.
  why wrong: Half the globe is about 20,000 km. At about 200,000 km/s in fiber that is ≥100 ms one way, so a round trip to the far side of the Earth is at least about 200 ms, and real paths are 250–300 ms. 150 ms is below the physical minimum for that distance.
  suggested fix: 'khoảng 150–300 ms khi máy chủ ở châu lục khác' (or 'ít nhất 200 ms nếu ở nửa kia địa cầu'); the packet trace can keep its illustrative 150 ms RTT.
### Defects (fix only the cheap ones listed in the brief)
- [T1] The body correctly says fast retransmit needs three duplicate ACKs; here there is only one duplicate, and the code trace resends on timeout. The explanation should say a single duplicate is a hint, not the trigger. — evidence: quiz[0] explanation: 'các ACK lặp như vậy là tín hiệu để máy gửi gửi lại gói 1501'
- [T6] Inconsistent with the body's 150 ms figure; minor. — evidence: quiz[3] explanation: 'riêng bước đó đã là hàng trăm mili giây'
- [T3] Both render in the collapsed 'Học sâu hơn'. The scenario is the lesson's only applied decision on real features, and most readers will not see it. — evidence: sections: feynman and scenario after the exercise
- [T6] The guiding question recurs in four places with little new angle. — evidence: whyItMatters/explanation/feynman/scenario all use 'tới muộn nửa giây thì còn giá trị không'

## http-yeu-cau-va-phan-hoi
### Technical errors (fix ALL)
- (none)
### Defects (fix only the cheap ones listed in the brief)
- [T2] Cache breakage is promised twice and never explained. — evidence: whyItMatters "vì sao đặt sai chỗ lại gây rò rỉ hoặc phá vỡ bộ nhớ đệm"; lead "phá hỏng bộ nhớ đệm"
- [T4] sim is the first practice block, so the machine renders in the collapsed section and this heading is left orphaned before closing. — evidence: heading "Tự gửi yêu cầu và đọc mã lỗi" followed by machine block
- [T5] Definition questions; Q5 repeats Q2's idea. — evidence: Q1 "Một yêu cầu gồm những phần nào?"; Q2 "Giao thức không trạng thái nghĩa là gì?"
- [voice] Same idea five times. — evidence: stateless/load-balancer point in practicePrompt, Q2, Q5 explanations, body and flow

## ma-trang-thai-phan-hoi
### Technical errors (fix ALL)
- where: sections exercise.task
  quote: Các mã khác: nhóm 2 "xong", nhóm 3 "đi theo", nhóm 4 còn lại "sửa", nhóm 5 "chờ rồi thử lại".
  why wrong: The rule makes 408 → "sửa". The body, the keyTakeaways ("trừ 429 và 408") and the code block's goi() all treat 408 as wait-and-retry, so the lesson contradicts itself.
  suggested fix: Add 408 next to 429 in the task and solution (and to the test list), or say 'nhóm 4 còn lại (trừ 429, 408)'.
### Defects (fix only the cheap ones listed in the brief)
- [T1] Retrying 502/504 can repeat a non-idempotent POST that already ran upstream. The idempotency caveat (lesson 47/53) is missing here and from goi(), an unflagged simplification. — evidence: "Những mã này thường thoáng qua, nên thử lại vài lần với khoảng chờ tăng dần là hợp lý."
- [T6] Two alternative branches are drawn as consecutive steps. — evidence: diagram: "Sai ở yêu cầu → nhóm lỗi người gọi" → "Sai ở máy chủ → nhóm lỗi máy chủ"
- [voice] Garbled sentence: it means 'whether the body was read yet' but reads as nonsense. — evidence: quiz[0].explanation "Lúc đọc nội dung, loại người gọi hay chuyện ghi nhật ký đều không quyết định nhóm."
- [T4] Mostly reference material. The 'Khi bạn đứng giữa' case is one sentence and then repeated as the practicePrompt. — evidence: conceptTable (5 groups) → heading → 3-point bold paragraph → callout

## api-la-hop-dong
### Technical errors (fix ALL)
- (none)
### Defects (fix only the cheap ones listed in the brief)
- [T5] The code-reading question is answered verbatim on the page; it tests recall, not prediction. — evidence: Quiz Q4 shows `function dauSo(kh) { return kh.phone.slice(0, 3); }`, the exact function in the body code block whose commented output already answers it
- [T5] This distractor is versioning, which the lesson itself endorses; a learner who understood the lesson can defend it (partly-correct distractor). — evidence: practicePrompt distractor "Đổi kiểu và giữ một đường dẫn cũ chạy song song với dữ liệu không đổi" vs body "thay đổi phá vỡ thường đi kèm một phiên bản mới như /v2/"
- [T6] Same sentence; the closing adds nothing new. — evidence: closing "API là lời hứa với những người bạn chưa gặp" vs keyIdea "API là lời hứa với những người bạn không gặp"
- [T4] Largely re-teaches lesson 28 (lược đồ) with the same phone example; the genuinely new parts (Hyrum's Law, strict decoders, measuring by API key) are smaller than the repeated part. — evidence: phone -> number TypeError demo, expand/contract, "ghi cả hai", "đo ai còn gọi"
- [T1] Go randomizes the start offset on every range loop, even within one run; "giữa các lần chạy" understates it. The Go 1 / 2012 claim itself is correct. — evidence: realWorldExample: "thứ tự duyệt một map được cố ý làm ngẫu nhiên giữa các lần chạy"

## tai-nguyen-va-phuong-thuc
### Technical errors (fix ALL)
- (none)
### Defects (fix only the cheap ones listed in the brief)
- [T1] Unflagged simplification: RFC 9110 §9.2.3 defines GET, HEAD and POST as cacheable (POST only with explicit freshness and Content-Location, rarely implemented). Same in practicePrompt: 'điều kiện để lưu đệm là an toàn'. Should say 'trong thực tế, bộ nhớ đệm chỉ lưu GET và HEAD'. — evidence: Vì vậy chỉ phương thức an toàn mới được lưu đệm.
- [T4] Status codes 200/201/204/404 drive the code and quiz Q5 but are not explained in this lesson; fine if an earlier lesson taught them, but nothing links back. — evidence: return daCo ? 200 : 201; ... return 204; ... return 404;
- [T6] The safe/idempotent matrix (GET, PUT, DELETE, POST, PATCH × safe/idempotent/cacheable) would be the natural visual and is missing; the top diagram is generic. — evidence: Main body visuals: comparison + code only; feynman sits in the collapsed section
- [T6] Repeated sentence across fields. — evidence: "Trả bản đã lưu nghĩa là yêu cầu không tới máy chủ" appears in sections[4] and practicePrompt explanation almost verbatim
- [T3] Verified: accurate case and directly on point. — evidence: Google Web Accelerator, 2005 ... trong đó có sản phẩm của 37signals

## xac-thuc-va-uy-quyen
### Technical errors (fix ALL)
- (none)
### Defects (fix only the cheap ones listed in the brief)
- [T6] The client-side-check idea is restated five times, and the 'định danh khó đoán' point three times (opening explanation, callout, quiz[4]). — evidence: 'Nút bị ẩn vẫn gọi được' appears in sections[4], aiLab segment 2, practicePrompt, quiz[3], keyTakeaways[3]
- [T6] The flow re-walks the runnable code block step by step. Its last step adds logging, which the lesson never teaches. — evidence: flow 'Hai cổng cho một yêu cầu: đơn 1042 của Bình'
- [T5] Good, but there is no exercise where the learner writes the missing owner check, even though the code block is a natural starter. — evidence: practice = aiLab spotError only
- [T2] Stated without the trade-off of when to prefer 403 vs 404; minor. — evidence: 'nhiều hệ thống chọn 404 để khỏi xác nhận bản ghi có tồn tại'
- [T6] The UI-is-not-a-barrier point appears in paragraph, aiLab, practicePrompt, quiz 4 and keyTakeaways; practicePrompt and quiz 4 test the same thing. — evidence: practicePrompt "Giao diện đã ẩn nút xoá..." vs quiz 4 "Kiểm tra quyền ở phía giao diện có giá trị gì?"
- [T6] The guessable-ID point is repeated three times in nearly the same words. — evidence: explanation "Định danh dễ đoán chỉ khiến việc khai thác dễ hơn"; callout "Đổi định danh số sang mã ngẫu nhiên cũng không vá được"; quiz 5
- [T5] Several distractors in quiz 2/4/5 are not mistakes a learner actually makes; easy to eliminate. — evidence: "Vì hệ thống buộc phải chuyển định danh về dạng số khi truy vấn"; "Vì số lượng đường dẫn quá lớn để kiểm tra hết trong một lần gọi"; "Không có giá trị gì nên tốt nhất là bỏ hẳn để mã gọn hơn"
- [T4] The flow re-walks the code example after the practice block instead of building toward it; closing link is just "Bài sau nói về...". — evidence: flow "Hai cổng cho một yêu cầu: đơn 1042 của Bình" placed after the aiLab
- [T5] No exercise where the learner writes the missing owner check, though the lesson has runnable JS that begs for it. — evidence: only practice block is aiLab spotError

## ma-hoa-duong-truyen
### Technical errors (fix ALL)
- where: explanation (opening) / openingOptions[2]
  quote: Nó không nói gì về việc trang web có lành mạnh hay không, chủ sở hữu là ai
  why wrong: True of DV certificates only; OV/EV certificates do attest the organisation's identity, so the distractor "Chủ sở hữu trang web là một doanh nghiệp có đăng ký hợp pháp" is not always false.
  suggested fix: Qualify: "Chứng chỉ phổ biến (DV, như của Let's Encrypt) chỉ chứng minh..."
### Defects (fix only the cheap ones listed in the brief)
- [T5] No hands-on task; some recall questions. — evidence: no exercise; Q2 "Ngoài việc giấu nội dung, mã hoá đường truyền còn giải quyết vấn đề gì?"
- [voice] Repeated across fields. — evidence: "Chứng chỉ chỉ chứng minh quyền kiểm soát tên miền" in explanation, keyTakeaways, summary.commonMistake, callout

## do-tre-va-bang-thong
### Technical errors (fix ALL)
- (none)
### Defects (fix only the cheap ones listed in the brief)
- [T4] The structure lives in bold lead-ins, so the headings do not form an argument chain. — evidence: the lesson has a single heading "Một phép tính cho biết nên tối ưu cái gì"; the remediation paragraph after the callout has none
- [T1] The bottleneck was ~30 API calls. A static copy of assets does not shorten their round trips unless the API itself moves closer, so the logic is loose. — evidence: scenario gop-goi → "Đặt bản sao tĩnh của tài nguyên ở máy chủ gần chi nhánh" → "thời gian tải xuống dưới một giây"
- [voice] The core contrast is repeated across six or more fields. — evidence: "Nâng băng thông không rút ngắn được vòng đi về" restated in whyItMatters, subtitle, lead, explanation, keyTakeaways[1], quiz 5, scenario
- [T5] A one-token fix (rtts *). The output still depends on understanding, but the task says 'Hãy viết hàm' when the function is already written. — evidence: exercise starter "return latency_ms + size_mb * 8 / mbps * 1000"
- [T6] Two definitions are chained with arrows as if they were steps. — evidence: diagram "Băng thông - ... → Độ trễ - ..."

## bo-nho-dem-va-lam-moi
### Technical errors (fix ALL)
- (none)
### Defects (fix only the cheap ones listed in the brief)
- [T4] The standard asks for an in-body common-mistake callout in lessons with code. — evidence: no callout labelled "Sai lầm thường gặp" / "Bẫy" in the body; the mistake lives only in summary.commonMistake
- [T6] Same point in two assessment items with the same explanation. — evidence: practicePrompt (TTL 1 giờ cho danh sách sản phẩm) and quiz Q4 (tồn kho vs mô tả chung một TTL)
- [T1] True for a server-side or CDN cache; a browser reload revalidates its own cache. The scenario does not say which tier holds the stale page. — evidence: scenario "nhac-khach": "Tải lại trang cũng chỉ lấy lại bản trong bộ nhớ đệm."
- [T6] Accurate (config value seen as invalid, every client queried the DB cluster, a feedback loop of deleted cache keys), but it is a thundering-herd/refill story more than a staleness one; the link could be one clause sharper. — evidence: realWorldExample Facebook 23/9/2010 tied to "làm mới"

## gioi-han-toc-do-goi
### Technical errors (fix ALL)
- (none)
### Defects (fix only the cheap ones listed in the brief)
- [T6] Same sentence in three fields. — evidence: "Hạn mức là van an toàn chứ không phải cách sửa" (sections[2]) / "Nó là van an toàn chứ không phải cách sửa" (Q5 explanation) / "Giới hạn bảo vệ hệ thống, không thay được việc sửa nguyên nhân" (keyTakeaways)
- [T6] The central idea is restated in seven places; the flow block mostly re-narrates sections[2]. — evidence: per-caller isolation stated in whyItMatters, explanation, diagram, sections[2], flow, summary.commonMistake and keyTakeaways[0]
- [T5] Two distractors say the same thing, so the question effectively has three options. — evidence: Q5 options "Một người gọi làm cạn tài nguyên của cả hệ thống" and "Lỗi của một khách hàng chặn mọi khách khác"
- [T2] Sliding window is never mentioned as the usual middle ground; minor gap, not an error. — evidence: Cách ngây thơ là đếm lời gọi trong mỗi phút đồng hồ ... (fixed window)
- [T3] Verified: limits, x-ratelimit-* headers and '403 hoặc 429' match GitHub's documentation. — evidence: GitHub cho mỗi người dùng đã xác thực 5.000 lời gọi mỗi giờ, còn lời gọi không xác thực chỉ 60 mỗi giờ

## goi-hai-lan-va-tinh-bat-bien
### Technical errors (fix ALL)
- (none)
### Defects (fix only the cheap ones listed in the brief)
- [T4] Only one heading for the whole lesson. The idempotency-key and atomic-claim mechanism has no heading of its own, so the headings alone do not outline the argument. — evidence: sections: lead (one sentence) → one heading → long paragraph → conceptTable → code → exercise → flow → scenario
- [T6] The table restates the paragraph's set/delete/increment examples without adding anything (a list-like block that repeats prose). — evidence: conceptTable 'Thao tác nào chịu được việc lặp' after the paragraph
- [T6] The same sentence is repeated across fields. — evidence: 'Sinh mã lúc bấm nút thì lần bấm thứ hai đã là một mã mới' in paragraph, flow step 0, quiz[2] explanation
- [T5] Only the balance line discriminates. This is acceptable, but the exercise is the simple sequential check and does not touch the atomic claim the code block stresses. — evidence: exercise expectedOutput second line 'Số mã đã xử lý: 2' is identical in starter output

## loi-tung-phan-va-ngat-mach
### Technical errors (fix ALL)
- (none)
### Defects (fix only the cheap ones listed in the brief)
- [T5] Three of five are definition/recall; no exercise. — evidence: Q2 "Cơ chế ngắt mạch hoạt động thế nào?"; Q3 "Tách biệt tài nguyên theo từng phụ thuộc để làm gì?"; Q4 "Suy giảm có kiểm soát nghĩa là gì?"
- [T4] Retry storm appears only in the scenario/paragraph. — evidence: no callout labelled as a common mistake in the body

## hang-doi-va-xu-ly-bat-dong-bo
### Technical errors (fix ALL)
- where: scenario node thu-lai
  quote: khi dịch vụ email sống lại, thư được gửi bù theo thứ tự
  why wrong: Retries with backoff on a standard queue do not preserve order, and the lesson's own realWorldExample says SQS standard order is only best effort ("thứ tự chỉ là cố gắng").
  suggested fix: "thư được gửi bù dần (không nhất thiết đúng thứ tự)" or drop "theo thứ tự".
### Defects (fix only the cheap ones listed in the brief)
- [voice] Reads as 'consistent latency'. The intended meaning is 'a window of eventual consistency'. — evidence: keyTakeaways[1] "Hàng đợi làm hệ thống bền hơn và đổi lại có độ trễ nhất quán."
- [T4] Idempotency is called 'tính bất biến', the name of lesson 27 (immutability). The callout in the same lesson says 'bài về gọi hai lần'. — evidence: quiz[2].explanation "bài toán gọi hai lần ở bài về tính bất biến"
- [T6] Dense. Visibility timeout, at-least-once, timeout trade-off, DLQ and metrics each deserve a step. — evidence: heading 1 is followed by one ~380-word paragraph block with five bolded sub-points
- [T5] The burst exercise is a one-liner once the hint is read. — evidence: exercise hint "dùng min(hang_doi, xu_ly_moi_giay)" gives the exact solution line

## su-kien-va-webhook
### Technical errors (fix ALL)
- (none)
### Defects (fix only the cheap ones listed in the brief)
- [T4] The whole mechanism sits under one heading in one block; 'trả lời nhanh' and the reconciliation path deserve their own heading. — evidence: sections[4] one paragraph carries five bold sub-points (ký, byte thô, chữ ký đúng chưa đủ, trả lời nhanh, gửi lại vẫn không đủ)
- [T6] The only visual is collapsed and duplicates the comparison; no flow shows the sign -> verify -> dedupe -> 200 -> queue path the lesson teaches. — evidence: feynman "Hỏi liên tục hay được báo" restates the visible comparison block
- [T5] The lesson's key point is that the timestamp must be inside the signature; the exercise drops it, so the replay window is never practised. — evidence: exercise ky(noi_dung) signs content only
- [T5] "cổng ra ngoài" suggests outbound; the constraint is that the receiver cannot expose an inbound public endpoint. — evidence: Quiz Q5 key "Khi bên nhận không mở được cổng ra ngoài"
- [T4] The parse-then-verify mistake is a natural candidate. — evidence: no "Sai lầm thường gặp" callout in the body

## phien-ban-api
### Technical errors (fix ALL)
- (none)
### Defects (fix only the cheap ones listed in the brief)
- [T4] The whole deprecation/sunset half of the lesson (callout, scenario, flow, three of five quiz questions) has no heading; the callout about Sunset sits between the first paragraph and the code heading. — evidence: Headings: "Thay đổi nào là phá vỡ: hỏi máy khách đã phát hành" → "Bốn thay đổi, một máy khách cũ: cái nào làm nó hỏng"
- [T4] Version placement (path vs header, Stripe) is buried as the fourth sub-paragraph of a block about what breaks. — evidence: sections[2] paragraph has five bold sub-paragraphs (breaking test, silent breakage, conditional safety, version placement, cost)
- [T5] The only code-reading question can be answered by recall from the body's printed output rather than by tracing. — evidence: Quiz Q1 code is the 'đổi kiểu' case of sections[5], whose comment already prints "# → đổi kiểu → ('Bút', '1200012000')"
- [T6] Same sentence in four fields. — evidence: "mỗi phiên bản còn sống là thêm một nhánh mã phải bảo trì" (explanation) / "Mỗi phiên bản còn sống là một chi phí. Một nhánh mã phải bảo trì" (sections[2]) / flow "mỗi phiên bản là một nhánh mã phải bảo trì" / keyTakeaways[0]
- [T6] Repeated phrase across quiz explanations. — evidence: "dùng người dùng thật làm công cụ kiểm thử" in Q3 and Q5 explanations

## do-luong-va-phan-vi
### Technical errors (fix ALL)
- where: opening explanation + diagram + sections[2] headline example
  quote: Một dịch vụ mà 99 phần trăm lần gọi trả về trong 50 mili giây còn 1 phần trăm mất 15 giây ... Vì thế phải đọc theo phân vị, tức là ngưỡng mà 95 hay 99 phần trăm số lần gọi nằm dưới.
  why wrong: With exactly 1% slow, p95 and p99 are both 50 ms under the lesson's own nearest-rank rule: element ceil(0.99n) is still a fast call. The lesson's chart encodes this correctly, with p99 = 50 at x = 1%. So the remedy offered for the headline example does not reveal the tail it describes; you need p99.9 (or a slow share above 1%). Diagram step 'Phân vị 99 giữ lại phần đuôi' repeats the implication.
  suggested fix: Make the slow share 2% (avg ≈ 350 ms, p99 = 15 s), or keep 1% and say p99.9 is what exposes it ('đúng 1% thì p99 vẫn là 50 ms - phải nhìn p99,9'), which also motivates the Dynamo 99.9 example.
- where: quiz[1].explanation
  quote: 145 là trung bình, bị một mẫu 1000 kéo lên gần gấp đôi trung vị
  why wrong: The median of the sample is 55; 145/55 ≈ 2.6, not "gần gấp đôi".
  suggested fix: "kéo lên gần gấp ba trung vị" (or "hơn gấp rưỡi" stated precisely: 145 so với 55).
### Defects (fix only the cheap ones listed in the brief)
- [T5] The TODO comments give the exact index expression, so the exercise can be completed by copying the comment into code. — evidence: starter: 'p50 = trung_binh  # TODO: lấy phần tử ở vị trí int(len * 0.5) - 1'
- [T4] All of the mechanism (definition, nearest-rank, 1−0.99^100, sample size, no averaging percentiles) sits under a single heading in one block. — evidence: sections: lead → one heading 'Trung bình xoá mất phần đuôi' → one 5-part paragraph
- [T6] Repeated across fields with no new angle. — evidence: 50 ms / 15 s / 200 ms example in opening explanation, paragraph, quiz[0] explanation, scenario; 63% in paragraph, quiz[2], keyTakeaways
- [T6] At s = 8000 and 5% slow, the mean goes 50 → ~448 ms, which is hardly 'rất ít'. p99 also stays flat up to 1%, which the caption does not mention. — evidence: chart caption: 'thấy trung bình nhích lên rất ít trong khi phân vị 99 vọt thẳng lên'
- [T4] Timeout-setting is only named in the lead/whyItMatters; the body never explains it, yet a quiz question and the practicePrompt both test it (and duplicate each other). — evidence: quiz 5 "Vì sao thời hạn chờ nên đặt dựa trên phân vị cao?" and practicePrompt on the same thing
- [T5] The exercise hands over the exact expression in the TODO; it can be passed by copying the comment with no understanding of percentiles. — evidence: starter "p50 = trung_binh  # TODO: lấy phần tử ở vị trí int(len * 0.5) - 1"
- [T4] All of the mechanism (nearest-rank, fan-out, sample size, not averaging percentiles) sits under one heading in one block. — evidence: single heading "Trung bình xoá mất phần đuôi" followed by one paragraph block of five bolded sub-parts
- [T6] The heavy-account tail idea is repeated in four fields. — evidence: "tài khoản có nhiều dữ liệu, mà đó nhiều khi là khách hàng lớn" (explanation), quiz 3 explanation, scenario, realWorldExample
- [T1] Minor inconsistency between subtitle and the worked example; also conflates calls with users. — evidence: subtitle "một phần trăm người dùng chờ mười giây" vs body "mất 15 giây ở một phần trăm"

## dau-vao-khong-dang-tin
### Technical errors (fix ALL)
- (none)
### Defects (fix only the cheap ones listed in the brief)
- [T5] Same question asked twice, plus the comparison block. — evidence: practicePrompt "Cách nào an toàn hơn khi kiểm tra dữ liệu đầu vào?" and quiz Q2 "Vì sao danh sách cho phép an toàn hơn danh sách cấm?"
- [T1] Python bool is an int, so tuoi: True passes - an unmentioned hole in a lesson about hostile input. — evidence: exercise "isinstance(d.get(\"tuoi\"), int)"
- [T5] Principle recall rather than diagnosis. — evidence: Q4 "Thông báo lỗi trả về cho bên ngoài nên như thế nào?"; Q5 "Nên kiểm tra dữ liệu đầu vào ở đâu?"

## on-tap-mang-va-dich-vu
### Technical errors (fix ALL)
- (none)
### Defects (fix only the cheap ones listed in the brief)
- [T5] Several distractors are not misconceptions a learner holds. As a review, all five items are recall 'vì sao' questions, with no diagnosis or application except the practicePrompt. — evidence: quiz[1] options "Vì máy chủ luôn xử lý mỗi yêu cầu ghi đúng hai lần để đối chiếu kết quả", "Vì thao tác ghi luôn được gửi kèm trong hai gói tin riêng biệt"; quiz[0] "Vì giao thức HTTP bắt buộc mọi yêu cầu phải khai báo thời hạn chờ"
- [T1] 1% × 15 s adds 150 ms. '≈200 ms' silently assumes a ~50 ms baseline that is never stated. — evidence: quiz[2].explanation "Một phần trăm lời gọi mất mười lăm giây chỉ đẩy trung bình lên khoảng 200 mili giây"
- [T6] Restates the three chặng sections almost point for point, and sits after the scenario. — evidence: final flow block (6 steps: tên miền → ... → đo bằng phân vị)
- [T2] Graceful degradation is assumed from lesson 54. The body only says 'hỏng từng phần thay vì hỏng toàn phần'. — evidence: "suy giảm có kiểm soát" in practicePrompt, quiz 4, summary.formula
- [voice] Mild repetition. — evidence: "Mạng không đáng tin" in openingOptions[0], summary.keyIdea and explanation

## case-tu-chi-so-den-trai-nghiem
### Technical errors (fix ALL)
- (none)
### Defects (fix only the cheap ones listed in the brief)
- [T4] Everything after it (RUM, percentiles, breakdown by stage, survivorship) has no heading, so the headings do not form an argument. — evidence: sections contain a single heading "Máy chủ và người dùng bấm hai đồng hồ khác nhau"
- [T3] Named but never shown; a 5-line JS snippet printing TTFB/LCP would turn the core recommendation into something the learner can run. — evidence: "Navigation Timing API (performance.getEntriesByType(\"navigation\"))"
- [T6] One idea restated across most fields; the closing restates the takeaways. — evidence: "số liệu đang đo sai chỗ" in keyTakeaways, summary.commonMistake, quiz Q3, the paragraph and the scenario; 120ms/4 giây repeated in comparison, scenario, flow, practicePrompt, Q5
- [T6] Doubled "hơn hơn" typo. The facts are right (Zacharias 2012, 1.2 MB -> 98 KB, average latency rose because new low-bandwidth users appeared). — evidence: realWorldExample "làm một trang xem video nhẹ hơn hơn mười lần"
- [T5] The explanation rebuts two distractors but not this one; all five quiz items are conceptual recall. — evidence: practicePrompt option "Kiểm tra lại công cụ giám sát xem có đang đo sai không"

## doc-chu-thich-va-tai-lieu-trong-ma
### Technical errors (fix ALL)
- (none)
### Defects (fix only the cheap ones listed in the brief)
- [T1] Unverified/likely false: comments are not the longest part of a codebase, and nothing in the lesson supports or explains 'phần dài nhất'. — evidence: title: "Đọc chú thích trong mã - phần dài nhất và ít người đọc nhất"
- [T4] The scenario rewards 'read the code' but the outcome is learned from commit and review history, so the choice and its consequence do not match. — evidence: choice "Đọc mã để xác nhận trước, coi chú thích là gợi ý" → node s3 "Lịch sử commit và cuộc tranh luận trong lượt rà soát cho thấy..."
- [T4] The three types are never listed under their heading; the reader reconstructs them from the code caption and the collapsed-adjacent flow. — evidence: heading "Ba loại chú thích đáng tìm khi đọc - và đáng viết trước khi rời đi" followed only by a code block
- [T5] Partly defensible distractors; asking the team is a reasonable first step in many teams. — evidence: practicePrompt options "Hỏi trong nhóm của đội xem có ai nhớ vì sao dòng đó tồn tại không" / "Giữ nguyên vì có thể nó đang xử lý một trường hợp mà bạn chưa nghĩ tới"
- [T3] Verified: V6 (1975) swtch/retu comment, Lions' commentary, Ritchie's later 'Odd Comments and Strange Doings in Unix'. — evidence: Unix bản 6 ... "You are not expected to understand this" ... Dennis Ritchie về sau viết hẳn một bài giải thích đoạn đó

## doc-do-phu-kiem-thu-theo-ty-trong
### Technical errors (fix ALL)
- (none)
### Defects (fix only the cheap ones listed in the brief)
- [T6] Dense; diff coverage and Goodhart deserve their own heading or paragraph. — evidence: sections[6] paragraph: five bolded sub-points (80% meaning, ratio, hidden location, diff coverage + trend, Goodhart) under one heading
- [T6] Repetition between body and quiz explanations. — evidence: 800/1000 vs 90/100 example in sections[6] and quiz[0] explanation; '70% đang tăng/giảm' in paragraph and quiz[3]
- [T4] Points to a lesson the learner may not have seen; the link is by name only. — evidence: quiz[3] explanation: 'cùng bài học với việc đọc tồn đọng hàng đợi bằng xu hướng'
- [T6] 'cố tình' (deliberately) is an odd personification for a ratio. — evidence: opening explanation: 'nó cố tình bỏ qua thứ quan trọng nhất'

## ket-qua-review-doc-truoc-ca-phan-ma
### Technical errors (fix ALL)
- (none)
### Defects (fix only the cheap ones listed in the brief)
- [T1] Overclaim stated absolutely; long threads are often bikeshedding over naming/style, not real trade-offs. — evidence: "Không ai cãi về chỗ chỉ có một cách đúng." (body, keyTakeaways, Q1)
- [voice] The same sentence six times. — evidence: "Kết bằng số đo thì kết luận còn đúng, kết vì hết thời gian thì nó sẽ quay lại" in explanation, diagram, Q2 option, keyTakeaways, comparison, flow
- [T5] Tests computing a median and filtering a list, tangential to reading review history. — evidence: exercise "Đo thời gian chờ và tìm lượt rà soát đáng đọc"
- [T5] Keyed answer is an opinion defensible only by the lesson's assertion. — evidence: Q5 "Chỉ số nào từ lịch sử rà soát đáng theo dõi nhất?"
- [T6] Generic process steps; adds little beyond the text. — evidence: flow "Từ một cuộc tranh cãi đến chú thích cạnh mã"
