## llm-nhin-tu-phia-api
### Technical errors (fix ALL)
- where: quiz[1].explanation
  quote: Vì API không trạng thái, không có khái niệm máy chủ lưu bao nhiêu lượt
  why wrong: Overclaims: the lesson's own realWorldExample and body describe server-side conversation storage (Responses API previous_response_id), so 'no such concept' contradicts the lesson.
  suggested fix: Say the context window limits tokens per call, not stored turns; any server-side storage is a convenience layer and still counts against the window.
### Defects (fix only the cheap ones listed in the brief)
- [T4] Context window, max tokens and temperature sit under a statelessness heading; no heading names them. — evidence: heading "Không trạng thái: lịch sử là việc của bạn" is followed by a paragraph on "Cửa sổ ngữ cảnh chứa cả hai chiều... Max tokens... Nhiệt độ"
- [T6] The intuition block renders in the collapsed 'Học sâu hơn' section, so most readers never see it. — evidence: feynman "Gọi món qua tổng đài không nhớ bạn" placed second
- [T5] Can be reached with giu = tin.slice(-6) after counting by hand, without writing the budget loop. — evidence: expectedOutput "Giữ 6/8 tin, 930 token vào"
- [Voice] Same sentence-idea repeated across lead, keyIdea, closing and feynman oneLiner. — evidence: keyIdea "mô hình là hàm không trạng thái" / closing "mô hình là một hàm: token vào, token ra, không nhớ gì" / lead "mô hình là một hàm nhận một dãy token"

## cau-truc-mot-loi-goi-llm
### Technical errors (fix ALL)
- (none)
### Defects (fix only the cheap ones listed in the brief)
- [T6] Dense wall under a single heading; the role/chat-template mechanism deserves its own heading. — evidence: sections[3] paragraph: four bold mini-sections (**Tham số.** / **Vai trò là nhãn...** / **messages là trí nhớ duy nhất.** / **Giới hạn...**) in one block
- [T6 (repetition §2.3)] Same sentence idea in three fields. — evidence: whyItMatters 'lưu một câu trả lời bị cắt giữa chừng như thể nó hoàn chỉnh' ~ summary.commonMistake 'lưu câu trả lời bị cắt ở max tokens như thể nó hoàn chỉnh' ~ callout 'bạn sẽ lưu nửa bản tóm tắt'
- [T4] Heading chain is thin for an 18-minute lesson. — evidence: Only two headings in the body: 'Request gói mọi thứ...' and 'Response: đọc ba thứ, không phải một'; stop reasons, tool loop and loop cap all sit under the second
- [T1 (minor)] Slight internal inconsistency in the scenario premise. — evidence: scenario bat_dau: 'người dùng phàn nàn: bản tóm tắt dừng giữa câu' then 'thấy văn bản trông hoàn toàn bình thường'
- [T6] English term duplicated in both columns. — evidence: conceptTable vi 'Kết thúc tự nhiên (end_turn / stop)' with en 'end_turn / stop'

## dau-ra-co-cau-truc-tu-llm
### Technical errors (fix ALL)
- (none)
### Defects (fix only the cheap ones listed in the brief)
- [T4] The rest of the argument (three guarantee levels, constrained decoding, why still validate, check order) is carried by bold lead-ins inside two paragraph blocks; headings alone do not give the outline. — evidence: only heading: "Schema là hợp đồng giữa mô hình và mã của bạn"
- [T6/voice] Same default-filling idea repeated in callout, flow, scenario, quiz 3, summary.commonMistake and keyTakeaways. — evidence: keyTakeaways "Không điền mặc định im lặng - đó là dữ liệu sai trông hợp lệ"; flow "mặc định biến lỗi của mô hình thành dữ liệu sai trông hợp lệ"
- [T1 (minor)] A string value is a type error, not an out-of-range value; the message sent back to the model would mislead it. — evidence: solution prints "#5 lỗi: priority ngoài 1-3" for priority "cao"
- [T5] Near-strawman distractor; few learners would defend it. — evidence: "Gọi lại vô hạn lần cho tới khi mô hình trả về đủ tất cả các trường"
- [T6] Long and duplicates the paragraphs that follow. — evidence: opening explanation restates the whole body (structured output, check parse/fields/domain, retry with limit)

## chi-phi-va-do-tre-llm
### Technical errors (fix ALL)
- where: sections[scenario].nodes.tinh_lai (+ bat_dau, title)
  quote: Hoá đơn LLM tháng này gấp ba tháng trước, dù số người dùng chỉ tăng nhẹ ... đầu ra của tính năng tóm tắt dài gấp đôi trước
  why wrong: Gấp đôi token ra chỉ có thể làm chi phí của tính năng tăng tối đa gấp đôi (khi chi phí toàn là token ra); cộng người dùng 'tăng nhẹ' vẫn không ra gấp ba. Kịch bản của một bài dạy phép tính chi phí lại có phép tính không khớp.
  suggested fix: Đổi thành 'gấp đôi' hoặc cho đầu ra dài gấp bốn-năm lần (vd. 'viết chi tiết' đẩy 150 lên 700 token).
- where: sections[heading] trước conceptTable
  quote: Mỗi đòn bẩy cắt một số hạng của phép tính
  why wrong: Streaming là một trong bốn đòn bẩy nhưng chính bảng ngay dưới ghi nó 'không giảm chi phí hay tổng thời gian' - nó không cắt số hạng nào của phép tính chi phí.
  suggested fix: 'Ba đòn bẩy cắt một số hạng của phép tính, đòn thứ tư chỉ cắt độ trễ cảm nhận'.
### Defects (fix only the cheap ones listed in the brief)
- [T2] Ba trong bốn đòn bẩy chỉ có một dòng định nghĩa trong bảng; chỉ prefill/decode và caching có cơ chế. — evidence: conceptTable 'Mô hình nhỏ cho việc dễ': 'Giảm: giá mỗi token và thời gian sinh mỗi token. Đánh đổi: chất lượng phải đo...'
- [T4] Mạch lập luận nằm trong chữ đậm chứ không trong heading. — evidence: Bài chỉ có hai heading; toàn bộ cơ chế nằm trong một paragraph ba đoạn in đậm
- [T6] Cùng một sai lầm được nói lại ở bốn trường. — evidence: 'nhầm đơn vị giá ... lệch đúng một nghìn lần' lặp ở explanation, commonMistake, exercise.explanation, hint
- [T6] Nửa sau bài là chuỗi khối, ít văn nối. — evidence: conceptTable → callout → chart → scenario liền nhau sau heading thứ hai, không paragraph nối
- [T3] Đã kiểm, đúng; ghi nhận là ví dụ thật tốt, không trừ điểm. — evidence: realWorldExample: 'tới 90% chi phí và tới 85% độ trễ' (Anthropic, 8/2024)

## do-tin-cay-khi-goi-llm
### Technical errors (fix ALL)
- (none)
### Defects (fix only the cheap ones listed in the brief)
- [T4] Fallback, circuit breaker and idempotency live only as bold run-ins inside paragraph [6]; read alone, the headings are not an outline. — evidence: Only one heading block: "Chờ lâu dần và lệch nhau: backoff luỹ thừa cộng jitter"
- [T6/voice] The 5-step flow re-narrates paragraphs [4] and [6] almost sentence for sentence instead of adding a view. — evidence: flow: "Header Retry-After, nếu có, được ưu tiên hơn công thức" vs paragraph: "**Retry-After thắng công thức.**"
- [voice] Same idea repeated across fields. — evidence: whyItMatters: "tự làm nhà cung cấp quá tải thêm bằng những lần retry dồn dập"; callout: "Retry dồn dập vừa làm quá tải thêm"
- [T5] Exercise is a one-token edit that the task and summary.formula already spell out. — evidence: task: "Sửa công thức trần." + hint: "Luỹ thừa trong Python viết là 2 ** k."
- [voice] Duplicate next-lesson pointer. — evidence: closing: "Bài sau: chọn mô hình và nhà cung cấp."; application.secondary: "Bài sau: chọn mô hình và nhà cung cấp, ..."

## chon-mo-hinh-va-nha-cung-cap-llm
### Technical errors (fix ALL)
- (none)
### Defects (fix only the cheap ones listed in the brief)
- [T4] Only one heading in the lesson; the whole selection-criteria half has none. — evidence: sections: lead -> conceptTable -> paragraph -> heading "Giữ quyền chọn lại..."
- [T2] Selection is mostly a checklist; the only real mechanism is the 30-example noise argument. — evidence: conceptTable defs like "Tiêu chí. Kiểm bằng: usage thật × giá × lưu lượng."
- [Voice] Near-verbatim repetition; comparison block also restates quiz 4 and the paragraph. — evidence: callout "trong một lần chạy thay vì một cuộc tranh luận" vs scenario 'tot' "sau một lần chạy bộ ví dụ thay vì một cuộc tranh luận"
- [T5] Code lesson with an adapter but nothing to write; the code-reading quiz item partly compensates. — evidence: no exercise block; practice is a scenario

