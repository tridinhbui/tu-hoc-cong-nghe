## phu-thuoc-va-ghim-phien-ban  (w1)
### T1 imprecisions (fix)
- "người cài nó giải phụ thuộc theo khoảng trong package.json của bạn chứ không theo tệp khoá của bạn" — Correct for package-lock.json; npm-shrinkwrap.json is the published exception and is not mentioned (minor).

## tich-hop-lien-tuc  (w1)
### Technical errors (fix ALL)
- quiz[2].explanation: "Không hệ thống CI nào tự tắt một kiểm tra vì nó đỏ nhiều - việc tắt luôn là một quyết định của con người" — Sai, và mâu thuẫn với chính realWorldExample của bài: bài 'Flaky Tests at Google and How We Mitigate Them' (2016) mô tả công cụ theo dõi độ chập chờn và TỰ ĐỘNG cách ly (quarantine) bài kiểm thử khi nó chập chờn quá ngưỡng; vài dịch vụ CI thương mại cũng có tính năng tự cách ly. FIX: Viết: 'Cổng thông thường không tự tắt một kiểm tra; vài hệ thống lớn như ở Google tự cách ly bài chập chờn, nhưng đó là công cụ dựng có chủ đích và vẫn có người theo dõi danh sách cách ly.'
### T1 imprecisions (fix)
- flow bước 4: "Nó phải được sửa hoặc gỡ ngay" vs scenario go_bo: "Gỡ kiểm tra đó khỏi danh sách bắt buộc" → ending bad — Lời khuyên 'gỡ' trong flow mâu thuẫn với scenario và callout (chỉ nói sửa hoặc thay bằng mock).

## tu-ma-nguon-toi-thu-chay-duoc  (w1)
### T1 imprecisions (fix)
- quiz[3] "Phụ thuộc nào hay bị quên khai báo nhất?" → "Công cụ hệ thống có sẵn trên máy lập trình viên" — Khẳng định xếp hạng 'nhất' không có nguồn; nên viết 'hay bị quên vì không có tệp khai báo'.

## ra-soat-ma  (w2)
### T1 imprecisions (fix)
- Rà soát mã (code review) là chỗ duy nhất trong quy trình có người hỏi những câu đó. — Hơi quá đà (design review, pair programming cũng hỏi), nhưng không sai về bản chất. Đã kiểm các nguồn: SmartBear/Cisco (~2.500 lần rà soát, 200–400 dòng), Bacchelli & Bird ICSE 2013, tiền tố Nit:/Optional:/FYI: của Google, Conventional Comments - đều khớp. Mã in 32549.999999999996 đúng.

## do-phu-kiem-thu  (w2)
### T1 imprecisions (fix)
- cách coverage.py vẫn đo trên các bản Python trước 3.12, thu nhỏ lại — Chưa kiểm chứng được/không chính xác hẳn: mặc định coverage.py dùng bộ trace viết bằng C (cùng cơ chế trace); sys.monitoring chỉ là lựa chọn bật thêm từ 3.12, không phải thay thế ngay ở 3.12. Mã chạy đúng 3/3, 3/3, 2/3 TRƯỢT; quiz 3 (phủ dòng 100%, nhánh 50%, cạnh 3->5) đúng; mốc 60/75/90% của Google Testing Blog 2020 khớp.

## trien-khai-khong-gian-doan  (w2)
### Technical errors (fix ALL)
- sections[3] code (YAML), comment on readinessProbe: "# chỉ nhận lưu lượng khi /san-sang trả 2xx" — Kubernetes httpGet probes count any status 200-399 as success, so a 3xx also marks the pod ready; the comment states a narrower rule than the real one (the caption says 'mã thành công', which is right). FIX: # chỉ nhận lưu lượng khi /san-sang trả mã 200-399

## co-tinh-nang  (w2)
### Technical errors (fix ALL)
- sections[5] code caption: "Nếu chỉ băm mã người dùng, hai nhóm sẽ trùng trọn 496 người." — 496 is the size of the flag-salted 5% group. Hashing only the user id selects a different group (466 users with this sha256 % 100 scheme), so the two flags would overlap on all 466, not 496. FIX: "Nếu chỉ băm mã người dùng, hai cờ sẽ chọn đúng cùng một nhóm, trùng trọn vẹn."
### T1 imprecisions (fix)
- Knight Capital: "trong khoảng 45 phút công ty lỗ hơn 400 triệu USD. Báo cáo của SEC (2013)" — Checked: consistent with the SEC 2013 order (8 servers, Power Peg flag reuse, ~45 min, ~$460M). Not a defect, recorded as verified.

