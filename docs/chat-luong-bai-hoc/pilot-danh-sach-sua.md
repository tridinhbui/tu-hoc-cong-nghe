## viet-pipeline-dau-tien
### Technical errors (fix ALL)
- where: sections[1] code caption
  quote: test và build phải checkout, cài thư viện lại từ đầu vì mỗi job một máy
  why wrong: In the YAML shown, build only checks out and runs docker build; it never installs libraries (no setup-node / npm ci). Only test reinstalls.
  suggested fix: "test phải checkout và npm ci lại từ đầu, build phải checkout lại..."
- where: sections[5] scenario node 'gop'
  quote: Chỉ còn một máy, các bước vẫn chạy tuần tự, nên không nhanh hơn.
  why wrong: The starting pipeline is already fully serial via needs, so merging into one job removes three runner start-ups and repeated checkout/npm ci; it is somewhat faster, not equal. The real cost is losing parallelism and per-job failure visibility.
  suggested fix: "Nhanh hơn chút vì bớt khởi động máy, nhưng mất hẳn khả năng chạy song song..."
- where: quiz[2] explanation
  quote: deploy nêu build, build nêu lint, cả hai đều xanh
  why wrong: The question only states lint green and test red; build's result is never given, so the explanation asserts a premise the question did not supply.
  suggested fix: Add "build xanh" to the question stem.
- where: sections[exercise].expectedOutput / task
  quote: Đường tới hạn: lint -> test -> deploy
  why wrong: The job graph has two critical paths of 8 minutes (lint->test->deploy and lint->build->scan->deploy). The task only asks for 'đường tới hạn (chuỗi job dài nhất)' with no tie rule, so a correct solution using >= instead of > prints 'lint -> build -> scan -> deploy' (verified by running it) and gets marked wrong. The tie is only mentioned in the explanation, which shows after passing.
  suggested fix: State the tie rule in the task ('khi hai job chờ xong cùng lúc, lấy job đứng trước trong danh sách can'), or change one duration so the critical path is unique (e.g. scan 1 minute).
- where: sections[code].caption
  quote: test và build phải checkout, cài thư viện lại từ đầu vì mỗi job một máy
  why wrong: In the YAML shown, build does not install libraries: it runs only checkout and docker build. The caption describes something the code does not do.
  suggested fix: 'test phải checkout và npm ci lại từ đầu, build phải checkout lại'.
- where: explanation (opening)
  quote: Trong phần lớn hệ CI, các job mặc định chạy song song trên các máy riêng
  why wrong: Over-generalised: GitLab runs stages one after another by default and Jenkins runs stages in sequence. The claim holds for GitHub Actions, which is what the lesson actually teaches.
  suggested fix: 'Trong GitHub Actions (và nhiều hệ CI khác)...'
### Defects (fix the cheap ones: repetition across fields, true-ish distractors, concepts quizzed but not taught, misleading hints)
- [T4] No headings at all; the four concepts live as bold run-ins inside one five-paragraph lead, so headings cannot form an argument outline. — evidence: sections: lead, code, callout, exercise, flow, scenario, closing - no heading block
- [T6/voice] Flow re-tells the code comments and the lead nearly line by line; adds no new mechanism. — evidence: flow step 'test và build chạy song song' / 'deploy chờ cả hai' / 'Điều kiện nhánh'
- [voice] Drops deploy from the critical path it is describing. — evidence: scenario 'if' ending: "Đường tới hạn giờ là lint rồi tới job dài hơn trong test và build"
- [T4] The lesson has no headings at all, so there is no heading chain to read as an outline (§2 rule 2). All the conceptual teaching sits in one five-paragraph lead. — evidence: sections: lead, code, callout, exercise, flow, scenario, closing — no heading block
- [T4/T6] The flow repeats, step by step, what the lead and the code comments already said (lint first, test/build in parallel, deploy needs both, if main). It comes after the exercise and adds no new mechanism. — evidence: flow 'Một lần đẩy mã đi qua pipeline' after the exercise
- [T1] Leaves out deploy, which is part of the critical path. — evidence: scenario 'if' ending: 'Đường tới hạn giờ là lint rồi tới job dài hơn trong test và build'
- [T6] The lead does the job of a whole body section. It renders as a long wall in lead styling, with bold terms standing in for headings. — evidence: lead text with **Sự kiện (trigger)** / **Job** / **Bước (step)** / **needs** paragraphs
- [Voice] The closing restates keyIdea instead of adding a new angle. 'Job song song, bước tuần tự' is repeated in explanation, diagram, lead, Q1, takeaways and flow. — evidence: keyIdea 'Pipeline là một đồ thị job; thời gian của nó là đường dài nhất trong đồ thị.' vs closing 'Đọc pipeline như một đồ thị: cái gì song song, cái gì phải chờ, và đường nào dài nhất.'

## doc-thong-bao-loi-va-stack-trace
### Technical errors (fix ALL)
- where: quiz[4] explanation
  quote: Câu trả lời nằm ngay dòng trên - os.environ.get trả None khi chưa đặt APP_CONFIG
  why wrong: The question shows only the traceback; cau_hinh.py source, os.environ.get and APP_CONFIG appear nowhere. The explanation states as fact a cause the learner was never given.
  suggested fix: Either show the two lines of cau_hinh.py in the question, or phrase it as "ví dụ, nếu raw lấy từ os.environ.get..."
- where: quiz[4] question traceback
  quote: File "/app/main.py", line 4, in khoi_dong\n    cfg = doc_cau_hinh()
  why wrong: Minor: Python 3.13 (the version named) prints ~~~^^ caret lines under partial-line calls, as the lesson's own code block shows; the quiz trace omits them. Not wrong in substance.
  suggested fix: Optional: add the caret lines or say the trace is shortened.