## rag-vi-sao-va-luong-co-ban
### Technical errors (fix ALL)
- (none)
### Defects (fix only the cheap ones listed in the brief)
- [T6] Core mechanism crammed into one long block. — evidence: sections[5] paragraph: four bold sub-sections ('Vì sao đưa đoạn vào prompt là đủ' ... 'Hai pha, hai loại chi phí') in one block
- [T6 (Vietnamese)] Duplicated phrase reads as a typo (it inflates the score to 3 deliberately, but is unnatural). — evidence: exercise docs A: 'chính sách hoàn tiền hoàn tiền trong 7 ngày'
- [T6 (repetition)] Same advice repeated across five places. — evidence: 'đoạn đúng có nằm trong prompt' recurs in callout, quiz[4], keyTakeaways[4], summary.action, scenario index-lai
- [T4] List-like blocks without connecting prose. — evidence: heading 'Có ba chỗ để đặt kiến thức riêng...' is followed immediately by a conceptTable with no intuition paragraph; comparison block follows callout with no bridge
- [T6] Analogy only half visible to most readers. — evidence: feynman 'RAG như một thủ thư' (collapsed) duplicates the lead's 'giống thủ thư mở đúng trang sách'

## rag-chia-nho-tai-lieu-chunking
### Technical errors (fix ALL)
- where: openingQuestion
  quote: Cắt cố định 40 ký tự làm câu này rơi vào hai đoạn
  why wrong: The quoted sentence is 83 characters, so 40-character fixed chunks put it in at least three chunks (ceil(83/40)=3), never two.
  suggested fix: Say 'rơi vào nhiều đoạn' or use a larger size, e.g. 60 ký tự, which gives two.
- where: quiz[1].explanation
  quote: phần lớn chữ bị lưu ba lần
  why wrong: With step 1 over a..h, only c,d,e,f (4 of 8) appear three times; a,h appear once, b,g twice - half, not most.
  suggested fix: 'một nửa số chữ bị lưu ba lần'.
### Defects (fix only the cheap ones listed in the brief)
- [T4] Uses the next lesson's concept as if already taught. — evidence: "Ở bài 3, mỗi đoạn được mô hình embedding nén thành MỘT vector" vs closing "Bài sau mở cái vector mà mỗi đoạn trở thành"
- [T6/voice] Wall of text; only two headings for the whole lesson. — evidence: one paragraph block holds four bold sub-sections (loãng / mồ côi / chồng lấn / ngữ cảnh)
- [T3 (minor)] Unaccented Vietnamese in printed output. — evidence: exercise output "So doan: 3"
- [T6] Repeated point across callout and chart caption. — evidence: chart caption and callout both say changing size/overlap means re-embedding the whole store

## rag-embedding-va-do-tuong-dong
### Technical errors (fix ALL)
- (none)
### Defects (fix only the cheap ones listed in the brief)
- [T6] Phép so sánh lệch: trục là cay/ngọt/béo nên độ dài mũi tên là độ đậm vị, không phải độ đông khách; 'đông gấp mười' không nằm trong vector nào. — evidence: feynman: 'Hai quán chỉ cùng hướng khẩu vị thì giống nhau, dù một quán đông gấp mười'
- [T6] Ý trung tâm nhưng lặp ở tám chỗ, phần lớn cùng câu chữ. — evidence: Ý 'trộn hai mô hình embedding không báo lỗi' xuất hiện ở whyItMatters, explanation, realWorldExample, callout, quiz 5, scenario, keyTakeaways, commonMistake
- [T4] Dàn ý không đọc ra được từ heading. — evidence: Chỉ hai heading; cơ chế (vector, cosine, thứ hạng, giới hạn phủ định) dồn vào một paragraph bốn đoạn in đậm
- [T1] Với chỉ mục HNSW của pgvector, lọc WHERE áp sau khi quét chỉ mục nên có thể trả ít hơn 5 dòng; không sai nhưng chưa nêu giới hạn. — evidence: code caption: 'Trả về 5 đoạn có khoảng cách cosine nhỏ nhất ... trong các đoạn thoả WHERE' kèm gợi ý chỉ mục HNSW
- [T3] Đã kiểm, đúng. — evidence: realWorldExample OpenAI ada-002 (2022) / text-embedding-3-small (2024), 1.536 chiều, đã chuẩn hoá
- [T6] Analogy is incoherent: axes are spicy/sweet/fat scores, so restaurant size or crowd does not change arrow length. It is also the only lesson-specific visual and renders collapsed. — evidence: feynman: "Hai quán chỉ cùng hướng khẩu vị thì giống nhau, dù một quán đông gấp mười"; intro "dù một quán lớn hơn nhiều"
- [T6] Same idea ~8 times; the callout adds little after the opening explanation. — evidence: model-mixing warning appears in whyItMatters, openingQuestion+explanation, realWorldExample, callout, quiz#4, scenario, keyTakeaways#2, summary.commonMistake
- [T4] Only two headings; four distinct ideas packed under 'Cosine so hướng...'. The negation/rare-code limit deserves its own heading. — evidence: sections#2 is one block with four bold run-ins (vector, cosine, score is a rank, near-meaning is not an answer)
- [T4] The trap the opening question sets up is formally taught only after the exercise; flow would be better next to the SQL WHERE embedding_model. — evidence: callout 'Bẫy âm thầm nhất...' placed after the exercise
- [T5] Weak distractor; the rest of the quiz is strong (code reading, arithmetic-carrying numeric distractors). — evidence: quiz#4 option "Vì cơ sở dữ liệu vector bắt buộc có trường này mới chịu lưu"

## rag-truy-xuat-tot-hon
### Technical errors (fix ALL)
- (none)
### Defects (fix only the cheap ones listed in the brief)
- [T4] recall@k/precision are tested (practice, quiz 1 option and explanation) but only taught in a later lesson. — evidence: practicePrompt: "Recall@5 là 0,62, recall@50 là 0,93"; application.secondary: "Cách tính recall@k ở bài 6; bạn có thể quay lại sau."
- [T6] Wall of text under a single heading; the conceptTable before it already lists the same four techniques. — evidence: paragraph [3] packs four bold sections (BM25/IDF, bi- vs cross-encoder, query rewriting + metadata filter, 'Đừng bật cả bốn') into one block of about 2,000 characters
- [voice] Same sentence in three places. — evidence: conceptTable title "Mỗi kỹ thuật sửa một loại lỗi"; heading "Mỗi kỹ thuật sửa một loại trượt, và thêm một khoản chi phí"; closing "Mỗi kỹ thuật truy xuất sửa một loại trượt"
- [T1 (minor)] Small inconsistency in candidate counts. — evidence: scenario rrf node: "Bạn rerank mười ứng viên" vs body "nên chỉ chạy trên 20-50 ứng viên"

## rag-tra-loi-bam-nguon-va-phan-quyen
### Technical errors (fix ALL)
- (none)
### Defects (fix only the cheap ones listed in the brief)
- [T5] Indirect prompt injection is only touched in a caption and callout; the term and OWASP ranking are introduced in the quiz, not taught. — evidence: quiz[3] "Prompt injection gián tiếp: nội dung tài liệu bị đọc như lệnh"; explanation cites OWASP Top 10
- [T1] Explanation supports leakage via count, latency and 'không tìm thấy', never via rank. — evidence: openingOptions[3] "rò rỉ qua thứ hạng, số lượng"
- [Voice] Flow, comparison and paragraph cover the same filtering points three times. — evidence: flow steps 'Lấy danh tính từ phiên đăng nhập' / 'Cache và log mang theo quyền' restate paragraph "Quyền phải đi theo mọi bản sao của nội dung"

## rag-danh-gia-he-thong
### Technical errors (fix ALL)
- where: sections[9] aiLab segment [2]
  quote: Tính precision@5 bằng số đoạn đúng trong top-5 chia cho tổng số đoạn đúng, nên ta gọi nó là recall.
  why wrong: The sentence is self-contradictory: it ends by naming the formula correctly (recall), so a learner who understands can defend it as correct, yet it is keyed as an error ('Báo cáo đang gọi tên nhầm công thức').
  suggested fix: Make the error unambiguous, e.g. 'Precision@5 được tính bằng số đoạn đúng trong top-5 chia cho tổng số đoạn đúng.'