## di-tru-du-lieu-khi-trien-khai  (w2)
### T1 imprecisions (fix)
- "trong một phút" (subtitle/heading) vs "Quay lui mã là ... vài phút" (paragraph) — Small internal inconsistency.

## di-tru-du-lieu-khi-trien-khai  (w2)
### T1 imprecisions (fix)
- quiz Q3 correct option 'Để không khoá bảng quá lâu và chặn các thao tác khác'; explanation 'làm mọi lệnh ghi khác xếp hàng' — In PostgreSQL a big UPDATE takes row locks (and a ROW EXCLUSIVE table lock that does not block other DML), so only writes to those rows wait. The lesson's own callout says this correctly ('mọi lệnh ghi khác vào chúng phải chờ'); the quiz overstates it.
- rồi mới xoá dữ liệu theo mô hình cũ - mỗi bước là một lần triển khai riêng, lui được — Stripe 2017 'Online migrations at scale' facts check out (subscriptions, dual write, reads, writes, remove old data), but calling every step reversible contradicts the lesson's own point that the final delete is the one irreversible step.

## tai-lieu-va-ban-giao-hieu-biet  (w3)
### Technical errors (fix ALL)
- sections[3] paragraph + sections[2] conceptTable (Kiểm thử): "Mã sai thì chương trình hỏng, kiểm thử sai thì kiểm thử đỏ" — Một kiểm thử khẳng định sai điều (ví dụ chốt đúng hành vi lỗi, hoặc yêu cầu đã đổi mà mã chưa đổi) vẫn xanh. Kiểm thử chỉ đỏ khi mã lệch khỏi điều nó khẳng định; conceptTable cũng nói kiểm thử là 'loại tài liệu duy nhất tự báo khi nó trở nên sai', cùng quá đà. FIX: 'Mã đổi mà kiểm thử không đổi theo thì kiểm thử đỏ' - và nói rõ kiểm thử chốt sai điều thì vẫn có thể xanh.

## on-tap-tu-ma-nguon-toi-nguoi-dung  (w3)
### T1 imprecisions (fix)
- Đổi cấu trúc dữ liệu thì tách thành nhiều lần triển khai, vì đó là chỗ duy nhất đường lui có thể bị phá. — Khẳng định quá đà: gửi email/thông báo, gọi API thanh toán bên ngoài, xoá tệp cũng là thao tác không lui được. Nên viết 'chỗ phổ biến nhất'.

## no-ky-thuat  (w3)
### Technical errors (fix ALL)
- application.message: "sort | uniq -c | sort -rn | head trong kho mã của bạn để thấy năm tệp bị sửa nhiều nhất" — head mặc định in 10 dòng, nên lệnh cho mười tệp chứ không phải năm. FIX: Dùng head -5, hoặc đổi chữ thành 'mười tệp'.
### T1 imprecisions (fix)
- Martin Fowler gọi đó là nợ vô tình — Đã kiểm: khớp góc 'prudent-inadvertent' trong Technical Debt Quadrant của Fowler. Năm 1992 của Cunningham (OOPSLA) cũng đúng. Knight Capital (1/8/2012, Power Peg ngừng từ 2003, 1/8 máy chủ, ~45 phút, SEC ghi lỗ hơn 460 triệu USD) khớp lệnh của SEC.

## hau-su-co-khong-do-loi  (w3)
### Technical errors (fix ALL)
- sections feynman.intro: "Nhà bạn có người cắm nhầm ổ điện và bị giật. Nhắc cả nhà cẩn thận hơn thì lần sau vẫn có người nhầm. Lắp cầu dao tự ngắt mới đổi được kết cục." — Cầu dao tự ngắt (aptomat/MCB) ngắt khi quá dòng/ngắn mạch, không bảo vệ người khỏi bị giật; thứ đó là cầu dao chống giật/chống rò (RCD/ELCB). 'Cắm nhầm ổ điện' cũng không phải cách người ta bị giật. FIX: 'Có người chạm vào dây hở và bị giật... Lắp cầu dao chống giật (RCD) mới đổi được kết cục.'
### T1 imprecisions (fix)
- bản dùng được là một bản chụp tạo trước đó khoảng sáu giờ — Đã kiểm: GitLab 31/1/2017 - xoá thư mục dữ liệu trên máy chính vì tưởng là máy phụ, 5 cơ chế sao lưu/nhân bản không chạy, khôi phục từ bản chụp LVM khoảng 6 giờ trước, biên bản gọi người gõ lệnh là 'team-member-1', có hành động phân biệt prompt giữa các máy - khớp.