### Defects (fix the cheap ones: repetition across fields, true-ish distractors, concepts quizzed but not taught, misleading hints)
- [T4] No headings; mechanism sits in a five-paragraph lead. — evidence: sections: lead, code, conceptTable, exercise, flow, scenario, closing - no heading block
- [shape §2] No in-body 'Sai lầm thường gặp'/'Bẫy' callout; the '?.' masking trap exists only in a flow detail. — evidence: no callout block in sections
- [voice (repeat)] Same procedure stated six times; flow adds little beyond the annotated code block. — evidence: explanation, diagram, lead para 5, flow, keyTakeaways[0-1], summary.formula all say "đọc thông điệp → bỏ khung thư viện → khung đầu tiên của bạn"

## go-loi-bang-log-va-ma-yeu-cau
### Technical errors (fix ALL)
- where: sections[0] lead
  quote: Lọc theo tên người dùng thì hỏng ngay ở dịch vụ thứ hai, vì nó không biết người dùng là ai.
  why wrong: Stated as universal; downstream services often do receive a user id (JWT, header). The real problem is that it is not on every line and one user has many requests, as the opening explanation says.
  suggested fix: "...thường hỏng ở dịch vụ sau, vì không phải dịch vụ nào cũng ghi người dùng, và một người có nhiều yêu cầu."
- where: explanation (opening)
  quote: Mã yêu cầu (request id, hay trace id)
  why wrong: Equates request id with OpenTelemetry trace id; the lead calls it correlation id. A trace id is a related but distinct concept (with spans), so the equivalence is loose.
  suggested fix: "(request id / correlation id; trong tracing là trace id)"
- where: sections[4] flow step 3
  quote: Khi gọi dịch vụ thanh toán, mã đi theo header x-request-id.
  why wrong: The lesson's code forwards the id to xuatVe (dịch vụ xuất vé), not payment; small inconsistency between text and code.
  suggested fix: "Khi gọi dịch vụ xuất vé..."
### Defects (fix the cheap ones: repetition across fields, true-ish distractors, concepts quizzed but not taught, misleading hints)
- [T5] a1's lines are already in luc order in the data (only c3 is out of order), so a solution without sort passes; the sorting skill is not tested. Set-dedupe is also untested (one error line). — evidence: exercise hint: "Log từ nhiều dịch vụ không đến theo thứ tự: sắp lại theo luc."
- [T5 / taught-in-quiz] The add-log/redeploy/wait loop appears only in the quiz explanation, not in the body. — evidence: quiz[3] correct: "Thêm log ở những điểm quyết định còn thiếu, triển khai, và chờ lần sau"
- [T4] No headings; structured logging, levels, boundaries and secrets packed into one four-paragraph block. — evidence: sections: lead, code, paragraph, exercise, flow, scenario, closing - no heading
- [voice (repeat)] Closing repeats whyItMatters nearly verbatim (§2 rule 3); flow step 5 says it a third time. — evidence: whyItMatters: "biến hàng triệu dòng rời rạc thành câu chuyện của đúng một yêu cầu bị lỗi" / closing: "biến hàng triệu dòng log thành câu chuyện của đúng một người dùng"

## chi-phi-va-cache-cho-llm
### Technical errors (fix ALL)
- where: quiz[2] explanation
  quote: toLowerCase hạ cả chữ có dấu ("HOÀN" thành "hoàn"), nên cặp đầu cho cùng một khoá.
  why wrong: correct is 2 (the "  HOÀN TIỀN   mấy ngày? " pair). The first pair (option 0) is the trailing-question-mark pair, which does NOT give the same key. The positional reference was evidently written before balanceLessonQuizzes reordered options, so the explanation now asserts a wrong option is correct.
  suggested fix: Replace "cặp đầu" with a content reference: "nên cặp có chữ hoa và khoảng trắng thừa cho cùng một khoá."
### Defects (fix the cheap ones: repetition across fields, true-ish distractors, concepts quizzed but not taught, misleading hints)
- [T4] The prompt-caching prefix block sits under the normalization heading; the topic jumps back to something introduced two blocks earlier. — evidence: heading "Chuẩn hoá khoá: trúng nhiều hơn, không trả nhầm" followed by exercise, callout, then the prompt-caching layout code
- [voice (repeat)] Quiz explanations copy body sentences; the 50%/80% and 'trước giờ trưa' alert appears in paragraph, quiz[4] and flow. — evidence: quiz[0] explanation: "Đổi prompt_version hay model_id mà khoá không đổi thì cache tiếp tục trả kết quả của bản cũ" vs paragraph: "...thì cache tiếp tục trả câu trả lời của bản cũ"
- [T6] Flow restates the layer-ordering paragraph step by step without adding mechanism. — evidence: flow 'Một câu hỏi lặp lại đi qua các lớp giữ chi phí'

## image-nho-va-an-toan
### Technical errors (fix ALL)
- where: sections[6] flow step 4
  quote: Chỉ node_modules và dist được chép sang.
  why wrong: The lesson's Dockerfile also copies package.json (and the caption says three COPY layers). Text and code disagree.
  suggested fix: "Chỉ package.json, node_modules và dist được chép sang."
- where: quiz[2] explanation
  quote: Hôm nay là Node 22, tháng sau có thể là 24
  why wrong: node:latest tracks the Current line, odd majors included, so it would move 22 → 23, not straight to 24. Illustrative, but imprecise.
  suggested fix: "tháng sau có thể là bản lớn tiếp theo" (as the body already says).