### Defects (fix only the cheap ones listed in the brief)
- [T5 (not taught)] Sourcing the golden set (real vs synthetic questions) is never discussed in the body. — evidence: quiz[4] explanation: 'Câu hỏi máy sinh từ một đoạn thường dùng lại đúng từ của đoạn đó, nên đo ra recall đẹp hơn thực tế'
- [T4] Recall/precision chart placed in the LLM-judge section. — evidence: chart 'Mở rộng k: được thêm độ phủ, mất độ chính xác' sits under heading 'Mô hình chấm là một bộ đo...'
- [T6] Dense; most of the lesson lives under one heading. — evidence: sections[2] and sections[5]: two paragraphs each with three bold sub-sections
- [T3 (overlap)] Duplicated case across sibling lessons; a RAG-eval case (e.g. RAGAS) would fit better. — evidence: realWorldExample cites Zheng et al. MT-Bench, the same case used as realWorldExample in llm-lam-giam-khao
- [T6 (repetition)] Formula repeated four times. — evidence: keyTakeaways[1] restates paragraph formula and quiz[0] explanation 'chia cho k là precision' verbatim in idea

## giao-thuc-goi-cong-cu-tool-calling
### Technical errors (fix ALL)
- (none)
### Defects (fix only the cheap ones listed in the brief)
- [T5] Standard §5 asks the exercise explanation to say why the starter is wrong. — evidence: exercise "Schema đúng chưa có nghĩa là được phép" has no explanation field
- [Rule 5 / consistency] Lesson dau-ra-co-cau-truc-tu-llm keys coercing "2"→2 as the correct practice answer; the option here does not say 'silent', so learners get opposite verdicts on coercion. — evidence: quiz[1] rejects "Ép sang chuỗi \"12\" rồi gọi hàm" ("Ép kiểu im lặng che lỗi")
- [T1/T2 (caveat)] True for custom function tools; no mention that server-side tools / remote MCP connectors exist where the provider does call out. — evidence: "Mô hình không có đường mạng tới hệ thống của bạn và không giữ khoá nào"
- [T4] Parallel tool calls appear in quiz and practice but not in the body. — evidence: quiz[2] "nhất là khi gọi song song"
- [T5] Weak distractor few would defend. — evidence: "Để nhà cung cấp tính phí theo từng công cụ riêng"
- [T5] Standard §5 asks the exercise explanation to say why the starter is wrong; only hints are given. — evidence: exercise 'Schema đúng chưa có nghĩa là được phép' has no explanation field
- [T4] The authorisation/validation part of the argument has no heading, so the outline read from headings stops at the protocol loop. — evidence: sections#8 callout, #9 list, #10 exercise follow the 'Một vòng đầy đủ...' heading with no heading of their own
- [T6] Placed as the intuition opener but feynman renders collapsed at the end, so the clinic metaphor the title and closing rely on is mostly hidden (the lead mentions it only briefly). — evidence: feynman 'Tool calling đơn giản hơn bạn nghĩ' is sections#1
- [T6] Core claim restated in nearly every field. — evidence: explanation (opening) is five sentences repeating the body's loop and 'mã của bạn' checks; 'mô hình không chạy' idea also in subtitle, whyItMatters, lead, paragraph, flow, keyTakeaways, summary, closing
- [T1 (minor)] The setup never says huy_don builds SQL by concatenation; the consequence assumes an unstated bug. — evidence: scenario node chay-luon: "Đối số đi thẳng vào câu truy vấn nối chuỗi và phá bảng đơn hàng."

## viet-vong-lap-agent-bang-ma
### Technical errors (fix ALL)
- (none)
### Defects (fix only the cheap ones listed in the brief)
- [T6] Lệch với mã trong bài (trường qty, bộ đếm bắt đầu từ 1); không sai nhưng đọc thấy hai phiên bản. — evidence: flow bước 3: 'tools[call.name](call.input) trả {con: 14}' và bước 1 'step = 0'
- [T4] Không có dàn ý bằng heading; người đọc gặp mã đầy đủ trước khi được giải thích. — evidence: Cả bài chỉ có MỘT heading; khối code 35 dòng đứng trước đoạn giải thích cơ chế
- [T6] Cú pháp Python trong một bài toàn JavaScript. — evidence: scenario: 'Bạn mở mã vòng lặp: while True'
- [T6] Lặp ý giữa các trường. — evidence: 'mô hình không đếm đáng tin' lặp ở callout và scenario; 'bắt lỗi thành tool_result' lặp ở paragraph, quiz 2, keyTakeaways, closing, scenario
- [T3] Đã kiểm, đúng. — evidence: realWorldExample OpenAI Agents SDK, max_turns, MaxTurnsExceeded

## mcp-model-context-protocol
### Technical errors (fix ALL)
- (none)
### Defects (fix only the cheap ones listed in the brief)
- [T6/voice] A list jammed into one string with semicolons and capitals; it reads as broken punctuation. — evidence: comparison: "Một ứng dụng, vài hàm nội bộ; Ít thành phần, gỡ lỗi trong một tiến trình; Không cần ai khác nối vào."
- [T4] It re-narrates paragraph [4] (initialize/tools/list/tools/call) far from the mechanism it illustrates. — evidence: flow "Từ lúc ứng dụng khởi động tới khi công cụ chạy" comes after the scenario, at the end
- [T5] Two of five quiz questions are definitional; there is no exercise, only a scenario. — evidence: "Trong MCP, thành phần nào nằm trong ứng dụng AI?"; "MCP có thay thế tool calling của API mô hình không?"
- [T1 (ambiguity)] The keyed answer depends on the qualifier 'phía hệ thống'; the lesson's own takeaway counts 7 pieces in total. — evidence: opening distractor "7 (= 3 + 4, cộng số ứng dụng với số hệ thống lại)" vs keyTakeaway "N ứng dụng × M hệ thống thành N client + M server"
- [voice] Same warning stated three times. — evidence: callout: "cần cùng mức cẩn trọng như cài một thư viện có quyền truy cập dữ liệu"; scenario 'tin': "Cài như cài một thư viện có quyền đọc dữ liệu của bạn"; quiz 4 explanation repeats it
- [T6] One idea restated ~6 times across fields and blocks. — evidence: "Mô tả công cụ và kết quả của server đi thẳng vào ngữ cảnh mô hình" (callout); same idea in sections#4 paragraph, flow step 3, scenario node 'tin', quiz#3, realWorldExample
- [T2] The 'when is MCP worth it' section is a semicolon list with capitalised fragments and no reasoning paragraph; the heading claims an argument the body does not make. — evidence: comparison: "Một ứng dụng, vài hàm nội bộ; Ít thành phần, gỡ lỗi trong một tiến trình; Không cần ai khác nối vào."
- [T4] The step-by-step session mechanism comes after the decision section and the scenario; it belongs next to the JSON-RPC exchange. Only two headings in the body. — evidence: flow 'Từ lúc ứng dụng khởi động tới khi công cụ chạy' is sections#10, after the scenario
- [T6] Dense; the core mechanism is packed into a single block rather than a readable sequence. — evidence: sections#4 is one paragraph block with three bold run-ins ('Một phiên đi thế nào', 'MCP chuẩn hoá gì', 'MCP không chuẩn hoá gì')
- [T5] Short, obviously wrong option (rule 6 length band); the only practice block is a scenario whose good branches are obvious ('Cài ngay, nó chỉ thêm một công cụ nữa'). — evidence: practicePrompt option "Cấp cho cả ba ứng dụng một khoá quản trị chung" beside ~70-char options

## quyen-toi-thieu-cho-agent
### Technical errors (fix ALL)
- where: sections[4].code (TOOLS) vs conceptTable 'Đọc / ghi'
  quote: draft_email:  { write: false, ... },  // chỉ lưu nháp trong hộp thư
  why wrong: The concept table defines write as 'Công cụ có thay đổi gì bên ngoài không?', yet draft_email, which creates a draft in the mailbox, is flagged write:false and listed as 'tự chạy'; the summary formula then says 'công cụ chỉ đọc HOẶC có duyệt', which draft_email is neither.
  suggested fix: Rename the flag to needsApproval/irreversible, or state that the flag means 'side effect that leaves the system or cannot be undone', and keep draft_email as a reversible write.
### Defects (fix only the cheap ones listed in the brief)
- [T4] Allowlist, approval, token scope and sandbox get no heading of their own. — evidence: single heading "Lời dặn trong prompt không phải ranh giới quyền" for the whole lesson
- [Voice] Same sentence twice. — evidence: callout "Nếu mô hình bị lừa, lời tóm tắt của nó cũng có thể bị lừa theo" vs flow "Một lời tóm tắt của mô hình bị lừa cũng có thể đã bị lừa theo"
- [T2] Quiz items 3 and 4 (OAuth scope, sandbox design) rest on one table row each. — evidence: conceptTable 'Sandbox' and 'Phạm vi token' one-liners