## quan-sat-he-thong-dang-chay  (w3)
### Technical errors (fix ALL)
- sections[2] code (log vs trace) + caption: ""event":"payment_timeout","order_id":881,"latency_ms":3000 ... └─ payment        2950 ms" — The same request's payment call is logged at 3000 ms but its trace span is 2950 ms; with cart 40 + inventory 25 a 3000 ms payment call cannot fit in a 3020 ms checkout span. The caption's '5 ms còn lại' also reads as if the remaining 70 ms were 5 ms. FIX: Make latency_ms 2950 (or the span 3000 and checkout 3070), and say '5 ms là phần checkout tự xử lý, ngoài ba lời gọi con'.

## on-tap-tu-ma-nguon-toi-nguoi-dung  (w3)
### T1 imprecisions (fix)
- Nhóm nghiên cứu DORA khảo sát hơn hai mươi nghìn người làm phần mềm qua nhiều năm — Unverified wording: Accelerate reports ~23,000 survey responses (2014-2017), not necessarily unique people. Direction of the finding is correct.

## di-cung-nhau-va-gay-ra-nhau  (w4)
### T1 imprecisions (fix)
- Cách giải thích được chấp nhận rộng rãi là nguyên nhân chung: người chủ động dùng hormone vốn khoẻ hơn — Overstated: healthy-user bias is one widely cited explanation of the NHS/WHI gap, but the timing hypothesis (age at initiation) is an equally mainstream account; presented as the settled explanation.

## thu-nghiem-a-b  (w4)
### T1 imprecisions (fix)
- Ở cỡ mẫu đã định, khác biệt còn 1,5% và vượt ngưỡng đáng phát hành mà đội đặt từ đầu. — Node 'good' chỉ kiểm ngưỡng thực tiễn, bỏ bước 'có vượt khỏi nhiễu không' mà flow nói phải đúng cả hai; '1,5%' cũng không rõ là tương đối hay điểm phần trăm. Đã kiểm: mô phỏng in đúng 5%/19%, 1 − 0,95²⁰ ≈ 64%, chuyện Bing (HBR 2017, +12%, >100 triệu USD/năm ở Mỹ) khớp.

## pheu-va-cho-roi  (w4)
### Technical errors (fix ALL)
- sections[5] comparison right + practicePrompt explanation: ""Rơi đều mọi bước": "Bước nào cũng còn ít khoảng trống, nên sửa giao diện lúc này cho lợi ích nhỏ."" — By the lesson's own ceiling arithmetic, a step losing one third (the practice case: about 2/3 kept at each of four transitions ≈ 20%) has a ceiling of +50% relative (20% → 30%), more headroom than the 80% step the code says only lifts 20% → 25%. The conclusion (no single cheap cause, so look at product value) is defensible; the 'little headroom' reason is not. FIX: Say there is no single barrier to remove, so each step needs separate work and the cause is more likely the product's value, rather than claiming each step has little headroom.
### T1 imprecisions (fix)
- realWorldExample "Theo Spool, số khách mua hàng tăng 45%, thêm khoảng 300 triệu USD doanh thu trong năm đầu" — Checked against Spool's 2009 'The $300 Million Button': matches. Recorded as verified.

## co-mau-va-y-nghia-thong-ke  (w4)
### T1 imprecisions (fix)
- realWorldExample: "Bài tổng quan ... của Ron Kohavi và đồng nghiệp ở Microsoft (2009) phổ biến quy tắc ước chừng: mỗi nhóm cần khoảng 16σ²/Δ² người" — Chưa xác minh: theo trí nhớ của tôi, bài 2009 (và bài KDD 2007) đưa công thức n = (4rσ/Δ)², với r = 2 thì ra 64σ²/Δ² tổng; dạng 16σ²/Δ² mỗi nhóm là của van Belle (2002) và sách Kohavi–Tang–Xu (2020). Phép tính 121.600 thì đúng.

## chi-so-phu-phiem  (w4)
### T1 imprecisions (fix)
- practicePrompt.explanation "Đăng ký tăng mà doanh thu đứng yên nghĩa là người mới vào rồi đi" — Khẳng định quá chắc: người mới có thể ở lại nhưng không trả tiền; nên viết 'thường là' hoặc nêu cả khả năng không chuyển đổi.

## di-cung-nhau-va-gay-ra-nhau  (w4)
### T1 imprecisions (fix)
- Nếu quan hệ thật là ngược lại, việc cắt kênh hỗ trợ không giảm được rời bỏ — aiLab error note for the support case calls it a reversed relation, while the body/conceptTable files this exact case under 'Nguyên nhân chung' (confounder). Imprecise labelling of the structure the lesson is teaching.
- Cách giải thích được chấp nhận rộng rãi là nguyên nhân chung: người chủ động dùng hormone vốn khoẻ hơn — WHI/Nurses' facts check out (E+P arm, CHD HR ~1.29), but presenting healthy-user confounding as the single accepted explanation omits the timing-of-initiation hypothesis (WHI women were older). Oversimplification not flagged.