### Defects (fix the cheap ones: repetition across fields, true-ish distractors, concepts quizzed but not taught, misleading hints)
- [T5] The test data never separates the two: dfTot has USER after the last FROM and dfXau has none, so the naive 'any USER line' check also produces the expected output. The rule the exercise stresses is untested; a fixture with USER only in the build stage is needed. — evidence: exercise explanation: "kiểm 'có dòng USER ở đâu đó' là sai"
- [voice (repeat)] Three quiz explanations copy body paragraph sentences instead of teaching something new about the wrong options. — evidence: quiz[1], quiz[2], quiz[4] explanations, e.g. "Ít gói hơn nghĩa là ít lỗ hổng phải vá và ít công cụ cho kẻ..."
- [shape §2] No labelled 'Bẫy'/'Sai lầm' callout in body; the delete-in-later-layer trap is a bold run-in inside the lead. — evidence: callout label "Quét lỗ hổng"
- [T4] Layers and multi-stage builds live in a four-paragraph lead; only one heading. — evidence: single heading "Nhỏ rồi, còn phải ít quyền và dựng lại được y hệt"

## sql-nang-cao-join-va-window-function
### Technical errors (fix ALL)
- where: sections[5] comparison.right
  quote: cùng chi nhánh, và nếu có ORDER BY thì chỉ tới dòng hiện tại
  why wrong: The default frame with ORDER BY is RANGE ... CURRENT ROW, which includes tied peer rows, not just rows up to the current one. Not shown in the example (months have no ties), but a learner who runs SUM ... ORDER BY revenue on the HN ties gets 210 on both 80 rows. This is a simplification the lesson does not flag (minor).
  suggested fix: Add 'tới dòng hiện tại (kể cả các dòng hoà với nó)' or name ROWS vs RANGE in one clause.
- where: quiz[0] options[3]
  quote: LEFT JOIN sẽ tự động loại bỏ những dòng có giá trị rỗng ở cột khóa của bảng bên phải
  why wrong: One reading of this is partly true: right-table rows whose key is NULL never match, so they never appear in a LEFT JOIN result. The distractor is ambiguous instead of plainly wrong (minor; the keyed answer is still the best one). The EN explanation then says 'nulls in the right-hand key are exactly what LEFT JOIN preserves', which is true only of NULLs that unmatched left rows produce in the output.
  suggested fix: Reword the distractor so it is clearly wrong, e.g. 'loại các dòng bên trái không tìm thấy dòng khớp bên phải'.
### Defects (fix the cheap ones: repetition across fields, true-ish distractors, concepts quizzed but not taught, misleading hints)
- [T6/voice] The 'silent, looks normal' idea is said four times across explanation, the callout (twice) and the quiz. The duplication example also appears in both explanation and callout. — evidence: "Đây là lỗi âm thầm nguy hiểm nhất trong SQL, vì kết quả vẫn là một bảng trông hoàn toàn bình thường" / callout "Bảng kết quả trông hoàn toàn bình thường." / quiz[4] "kết quả vẫn trông hoàn toàn bình thường"
- [T4] About 150 words of new concepts sit in a caption. The lesson has only two headings, and LAG and percent-share are never shown running. — evidence: code caption carries execution order, 'không viết được WHERE rnk = 1', WITH filtering, LAG and share-of-total
- [T1/voice] Unsupported superlatives. — evidence: "window function là câu hỏi xuất hiện thường xuyên nhất"; application "bạn đã qua phần lớn câu hỏi SQL trong phỏng vấn"
- [T5] Close to a filler distractor. 'Xóa dòng trùng' is also a classic ROW_NUMBER() window use, which weakens the contrast. — evidence: quiz[2] "Đổi tên các cột của bảng kết quả sang tiếng Việt trước khi xuất ra tệp báo cáo"
- [T6] The chart is two straight lines and adds little to the 330-vs-180 worked example. The diagram is a generic list of labels. — evidence: chart expr "that*x" vs "that"
- [EN translation] The EN explanations refute the distractors and the VI ones do not. This is content drift, not a key mismatch. All 5 quiz questions, the practicePrompt and openingOptions carry the same meaning at the Vietnamese correct index. All 10 section types line up (lead, heading, conceptTable, callout, heading, comparison, code, sim, chart, closing). Decimals are English style (3.50, 100.0). — evidence: EN quiz[0..4].explanation add sentences such as "Neither form is faster by construction, neither needs a primary key on the left..."

## may-ao-lam-gi-tu-ma-nguon-toi-lenh-may
### Technical errors (fix ALL)
- where: practicePrompt options[0] + explanation
  quote: Đường gọi vốn đơn điệu về kiểu nay có hai kiểu, nên tối ưu gắn thẳng bị huỷ ... kéo theo huỷ tối ưu và mất inlining
  why wrong: This contradicts the lesson's own body: 'chỗ gọi đa hình (polymorphic) phải rẽ nhánh theo từng bố cục, và từ năm bố cục trở lên - V8 gọi là megamorphic - thì thường không gắn thẳng được nữa'. With two maps the site deopts once and is then reoptimized as polymorphic, and TurboFan still inlines polymorphic sites. The keyed option is still the best of the four, so this is non-critical.
  suggested fix: Say 'bị huỷ tối ưu một lần và biên dịch lại với giả định rộng hơn' and drop 'mất inlining' for the two-type case.
- where: sections[9] scenario node 'do' choice
  quote: Phép đo thiếu giai đoạn làm nóng
  why wrong: The symptom is first-use slowness hidden inside a 20-call average. Adding a warm-up phase would hide the first call even more. The node the choice leads to ('tách các lần gọi đầu') and the good ending ('báo riêng lần đầu') are about separating the phases, so the choice label contradicts the path it leads to.
  suggested fix: Label it 'Phép đo trộn lần gọi đầu (còn thông dịch) với các lần đã biên dịch'.
