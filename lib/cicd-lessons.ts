import type { Lesson } from "./lesson-types";

// Chặng 40 "CI/CD: kiểm tra và phát hành tự động" (ids 1930-1935, professional track).
//
// Nối tiếp chặng Docker: image đã đóng gói được, giờ để máy tự dựng, tự kiểm và
// tự đưa lên mỗi lần đẩy mã. Ví dụ pipeline viết theo cú pháp GitHub Actions vì
// đó là thứ người học dễ gặp nhất, nhưng mọi nguyên tắc (fail-fast, cache theo
// tệp khoá, bí mật và PR từ fork, canary, test chập chờn) áp dụng cho mọi hệ CI.

export const CICD_LESSONS: Lesson[] = [
  {
    "id": 1930,
    "slug": "ci-la-gi-va-vi-sao-can-no",
    "title": "CI/CD, Bài 1: CI là gì và vì sao cần nó",
    "subtitle": "Một cổng tự động mà mọi thay đổi phải đi qua - vì con người luôn quên chạy lại kiểm thử.",
    "duration": "10 phút",
    "difficulty": "Trung bình",
    "emoji": "🔁",
    "track": "professional",
    "whyItMatters": "Gộp mã nhỏ và thường là cách rẻ nhất để tránh những lần gộp kéo dài cả buổi, nhưng nó chỉ an toàn khi lần gộp nào cũng được kiểm. Kiểm thử thì chỉ bảo vệ bạn khi nó được chạy, và trong một đội luôn có người đẩy mã lúc vội. CI (tích hợp liên tục) biến \"nhớ chạy kiểm thử\" từ thói quen thành luật.",
    "openingQuestion": "Đội có đủ unit test, nhưng mỗi tuần vẫn có lỗi lọt lên nhánh chính. Nguyên nhân phổ biến nhất?",
    "openingOptions": [
      "Unit test viết chưa đủ nhiều nên không phát hiện được mọi loại lỗi",
      "Kiểm thử chỉ chạy khi có người nhớ chạy, trên máy của chính người đó",
      "Nhánh chính nhận quá nhiều thay đổi cùng lúc nên kiểm thử bị lẫn lộn",
      "Máy của lập trình viên quá yếu để chạy hết toàn bộ bộ kiểm thử"
    ],
    "correctOption": 1,
    "explanation": "Một cổng chỉ chạy khi có người nhớ chạy thì không phải là cổng (đúng như bài công cụ và thói quen ở chặng JavaScript). Người vội bỏ qua, người khác chạy trên máy có sẵn biến môi trường hay dữ liệu cục bộ mà máy sạch không có. Viết thêm kiểm thử không giúp gì nếu chúng không được chạy; cái cần bỏ là khâu \"nhớ\" - cho máy chạy chúng với mọi thay đổi, và khoá nhánh chính để chỉ nhận thay đổi đã xanh.",
    "diagram": [
      {
        "label": "Đẩy mã lên một nhánh hoặc mở pull request",
        "arrow": true
      },
      {
        "label": "CI dựng trên máy sạch và chạy kiểm tra",
        "arrow": true
      },
      {
        "label": "Kết quả gắn vào pull request: xanh hoặc đỏ",
        "arrow": true
      },
      {
        "label": "Nhánh chính chỉ nhận thay đổi đã xanh"
      }
    ],
    "realWorldExample": {
      "company": "Bài \"Continuous Integration\" của Martin Fowler (viết lần đầu năm 2000, đã sửa lại nhiều lần)",
      "description": "Bài viết được dẫn nhiều nhất về CI định nghĩa nó là một tập thực hành chứ không phải một công cụ: mỗi người đẩy commit vào nhánh chính ít nhất mỗi ngày, mỗi lần đẩy kích hoạt một bản dựng tự kiểm, bản dựng phải nhanh, và nhánh chính hỏng thì sửa trước mọi việc khác. Thứ tự ấy đáng để ý: nhịp gộp hằng ngày đứng đầu, máy chủ CI chỉ là thứ giữ cho nhịp đó an toàn. Một đội cài máy chủ CI nhưng vẫn gộp ba tuần một lần thì chưa làm CI theo nghĩa của bài."
    },
    "quiz": [
      {
        "question": "Hai đội làm cùng một lượng việc trong ba tuần. Đội A gộp nhánh tính năng một lần vào cuối tuần thứ ba; đội B gộp mỗi ngày, phần chưa xong giấu sau cờ tính năng. Vì sao đội B thường gộp ít đau hơn?",
        "options": [
          "Git chỉ tự gộp được thay đổi nhỏ; thay đổi lớn luôn phải giải xung đột bằng tay",
          "Mỗi lần gộp chỉ phải đối chiếu với một ngày thay đổi của người khác",
          "Cờ tính năng ngăn hai người cùng sửa một tệp, nên không còn xung đột nào",
          "Đội B chạy CI nhiều lần hơn, và chính việc chạy CI làm xung đột ít đi"
        ],
        "correct": 1,
        "explanation": "Xung đột sinh ra khi hai bên sửa chồng lên nhau, và lượng thay đổi chồng chéo tích luỹ theo thời gian nhánh sống. Gộp mỗi ngày giữ mỗi lần chỉ một ngày khoảng cách, lúc người sửa còn nhớ ngữ cảnh. Git tự gộp được những thay đổi không chạm nhau dù lớn cỡ nào; cờ tính năng chỉ giấu phần chưa xong khỏi người dùng chứ không ngăn ai sửa tệp nào; còn CI kiểm kết quả sau khi gộp chứ không làm xung đột ít đi."
      },
      {
        "question": "Các bước trong pipeline nên được xếp theo thứ tự nào?",
        "options": [
          "Bước rẻ và hay hỏng chạy trước, để người đẩy mã nhận phản hồi sớm nhất",
          "Bước quan trọng nhất chạy trước, vì lỗi ở đó là lỗi đắt nhất nếu lọt qua",
          "Bước lâu nhất chạy trước, để nó xong sớm và cả pipeline kết thúc sớm hơn",
          "Thứ tự không quan trọng, vì kết quả cuối vẫn chỉ là xanh hoặc đỏ"
        ],
        "correct": 0,
        "explanation": "Kiểm tra định dạng và kiểu mất vài giây và bắt được rất nhiều lỗi; kiểm thử đầu-cuối mất mười phút. Chạy cái nhanh trước và dừng ngay khi hỏng (fail-fast) nghĩa là một lỗi chính tả được báo trong ba mươi giây thay vì sau mười phút chờ. Bước quan trọng vẫn chạy - chỉ là sau những bước rẻ đã xanh. Khi các bước chạy tuần tự, đặt bước lâu nhất lên đầu không làm pipeline xong sớm hơn: tổng thời gian khi mọi bước xanh vẫn y nguyên, chỉ có phản hồi khi hỏng là tới muộn hơn. Thứ tự không đổi kết quả cuối, nhưng đổi thời gian người đẩy mã phải chờ để biết kết quả đó."
      },
      {
        "question": "\"Khoá nhánh chính\" (branch protection) thêm gì vào CI?",
        "options": [
          "Nó chặn mọi người đọc mã của nhánh chính nếu chưa được cấp quyền",
          "Nó tự sửa các lỗi CI tìm thấy trước khi thay đổi được gộp vào",
          "Nó làm CI nhanh hơn vì chỉ kiểm các tệp nằm trên nhánh chính",
          "Nó bắt buộc CI phải xanh trước khi gộp, nên kết quả đỏ không bị bỏ qua"
        ],
        "correct": 3,
        "explanation": "CI chỉ báo kết quả; khoá nhánh biến kết quả đó thành điều kiện. Không khoá thì một người vội vẫn gộp khi CI đang đỏ, \"sửa sau\". Khoá nhánh cũng thường kèm yêu cầu ít nhất một người duyệt - bài pull request ở chặng Git."
      },
      {
        "question": "Hàm này muốn tính số giây từ lúc đẩy mã tới lúc biết kết quả, khi pipeline dừng ở bước hỏng đầu tiên. Lời gọi in ra gì?\n```\nconst ds = [\n  { ten: \"e2e\", giay: 480 },\n  { ten: \"unit\", giay: 120 },\n  { ten: \"dinh-dang\", giay: 15 },\n];\nfunction tgPhanHoi(ds, loi) {\n  let s = 0;\n  for (const b of ds) {\n    if (b.ten === loi) break;\n    s += b.giay;\n  }\n  return s;\n}\nconsole.log(tgPhanHoi(ds, \"unit\"));\n```",
        "options": [
          "600 (= 480 + 120: e2e và unit chạy xong rồi mới dừng)",
          "615 (= 480 + 120 + 15: break không dừng được vòng for...of)",
          "480 (= chỉ e2e: break chạy trước khi cộng 120 của unit)",
          "120 (= chỉ bước hỏng: các bước đứng trước không tính)"
        ],
        "correct": 2,
        "explanation": "break đứng trước dòng cộng, nên khi gặp unit vòng lặp thoát mà chưa cộng 120: hàm in 480, báo phản hồi sớm hơn thực tế đúng bằng thời gian của bước hỏng. Bản đúng trong bài tập cộng trước rồi mới break, cho 600 - bước hỏng cũng phải chạy xong thì mới biết nó hỏng. break thoát hẳn vòng for...of, nên 15 giây của dinh-dang không bao giờ được cộng; còn các bước đứng trước bước hỏng vẫn phải chờ hết, nên kết quả không thể chỉ là 120."
      },
      {
        "question": "Pipeline hiện mất 40 phút. Hậu quả thực tế đáng lo nhất là gì?",
        "options": [
          "Người ta gộp nhiều thay đổi một lần hoặc bỏ qua CI, nên lỗi khó truy nguồn",
          "Hệ CI sẽ cắt ngang mọi job chạy quá 30 phút, nên kiểm thử không bao giờ xong",
          "Kiểm thử chạy lâu thì bắt được ít lỗi hơn, vì máy CI tự bỏ bớt các ca kiểm thử chậm",
          "Nhà cung cấp CI sẽ giới hạn số lần được chạy mỗi ngày của cả đội"
        ],
        "correct": 0,
        "explanation": "Phản hồi chậm làm thay đổi hành vi: người ta dồn nhiều thay đổi vào một lần đẩy để đỡ phải chờ, chuyển sang việc khác rồi quên, hoặc tìm cách bỏ qua. Lúc đó lần đỏ không còn chỉ thẳng vào một thay đổi, mà phải chia đôi cả đống commit để tìm thủ phạm - tức là đội quay về đúng những lần gộp lớn mà CI sinh ra để tránh. Giới hạn thời gian của job trên các hệ CI phổ biến tính bằng giờ (GitHub Actions mặc định 6 giờ), và không hệ nào tự bỏ ca kiểm thử chậm. Bài 3 nói về cách rút ngắn pipeline."
      }
    ],
    "keyTakeaways": [
      "Gộp nhỏ và thường: mỗi lần chỉ phải giải khoảng cách của một ngày.",
      "Mọi thay đổi qua cùng bộ kiểm tra trên máy sạch, không phụ thuộc trí nhớ ai.",
      "Xếp bước theo thời gian chia xác suất hỏng, nhỏ trước; dừng ngay khi có lỗi.",
      "Khoá nhánh chính biến kết quả CI thành điều kiện gộp.",
      "Pipeline chậm đẩy cả đội về lại những lần gộp lớn."
    ],
    "practicePrompt": {
      "question": "Pipeline gồm: kiểm thử đầu-cuối (8 phút), unit test (2 phút), kiểm tra định dạng (15 giây), theo đúng thứ tự đó. Lỗi hay gặp nhất khi đội đẩy mã là lỗi định dạng. Sửa gì trước?",
      "options": [
        "Bỏ hẳn bước kiểm tra định dạng vì lỗi định dạng không làm hỏng chức năng nào",
        "Đưa kiểm tra định dạng lên đầu và dừng ngay khi nó hỏng",
        "Chạy kiểm thử đầu-cuối trên một máy mạnh hơn để giảm tám phút chờ",
        "Chuyển toàn bộ pipeline sang chạy một lần vào cuối mỗi ngày làm việc"
      ],
      "correct": 1,
      "explanation": "Với thứ tự hiện tại, lỗi định dạng - loại hay gặp nhất - chỉ được báo sau hơn mười phút. Đưa bước 15 giây lên đầu cùng fail-fast thì phần lớn lỗi được báo trong chưa tới một phút, mà không tốn thêm máy nào."
    },
    "summary": {
      "keyIdea": "CI biến \"nhớ chạy kiểm thử\" thành một cổng tự động mà mọi thay đổi phải qua.",
      "formula": "CI tốt = gộp nhỏ và thường + mọi thay đổi qua máy sạch + bước rẻ, hay hỏng trước + fail-fast + khoá nhánh chính.",
      "commonMistake": "Có CI nhưng không khoá nhánh, nên kết quả đỏ bị bỏ qua khi đang vội.",
      "action": "Kiểm nhánh chính của dự án bạn: có gộp được khi CI đang đỏ không?"
    },
    "application": {
      "title": "Làm ngay hôm nay",
      "message": "Mở cài đặt kho mã của dự án bạn, tìm mục bảo vệ nhánh và kiểm: nhánh chính có yêu cầu CI xanh trước khi gộp không? Nếu không, bật lên và chọn đúng những bước kiểm tra bắt buộc.",
      "secondary": "Bài sau: viết pipeline đầu tiên."
    },
    "sections": [
      {
        "type": "lead",
        "text": "Chặng Docker cho bạn một image dựng lại được. Chặng này cho máy làm việc đó thay bạn, mỗi lần có thay đổi - kèm mọi kiểm tra bạn hay quên.\nNhưng CI không bắt đầu từ cái máy. Nó bắt đầu từ một thói quen: gộp mã vào nhánh chính thường xuyên, mỗi lần một ít. Bài này trả lời vì sao thói quen đó làm việc gộp bớt đau, và cái máy phải làm gì để thói quen ấy không làm hỏng nhánh chính."
      },
      {
        "type": "feynman",
        "title": "CI giải thích bằng dây chuyền đóng hộp",
        "intro": "Hình dung một xưởng đóng hộp sữa, và mỗi thay đổi mã là một hộp đi trên băng chuyền.",
        "columns": [
          "Khái niệm",
          "Xưởng",
          "Phần mềm"
        ],
        "rows": [
          [
            "Kiểm tra rẻ trước",
            "Cân trọng lượng ngay đầu băng chuyền",
            "Định dạng và kiểu chạy đầu tiên"
          ],
          [
            "Fail-fast",
            "Hộp nhẹ bị đẩy khỏi băng ngay, không đi tiếp",
            "Bước hỏng dừng cả pipeline"
          ],
          [
            "Máy sạch",
            "Mọi hộp qua cùng một máy kiểm, không phải tay từng người",
            "Kiểm thử chạy trên máy mới, không có gì cài sẵn"
          ],
          [
            "Khoá nhánh",
            "Hộp chưa qua kiểm không được vào kho",
            "Chưa xanh thì không gộp"
          ]
        ],
        "oneLiner": "Một xưởng không trông vào việc công nhân nhớ cân từng hộp; nó đặt cái cân lên băng chuyền."
      },
      {
        "type": "heading",
        "text": "Tích hợp liên tục là gộp nhỏ và thường; cái máy chỉ giữ cổng"
      },
      {
        "type": "paragraph",
        "text": "**Gộp càng thường, mỗi lần gộp càng rẻ.** Xung đột sinh ra từ khoảng cách giữa nhánh của bạn và nhánh chính, và khoảng cách đó giãn ra mỗi ngày nhánh chính nhận thay đổi của người khác (bài nhánh và gộp mã ở chặng Git). Gộp mỗi ngày thì mỗi lần chỉ phải đối chiếu một ngày thay đổi, lúc bạn còn nhớ mình vừa sửa gì. Gộp sau ba tuần thì phải giải một lần toàn bộ ba tuần của cả đội. Mức thường được khuyên là mỗi người đẩy vào nhánh chính ít nhất mỗi ngày; phần chưa xong thì giấu sau cờ tính năng (feature flag).\n**Gộp thường mà không có cổng thì nhánh chính hỏng thường.** Mười lần gộp mỗi ngày là mười cơ hội đưa lỗi vào chỗ cả đội dùng chung. Vì vậy mọi thay đổi - pull request, và cả lần đẩy thẳng lên nhánh chính nếu còn được phép - phải qua cùng một bộ kiểm tra trên một máy sạch: máy bắt đầu trống và chỉ cài những gì kho mã khai báo, nên lỗi \"chạy trên máy tôi\" lộ ra ngay. Rồi khoá nhánh chính (branch protection) biến kết quả thành điều kiện: CI chưa xanh thì nút gộp bị khoá, kể cả với người đang vội.\n**Cổng phải nhanh, nếu không người ta sẽ đi vòng.** Pipeline dừng ở bước hỏng đầu tiên (fail-fast), nên thứ tự quyết định bạn chờ bao lâu để biết mình sai. Một bước nên đứng trước nếu nó rẻ và hay hỏng; chính xác hơn, xếp theo thời gian chạy chia cho xác suất hỏng, nhỏ trước. Lý do: đổi chỗ hai bước kề nhau A và B, đặt A trước tốn trung bình tA + (1 − pA)·tB, đặt B trước tốn tB + (1 − pB)·tA, và A trước có lợi đúng khi tA/pA < tB/pB. Một pipeline 40 phút đẩy cả đội về đúng thói quen CI muốn bỏ: dồn nhiều thay đổi vào một lần đẩy để đỡ chờ, và một lần đỏ chứa ba mươi commit khó truy hơn nhiều so với một lần đỏ chứa một commit.\n**CI dừng ở chỗ gộp; CD đi tiếp.** CI trả lời \"thay đổi này có làm hỏng gì không\". CD (phân phối hoặc triển khai liên tục) nhận thay đổi đã gộp và đưa nó tới người dùng: dựng image, đẩy lên kho, triển khai dần, quay lại khi hỏng - nội dung của Bài 5."
      },
      {
        "type": "callout",
        "label": "Kiểm thử bạn không chạy được trên máy sạch",
        "text": "Lần đầu bật CI thường đỏ ngay dù trên máy ai cũng xanh. Đó không phải lỗi của CI: đó là những phụ thuộc ẩn - một tệp chưa commit, một biến môi trường trong shell của ai đó - mà giờ mới lộ ra. Sửa chúng là phần giá trị đầu tiên CI mang lại."
      },
      {
        "type": "exercise",
        "language": "javascript",
        "title": "Fail-fast: phản hồi tới sau bao lâu",
        "task": "Mỗi bước có thời gian (giây) và xác suất hỏng. tgPhanHoi(ds, loi) trả về số giây từ lúc đẩy mã tới lúc biết kết quả, khi các bước chạy tuần tự và dừng ngay ở bước hỏng đầu tiên (loi là tên bước hỏng, hoặc null nếu tất cả xanh). Sửa hàm (hiện nó chạy hết mọi bước dù đã hỏng), rồi xếp lại mảng buocTot để thời gian phản hồi TRUNG BÌNH theo xác suất hỏng là nhỏ nhất. Lưu ý: chỉ xếp theo \"rẻ trước\" hay chỉ theo \"hay hỏng trước\" đều chưa ra thứ tự tốt nhất.",
        "starter": "const buoc = [\n  { ten: \"e2e\", giay: 480, hong: 0.05 },\n  { ten: \"unit\", giay: 120, hong: 0.15 },\n  { ten: \"dinh-dang\", giay: 15, hong: 0.3 },\n  { ten: \"quet-bao-mat\", giay: 60, hong: 0.02 },\n];\nconst buocTot = [...buoc];\n\nfunction tgPhanHoi(ds, loi) {\n  return ds.reduce((s, b) => s + b.giay, 0);\n}\nfunction trungBinh(ds) {\n  let tb = 0, conXanh = 1;\n  for (const b of ds) { tb += conXanh * b.hong * tgPhanHoi(ds, b.ten); conXanh *= 1 - b.hong; }\n  return Math.round(tb + conXanh * tgPhanHoi(ds, null));\n}\n\nconsole.log(\"Hỏng ở dinh-dang: \" + tgPhanHoi(buoc, \"dinh-dang\") + \"s\");\nconsole.log(\"Trung bình, thứ tự cũ: \" + trungBinh(buoc) + \"s\");\nconsole.log(\"Trung bình, thứ tự mới: \" + trungBinh(buocTot) + \"s | \" + buocTot.map((b) => b.ten).join(\" -> \"));",
        "solution": "const buoc = [\n  { ten: \"e2e\", giay: 480, hong: 0.05 },\n  { ten: \"unit\", giay: 120, hong: 0.15 },\n  { ten: \"dinh-dang\", giay: 15, hong: 0.3 },\n  { ten: \"quet-bao-mat\", giay: 60, hong: 0.02 },\n];\nconst buocTot = [...buoc].sort((a, b) => a.giay / a.hong - b.giay / b.hong);\n\nfunction tgPhanHoi(ds, loi) {\n  let s = 0;\n  for (const b of ds) {\n    s += b.giay;\n    if (b.ten === loi) break;\n  }\n  return s;\n}\nfunction trungBinh(ds) {\n  let tb = 0, conXanh = 1;\n  for (const b of ds) { tb += conXanh * b.hong * tgPhanHoi(ds, b.ten); conXanh *= 1 - b.hong; }\n  return Math.round(tb + conXanh * tgPhanHoi(ds, null));\n}\n\nconsole.log(\"Hỏng ở dinh-dang: \" + tgPhanHoi(buoc, \"dinh-dang\") + \"s\");\nconsole.log(\"Trung bình, thứ tự cũ: \" + trungBinh(buoc) + \"s\");\nconsole.log(\"Trung bình, thứ tự mới: \" + trungBinh(buocTot) + \"s | \" + buocTot.map((b) => b.ten).join(\" -> \"));",
        "hints": [
          "Cộng dần thời gian và dừng (break) ngay sau bước hỏng.",
          "Bài đã chứng minh tiêu chí cho hai bước kề nhau: so tA/pA với tB/pB. Dùng chính đại lượng đó làm khoá sắp xếp."
        ],
        "expectedOutput": "Hỏng ở dinh-dang: 615s\nTrung bình, thứ tự cũ: 640s\nTrung bình, thứ tự mới: 415s | dinh-dang -> unit -> quet-bao-mat -> e2e",
        "explanation": "Mã khởi đầu cộng thời gian mọi bước kể cả khi đã có bước hỏng, nên lỗi định dạng vẫn chờ đủ 675 giây - đúng cái pipeline không có fail-fast. Sửa xong, thứ tự cũ cho trung bình 640 giây vì bước 8 phút đứng đầu. Xếp theo giây chia xác suất hỏng (dinh-dang 50, unit 800, quet-bao-mat 3000, e2e 9600) cho 415 giây. Hai cách xếp trực giác đều thiếu một chút: chỉ theo thời gian thì quet-bao-mat (60 giây nhưng hiếm hỏng) chen lên trước unit; chỉ theo xác suất hỏng thì nó bị đẩy xuống sau e2e 8 phút. Cả hai cùng ra 419 giây. Bốn giây ở đây không lớn, nhưng tiêu chí là thứ dùng lại được khi pipeline có hai mươi bước."
      },
      {
        "type": "closing",
        "lines": [
          "CI không làm mã của bạn đúng hơn; nó làm việc kiểm tra không thể bị quên.",
          "Bài sau viết pipeline đầu tiên."
        ]
      }
    ]
  },
  {
    "id": 1931,
    "slug": "viet-pipeline-dau-tien",
    "title": "CI/CD, Bài 2: Viết pipeline đầu tiên",
    "subtitle": "Sự kiện kích hoạt, job, bước, và những job chạy song song được.",
    "duration": "12 phút",
    "difficulty": "Trung bình",
    "emoji": "🛠️",
    "track": "professional",
    "whyItMatters": "Một tệp cấu hình vài chục dòng quyết định mọi thay đổi của cả đội được kiểm thế nào. Hiểu cấu trúc của nó - sự kiện nào kích hoạt, job nào phụ thuộc job nào - là điều kiện để đọc, sửa và làm nó nhanh hơn, thay vì chép một mẫu trên mạng rồi không dám đụng vào.",
    "openingQuestion": "Một pipeline GitHub Actions có bốn job: lint, test, build, deploy. Nếu không khai báo phụ thuộc, chúng chạy thế nào?",
    "openingOptions": [
      "Tuần tự theo thứ tự viết trong tệp, job sau chờ job trước xong",
      "Song song cùng lúc, nên deploy có thể chạy trước khi test xong",
      "Chỉ job đầu tiên chạy, các job còn lại chờ người bấm tay",
      "Theo thứ tự bảng chữ cái của tên job trong tệp cấu hình"
    ],
    "correctOption": 1,
    "explanation": "Trong GitHub Actions (và nhiều hệ CI khác), các job mặc định chạy song song trên các máy riêng; GitLab hay Jenkins thì mặc định xếp giai đoạn (stage) nối tiếp nhau. Muốn deploy chỉ chạy sau khi test và build xanh, phải khai báo phụ thuộc (needs trong GitHub Actions). Còn các bước (steps) bên trong một job thì chạy tuần tự trên cùng một máy. Hiểu nhầm điểm này dẫn tới những lần triển khai mã chưa qua kiểm thử.",
    "diagram": [
      {
        "label": "Sự kiện: push, pull_request, lịch chạy",
        "arrow": true
      },
      {
        "label": "Job: chạy trên một máy riêng, song song nếu không phụ thuộc",
        "arrow": true
      },
      {
        "label": "Bước trong job: tuần tự, dùng chung hệ thống tệp",
        "arrow": true
      },
      {
        "label": "needs: nối các job thành đồ thị phụ thuộc"
      }
    ],
    "realWorldExample": {
      "company": "Một kho mã mẫu được chép lại nhiều lần (tình huống minh hoạ)",
      "description": "Tệp pipeline mẫu có job deploy không khai báo needs. Nhóm chép về dùng suốt hai tháng mà không ai để ý, vì kiểm thử hầu như luôn xanh. Lần đầu tiên kiểm thử đỏ, bản lỗi vẫn lên production - deploy đã chạy xong song song từ trước."
    },
    "quiz": [
      {
        "question": "Các bước (steps) trong cùng một job có đặc điểm gì?",
        "options": [
          "Chạy song song trên nhiều máy để job xong nhanh hơn",
          "Chạy tuần tự trên cùng một máy và dùng chung hệ thống tệp",
          "Mỗi bước chạy trong container riêng, không chia sẻ tệp",
          "Chỉ bước cuối được dùng tới mã nguồn đã lấy về"
        ],
        "correct": 1,
        "explanation": "Bước lấy mã, bước cài thư viện, bước chạy kiểm thử cùng chạy trên một máy theo thứ tự, nên bước sau thấy tệp bước trước tạo ra. Giữa các job thì khác: mỗi job một máy mới, muốn chuyển tệp phải dùng artifact hoặc cache."
      },
      {
        "question": "Vì sao chạy CI trên sự kiện pull_request thay vì chỉ trên push vào nhánh chính?",
        "options": [
          "Vì CI trên push chỉ kiểm commit cuối cùng, còn pull_request kiểm cả nhánh",
          "Vì pull_request chạy nhanh hơn nhờ chỉ kiểm tra những tệp đã thay đổi trong nhánh",
          "Vì như thế lỗi được thấy trước khi gộp, không phải sau khi đã vào nhánh chính",
          "Vì pull_request chạy với quyền ghi vào kho nên CI tự sửa được lỗi định dạng"
        ],
        "correct": 2,
        "explanation": "Chạy sau khi đã gộp nghĩa là nhánh chính đã hỏng trong lúc bạn phát hiện. Chạy trên pull request đặt kết quả ngay cạnh thay đổi, trước khi nó chạm tới ai. Nhiều đội chạy cả hai: pull_request để chặn, push lên nhánh chính để dựng và triển khai."
      },
      {
        "question": "Một pipeline khai báo test: needs: lint, build: needs: lint, deploy: needs: build, và deploy không có if. Lần chạy này lint xanh, build xanh, còn test đỏ. Job deploy có chạy không?",
        "options": [
          "Có - deploy chỉ chờ build, nên bản chưa qua test vẫn được triển khai",
          "Không - job đỏ làm cả lần chạy dừng lại, mọi job khác bị huỷ theo",
          "Không - deploy viết sau test trong tệp nên mặc định phải chờ test xanh",
          "Không - needs: build kéo theo mọi job đứng trước build, tức cả lint lẫn test"
        ],
        "correct": 0,
        "explanation": "needs chỉ nối những job được nêu tên. deploy nêu build, build nêu lint, cả hai đều xanh, nên deploy chạy dù test đỏ - lần chạy tổng thể vẫn báo đỏ, nhưng bản lỗi đã ra khỏi pipeline. Một job đỏ không huỷ những job không phụ thuộc vào nó; thứ tự viết trong tệp không tạo ra phụ thuộc; và needs: build không kéo theo test, vì build chưa bao giờ chờ test. Muốn test chặn được deploy thì phải viết needs: [test, build]."
      },
      {
        "question": "Bước chạy kiểm thử thất bại nhưng job vẫn báo xanh. Nguyên nhân thường gặp?",
        "options": [
          "Hệ thống CI bị lỗi tạm thời và báo sai trạng thái của job",
          "Kiểm thử quá nhanh nên CI không kịp ghi nhận kết quả của nó",
          "Máy CI thiếu bộ nhớ nên bỏ qua kết quả của bước cuối cùng",
          "Lệnh trả mã thoát 0 dù có lỗi, ví dụ vì bị nối ống vào một lệnh khác"
        ],
        "correct": 3,
        "explanation": "CI chỉ biết bước hỏng qua mã thoát khác 0. npm test | tee log.txt trả mã của tee (thành công), không phải của npm test. Tập lệnh nuốt lỗi, hoặc || true để \"cho qua\", cũng vậy. Bật set -o pipefail và đừng để lệnh kiểm thử nằm giữa một ống."
      },
      {
        "question": "Job deploy chỉ nên chạy khi nào?",
        "options": [
          "Khi test và build đã xanh, trên nhánh chính, không phải trên mọi pull request",
          "Mỗi lần có mã đẩy lên bất kỳ nhánh nào, để môi trường thật luôn là bản mới",
          "Song song với test, vì nếu test đỏ thì vẫn còn kịp quay lại bản trước ngay sau đó",
          "Chỉ khi có người bấm nút, vì tự động lên production luôn rủi ro hơn bấm tay"
        ],
        "correct": 0,
        "explanation": "needs: [test, build] cộng điều kiện chỉ chạy trên nhánh chính. Pull request thì kiểm tra, không triển khai lên production - nếu cần xem trước thì triển khai vào một môi trường xem thử riêng. Triển khai tự động là an toàn khi có các cổng này và có đường quay lại (Bài 5)."
      }
    ],
    "keyTakeaways": [
      "Job song song trên máy riêng; bước trong job tuần tự trên cùng máy.",
      "needs nối job thành đồ thị; thiếu nó thì deploy có thể chạy trước test.",
      "Chạy CI trên pull request để thấy lỗi trước khi gộp.",
      "CI chỉ biết lỗi qua mã thoát: cẩn thận ống và || true.",
      "Tổng thời gian pipeline là đường dài nhất trong đồ thị phụ thuộc."
    ],
    "practicePrompt": {
      "question": "lint (1 phút), test (5 phút), build (3 phút), deploy (2 phút); test và build chỉ cần lint, deploy cần cả hai. Tổng thời gian nhỏ nhất là bao nhiêu?",
      "options": [
        "11 phút (= 1 + 5 + 3 + 2, cộng tất cả vì các job chạy tuần tự)",
        "8 phút (= 1 + 5 + 2, test và build chạy song song sau lint)",
        "6 phút (= 1 + 3 + 2, lấy đường qua job build vì nó ngắn hơn)",
        "5 phút (= thời gian của job dài nhất, vì mọi job chạy song song)"
      ],
      "correct": 1,
      "explanation": "Sau lint, test và build chạy song song; deploy phải chờ cả hai, tức chờ cái lâu hơn là test. Đường dài nhất (đường tới hạn) là lint → test → deploy = 1 + 5 + 2 = 8 phút. Muốn nhanh hơn phải rút ngắn chính đường đó; rút ngắn build không giúp gì."
    },
    "summary": {
      "keyIdea": "Pipeline là một đồ thị job; thời gian của nó là đường dài nhất trong đồ thị.",
      "formula": "Sự kiện → job song song (nối bằng needs) → bước tuần tự; tổng = đường tới hạn.",
      "commonMistake": "Quên needs cho deploy, hoặc để lệnh kiểm thử trong ống làm mất mã thoát.",
      "action": "Vẽ đồ thị job của pipeline bạn đang có và đánh dấu đường tới hạn."
    },
    "application": {
      "title": "Làm ngay hôm nay",
      "message": "Mở tệp pipeline của dự án bạn và trả lời: job deploy có needs không, và có điều kiện nhánh không? Rồi cố ý làm hỏng một kiểm thử trên một nhánh thử để chắc rằng pipeline thật sự đỏ.",
      "secondary": "Bài sau: làm pipeline nhanh hơn bằng cache và song song."
    },
    "sections": [
      {
        "type": "lead",
        "text": "Tệp pipeline trông như cấu hình, nhưng thực ra nó mô tả một đồ thị: những việc gì chạy, chạy trên máy nào, và cái gì phải chờ cái gì. Hệ CI đọc đồ thị ấy theo bốn khái niệm, và mỗi khái niệm trả lời một câu hỏi khác nhau.\n**Sự kiện (trigger)** trả lời câu hỏi khi nào. Khối on: liệt kê những việc đánh thức pipeline - mở hay cập nhật một pull request, đẩy mã lên main. Mỗi sự kiện khớp tạo ra một lần chạy mới; sự kiện không có trong danh sách thì không có gì chạy. Chạy trên pull_request là để lỗi hiện ra ngay cạnh thay đổi, trước khi nó vào nhánh chính mà cả đội dùng chung.\n**Job** trả lời câu hỏi chạy ở đâu. Mỗi job được giao một máy riêng (runner), và máy đó bắt đầu trống trơn: chưa có mã, chưa có thư viện, không thấy tệp của job khác. Hệ CI không đoán được job nào cần kết quả của job nào, nên GitHub Actions mặc định cho mọi job xuất phát cùng lúc. Đó là lý do một job deploy không khai báo gì sẽ chạy song song với test chứ không chờ nó.\n**Bước (step)** trả lời câu hỏi theo thứ tự nào. Các bước trong một job chạy lần lượt trên cùng một máy, chung một thư mục, nên npm ci ở bước trước để lại node_modules cho bước sau. Bước đầu tiên báo lỗi làm job dừng tại đó và đỏ.\n**needs** trả lời câu hỏi cái gì chờ cái gì - nó là cạnh của đồ thị. Job có needs chỉ bắt đầu khi mọi job nó nêu tên đã xanh; một job trong số đó đỏ thì job này bị bỏ qua. Vì thế needs vừa là thứ tự vừa là cổng chặn. Và vì các nhánh không phụ thuộc nhau chạy cùng lúc, tổng thời gian pipeline không phải tổng các job mà là chuỗi phụ thuộc dài nhất: **đường tới hạn (critical path)**."
      },
      {
        "type": "code",
        "language": "text",
        "caption": "Trên một pull request: lint chạy một mình, rồi test và build chạy cùng lúc trên hai máy, còn deploy bị bỏ qua vì điều kiện if. Trên main, với lint 1 phút, test 5, build 3, deploy 2, tổng là 1 + 5 + 2 = 8 phút chứ không phải 11 - build nằm ngoài đường tới hạn. Vì mỗi job một máy, test phải checkout và npm ci lại từ đầu, build cũng phải checkout lại: tách job đáng khi việc đủ độc lập và đủ lâu để bù cái giá khởi động đó.",
        "code": "on:                          # SỰ KIỆN: cái gì tạo ra một lần chạy\n  pull_request:              # mọi PR: kiểm trước khi gộp\n  push:\n    branches: [main]         # đẩy vào main: kiểm lại rồi triển khai\n\njobs:                        # mỗi JOB nhận một máy mới, trống trơn\n  lint:                      # không có needs -> xuất phát ngay\n    runs-on: ubuntu-latest\n    steps:                   # BƯỚC: lần lượt, chung một thư mục\n      - uses: actions/checkout@v4      # máy mới chưa có mã: lấy về trước\n      - uses: actions/setup-node@v4\n        with: { node-version: 22 }\n      - run: npm ci                    # để lại node_modules cho bước sau\n      - run: npm run lint && npm run typecheck\n\n  test:\n    needs: lint              # chờ lint xanh\n    runs-on: ubuntu-latest\n    steps:                   # máy khác: checkout và npm ci lại từ đầu\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with: { node-version: 22 }\n      - run: npm ci\n      - run: npm test\n\n  build:\n    needs: lint              # cũng chỉ chờ lint -> chạy SONG SONG với test\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n      - run: docker build -t api:${{ github.sha }} .\n\n  deploy:\n    needs: [test, build]     # chờ CẢ HAI xanh; một job đỏ -> deploy bị bỏ qua\n    if: github.ref == 'refs/heads/main'   # trên PR: dừng ở đây\n    runs-on: ubuntu-latest\n    steps:\n      - run: echo \"triển khai api:${{ github.sha }}\""
      },
      {
        "type": "callout",
        "label": "Bẫy: bước hỏng mà job vẫn xanh",
        "text": "CI không đọc log để biết bước nào hỏng. Nó chỉ nhìn **mã thoát (exit code)** của lệnh: 0 là thành công, khác 0 là thất bại. Mọi dòng chữ đỏ trên màn hình đều không được tính.\nVì vậy lệnh nào nuốt mã thoát thì job xanh dù kiểm thử đỏ. npm test | tee log.txt trả mã thoát của tee - lệnh cuối trong ống, gần như luôn thành công. npm test || true cố ý biến mọi thất bại thành 0. Một tập lệnh shell không dừng khi gặp lỗi cũng vậy: dòng cuối chạy được thì cả tập lệnh báo thành công.\nCách giữ: để lệnh kiểm thử đứng một mình trên một bước, hoặc bật set -o pipefail để ống trả mã của lệnh hỏng đầu tiên. Rồi cố ý làm hỏng một kiểm thử trên nhánh thử để chắc pipeline thật sự đỏ."
      },
      {
        "type": "exercise",
        "language": "javascript",
        "title": "Đường tới hạn của một pipeline",
        "task": "Mỗi job có thời gian (phút) và danh sách job phải chờ. tongThoiGian(jobs) trả về thời điểm job cuối cùng xong khi mọi job chạy song song ngay khi đủ điều kiện, cùng đường tới hạn (chuỗi job dài nhất). Mã hiện cộng thời gian mọi job như thể chạy tuần tự.",
        "starter": "const jobs = {\n  lint: { phut: 1, can: [] },\n  test: { phut: 5, can: [\"lint\"] },\n  build: { phut: 3, can: [\"lint\"] },\n  scan: { phut: 1, can: [\"build\"] },\n  deploy: { phut: 2, can: [\"test\", \"scan\"] },\n};\n\nfunction tongThoiGian(jobs) {\n  const tong = Object.values(jobs).reduce((s, j) => s + j.phut, 0);\n  return { tong, duong: Object.keys(jobs) };\n}\n\nconst kq = tongThoiGian(jobs);\nconsole.log(\"Tổng: \" + kq.tong + \" phút\");\nconsole.log(\"Đường tới hạn: \" + kq.duong.join(\" -> \"));",
        "solution": "const jobs = {\n  lint: { phut: 1, can: [] },\n  test: { phut: 5, can: [\"lint\"] },\n  build: { phut: 3, can: [\"lint\"] },\n  scan: { phut: 1, can: [\"build\"] },\n  deploy: { phut: 2, can: [\"test\", \"scan\"] },\n};\n\nfunction tongThoiGian(jobs) {\n  const xong = {}, truoc = {};\n  const tinh = (ten) => {\n    if (xong[ten] !== undefined) return xong[ten];\n    let batDau = 0;\n    for (const c of jobs[ten].can) {\n      const t = tinh(c);\n      if (t > batDau) { batDau = t; truoc[ten] = c; }\n    }\n    return (xong[ten] = batDau + jobs[ten].phut);\n  };\n  let cuoi = null;\n  for (const ten of Object.keys(jobs)) if (cuoi === null || tinh(ten) > xong[cuoi]) cuoi = ten;\n  const duong = [];\n  for (let j = cuoi; j; j = truoc[j]) duong.unshift(j);\n  return { tong: xong[cuoi], duong };\n}\n\nconst kq = tongThoiGian(jobs);\nconsole.log(\"Tổng: \" + kq.tong + \" phút\");\nconsole.log(\"Đường tới hạn: \" + kq.duong.join(\" -> \"));",
        "hints": [
          "Thời điểm xong của một job = thời điểm xong muộn nhất trong các job nó chờ, cộng thời gian của chính nó. Tính đệ quy.",
          "Ghi lại job nào là job chờ muộn nhất (truoc) để lần ngược ra đường tới hạn."
        ],
        "expectedOutput": "Tổng: 8 phút\nĐường tới hạn: lint -> test -> deploy",
        "explanation": "Mã khởi đầu coi pipeline là một hàng đợi nên cộng cả năm job thành 12 phút. Thực tế mỗi job xong ở thời điểm job nó chờ xong muộn nhất cộng thời gian của chính nó: lint xong ở phút 1, test ở 6, build ở 4, scan ở 5, nên deploy bắt đầu ở phút 6 (chờ test) và xong ở phút 8. Đường qua scan chỉ dài 7 phút, tức dư 1 phút. Hệ quả thực tế: rút ngắn build hay scan không giúp gì; rút ngắn test thì chỉ được tối đa 1 phút, vì sau đó đường lint -> build -> scan -> deploy thành đường tới hạn mới."
      },
      {
        "type": "closing",
        "lines": [
          "Lần tới pipeline chậm, đừng hỏi job nào chậm nhất; hỏi job nào nằm trên đường tới hạn, và nó dư bao nhiêu phút so với đường kế tiếp.",
          "Bài sau rút ngắn chính đường đó."
        ]
      }
    ]
  },
  {
    "id": 1932,
    "slug": "cache-va-song-song-trong-pipeline",
    "title": "CI/CD, Bài 3: Cache, song song và pipeline nhanh",
    "subtitle": "Mỗi lần chạy bắt đầu từ máy trống - trừ những thứ bạn chủ động mang theo, đúng cách.",
    "duration": "12 phút",
    "difficulty": "Trung bình",
    "emoji": "⚡",
    "track": "professional",
    "whyItMatters": "Máy sạch là điểm mạnh của CI, nhưng nó cũng có nghĩa là lần chạy nào cũng tải lại mọi thư viện từ đầu, y như lần trước. Cache đúng cắt gần hết phần lặp lại đó. Cache sai thì không làm CI chậm đi - nó làm CI kiểm sai thứ, một lỗi khó thấy hơn nhiều so với chậm.",
    "openingQuestion": "Cache thư viện được đặt khoá theo tên nhánh. Rủi ro là gì?",
    "openingOptions": [
      "Cache không bao giờ được dùng lại vì mỗi lần chạy lại tạo một nhánh mới",
      "Mỗi nhánh cần một bản cache riêng nên tốn quá nhiều dung lượng lưu trữ",
      "Thêm hay nâng thư viện mà khoá không đổi, nên CI chạy với thư viện cũ",
      "Hai nhánh cùng tên ở hai kho mã khác nhau sẽ dùng nhầm cache của nhau"
    ],
    "correctOption": 2,
    "explanation": "Khoá cache phải đổi đúng khi thứ bên trong cần đổi. Thư viện được quyết định bởi tệp khoá (package-lock.json), không phải tên nhánh. Đặt khoá bằng giá trị băm của tệp khoá thì nâng một thư viện là đổi khoá, cache cũ không được dùng; còn khi tệp khoá giữ nguyên - phần lớn các lần - cache trúng và tiết kiệm được vài phút.",
    "diagram": [
      {
        "label": "Tính khoá cache từ giá trị băm của tệp khoá",
        "arrow": true
      },
      {
        "label": "Trúng: khôi phục thư viện, bỏ qua tải lại",
        "arrow": true
      },
      {
        "label": "Trượt: cài từ đầu, lưu cache với khoá mới",
        "arrow": true
      },
      {
        "label": "Chia kiểm thử ra nhiều máy chạy song song"
      }
    ],
    "realWorldExample": {
      "company": "GitHub, action actions/setup-node",
      "description": "Action cài Node chính thức của GitHub có sẵn tuỳ chọn cache: npm. Thứ nó cất là thư mục bộ nhớ đệm toàn cục của npm, với khoá gồm hệ điều hành và giá trị băm của tệp khoá; tài liệu của action ghi rõ nó không cache node_modules. Nghĩa là cách làm mặc định mà GitHub chọn cho người dùng chính là cách bài này mô tả: cất thứ tải về, và vẫn để npm ci cài lại node_modules theo tệp khoá ở mỗi lần chạy. Viết tay bằng actions/cache như khối mã trong bài là làm lại đúng việc đó, có thêm quyền chọn đường dẫn và khoá."
    },
    "quiz": [
      {
        "question": "Với bước cache dưới đây, lần chạy nào sẽ TRƯỢT cache (giả sử lần chạy trước đó đã lưu cache)?\n```\n- uses: actions/cache@v4\n  with:\n    path: ~/.npm\n    key: npm-${{ runner.os }}-${{ hashFiles('package-lock.json') }}\n```",
        "options": [
          "Lần chạy ngay sau khi nâng một thư viện, vì package-lock.json đã đổi",
          "Mọi lần chạy, vì hashFiles được tính lại nên mỗi lần ra một khoá mới",
          "Lần chạy sau khi sửa một tệp mã nguồn trong thư mục src của dự án",
          "Lần chạy sau khi sửa package.json mà chưa chạy lại npm install"
        ],
        "correct": 0,
        "explanation": "Khoá chỉ phụ thuộc hệ điều hành và nội dung package-lock.json. hashFiles băm nội dung tệp, nên tệp không đổi thì khoá giống hệt dù tính lại bao nhiêu lần. Sửa mã trong src không chạm tới khoá. Thêm một phụ thuộc vào package.json mà tệp khoá giữ nguyên thì cache vẫn TRÚNG - và npm ci sẽ dừng với lỗi vì hai tệp không khớp, đúng là điều CI nên bắt được. Nâng một thư viện thì tệp khoá đổi, khoá đổi, cache trượt đúng lúc cần."
      },
      {
        "question": "Nên cache thư mục nào của một dự án Node?",
        "options": [
          "Thư mục node_modules, để bỏ qua hẳn bước cài thư viện trong mỗi lần chạy",
          "Bộ nhớ đệm tải gói của npm, rồi vẫn chạy npm ci để cài đúng theo tệp khoá",
          "Toàn bộ thư mục dự án, gồm cả mã đã dựng và kết quả kiểm thử lần trước",
          "Không cache gì, vì npm ci luôn tải lại mọi gói qua mạng dù đã có cache"
        ],
        "correct": 1,
        "explanation": "npm ci xoá node_modules rồi cài đúng theo tệp khoá, lấy gói từ ~/.npm khi có sẵn thay vì tải lại qua mạng - nên cache ~/.npm vừa nhanh hơn vừa không đổi kết quả. Cache node_modules mà bỏ bước cài thì CI không còn kiểm tệp khoá: gói cài từ một lần chạy khác, phần biên dịch sẵn cho hệ điều hành khác đều đi theo. Cache cả thư mục dự án thì mang theo cả kết quả dựng cũ."
      },
      {
        "question": "Chia kiểm thử ra 4 máy song song. Vì sao tổng thời gian thường không giảm đúng 4 lần?",
        "options": [
          "Vì các máy CI dùng chung một bộ xử lý vật lý nên đều chạy chậm lại khi song song",
          "Vì kiểm thử không thể thật sự chạy song song trừ khi được viết bằng một ngôn ngữ đặc biệt",
          "Vì mỗi máy vẫn phải cài đặt riêng, và nhóm kiểm thử chậm nhất quyết định tổng",
          "Vì hệ thống CI giới hạn mỗi pipeline chỉ được dùng tối đa hai máy chạy cùng lúc"
        ],
        "correct": 2,
        "explanation": "Mỗi máy trả chi phí cố định (lấy mã, khôi phục cache, khởi động) và pipeline chờ máy chậm nhất. Chia theo số tệp thì một máy có thể nhận hết các kiểm thử chậm. Chia theo thời gian chạy lần trước cân bằng hơn nhiều."
      },
      {
        "question": "Chỉ chạy kiểm thử liên quan tới tệp đã đổi. Điều kiện để việc này an toàn là gì?",
        "options": [
          "Đồ thị phụ thuộc giữa các mô-đun phải đúng, và vẫn chạy đủ bộ trên nhánh chính",
          "Tên tệp kiểm thử phải trùng tên tệp mã nguồn để công cụ ghép được với nhau",
          "Không cần gì thêm: sửa một tệp chỉ có thể làm hỏng kiểm thử của chính tệp đó",
          "Kho mã phải đủ nhỏ để công cụ tính hết phụ thuộc trong vài giây mỗi lần chạy"
        ],
        "correct": 0,
        "explanation": "Sửa một hàm tiện ích dùng chung có thể làm hỏng kiểm thử ở mười mô-đun khác. Công cụ chọn kiểm thử phải biết ai dùng ai; khi không chắc, nó phải chọn thừa chứ không chọn thiếu. Chạy đủ bộ trên nhánh chính là lưới an toàn cho những lần nó chọn sai."
      },
      {
        "question": "Bạn đẩy hai commit liên tiếp lên cùng nhánh của một pull request trong vòng một phút. Cấu hình hợp lý?",
        "options": [
          "Chạy đủ cả hai lần để có lịch sử kết quả đầy đủ cho từng commit",
          "Chờ cả hai chạy xong rồi mới cho phép đẩy tiếp lần thứ ba",
          "Chạy lần thứ hai trên cùng máy với lần đầu để dùng lại bộ nhớ",
          "Huỷ lần chạy cũ khi có lần chạy mới trên cùng nhánh"
        ],
        "correct": 3,
        "explanation": "Kết quả của commit đã bị thay thế không còn ai cần. Cấu hình concurrency với cancel-in-progress huỷ lần chạy cũ, giải phóng máy và trả kết quả của commit mới sớm hơn. Ngoại lệ là nhánh chính và job triển khai: ở đó thường không huỷ lần đang chạy, vì một lần triển khai bị cắt giữa chừng có thể để môi trường nửa cũ nửa mới; còn lần đang chờ thì vẫn bị lần mới hơn thay thế."
      }
    ],
    "keyTakeaways": [
      "Đo từng bước trước khi tối ưu.",
      "Khoá cache theo băm tệp khoá, không theo tên nhánh.",
      "Cache thứ tải về, vẫn cài lại theo tệp khoá.",
      "Chia kiểm thử theo thời gian chạy, không theo số tệp.",
      "Huỷ lần chạy cũ trên cùng pull request khi có commit mới."
    ],
    "practicePrompt": {
      "question": "Sau khi thêm cache, CI xanh nhưng trên máy mới của đồng nghiệp npm ci báo lỗi xung đột phiên bản. Nguyên nhân khả dĩ nhất?",
      "options": [
        "Máy của đồng nghiệp dùng hệ điều hành khác nên không cài được các thư viện",
        "Cache node_modules đưa thư viện cũ vào CI, che đi việc tệp khoá đã hỏng",
        "npm ci luôn lỗi trên máy mới cho tới khi chạy npm install ít nhất một lần",
        "Hệ thống CI dùng một bản npm được sửa đổi riêng, khác với bản thông thường"
      ],
      "correct": 1,
      "explanation": "Khi node_modules được khôi phục nguyên từ cache, CI không còn thật sự cài theo tệp khoá, nên một tệp khoá hỏng vẫn xanh. Máy mới không có cache nên lộ lỗi. Cache thứ tải về và luôn chạy npm ci thì CI kiểm đúng thứ một máy mới sẽ làm."
    },
    "summary": {
      "keyIdea": "Cache đúng làm CI nhanh; cache sai làm CI nói dối.",
      "formula": "Pipeline nhanh = đo + cache theo băm tệp khoá + chia theo thời gian + huỷ lần chạy cũ.",
      "commonMistake": "Khoá cache theo tên nhánh, hoặc khôi phục nguyên node_modules thay vì cài lại.",
      "action": "Ghi thời gian từng bước của pipeline bạn và tìm bước chiếm nhiều nhất."
    },
    "application": {
      "title": "Làm ngay hôm nay",
      "message": "Mở lần chạy CI gần nhất và ghi thời gian từng bước vào một bảng. Nếu bước cài thư viện chiếm hơn một phần tư, kiểm khoá cache của nó có dựa trên tệp khoá không.",
      "secondary": "Bài sau: bí mật và quyền trong pipeline."
    },
    "sections": [
      {
        "type": "lead",
        "text": "Mỗi lần chạy CI bắt đầu từ một máy trống, nên mọi thư viện phải tải lại từ đầu - thường là một phần lớn thời gian của cả pipeline. Và mỗi phút chờ được nhân với mọi lần đẩy mã của cả đội.\nBài này trả lời hai câu: mang gì từ lần chạy trước sang lần sau mà không làm CI nói dối, và chia việc ra nhiều máy thế nào để nhanh mà vẫn kiểm đủ."
      },
      {
        "type": "code",
        "language": "text",
        "caption": "Đọc theo một lần đẩy commit lên pull request: lần chạy còn dở của commit trước bị huỷ. Trên main, lần đang chạy không bị cắt ngang, nhưng mỗi nhóm concurrency chỉ giữ một lần đang chạy và một lần đang chờ: đẩy dồn ba commit thì lần chờ cũ bị lần mới thay, và commit ở giữa không có kết quả riêng (cần kết quả cho từng commit thì cho main nhóm theo github.sha). Bốn máy cùng khôi phục ~/.npm nếu package-lock.json chưa đổi, rồi npm ci dựng node_modules từ gói có sẵn. Checkout, cài Node và npm ci trên mỗi máy là chi phí cố định, chia bao nhiêu máy cũng không giảm. --shard của Vitest chia theo tệp kiểm thử, không theo thời gian chạy.",
        "code": "concurrency:                       # mỗi nhánh / PR một nhóm\n  group: ci-${{ github.ref }}\n  cancel-in-progress: ${{ github.ref != 'refs/heads/main' }}   # PR: huỷ lần cũ; main: chạy hết lần đang chạy, chỉ giữ lần chờ mới nhất\n\njobs:\n  test:\n    runs-on: ubuntu-latest\n    strategy:\n      matrix: { shard: [1, 2, 3, 4] }   # bốn máy, mỗi máy một phần tư bộ kiểm thử\n    steps:\n      - uses: actions/checkout@v4\n      - uses: actions/setup-node@v4\n        with: { node-version: 22 }\n      - uses: actions/cache@v4\n        with:\n          path: ~/.npm                  # thứ npm TẢI VỀ, không phải node_modules\n          key: npm-${{ runner.os }}-${{ hashFiles('package-lock.json') }}   # đổi đúng khi tệp khoá đổi\n      - run: npm ci                     # vẫn cài lại theo tệp khoá, chỉ khỏi tải qua mạng\n      - run: npx vitest run --shard=${{ matrix.shard }}/4"
      },
      {
        "type": "heading",
        "text": "Khoá cache phải đổi đúng lúc thư viện đổi"
      },
      {
        "type": "paragraph",
        "text": "**Đo trước khi tối ưu.** Ghi thời gian từng bước của vài lần chạy gần nhất. Rất thường gặp là một bước không ai nghĩ tới - cài thư viện, tải một image lớn - chiếm phần lớn thời gian, và tối ưu chỗ khác không đổi được gì. Bỏ kiểm thử thì nhanh thật, nhưng là nhanh vì bảo vệ ít hơn.\n**Cache là một lời hứa \"lần này giống lần trước\".** Cache cất một thư mục dưới một khoá. Lần chạy sau tính lại khoá: trùng thì khôi phục thư mục và bỏ qua phần tải (trúng); không trùng thì làm từ đầu rồi cất dưới khoá mới (trượt). Hệ CI không nhìn vào bên trong thư mục - nó chỉ so khoá. Vì vậy khoá phải được tính từ đúng thứ quyết định nội dung, mà với thư viện là tệp khoá (lockfile, ở đây là package-lock.json). Băm tệp khoá thì nâng một thư viện là đổi khoá; tệp khoá giữ nguyên thì trúng, kể cả trên nhánh mới - GitHub Actions cho mỗi nhánh đọc cache của chính nó và của nhánh mặc định. Khoá theo tên nhánh sai cả hai chiều: nâng thư viện trên cùng nhánh vẫn trúng cache cũ, còn nhánh mới với cùng tệp khoá lại trượt.\n**Cache cũ còn tệ hơn không có cache.** Không có cache thì CI chậm nhưng nói thật. Cache cũ thì CI kiểm một tổ hợp thư viện không ai thật sự dùng: nó xanh khi tệp khoá đã hỏng, hoặc đỏ vì một lỗi bản mới đã sửa - và không dòng log nào báo \"đang dùng thư viện cũ\". Đó là lý do cất thư mục tải về (~/.npm) rồi vẫn chạy npm ci: npm ci xoá node_modules và cài lại đúng theo tệp khoá, nên một cache lệch chỉ làm chậm chứ không làm sai.\n**Song song, rồi làm ít hơn một cách an toàn.** Chia kiểm thử ra nhiều máy rút ngắn thời gian chờ, nhưng không đúng bằng số máy: mỗi máy trả chi phí khởi động riêng, và pipeline chờ mảnh chậm nhất. Trên pull request, huỷ lần chạy đã bị commit mới thay thế, vì kết quả của nó không còn ai cần. Chỉ chạy kiểm thử liên quan tới tệp đã đổi thì an toàn khi công cụ biết đúng mô-đun nào dùng mô-đun nào - sửa một hàm tiện ích dùng chung có thể làm hỏng kiểm thử ở mười mô-đun khác - và vẫn chạy đủ bộ trên nhánh chính làm lưới an toàn."
      },
      {
        "type": "exercise",
        "language": "javascript",
        "title": "Khoá cache: trúng khi nên trúng, trượt khi nên trượt",
        "task": "Viết khoaCache(lanChay) để cache trúng khi và chỉ khi tệp khoá giống lần đã lưu. Mỗi lần chạy có nhánh và nội dung package-lock. Hàm bam có sẵn. Mã hiện dùng tên nhánh làm khoá: lần nâng thư viện trên cùng nhánh vẫn trúng cache cũ (sai), còn nhánh mới với cùng tệp khoá thì trượt (phí). In trúng/trượt và cảnh báo khi cache trúng mà thư viện đã đổi.",
        "starter": "const bam = (s) => { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h.toString(16); };\nconst lanChay = [\n  { nhanh: \"main\", lock: \"react@18 vite@5\" },\n  { nhanh: \"sua-nut\", lock: \"react@18 vite@5\" },\n  { nhanh: \"sua-nut\", lock: \"react@19 vite@5\" },\n  { nhanh: \"main\", lock: \"react@18 vite@5\" },\n];\n\nfunction khoaCache(lan) { return \"npm-\" + lan.nhanh; }\n\nconst kho = new Map();\nfor (const lan of lanChay) {\n  const k = khoaCache(lan);\n  const trung = kho.has(k);\n  const lech = trung && kho.get(k) !== lan.lock;\n  console.log(lan.nhanh + \" \" + lan.lock + \": \" + (trung ? \"trúng\" : \"trượt\") + (lech ? \" - CẢNH BÁO: thư viện cũ\" : \"\"));\n  if (!trung) kho.set(k, lan.lock);\n}",
        "solution": "const bam = (s) => { let h = 0; for (const c of s) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h.toString(16); };\nconst lanChay = [\n  { nhanh: \"main\", lock: \"react@18 vite@5\" },\n  { nhanh: \"sua-nut\", lock: \"react@18 vite@5\" },\n  { nhanh: \"sua-nut\", lock: \"react@19 vite@5\" },\n  { nhanh: \"main\", lock: \"react@18 vite@5\" },\n];\n\nfunction khoaCache(lan) { return \"npm-\" + bam(lan.lock); }\n\nconst kho = new Map();\nfor (const lan of lanChay) {\n  const k = khoaCache(lan);\n  const trung = kho.has(k);\n  const lech = trung && kho.get(k) !== lan.lock;\n  console.log(lan.nhanh + \" \" + lan.lock + \": \" + (trung ? \"trúng\" : \"trượt\") + (lech ? \" - CẢNH BÁO: thư viện cũ\" : \"\"));\n  if (!trung) kho.set(k, lan.lock);\n}",
        "hints": [
          "Thứ quyết định nội dung cache là tệp khoá, không phải nhánh.",
          "Hàm bam có sẵn ở dòng đầu. Băm thứ gì thì khoá đổi đúng khi thư viện đổi, và giữ nguyên khi chỉ có tên nhánh đổi?"
        ],
        "expectedOutput": "main react@18 vite@5: trượt\nsua-nut react@18 vite@5: trúng\nsua-nut react@19 vite@5: trượt\nmain react@18 vite@5: trúng",
        "explanation": "Mã khởi đầu trả lời câu \"lần chạy này ở nhánh nào\", trong khi câu cache cần hỏi là \"thư viện có giống lần đã lưu không\". Vì thế nó sai đúng hai chỗ bài đã nói: lần nâng react@19 trên sua-nut trúng cache react@18 và in cảnh báo - CI sẽ chạy với thư viện cũ mà không ai biết - còn sua-nut lần đầu trượt dù tệp khoá giống hệt main. Khoá bằng băm tệp khoá đổi cả hai: cùng nội dung thì cùng khoá ở mọi nhánh, đổi một phiên bản là khoá mới. Thêm tên nhánh vào khoá cũng sai, vì sua-nut lại trượt vô cớ."
      },
      {
        "type": "closing",
        "lines": [
          "Nhanh bằng cách làm ít việc thừa, không bằng cách kiểm ít hơn.",
          "Bài sau nói về thứ nguy hiểm nhất trong pipeline: bí mật."
        ]
      }
    ]
  },
  {
    "id": 1933,
    "slug": "bi-mat-va-quyen-trong-pipeline",
    "title": "CI/CD, Bài 4: Bí mật và quyền trong pipeline",
    "subtitle": "Pipeline chạy mã của bất kỳ ai mở được pull request - kể cả người lạ.",
    "duration": "12 phút",
    "difficulty": "Khó",
    "emoji": "🔑",
    "track": "professional",
    "whyItMatters": "Pipeline giữ những chìa khoá quý nhất: quyền đẩy image lên kho, quyền triển khai lên production, khoá dịch vụ đám mây. Đồng thời nó chạy mã mà ai cũng sửa được qua một pull request. Ghép hai điều đó sai cách là mở cửa cho người lạ dùng chìa khoá của bạn - một trong những con đường tấn công chuỗi cung ứng phổ biến nhất.",
    "openingQuestion": "Một người lạ fork kho mã công khai của bạn và mở pull request sửa tệp kiểm thử. Pipeline có nên chạy với các bí mật triển khai không?",
    "openingOptions": [
      "Có, vì kiểm thử cần đủ môi trường giống production để có kết quả đúng",
      "Có, nếu bí mật đã được che kỹ trong nhật ký để người lạ không đọc được",
      "Không, vì mã của họ có thể gửi bí mật ra ngoài trước khi ai kịp đọc",
      "Không, vì pull request mở từ một fork không thể chạy pipeline nào cả"
    ],
    "correctOption": 2,
    "explanation": "Người mở pull request quyết định mã chạy trong pipeline, kể cả tệp kiểm thử và tập lệnh cài đặt. Nếu bí mật có mặt, một dòng curl gửi chúng về máy của họ là đủ - che trong nhật ký không ngăn được việc gửi đi. Vì vậy các hệ CI mặc định không đưa bí mật vào pull request từ fork. Việc cần bí mật (triển khai, đẩy image) chỉ chạy sau khi mã đã được duyệt và gộp.",
    "diagram": [
      {
        "label": "Pull request: chạy kiểm tra, không có bí mật",
        "arrow": true
      },
      {
        "label": "Duyệt và gộp vào nhánh chính",
        "arrow": true
      },
      {
        "label": "Job triển khai: bí mật của môi trường, quyền tối thiểu",
        "arrow": true
      },
      {
        "label": "Ưu tiên mã thông báo ngắn hạn thay cho khoá dài hạn"
      }
    ],
    "realWorldExample": {
      "company": "Action tj-actions/changed-files, tháng 3/2025",
      "description": "Kẻ tấn công dời các thẻ phiên bản của action này - được hơn 23.000 kho mã dùng - sang một commit độc. Mã độc đọc bí mật từ bộ nhớ của tiến trình chạy job rồi in chúng vào nhật ký, mã hoá base64 hai lần nên bộ che bí mật không nhận ra; với kho công khai, nhật ký đó ai cũng đọc được. Kho nào dùng @v35 hay @v44 chạy mã độc ở lần chạy kế tiếp mà không đổi một dòng cấu hình nào. Kho ghim action theo một mã commit có trước vụ tấn công thì vẫn chạy đúng mã cũ. Một vụ, ba bài học của bài này: thẻ là con trỏ dời được, che trong nhật ký không phải ranh giới, và action của bên thứ ba chạy với đủ bí mật của bạn."
    },
    "quiz": [
      {
        "question": "Tệp workflow dưới đây nằm trên main và chưa ai sửa. Một người lạ mở PR từ fork, sửa tập lệnh test trong package.json. Chuyện gì xảy ra?\n```\non: pull_request_target\npermissions:\n  contents: write\njobs:\n  test:\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@v4\n        with:\n          ref: ${{ github.event.pull_request.head.sha }}\n      - run: npm ci && npm test\n        env:\n          NPM_TOKEN: ${{ secrets.NPM_TOKEN }}\n```",
        "options": [
          "Tập lệnh test của họ chạy cùng NPM_TOKEN và token ghi của kho gốc",
          "Không sao: tệp workflow lấy từ main nên mã chạy là mã đã được duyệt",
          "Workflow không chạy, vì pull_request_target bỏ qua mọi PR từ fork",
          "NPM_TOKEN bị che trong nhật ký nên mã của họ không đọc được giá trị"
        ],
        "correct": 0,
        "explanation": "pull_request_target chạy tệp workflow của nhánh gốc, có bí mật và token theo khối permissions - và nó chạy cả với PR từ fork, đó là lý do nó tồn tại. Nhưng bước checkout ở đây lấy mã của PR, nên npm ci (kèm các tập lệnh cài đặt) và npm test chạy mã của người lạ, với NPM_TOKEN trong biến môi trường và token có quyền ghi. Tệp workflow không đổi không có nghĩa mã chạy không đổi. Còn che trong nhật ký chỉ thay chuỗi khi in ra; mã vẫn đọc và gửi được giá trị thật. GitHub Security Lab gọi mẫu lỗi này là \"pwn request\"."
      },
      {
        "question": "Vì sao nên đặt quyền mặc định của mã thông báo CI là chỉ đọc?",
        "options": [
          "Vì mã thông báo có quyền ghi làm cả pipeline chạy chậm hơn một cách đáng kể",
          "Vì hệ thống CI tính phí theo số lượng quyền được cấp cho mỗi lần chạy pipeline",
          "Vì quyền chỉ đọc là đủ cho mọi việc trong pipeline, kể cả triển khai và phát hành gói",
          "Vì mỗi job chỉ nên có quyền nó cần, nên job bị chiếm thì thiệt hại nhỏ"
        ],
        "correct": 3,
        "explanation": "Nguyên tắc quyền tối thiểu. Job chạy kiểm thử không cần quyền đẩy mã hay tạo bản phát hành. Đặt permissions: contents: read ở đầu tệp, rồi cấp thêm đúng quyền cho đúng job cần - job phát hành cần ghi, job kiểm thử thì không."
      },
      {
        "question": "Dùng một action của bên thứ ba theo thẻ @v2 có rủi ro gì?",
        "options": [
          "Thẻ có thể bị gán lại sang mã khác; ghim theo mã commit mới chắc chắn",
          "Thẻ v2 luôn là bản thử nghiệm nên có thể chạy không ổn định",
          "Action của bên thứ ba không được chạy trên máy CI của nhà cung cấp",
          "Không có rủi ro gì, vì mọi action đều được nhà cung cấp CI kiểm duyệt"
        ],
        "correct": 0,
        "explanation": "Action là mã chạy trong pipeline với quyền và bí mật của bạn. Thẻ là con trỏ có thể dời: nếu tài khoản của tác giả bị chiếm, @v2 có thể trỏ sang mã độc ngay hôm sau. Ghim theo mã commit đầy đủ nghĩa là bạn chạy đúng mã đã đọc, và nâng cấp có chủ đích."
      },
      {
        "question": "Thay khoá truy cập đám mây dài hạn trong bí mật CI bằng gì thì an toàn hơn?",
        "options": [
          "Mã hoá khoá bằng base64 trước khi lưu vào phần bí mật của CI",
          "Chia khoá làm hai phần và lưu ở hai bí mật khác nhau trong CI",
          "Mã thông báo ngắn hạn cấp cho đúng lần chạy qua liên kết định danh (OIDC)",
          "Lưu khoá trong một tệp đã được mã hoá cẩn thận, đặt ngay trong kho mã của dự án"
        ],
        "correct": 2,
        "explanation": "Với liên kết định danh, nhà cung cấp đám mây tin định danh của lần chạy CI (kho nào, nhánh nào) và cấp một mã thông báo chỉ sống trong thời hạn phiên đã cấu hình, thường từ vài phút tới khoảng một giờ. Không còn khoá dài hạn nào nằm trong bí mật CI để lộ, và có thể ràng buộc chỉ nhánh chính mới được cấp quyền triển khai. Base64 chỉ là cách viết lại mà ai cũng giải được; chia đôi khoá hay mã hoá tệp trong kho vẫn để lại một khoá dài hạn - và khoá giải mã tệp đó lại phải nằm trong bí mật CI."
      },
      {
        "question": "Bí mật của môi trường production nên gắn với cái gì trong CI?",
        "options": [
          "Với toàn bộ kho mã, để job nào cần thì đọc được ngay mà không phải cấu hình thêm",
          "Với một môi trường có luật bảo vệ, chỉ job triển khai từ nhánh chính dùng được",
          "Với tài khoản cá nhân của trưởng nhóm, để chỉ người đó triển khai được",
          "Với từng pull request, để mỗi người mở PR tự cung cấp bí mật của mình"
        ],
        "correct": 1,
        "explanation": "Môi trường (environment) trong CI cho phép gắn bí mật kèm luật: chỉ nhánh chính, có thể yêu cầu người duyệt trước khi chạy. Nhờ vậy một job khác hay một nhánh thử nghiệm không thể đọc bí mật production, dù cùng kho mã."
      }
    ],
    "keyTakeaways": [
      "Mã trong pull request là mã của người mở nó: không đưa bí mật vào đó, kể cả qua pull_request_target.",
      "Che trong nhật ký là lớp giảm thiểu, không phải ranh giới.",
      "Quyền mặc định chỉ đọc; cấp thêm đúng cho job cần.",
      "Ghim action bên thứ ba theo mã commit.",
      "Ưu tiên mã thông báo ngắn hạn và bí mật gắn với môi trường có bảo vệ."
    ],
    "practicePrompt": {
      "question": "Bạn cần bình luận kết quả kiểm thử lên pull request từ fork, việc cần quyền ghi. Cách an toàn nhất?",
      "options": [
        "Đổi job kiểm thử sang pull_request_target để nó có quyền ghi và tự bình luận lên PR",
        "Chạy kiểm thử không quyền, lưu kết quả; một job riêng có quyền chỉ đọc kết quả rồi bình luận",
        "Tắt CI cho PR từ fork, tự kéo mã của họ về chạy kiểm thử trên máy mình rồi bình luận tay",
        "Lưu một token cá nhân có quyền ghi vào bí mật của kho để job kiểm thử dùng mà bình luận"
      ],
      "correct": 1,
      "explanation": "Tách hai việc: lần chạy thực thi mã của người lạ không có quyền gì, chỉ tạo ra kết quả; lần chạy có quyền không thực thi mã của họ, chỉ đọc kết quả như dữ liệu rồi bình luận (trong GitHub Actions thường là workflow_run). Chuyển sang pull_request_target rồi chạy kiểm thử chính là mẫu pwn request. Token cá nhân lưu trong bí mật kho thì PR từ fork không nhận được - và nếu nhận được thì còn tệ hơn. Kéo mã của người lạ về chạy trên máy mình là đưa rủi ro từ máy CI sang máy có mọi thông tin đăng nhập của bạn."
    },
    "summary": {
      "keyIdea": "Tách mã không tin cậy khỏi quyền: pull request thì kiểm, nhánh chính mới có chìa khoá.",
      "formula": "An toàn = không bí mật cho PR từ fork + quyền tối thiểu + ghim action + mã thông báo ngắn hạn.",
      "commonMistake": "Chạy mã từ pull request với quyền và bí mật của kho gốc cho tiện.",
      "action": "Đọc lại phần permissions và các sự kiện kích hoạt trong tệp pipeline của bạn."
    },
    "application": {
      "title": "Làm ngay hôm nay",
      "message": "Tìm trong tệp pipeline mọi action bên thứ ba và ghi lại chúng đang ghim theo thẻ hay theo mã commit. Thêm permissions: contents: read ở đầu tệp và xem job nào thật sự cần hơn.",
      "secondary": "Bài sau: triển khai tự động và quay lại khi hỏng."
    },
    "sections": [
      {
        "type": "lead",
        "text": "Pipeline là nơi hiếm hoi mà mã do người khác viết chạy ngay cạnh những chìa khoá quan trọng nhất của bạn. Ai mở được pull request là quyết định được một phần mã đó.\nBài này trả lời hai câu: mã nào được chạm vào chìa khoá nào, và nếu một job bị chiếm thì thiệt hại dừng ở đâu."
      },
      {
        "type": "code",
        "language": "text",
        "caption": "Hai job, hai mức tin cậy. test chạy mã của bất kỳ ai mở PR, nên chỉ có token đọc và không có bí mật; với sự kiện pull_request, GitHub Actions mặc định không đưa bí mật của kho cho PR từ fork. deploy chỉ chạy khi có commit đẩy vào main, tức mã đã được duyệt. Khối permissions của deploy thay thế hoàn toàn khối ở đầu tệp chứ không cộng thêm, nên phải ghi lại contents: read bên cạnh id-token: write. Và vì mỗi job một máy mới, deploy cũng phải checkout trước khi có tệp trien-khai.sh để chạy.",
        "code": "on:\n  pull_request:                     # mọi PR, kể cả từ fork: chạy mã của người mở PR\n  push:\n    branches: [main]\n\npermissions:\n  contents: read                    # mặc định cho mọi job: GITHUB_TOKEN chỉ đọc\n\njobs:\n  test:                             # PR từ fork: không nhận bí mật nào\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@11bd71901bbe5b1630ceea73d27597364c9af683   # v4.2.2, ghim theo commit\n      - run: npm ci && npm test\n\n  deploy:\n    if: github.ref == 'refs/heads/main'   # chỉ mã đã duyệt và gộp\n    needs: test\n    environment: production         # bí mật gắn với môi trường có luật bảo vệ\n    permissions:                    # khối ở cấp job THAY THẾ khối đầu tệp\n      contents: read\n      id-token: write               # xin mã thông báo ngắn hạn qua OIDC\n    runs-on: ubuntu-latest\n    steps:\n      - uses: actions/checkout@11bd71901bbe5b1630ceea73d27597364c9af683   # máy mới: lấy mã về trước\n      - run: ./trien-khai.sh"
      },
      {
        "type": "heading",
        "text": "Ai mở được pull request thì quyết định được mã chạy trong CI"
      },
      {
        "type": "paragraph",
        "text": "**Hai loại lần chạy, hai mức tin cậy.** Lần chạy trên pull request thực thi mã do người mở PR viết, kể cả khi họ là người lạ; lần chạy trên nhánh chính thực thi mã đã được duyệt và gộp. Mọi quy tắc về bí mật suy ra từ ranh giới này: bí mật chỉ đi theo mã đã qua người duyệt. Đừng coi \"PR không sửa tệp pipeline\" là an toàn - tập lệnh trong package.json hay cấu hình công cụ kiểm thử cũng là mã được chạy.\n**Cái bẫy là sự kiện chạy với quyền của kho gốc.** pull_request_target chạy tệp workflow của nhánh gốc, có bí mật và token ghi, để làm những việc như gắn nhãn hay bình luận lên PR. Tự nó an toàn - cho tới khi workflow checkout mã của PR rồi chạy npm ci hay npm test. Lúc đó mã của người lạ chạy với chìa khoá của bạn, dù tệp workflow chưa hề bị sửa. Cần bình luận kết quả lên PR thì tách làm hai: một lần chạy không quyền tạo ra kết quả dưới dạng tệp, một lần chạy có quyền chỉ đọc tệp đó như dữ liệu rồi bình luận (workflow_run trong GitHub Actions).\n**Quyền tối thiểu giới hạn thiệt hại khi một job bị chiếm.** Mỗi job nhận một token (GITHUB_TOKEN) với đúng các quyền ghi trong permissions. Đặt contents: read ở đầu tệp rồi cấp thêm cho đúng job cần: job kiểm thử bị chiếm thì chỉ đọc được mã, không đẩy được commit hay tạo bản phát hành. Khoá đám mây dài hạn thì thay bằng mã thông báo ngắn hạn qua OIDC: nhà cung cấp đám mây kiểm định danh của lần chạy (kho nào, nhánh nào, môi trường nào) rồi cấp một mã sống từ vài phút tới khoảng một giờ tuỳ cấu hình. Lộ mã đó vẫn nguy hiểm, nhưng chỉ trong cửa sổ ấy, thay vì tới ngày có người nhớ thay khoá.\n**Action của bên thứ ba cũng là mã chạy với quyền của bạn.** Thẻ như @v4 là con trỏ mà chủ kho action dời được sang commit khác bất cứ lúc nào - kể cả khi tài khoản của họ bị chiếm. Ghim theo mã commit đầy đủ thì bạn chạy đúng mã đã đọc, và nâng cấp là việc có chủ đích. Còn che bí mật trong nhật ký chỉ thay chuỗi khớp bằng *** lúc in ra: mã vẫn đọc được giá trị thật, gửi nó đi, hoặc in nó ở dạng biến đổi mà bộ che không nhận ra."
      },
      {
        "type": "callout",
        "label": "Bẫy: gộp xong mới có bí mật, nhưng ai duyệt?",
        "text": "Bí mật đi theo mã đã gộp chỉ an toàn bằng đúng việc duyệt trước khi gộp. Một PR sửa package.json, tệp cấu hình công cụ kiểm thử hay một Makefile trông vô hại trong giao diện duyệt, nhưng sau khi gộp, job nào có chìa khoá mà gọi tới chúng sẽ chạy chúng với đủ chìa khoá - một trien-khai.sh có dòng npm run build là đủ. Khi duyệt PR của người lạ, đọc kỹ nhất chính những tệp được chạy, không chỉ mã ứng dụng."
      },
      {
        "type": "exercise",
        "language": "javascript",
        "title": "Che bí mật trong nhật ký, và giới hạn của nó",
        "task": "cheLog(dong, biMat) phải thay MỌI lần xuất hiện của từng bí mật bằng ***, kể cả dạng đã mã hoá URL của nó (encodeURIComponent) - dạng mà mật khẩu có ký tự đặc biệt mang khi nằm trong chuỗi kết nối. Mã hiện dùng replace nên chỉ che lần đầu, và bỏ sót dạng mã hoá. Dòng cuối in số dòng còn lộ; sau khi sửa phải là 0 - nhưng nhớ rằng che trong nhật ký không ngăn được mã gửi bí mật ra ngoài.",
        "starter": "const biMat = [\"sk_live_9f8e7d\", \"p@ss/w0rd!\"];\nconst log = [\n  \"Gọi API với sk_live_9f8e7d, thử lại với sk_live_9f8e7d\",\n  \"Kết nối postgres://app:\" + encodeURIComponent(\"p@ss/w0rd!\") + \"@db:5432/app\",\n  \"Mật khẩu thô: p@ss/w0rd!\",\n  \"Kiểm thử xong: 128 đạt\",\n];\n\nfunction cheLog(dong, biMat) {\n  let kq = dong;\n  for (const b of biMat) kq = kq.replace(b, \"***\");\n  return kq;\n}\n\nconst daChe = log.map((d) => cheLog(d, biMat));\ndaChe.forEach((d) => console.log(d));\nconst conLo = daChe.filter((d) => biMat.some((b) => d.includes(b) || d.includes(encodeURIComponent(b)))).length;\nconsole.log(\"Dòng còn lộ: \" + conLo);",
        "solution": "const biMat = [\"sk_live_9f8e7d\", \"p@ss/w0rd!\"];\nconst log = [\n  \"Gọi API với sk_live_9f8e7d, thử lại với sk_live_9f8e7d\",\n  \"Kết nối postgres://app:\" + encodeURIComponent(\"p@ss/w0rd!\") + \"@db:5432/app\",\n  \"Mật khẩu thô: p@ss/w0rd!\",\n  \"Kiểm thử xong: 128 đạt\",\n];\n\nfunction cheLog(dong, biMat) {\n  let kq = dong;\n  for (const b of biMat) {\n    kq = kq.replaceAll(b, \"***\");\n    kq = kq.replaceAll(encodeURIComponent(b), \"***\");\n  }\n  return kq;\n}\n\nconst daChe = log.map((d) => cheLog(d, biMat));\ndaChe.forEach((d) => console.log(d));\nconst conLo = daChe.filter((d) => biMat.some((b) => d.includes(b) || d.includes(encodeURIComponent(b)))).length;\nconsole.log(\"Dòng còn lộ: \" + conLo);",
        "hints": [
          "replace với một chuỗi chỉ thay lần xuất hiện đầu tiên.",
          "Dòng chuỗi kết nối không chứa p@ss/w0rd! nguyên văn. In encodeURIComponent(biMat[1]) ra xem nó trở thành gì."
        ],
        "expectedOutput": "Gọi API với ***, thử lại với ***\nKết nối postgres://app:***@db:5432/app\nMật khẩu thô: ***\nKiểm thử xong: 128 đạt\nDòng còn lộ: 0",
        "explanation": "Mã khởi đầu sai hai lần theo cùng một kiểu: nó tìm đúng chuỗi nó đã biết, đúng một lần. replace chỉ thay lần đầu nên lần thử lại vẫn lộ khoá API; còn mật khẩu nằm trong URL dưới dạng p%40ss%2Fw0rd!, không khớp chuỗi thô nên lọt qua nguyên vẹn. Sửa xong thì nhật ký này sạch - nhưng hãy để ý vì sao bộ che vẫn chỉ là lớp giảm thiểu: mỗi dạng biến đổi phải được liệt kê trước. Base64, chèn dấu cách, đảo ngược chuỗi đều lọt; vụ tj-actions năm 2025 in bí mật ở dạng base64 hai lần chính vì vậy. Và không bộ che nào ngăn được một dòng curl gửi giá trị thật ra ngoài."
      },
      {
        "type": "closing",
        "lines": [
          "Chìa khoá chỉ đi theo mã đã được duyệt, và chỉ cho đúng job cần.",
          "Bài sau đưa mã đã duyệt tới người dùng - và kéo nó về khi hỏng."
        ]
      }
    ]
  },
  {
    "id": 1934,
    "slug": "trien-khai-tu-dong-canary-va-quay-lai",
    "title": "CI/CD, Bài 5: Triển khai tự động, canary và quay lại",
    "subtitle": "Đưa bản mới tới một phần nhỏ người dùng trước, để một lỗi chỉ chạm tới một phần nhỏ.",
    "duration": "13 phút",
    "difficulty": "Khó",
    "emoji": "🐤",
    "track": "professional",
    "whyItMatters": "Kiểm thử tốt đến đâu cũng có lỗi chỉ lộ ra với dữ liệu và lưu lượng thật. Câu hỏi không phải là có lỗi lọt qua không, mà là khi nó lọt qua thì bao nhiêu người bị ảnh hưởng và bao lâu mới quay lại được. Triển khai dần kèm đo đạc tự động và quay lại một bước biến một sự cố toàn hệ thống thành một đoạn biểu đồ nhỏ.",
    "openingQuestion": "Bản mới nhận 5% lưu lượng. Sau 10 phút, nhóm canary có 600 yêu cầu với 5 lỗi (khoảng 0,8%), còn bản cũ chạy cùng lúc ở 0,5%. Nên làm gì?",
    "openingOptions": [
      "Đưa lên 100% ngay, vì 0,8% vẫn là tỷ lệ lỗi rất thấp trong thực tế",
      "Quay lại ngay lập tức, vì bất kỳ mức tăng nào cũng là dấu hiệu có lỗi",
      "Giữ ở 5% tới khi đủ mẫu, vì 5 lỗi so với 3 kỳ vọng có thể là ngẫu nhiên",
      "Tăng lên 50% để có thêm dữ liệu trước khi đưa ra quyết định cuối cùng"
    ],
    "correctOption": 2,
    "explanation": "Quyết định phải dựa trên so sánh, không dựa trên con số tuyệt đối: 0,8% nghe thấp nhưng cao hơn đối chứng khoảng hai phần ba (0,83 / 0,5 ≈ 1,67). Có điều 600 yêu cầu là quá ít để tin chênh lệch đó: với tỷ lệ nền 0,5%, số lỗi kỳ vọng là 3, và dao động ngẫu nhiên quanh đó cỡ ±2 lỗi - 5 lỗi nằm trong tầm may rủi. Kế hoạch canary tốt đặt số yêu cầu tối thiểu trước khi phán, rồi mới tăng hoặc quay lại. Tăng lên 50% khi còn nghi ngờ là đưa rủi ro tới gấp mười lần số người.",
    "diagram": [
      {
        "label": "Triển khai bản mới cho một phần nhỏ lưu lượng",
        "arrow": true
      },
      {
        "label": "So chỉ số với nhóm đối chứng, đủ số yêu cầu tối thiểu",
        "arrow": true
      },
      {
        "label": "Tốt thì tăng dần: 5% → 25% → 100%",
        "arrow": true
      },
      {
        "label": "Xấu thì quay lại tự động, không chờ người"
      }
    ],
    "realWorldExample": {
      "company": "CrowdStrike, sự cố ngày 19/7/2024",
      "description": "Một bản cập nhật nội dung cho cảm biến Falcon trên Windows được đẩy tới mọi máy cùng lúc, không qua nấc canary nào, và làm khoảng 8,5 triệu máy Windows gặp màn hình xanh (theo ước tính của Microsoft). Bản lỗi được rút lại sau khoảng 78 phút, nhưng máy đã nhận nó rơi vào vòng khởi động lại và phải sửa tay từng máy. Báo cáo sau sự cố của CrowdStrike cam kết đưa loại cập nhật này ra theo từng nấc, bắt đầu bằng canary. Hai bài học trong một vụ: triển khai dần quyết định bao nhiêu máy bị chạm, còn quay lại chỉ cứu được những gì chưa kịp hỏng - cùng lý do dữ liệu đã đổi thì không quay lại được."
    },
    "quiz": [
      {
        "question": "Vì sao \"quay lại\" nên là triển khai lại image cũ đã có sẵn thay vì dựng lại từ commit cũ?",
        "options": [
          "Vì dựng lại từ commit cũ sẽ tạo ra một image có kích thước lớn hơn",
          "Vì image cũ đã chạy thật và đã có sẵn, quay lại chỉ mất vài giây",
          "Vì hệ thống CI không cho phép dựng lại từ một commit đã được gộp",
          "Vì dựng lại từ commit cũ sẽ lấy luôn mã mới nhất của nhánh chính"
        ],
        "correct": 1,
        "explanation": "Dựng lại có thể ra thứ khác (thư viện mới, image nền mới) và mất nhiều phút - đúng những phút đang có sự cố. Image cũ được gắn thẻ theo commit (Bài 6 chặng Docker) và vẫn nằm trên kho: quay lại chỉ là trỏ về nó."
      },
      {
        "question": "Thay đổi nào khiến việc quay lại bằng image cũ KHÔNG còn an toàn?",
        "options": [
          "Thay đổi màu sắc của một nút bấm trên giao diện người dùng",
          "Thêm một đường dẫn API mới mà hiện tại chưa có ai gọi tới cả",
          "Xoá một cột trong cơ sở dữ liệu mà bản cũ vẫn còn đọc tới",
          "Sửa nội dung một thông báo lỗi đang hiển thị cho người dùng"
        ],
        "correct": 2,
        "explanation": "Mã quay lại được, dữ liệu thì không (bài quy trình phát hành ở chặng triển khai). Bản cũ đọc cột đã bị xoá sẽ hỏng ngay. Vì vậy thay đổi cấu trúc dữ liệu đi theo kiểu mở rộng rồi thu hẹp: thêm cột mới, chạy cả hai, chỉ xoá cột cũ ở một lần triển khai sau khi chắc không cần quay lại."
      },
      {
        "question": "Canary nên được so với cái gì để quyết định?",
        "options": [
          "Với phần lưu lượng còn chạy bản cũ trong cùng khoảng thời gian",
          "Với một ngưỡng lỗi cố định, ví dụ dưới 1%, bất kể bản cũ đang ra sao",
          "Với số liệu của cùng giờ này vào tuần trước để loại trừ yếu tố thời gian",
          "Với ý kiến của nhóm hỗ trợ sau khi họ kiểm tra thủ công"
        ],
        "correct": 0,
        "explanation": "Lưu lượng thay đổi theo giờ, theo ngày, theo sự kiện. So với bản cũ chạy song song cùng lúc loại được những yếu tố đó: hai nhóm cùng gặp cùng một thế giới, khác nhau đúng ở phiên bản. Ngưỡng cố định bỏ lỡ những lần tăng tương đối lớn nhưng tuyệt đối còn thấp."
      },
      {
        "question": "Canary đã nhận 2.500 yêu cầu ở nấc 5%. Theo luật dưới đây, hệ thống sẽ làm gì?\n```\nphan_tich:\n  so_voi: ban_dang_chay\n  yeu_cau_toi_thieu: 2000\n  chi_so:\n    - ty_le_loi_5xx: { xau_hon_toi_da: 25% }\n    - do_tre_p95:    { xau_hon_toi_da: 20% }\n  khi_that_bai: quay_lai\n```\nSố đo: lỗi 5xx của canary 0,6%, bản cũ 0,5%; p95 của canary 420 ms, bản cũ 300 ms.",
        "options": [
          "Tăng lên nấc sau, vì lỗi chỉ xấu hơn 20% (= 0,6 / 0,5 − 1), dưới ngưỡng 25%",
          "Quay lại, vì p95 chậm hơn 40% (= 420 / 300 − 1), vượt ngưỡng 20%",
          "Tăng lên nấc sau, vì p95 chỉ chậm thêm 0,12 giây (= 420 − 300 ms)",
          "Chờ thêm, vì hai chỉ số cần 4.000 yêu cầu (= 2 × 2.000) mới được xét"
        ],
        "correct": 1,
        "explanation": "Luật xét từng chỉ số, và chỉ cần một chỉ số vượt ngưỡng là quay lại. Lỗi 5xx xấu hơn 20%, còn trong ngưỡng 25%; nhưng p95 chậm hơn 40%, gấp đôi ngưỡng 20%. Nhìn riêng tỷ lệ lỗi là bỏ qua chỉ số đang hỏng. 120 ms nghe nhỏ, nhưng ngưỡng ở đây là tương đối, và chậm thêm 40% là thứ người dùng cảm thấy. Số yêu cầu tối thiểu áp cho lần chạy canary, không nhân theo số chỉ số: 2.500 đã đủ."
      },
      {
        "question": "Vì sao quyết định quay lại canary nên được tự động hoá?",
        "options": [
          "Vì người trực có thể không nhìn biểu đồ đúng lúc, và mỗi phút chờ là thêm người bị ảnh hưởng",
          "Vì quay lại tự động sửa luôn nguyên nhân lỗi trong mã, nên đội không cần điều tra thêm sau đó",
          "Vì luật tự động không bao giờ quay lại nhầm khi các chỉ số chỉ đang dao động ngẫu nhiên",
          "Vì quay lại thủ công buộc phải dựng lại image từ commit cũ, việc mất nhiều phút hơn hẳn"
        ],
        "correct": 0,
        "explanation": "Triển khai thường xảy ra khi người ta đang làm việc khác. Một luật đơn giản - chỉ số chính xấu hơn đối chứng quá ngưỡng, với đủ số yêu cầu - quay lại trong vài phút, còn con người được báo để điều tra sau. Quay lại không sửa gì trong mã: nó chỉ đưa người dùng về bản cũ, nguyên nhân vẫn phải tìm. Luật tự động cũng có lúc quay lại nhầm, nhưng quay lại nhầm rẻ hơn nhiều so với để bản lỗi chạy thêm. Và quay lại tay cũng chỉ là trỏ về image cũ - cái chậm là chờ người, không phải thao tác."
      }
    ],
    "keyTakeaways": [
      "Triển khai dần: một phần nhỏ trước, tăng khi chỉ số tốt.",
      "So với bản cũ chạy song song, và chờ đủ số yêu cầu.",
      "Quay lại = trỏ về image cũ theo thẻ commit, không dựng lại.",
      "Thay đổi dữ liệu theo kiểu mở rộng rồi thu hẹp để còn quay lại được.",
      "Tự động hoá quyết định quay lại; con người tìm nguyên nhân."
    ],
    "practicePrompt": {
      "question": "Canary chạy ổn ở 5% trong một giờ, bạn tăng lên 100%, và 20 phút sau cơ sở dữ liệu quá tải. Bài học chính?",
      "options": [
        "Canary chạy chưa đủ lâu: lẽ ra phải giữ ở 5% cả ngày thay vì một giờ để bắt được mọi loại lỗi",
        "Lỗi phụ thuộc tải chỉ lộ ở lưu lượng lớn: cần thêm các nấc trung gian và theo dõi tài nguyên dùng chung",
        "Nên so tỷ lệ lỗi với ngưỡng cố định thay vì với bản cũ, vì bản cũ dùng chung cơ sở dữ liệu nên che mất lỗi",
        "Cơ sở dữ liệu cần được nâng cấp lên cấu hình mạnh hơn trước mỗi lần triển khai một bản mới"
      ],
      "correct": 1,
      "explanation": "Bản mới có thể gọi cơ sở dữ liệu nhiều gấp ba lần; ở 5% thì không ai thấy, ở 100% thì quá tải. Giữ 5% cả ngày cũng không lộ ra, vì vấn đề là lượng tải chứ không phải thời gian. Thêm các nấc 25%, 50% và đưa tải của tài nguyên dùng chung (cơ sở dữ liệu, bộ đệm) vào các chỉ số được so, không chỉ tỷ lệ lỗi của chính dịch vụ. Một ngưỡng cố định cũng không cứu được: quá tải tới từ phần chung, và cả bản cũ lẫn bản mới cùng chịu."
    },
    "summary": {
      "keyIdea": "Tăng hay quay lại là kết quả của một phép so với bản đang chạy cùng lúc, trên đủ mẫu - không phải của một ngưỡng tuyệt đối.",
      "formula": "Canary = phần nhỏ + so với đối chứng + số yêu cầu tối thiểu + tăng dần + quay lại tự động.",
      "commonMistake": "Nhìn con số tuyệt đối thay vì so với đối chứng, hoặc nhảy thẳng từ 5% lên 100%.",
      "action": "Ghi lại quy trình quay lại hiện tại của bạn và đo nó mất bao nhiêu phút."
    },
    "application": {
      "title": "Làm ngay hôm nay",
      "message": "Thử quay lại phiên bản trước trên môi trường thử nghiệm và bấm giờ. Nếu cần dựng lại image hay chạy lệnh tay nào ngoài một bước, ghi chúng ra - đó là những việc sẽ chậm nhất đúng lúc bạn cần nhanh nhất.",
      "secondary": "Bài sau: giữ pipeline đáng tin khi có kiểm thử chập chờn."
    },
    "sections": [
      {
        "type": "lead",
        "text": "CI trả lời \"có hỏng gì không\" với những gì kiểm thử biết. Triển khai dần trả lời câu đó với thứ kiểm thử không biết: người dùng thật, dữ liệu thật, tải thật.\nBài này trả lời: đưa bản mới tới bao nhiêu người trước, đo gì để biết nó tệ hơn, luật nào cho máy tự kéo nó về mà không chờ người - và khi nào kéo về cũng không cứu được."
      },
      {
        "type": "paragraph",
        "text": "**Ba cách thay bản cũ, khác nhau ở chỗ lỗi chạm tới bao nhiêu người.** Thay dần (rolling) thay từng máy một: đơn giản, nhưng khi bản mới lỗi thì nó thường đã ở trên nhiều máy - bản cũ và bản mới có cùng chạy giữa chừng, nhưng không bước nào dừng lại để so hai nhóm trước khi thay tiếp. Xanh-lam (blue-green) dựng đủ một môi trường mới rồi chuyển toàn bộ lưu lượng một lần: quay lại chỉ là chuyển ngược, nhưng lúc chuyển thì mọi người dùng cùng nhận bản mới. Canary đưa bản mới tới một phần nhỏ lưu lượng, so, rồi mới tăng. Các cách này kết hợp được với nhau.\n**Canary là một phép so sánh, không phải một ngưỡng.** Trong cùng khoảng thời gian, 5% lưu lượng vào bản mới và 95% vào bản đang chạy. Hai nhóm gặp cùng giờ cao điểm, cùng sự cố mạng, cùng đợt khuyến mãi - chỉ khác nhau ở phiên bản. Vì thế luật quyết định so canary với chính nhóm đối chứng đó (\"lỗi không cao hơn đối chứng quá 25%\"), chứ không với một con số cố định như \"dưới 1%\": ngưỡng cố định báo oan khi cả hệ thống đang lỗi, và bỏ lỡ một bản làm lỗi tăng gấp đôi từ mức rất thấp.\n**Chưa đủ mẫu thì chưa được phán.** Với 600 yêu cầu và tỷ lệ lỗi nền 0,5%, số lỗi kỳ vọng là 3, và dao động ngẫu nhiên quanh đó cỡ ±2 lỗi. Canary có 5 lỗi lúc ấy trông như xấu hơn hai phần ba, nhưng chưa nói được gì. Kế hoạch canary vì vậy đặt cả thời gian chờ tối thiểu lẫn số yêu cầu tối thiểu trước mỗi lần xét. Chưa đủ thì đứng yên ở nấc hiện tại; tăng nấc \"để có thêm dữ liệu\" là đưa rủi ro tới nhiều người hơn.\n**Đo vài chỉ số người dùng cảm thấy, kể cả ở phần dùng chung.** Thường là tỷ lệ lỗi 5xx, độ trễ p95 và một chỉ số nghiệp vụ như tỷ lệ thanh toán thành công; thêm tải cơ sở dữ liệu, vì bản mới gọi cơ sở dữ liệu gấp ba sẽ không lộ ở 5% mà chỉ lộ ở nấc lớn. Mỗi chỉ số có ngưỡng tương đối, và chỉ cần một chỉ số vượt là quay lại tự động. Quay lại rẻ và đảo ngược được; mỗi phút chờ người trực mở biểu đồ là thêm người dùng gặp lỗi."
      },
      {
        "type": "code",
        "language": "text",
        "caption": "Kế hoạch viết giản lược bằng khoá tiếng Việt để đọc được; công cụ thật như Argo Rollouts mô tả cùng ý bằng các bước setWeight và pause cộng một mẫu phân tích chạy truy vấn chỉ số. Đọc nó như một luật: ở mỗi nấc, chờ đủ thời gian VÀ đủ 2000 yêu cầu, rồi so từng chỉ số với bản đang chạy. Ví dụ: canary lỗi 0,7% khi bản cũ 0,5% là xấu hơn 40% (= 0,7 / 0,5 − 1), vượt ngưỡng 25% - quay lại, dù 0,7% nghe vẫn thấp.",
        "code": "buoc:\n  - dat_trong_so: 5          # % lưu lượng tới bản mới\n    cho_toi_thieu: 10m\n  - dat_trong_so: 25         # nấc trung gian: lỗi phụ thuộc tải lộ ra ở đây\n    cho_toi_thieu: 15m\n  - dat_trong_so: 50\n    cho_toi_thieu: 15m\n  - dat_trong_so: 100\nphan_tich:                   # xét ở mỗi nấc, trước khi được tăng\n  so_voi: ban_dang_chay      # đối chứng CÙNG THỜI ĐIỂM, không phải tuần trước\n  yeu_cau_toi_thieu: 2000    # chưa đủ mẫu thì chờ, chưa phán\n  chi_so:                    # ngưỡng TƯƠNG ĐỐI so với đối chứng\n    - ty_le_loi_5xx:     { xau_hon_toi_da: 25% }\n    - do_tre_p95:        { xau_hon_toi_da: 20% }\n    - tai_co_so_du_lieu: { xau_hon_toi_da: 30% }\n  khi_that_bai: quay_lai     # một chỉ số vượt là đủ; không chờ người"
      },
      {
        "type": "callout",
        "label": "Bẫy: quay lại chỉ cứu được mã, không cứu được dữ liệu",
        "text": "**Quay lại là trỏ về image cũ, không dựng lại.** Image của bản trước đã chạy thật và vẫn nằm trên kho, gắn thẻ theo commit (Bài 6 chặng Docker): quay lại chỉ mất vài giây. Dựng lại từ commit cũ thì mất nhiều phút - đúng những phút đang có sự cố - và có thể ra thứ khác vì thư viện hay image nền đã đổi.\n**Mã quay lại được, dữ liệu thì không.** Bản mới xoá một cột mà bản cũ còn đọc thì quay lại làm bản cũ hỏng ngay. Thay đổi cấu trúc dữ liệu vì vậy đi theo kiểu mở rộng rồi thu hẹp (expand/contract), mỗi bước một lần triển khai: thêm cột mới và cho mã ghi cả hai cột; chuyển mã sang đọc cột mới; chỉ xoá cột cũ ở một lần triển khai sau, khi chắc không cần quay lại nữa. Ở mọi thời điểm, bản đang chạy và bản ngay trước nó đều dùng được dữ liệu hiện có.\n**Đường quay lại chưa từng dùng là đường có thể không chạy.** Diễn tập quay lại định kỳ trên môi trường thử nghiệm, và coi thời gian quay lại là một chỉ số cần giữ thấp."
      },
      {
        "type": "exercise",
        "language": "javascript",
        "title": "Canary: tăng, chờ, hay quay lại",
        "task": "quyetDinh(canary, doiChung) trả về \"chờ\" khi canary chưa đủ 2000 yêu cầu, \"quay lại\" khi tỷ lệ lỗi của canary cao hơn đối chứng quá 25% (tính tương đối), ngược lại \"tăng\". Mã hiện so tỷ lệ lỗi của canary với ngưỡng tuyệt đối 1% và không chờ đủ mẫu.",
        "starter": "function quyetDinh(canary, doiChung) {\n  const tyLe = canary.loi / canary.yeuCau;\n  return tyLe > 0.01 ? \"quay lại\" : \"tăng\";\n}\n\nconst ca = [\n  [\"ít mẫu, có vẻ xấu\", { yeuCau: 300, loi: 3 }, { yeuCau: 6000, loi: 30 }],\n  [\"đủ mẫu, xấu hơn nhiều\", { yeuCau: 2500, loi: 20 }, { yeuCau: 50000, loi: 250 }],\n  [\"đủ mẫu, tương đương\", { yeuCau: 2400, loi: 13 }, { yeuCau: 48000, loi: 240 }],\n  [\"đối chứng cũng đang lỗi\", { yeuCau: 3000, loi: 45 }, { yeuCau: 60000, loi: 840 }],\n];\nfor (const [ten, c, d] of ca) console.log(ten + \": \" + quyetDinh(c, d));",
        "solution": "function quyetDinh(canary, doiChung) {\n  if (canary.yeuCau < 2000) return \"chờ\";\n  const tyLeC = canary.loi / canary.yeuCau;\n  const tyLeD = doiChung.loi / doiChung.yeuCau;\n  return tyLeC > tyLeD * 1.25 ? \"quay lại\" : \"tăng\";\n}\n\nconst ca = [\n  [\"ít mẫu, có vẻ xấu\", { yeuCau: 300, loi: 3 }, { yeuCau: 6000, loi: 30 }],\n  [\"đủ mẫu, xấu hơn nhiều\", { yeuCau: 2500, loi: 20 }, { yeuCau: 50000, loi: 250 }],\n  [\"đủ mẫu, tương đương\", { yeuCau: 2400, loi: 13 }, { yeuCau: 48000, loi: 240 }],\n  [\"đối chứng cũng đang lỗi\", { yeuCau: 3000, loi: 45 }, { yeuCau: 60000, loi: 840 }],\n];\nfor (const [ten, c, d] of ca) console.log(ten + \": \" + quyetDinh(c, d));",
        "hints": [
          "Chưa đủ mẫu thì mọi chênh lệch đều có thể là ngẫu nhiên: xét số yêu cầu trước khi so bất cứ gì.",
          "Tính tỷ lệ lỗi của CẢ HAI nhóm rồi so chúng với nhau. Trường hợp cuối cho thấy vì sao ngưỡng tuyệt đối sai: cả hệ thống đang lỗi, không riêng bản mới."
        ],
        "expectedOutput": "ít mẫu, có vẻ xấu: chờ\nđủ mẫu, xấu hơn nhiều: quay lại\nđủ mẫu, tương đương: tăng\nđối chứng cũng đang lỗi: tăng",
        "explanation": "Ngưỡng tuyệt đối 1% của mã khởi đầu chỉ đúng một ca trong bốn, và đúng vì may. Ca ít mẫu (3 lỗi trên 300, đúng 1%) được tăng dù con số đó chưa đáng tin theo chiều nào - lẽ ra phải chờ. Ca xấu hơn nhiều (0,8% so với 0,5%, tức xấu hơn 60%) cũng được tăng, chỉ vì 0,8% vẫn dưới 1%. Ca cuối (1,5% so với 1,4%) bị quay lại oan, trong khi bản mới không tệ hơn bản cũ - cả hệ thống đang có sự cố, và quay lại không sửa được gì. Chỉ khi có cả hai điều kiện - đủ mẫu và so với đối chứng - bốn ca mới ra đúng."
      },
      {
        "type": "closing",
        "lines": [
          "Không triển khai nào an toàn tuyệt đối; triển khai dần làm cho mỗi lần sai trở nên nhỏ.",
          "Bài cuối giữ cho cả hệ thống này đáng tin: test chập chờn."
        ]
      }
    ]
  },
  {
    "id": 1935,
    "slug": "test-chap-chon-va-giu-pipeline-xanh",
    "title": "CI/CD, Bài 6: Test chập chờn và giữ pipeline đáng tin",
    "subtitle": "Một kiểm thử lúc xanh lúc đỏ với cùng một mã dạy cả đội bấm \"chạy lại\" mà không đọc.",
    "duration": "12 phút",
    "difficulty": "Trung bình",
    "emoji": "🎲",
    "track": "professional",
    "whyItMatters": "CI chỉ có giá trị khi màu đỏ có nghĩa. Một đội đã quen gộp khi đỏ sẽ gộp cả vào ngày lỗi thật xuất hiện, vì từ ngoài nhìn vào, lần đỏ đó giống hệt mọi lần đỏ vô cớ trước. Chập chờn không phải phiền toái nhỏ - nó làm mục ruỗng cả hệ thống kiểm tra.",
    "openingQuestion": "Một kiểm thử đỏ khoảng 1 lần trong 20 lần chạy, với cùng một commit. Phản ứng tốt nhất?",
    "openingOptions": [
      "Thêm chạy lại tự động ba lần cho mọi kiểm thử trong bộ để pipeline luôn luôn xanh",
      "Xoá kiểm thử đó đi vì nó không đáng tin cậy và chỉ gây phiền toái cho cả đội",
      "Bỏ qua, vì 95% số lần chạy vẫn xanh là một tỷ lệ hoàn toàn chấp nhận được",
      "Cách ly nó khỏi cổng gộp, ghi lại và giao cho người sửa trong hạn định"
    ],
    "correctOption": 3,
    "explanation": "Kiểm thử chập chờn thường đang nói điều gì đó thật: một tranh chấp về thời gian, một phụ thuộc vào thứ tự, đôi khi chính là lỗi của sản phẩm. Xoá nó là mất thông tin; chạy lại tự động mọi kiểm thử là che mọi chập chờn khác đi. Cách ly (vẫn chạy, không chặn gộp) giữ pipeline có nghĩa trong khi có người tìm nguyên nhân. Và với 50 kiểm thử như vậy, xác suất cả pipeline xanh chỉ còn khoảng 8%.",
    "diagram": [
      {
        "label": "Phát hiện: cùng commit, lúc xanh lúc đỏ",
        "arrow": true
      },
      {
        "label": "Cách ly: vẫn chạy, không chặn gộp",
        "arrow": true
      },
      {
        "label": "Tìm nguyên nhân: thời gian, thứ tự, trạng thái dùng chung",
        "arrow": true
      },
      {
        "label": "Sửa và đưa trở lại cổng"
      }
    ],
    "realWorldExample": {
      "company": "Google, blog Google Testing (2016)",
      "description": "Bài \"Flaky Tests at Google and How We Mitigate Them\" cho biết khoảng 1,5% số lần chạy kiểm thử ở Google ra kết quả chập chờn, và gần 16% số kiểm thử có chập chờn ở mức nào đó. Ở quy mô ấy, không thể dừng mọi thứ để sửa từng cái: bài mô tả một công cụ theo dõi độ chập chờn, kiểm thử nào quá ngưỡng thì bị cách ly khỏi đường gộp mã và một phiếu lỗi được mở cho người phát triển sửa. Điểm đáng học là việc cách ly do số đo kích hoạt, không chờ tới lúc ai đó thấy phiền và bấm chạy lại."
    },
    "quiz": [
      {
        "question": "Nguyên nhân phổ biến nhất của kiểm thử chập chờn là gì?",
        "options": [
          "Máy CI thỉnh thoảng lỗi phần cứng, làm một phép so sánh trả về sai kết quả",
          "Kiểm thử chờ bằng thời gian cố định, hoặc phụ thuộc thứ tự và trạng thái dùng chung",
          "Kiểm thử chạy song song trên nhiều máy CI nên mỗi máy cho một kết quả khác nhau",
          "Bộ chạy tự đổi thứ tự các câu expect bên trong một kiểm thử ở mỗi lần chạy khác nhau"
        ],
        "correct": 1,
        "explanation": "sleep(500) rồi kiểm tra là cá cược rằng việc kia xong trong 500ms - thắng trên máy nhanh, thua trên máy CI đang bận. Kiểm thử A để lại dữ liệu mà kiểm thử B vô tình dựa vào, nên đổi thứ tự là hỏng. Ngày giờ, số ngẫu nhiên không cố định hạt giống, gọi mạng thật cũng hay gặp."
      },
      {
        "question": "Kiểm thử này đạt trên máy bạn nhưng thỉnh thoảng trượt trên CI. Vì sao?\n```\ntest(\"gửi email xác nhận\", async () => {\n  await datHang(don); // xếp việc gửi email vào hàng đợi nền rồi trả về\n  await sleep(500);\n  expect(hopThu.dem()).toBe(1);\n});\n```",
        "options": [
          "Hàng đợi nền đôi khi gửi email chậm hơn 500 ms trên máy CI đang bận",
          "await datHang đã chờ cả email được gửi, nên lỗi phải nằm trong hopThu.dem",
          "sleep(500) chặn luôn hàng đợi nền, nên email chỉ được gửi khi kiểm thử xong",
          "toBe so sánh cả kiểu, nên dem() trả về chuỗi \"1\" thì kiểm thử trượt"
        ],
        "correct": 0,
        "explanation": "datHang chỉ xếp việc vào hàng đợi rồi trả về, nên await của nó không chờ email. sleep(500) là cược rằng hàng đợi xong trong nửa giây: thắng trên máy rảnh, thua trên máy CI đang chạy nhiều job. Trong JavaScript, await một bộ hẹn giờ không chặn việc khác, nên hàng đợi vẫn chạy trong lúc chờ; còn một lỗi so sánh kiểu thì trượt mọi lần chứ không thỉnh thoảng. Sửa: await choDen(() => hopThu.dem() === 1)."
      },
      {
        "question": "Vì sao \"tự động chạy lại mọi kiểm thử hỏng tối đa 3 lần\" là một chính sách nguy hiểm?",
        "options": [
          "Vì chạy lại ba lần làm thời gian chờ và chi phí của mọi pipeline tăng lên gấp ba lần",
          "Vì hệ CI không cho một kiểm thử chạy lại quá hai lần liên tiếp trong cùng pipeline",
          "Vì nó che luôn những lỗi thật chỉ xảy ra thỉnh thoảng, như tranh chấp trong sản phẩm",
          "Vì kiểm thử chạy lại luôn cho kết quả giống hệt lần đầu, nên chạy lại là vô ích"
        ],
        "correct": 2,
        "explanation": "Một lỗi tranh chấp (race condition) trong mã sản phẩm biểu hiện đúng như một kiểm thử chập chờn. Chạy lại tới khi xanh là giấu nó đi cho tới khi nó xảy ra với người dùng. Chi phí thì nhỏ hơn nhiều so với gấp ba, vì chỉ kiểm thử đã hỏng mới chạy lại; và chạy lại không vô ích - nó đổi kết quả, chính điều làm nó nguy hiểm. Nếu buộc phải chạy lại, hãy ghi lại mọi lần \"xanh sau khi chạy lại\" để có dữ liệu mà sửa."
      },
      {
        "question": "Đội chuyển 12 kiểm thử chập chờn sang nhóm cách ly, nhưng không giao cho ai và không đặt hạn. Ba tháng sau, điều gì thường xảy ra?",
        "options": [
          "Nhóm cách ly vẫn còn đó, và phần mã của chúng không còn kiểm thử nào chặn lỗi",
          "Các kiểm thử tự hết chập chờn, vì chúng vẫn chạy mỗi ngày trên máy CI",
          "Pipeline đỏ nhiều hơn trước, vì kiểm thử cách ly vẫn chặn việc gộp mã",
          "Hệ CI tự xoá các kiểm thử cách ly quá 90 ngày, nên đội phải viết lại từ đầu"
        ],
        "correct": 0,
        "explanation": "Cách ly bỏ kiểm thử khỏi cổng gộp nhưng vẫn chạy và ghi kết quả. Không ai nhận việc và không có hạn thì việc sửa luôn thua việc khác, và nhóm cách ly lớn dần thành nơi kiểm thử bị bỏ quên: phần mã đó trông như được kiểm, nhưng không còn gì chặn lỗi ở đó. Cách ly chỉ tạm thời khi có thứ buộc kiểm thử phải ra khỏi đó. Kiểm thử không tự hết chập chờn khi nguyên nhân còn nguyên, và không hệ CI nào tự xoá chúng."
      },
      {
        "question": "Kiểm thử A xanh khi chạy riêng nhưng đỏ khi chạy sau kiểm thử B. Điều đó gợi ý gì?",
        "options": [
          "Kiểm thử A viết sai logic và cần viết lại từ đầu, dù nó xanh khi chạy riêng",
          "Bộ chạy sắp thứ tự sai; chỉ cần cấu hình để A luôn chạy trước B là hết lỗi",
          "Máy CI thiếu bộ nhớ khi chạy hai kiểm thử liên tiếp nên hệ điều hành cắt ngang cái chạy sau",
          "B để lại trạng thái dùng chung - dữ liệu, biến toàn cục, thời gian giả - mà không dọn"
        ],
        "correct": 3,
        "explanation": "Kiểm thử phải độc lập: tự dựng thứ mình cần và dọn sau khi xong. Khi thứ tự quyết định kết quả, có trạng thái rò giữa chúng. Ép A chạy trước B chỉ giấu triệu chứng - trạng thái rò vẫn còn và sẽ cắn kiểm thử khác. Chạy kiểm thử theo thứ tự ngẫu nhiên (có in hạt giống để tái hiện) làm loại lỗi này lộ ra sớm thay vì tình cờ."
      }
    ],
    "keyTakeaways": [
      "Chập chờn = cùng mã, khác kết quả; nó làm màu đỏ mất nghĩa.",
      "Nguyên nhân hay gặp: chờ theo thời gian cố định, thứ tự, trạng thái dùng chung.",
      "Chờ theo điều kiện có giới hạn, không sleep cố định.",
      "Không che chập chờn bằng chạy lại tự động: nó che cả lỗi tranh chấp thật.",
      "Cách ly có người nhận việc và có hạn; ghi kết quả theo commit để phát hiện và xếp hạng."
    ],
    "practicePrompt": {
      "question": "Pipeline có 40 kiểm thử, mỗi cái độc lập và chập chờn với xác suất đỏ 1%. Xác suất một lần chạy với mã đúng mà vẫn đỏ là khoảng bao nhiêu?",
      "options": [
        "1% (= xác suất của một kiểm thử, vì chúng độc lập với nhau)",
        "33% (= 1 − 0,99^40, ít nhất một trong bốn mươi kiểm thử đỏ)",
        "40% (= 40 × 1%, cộng xác suất của từng kiểm thử lại với nhau)",
        "4% (= 40 × 0,1%, vì chỉ khoảng một phần mười số lần đỏ là lỗi thật)"
      ],
      "correct": 1,
      "explanation": "Pipeline xanh chỉ khi cả 40 cùng xanh: 0,99^40 ≈ 0,67. Vậy khoảng một phần ba số lần chạy đỏ vô cớ. Cộng 40 × 1% = 40% là xấp xỉ sai vì bỏ qua trường hợp nhiều kiểm thử cùng đỏ. Đây là lý do vài kiểm thử \"chỉ hơi chập chờn\" đủ phá niềm tin vào cả pipeline."
    },
    "summary": {
      "keyIdea": "Màu đỏ chỉ có giá trị khi nó có nghĩa; mỗi kiểm thử chập chờn làm nó mất nghĩa một chút.",
      "formula": "Giữ CI đáng tin = đo theo commit + cách ly + sửa nguyên nhân + không che bằng chạy lại.",
      "commonMistake": "Bấm chạy lại cho tới khi xanh mà không ghi lại kiểm thử nào vừa đổi kết quả, nên không bao giờ có danh sách để sửa.",
      "action": "Đếm số lần \"chạy lại cho xanh\" trong tuần qua của đội bạn."
    },
    "application": {
      "title": "Làm ngay hôm nay",
      "message": "Chạy bộ kiểm thử của bạn mười lần liên tiếp trên cùng một commit, lần nào cũng xáo thứ tự. Ghi lại kiểm thử nào có cả đạt lẫn trượt - đó là danh sách việc cần sửa, xếp theo số lần trượt.",
      "secondary": "Chặng sau: khi có lỗi thật, tìm nó thế nào - gỡ lỗi có phương pháp."
    },
    "sections": [
      {
        "type": "lead",
        "text": "Kiểm thử chập chờn (flaky test) là kiểm thử lúc đạt lúc trượt trên cùng một mã. Từng cái một thì có vẻ vô hại: đỏ một lần, bấm chạy lại, xanh. Cái hại nằm ở chỗ chúng cộng dồn, và ở thói quen bấm chạy lại mà không đọc.\nBài cuối của chặng không làm CI nhanh hơn hay an toàn hơn, mà giữ cho màu đỏ của nó còn có nghĩa: vì sao vài kiểm thử hơi chập chờn đủ phá cả pipeline, nguyên nhân nào sửa trước, và làm gì với kiểm thử chập chờn trong lúc chưa sửa xong."
      },
      {
        "type": "heading",
        "text": "Loại chập chờn hay gặp nhất: kiểm thử đoán thời gian"
      },
      {
        "type": "code",
        "language": "javascript",
        "runnable": true,
        "caption": "sleep(100) là cược rằng việc nền xong trong 100 ms: máy bạn rảnh thì thắng, máy CI đang chạy nhiều job thì thua - cùng một mã, khác kết quả. Tăng lên sleep(2000) chỉ làm mọi lần chạy chậm thêm mà vẫn là cược. choDen hỏi lại mỗi 50 ms nên xong ngay khi điều kiện đúng (ở đây đúng mốc 250 ms của đồng hồ ảo), không hỏng khi máy chậm, và khi hỏng thật thì báo rõ đã chờ bao lâu. Thư viện kiểm thử thường có sẵn hàm này: vi.waitFor trong Vitest, waitFor trong Testing Library.",
        "code": "// Đồng hồ ảo: việc nền ghi đơn hàng ở mốc 250 ms - máy CI đang bận, chậm hơn máy bạn.\n// \"Ngủ\" chỉ đẩy đồng hồ tới trước, nên ví dụ chạy tức thì mà vẫn đúng thứ tự thời gian.\nlet gio = 0;\nconst soDon = () => (gio >= 250 ? 1 : 0);\nconst ngu = (ms) => { gio += ms; };\n\n// Cách chập chờn: cược rằng 100 ms là đủ.\nngu(100);\nconsole.log(\"sleep(100): thấy \" + soDon() + \" đơn\"); // → sleep(100): thấy 0 đơn\n\n// Cách vững: hỏi lại mỗi 50 ms tới khi điều kiện đúng, tối đa 5 giây.\nfunction choDen(dieuKien, { toiDa = 5000, moi = 50 } = {}) {\n  const batDau = gio;\n  while (gio - batDau < toiDa) {\n    if (dieuKien()) return gio - batDau;\n    ngu(moi);\n  }\n  throw new Error(\"Hết \" + toiDa + \" ms mà điều kiện vẫn chưa đúng\");\n}\ngio = 0;\nconst daCho = choDen(() => soDon() === 1);\nconsole.log(\"choDen: thấy \" + soDon() + \" đơn sau \" + daCho + \" ms\"); // → choDen: thấy 1 đơn sau 250 ms"
      },
      {
        "type": "paragraph",
        "text": "**Vì sao một chút chập chờn phá cả pipeline.** Pipeline chỉ xanh khi mọi kiểm thử cùng xanh, nên xác suất nhân lên chứ không cộng lại. Một kiểm thử đỏ vô cớ 1 lần trong 100 thì xanh với xác suất 0,99; 70 cái như vậy thì cả pipeline xanh với xác suất 0,99^70 ≈ 0,5 - một nửa số lần chạy đỏ mà mã không sai. Tới mức ấy, màu đỏ thôi mang thông tin, và người ta gộp cả khi nó đỏ thật.\n**Các nguyên nhân còn lại có chung một gốc: kiểm thử dựa vào thứ nó không kiểm soát.** Thứ tự và trạng thái dùng chung: kiểm thử A để lại dữ liệu mà B vô tình dựa vào, nên đổi thứ tự là hỏng - sửa bằng cách cho mỗi kiểm thử tự dựng và tự dọn dữ liệu của mình, và chạy theo thứ tự ngẫu nhiên để lỗi lộ sớm. Giờ hệ thống và số ngẫu nhiên: cố định chúng trong kiểm thử, và in hạt giống (seed) khi hỏng để chạy lại đúng ca đó. Mạng thật: unit test dùng máy chủ giả hoặc bản ghi lại, vì mạng chậm hay rớt không phải lỗi của mã bạn.\n**Trong lúc chưa sửa: cách ly, có người nhận và có hạn.** Tìm thấy một kiểm thử chập chờn - cùng commit mà vừa đạt vừa trượt - thì chuyển nó sang nhóm cách ly (quarantine): vẫn chạy, vẫn ghi kết quả, nhưng không chặn gộp. Cổng chính xanh trở lại và đáng tin. Điều giữ cho cách ly không thành nơi bỏ quên là mỗi mục có một người nhận việc và một hạn, ví dụ hai tuần; quá hạn thì việc sửa được đưa lên đầu, hoặc đội quyết định công khai bỏ kiểm thử đó và ghi lại phần mã nào không còn được bảo vệ.\n**Đừng che bằng chạy lại tự động.** Bật \"chạy lại kiểm thử hỏng tới ba lần\" cho mọi kiểm thử làm pipeline xanh, nhưng che luôn những lỗi thật chỉ thỉnh thoảng xảy ra: một tranh chấp (race condition) trong mã sản phẩm trông y hệt một kiểm thử chập chờn. Nếu phải chạy lại, ghi lại mọi lần \"xanh sau khi chạy lại\" - đó chính là dữ liệu để biết cái gì cần cách ly."
      },
      {
        "type": "exercise",
        "language": "javascript",
        "title": "Tìm kiểm thử chập chờn từ lịch sử chạy",
        "task": "Lịch sử là danh sách [tên kiểm thử, commit, kết quả]. Một kiểm thử là chập chờn nếu có ít nhất một commit mà nó vừa đạt vừa trượt. In các kiểm thử chập chờn, xếp theo số lần trượt giảm dần (hoà thì theo tên). Mã hiện đánh dấu mọi kiểm thử từng trượt, nên cả kiểm thử hỏng thật (trượt đều trên một commit lỗi) cũng bị coi là chập chờn.",
        "starter": "const ls = [\n  [\"dang-nhap\", \"a1\", \"đạt\"], [\"dang-nhap\", \"a1\", \"trượt\"], [\"dang-nhap\", \"b2\", \"đạt\"],\n  [\"thanh-toan\", \"a1\", \"đạt\"], [\"thanh-toan\", \"b2\", \"trượt\"], [\"thanh-toan\", \"b2\", \"trượt\"],\n  [\"gio-hang\", \"a1\", \"trượt\"], [\"gio-hang\", \"a1\", \"đạt\"], [\"gio-hang\", \"b2\", \"trượt\"], [\"gio-hang\", \"b2\", \"đạt\"],\n  [\"tim-kiem\", \"a1\", \"đạt\"], [\"tim-kiem\", \"b2\", \"đạt\"],\n];\n\nfunction chapChon(ls) {\n  const truot = {};\n  for (const [ten, , kq] of ls) if (kq === \"trượt\") truot[ten] = (truot[ten] ?? 0) + 1;\n  return Object.entries(truot);\n}\n\nfor (const [ten, n] of chapChon(ls)) console.log(ten + \": \" + n + \" lần trượt\");",
        "solution": "const ls = [\n  [\"dang-nhap\", \"a1\", \"đạt\"], [\"dang-nhap\", \"a1\", \"trượt\"], [\"dang-nhap\", \"b2\", \"đạt\"],\n  [\"thanh-toan\", \"a1\", \"đạt\"], [\"thanh-toan\", \"b2\", \"trượt\"], [\"thanh-toan\", \"b2\", \"trượt\"],\n  [\"gio-hang\", \"a1\", \"trượt\"], [\"gio-hang\", \"a1\", \"đạt\"], [\"gio-hang\", \"b2\", \"trượt\"], [\"gio-hang\", \"b2\", \"đạt\"],\n  [\"tim-kiem\", \"a1\", \"đạt\"], [\"tim-kiem\", \"b2\", \"đạt\"],\n];\n\nfunction chapChon(ls) {\n  const theoCap = new Map();\n  const truot = {};\n  for (const [ten, commit, kq] of ls) {\n    const k = ten + \"@\" + commit;\n    if (!theoCap.has(k)) theoCap.set(k, new Set());\n    theoCap.get(k).add(kq);\n    if (kq === \"trượt\") truot[ten] = (truot[ten] ?? 0) + 1;\n  }\n  const ds = new Set([...theoCap].filter(([, s]) => s.size === 2).map(([k]) => k.split(\"@\")[0]));\n  return [...ds].map((t) => [t, truot[t]]).sort((a, b) => b[1] - a[1] || a[0].localeCompare(b[0]));\n}\n\nfor (const [ten, n] of chapChon(ls)) console.log(ten + \": \" + n + \" lần trượt\");",
        "hints": [
          "Nhóm theo cặp (kiểm thử, commit): chập chờn là có cặp chứa cả \"đạt\" lẫn \"trượt\".",
          "thanh-toan trượt cả hai lần trên b2: đó là kiểm thử bắt được lỗi thật của commit b2, không phải chập chờn."
        ],
        "expectedOutput": "gio-hang: 2 lần trượt\ndang-nhap: 1 lần trượt",
        "explanation": "Mã khởi đầu đếm lần trượt theo tên kiểm thử, nên không phân biệt được hai thứ trông giống nhau trong nhật ký: kiểm thử chập chờn và kiểm thử đang làm đúng việc. thanh-toan đạt trên a1 rồi trượt cả hai lần trên b2 - nó bắt được một lỗi thật mà commit b2 đưa vào. Cách ly nó là tắt đúng cái chuông đang reo. Chỉ nhóm theo cặp (kiểm thử, commit) mới tách được: cùng mã mà khác kết quả mới là chập chờn. Xếp theo số lần trượt cho ra danh sách việc theo thứ tự đáng sửa trước."
      },
      {
        "type": "closing",
        "lines": [
          "Một CI đáng tin là CI mà màu đỏ khiến người ta dừng lại đọc.",
          "Chặng sau: khi màu đỏ là thật, tìm lỗi thế nào cho nhanh."
        ]
      }
    ]
  }
];