## do-cai-gi-o-san-pham  (w4)
### T1 imprecisions (fix)
- Đây là ý đã gặp ở chặng nền tảng dữ liệu: bit không mang ý nghĩa, kiểu mới mang. — Cross-stage callback is plausible (professional Chặng 1 'Giá trị: kiểu...') but was not verified in the earlier lesson's text.

## chi-so-dan-dat  (w5)
### Technical errors (fix ALL)
- sections[8] scenario node them_chi_so: "Danh sách thưởng thành mười hai tiêu chí" — The prior node set one North Star plus two guardrails (3 metrics) and the choice was 'Thêm năm chỉ số nữa'; 3 + 5 = 8, not 12. FIX: "Danh sách thưởng thành tám tiêu chí" or change the choice to match 12.

## uu-tien-va-chi-phi-tri-hoan  (w5)
### T1 imprecisions (fix)
- "**Chi phí trì hoãn đo thời gian, không đo giá trị.**" — Imprecise lead claim: Cost of Delay is value lost per unit time; the next sentences use it as value. The bolded topic sentence states the opposite of what is meant.

## chia-nho-va-giao-tung-phan  (w5)
### T1 imprecisions (fix)
- Tin xấu đến muộn mà chỗ rủi ro nhất vẫn chưa được kiểm chứng — Mâu thuẫn trong cùng node 'de': câu ngay trước nói khách thật đã thử và 'đa số khách vẫn thích gọi điện hơn' - tức giả định rủi ro nhất VỪA được kiểm, chỉ là muộn.

## on-tap-quy-loi-ich-tuong-lai-ve-hien-tai  (w6)
### T1 imprecisions (fix)
- callout: "Chọn 5% cho một dự án trên sản phẩm mới ra mắt là nói rằng bạn tin sản phẩm ấy còn nguyên hình dạng này sau hai năm"; quiz keyed "Rằng sản phẩm ấy sẽ giữ nguyên hình dạng suốt hai năm" — By the lesson's own survival reading, 5%/quarter implies ~68% survival over eight quarters (~32% failure), not a belief it stays intact. Overstated claim, also keyed in quiz.
- openingQuestion: "Hai phương án cùng tốn một tuần làm và cùng tiết kiệm 12 giờ" — A week of work (~40h) to save 12 hours is net-negative for both options; the question ignores that a careful learner would reject both.

## xay-thu-khong-ai-can  (w6)
### T1 imprecisions (fix)
- keyTakeaways: "nhiều người thử mà không ai quay lại là bệnh không cần"; paragraph "Không tìm thấy thì ít người thử, nhưng ai đã thử thì quay lại" — Oversimplified diagnostic stated as a rule: no-return also comes from bad usability or from naturally infrequent needs (sharing a report monthly), which a weekly-return count misreads. Not flagged as a model limit.

## noi-khong-va-chi-phi-co-hoi  (w6)
### Technical errors (fix ALL)
- sections[2] paragraph + quiz Q1 explanation: "nhận thêm 4 việc mà không bỏ gì thì thành 12 ÷ 4 = 3 tháng - cho mọi việc, kể cả việc đã hẹn từ trước" — Little's law gives the average time in system at steady state; it does not say every item slows. Under first-in-first-out, items already promised finish on their old schedule and only the newcomers wait. Everything slowing evenly requires the team to work all items in parallel, an assumption the lesson does not state. FIX: "- trung bình; và nếu đội làm song song mọi việc dở (điều hay xảy ra), cả việc đã hẹn từ trước cũng chậm theo."
### T1 imprecisions (fix)
- "Tại hội nghị WWDC năm ấy ông nói tập trung là biết nói không ... rồi Apple thu dòng máy về một lưới bốn ô" — WWDC 1997 quote checks out; the four-quadrant grid was presented in 1998, which the vague 'rồi' covers. Verified, not an error.

## on-tap-do-luong-va-chon-viec  (w6)
### T1 imprecisions (fix)
- Câu hỏi về cách họ đang xoay xở đưa bạn lên bậc bằng chứng cao nhất — practicePrompt explanation: asking a question is not itself top-rung evidence. Lesson 96 (kiem-chung-truoc-khi-xay) puts traces of paid cost / actual payment at the top and treats 'hỏi về quá khứ' as a separate step. Mild inconsistency with a neighbouring lesson (rule 5).