- where: sections[6] paragraph
  quote: Trình biên dịch trước (AOT) như của C hay Go sinh lệnh máy trước khi chạy, nên chỉ được tối ưu theo thứ CÓ THỂ xảy ra
  why wrong: PGO (profile-guided optimization) exists for both C (GCC/Clang) and Go (since 1.21). The unqualified contrast is overstated (minor).
  suggested fix: Add 'trừ khi dùng PGO, và khi đó hồ sơ là của một lần chạy mẫu chứ không phải lần đang chạy'.
### Defects (fix the cheap ones: repetition across fields, true-ish distractors, concepts quizzed but not taught, misleading hints)
- [T6/voice] Near-verbatim repeat. whyItMatters, subtitle and summary.keyIdea also all restate 'những lớp bạn không nhìn thấy'. — evidence: summary.action "Kiểm xem phép đo hiệu năng của bạn có giai đoạn làm nóng không." vs application.message "Kiểm xem phép đo hiệu năng của bạn có giai đoạn làm nóng không, và nó dài bao nhiêu lượt lặp."
- [T4] About 350 words in one block, with the HotSpot thresholds (35/325 byte) and the megamorphic count arriving all at once. It is dense rather than stepped. — evidence: sections[6] paragraph with four bold-labelled sub-paragraphs (Vì sao phải đặt cược / Gắn thẳng / Huỷ tối ưu / Hệ quả)
- [T5] A one-token slice. The task passes the starter and fails it correctly, but it tests list slicing more than understanding the JIT. The other practice block (scenario) is collapsed. — evidence: exercise: starter `warm = costs` -> solution `warm = costs[WARMUP:]`
- [T5] This is also a true direct benefit, and the explanation does not refute it. — evidence: quiz[3] options[3] "Vì nó giảm số lượng khung ngăn xếp (stack frame) cần tạo ra"

## bon-chi-so-cach-doi-lam-viec
### Technical errors (fix ALL)
- where: quiz[3]
  quote: correct: "Vì bối cảnh khác nhau, và so sánh biến chúng thành mục tiêu bị tối ưu riêng"; distractor "Vì các đội làm việc trên hệ thống có độ phức tạp khác nhau nên không công bằng"; explanation "Ba lý do kia đều thật nhưng chúng có thể giảm bớt bằng cách chuẩn hoá định nghĩa"
  why wrong: Different system complexity IS a 'bối cảnh khác nhau', so the distractor is a subset of the keyed option. Standardising definitions cannot remove differences in system complexity, so the explanation's refutation is false for that option. A learner who understood the material can be marked wrong.
  suggested fix: Make the distractor plainly different from the keyed claim (or drop 'bối cảnh khác nhau' from the key), and stop claiming all three distractors are fixable by standardising definitions.
- where: practicePrompt explanation
  quote: Phản đối thẳng thì bỏ mất một mục tiêu hợp lý
  why wrong: This calls a 'double deployment frequency' target reasonable, which contradicts the lesson's own closing ('đừng đặt mục tiêu cho từng con số') and quiz[4]'s explanation ('Đặt mục tiêu cho từng cái là cách nhanh nhất để mất giá trị đó').
  suggested fix: Say 'bỏ mất ý định hợp lý phía sau (muốn giao nhanh hơn)' instead of calling the target itself reasonable.
- where: quiz[0].explanation
  quote: Lựa chọn “Vì đội phát hành…” cũng đúng về mặt tương quan nhưng nó đảo nhân quả: quy trình tự động tốt là điều kiện để phát hành thường xuyên, không phải hệ quả của nó.
  why wrong: The option claims that better test automation causes lower failure rates. It does not claim that frequent release causes automation, so nothing is 'reversed'. The explanation's own premise (automation enables frequent release) makes automation a common cause of both, which supports the option as an explanation of the correlation. DORA research itself names technical capabilities such as test automation and CI as drivers of both throughput and stability. The distractor is a defensible answer and the reason given for rejecting it is wrong.
  suggested fix: Replace distractor B with a real misconception (e.g. 'Vì đội phát hành nhiều không đếm các lần vá nóng là hỏng'), or rewrite the explanation to say automation is a shared cause and the question asks for the mechanism of small batches.
- where: quiz[3].explanation
  quote: Ba lý do kia đều thật nhưng chúng có thể giảm bớt bằng cách chuẩn hoá định nghĩa.
  why wrong: Only option B (different time-boundary definitions) can be reduced by standardising definitions. Option A (internal competition hurting collaboration) and option C (systems of different complexity) have nothing to do with definitions. The explanation also concedes that all three distractors are true, so the question has no wrong distractors.
  suggested fix: Rewrite A and C as real misconceptions, e.g. 'Vì DORA cấm công bố số giữa các đội', or 'Vì đội nhỏ luôn có tần suất cao hơn đội lớn'.