## workflow-hay-agent
### Technical errors (fix ALL)
- (none)
### Defects (fix only the cheap ones listed in the brief)
- [T4] Argument is there but not visible in headings. — evidence: One heading in the body ('Câu hỏi thật: ai chọn bước tiếp theo, mã hay mô hình'); conceptTable → code → 3-part paragraph follow without further headings
- [T6 (repetition)] Same advice in five fields. — evidence: 'bắt đầu đơn giản' appears in realWorldExample, callout 'Bắt đầu bằng workflow', application.secondary 'Bắt đầu đơn giản nhất có thể', keyTakeaways[0], summary.keyIdea
- [T1 (minor)] Routing node assumes invoice types the premise never mentioned. — evidence: scenario dau: 'Cả ba bước đã biết trước và hầu như luôn theo thứ tự đó' yet route branch says 'Routing hợp vì hoá đơn thuộc vài loại rõ ràng'
- [T6 (Vietnamese)] 'khoảng một phần nhỏ' is awkward. — evidence: scenario wf: 'khoảng một phần nhỏ hoá đơn thất bại'
- [T2 (minor)] Strict ordering of chaining vs routing autonomy is a simplification not flagged as such. — evidence: summary.formula 'Một lời gọi < chaining < routing < orchestrator-worker < agent'

## quan-sat-agent-observability
### Technical errors (fix ALL)
- (none)
### Defects (fix only the cheap ones listed in the brief)
- [T6/voice] Same PII point in five places (also quiz 5, scenario ending). — evidence: callout "Vết là dữ liệu nhạy cảm"; flow step 2 "Che email, số dư trước khi lưu, và phân quyền"; keyTakeaways "Vết chứa dữ liệu nhạy cảm: che PII"
- [T6/voice] Run-several-times caveat repeated in paragraph, flow, keyTakeaways and quiz 3. — evidence: "nên chạy phần sống vài lần và đếm tỷ lệ" / "phát lại vài lần và đếm tỷ lệ" / "nên chạy vài lần"
- [T5] Quiz 5 distractors are easy to eliminate. — evidence: "Không cần lo, vì vết chỉ dành cho kỹ sư nội bộ đọc khi gỡ lỗi"; "Nên gửi toàn bộ vết cho mô hình ở phiên sau"
- [T6] Closing line is a table-of-contents list rather than an added insight. — evidence: closing "Hết chặng: giao thức, vòng lặp, MCP, quyền, chọn kiến trúc, và ghi vết."

## eval-khong-phai-thu-vai-cau
### Technical errors (fix ALL)
- where: sections[paragraph] 'Dao động có cỡ...'
  quote: muốn thấy thay đổi cỡ 3 điểm phải có cỡ trăm ca
  why wrong: Chính bài vừa tính 100 ca cho độ lệch chuẩn ±3 điểm; một thay đổi 3 điểm bằng một độ lệch chuẩn (hiệu hai lần chạy ≈ ±4,2) nên không phân biệt được với nhiễu. Cần cỡ vài trăm tới gần nghìn ca (≈770 cho mức 95% với hai mẫu độc lập).
  suggested fix: 'muốn thấy chắc một thay đổi cỡ 3 điểm cần vài trăm ca trở lên' - và giữ câu ghi chú về bộ ca cố định ngay sau.
### Defects (fix only the cheap ones listed in the brief)
- [T5] Chuẩn §5 yêu cầu explanation nói vì sao mã khởi đầu sai; ở đây chỉ hint gánh việc đó. — evidence: exercise không có trường explanation
- [T4] Phép so sánh mở bài (nếm thìa canh) phần lớn người đọc không thấy. — evidence: Chỉ một heading cho cả bài; feynman đặt ở vị trí thứ hai nhưng hiển thị trong phần 'Học sâu hơn' gập lại
- [T6] Phần nhìn thấy được không có hình minh hoạ cơ chế. — evidence: Khối hình duy nhất là feynman (bị gập); không có flow/chart
- [T6] Lặp ý giữa các trường. — evidence: 'Prompt dùng chung cho mọi yêu cầu' lặp ở explanation, paragraph, quiz 4, keyTakeaways, scenario
- [T3] Đã kiểm, đúng. — evidence: realWorldExample Air Canada / Moffatt, BC Civil Resolution Tribunal 2/2024, giá tang chế 90 ngày

## bo-du-lieu-vang-golden-set
### Technical errors (fix ALL)
- (none)
### Defects (fix only the cheap ones listed in the brief)
- [T1 (unverified phrasing)] The GSM1k paper reports accuracy drops of up to about 13 points; the Vietnamese can be read as 'fell to 13% accuracy'. GSM1k is also about 1,250 problems, not 'khoảng 1.000' (close enough, but loose). — evidence: realWorldExample: "Một số họ mô hình tụt tới khoảng 13% độ chính xác khi chuyển sang bộ mới"
- [T6] A plain 100/n curve adds little and sits far from the sample-size paragraph it belongs to. — evidence: chart caption: "Đây là phép chia, không phải số liệu đo" (expr doi*100/x), placed after the scenario
- [T1 (consistency)] The example label requires literal phrases, which is exactly the wording-matching the lesson warns against. — evidence: np-17 "phai_chua": ["tính theo tỷ lệ", "số tháng làm việc"] vs paragraph "**Nhãn ghi ý, không ghi chữ.**"
- [T4] The scenario opens with the practice its own ending later marks as wrong. — evidence: scenario start: "Sau lần chỉnh gần nhất, ca np-17 ... trong phần chấm bị trượt" vs its bad ending 'moi-lan': "Chạy sau mỗi lần chỉnh prompt"
- [T5] Near-definitional; no exercise. The code-reading leak question (Q5) is strong. — evidence: Q1 "Nguồn tốt nhất cho các ca..." and Q2 "Vì sao bộ vàng cần có ca mà hệ thống phải từ chối?"

## kiem-tat-dinh-cho-dau-ra-llm
### Technical errors (fix ALL)
- (none)
### Defects (fix only the cheap ones listed in the brief)
- [T4] Exercise comes before the prose that explains its point; conceptTable and code open the lesson with no heading. — evidence: heading "So thô làm điểm sai theo cả hai chiều" -> exercise -> paragraph "Kiểm theo thứ tự lớp lỗi..."
- [T5] Task plus hint hand over the fix; little left that depends on understanding. — evidence: task "Sửa hàm chấm để chuẩn hoá cả hai phía (cắt khoảng trắng, về chữ thường)" + hint "Viết một hàm norm(s) = s.trim().toLowerCase()"
- [T1] Order of checks contradicts itself; lowercasing before a JSON/schema check would alter keys and values. — evidence: diagram "Chuẩn hoá: cắt khoảng trắng, về chữ thường" before "Áp từng quy tắc: ... JSON" vs paragraph "Parse JSON và kiểm lược đồ (schema) trước"
- [T2] Six checks listed as one-line definitions; only normalisation and contains-negation get real explanation. — evidence: conceptTable "Độ dài: Không vượt số từ hoặc ký tự cho phép."

## llm-lam-giam-khao
### Technical errors (fix ALL)
- (none)
### Defects (fix only the cheap ones listed in the brief)
- [T4] Bias and calibration sections deserve their own headings. — evidence: Only one heading ('Cách đặt câu hỏi quyết định giám khảo dao động bao nhiêu'); biases, calibration, kappa all follow without headings
- [T6] No visible visual block in the main body; the one visual duplicates prose. — evidence: feynman 'Bốn thiên lệch của giám khảo...' repeats paragraph sections[4] row by row, and is collapsed
- [T6] Dense wall. — evidence: sections[4] paragraph with five bold parts including the temperature note
- [T6 (repetition)] Six restatements. — evidence: 'chỉ tính ca có đủ hai nhãn' in quiz[3], exercise, keyTakeaways[3], callout, aiLab segment[4], summary.formula
- [T6 (Vietnamese)] Colloquial 'một hai người' reads like a typo. — evidence: callout: 'Cho một hai người gắn nhãn 50-100 ca'