### Defects (fix the cheap ones: repetition across fields, true-ish distractors, concepts quizzed but not taught, misleading hints)
- [T6/voice] One idea repeated six times. realWorldExample is nearly a copy of the comparison block, and whyItMatters ≈ lead ≈ summary.keyIdea. — evidence: "Mỗi cặp là đối trọng của cặp kia" appears in realWorldExample, quiz[1] option + explanation, keyTakeaways, the paragraph after the comparison, and feynman.oneLiner
- [T4] The concept is tested on reasons (context, Goodhart across teams) that the body never teaches. — evidence: quiz[3]/[4] test 'không so giữa các đội'; the body only says it in closing: "Đừng so giữa các đội"
- [T4] The worked example and the limits sit under a heading about something else. — evidence: paragraph under heading "Đo riêng một nhóm thì nhóm kia trượt" also holds **Tính thử cho một tháng** and **Giới hạn của chúng**
- [T6] There is no chart or flow showing the speed/stability relationship. The diagram is a generic list. — evidence: main body visuals: conceptTable, comparison; feynman is collapsed
- [T1 (omission)] Current DORA reports add reliability (2021) and rework rate (2024). A one-line note would keep this from going stale. — evidence: "Bốn chỉ số DORA"
- [voice] Filler. — evidence: lead "và đó là điều đáng ngạc nhiên nhất về chúng"
- [T5] Three of five questions use distractors that are true statements, which breaks AGENTS.md rule 3. The worked calculation (3/40 = 7.5%, median 45 minutes) is never tested. — evidence: Q4 explanation 'Ba lý do kia đều thật'; Q1 explanation concedes option B 'cũng đúng'; Q2 option 'Vì mỗi con số phản ánh một khía cạnh khác nhau nên bỏ cái nào cũng thiếu' is also true
- [T4/T2] The quiz tests a reason the body never teaches. — evidence: Q4 'Vì sao không nên dùng bốn con số này để so sánh giữa các đội?' — body only says in closing 'Đừng so giữa các đội'
- [T2] The lesson says the two groups do not trade off, then says pushing one pulls the other down. The difference between real improvement and gaming a metric is only implied ('một chỉ số thành mục tiêu thì nó bị tối ưu'). It is never reconciled explicitly, and Goodhart's law is not named. — evidence: callout 'Hai nhóm không đánh đổi nhau' vs comparison 'Chỉ đo tốc độ: ... tỷ lệ hỏng tăng'
- [Voice] Near-verbatim duplicate across two fields. 'Đội chỉ đo tần suất sẽ đẩy mọi thứ ra nhanh và tỷ lệ hỏng tăng' and 'mỗi cặp là đối trọng của cặp kia' each recur in realWorldExample, comparison, Q2, keyTakeaways, paragraph, feynman and scenario. — evidence: whyItMatters 'Cuộc tranh luận đi nhanh hay đi chắc kéo dài trong mọi đội, và bốn con số này cho thấy nó là một câu hỏi sai' vs lead 'Cuộc tranh luận đi nhanh hay đi chắc kéo dài trong mọi đội. Bốn con số trong bài này cho thấy nó là một câu hỏi sai'
- [T3] The 'real-world example' is a restatement of the comparison block, with no company, team or real data. The DORA research is mentioned but no actual finding or figure is cited. — evidence: realWorldExample.company: 'Đo một nhóm thì nhóm kia tụt'
- [T6] The only visual-type block sits in the collapsed section, and its analogy is muddled: brakes are not a gauge, and 'trips per day' is not a dashboard dial. The main body has no flow or chart showing small batch → lower CFR and shorter restore time. — evidence: feynman intro 'Một tài xế chỉ nhìn phanh ... Lái giỏi là nhìn cả bốn đồng hồ cùng lúc' with rows 'Số chuyến đi mỗi ngày'

## cac-tang-kiem-thu
### Technical errors (fix ALL)
### Defects (fix the cheap ones: repetition across fields, true-ish distractors, concepts quizzed but not taught, misleading hints)
- [T1 (minor)] Component and visual-regression tests can catch this too. A slight absolute, not scored as an error. — evidence: "chỉ bài đầu cuối thấy nút Thanh toán bị che mất"
- [T6/voice] The same thesis is stated five times. realWorldExample duplicates the flaky callout. The phrase "biến mọi lần dọn mã thành một khoản chi phí, và dần dần không ai dọn nữa" appears in both the code caption and the practicePrompt explanation. — evidence: subtitle, whyItMatters, lead, summary.keyIdea "chỉ có giá trị khi nó nhanh và đáng tin tới mức người ta thật sự chạy", closing "Bộ kiểm thử tốt là bộ được chạy"
- [T3] The implementation-coupled counter-example, tested in quiz[2] and the practicePrompt, is only described and never shown as code. There is no exercise although the lesson has runnable code. — evidence: caption: "Một bài bám vào cách làm, ví dụ kiểm rằng hàm đã gọi một hàm phụ tinh_nguong() đúng một lần"
- [T4] Dense. The pyramid's limits and the trophy are packed into the tail of one block. — evidence: sections[4] paragraph with six sub-paragraphs (Tốc độ / Độ mong manh / Độ rõ / Đổi lại / Giới hạn)
- [T5] Recall-level questions. The code-reading question (quiz[0]) is good: verified AssertionError on the second assert. — evidence: quiz[2] "Bài kiểm thử nên khẳng định điều gì?", quiz[4] "Bộ kiểm thử chạy quá lâu dẫn tới hậu quả gì?"

## ham-dong-goi-mot-viec
### Technical errors (fix ALL)
- where: quiz[0] explanation (and distractor options[1])
  quote: Gọi hàm thực ra tốn thêm một chút chi phí chứ không nhanh hơn
  why wrong: In CPython, the lesson's own language, the same loop runs faster inside a function than at module level, because locals use fast slot access instead of dict lookups for globals. Measured on Python 3.13.7: module 0.265 s vs function 0.109 s for 5M iterations. The distractor 'Chương trình chạy nhanh hơn vì trình dịch tối ưu tốt hơn cho mã nằm trong hàm' is therefore partly true, and the explanation teaches the opposite. The keyed 'lợi ích lớn nhất' is still right, so this is non-critical.
  suggested fix: Rewrite the distractor so it is plainly false (e.g. 'bộ nhớ giảm vì mã trong hàm được nén') and drop or qualify the speed claim in the explanation.