## eval-trong-ci
### Technical errors (fix ALL)
- (none)
### Defects (fix only the cheap ones listed in the brief)
- [T3] Anonymous, generic case presented as a real example; not verifiable and adds nothing beyond the body. — evidence: realWorldExample company "Nhóm nền tảng AI của một công ty phần mềm"
- [T6/voice] Same line in opening explanation, practice and callout. — evidence: "Chạy lại tới khi ra số đẹp là tắt cổng" / "Chạy lại tới khi xanh là tắt cổng mà không nói ra" / callout "mọi người học cách chạy lại tới khi xanh"
- [T6] Judge-result caching is taught only inside a trap callout. — evidence: callout "Bẫy thường gặp: ngưỡng hẹp hơn nhiễu" contains three bold sub-topics including caching
- [T6] Repeats the paragraph's worked example almost verbatim. — evidence: flow step 3 "ba nhóm có thể đi từ 91 xuống 90 trung bình trong khi một nhóm rớt mười một điểm"
- [T6] Repeated across fields. — evidence: "Ngưỡng chỉ được nâng khi hệ thống tốt lên" also in keyTakeaways and scenario ending

## danh-gia-sau-khi-ra-mat
### Technical errors (fix ALL)
- (none)
### Defects (fix only the cheap ones listed in the brief)
- [T4] 'phần viết' không được định nghĩa trong bài này; người học không có bài trước sẽ không hiểu. — evidence: quiz 5 đáp án đúng: 'thêm vào bộ vàng, phần giữ kín hoặc phần viết'
- [T1] Hơi tự mâu thuẫn: ca dùng để kiểm bản sửa ngay thì đã bị nhìn thấy khi sửa; nên nói rõ chọn một trong hai vai. — evidence: paragraph: 'Thêm ca trước, sửa sau ... thấy nó trượt trên bản cũ và đạt trên bản sửa ... Muốn ca vẫn là phép đo trung thực thì đặt nó vào phần giữ kín'
- [T6] Lặp ý giữa các khối. — evidence: comparison 'bản mới có tệ hơn bản cũ không?' và scenario node xanh lặp gần nguyên câu
- [T6] Lặp ý giữa các trường. — evidence: 'eval CI vẫn xanh' lặp ở whyItMatters, openingQuestion, commonMistake, scenario
- [T3] Đã kiểm: khớp bản sửa của bài báo và phân tích của Narayanan & Kapoor. — evidence: realWorldExample Chen, Zaharia, Zou 2023: số nguyên tố 84% → 51%; phần mã bị bọc ```
- [T5] 'phần viết' is not explained in this lesson (body only mentions 'phần giữ kín'); relies on an earlier lesson's term without saying so. — evidence: quiz#4 correct option "...thêm vào bộ vàng, phần giữ kín hoặc phần viết"
- [T5] Two weak distractors (absolute 'luôn', arbitrary threshold) that are not mistakes learners actually make. — evidence: quiz#0 "Vì người dùng luôn bấm like dù câu trả lời có sai"; "Vì dislike chỉ có ý nghĩa khi đủ một nghìn lượt bấm"
- [T1 (minor, not an error)] The record only shows a filename 'qd-lam-viec-tu-xa-2024.pdf#3'; it does not by itself show the document is outdated - that is revealed later in the scenario. — evidence: "Tài liệu truy xuất cũng cần lưu: bản ghi trên cho thấy ngay hệ thống đang đọc một quy định cũ."
- [T6] Restates heading #7, flow step 5 and keyTakeaway 5 rather than adding a new angle; 'eval CI xanh' also repeats in whyItMatters, opening, commonMistake, scenario. — evidence: closing "Một lỗi người dùng đã gặp, khi thành ca trong bộ vàng, sẽ bị CI chặn nếu nó quay lại."
- [T4] The drift callout and pre/post comparison are not tied in by a connecting paragraph; the second half mixes 'add case first' and canary rollout under one heading. — evidence: Only two headings; callout -> comparison sit under the signals heading

## ro-ri-du-lieu-trong-ung-dung-llm
### Technical errors (fix ALL)
- (none)
### Defects (fix only the cheap ones listed in the brief)
- [voice] Same phrase in three fields. — evidence: opening option "Log thành kho dữ liệu cá nhân thứ hai"; paragraph [10] "**Log nguyên văn là kho dữ liệu cá nhân thứ hai.**"; summary.commonMistake "log đã thành kho dữ liệu cá nhân thứ hai"
- [T6] Long; the flow recaps rather than adds. — evidence: paragraphs [2], [5], [10] are each multi-part bold-run-in blocks; the flow at [11] restates them
- [voice] Unnatural sentence. — evidence: scenario 'ranh': "Số điện thoại và mã đơn dùng được cả hai sau khi được tách đúng."
- [T1 (minor)] Only true if the code starts with 0; a 12-digit run is also the CCCD shape the lesson masks first, so the example is muddled. — evidence: scenario: "một mã đơn dài 12 chữ số bị che mất mười số đầu thành [SDT]"
- [T5] Not mistakes a learner actually makes; the question reduces to one plausible option. — evidence: quiz#1 distractors "Vì che sau thì mô hình trả lời chậm hơn đáng kể", "Vì che sau khiến câu trả lời bị sai định dạng JSON"
- [T6] Dense multi-topic blocks; at 19 minutes the lesson is long and leans on these walls of text. — evidence: sections#2 and sections#10 are single blocks with 4 and 3 bold run-ins
- [T6] Repeated phrasing across fields. — evidence: "kho dữ liệu cá nhân thứ hai" in opening option, sections#10, summary.commonMistake; base64 rebuttal in quiz#0 and quiz#4
- [T1 (minor)] The running example contains no order code, so 'mã đơn' appears from nowhere. — evidence: flow step 3: "Chỉ trường tác vụ cần mới được gửi: mã đơn và nội dung đã che." vs step 1 example "Đơn của tôi, số 0912 345 678, chưa tới."
- [T4] Renders collapsed under 'Học sâu hơn', so most readers miss the over-masking lesson ('quatay' branch) that the body does not otherwise cover. — evidence: scenario 'Log của chatbot chứa số điện thoại khách' is the second practice block

## dau-ra-llm-la-du-lieu-khong-tin-cay
### Technical errors (fix ALL)
- (none)
### Defects (fix only the cheap ones listed in the brief)
- [T1] Flow puts the amount check before ownership; the exercise does ownership first. Outputs agree, but the taught order is inconsistent. — evidence: flow 'Validate schema': "so_tien = -50000 qua được parse nhưng chết ở bước này" vs exercise hint "hành động, rồi đơn có thuộc khách không, rồi mới tới số tiền"
- [T6] The three-gate pipeline is shown four times. — evidence: comparison Denylist/Allowlist after callout; flow repeats parse -> schema -> allowlist already in diagram, paragraph and code
- [Voice] Lesson 3 of the chapter (data leakage, logs) is partly about output, so the framing is loose. — evidence: lead "Ba bài trước nói về chữ đi VÀO mô hình"

## phan-quyen-trong-rag-va-da-nguoi-thue
### Technical errors (fix ALL)
- (none)
### Defects (fix only the cheap ones listed in the brief)
- [T4] Dangling list block. — evidence: conceptTable 'Ba mức cô lập dữ liệu giữa khách hàng' follows the exercise directly and precedes a heading, with no bridging paragraph
- [T6] Four distinct ideas in one block; each could be a short paragraph under its heading. — evidence: sections[8] paragraph with four bold parts (stale document ACL, stale user groups, cache, canary testing)
- [T6 (repetition)] Repeated framing. — evidence: 'dặn mô hình' as the wrong fix appears in openingQuestion, explanation, scenario dan, keyTakeaways[0], summary.commonMistake, closing
- [T1 (minor)] 'luôn đúng' overstates; source-of-truth checks can still lag or fail open. — evidence: sections[8]: 'kiểm lại với hệ thống gốc tại thời điểm hỏi - chậm hơn một chút nhưng luôn đúng'
- [T3] Acceptable, but output is only described in a comment. — evidence: code block timTaiLieu is javascript but not runnable (uses khoVector)

## quan-tri-he-thong-llm
### Technical errors (fix ALL)
- (none)
### Defects (fix only the cheap ones listed in the brief)
- [T1 (simplification)] Under the EU AI Act most (minimal-risk) systems carry no specific obligations; transparency duties apply to a limited-risk tier, and the separate GPAI regime is not mentioned. Not wrong as phrased ('nhiều'), but imprecise. — evidence: "còn nhiều hệ thống khác chủ yếu có nghĩa vụ minh bạch"
- [T5] Definitional question with a near-absurd distractor. — evidence: quiz[2] option "Cấm mọi hệ thống AI tạo sinh trong phạm vi Liên minh châu Âu"
- [T5] Acceptable for a governance lesson, but the GRANT/append-only idea could be exercised in SQL. — evidence: no exercise; practice is the scenario
- [T6] The flow that summarises the audit trail comes last, after the practice block. — evidence: flow "Một quyết định của hệ thống để lại dấu vết gì" placed after the scenario
- [T6/voice] Hedge repeated in several places. — evidence: "kiểm tra mốc hiện hành" / "kiểm tra hướng dẫn hiện hành trước khi thiết kế" / "hỏi pháp chế theo hướng dẫn hiện hành"

## pipeline-du-lieu-cho-ai
### Technical errors (fix ALL)
- (none)
### Defects (fix only the cheap ones listed in the brief)
- [T6] Caption dài hơn cả đoạn mã; nên tách phần lập luận sang paragraph. — evidence: code caption SQL khoảng 900 ký tự, giải thích hai con trỏ, tuple comparison, phiên bản SQLite và kết quả mẫu
- [T3] Trung thực là minh hoạ, nhưng không phải trường hợp thật như các bài khác trong đợt. — evidence: realWorldExample: 'Bot tài liệu nội bộ của một công ty phần mềm (tình huống minh hoạ)'
- [T4] Trực giác nhà máy nước phần lớn người đọc không thấy. — evidence: Feynman mở bài ở vị trí thứ hai nhưng hiển thị trong phần gập; heading đầu kéo theo một paragraph bốn đoạn in đậm
- [T6] Lặp ý nhiều. — evidence: Ý '>= thay vì >' lặp ở caption, quiz 2, exercise, comparison, scenario, keyTakeaways, summary.formula
- [T1] Không có lỗi. — evidence: Đã chạy SQL trên SQLite 3.50: (updated_at,id) > (100,'') trả A, B, C đúng như caption; quiz Map trả 3

## quan-ly-phien-ban-prompt-va-mo-hinh
### Technical errors (fix ALL)
- where: realWorldExample
  quote: Ngày 25/4/2025 OpenAI cập nhật GPT-4o trong ChatGPT; ... Bốn ngày sau họ bắt đầu quay về bản trước.
  why wrong: OpenAI's postmortem says the rollback began on 28/4/2025, three days after the 25/4 update (completed around 29/4).
  suggested fix: "Ba ngày sau (28/4) họ bắt đầu quay về bản trước"
### Defects (fix only the cheap ones listed in the brief)
- [T5] The exercise copies two checklist conditions written in the task; it does not depend on understanding versioning or canaries. — evidence: exercise hint: "Mỗi kiểm tra là một dòng if đẩy một chuỗi vào mảng loi"
- [T4] '-latest', an empty prompt and canary 40 are exactly what a reviewer sees, so the heading's claim is weak. — evidence: heading: "Ba lỗi cấu hình mà mắt người review hay bỏ sót, một hàm kiểm bắt được"
- [voice] Same framing three times; 'trong năm phút' is also repeated in the flow and the scenario. — evidence: whyItMatters "Khi chất lượng tụt vào một sáng thứ Hai"; openingQuestion "Thứ Hai, tỷ lệ trả lời đúng..."; scenario "Sáng thứ Hai, tỷ lệ chuyển người..."
- [T6] Dense block. — evidence: paragraph [2]: four bold parts, about 2,000 characters, under one heading

## giam-sat-llm-trong-san-xuat
### Technical errors (fix ALL)
- where: explanation (opening question)
  quote: Trung bình 480 ms có thể là mười chín yêu cầu 250 ms cộng một yêu cầu 4,85 giây ... p95 cho biết đuôi dài tới đâu
  why wrong: In that exact distribution the nearest-rank p95 the lesson teaches is the 19th value = 250 ms, so p95 would hide the slow request just as the mean does; the example motivates p99/max, not p95.
  suggested fix: Use e.g. 18 × 250 ms + 2 × 2.550 ms (mean still 480 ms, p95 = 2.550 ms).
### Defects (fix only the cheap ones listed in the brief)
- [T4] Latency, errors, TTFT and quality sampling share one long paragraph and one mismatched heading. — evidence: only heading "Lệch một hạng là p95 biến thành giá trị lớn nhất" is followed by the quality-sampling and alerting paragraph
- [Voice] Same case used in rag-tra-loi-bam-nguon-va-phan-quyen; here it is stretched to argue for quality sampling. — evidence: realWorldExample Air Canada Moffatt
- [T6] Restates the paragraph and log caption rather than showing a mechanism. — evidence: flow 'Từ một lời gọi tới một cảnh báo có hành động'

## du-an-bot-tai-lieu-noi-bo-ban-ky-su
### Technical errors (fix ALL)
- where: lead / heading sections[1] / flow sections[11]
  quote: Dự án thứ nhất ghép cả bốn bài của chặng ... Bảy hộp, mỗi hộp dùng lại một bài đã học ... 'Một câu hỏi đi qua bảy hộp của bot tài liệu'
  why wrong: Seven boxes cannot each map to one of four stage lessons (RAG and permissions come from other stages), and the flow titled 'bảy hộp' has six steps covering only the query path; diagram has five nodes.
  suggested fix: Say the boxes reuse lessons from this stage and the RAG/security stages, and retitle the flow 'Một câu hỏi đi qua đường truy vấn'.
### Defects (fix only the cheap ones listed in the brief)
- [T1/rule 5] This is the hit-rate definition that rag-danh-gia-he-thong distinguishes from recall; it coincides only because each question has one doc_id, which is not stated. — evidence: list[0]: 'recall@5 - tỷ lệ câu mà doc_id đúng nằm trong 5 chunk truy xuất được'
- [T3] Not a real-world case; a cross-reference to another lesson. — evidence: realWorldExample company 'Bản không code ở chặng AI cho các phòng ban'
- [T6] Checklist written as a dense wall; list → heading → paragraph → comparison sequence is list-heavy. — evidence: sections[8] paragraph with five bold parts (Pipeline, Phiên bản, Chi phí, Giám sát, Vận hành)
- [T6 (repetition)] Same point restated. — evidence: 'lọc quyền ở truy xuất' / 'dặn mô hình' repeated in opening explanation, paragraph[4], keyTakeaways[1], summary.commonMistake
- [T4] Reader meets both diagrams before the reasoning. — evidence: Two near-identical text code blocks (architecture, pseudocode) back to back before any explanatory paragraph

## du-an-agent-cskh-len-production
### Technical errors (fix ALL)
- (none)
### Defects (fix only the cheap ones listed in the brief)
- [T5] Standard §5 requires saying why the starter is wrong after passing. — evidence: exercise "Quy tắc chuyển người bằng mã, không bằng mô hình" has no explanation field
- [T6 shape] Three list-like blocks in a row with no connecting paragraph. — evidence: list (eval/dashboard) → callout "1) Bật công tắc ... 5) Mở lại bằng canary" → comparison
- [T6/voice] Central message repeated in nearly every field. — evidence: "kiểm quyền trong mã, không trong prompt" in keyTakeaways; similar in summary.keyIdea, commonMistake, opening explanation, paragraph, scenario, closing
- [T6] Long lead that reads like a recap list. — evidence: lead enumerates "idempotent (bài 1) ... canary (bài 2) ... trần số vòng (bài 3) ... giám sát (bài 4)"
- [T3 (minor)] Unaccented Vietnamese in printed output. — evidence: exercise output "chuyen nguoi" / "agent xu ly"

## container-la-gi-va-khong-phai-la-gi
### Technical errors (fix ALL)
- where: quiz 2 explanation; paragraph 'Chung nhân kéo theo ba hệ quả'
  quote: Máy ảo phải khởi động cả một nhân hệ điều hành trên phần cứng giả lập, việc tính bằng chục giây
  why wrong: Khẳng định tuyệt đối mà chính realWorldExample của bài phản bác: Firecracker microVM khởi động trong khoảng 125 ms. Máy ảo hiện đại cũng dùng ảo hoá phần cứng chứ không 'giả lập' CPU.
  suggested fix: 'Máy ảo truyền thống phải khởi động cả một hệ điều hành, thường mất hàng chục giây (microVM như Firecracker rút còn khoảng trăm mili giây nhưng vẫn phải khởi động một nhân)'.
### Defects (fix only the cheap ones listed in the brief)
- [T5] Không có bài thất bại-trước-thành-công; người học chỉ gõ lệnh theo hướng dẫn. — evidence: Phần thực hành duy nhất là sim terminal 'docker-nginx' theo kịch bản, không có exercise
- [T4] Dàn ý không đọc được từ heading. — evidence: Cả bài chỉ một heading; bốn ý (namespace, cgroup, ba hệ quả, image vs container) dồn trong một paragraph
- [T6] Phần hiển thị không có flow/hình cho cơ chế namespace + cgroup. — evidence: Khối hình duy nhất là feynman chung cư (bị gập)
- [T6] Lặp ý. — evidence: Ý 'chung nhân nên cách ly yếu' lặp ở whyItMatters, realWorldExample, callout, quiz 4, practicePrompt, keyTakeaways, summary
- [T3] Đã kiểm, đúng. — evidence: Firecracker 2018 ~125 ms; CVE-2019-5736 runc

## dockerfile-va-bo-nho-dem-tung-lop
### Technical errors (fix ALL)
- where: code caption [1] (and the flow's last step / exercise model)
  quote: Chỉ RUN, COPY và ADD tạo lớp hệ thống tệp; ENV, EXPOSE, CMD chỉ ghi vào cấu hình image, nhưng vẫn là một bước trong chuỗi bộ nhớ đệm.
  why wrong: With BuildKit, which the same caption names as the builder, metadata-only instructions (EXPOSE, CMD, LABEL, ENTRYPOINT) produce no build step and do not invalidate later steps. Only ENV/ARG feed later RUN cache keys. The 'every instruction is a cache step' model is the legacy builder's.
  suggested fix: Say that under BuildKit only ENV/ARG affect the keys of later steps, and that CMD/EXPOSE are config, not cache steps (or label the exercise's 'CMD dựng lại' as a simplification).
### Defects (fix only the cheap ones listed in the brief)
- [T4] The finished Dockerfile and its CACHED caption come before any explanation of cache keys. — evidence: sections: lead → code (full Dockerfile) → heading
- [T6] Dense; the flow at [7] re-narrates paragraph [3]. — evidence: paragraphs [3] and [5] are each four bold run-ins of 1,500+ characters
- [T4] Mixes a concept definition into the mistakes section. — evidence: heading "Bốn dòng hay viết sai..." includes "ENTRYPOINT là chương trình cố định, CMD là tham số mặc định"
- [structure] Rendered collapsed under 'Học sâu hơn'; the hands-on Docker practice most readers would benefit from is hidden. — evidence: sim 'docker-build' sits after the exercise

## volume-bien-moi-truong-va-container-phu-du
### Technical errors (fix ALL)
- (none)
### Defects (fix only the cheap ones listed in the brief)
- [T4] Env vars and logging sit under a mount-point heading; one giant paragraph carries the whole lesson. — evidence: single heading "Một tệp sống hay chết theo container tuỳ vào việc nó nằm dưới điểm gắn nào" over a five-part paragraph incl. "Biến môi trường" and "Nhật ký"
- [T4] Rubric §2 asks for one in a lesson with commands; the anonymous-volume trap is only in realWorldExample and flow. — evidence: no callout with a 'Sai lầm thường gặp'/'Bẫy' label in the body
- [Voice] Same list in two adjacent fields. — evidence: whyItMatters "thay thế được bất cứ lúc nào: nâng phiên bản, dời sang máy khác, chạy thêm bản sao" vs lead "nâng phiên bản, dời sang máy khác, chạy thêm bản sao"

## nhieu-dich-vu-voi-compose
### Technical errors (fix ALL)
- (none)
### Defects (fix only the cheap ones listed in the brief)
- [T4] Heading chain nearly absent. — evidence: Single heading in the body; DNS, ports, readiness and limits all in one five-part paragraph (sections[2])
- [T6 (repetition)] Closing adds no new angle. — evidence: closing[0] 'Gọi nhau bằng tên dịch vụ, chỉ mở ports cho thứ cần ra ngoài, chờ sẵn sàng...' restates keyTakeaways[0..3] and summary.formula
- [T1 (minor)] Healthchecks are executed by the Docker engine; Compose only declares them and reads the status. — evidence: sections[2]: 'healthcheck là một lệnh Compose cho chạy định kỳ'; flow: 'Compose gọi một kiểm tra nhỏ'
- [T3] Accepted per rubric (no yaml CodeLanguage), noted as backlog. — evidence: code block YAML labelled 'text'
- [T6] Fine, but whyItMatters and lead already say the same. — evidence: summary.keyIdea 'Compose biến "cài năm thứ theo hướng dẫn ba trang" thành một tệp và một lệnh'

## du-an-dong-goi-mot-ung-dung
### Technical errors (fix ALL)
- where: sections[5] exercise task / explanation
  quote: Mã hiện cộng mọi lớp của mọi giai đoạn, như thể dựng một giai đoạn
  why wrong: Summing both stages counts two base images (node:22.9 1100 + slim 150) = 1705 MB; a single-stage build would be about 1100+420+35 = 1555 MB. The '89% tiết kiệm' is measured against a baseline that no real build produces.
  suggested fix: Compare against the build stage alone (1555 MB → 180 MB, ~88%), or drop the 'như thể dựng một giai đoạn' wording.
### Defects (fix only the cheap ones listed in the brief)
- [T4] No heading chain; five topics live as bold lead-ins inside one paragraph block. — evidence: only heading "Image sẵn sàng là image vẫn đúng khi máy của bạn bị lấy đi"; Dockerfile appears before any heading
- [T6/voice] Same idea in nearly every field. — evidence: "chạy sạch" in whyItMatters, openingOptions, paragraph, bash caption, flow, practicePrompt, summary, application, keyTakeaways
- [T6/voice] Repeated without new angle. — evidence: "Thẻ theo commit" in quiz 1, paragraph, flow, keyTakeaways, summary
- [T6] Dense wall of text. — evidence: paragraph block with five bold sub-sections (thư mục ghi được / HEALTHCHECK / chạy sạch / thẻ / quét)

## ci-la-gi-va-vi-sao-can-no
### Technical errors (fix ALL)
- (none)
### Defects (fix only the cheap ones listed in the brief)
- [T5] Chuẩn §5.1 yêu cầu ≥ 1 câu đọc mã. — evidence: Bài có mã (exercise) nhưng không câu quiz nào đọc mã/dự đoán đầu ra
- [T6] Câu lệch nghĩa: ý là 'lỗi phổ biến nhất'. — evidence: practicePrompt: 'Thay đổi phổ biến nhất trong đội là lỗi định dạng'
- [T4] Dàn ý nằm trong chữ đậm; khối hình duy nhất không hiển thị. — evidence: Chỉ một heading cho cả bài; feynman (dây chuyền) ở đầu nhưng bị gập
- [T6] Lặp ý. — evidence: 'pipeline 40 phút ... ba mươi commit' gần như nguyên câu ở paragraph và quiz 5 explanation
- [T3] Đã kiểm, đúng. — evidence: Fowler 'Continuous Integration' (2000, sửa nhiều lần); GitHub Actions timeout mặc định 6 giờ

## cache-va-song-song-trong-pipeline
### Technical errors (fix ALL)
- where: code caption [1], YAML comment, flow step 1
  quote: (trên main thì không, để commit nào cũng có kết quả) / "main: xếp hàng" / "riêng nhánh main thì không huỷ để mỗi commit đều có kết quả"
  why wrong: With a concurrency group and cancel-in-progress false, GitHub Actions keeps at most one running and one pending run per group. A newer queued run cancels the older pending one, so with several quick pushes to main the intermediate commits get no result.
  suggested fix: Say main runs are not cancelled mid-run but may be superseded while pending. For a result on every commit, use a per-commit group on main (e.g. group: ci-${{ github.ref == 'refs/heads/main' && github.sha || github.ref }}).
### Defects (fix only the cheap ones listed in the brief)
- [T4] Parallelism, cancellation and test selection get no heading of their own. — evidence: only one heading ("Khoá cache phải đổi đúng lúc thư viện đổi") for a lesson titled 'Cache, song song và pipeline nhanh'
- [T2] Sharding by measured time and test-impact selection are stated, not shown; the depth goes almost entirely to caching. — evidence: "**Song song, rồi làm ít hơn một cách an toàn.**" (one bold part of paragraph [3])
- [T6] Overloaded blocks. — evidence: paragraph [3] is about 2,300 characters in four bold parts; the YAML caption is about 600 characters
- [T1 (minor)] Slightly contradictory; the flow ignores the fixed per-machine cost it just described. — evidence: flow: "thời gian chờ giảm gần bốn lần nếu các mảnh có độ dài gần nhau" vs body "không đúng bằng số máy: mỗi máy trả chi phí khởi động riêng"

## bi-mat-va-quyen-trong-pipeline
### Technical errors (fix ALL)
- where: quiz[3].explanation
  quote: cấp một mã thông báo sống vài phút ... mã thông báo bị lấy cũng hết hạn gần như ngay
  why wrong: Cloud OIDC credentials default to about an hour (AWS AssumeRoleWithWebIdentity 1 h, configurable up to the role max), and the lesson's own body says 'từ vài phút tới khoảng một giờ tuỳ cấu hình'; 'expires almost immediately' overstates it.
  suggested fix: Say the token lives for the configured session, typically minutes to about an hour, so a leak is bounded to that window.
### Defects (fix only the cheap ones listed in the brief)
- [T4] The workflow appears before any concept is explained; only one heading in the lesson. — evidence: lead -> code (full YAML) -> heading "Ai mở được pull request thì quyết định được mã chạy trong CI"
- [Voice] Near-duplicate sentences in adjacent fields. — evidence: whyItMatters "quyền đẩy image lên kho, quyền triển khai lên production, khoá dịch vụ đám mây" vs lead "quyền đẩy image, quyền triển khai, khoá dịch vụ đám mây"
- [T6] Repeats the YAML caption and paragraph point by point. — evidence: flow steps 'Quyền mặc định chỉ đọc' ... 'Mã thông báo ngắn hạn qua OIDC'

## trien-khai-tu-dong-canary-va-quay-lai
### Technical errors (fix ALL)
- (none)
### Defects (fix only the cheap ones listed in the brief)
- [T4] Heading chain missing. — evidence: No heading at all in sections; structure carried only by bold leads inside a 4-part paragraph and a 3-part callout
- [T1 (minor)] Inconsistent nấc. — evidence: code comment 'nấc trung gian: lỗi phụ thuộc tải lộ ra ở đây' (25%) vs flow 'Lỗi chỉ xuất hiện ở tải lớn sẽ lộ ra ở 50%'
- [T1 (minor)] Overstated: mid-rollout old and new instances coexist; the point is no controlled analysis, not no group. — evidence: paragraph: rolling 'khi bản mới lỗi thì nó đã ở trên nhiều máy, và không có nhóm nào để so'
- [T6] Callout overloaded. — evidence: callout 'Bẫy: quay lại chỉ cứu được mã...' contains three bold parts, the first ('quay lại là trỏ về image cũ') not about the trap
- [T6 (repetition)] Repeated framing. — evidence: whyItMatters / subtitle / summary.keyIdea all say a small share limits who a bug touches

## test-chap-chon-va-giu-pipeline-xanh
### Technical errors (fix ALL)
- (none)
### Defects (fix only the cheap ones listed in the brief)
- [T4] Probability compounding, shared state, quarantine and auto-retry are all bold lead-ins inside one paragraph block rather than headed steps. — evidence: only heading "Loại chập chờn hay gặp nhất: kiểm thử đoán thời gian"
- [T6/voice] Quarantine-owner point repeated across fields. — evidence: "người nhận việc và một hạn" in realWorldExample, paragraph, quiz 4, flow, keyTakeaways
- [T6/voice] Same sentence idea four times. — evidence: "che luôn những lỗi thật chỉ thỉnh thoảng xảy ra" in paragraph, quiz 3, keyTakeaways, summary.commonMistake
- [T5] Recall question; fine as the one definitional item. — evidence: quiz[0] "Nguyên nhân phổ biến nhất của kiểm thử chập chờn là gì?"

## tai-hien-thu-hep-gia-thuyet
### Technical errors (fix ALL)
- (none)
### Defects (fix only the cheap ones listed in the brief)
- [T6] Explanation lặp thân bài thay vì dạy thêm. — evidence: quiz 2 explanation chép gần nguyên câu 'Có thể do bộ nhớ đệm ... kiểm được trong một phút' của paragraph; quiz 4 chép callout vịt cao su; quiz 5 chép paragraph 'mỗi lần đổi một thứ'
- [T1] Chênh 0,5 chứ không phải 'vài đồng'; lệch nhỏ trong câu chuyện. — evidence: scenario: 'Có khách báo tổng sai vài đồng' rồi nguyên nhân là '12,5' cộng thành 12
- [T4] Dàn ý không đọc được từ heading. — evidence: Chỉ một heading; năm ý quy trình nằm trong một paragraph năm đoạn in đậm; feynman (ống nước) bị gập
- [T6] Hướng 'nửa trên' tuỳ nước vào từ đâu; nên nói 'nửa còn nước'. — evidence: feynman: 'Khoá van giữa nhà: còn rỉ thì rò ở nửa trên'
- [T3] Đã kiểm, đúng. — evidence: realWorldExample 500-mile email (Trey Harris, 2002): sendmail cũ đọc cấu hình bản mới, timeout 0 ≈ 3 ms

## git-bisect-tim-commit-gay-loi
### Technical errors (fix ALL)
- where: code block [2] caption + trace
  quote: Chạy thật với git 2.39 ... [432de66…] Thay đổi số 129 ... [7abd1bc…] Thay đổi số 80 ... Cả phiên tốn 11 lần chạy cho 256 commit
  why wrong: Rebuilt the described repo (256 linear commits after v2.3.0, 128/129 not importable, first bad commit 183, the same kiem-phi.sh) and ran it with git 2.39.5. After the 125 at commit 128, git deterministically picks 127 (good), not 129 then 80, and the whole session is 9 runs, not 11. Git's skip choice depends only on the candidate list, so the 'real run' trace does not reproduce. The writer's repo may differ in some unstated way, but nothing in the caption suggests it does.
  suggested fix: Re-run and paste the actual output, or drop 'Chạy thật' and the '11 lần ... một bước vì commit thay thế nằm lệch' arithmetic.
- where: exercise explanation
  quote: Git thật không dời sang commit liền sau mà chọn commit khác theo cách giả ngẫu nhiên, tránh xa chỗ vừa bỏ qua
  why wrong: In the same reproduction git chose the adjacent commit (127) right after skipping 128. Its skip choice is pseudo-random with a bias, not a rule of 'staying far away'.
  suggested fix: "Git chọn một commit khác trong khoảng theo cách giả ngẫu nhiên (có thể ngay cạnh)"
### Defects (fix only the cheap ones listed in the brief)
- [T4/T6] The argument chain is good, but it is delivered as one wall of text. — evidence: no heading blocks at all; paragraph [1] holds five bold run-ins of about 2,800 characters
- [structure] Practice block tests a command the lesson does not teach (collapsed anyway). — evidence: sim task: "hoàn tác đúng commit ấy bằng git revert (lệnh này không nằm trong bài...)"
- [voice] Repeated figure; the flow largely restates the body. — evidence: "1.000 commit cần khoảng 10" appears in explanation, paragraph [1] and the flow
- [T1 (overstatement)] Too absolute (e.g. purging a leaked secret). — evidence: quiz 5 explanation: "Viết lại lịch sử đã chia sẻ thì không bao giờ là lựa chọn."

## loi-tranh-chap-va-loi-luc-co-luc-khong
### Technical errors (fix ALL)
- (none)
### Defects (fix only the cheap ones listed in the brief)
- [T4] No heading at all; four bold sub-claims in one long paragraph carry the whole argument. — evidence: sections: lead -> paragraph -> code -> exercise -> flow -> scenario -> closing
- [Voice] Same sentence in five fields. — evidence: explanation "Mỗi yêu cầu riêng lẻ đều đúng" / paragraph "Mỗi yêu cầu chạy một mình đều đúng" / flow "Mỗi dòng mã đều đúng nếu chạy một mình" / realWorldExample "Mỗi yêu cầu chạy một mình đều đúng" / keyIdea "Mỗi bên đều đúng"
- [T6] Visual adds no step the prose has not already given. — evidence: flow 'Hai yêu cầu cùng mua món cuối cùng' duplicates diagram and opening explanation

## viet-lai-su-co-va-kiem-thu-hoi-quy
### Technical errors (fix ALL)
- (none)
### Defects (fix only the cheap ones listed in the brief)
- [T4] Prerequisite shown before it is taught. — evidence: No headings; the postmortem template (sections[1]) with '5 Whys' and 'không nhắm vào cá nhân' appears before either concept is explained
- [T4] Two topics braided without signposting. — evidence: lead orders 'kiểm thử hồi quy' then 'postmortem'; paragraph[2] covers postmortem first then tests; flow interleaves both
- [T6] Whole lesson body in one block. — evidence: sections[2] paragraph with five bold parts covering blameless, 5 Whys, action items, red-first tests, red-for-the-right-reason
- [T6 (repetition)] Same line three times. — evidence: subtitle 'Một lỗi đã sửa mà không để lại kiểm thử là một lỗi đã hẹn ngày quay lại' ~ summary.keyIdea ~ closing[0] 'là một lỗi không quay lại'
- [T1 (minor)] 'duy nhất' overclaims (comments, ADRs, postmortems also carry memory). — evidence: whyItMatters: 'Kiểm thử hồi quy là thứ duy nhất nhớ thay cả đội'