- where: subtitle
  quote: Cách duy nhất để một chương trình lớn lên mà không sụp
  why wrong: Modules, types and classes also do this. The 'duy nhất' is an overclaim (minor).
  suggested fix: "Cách đầu tiên ..."
### Defects (fix the cheap ones: repetition across fields, true-ish distractors, concepts quizzed but not taught, misleading hints)
- [T5] Hint 2 is the full solution. The output can also be reached with no function at all, by fixing the three copies and pasting two more print lines, which is exactly the anti-skill the lesson warns against. Starter fails and solution passes (verified). — evidence: exercise expectedOutput is 5 printed lines; hint 2: "Viết def chao(ten): với return \"Xin chào, \" + ten.strip().title() + \"!\", xoá ba đoạn chép, rồi for ten in khach: print(chao(ten))."
- [T5] An absurd distractor. quiz[1] 'Càng nhiều càng tốt' and quiz[2] (a definition) are weak too. quiz[4] is a good code-reading question (55 verified, with true distractor arithmetic). — evidence: openingOptions[3] "Trình soạn thảo sẽ báo lỗi trùng lặp và từ chối lưu tệp mã nguồn lại"
- [T6/voice] Near-verbatim. The tinhTongDonHang paragraph and the practicePrompt explanation are also near-verbatim, as are whyItMatters and the lead ('công cụ đầu tiên ... quan trọng nhất'). summary.keyIdea ≈ closing[0] ≈ realWorldExample. — evidence: explanation "Khi quy định thuế đổi, bạn sửa ba chỗ và quên chỗ thứ tư, rồi chương trình cho hai kết quả khác nhau tuỳ đường người dùng đi vào" vs sections[2] "Quy định thuế đổi, bạn sửa ba chỗ, quên chỗ thứ tư - và chương trình cho hai kết quả khác nhau tuỳ đường người dùng đi vào"
- [T2] It never says when not to extract a function (premature abstraction, two call sites that will diverge), so 'khi nào/giới hạn' is missing. — evidence: no limit / when-not section
- [T4] Ends in a list-like run, and the '> 5 tham số' idea is said twice. — evidence: heading → comparison → paragraph → list → exercise; the parameter-count rule appears in both the conceptTable and the list

## sap-xep-tron-va-sap-xep-nhanh
### Technical errors (fix ALL)
- where: closing.lines[0] (and realWorldExample.description)
  quote: Thư viện chuẩn hiện đại là bản lai của cả ba: sắp xếp nhanh cho phần lớn việc, sắp xếp chèn cho mảng con nhỏ, và một thuật toán có bảo đảm
  why wrong: Overgeneralised and unhedged in the closing. That describes introsort/pdqsort (C++ std::sort, Go, Rust sort_unstable), but Python list.sort, Java Arrays.sort for objects and V8 Array.prototype.sort use Timsort, which is merge-based (merge + insertion), not quicksort. realWorldExample hedges with 'thường' but still says quicksort does most of the work.
  suggested fix: Say 'many standard libraries' and name both families: introsort/pdqsort (quick + insertion + heap) for unstable in-memory sorts; Timsort (merge + insertion) where a stable sort is required, which also reinforces the lesson's stability point.
### Defects (fix the cheap ones: repetition across fields, true-ish distractors, concepts quizzed but not taught, misleading hints)
- [T6] Two Vietnamese words for pivot, and the English term 'pivot' never appears to tie them together. — evidence: Body uses 'mốc' throughout; exercise and quiz Q1 use 'chốt' ('chốt là a[0]', 'cái giá của chốt tồi')
- [T6] §6 lists 'bộ đệm' on its own as a fail; it should be 'cache'. — evidence: 'tận dụng bộ đệm rất tốt' / 'thân thiện bộ đệm'
- [T6] Near-verbatim repetition across fields. — evidence: whyItMatters 'bậc độ phức tạp chưa quyết định xong lựa chọn' repeated in callout 'bằng chứng rõ nhất rằng bậc độ phức tạp chưa quyết định xong lựa chọn'; whyItMatters/lead both 'khuôn hình ... xuất hiện lại ở rất nhiều bài toán khác'
- [T6] Dense. The only visual block, feynman, sits in the collapsed section, so the main body has no flow/chart showing partitioning or merging. — evidence: callout 'Cùng bậc, khác lựa chọn' runs to four paragraphs of complexity bounds
- [T5] With the lesson's own first-element pivot this is literally a worst case. The explanation handles it, but the option can be argued correct. — evidence: Q2 distractor 'Khi dữ liệu đã được sắp xếp ngược, vì khi đó mốc nào cũng rơi vào phần tử lớn nhất của đoạn'
- [T2] In-place partitioning is named as the reason quicksort wins but is never shown step by step. The caveat in §4.9 is met in prose only. — evidence: 'Bản dùng thật phân hoạch TẠI CHỖ (cách Lomuto hoặc Hoare)'

## danh-sach-kiem-suc-khoe-nghe-nghiep
### Technical errors (fix ALL)
- where: flow step 'Chọn đúng một'.detail
  quote: Mục điểm thấp nhất, hoặc mục rẻ nhất để sửa.
  why wrong: Contradicts the lesson's own decision rule. The practicePrompt explanation says 'chọn nó bất kể điểm là sửa chỗ đang ổn', and the exercise encodes 'lowest score, tie goes to the one-time fix'. The flow offers 'cheapest' as an equal alternative.
  suggested fix: 'Mục điểm thấp nhất; hoà điểm thì chọn mục chỉ cần làm một lần.'
- where: flow step 'Hỏi bốn câu'.detail
  quote: Mỗi câu một cái gật hoặc lắc đầu, đừng viết luận.
  why wrong: Yes/no answers contradict the next step 'Chấm điểm thật', the 1–5 scores in the exercise, and the paragraph's trend argument ('4, 4, 3, 2 qua bốn tuần'). A yes/no answer cannot produce a lowest score or a trend.
  suggested fix: 'Mỗi câu chấm một điểm từ 1 đến 5, đừng viết luận.'
- where: quiz[1].explanation
  quote: Vì mức kiểm soát mới là yếu tố dự báo nên câu hỏi phải nhắm vào đó. Câu về số giờ ... đo sai thứ
  why wrong: Overstated. Burnout research (e.g. Maslach & Leiter's areas of worklife) treats workload and control as separate drivers. Control is a strong predictor, but hours are not 'the wrong thing'. No caveat is given.
  suggested fix: 'Mức kiểm soát dự báo kiệt sức tốt hơn số giờ đơn thuần' and keep workload as a secondary signal.
### Defects (fix the cheap ones: repetition across fields, true-ish distractors, concepts quizzed but not taught, misleading hints)
- [T5] §5 requires the exercise explanation to say why the starter is wrong. A wrong tie rule ('pick the later item', e.g. min over reversed keys) also outputs 'thân thể', so the output does not prove the one-time tie-break. — evidence: exercise has no 'explanation' field; a single test case
- [T5] The correct option carries its own justification (AGENTS rule 1). Q4 option 0 ('không biết thứ nào mang lại hiệu quả') is also defensible, and the explanation concedes it is 'vấn đề thật'. — evidence: Q5 correct option 'Nâng màn hình lên ngang tầm mắt, vì nó tốn ít tiền và chỉ phải làm đúng một lần'
- [T6] The same idea repeated about seven times. 'Nâng màn hình... làm một lần rồi có tác dụng mãi' appears about six times, and 'làm cả bốn cùng lúc... không duy trì được cái nào' four times. — evidence: 'danh sách kiểm chạy đều hiệu quả hơn sự cảnh giác' appears in whyItMatters, opening explanation, paragraph, summary.formula, flow step 5, keyTakeaways, realWorldExample
- [T6] Ungrammatical Vietnamese. Its four actions (tập, nghỉ giải lao, ngủ sớm, nhật ký) are also not the lesson's four checklist items. — evidence: scenario sua_het: 'Đến thứ Tư thì thất bại cái nào cũng bỏ dở.'
- [T4] List-like blocks chained with only headings between them. The flow mostly restates the conceptTable and comparison. — evidence: heading → conceptTable → heading → comparison → exercise → flow
- [T3] A Python tuple-key toy bolted onto a career-health lesson. It practises min() tie-breaking, not running the checklist. — evidence: exercise: 'chon = min(diem, key=lambda muc: (diem[muc], muc not in lam_mot_lan))'

## trung-binh-cua-cac-trung-binh-dung-hay-sai-khi-gop-bao-cao
### Technical errors (fix ALL)
### Defects (fix the cheap ones: repetition across fields, true-ish distractors, concepts quizzed but not taught, misleading hints)
- [T5] Identical to the worked example in the paragraph, scenario and aiLab, so it tests recall of 340, not transfer. Only practicePrompt and Q4 use new numbers. — evidence: Q1 'A: 100 đơn, trung bình 500 nghìn. B: 400 đơn, trung bình 300 nghìn' with answer 340
- [T5] Near-absurd distractors that no learner would actually pick. — evidence: Q2 'Khi mỗi nhóm có tổng tiền trên 100 triệu'; Q3 'lấy trung bình lớn nhất vì đó là chi nhánh bán tốt nhất'
- [T4] Headings cannot form a chain of argument; the rest flows through paragraphs. — evidence: only one heading in sections: 'Vì sao nhóm đông phải nặng hơn'
- [T1] Omits the equal-means case that Q2 and the paragraph correctly add. Minor inconsistency. — evidence: opening explanation 'Cộng chia đôi chỉ đúng khi hai chi nhánh có số đơn bằng nhau'
- [T4] Links to the next lesson by label, not content. — evidence: closing 'Bài sau: dự án nhỏ, báo cáo tuần từ ba nguồn số liệu.'

## ghi-chu-ve-ban-de-tra-loi-dung-giong
### Technical errors (fix ALL)
- where: quiz[4].explanation
  quote: Chờ công cụ tự sửa là không thể.
  why wrong: Too absolute. The lesson itself says tools may remember across chats ('phần nó ghi nhớ giữa các cuộc, nếu công cụ có tính năng này - bài 8'), and memory features can adapt over time. Unreliable is not impossible; Q6 says 'không chắc', which is the accurate wording.
  suggested fix: 'Chờ công cụ tự sửa thì không chắc và không kiểm được.'
### Defects (fix the cheap ones: repetition across fields, true-ish distractors, concepts quizzed but not taught, misleading hints)
- [T1] The 'five lines' change from field to field. The application step drops 'điều cần tránh', which the body calls 'dòng hay bị bỏ nhất và đắt nhất khi thiếu'. — evidence: list: nghề+việc / viết cho ai / giọng / độ dài / điều cần tránh; keyTakeaways & formula: 'nghề, việc hằng ngày, giọng văn, độ dài, điều cần tránh'; application: 'nghề, việc hằng ngày, đối tượng bạn viết cho, giọng văn, độ dài'
- [T5] Many distractors are eliminated on sight. Q2, Q6, opening and practicePrompt all test the same 'be specific, no sensitive data' point. — evidence: 'Tôi ghét sếp cũ và muốn công cụ hiểu chuyện đó'; 'vì bản giới thiệu tốt nào cũng dài đúng 100 chữ'; 'Không dùng phần giới thiệu nữa, vĩnh viễn'; 'Vì năm là con số chuẩn'
- [T3] Never names the real feature ('custom instructions' / profile or saved preferences), so the learner cannot find it in their own tool. — evidence: callout 'Bài này chưa đối chiếu tài liệu chính thức nên không hướng dẫn nút bấm'
- [T6] The analogy's count does not match the lesson. — evidence: feynman oneLiner 'là tờ giấy ba điều đưa thợ' vs five rows and 'năm dòng'
- [T6] Padding for an 'Dễ' topic billed at 17 minutes. — evidence: diagram, list, flow ('Chọn năm điều → Gạch điều nhạy cảm → Dán → Thử') and summary.formula all restate the same steps
- [T4] There is no chain of headings. — evidence: one heading only: 'Mỗi dòng chốt một điều công cụ sẽ phải đoán'

## dan-qua-dai-tro-ly-lan-lon-yeu-cau
### Technical errors (fix ALL)
- where: quiz[1] question + explanation
  quote: 'Luôn trả lời trong 24 giờ' và 'Chỉ trả lời vào giờ hành chính' ... Hai dòng ra hai yêu cầu không cùng thực hiện được
  why wrong: The quiz version drops 'kể cả cuối tuần', which the body and aiLab include. Without it the two rules are compatible on most weekdays and clash only for messages near weekends or holidays, so 'không cùng thực hiện được' overstates it. A drafting assistant also does not control send time, so it is an odd rule for the assistant to 'choose' between.
  suggested fix: Use the body's wording ('Luôn trả lời trong 24 giờ, kể cả cuối tuần'), or pick a content conflict the assistant really acts on, e.g. 'xưng anh/chị' vs 'xưng Quý khách'.
### Defects (fix the cheap ones: repetition across fields, true-ish distractors, concepts quizzed but not taught, misleading hints)
- [T6] A shortened prompt drawn at 60 lines makes no sense. The curve is an invented linear formula; the caption admits it is illustrative, but it does not show the real mechanism. — evidence: chart series 'Bản dặn đã rút gọn' plotted over x = 'Số dòng dặn dò' from 10 to 60, expr '10 - (x - 10) * roi * 0.3'
- [T6] A good insight said four times. — evidence: 'dòng cuối bản dặn cũng là ở giữa' repeated in opening explanation, quiz[0].explanation, keyTakeaways[0] and the paragraph
- [T6] The common English term (system prompt / instructions) never appears. — evidence: 'bản dặn' used throughout, never glossed
- [T5] Several weak distractors. The aiLab spot-the-error task is good practice. — evidence: Q1 'Trợ lý cố tình bỏ qua dòng nào mà bạn viết bằng chữ nhỏ'; Q3 'vì chúng đã nằm đó lâu nhất'
- [T3] Timing rules are something a drafting assistant cannot act on, so the flagship contradiction example is unrealistic. — evidence: aiLab segment 'Chỉ trả lời vào giờ hành chính, không soạn thư ngoài giờ.'
- [T4] The structure comes from bold labels inside one paragraph, not from a chain of headings. — evidence: one heading only: 'Trợ lý đọc hết bản dặn, nhưng không làm theo đều mọi dòng'
- [T5] Many distractors are strawmen no learner would choose, not real misconceptions (AGENTS.md rule 3). Most questions can be answered by elimination. Q2 and Q4 are the only real diagnostic questions. — evidence: Q1 'Công cụ tự cắt bản dặn ở dòng thứ mười cho nhẹ hơn'; Q1 'Trợ lý chỉ đọc dòng đầu tiên và bỏ qua mọi dòng còn lại'; Q3 'Những dòng bạn viết đầu tiên, vì chúng đã nằm đó lâu nhất'; Q5 'Gộp tất cả vào một đoạn văn dài liền không xuống dòng'; practicePrompt 'Bỏ quy tắc đó đi vì nó nằm quá xa để trợ lý thấy'; opening 'Thêm vào bản dặn mười quy tắc mới'
- [T6] A 'shortened' instructions file plotted at 60 lines contradicts itself: the x-axis is length, yet the second series is defined by being shorter. The line actually models 'less messy at the same length'. It is labelled illustrative, but the visual muddles the mechanism it is meant to show. — evidence: chart series 'Bản dặn đã rút gọn' plotted against xLabel 'Số dòng dặn dò' from 10 to 60
- [T6/Voice] The common English term the learner will see in ChatGPT, Gemini, Copilot or Custom GPT settings is never given next to 'bản dặn' (§6: keep common English terms). — evidence: 'bản dặn' used throughout; the words 'prompt' / 'system prompt' / 'instructions' never appear
- [Voice] The same sentence is reused across fields (§2 rule 3). whyItMatters, lead and summary.commonMistake all retell the same 'thêm dòng nhắc → dài thêm → sót cái khác' loop. — evidence: 'dòng cuối bản dặn cũng là ở giữa, vì sau nó còn thư của khách' appears in explanation, Q1 explanation, keyTakeaways[0] and the 'Vị trí' paragraph; 'bạn không biết nó sẽ chọn dòng nào, có khi mỗi thư một kiểu' appears verbatim in both Q2 explanation and the body
- [T3] The example is illustrative and judges the result on a single run of 10 letters, while the body says to run each letter several times because the output varies. The example breaks the lesson's own testing advice. — evidence: realWorldExample: 'Trong mười thư thử, số thư có mã đơn tăng từ 6 lên 10.'
- [T4] The arc is coherent, but one heading gives no outline. The closing link to the next lesson is a bare 'Bài sau: ...' line. — evidence: only one heading: 'Trợ lý đọc hết bản dặn, nhưng không làm theo đều mọi dòng'
