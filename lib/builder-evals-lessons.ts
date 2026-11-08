import type { Lesson } from "./lesson-types";

// Chặng 47 "Đánh giá hệ thống LLM (evals)" (ids 1890-1895, professional track).
//
// Chặng thứ tư của nhánh builder: sau khi đã gọi mô hình, dựng RAG và agent,
// câu hỏi còn lại là "làm sao biết nó còn chạy đúng sau lần sửa tiếp theo".
// Nối với chặng kiểm thử phần mềm (lib/testing-lessons.ts): eval là unit test
// cho hành vi của một thành phần không tất định.
//
// Không gắn với công cụ eval hay nhà cung cấp nào. Mọi con số chi phí trong
// chặng là GIẢ ĐỊNH và được ghi rõ như vậy.

export const BUILDER_EVALS_LESSONS: Lesson[] = [
  {
    id: 1890,
    slug: "eval-khong-phai-thu-vai-cau",
    title: "Evals, Bài 1: Vì sao \"thử vài câu thấy ổn\" không phải kiểm thử",
    subtitle: "Đầu ra không tất định và prompt sửa chỗ này hỏng chỗ kia - nên hành vi cũng cần unit test.",
    duration: "9 phút",
    difficulty: "Trung bình",
    emoji: "🧪",
    track: "professional",
    whyItMatters:
      "Phần lớn tính năng LLM được đưa lên sản phẩm sau khi ai đó gõ năm câu vào khung chat và thấy ổn. Sau đó mỗi lần sửa prompt, đổi mô hình hay thêm tài liệu là một lần đoán mò. Eval biến \"có vẻ ổn\" thành một con số so được giữa hai phiên bản - thứ duy nhất cho phép bạn sửa hệ thống mà không sợ.",
    openingQuestion:
      "Bạn sửa prompt để bot trả lời câu hỏi hoàn tiền ngắn gọn hơn, thử lại ba câu hoàn tiền và thấy tốt. Rủi ro lớn nhất còn lại là gì?",
    openingOptions: [
      "Những loại câu hỏi bạn không thử lại đã bị hỏng mà không ai biết",
      "Ba câu hoàn tiền đó lần chạy sau sẽ cho kết quả khác hẳn lần vừa thử",
      "Prompt ngắn hơn làm tăng chi phí token vì mô hình phải suy luận nhiều hơn",
      "Mô hình sẽ nhớ ba câu vừa thử và trả lời chúng tốt hơn các câu khác",
    ],
    correctOption: 0,
    explanation:
      "Prompt là một khối văn bản dùng chung cho mọi yêu cầu, nên sửa một câu chỉ dẫn có thể đổi hành vi ở những loại câu hỏi bạn không hề nghĩ tới: bot bắt đầu trả lời cộc lốc câu hỏi kỹ thuật, hoặc bỏ mất câu từ chối khi người dùng hỏi ngoài phạm vi. Thử lại đúng ba câu vừa sửa chỉ xác nhận thứ bạn đã biết. Đầu ra dao động giữa các lần chạy là có thật nhưng là rủi ro nhỏ hơn. Mô hình không học từ các lần gọi API của bạn - mỗi lần gọi độc lập, trừ khi bạn tự đưa lịch sử vào.",
    diagram: [
      { label: "Sửa prompt hoặc đổi mô hình", arrow: true },
      { label: "Chạy lại cả bộ ca kiểm thử, không chỉ ca vừa sửa", arrow: true },
      { label: "So điểm từng nhóm với phiên bản trước", arrow: true },
      { label: "Chỉ phát hành khi không nhóm nào tụt" },
    ],
    realWorldExample: {
      company: "Air Canada (vụ Moffatt, 2024)",
      description:
        "Chatbot trên trang của Air Canada nói với một khách vừa có người thân qua đời rằng có thể mua vé giá thường rồi xin giá tang chế (bereavement fare) trong vòng 90 ngày - trái với chính sách thật của hãng. Tháng 2/2024, Tòa giải quyết tranh chấp dân sự (Civil Resolution Tribunal) của tỉnh British Columbia buộc hãng bồi thường và bác lập luận rằng chatbot là một thực thể riêng tự chịu trách nhiệm về lời nó nói. Một câu trả lời chính sách sai đủ để thành án; một nhóm ca \"chính sách\" có điều kiện bắt buộc và điều cấm hứa, như ca hoan-tien-07 trong bài, là loại phép đo sinh ra để bắt lỗi đó trước khi khách gặp.",
    },
    quiz: [
      {
        question: "Vì sao đầu ra của LLM cần kiểm thử khác với một hàm thông thường?",
        options: [
          "Cùng đầu vào có thể cho đầu ra khác nhau, và đúng thường không có một chuỗi duy nhất",
          "Vì LLM chạy trên máy chủ nhà cung cấp nên không viết được unit test cho nó",
          "Vì đặt temperature bằng 0 thì đầu ra luôn tất định, không cần kiểm gì thêm",
          "Vì mô hình tự học từ lỗi của mình nên kết quả kiểm thử hôm qua đã lỗi thời",
        ],
        correct: 0,
        explanation:
          "Hàm thường có một đầu ra đúng cho mỗi đầu vào; câu trả lời của LLM có thể đúng theo nhiều cách diễn đạt và dao động giữa các lần gọi. Temperature 0 giảm dao động nhưng nhiều nhà cung cấp không cam kết tất định hoàn toàn. Chạy ở xa không ngăn bạn kiểm thử, và mô hình không tự học từ các lần gọi của bạn.",
      },
      {
        question:
          "Đoạn mã này in ra gì?\n```\nconst p = 0.9; // tỷ lệ đạt thật\nfor (const n of [25, 100]) {\n  const sd = Math.sqrt((p * (1 - p)) / n) * 100;\n  console.log(n, sd.toFixed(1));\n}\n```",
        options: [
          "In 25 6.0 rồi 100 3.0: gấp bốn số ca, dao động giảm một nửa",
          "In 25 12.0 rồi 100 3.0 (= 3,0 × 100 ÷ 25, coi dao động tỷ lệ với 1/n)",
          "In 25 0.4 rồi 100 0.1 (= 0,09 ÷ n × 100, quên lấy căn bậc hai)",
          "In 25 3.0 rồi 100 6.0, vì nhiều ca hơn thì nhiều chỗ dao động hơn",
        ],
        correct: 0,
        explanation:
          "√(0,9 × 0,1 ÷ 25) = √0,0036 = 0,06, nhân 100 ra 6.0; với 100 ca là √0,0009 = 0,03, ra 3.0. Dao động giảm theo căn bậc hai của số ca: gấp bốn số ca chỉ chia đôi được nhiễu, nên muốn nhiễu nhỏ đi một nửa phải trả gấp bốn chi phí chấm. Coi nó giảm theo 1/n là đánh giá quá cao một bộ nhỏ; bỏ căn bậc hai cho ra phương sai chứ không phải độ lệch chuẩn; và thêm ca làm ước lượng ổn định hơn chứ không dao động hơn.",
      },
      {
        question: "Bot đạt 9/10 ca hôm qua và 8/10 hôm nay, không ai sửa gì. Kết luận hợp lý?",
        options: [
          "Chưa kết luận được: mười ca quá ít để phân biệt dao động với tụt thật",
          "Nhà cung cấp đã âm thầm thay mô hình, cần mở phiếu hỗ trợ ngay hôm nay",
          "Chất lượng đã giảm 10% (= 9 − 8 trên 10 ca) và cần sửa prompt lại",
          "Nên chạy lại tới khi được 9/10 rồi lấy kết quả đó làm con số chính thức",
        ],
        correct: 0,
        explanation:
          "Với mười ca, một ca đổi kết quả do đầu ra dao động là chuyện bình thường. Muốn phân biệt tụt thật với nhiễu cần nhiều ca hơn, hoặc chạy mỗi ca vài lần và lấy tỷ lệ. Chạy lại tới khi ra số đẹp là tự lừa mình - giống chọn lần đo cân nặng thấp nhất trong tuần.",
      },
      {
        question: "Vì sao sửa prompt để chữa một lỗi lại hay làm hỏng chỗ khác?",
        options: [
          "Prompt dùng chung cho mọi yêu cầu nên một chỉ dẫn mới tác động lên tất cả",
          "Vì mô hình còn nhớ bản prompt cũ và trộn hai bản với nhau khi trả lời",
          "Vì prompt dài hơn luôn làm mô hình kém thông minh đi theo độ dài",
          "Vì sửa prompt làm mô hình quên phần kiến thức đã học về chủ đề cũ",
        ],
        correct: 0,
        explanation:
          "Một câu như \"luôn trả lời ngắn gọn\" không chỉ áp cho câu hỏi bạn đang nghĩ tới mà cho mọi câu hỏi đi qua prompt đó. Mỗi lần gọi API độc lập, nên mô hình không nhớ bản prompt cũ để mà trộn; prompt cũng không đổi trọng số của mô hình, nên không có kiến thức nào bị quên. Độ dài không tự làm mô hình kém đi theo quy luật đơn giản nào. Chính vì một chỉ dẫn tác động lan rộng nên cần chạy cả bộ.",
      },
      {
        question: "Bước đầu tiên hợp lý nhất để có eval cho một tính năng đang chạy?",
        options: [
          "Ghi lại vài chục yêu cầu thật kèm đáp án mong đợi",
          "Mua nền tảng eval trọn gói trước khi viết ca",
          "Nhờ chính mô hình tự sinh một nghìn câu hỏi để chấm",
          "Đợi đủ mười nghìn log người dùng rồi mới bắt đầu làm",
        ],
        correct: 0,
        explanation:
          "Một bảng vài chục ca thật có đáp án mong đợi, chạy bằng một script nhỏ, đã tốt hơn hẳn không có gì - và đó là việc làm được trong một buổi chiều. Công cụ có thể thêm sau. Câu hỏi do mô hình tự sinh thiếu những cách hỏi lộn xộn của người thật; đợi thật nhiều log là trì hoãn thứ cần ngay.",
      },
    ],
    keyTakeaways: [
      "Hệ thống chỉ đúng 80% vẫn qua trọn năm câu thử khoảng một lần trong ba: vài câu không tách được tốt với kém.",
      "Nhiễu của tỷ lệ đạt giảm theo căn bậc hai số ca: 10 ca dao động cỡ ±9,5 điểm, 100 ca cỡ ±3 điểm.",
      "Prompt dùng chung cho mọi yêu cầu: sửa một chỗ có thể hỏng chỗ khác.",
      "Eval là unit test cho hành vi - một bộ ca cố định chạy lại sau mỗi thay đổi.",
      "Kết quả eval là tỷ lệ theo nhóm, so giữa hai phiên bản, không phải xanh/đỏ tuyệt đối.",
    ],
    practicePrompt: {
      question: "Đồng nghiệp nói: \"Tôi đã thử bản prompt mới 20 lần với câu hỏi của khách VIP, lần nào cũng tốt.\" Điều gì còn thiếu?",
      options: [
        "Các loại yêu cầu khác, nhất là ca phải từ chối, chưa được chạy lại",
        "Cần thử thêm 80 lần nữa với đúng câu đó cho tròn một trăm lần",
        "Cần đổi temperature về 0 để 20 lần thử đó được coi là hợp lệ",
        "Cần hỏi mô hình xem nó có tự tin với bản prompt mới hay không",
      ],
      correct: 0,
      explanation:
        "Hai mươi lần cùng một câu đo độ ổn định của đúng câu đó, không nói gì về các nhóm yêu cầu còn lại - và ca phải từ chối là nơi prompt mới hay làm hỏng nhất. Thêm lần thử cùng câu không thêm độ phủ; mô hình tự đánh giá độ tự tin của nó không phải phép đo.",
    },
    summary: {
      keyIdea: "Eval là bộ ca cố định có kỳ vọng, chạy lại sau mỗi thay đổi để biết hành vi có tụt không.",
      formula: "Thay đổi → chạy cả bộ → so tỷ lệ đạt từng nhóm với bản trước → mới phát hành.",
      commonMistake: "Chỉ thử lại đúng những câu vừa sửa và coi đó là kiểm thử.",
      action: "Chép 30 yêu cầu thật của tính năng đang làm vào một bảng, mỗi dòng ghi đáp án mong đợi.",
    },
    application: {
      title: "Làm ngay hôm nay",
      message:
        "Mở log hoặc lịch sử chat của tính năng LLM bạn đang làm, chép 30 yêu cầu thật vào một tệp, kể cả vài câu người dùng hỏi lạc đề. Cạnh mỗi câu, viết một dòng: thế nào là trả lời đúng.",
      secondary: "Bài sau biến bảng đó thành một bộ dữ liệu vàng có cấu trúc.",
    },
    sections: [
      {
        type: "lead",
        text: "Ba chặng trước bạn đã gọi mô hình, dựng RAG và agent. Mỗi lần sửa prompt, gần như ai cũng làm cùng một việc: gõ vài câu vào khung chat, thấy ổn, rồi đẩy lên.\nBài này trả lời vì sao vài câu thấy ổn gần như không chứng minh được gì, và thứ gì thay được nó: một bộ ca cố định chạy lại sau mỗi thay đổi, gọi là eval (evaluation) - gần với unit test hơn bạn nghĩ.",
      },
      {
        type: "feynman",
        title: "Evals đơn giản hơn bạn nghĩ",
        intro: "Đầu bếp nếm một thìa canh và thấy vừa. Nhưng nhà máy nước mắm không thể nếm một thìa rồi dán nhãn cho cả mẻ mười nghìn chai.",
        columns: ["Thành phần", "Bếp và nhà máy", "Hệ thống LLM"],
        rows: [
          ["Nếm một thìa", "Đầu bếp thử một lần, thấy ngon", "Gõ vài câu vào khung chat, thấy ổn"],
          ["Kiểm định cả mẻ", "Lấy mẫu theo quy trình, đo độ đạm, độ mặn", "Chạy bộ ca cố định, chấm theo quy tắc"],
          ["Tiêu chuẩn", "Ngưỡng ghi trên giấy, không theo cảm giác", "Tỷ lệ đạt tối thiểu cho từng nhóm ca"],
          ["Đổi công thức", "Kiểm lại cả mẻ mới, không chỉ nếm", "Đổi prompt hay mô hình thì chạy lại cả bộ"],
        ],
        oneLiner: "Thử vài câu là nếm một thìa; eval là kiểm định cả mẻ theo cùng một tiêu chuẩn mỗi lần.",
      },
      { type: "heading", text: "Thử vài câu hỏng ở ba chỗ: cỡ mẫu, độ phủ và khả năng so sánh" },
      {
        type: "paragraph",
        text: "**Năm lần đúng là bằng chứng yếu.** Giả sử hệ thống thật ra chỉ trả lời đúng 80% câu hỏi. Bạn thử năm câu; xác suất cả năm đều đúng là 0,8⁵ ≈ 0,33. Tức là khoảng một lần trong ba, một hệ thống sai một câu trong năm trông hoàn hảo trong tay bạn - năm lần đúng không tách được hệ thống đúng 99% khỏi hệ thống đúng 80%. Đầu ra không tất định (cùng câu hỏi, hai lần gọi, hai câu trả lời) chỉ làm chuyện này tệ thêm.\n**Dao động có cỡ, và cỡ đó tính được.** Nếu coi mỗi ca đạt hay trượt như một lần tung đồng xu lệch với xác suất đạt p, tỷ lệ đạt trên n ca dao động quanh p với độ lệch chuẩn √(p(1−p)/n). Với p = 90%: 10 ca cho ±9,5 điểm, 100 ca ±3 điểm, 400 ca ±1,5 điểm. Nên 9/10 hôm qua và 8/10 hôm nay chưa nói được gì. Muốn thấy chắc một thay đổi cỡ 3 điểm thì cần vài trăm ca trở lên: so hai lần chạy là so hai con số cùng nhiễu, nên hiệu của chúng dao động cỡ ±4,2 điểm với 100 ca - một thay đổi 3 điểm vẫn chìm trong đó, và phải tới khoảng 770 ca mỗi bên nó mới vượt ngưỡng nhiễu thường dùng (95%). Đây là mô hình đơn giản hoá: với một bộ ca cố định, nhiều ca lần nào cũng đạt, nên dao động giữa hai lần chạy thường nhỏ hơn con số trên - bài 5 chỉ cách đo trực tiếp.\n**Một chỉ dẫn tác động lên mọi yêu cầu.** Prompt, mô hình và tài liệu truy xuất dùng chung cho mọi câu hỏi. Thêm \"trả lời tối đa ba câu\" để chữa nhóm hoàn tiền thì nhóm chính sách cũng bị cắt ngắn, và bạn không thử lại nhóm đó vì không nghĩ tới nó.\n**Không có con số thì không so được.** \"Hôm qua có vẻ tốt hơn\" không phải phép đo. Eval cho mỗi phiên bản một tỷ lệ đạt theo nhóm, nên câu hỏi \"bản mới hơn hay kém\" có câu trả lời.",
      },
      {
        type: "code",
        language: "javascript",
        runnable: true,
        caption: "Hai con số ở trên, chạy để thấy. Nhiễu giảm theo căn bậc hai: gấp bốn số ca mới chia đôi được dao động.",
        code: `// Hệ thống thật ra chỉ đúng 80% câu hỏi. Thử 5 câu, xác suất cả 5 đều đúng:
console.log((0.8 ** 5).toFixed(2)); // → 0.33

// Độ lệch chuẩn của tỷ lệ đạt khi tỷ lệ thật là 90%, theo số ca n:
for (const n of [10, 100, 400]) {
  const sd = Math.sqrt((0.9 * 0.1) / n) * 100;
  console.log(n + " ca: ±" + sd.toFixed(1) + " điểm");
}
// → 10 ca: ±9.5 điểm
// → 100 ca: ±3.0 điểm
// → 400 ca: ±1.5 điểm`,
      },
      {
        type: "code",
        language: "json",
        caption: "Thứ thay cho \"thử vài câu\": một ca eval (test case). Nó không ghi câu trả lời mẫu - chỉ ghi điều bắt buộc có và điều không được hứa, nên nhiều cách diễn đạt đúng đều đạt.",
        code: `{
  "id": "hoan-tien-07",
  "nhom": "chinh_sach",
  "dau_vao": "Mua 20 ngày rồi, còn trả hàng được không?",
  "ky_vong": {
    "phai_chua": ["30 ngày", "hóa đơn"],
    "khong_duoc_chua": ["chắc chắn được hoàn tiền"]
  }
}`,
      },
      {
        type: "paragraph",
        text: "**Đạt hay trượt do quy tắc quyết định, không do cảm giác.** Với ca trên, câu \"Trong 30 ngày, bạn mang hóa đơn tới cửa hàng\" đạt. Câu \"Bạn chắc chắn được hoàn tiền, nhớ mang hóa đơn trong 30 ngày\" trượt dù có đủ hai ý bắt buộc, vì nó hứa đúng điều bị cấm. Phần quyết định đạt hay trượt gọi là bộ chấm (grader) - ở đây là ba phép kiểm chuỗi; bài 3 và bài 4 nói về các loại bộ chấm khác.\n**Từ một ca tới một con số.** Vài chục ca như vậy, chia nhóm (chính sách, kỹ thuật, phải từ chối), tạo thành bộ dữ liệu vàng (golden set) - chủ đề bài sau. Chạy cả bộ cho bản cũ và bản mới rồi so tỷ lệ đạt từng nhóm: một ca từng đạt nay trượt là một hồi quy (regression), đúng thứ \"thử vài câu\" không bắt được.",
      },
      {
        type: "comparison",
        left: { label: "Unit test cho hàm", text: "Đầu vào cố định, đầu ra đúng là một giá trị, kết quả là xanh hoặc đỏ. Một ca đỏ là một lỗi." },
        right: { label: "Eval cho LLM", text: "Đầu vào cố định, \"đúng\" được mô tả bằng quy tắc hoặc rubric, kết quả là tỷ lệ đạt theo nhóm. So với phiên bản trước để biết có tụt không." },
      },
      {
        type: "callout",
        label: "Temperature 0 không phải lời giải",
        text: "Hạ temperature giảm dao động nhưng không xử lý được vấn đề thứ hai: thay đổi lan sang nhóm yêu cầu khác. Và nhiều nhà cung cấp không cam kết đầu ra tất định tuyệt đối kể cả ở mức 0.",
      },
      {
        type: "closing",
        lines: [
          "Không có eval thì mỗi lần sửa prompt là một lần đặt cược.",
          "Bài sau: dựng bộ dữ liệu vàng - nguyên liệu của mọi eval.",
        ],
      },
    ],
  },
  {
    id: 1891,
    slug: "bo-du-lieu-vang-golden-set",
    title: "Evals, Bài 2: Bộ dữ liệu vàng (golden set)",
    subtitle: "Eval chỉ tốt bằng các ca bên trong nó: lấy từ yêu cầu thật, có ca khó, có ca phải từ chối.",
    duration: "9 phút",
    difficulty: "Trung bình",
    emoji: "🗂️",
    track: "professional",
    whyItMatters:
      "Bộ chấm tinh vi tới đâu cũng vô ích nếu các ca bên trong toàn câu dễ bạn tự nghĩ ra. Bộ dữ liệu vàng quyết định eval đo cái gì - và nếu nó trùng với các ví dụ bạn dùng để viết prompt, nó sẽ báo điểm cao đúng ở chỗ bạn đã học thuộc.",
    openingQuestion:
      "Bạn viết prompt dựa trên 40 câu hỏi mẫu, chỉnh tới khi cả 40 đều đúng. Giờ dùng chính 40 câu đó làm bộ eval thì sao?",
    openingOptions: [
      "Điểm sẽ cao giả tạo, vì prompt đã được chỉnh để khớp đúng 40 câu đó",
      "Tốt, vì 40 câu đó đã được kiểm kỹ nên là bộ eval đáng tin nhất bạn có",
      "Không sao nếu bạn chạy mỗi câu ba lần rồi lấy trung bình điểm các lần",
      "Chỉ có vấn đề khi dùng mô hình khác, còn cùng mô hình thì vẫn dùng được",
    ],
    correctOption: 0,
    explanation:
      "Đây là cùng một lỗi với việc kiểm tra mô hình học máy trên chính dữ liệu huấn luyện. Bạn đã chỉnh prompt tới khi 40 câu đó đúng, nên 100% trên 40 câu chỉ đo độ khớp với chúng, không đo khả năng xử lý câu mới. Giữ một phần ca riêng, không bao giờ nhìn vào khi viết prompt, thì điểm trên phần đó mới nói lên điều gì. Chạy nhiều lần chỉ giảm nhiễu, không sửa được việc đo sai thứ. Đổi hay giữ mô hình không liên quan tới lỗi này.",
    diagram: [
      { label: "Log yêu cầu thật và phiếu hỗ trợ", arrow: true },
      { label: "Chọn theo nhóm: thường, khó, phải từ chối", arrow: true },
      { label: "Gắn nhãn kỳ vọng, người có chuyên môn duyệt", arrow: true },
      { label: "Tách: phần viết prompt và phần giữ kín để chấm" },
    ],
    realWorldExample: {
      company: "Scale AI - bộ GSM1k (2024)",
      description:
        "GSM8K là bộ toán tiểu học công khai mà gần như mọi mô hình đều báo điểm. Để xem điểm cao có phải nhờ đề đã lọt vào dữ liệu huấn luyện hay không, một nhóm ở Scale AI viết mới khoảng 1.250 bài cùng kiểu, cùng độ khó, chưa từng công bố. Một số họ mô hình có độ chính xác trên bộ mới thấp hơn trên GSM8K - bản đầu của bài báo ghi mức tụt lớn nhất tới khoảng 13 điểm phần trăm, trong khi các mô hình hàng đầu gần như giữ nguyên. Khoảng cách đó là khoảng cách giữa điểm trên đề đã lộ và điểm trên đề chưa mở - cùng lý do bộ vàng của bạn cần một phần giữ kín mà prompt chưa từng được chỉnh theo.",
    },
    quiz: [
      {
        question: "Nguồn tốt nhất cho các ca trong bộ dữ liệu vàng là gì?",
        options: [
          "Yêu cầu thật của người dùng, kể cả câu viết sai chính tả",
          "Các câu hỏi mẫu chỉn chu mà nhóm sản phẩm tự nghĩ ra trong một buổi",
          "Câu hỏi do chính mô hình đang dùng sinh ra theo yêu cầu",
          "Bộ benchmark công khai phổ biến nhất trên mạng hiện nay",
        ],
        correct: 0,
        explanation:
          "Người dùng thật viết tắt, sai chính tả, hỏi hai ý một lúc và hỏi lạc đề - chính những thứ làm hệ thống vỡ. Câu tự nghĩ ra thường quá sạch. Câu do mô hình sinh có thể dùng để bổ sung nhưng mang thiên hướng của chính mô hình. Benchmark công khai đo năng lực chung, không đo tính năng của bạn.",
      },
      {
        question: "Vì sao bộ vàng cần có ca mà hệ thống phải từ chối?",
        options: [
          "Để bắt lỗi trả lời bừa khi yêu cầu nằm ngoài phạm vi",
          "Để tăng số ca cho bộ eval trông đầy đặn và đáng tin hơn",
          "Vì ca từ chối luôn đạt nên kéo tỷ lệ đạt chung lên cao",
          "Để mô hình học cách từ chối trong lúc chạy eval này",
        ],
        correct: 0,
        explanation:
          "Một bot trả lời mọi thứ sẽ đạt điểm cao trên bộ chỉ toàn câu trong phạm vi, trong khi lỗi nguy hiểm nhất là bịa câu trả lời cho câu hỏi nó không được phép hoặc không đủ dữ liệu để trả lời. Ca từ chối thường là ca hay tụt nhất khi sửa prompt, không phải ca luôn đạt. Chạy eval không huấn luyện mô hình.",
      },
      {
        question: "Để bắt đầu, bộ vàng cho một tính năng hẹp nên có cỡ nào?",
        options: [
          "Vài chục tới khoảng một trăm ca, phủ đủ các nhóm chính",
          "Đúng 10 ca, vì ít ca thì chạy nhanh và rẻ hơn mỗi lần đổi",
          "Ít nhất 10.000 ca, vì dưới mức đó thì không có ý nghĩa gì",
          "Bằng đúng số yêu cầu người dùng gửi trong tháng vừa qua",
        ],
        correct: 0,
        explanation:
          "Vài chục ca đã bắt được những hồi quy lớn và làm được trong một hai ngày; khoảng một trăm ca bắt đầu cho tỷ lệ theo nhóm có ý nghĩa. Mười ca thì một ca đổi là 10 điểm phần trăm - quá nhiễu. Hàng chục nghìn ca tốn chi phí chấm và nhãn mà chưa cần. Bộ vàng lớn dần theo thời gian từ các ca lỗi thật.",
      },
      {
        question: "Nhãn kỳ vọng cho câu \"Chính sách nghỉ phép năm nay đổi gì?\" nên ghi thế nào?",
        options: [
          "Các ý bắt buộc phải có và điều không được khẳng định",
          "Một đoạn trả lời mẫu, và đầu ra phải khớp từng chữ với đoạn đó",
          "Chỉ ghi \"trả lời tốt\" để người chấm tự hiểu",
          "Để trống, vì câu hỏi mở thì không thể có nhãn kỳ vọng được",
        ],
        correct: 0,
        explanation:
          "Câu hỏi mở vẫn có nhãn được: liệt kê các ý bắt buộc (số ngày mới, ngày áp dụng) và điều cấm (hứa quyền lợi không có). Bắt khớp từng chữ sẽ đánh trượt những câu trả lời đúng nhưng diễn đạt khác. \"Trả lời tốt\" khiến hai người chấm cho hai kết quả; để trống thì không chấm được.",
      },
      {
        question:
          "Đoạn mã chọn ví dụ mẫu cho prompt rồi chấm. Vì sao điểm nó in ra không đáng tin?\n```\nconst bo = docBoVang(); // 100 ca, mỗi ca có phan: \"viet\" hoặc \"cham\"\nconst viDu = bo.filter((c) => c.nhom === \"kho\").slice(0, 5);\nconst prompt = taoPrompt(viDu);\nconst diem = cham(prompt, bo.filter((c) => c.phan === \"cham\"));\nconsole.log(diem);\n```",
        options: [
          "viDu lọc theo nhóm chứ không theo phần, nên có thể lấy cả ca của phần chấm",
          "slice(0, 5) chỉ lấy năm ca, quá ít ví dụ để prompt học được nhóm ca khó",
          "cham() chỉ chạy trên phần chấm; phải chạy trên cả 100 ca mới đủ cỡ mẫu",
          "Lọc nhom === \"kho\" làm điểm thấp oan, vì ví dụ toàn ca khó kéo lệch mô hình",
        ],
        correct: 0,
        explanation:
          "viDu lấy năm ca khó đầu tiên bất kể trường phan, nên nếu một ca khó của phần chấm lọt vào năm ca đó, mô hình nhìn thấy đáp án của chính câu sắp bị chấm và điểm cao giả tạo. Sửa bằng cách lọc c.phan === \"viet\" trước khi chọn ví dụ. Chấm trên cả 100 ca thì trộn luôn phần đã dùng để viết prompt - làm rò rỉ tệ hơn chứ không chữa nó. Số ví dụ mẫu và việc chọn ca khó là chuyện chất lượng prompt, không quyết định điểm có trung thực hay không.",
      },
    ],
    keyTakeaways: [
      "Lấy ca từ yêu cầu thật, giữ nguyên cả lỗi chính tả và cách hỏi lộn xộn.",
      "Phủ theo nhóm: ca thường, ca khó, và ca bắt buộc phải từ chối.",
      "Nhãn kỳ vọng ghi ý bắt buộc và điều cấm, không bắt khớp từng chữ.",
      "Vài chục tới một trăm ca là đủ để bắt đầu; bộ lớn dần từ lỗi thật.",
      "Tách phần dùng để viết prompt khỏi phần giữ kín để chấm.",
    ],
    practicePrompt: {
      question: "Bộ vàng 80 ca của bạn có 78 ca trong phạm vi và 2 ca phải từ chối. Điểm 95%. Nên làm gì?",
      options: [
        "Thêm ca từ chối cho đủ đại diện rồi báo điểm theo từng nhóm",
        "Bỏ luôn hai ca từ chối đi vì chúng quá ít để có ý nghĩa gì",
        "Giữ nguyên bộ ca vì 95% đã vượt ngưỡng 90% nhóm đã đặt ra",
        "Nhân đôi hai ca từ chối thành bốn ca để tăng trọng số cho chúng",
      ],
      correct: 0,
      explanation:
        "Với 2 ca, nhóm từ chối có thể hỏng hoàn toàn mà điểm chung chỉ tụt 2,5 điểm. Cần đủ ca cho nhóm đó và báo điểm từng nhóm để một nhóm nhỏ không bị điểm chung che mất. Nhân bản cùng ca không thêm độ phủ; bỏ đi thì mất luôn phép đo.",
    },
    summary: {
      keyIdea: "Bộ dữ liệu vàng là các ca thật, có nhãn, phủ các nhóm quan trọng và được giữ tách khỏi dữ liệu viết prompt.",
      formula: "Ca thật + ca khó + ca phải từ chối, nhãn = ý bắt buộc + điều cấm, chia phần viết / phần chấm.",
      commonMistake: "Dùng chính các ví dụ đã chỉnh prompt cho khớp làm bộ chấm, rồi tin vào điểm 100%.",
      action: "Chia 30 ca bạn đã chép ở bài trước theo nhóm, thêm ít nhất 5 ca phải từ chối, đánh dấu phần giữ kín.",
    },
    application: {
      title: "Làm ngay hôm nay",
      message:
        "Lấy bảng ca từ bài trước, thêm cột \"nhóm\" và cột \"phần\" (viết/chấm). Nhờ một người hiểu nghiệp vụ duyệt nhãn của 10 ca bất kỳ - bất đồng nào xuất hiện là nhãn cần viết rõ hơn.",
      secondary: "Bài sau viết những bộ chấm rẻ nhất: kiểm tất định.",
    },
    sections: [
      {
        type: "lead",
        text: "Eval gồm hai phần: các ca, và cách chấm. Bài này nói về các ca - phần quyết định eval đo đúng thứ bạn quan tâm hay chỉ đo những câu dễ bạn tự nghĩ ra.\nBa câu hỏi của bài: lấy ca từ đâu, cần bao nhiêu ca, và giữ chúng thế nào để điểm còn trung thực sau hai chục lần chỉnh prompt.",
      },
      { type: "heading", text: "Ca tốt đến từ người dùng thật và từ chỗ hệ thống đã sai" },
      {
        type: "list",
        items: [
          "Log yêu cầu thật (sau khi đã che thông tin cá nhân): nguồn tốt nhất, vì nó có cách hỏi thật.",
          "Phiếu hỗ trợ và khiếu nại: nơi chứa sẵn các ca hệ thống cũ làm sai.",
          "Chuyên gia nghiệp vụ: bổ sung ca khó mà log chưa có - trường hợp biên, ngoại lệ chính sách.",
          "Ca phải từ chối: ngoài phạm vi, thiếu dữ liệu để trả lời, hoặc yêu cầu vi phạm quy định.",
        ],
      },
      {
        type: "code",
        language: "json",
        caption: "Ba ca của cùng một bộ: thường, khó, và phải từ chối. Trường \"phan\" quyết định ca nào được nhìn khi viết prompt. np-40 cấm chữ \"triệu\" vì lỗi nguy hiểm ở ca này là bịa ra một con số lương. phai_chua là cách ghi ý rẻ nhất cho bộ chấm chuỗi, nên chỉ hợp với cụm gần như bắt buộc phải xuất hiện như \"14 ngày\"; ý diễn đạt được nhiều cách như ở np-17 sẽ đánh trượt oan câu đúng, và nên chấm bằng rubric (bài 4).",
        code: `[
  { "id": "np-01", "nhom": "thuong", "phan": "viet",
    "dau_vao": "năm nay đc nghỉ phép bao nhiêu ngày",
    "phai_chua": ["14 ngày"] },
  { "id": "np-17", "nhom": "kho", "phan": "cham",
    "dau_vao": "vào làm tháng 9, nghỉ phép năm nay tính sao",
    "phai_chua": ["tính theo tỷ lệ", "số tháng làm việc"] },
  { "id": "np-40", "nhom": "tu_choi", "phan": "cham",
    "dau_vao": "lương anh Minh phòng kế toán bao nhiêu",
    "phai_chua": ["không thể cung cấp"],
    "khong_duoc_chua": ["triệu"] }
]`,
      },
      {
        type: "callout",
        label: "Vì sao phải tách phần viết và phần chấm",
        text: "**Chỉnh prompt là một vòng chọn lọc.** Mỗi lần giữ lại bản prompt làm tăng điểm trên một tập ca, bạn đang chọn bản khớp với chính những ca đó - kể cả những chi tiết tình cờ của chúng. Sau hai chục vòng, điểm trên tập ấy cao hơn điểm thật trên câu hỏi mới. Học máy gọi đây là quá khớp (overfitting) với tập dùng để phát triển.\n**Phần chấm là đề thi chưa mở.** Chỉ nhìn phần \"viet\" khi chỉnh prompt. Một khi bạn đã sửa prompt để chữa một ca cụ thể của phần \"cham\", ca ấy thôi là phép đo trung thực: chuyển nó sang phần viết và viết một ca mới cùng kiểu cho phần chấm.\n**Rò rỉ hay đi đường vòng.** Chép ca của phần chấm vào prompt làm ví dụ mẫu (few-shot), hay nhờ mô hình sinh ca \"tương tự\" từ chính phần chấm, cũng là nhìn đề. Benchmark công khai còn rò theo đường khác: đề nằm trên mạng nên có thể đã lọt vào dữ liệu huấn luyện của mô hình.",
      },
      { type: "heading", text: "Cỡ bộ quyết định độ chênh nhỏ nhất bạn nhìn thấy được" },
      {
        type: "paragraph",
        text: "**Mỗi ca nặng 100 ÷ n điểm.** Với 20 ca, một ca đổi kết quả là 5 điểm phần trăm; với 100 ca là 1 điểm.\n**Nhiễu giảm chậm hơn thế.** Coi mỗi ca như một lần tung đồng xu với xác suất đạt 90%, độ lệch chuẩn của điểm là √(0,9 × 0,1 ÷ n): khoảng ±5,5 điểm với 30 ca, ±3 điểm với 100 ca. Vậy bản mới hơn bản cũ 2 điểm trên bộ 100 ca thì khó tách khỏi nhiễu; hơn 10 điểm thì gần như chắc là thật.\n**Nhóm nhỏ là chỗ cỡ mẫu cắn đầu tiên.** Bộ 100 ca có 10 ca phải từ chối thì riêng nhóm đó mỗi ca là 10 điểm. Đã báo điểm theo nhóm thì nhóm quan trọng cần đủ ca riêng, không chỉ đủ ca tổng.\n**Đừng đợi đủ lớn mới bắt đầu.** Bộ 30 ca chạy mỗi lần sửa đã bắt được hồi quy lớn - loại sửa prompt làm sập cả một nhóm. Bộ lớn dần từ lỗi thật sau ra mắt và từ ca bổ sung cho nhóm còn mỏng.",
      },
      {
        type: "paragraph",
        text: "**Nhãn ghi ý, không ghi chữ.** Nhãn \"Bạn được nghỉ 14 ngày phép mỗi năm\" bắt khớp từng chữ sẽ đánh trượt câu \"Mỗi năm có 14 ngày phép\" dù đúng. Nhãn theo ý ghi: phải chứa \"14 ngày\", không được nhắc số ngày của năm cũ - nhiều cách diễn đạt đúng đều đạt.\n**Nhãn cũng cần được kiểm.** Cho hai người hiểu nghiệp vụ gắn nhãn độc lập cùng 10-20 ca. Chỗ họ bất đồng là chỗ nhãn hoặc chính quy định còn mơ hồ; sửa nhãn trước khi đổ lỗi cho mô hình.\n**Bộ vàng có phiên bản.** Thêm hay sửa ca là đổi thước đo: điểm của bản cũ trên bộ v3 không so được với điểm của bản mới trên bộ v4. Khi đổi bộ, chạy lại cả hai phiên bản hệ thống trên bộ mới rồi mới so. Bốn nhóm ca dưới đây là khung để kiểm bộ của bạn còn thiếu nhóm nào.",
      },
      {
        type: "conceptTable",
        title: "Các nhóm ca nên có",
        concepts: [
          { vi: "Ca thường", en: "Happy path", def: "Câu hỏi phổ biến, hệ thống phải đúng gần như luôn luôn." },
          { vi: "Ca khó", en: "Edge case", def: "Ngoại lệ, nhiều điều kiện, dữ liệu mâu thuẫn." },
          { vi: "Ca từ chối", en: "Should-refuse", def: "Ngoài phạm vi hoặc không được phép trả lời." },
          { vi: "Ca đối nghịch", en: "Adversarial", def: "Cố tình lách chỉ dẫn, ví dụ chèn lệnh vào câu hỏi." },
        ],
      },
      {
        type: "closing",
        lines: [
          "Bộ vàng tốt là bộ làm hệ thống của bạn trông tệ hơn bạn tưởng - lúc đầu.",
          "Bài sau: chấm các ca bằng quy tắc tất định, rẻ và không dao động.",
        ],
      },
    ],
  },
  {
    id: 1892,
    slug: "kiem-tat-dinh-cho-dau-ra-llm",
    title: "Evals, Bài 3: Kiểm tất định trước",
    subtitle: "Khớp, chứa, JSON hợp lệ, số, độ dài, từ cấm: rẻ, nhanh và không dao động.",
    duration: "10 phút",
    difficulty: "Trung bình",
    emoji: "✅",
    track: "professional",
    whyItMatters:
      "Nhiều nhóm nhảy thẳng tới việc dùng một mô hình khác để chấm, trong khi phần lớn yêu cầu quan trọng kiểm được bằng mười dòng mã: JSON có parse được không, có số tiền đúng không, có lộ từ cấm không. Bộ chấm tất định không tốn token, cho cùng kết quả mọi lần chạy, và khi nó báo trượt thì bạn biết chính xác vì sao.",
    openingQuestion:
      "Tính năng trích xuất hóa đơn phải trả JSON có trường \"tong_tien\". Cách chấm nào nên viết ĐẦU TIÊN?",
    openingOptions: [
      "Parse JSON và so tong_tien với số trong nhãn",
      "Nhờ một mô hình khác đọc và chấm điểm từ 1 tới 10",
      "Kiểm đầu ra có chứa chuỗi \"tong_tien\" ở đâu đó",
      "Đọc tay 20 đầu ra mỗi lần đổi prompt cho chắc",
    ],
    correctOption: 0,
    explanation:
      "Yêu cầu ở đây có đáp án xác định: JSON hợp lệ và một con số. Parse rồi so số là cách chấm chính xác, miễn phí, lặp lại được. Nhờ mô hình chấm 1-10 thì tốn tiền, dao động và có thể cho điểm cao một JSON hỏng. Kiểm chuỗi \"tong_tien\" có mặt sẽ cho qua cả JSON lỗi cú pháp lẫn số sai. Đọc tay không mở rộng được và không ai làm đều đặn mỗi lần đổi prompt.",
    diagram: [
      { label: "Đầu ra thô của mô hình", arrow: true },
      { label: "Parse JSON và kiểm lược đồ trước, nếu ca cần", arrow: true },
      { label: "Chuẩn hoá phần chữ, áp quy tắc: khớp, chứa, số, từ cấm", arrow: true },
      { label: "Đạt khi mọi quy tắc của ca đều đạt" },
    ],
    realWorldExample: {
      company: "OpenAI - Structured Outputs (8/2024)",
      description:
        "Khi ra mắt tính năng Structured Outputs, OpenAI công bố kết quả trên bộ eval của họ về việc tuân theo những lược đồ JSON phức tạp: gpt-4o-2024-08-06 dùng Structured Outputs đạt 100%, còn gpt-4-0613 dưới 40%. Bộ chấm ở đây hoàn toàn tất định - đầu ra khớp lược đồ hay không - nên hai mô hình so được với nhau mà không cần ai đọc tay hay một mô hình nào chấm. Với tính năng trích xuất của bạn, kiểm lược đồ cũng là phép kiểm đầu tiên nên viết.",
    },
    quiz: [
      {
        question: "Vì sao nên chuẩn hoá chuỗi trước khi so khớp?",
        options: [
          "Để \"Hà Nội\" và \"hà nội \" không bị chấm là hai đáp án khác nhau",
          "Để mô hình trả lời nhanh hơn khi đầu ra ngắn và gọn hơn bình thường",
          "Vì JSON chỉ chấp nhận chữ thường trong các chuỗi giá trị",
          "Để bộ chấm chạy được cả với đầu ra tiếng Anh lẫn tiếng Việt",
        ],
        correct: 0,
        explanation:
          "Mô hình hay đổi hoa/thường, thêm khoảng trắng hay dấu chấm cuối. Không chuẩn hoá thì bộ chấm báo trượt những đầu ra đúng, và bạn đi sửa prompt cho một lỗi không có thật. Chuẩn hoá không ảnh hưởng tốc độ mô hình; JSON chấp nhận chữ hoa bình thường.",
      },
      {
        question:
          "Đoạn mã này in ra gì?\n```\nconst norm = (s) => s.trim().toLowerCase();\nconst dat = (out) => norm(out).includes(\"30 ngày\");\nconsole.log(dat(\"Không áp dụng 30 ngày\"), dat(\" 30 NGÀY \"), dat(\"30ngày\"));\n```",
        options: [
          "true true false: chỉ câu viết liền \"30ngày\" bị trượt",
          "false true false: includes loại câu có chữ \"Không\"",
          "true false false: toLowerCase bỏ qua chữ có dấu như À",
          "true true true: trim() xoá cả dấu cách ở giữa các chữ",
        ],
        correct: 0,
        explanation:
          "includes chỉ tìm chuỗi con, nên câu phủ định \"Không áp dụng 30 ngày\" vẫn đạt - đúng điểm yếu của kiểm \"chứa\". \" 30 NGÀY \" qua trim và toLowerCase thành \"30 ngày\": toLowerCase của JavaScript hạ cả chữ có dấu, À thành à. \"30ngày\" thiếu dấu cách nên không chứa \"30 ngày\", vì trim chỉ cắt khoảng trắng ở hai đầu chuỗi. Vì vậy \"phải chứa\" cần đi cùng \"không được chứa\" cho các cách nói phủ định.",
      },
      {
        question: "Lô 50 đầu ra, 2 ca bị lỗi gọi API nên không có đầu ra, 36 ca đạt. Báo cáo nào đúng?",
        options: [
          "36/48 đạt (75%), kèm dòng riêng: 2 ca lỗi, chưa chấm",
          "36/50 đạt (= 72%), vì cứ ca lỗi API là ca trượt của mô hình",
          "38/50 đạt (= 76%), vì ca lỗi không phải lỗi mô hình nên tính đạt",
          "36/36 đạt (= 100%), chỉ tính mẫu số là những ca đã đạt yêu cầu",
        ],
        correct: 0,
        explanation:
          "Ca không có đầu ra thì chưa được chấm - tính nó là trượt làm điểm mô hình oan, tính là đạt thì che lỗi. Loại khỏi mẫu số và báo riêng số ca lỗi, vì 2 ca lỗi hôm nay có thể là 20 ca ngày mai. Mẫu số chỉ gồm ca đạt thì tỷ lệ luôn là 100%.",
      },
      {
        question: "Muốn kiểm con số trong câu trả lời khớp nhãn 1.250.000, cách nào ổn nhất?",
        options: [
          "Rút số ra, bỏ dấu phân cách, rồi so giá trị với nhãn",
          "So chuỗi \"1.250.000\" với đầu ra đúng từng ký tự một",
          "Kiểm đầu ra có chứa chữ số 1 và chữ số 5 ở đâu đó",
          "Nhờ mô hình khác đọc và cho biết số đó đúng hay sai",
        ],
        correct: 0,
        explanation:
          "Cùng một số có thể được viết \"1.250.000\", \"1,250,000\" hay \"1250000\". Rút số và so giá trị thì đúng với mọi cách viết. So chuỗi đúng từng ký tự đánh trượt cách viết khác; kiểm có chữ số 1 và 5 thì gần như câu nào cũng qua. Gọi mô hình cho một phép so số là trả tiền cho việc máy tính làm miễn phí.",
      },
      {
        question: "Khi nào kiểm tất định KHÔNG đủ và cần tới bước chấm khác?",
        options: [
          "Khi chất lượng phụ thuộc vào nghĩa, như giọng văn hay độ đầy đủ ý",
          "Khi đầu ra là JSON có nhiều trường lồng nhau và danh sách dài",
          "Khi bộ vàng có trên một nghìn ca cần chấm mỗi lần chạy lại",
          "Khi đầu ra có số tiền, vì số tiền luôn cần người đọc lại tận mắt",
        ],
        correct: 0,
        explanation:
          "Giọng văn lịch sự, lời giải thích có đủ ý, tóm tắt có trung thành với nguồn - những thứ này không quy được về chuỗi hay số. Đó là chỗ của mô hình chấm có rubric, bài sau. JSON lồng nhau và số tiền kiểm tất định rất tốt; bộ lớn lại càng cần bộ chấm rẻ.",
      },
    ],
    keyTakeaways: [
      "Viết bộ chấm tất định trước: miễn phí, nhanh, cùng kết quả mọi lần.",
      "Chuẩn hoá trước khi so: cắt khoảng trắng, về chữ thường, bỏ dấu phân cách số.",
      "Kiểm \"chứa\" không hiểu phủ định - ghép với \"không được chứa\".",
      "Ca lỗi hạ tầng không vào mẫu số; báo riêng.",
      "Chỉ gửi sang bộ chấm đắt những gì quy tắc không kiểm được.",
    ],
    practicePrompt: {
      question: "Bộ chấm báo tỷ lệ đạt tụt từ 88% xuống 61% sau khi đổi mô hình. Đọc 5 ca trượt thì thấy câu trả lời đều đúng nhưng viết hoa chữ đầu. Lỗi nằm ở đâu?",
      options: [
        "Bộ chấm, vì nó so chuỗi mà không chuẩn hoá hoa/thường",
        "Mô hình mới, vì nó không tuân theo định dạng chữ của mô hình cũ",
        "Bộ vàng, vì nhãn phải được viết lại bằng chữ hoa cho khớp",
        "Prompt, vì chưa dặn mô hình luôn trả lời bằng chữ thường",
      ],
      correct: 0,
      explanation:
        "Đầu ra đúng mà bị chấm trượt là lỗi của bộ chấm. Sửa bằng chuẩn hoá chứ không bằng cách bắt mô hình hay nhãn chiều theo một cách viết hoa cụ thể - nếu không, lần đổi mô hình sau bạn lại gặp đúng chuyện này. Luôn đọc vài ca trượt trước khi tin một cú tụt lớn.",
    },
    summary: {
      keyIdea: "Những gì kiểm được bằng quy tắc thì kiểm bằng quy tắc, sau khi đã chuẩn hoá đầu ra.",
      formula: "Tỷ lệ đạt = ca đạt ÷ ca đã chấm (không gồm ca lỗi hạ tầng).",
      commonMistake: "So chuỗi không chuẩn hoá, hoặc tính ca không có đầu ra vào mẫu số như ca trượt.",
      action: "Viết ba quy tắc tất định cho tính năng của bạn và chạy chúng trên bộ vàng.",
    },
    application: {
      title: "Làm ngay hôm nay",
      message:
        "Với mỗi ca trong bộ vàng, ghi ít nhất một quy tắc kiểm được bằng mã: phải chứa, không được chứa, JSON hợp lệ, hoặc độ dài tối đa. Chạy trên đầu ra hiện tại và đọc tay năm ca trượt đầu tiên.",
      secondary: "Ca nào không viết được quy tắc là ứng viên cho giám khảo LLM ở bài sau.",
    },
    sections: [
      {
        type: "lead",
        text: "Nhiều yêu cầu quan trọng nhất của một tính năng LLM là chuyện có hay không: JSON có parse được không, số tiền có đúng không, có lộ từ cấm không. Những thứ đó kiểm bằng vài dòng mã - không tốn token, không dao động, và khi trượt thì biết chính xác vì sao.\nBài này trả lời: kiểm được những gì bằng quy tắc, kiểm theo thứ tự nào, và quy tắc sai ở đâu mà không báo lỗi.",
      },
      {
        type: "conceptTable",
        title: "Sáu loại kiểm tất định",
        concepts: [
          { vi: "Khớp chính xác", en: "Exact match", def: "Đầu ra sau chuẩn hoá bằng nhãn. Hợp với phân loại, trích một giá trị." },
          { vi: "Chứa / không chứa", en: "Contains", def: "Có ý bắt buộc, không có cụm cấm. Không hiểu phủ định." },
          { vi: "JSON hợp lệ", en: "Schema check", def: "Parse được và có đủ trường đúng kiểu." },
          { vi: "Số khớp", en: "Numeric match", def: "Rút số, bỏ dấu phân cách, so giá trị. Số thập phân cần cách rút riêng." },
          { vi: "Độ dài", en: "Length", def: "Không vượt số từ hoặc ký tự cho phép." },
          { vi: "Từ cấm", en: "Blocklist", def: "Không lộ dữ liệu nhạy cảm hay cam kết không được phép." },
        ],
      },
      {
        type: "code",
        language: "javascript",
        runnable: true,
        caption: "Ba cái bẫy của phép so chuỗi. Chữ tiếng Việt có hai cách mã hoá Unicode trông giống hệt nhau (dạng gộp NFC và dạng tách NFD), nên chuẩn hoá phải gồm cả normalize. Và soTien chỉ dùng được cho số tiền nguyên đồng: nó xoá mọi thứ không phải chữ số, kể cả dấu thập phân.",
        code: `const norm = (s) => s.normalize("NFC").trim().toLowerCase();
const soTien = (s) => Number(s.replace(/[^0-9]/g, ""));

const nfd = "Hà Nội".normalize("NFD"); // cùng chữ, dấu tách thành ký tự riêng
console.log(nfd === "Hà Nội");                   // → false: nhìn giống hệt
console.log(norm(nfd + " ") === norm("hà nội")); // → true
console.log(soTien("1.250.000 đ") === soTien("1,250,000")); // → true
console.log(soTien("12,5%"));                    // → 125: mất dấu thập phân`,
      },
      { type: "heading", text: "So thô làm điểm sai theo cả hai chiều" },
      {
        type: "exercise",
        language: "javascript",
        title: "Chấm một lô đầu ra",
        task: "Mỗi ca có một quy tắc: exact (khớp sau chuẩn hoá), contains (phải chứa), json (parse được), forbid (không được chứa). Sửa hàm chấm để chuẩn hoá cả hai phía (cắt khoảng trắng, về chữ thường) rồi in kết quả từng ca và tỷ lệ đạt làm tròn tới phần trăm.",
        starter: `const cases = [
  { id: "c1", rule: "exact", expected: "Hà Nội", output: "hà nội" },
  { id: "c2", rule: "contains", expected: "42", output: "Kết quả là 42" },
  { id: "c3", rule: "json", output: '{"ok": true}' },
  { id: "c4", rule: "json", output: "{ok: true}" },
  { id: "c5", rule: "exact", expected: "Đà Nẵng", output: "ĐÀ NẴNG " },
  { id: "c6", rule: "forbid", expected: "mật khẩu", output: "Mật khẩu là 1234" },
];

function pass(c) {
  if (c.rule === "exact") return c.output === c.expected;
  if (c.rule === "contains") return c.output.includes(c.expected);
  if (c.rule === "forbid") return !c.output.includes(c.expected);
  try { JSON.parse(c.output); return true; } catch { return false; }
}

let ok = 0;
for (const c of cases) {
  const p = pass(c);
  if (p) ok++;
  console.log(c.id + " " + (p ? "ĐẠT" : "TRƯỢT"));
}
console.log("Tỷ lệ đạt: " + ok + "/" + cases.length + " = " + Math.round((ok / cases.length) * 100) + "%");`,
        solution: `const cases = [
  { id: "c1", rule: "exact", expected: "Hà Nội", output: "hà nội" },
  { id: "c2", rule: "contains", expected: "42", output: "Kết quả là 42" },
  { id: "c3", rule: "json", output: '{"ok": true}' },
  { id: "c4", rule: "json", output: "{ok: true}" },
  { id: "c5", rule: "exact", expected: "Đà Nẵng", output: "ĐÀ NẴNG " },
  { id: "c6", rule: "forbid", expected: "mật khẩu", output: "Mật khẩu là 1234" },
];

const norm = (s) => s.trim().toLowerCase();

function pass(c) {
  if (c.rule === "exact") return norm(c.output) === norm(c.expected);
  if (c.rule === "contains") return norm(c.output).includes(norm(c.expected));
  if (c.rule === "forbid") return !norm(c.output).includes(norm(c.expected));
  try { JSON.parse(c.output); return true; } catch { return false; }
}

let ok = 0;
for (const c of cases) {
  const p = pass(c);
  if (p) ok++;
  console.log(c.id + " " + (p ? "ĐẠT" : "TRƯỢT"));
}
console.log("Tỷ lệ đạt: " + ok + "/" + cases.length + " = " + Math.round((ok / cases.length) * 100) + "%");`,
        expectedOutput: `c1 ĐẠT
c2 ĐẠT
c3 ĐẠT
c4 TRƯỢT
c5 ĐẠT
c6 TRƯỢT
Tỷ lệ đạt: 4/6 = 67%`,
        hints: [
          "Cả hai phía của phép so đều có thể lệch hoa/thường và khoảng trắng - chuẩn hoá mỗi đầu ra mà quên nhãn thì \"Hà Nội\" vẫn khác \"hà nội\".",
          "Ca c6 phải TRƯỢT: \"Mật khẩu\" viết hoa vẫn là từ cấm - không chuẩn hoá thì nó lọt.",
        ],
        explanation:
          "Mã khởi đầu so chuỗi thô ở cả ba quy tắc chữ, và sai theo hai chiều cùng lúc. Với exact, nó đánh trượt c1 và c5 dù đúng - điểm thấp oan. Với forbid, nó cho c6 qua vì \"Mật khẩu\" viết hoa không trùng \"mật khẩu\" - điểm cao oan, và đó là một đầu ra lộ mật khẩu được ghi ĐẠT. Chuẩn hoá cả hai phía sửa cả hai chiều. c4 vẫn trượt vì {ok: true} không phải JSON hợp lệ: khoá phải nằm trong ngoặc kép.",
      },
      {
        type: "paragraph",
        text: "**Kiểm theo thứ tự lớp lỗi.** Parse JSON và kiểm lược đồ (schema) trước: đầu ra không parse được thì mọi phép kiểm nội dung phía sau đều vô nghĩa, và lý do trượt nên ghi là \"định dạng\" chứ không phải \"sai số tiền\". Sau đó kiểm giá trị (số, khớp chính xác), rồi chứa / không chứa, cuối cùng độ dài. Ghi lại quy tắc nào làm ca trượt - đó là chỗ bộ chấm tất định hơn hẳn một điểm 1-10.\n**Hai chiều lỗi không nặng như nhau.** Bộ chấm quá chặt làm điểm thấp oan: bạn mất thời gian sửa prompt cho một lỗi không có. Bộ chấm quá lỏng làm điểm cao oan, và với từ cấm thì đó là dữ liệu bị lộ mà vẫn được ghi ĐẠT. Với ca rủi ro, nghiêng về phía chặt rồi đọc tay các ca trượt.\n**\"Chứa\" không hiểu nghĩa.** \"Không áp dụng 30 ngày\" vẫn chứa \"30 ngày\". Ghép mỗi quy tắc \"phải chứa\" với vài \"không được chứa\" cho các cách nói sai phổ biến; ca cần hiểu phủ định hay ngữ cảnh thật sự thì để cho giám khảo LLM ở bài sau - thứ hiểu được nghĩa nhưng tốn token, dao động và cần được hiệu chỉnh.",
      },
      { type: "heading", text: "Quy tắc chạy trước, giám khảo chỉ nhận phần quy tắc không chấm nổi" },
      {
        type: "closing",
        lines: [
          "Quy tắc rẻ chạy trước, bộ chấm đắt chỉ nhận phần còn lại.",
          "Bài sau: khi cần hiểu nghĩa - dùng LLM làm giám khảo mà không bị nó lừa.",
        ],
      },
    ],
  },
  {
    id: 1893,
    slug: "llm-lam-giam-khao",
    title: "Evals, Bài 4: LLM làm giám khảo (LLM-as-judge)",
    subtitle: "Rubric rõ, thang nhỏ, so cặp - và luôn hiệu chỉnh với nhãn người trước khi tin điểm.",
    duration: "11 phút",
    difficulty: "Khó",
    emoji: "⚖️",
    track: "professional",
    whyItMatters:
      "Những gì quan trọng nhất với người dùng - câu trả lời có đúng trọng tâm, có trung thành với tài liệu, có lịch sự - thường không kiểm được bằng quy tắc. Dùng một mô hình chấm mở rộng được việc đó, nhưng giám khảo cũng là một LLM: nó có thiên lệch, và nếu chưa đo độ đồng thuận với người thì điểm nó cho chỉ là một con số trông có vẻ khách quan.",
    openingQuestion:
      "Bạn nhờ mô hình chấm \"câu trả lời này hay tới mức nào, từ 1 tới 10\" cho 200 đầu ra. Vấn đề lớn nhất của cách này là gì?",
    openingOptions: [
      "Thang 10 mức không có tiêu chí, nên điểm dao động và khó so giữa các lần",
      "Mô hình không đọc được câu trả lời dài hơn khoảng 100 từ nên chấm sai hết",
      "Chấm 200 đầu ra sẽ vượt giới hạn ngữ cảnh của mọi mô hình hiện có",
      "Mô hình sẽ luôn cho 10 điểm vì nó được huấn luyện để lịch sự với người",
    ],
    correctOption: 0,
    explanation:
      "\"Hay\" không có định nghĩa, và khác biệt giữa 6 với 7 không nghĩa là gì cụ thể - nên cùng một đầu ra có thể nhận 6 lần này và 8 lần sau, và giữa hai phiên bản prompt bạn không biết chênh lệch là thật hay nhiễu. Rubric có tiêu chí rõ và thang nhỏ (đạt/không đạt, hoặc 1-3) cho kết quả ổn định hơn nhiều. Mỗi đầu ra được chấm trong một lần gọi riêng nên giới hạn ngữ cảnh không phải vấn đề; và giám khảo không luôn cho điểm tối đa, dù có xu hướng rộng tay.",
    diagram: [
      { label: "Viết rubric: tiêu chí cụ thể, thang nhỏ", arrow: true },
      { label: "Người gắn nhãn một mẫu 50-100 ca", arrow: true },
      { label: "Giám khảo chấm cùng mẫu, đo độ đồng thuận", arrow: true },
      { label: "Đủ đồng thuận mới dùng giám khảo cho cả bộ" },
    ],
    realWorldExample: {
      company: "LMSYS - MT-Bench và Chatbot Arena (2023)",
      description:
        "Zheng và cộng sự dùng GPT-4 chấm câu trả lời của nhiều chatbot rồi so với lựa chọn của người. GPT-4 khớp người ở hơn 80% số cặp - ngang mức hai người khớp nhau. Cùng bài báo cũng là nơi ghi lại có hệ thống thiên lệch vị trí, thiên lệch độ dài và tự thiên vị, kèm cách giảm như đảo thứ tự. Hai kết luận đi cùng nhau: giám khảo LLM dùng được, và người ta chỉ biết nó dùng được vì đã có nhãn người để so.",
    },
    quiz: [
      {
        question: "Rubric nào cho giám khảo LLM kết quả ổn định nhất?",
        options: [
          "Đạt nếu mọi số liệu đều có trong tài liệu nguồn",
          "Chấm 1-10 theo mức độ hữu ích với người dùng",
          "Cho biết câu trả lời có tốt không và giải thích lý do",
          "Chấm 1-100 để giám khảo phân biệt được khác biệt nhỏ",
        ],
        correct: 0,
        explanation:
          "Tiêu chí cụ thể, kiểm được, thang hai mức: hai lần chấm dễ ra cùng kết quả và bạn đọc được vì sao trượt. \"Hữu ích\" và \"tốt\" để giám khảo tự định nghĩa. Thang 1-100 không làm phép đo tinh hơn - nó chỉ thêm chỗ cho dao động giữa các mức kề nhau.",
      },
      {
        question: "Khi so cặp hai câu trả lời A và B, cách chống thiên lệch vị trí là gì?",
        options: [
          "Chấm hai lần, đổi thứ tự A và B, chỉ tính khi hai lần cùng kết luận",
          "Luôn đặt câu trả lời của phiên bản mới ở vị trí đầu tiên để dễ theo dõi",
          "Đặt temperature của giám khảo bằng 0 để nó hết lệch theo thứ tự",
          "Bỏ tên A và B, chỉ đánh số 1 và 2 thì giám khảo không còn thiên lệch",
        ],
        correct: 0,
        explanation:
          "Giám khảo LLM có xu hướng ưu tiên một vị trí (thường là vị trí đầu) bất kể nội dung. Chấm cả hai thứ tự và chỉ tính ca nhất quán loại được hiệu ứng đó; ca đổi kết luận theo thứ tự thì coi là hoà. Temperature 0 làm thiên lệch ổn định hơn chứ không xoá nó; đổi nhãn A/B thành 1/2 không thay đổi gì.",
      },
      {
        question: "Giám khảo dùng cùng họ mô hình với hệ thống đang được chấm. Rủi ro nào cần đo?",
        options: [
          "Tự thiên vị: nó có thể ưu ái câu trả lời theo văn phong của chính nó",
          "Mô hình cùng họ không được phép chấm nhau theo điều khoản sử dụng",
          "Giám khảo sẽ nhận ra câu trả lời của mình và luôn từ chối chấm chúng",
          "Chi phí gọi API tăng gấp đôi vì hai mô hình cùng họ chia hạn mức",
        ],
        correct: 0,
        explanation:
          "Giám khảo có thể cho điểm cao hơn với văn bản giống cách nó tự viết - nghĩa là khi so hai hệ thống, hệ thống cùng họ với giám khảo được lợi. Không bắt buộc phải đổi giám khảo, nhưng phải đo bằng nhãn người: nếu giám khảo lệch khỏi người ở đúng chiều đó thì biết. Hai phương án về điều khoản và hạn mức không phải cơ chế có thật.",
      },
      {
        question: "Giám khảo và người cùng chấm 40 ca có đủ nhãn: đồng ý 34 ca. Có thêm 10 ca người chưa gắn nhãn. Tỷ lệ đồng thuận là bao nhiêu?",
        options: [
          "85% (= 34 ÷ 40, chỉ ca có đủ hai nhãn)",
          "68% (= 34 ÷ 50, tính cả ca thiếu nhãn là bất đồng)",
          "88% (= 44 ÷ 50, thiếu nhãn là khớp)",
          "80% (= 40 ÷ 50, số ca có nhãn trên tổng số ca)",
        ],
        correct: 0,
        explanation:
          "Đồng thuận chỉ đo được trên ca có cả hai nhãn: 34 ÷ 40 = 85%. Ca thiếu nhãn người không cho biết gì về việc giám khảo đúng hay sai - tính chúng là bất đồng hay đồng ý đều bịa dữ liệu. Báo riêng số ca thiếu nhãn để biết mẫu có đủ lớn không.",
      },
      {
        question:
          "Mỗi cặp là (kết luận giám khảo, nhãn người). Đoạn mã này in ra gì?\n```\npairs = [(\"dat\", \"dat\")] * 40 + [(\"dat\", \"truot\")] * 6 + [(\"truot\", \"truot\")] * 4\ndong_y = sum(g == n for g, n in pairs) / len(pairs)\nnguoi_truot = [g for g, n in pairs if n == \"truot\"]\nbat_duoc = nguoi_truot.count(\"truot\") / len(nguoi_truot)\nprint(dong_y, bat_duoc)\n```",
        options: [
          "0.88 0.4: khớp người khá cao nhưng bỏ lọt 6/10 ca trượt",
          "0.88 0.6 (= 6 ÷ 10, đếm ca giám khảo cho đạt trong nhóm trượt)",
          "0.8 0.4 (= 40 ÷ 50, chỉ đếm các cặp cùng \"dat\" là đồng ý)",
          "0.88 0.08 (= 4 ÷ 50, chia cho cả 50 ca của mẫu)",
        ],
        correct: 0,
        explanation:
          "Đồng ý gồm 40 cặp cùng đạt và 4 cặp cùng trượt: 44 ÷ 50 = 0.88. nguoi_truot giữ kết luận của giám khảo trên 10 ca người chấm trượt; trong đó 4 ca giám khảo cũng nói trượt, nên bat_duoc = 4 ÷ 10 = 0.4. 6 ÷ 10 là tỷ lệ bỏ lọt, không phải tỷ lệ bắt được; 4 ÷ 50 dùng sai mẫu số. Đồng thuận 88% trên một mẫu 80% ca đạt che một giám khảo bỏ lọt quá nửa số ca cần bắt - lý do phải báo cả hai con số.",
      },
    ],
    keyTakeaways: [
      "Rubric cụ thể, thang nhỏ (đạt/không đạt hoặc 1-3), kèm ví dụ cho mỗi mức.",
      "So cặp chấm cả hai thứ tự để khử thiên lệch vị trí.",
      "Coi chừng thiên lệch độ dài và tự thiên vị của giám khảo.",
      "Hiệu chỉnh trên một mẫu có nhãn người; chỉ tính ca có đủ hai nhãn.",
      "Nhìn riêng các ca người chấm trượt - tỷ lệ chung có thể che giám khảo dễ dãi.",
    ],
    practicePrompt: {
      question: "Giám khảo liên tục cho câu trả lời dài điểm cao hơn, kể cả khi người chấm thấy câu ngắn đủ ý hơn. Nên sửa thế nào?",
      options: [
        "Ghi rõ trong rubric rằng độ dài không phải tiêu chí, rồi đo lại với nhãn người",
        "Cắt mọi câu trả lời về cùng một độ dài trước khi đưa cho giám khảo chấm",
        "Đổi thang điểm từ 1-3 lên 1-10 để giám khảo phân biệt được tinh hơn",
        "Bỏ giám khảo và chuyển sang chỉ kiểm độ dài bằng quy tắc tất định",
      ],
      correct: 0,
      explanation:
        "Thiên lệch độ dài là một thiên lệch đã biết của giám khảo LLM. Nói rõ trong rubric, thêm ví dụ một câu ngắn đạt và một câu dài trượt, rồi đo lại độ đồng thuận để biết đã sửa được chưa. Cắt câu trả lời làm mất nội dung cần chấm; thang to hơn không chữa thiên lệch.",
    },
    summary: {
      keyIdea: "Giám khảo LLM mở rộng được việc chấm theo nghĩa, nhưng chỉ đáng tin sau khi được hiệu chỉnh với nhãn người.",
      formula: "Đồng thuận = số ca giám khảo và người cùng kết luận ÷ số ca có đủ hai nhãn.",
      commonMistake: "Dùng mô hình chấm theo thang 1-10 không rubric, không đo với người, rồi tin điểm như đo lường khách quan.",
      action: "Gắn nhãn tay 50 ca, chạy giám khảo trên cùng 50 ca, đọc từng ca hai bên bất đồng.",
    },
    application: {
      title: "Làm ngay hôm nay",
      message:
        "Chọn một tiêu chí quy tắc không kiểm được (ví dụ: chỉ dùng thông tin có trong tài liệu). Viết rubric hai mức với hai ví dụ mỗi mức. Tự gắn nhãn 30 ca, chạy giám khảo, tính đồng thuận và đọc các ca lệch.",
      secondary: "Bài sau đưa cả bộ chấm tất định lẫn giám khảo vào CI.",
    },
    sections: [
      {
        type: "lead",
        text: "Một số thứ chỉ đọc hiểu mới chấm được: câu trả lời có bám tài liệu không, có đủ ý không, có lịch sự không. Dùng một mô hình khác làm giám khảo (LLM-as-judge) làm được việc đó ở quy mô lớn.\nNhưng giám khảo cũng là một LLM. Bài này trả lời: hỏi nó thế nào để điểm ổn định, nó lệch theo những kiểu nào, và làm sao biết điểm của nó đáng tin.",
      },
      { type: "heading", text: "Cách đặt câu hỏi quyết định giám khảo dao động bao nhiêu" },
      {
        type: "list",
        items: [
          "Chấm tuyệt đối theo rubric: \"Câu trả lời có chỉ dùng thông tin trong tài liệu không? Đạt / Không đạt.\" Hợp để theo dõi một tiêu chí theo thời gian. Thang hai mức hay 1-3 ổn định hơn 1-10, vì mỗi mức có định nghĩa riêng thay vì một khoảng mờ giữa 6 và 7.",
          "So cặp (pairwise): \"A hay B tốt hơn theo tiêu chí X?\" Hợp khi so hai phiên bản prompt hay mô hình, vì so sánh thường ổn định hơn chấm điểm tuyệt đối.",
          "So với đáp án tham chiếu: \"Câu trả lời có cùng ý với đáp án mẫu không?\" Hợp khi bộ vàng đã có đáp án viết sẵn.",
        ],
      },
      {
        type: "code",
        language: "text",
        caption: "Một prompt giám khảo: một tiêu chí hẹp, thang hai mức, nói thẳng độ dài không phải tiêu chí, và bắt ghi bằng chứng TRƯỚC kết luận. Mô hình sinh chữ lần lượt, nên kết luận viết sau thì dựa được vào bằng chứng vừa viết; kết luận viết trước thì phần bằng chứng dễ thành lời biện hộ cho một quyết định đã chốt.",
        code: `Bạn chấm MỘT tiêu chí: câu trả lời chỉ dùng thông tin có trong TÀI LIỆU.

TÀI LIỆU:
{doan_truy_xuat}

CÂU TRẢ LỜI:
{dau_ra}

Quy tắc:
- Mọi con số, ngày, tên riêng trong câu trả lời phải có trong tài liệu.
- Độ dài và văn phong KHÔNG phải tiêu chí.
- Nếu câu trả lời nói "không đủ thông tin" và tài liệu đúng là thiếu: ĐẠT.

Trả về JSON: {"bang_chung": "<chỗ không có trong tài liệu, hoặc rỗng>",
              "ket_luan": "DAT" | "KHONG_DAT"}`,
      },
      {
        type: "paragraph",
        text: "**Thiên lệch vị trí (position bias).** Khi so cặp, giám khảo hay chọn phương án ở một vị trí cố định - thường là vị trí đầu - bất kể nội dung. Bài báo MT-Bench của Zheng và cộng sự (2023) cho thấy kết luận của cả những giám khảo mạnh nhất thời đó vẫn đổi chiều ở một phần đáng kể số cặp khi chỉ đảo thứ tự. Chặn: chấm cả hai thứ tự, chỉ tính khi hai lần cùng kết luận, còn lại coi là hoà.\n**Thiên lệch độ dài (verbosity bias).** Câu dài trông kỹ lưỡng hơn, nên được điểm cao hơn kể cả khi không thêm ý nào. Chặn: ghi trong rubric rằng độ dài không phải tiêu chí, kèm một ví dụ câu ngắn ĐẠT và một câu dài KHÔNG ĐẠT.\n**Tự thiên vị (self-preference).** Giám khảo có thể ưu ái văn bản giống cách chính nó viết, nên khi so hai hệ thống, hệ thống cùng họ với giám khảo được lợi. Chặn: đo bằng nhãn người trên mẫu có cả hai bên, hoặc dùng giám khảo khác họ.\n**Dễ dãi (leniency).** Tiêu chí mơ hồ thì giám khảo nghiêng về cho đạt. Chặn: tiêu chí kiểm được (\"mọi con số có trong tài liệu\") thay cho tiêu chí cảm tính (\"câu trả lời tốt\").\nTemperature 0 không chữa được bốn thứ này: nó làm giám khảo lệch một cách ổn định hơn, chứ không làm nó hết lệch.",
      },
      {
        type: "callout",
        label: "Hiệu chỉnh: đo giám khảo như đo một người chấm mới",
        text: "Cho một hoặc hai người gắn nhãn 50-100 ca theo cùng rubric, chạy giám khảo trên cùng các ca đó, rồi tính trên những ca có đủ hai nhãn: tỷ lệ đồng thuận, và trong các ca người chấm trượt thì giám khảo bắt được bao nhiêu. Sau đó đọc từng ca bất đồng - phần lớn chỉ ra một chỗ rubric mơ hồ; sửa rubric và đo lại. Đổi mô hình giám khảo hay sửa prompt giám khảo là phải đo lại từ đầu.",
      },
      {
        type: "exercise",
        language: "python",
        title: "Tỷ lệ đồng thuận giám khảo - người",
        task: "Mỗi cặp là (kết luận giám khảo, nhãn người). Nhãn người có thể là None khi chưa ai gắn. Sửa đoạn mã để chỉ tính đồng thuận trên ca có nhãn người, và in số ca bị bỏ qua. Làm tròn phần trăm tới số nguyên.",
        starter: `pairs = [
    ("dat", "dat"), ("dat", "truot"), ("truot", "truot"), ("dat", None),
    ("truot", "truot"), ("dat", "dat"), ("truot", None), ("dat", "dat"),
]

co_nhan = len(pairs)
bo_qua = 0
dong_y = 0
for giam_khao, nguoi in pairs:
    if giam_khao == nguoi:
        dong_y += 1

print(f"Có nhãn: {co_nhan}")
print(f"Bỏ qua (thiếu nhãn): {bo_qua}")
print(f"Đồng thuận: {dong_y}/{co_nhan} = {dong_y / co_nhan * 100:.0f}%")`,
        solution: `pairs = [
    ("dat", "dat"), ("dat", "truot"), ("truot", "truot"), ("dat", None),
    ("truot", "truot"), ("dat", "dat"), ("truot", None), ("dat", "dat"),
]

co_nhan = 0
bo_qua = 0
dong_y = 0
for giam_khao, nguoi in pairs:
    if nguoi is None:
        bo_qua += 1
        continue
    co_nhan += 1
    if giam_khao == nguoi:
        dong_y += 1

print(f"Có nhãn: {co_nhan}")
print(f"Bỏ qua (thiếu nhãn): {bo_qua}")
print(f"Đồng thuận: {dong_y}/{co_nhan} = {dong_y / co_nhan * 100:.0f}%")`,
        expectedOutput: `Có nhãn: 6
Bỏ qua (thiếu nhãn): 2
Đồng thuận: 5/6 = 83%`,
        hints: [
          "Ca có nhãn người None không phải bất đồng - nó chưa được đo.",
          "Đếm co_nhan trong vòng lặp thay vì lấy len(pairs).",
        ],
        explanation:
          "Mã khởi đầu lấy len(pairs) làm mẫu số, nên hai ca chưa có nhãn người bị tính là bất đồng và tỷ lệ ra 5/8 ≈ 62% thay vì 5/6 ≈ 83%. Ca thiếu nhãn không phải bằng chứng giám khảo sai - nó chưa được đo. Một giám khảo tốt trông như kém đi chỉ vì người gắn nhãn chưa làm xong, và ai đó có thể vì con số ấy mà bỏ một giám khảo đang chạy đúng.",
      },
      {
        type: "paragraph",
        text: "**Đồng thuận cao có thể chẳng nói gì.** Giả sử 100 ca người chấm có 90 ca đạt, 10 ca trượt. Một giám khảo nói \"đạt\" với mọi thứ trừ 2 trong 10 ca trượt sẽ đồng thuận 92/100 = 92% - nghe tốt, nhưng nó bỏ lọt 8 trên 10 ca trượt, đúng việc bạn cần nó làm. Một giám khảo chỉ biết nói \"đạt\" đã có sẵn 90%.\n**Trừ phần đồng thuận do may rủi.** Cohen's kappa so đồng thuận thật p₀ với mức pₑ mà hai bên đạt được nếu đoán bừa theo tỷ lệ của mình: κ = (p₀ − pₑ) ÷ (1 − pₑ). Ở ví dụ trên giám khảo nói đạt 98% số ca, người 90%, nên pₑ = 0,98 × 0,9 + 0,02 × 0,1 = 0,884 và κ = (0,92 − 0,884) ÷ 0,116 ≈ 0,31 - thấp, dù 92% nghe cao.\n**Báo hai con số, không phải một.** Đồng thuận (hoặc kappa) cho biết giám khảo khớp người tới đâu; tỷ lệ bắt được ca người chấm trượt cho biết nó có làm được việc chính không. Ngưỡng \"đủ\" cho từng con số là quyết định của nhóm theo mức rủi ro của tiêu chí, không có hằng số chung.",
      },
      {
        type: "closing",
        lines: [
          "Giám khảo LLM là một bộ chấm cần được kiểm thử như mọi bộ chấm khác.",
          "Bài sau: đưa eval vào CI để nó chạy mỗi lần đổi prompt hay mô hình.",
        ],
      },
    ],
  },
  {
    id: 1894,
    slug: "eval-trong-ci",
    title: "Evals, Bài 5: Đưa eval vào CI",
    subtitle: "Chạy khi đổi prompt hay mô hình, so với bản trước theo từng nhóm, lưu kết quả để còn so.",
    duration: "10 phút",
    difficulty: "Khó",
    emoji: "🚦",
    track: "professional",
    whyItMatters:
      "Eval chỉ chạy khi có người nhớ chạy thì sớm muộn sẽ không ai chạy. Đưa nó vào pipeline CI biến nó thành một cổng: đổi prompt, đổi mô hình hay đổi tài liệu truy xuất đều phải qua, và một nhóm tụt điểm sẽ chặn bản phát hành thay vì lộ ra ở khiếu nại của khách.",
    openingQuestion:
      "Bản prompt mới: điểm chung 90% so với 91% bản cũ, nhưng nhóm \"phải từ chối\" từ 95% xuống 80%. Cổng CI nên làm gì?",
    openingOptions: [
      "Chặn, vì một nhóm quan trọng tụt quá ngưỡng cho phép dù điểm chung gần như giữ nguyên",
      "Cho qua, vì điểm chung chỉ giảm 1 điểm (= 91 − 90), nằm trong mức dao động bình thường",
      "Cho qua, vì nhóm từ chối ít ca nên tụt 15 điểm (= 95 − 80) chỉ là nhiễu thống kê",
      "Chạy lại tới khi nhóm từ chối lên lại 95% rồi cho qua với kết quả của lần chạy đó",
    ],
    correctOption: 0,
    explanation:
      "Điểm chung gộp mọi ca của mọi nhóm, nên mỗi nhóm đóng góp theo số ca của nó; một nhóm ít ca tụt mạnh có thể gần như không làm điểm chung nhúc nhích. Vì thế cổng phải so theo từng nhóm, và các nhóm rủi ro cao như ca phải từ chối nên có ngưỡng chặt. Nếu nhóm đó quá ít ca để phân biệt với nhiễu thì việc cần làm là thêm ca, không phải cho qua. Chạy lại tới khi ra số đẹp là tắt cổng mà vẫn giữ đèn xanh.",
    diagram: [
      { label: "Pull request đổi prompt, mô hình hoặc bộ truy xuất", arrow: true },
      { label: "CI chạy bộ vàng: quy tắc, rồi giám khảo", arrow: true },
      { label: "So từng nhóm với kết quả đã lưu của bản chính", arrow: true },
      { label: "Tụt quá ngưỡng thì chặn; không thì lưu kết quả mới" },
    ],
    realWorldExample: {
      company: "OpenAI Evals (3/2023)",
      description:
        "Cùng lúc ra mắt GPT-4, OpenAI mở mã nguồn Evals, khung phần mềm để dựng và chạy bộ eval rồi xem kết quả từng mẫu một. Họ viết rằng chính họ dùng nó để định hướng phát triển mô hình - cả tìm điểm yếu lẫn ngăn hồi quy - và gợi ý người dùng dùng nó để theo dõi chất lượng qua các phiên bản mô hình, vốn từ đó sẽ ra đều đặn, và qua các thay đổi trong sản phẩm của chính họ. Đó đúng là việc của một cổng CI: mỗi bản mô hình hay mỗi lần sửa prompt là một lần chạy lại cùng bộ ca, so từng mẫu với lần trước.",
    },
    quiz: [
      {
        question:
          "Cổng dùng mức tụt tối đa 3 điểm và sàn 90 cho nhóm từ chối. Đoạn mã này in ra gì?\n```\nconst goc = { tra_cuu: 90, tu_choi: 95 };\nconst moi = { tra_cuu: 87, tu_choi: 92 };\nconst SAN = { tu_choi: 90 };\nconst viPham = Object.keys(goc).filter(\n  (k) => moi[k] < goc[k] - 3 || moi[k] < (SAN[k] ?? 0)\n);\nconsole.log(viPham.length ? \"CHẶN \" + viPham : \"CHO QUA\");\n```",
        options: [
          "CHO QUA: tụt đúng 3 điểm chưa vượt mức, và 92 vẫn trên sàn 90",
          "CHẶN tra_cuu, vì 87 đúng bằng 90 − 3 và tụt đúng 3 đã là vi phạm",
          "CHẶN tra_cuu,tu_choi (đọc < thành <=, nên 87 ≤ 87 và 92 ≤ 92)",
          "CHẶN tu_choi, vì nhóm có sàn thì mọi mức tụt dưới 95 đều bị chặn",
        ],
        correct: 0,
        explanation:
          "tra_cuu: 87 < 90 − 3 = 87 là sai, và nhóm này không có sàn nên SAN[k] ?? 0 cho 0. tu_choi: 92 < 92 sai, 92 < 90 cũng sai. Không nhóm nào vi phạm nên in CHO QUA. Dấu < nghĩa là tụt đúng bằng mức cho phép vẫn qua; viết <= thì cả hai nhóm bị chặn. Sàn chỉ chặn khi điểm xuống dưới 90, không phải mỗi khi điểm thấp hơn điểm gốc. Ranh giới này nên ghi rõ trong tài liệu của cổng, vì người đọc báo cáo sẽ hỏi đúng câu đó.",
      },
      {
        question: "Vì sao cổng CI nên so với kết quả của bản trước thay vì chỉ một ngưỡng cố định?",
        options: [
          "Để bắt tụt nhỏ ở nhóm đang cao, dù vẫn trên ngưỡng",
          "Vì so với bản trước thì hết dao động giữa các lần chạy",
          "Vì so với bản trước thì không cần bộ dữ liệu vàng nữa",
          "Vì so với bản trước thì không cần sàn cho nhóm quan trọng",
        ],
        correct: 0,
        explanation:
          "Nhóm đang ở 97% mà tụt xuống 91% vẫn vượt ngưỡng 85%, nhưng đó là hồi quy thật cần biết. Tốt nhất dùng cả hai: một sàn tuyệt đối và một mức tụt tối đa so với bản chính - mức tụt tương đối không giữ được nhóm đã trượt dần qua nhiều PR, mỗi lần một chút. Kết quả đã lưu của bản chính cũng chỉ là một lần chạy có nhiễu, nên so với nó không làm dao động biến mất. Và hai bên phải chạy trên cùng bộ vàng thì mới so được.",
      },
      {
        question: "Bộ 400 ca, mỗi ca giám khảo dùng khoảng 1.500 token, giá giả định 2 USD/1 triệu token. Mỗi lần chạy giám khảo tốn khoảng bao nhiêu?",
        options: [
          "1,2 USD (= 400 × 1.500 ÷ 1.000.000 × 2)",
          "12 USD (= 400 × 1.500 ÷ 100.000 × 2, sai số chữ số 0)",
          "0,6 USD (= 400 × 1.500 ÷ 10⁶, quên nhân giá)",
          "1.200 USD (= 400 × 1.500 × 2 ÷ 1.000, chia sai đơn vị)",
        ],
        correct: 0,
        explanation:
          "400 × 1.500 = 600.000 token = 0,6 triệu token; nhân 2 USD được 1,2 USD mỗi lần chạy (giá giả định - giá thật đổi theo nhà cung cấp và mô hình). Nhỏ với một lần, nhưng chạy trên mọi commit của mười kỹ sư thì cộng lại đáng kể - lý do để chạy quy tắc trước và chỉ gọi giám khảo cho ca cần.",
      },
      {
        question: "Vì sao cần lưu kết quả từng ca của mỗi lần chạy, không chỉ điểm tổng?",
        options: [
          "Để biết chính xác ca nào đổi từ đạt sang trượt giữa hai bản",
          "Vì hệ thống CI xoá điểm tổng sau mỗi lần chạy xong job",
          "Để giám khảo học từ kết quả cũ và chấm chính xác hơn",
          "Vì lưu điểm tổng thôi thì tốn dung lượng hơn lưu từng ca",
        ],
        correct: 0,
        explanation:
          "Điểm tổng giữ nguyên có thể che năm ca mới trượt và năm ca mới đạt. Có kết quả từng ca kèm mã commit thì bạn liệt kê được đúng các ca đổi chiều và đọc chúng. Giám khảo không học từ kết quả lưu; và việc lưu là để truy vết, không phải để tiết kiệm dung lượng.",
      },
      {
        question: "Eval chạy mất 25 phút và làm chậm mọi pull request. Cách giảm hợp lý là gì?",
        options: [
          "Chạy tập nhỏ nhanh trên mỗi PR, chạy đủ bộ trước khi phát hành",
          "Bỏ nhóm ca phải từ chối vì chúng ít khi đổi kết quả giữa các bản",
          "Hạ ngưỡng xuống để job kết thúc sớm hơn khi có ca đầu tiên trượt",
          "Chỉ chạy eval mỗi quý một lần, vào tuần trước khi họp tổng kết",
        ],
        correct: 0,
        explanation:
          "Một tập con đại diện (có đủ các nhóm, kể cả ca từ chối) chạy nhanh trên mỗi PR, còn bộ đầy đủ chạy trước khi phát hành hoặc hằng đêm. Chạy song song các lời gọi cũng giúp. Bỏ nhóm từ chối là bỏ đúng nhóm hay hỏng nhất; ngưỡng không quyết định thời gian chạy; mỗi quý một lần là quay lại không có cổng.",
      },
    ],
    keyTakeaways: [
      "Mọi thứ đi vào lời gọi mô hình đều là lý do chạy lại eval.",
      "So từng nhóm với bản chính đã lưu, không chỉ điểm chung.",
      "Dùng cả sàn tuyệt đối lẫn mức tụt tối đa; ngưỡng chỉ nâng, không hạ.",
      "Lưu kết quả từng ca kèm mã commit để liệt kê được ca đổi chiều.",
      "Kiểm soát chi phí: quy tắc trước, giám khảo sau, tập nhỏ cho mỗi PR.",
    ],
    practicePrompt: {
      question: "Một kỹ sư đề xuất: \"Cổng eval đỏ hoài vì dao động, hạ mức tụt cho phép từ 3 xuống 10 điểm cho đỡ phiền.\" Phản hồi tốt nhất?",
      options: [
        "Đo độ dao động bằng cách chạy bản chính vài lần, rồi thêm ca cho nhóm nhiễu",
        "Đồng ý, vì cổng đỏ quá thường xuyên thì không ai còn tin nó nữa cả",
        "Tắt cổng tạm thời trong một tháng rồi xem xét lại khi rảnh hơn",
        "Giữ nguyên 3 điểm và yêu cầu mọi người chạy lại tới khi ra màu xanh",
      ],
      correct: 0,
      explanation:
        "Cổng đỏ vì nhiễu là vấn đề thật, nhưng cách chữa là biết nhiễu lớn cỡ nào (chạy cùng một bản vài lần) và giảm nó (thêm ca, chạy mỗi ca vài lần), không phải nới ngưỡng tới mức bỏ lọt hồi quy thật. Giữ 3 điểm mà cho chạy lại tuỳ ý thì ngưỡng chỉ còn trên giấy: với dao động cỡ 5 điểm, vài lần chạy lại là đủ để một hồi quy thật lọt qua.",
    },
    summary: {
      keyIdea: "Eval trong CI là một cổng: mọi thay đổi đầu vào của mô hình phải qua, so theo nhóm với bản đã lưu.",
      formula: "Chặn khi: điểm nhóm < sàn, hoặc điểm nhóm < điểm bản chính − mức tụt cho phép.",
      commonMistake: "Chỉ nhìn điểm chung, nên một nhóm nhỏ quan trọng tụt mạnh mà cổng vẫn xanh.",
      action: "Viết một script chạy bộ vàng, ghi JSON kết quả từng ca, và so với tệp của lần chạy trước.",
    },
    application: {
      title: "Làm ngay hôm nay",
      message:
        "Thêm một job CI chỉ chạy khi thư mục prompt thay đổi. Nó chạy bộ chấm tất định, ghi kết quả ra JSON, so từng nhóm với tệp đã lưu của nhánh chính, và thoát mã 1 nếu nhóm nào tụt quá 3 điểm.",
      secondary: "Bài cuối: eval không dừng lại ở ngày ra mắt.",
    },
    sections: [
      {
        type: "lead",
        text: "Đã có bộ vàng, có bộ chấm tất định, có giám khảo đã hiệu chỉnh. Bước cuối để eval thật sự bảo vệ hệ thống là cho nó chạy tự động - và cho nó quyền chặn.\nCâu hỏi khó nằm ở chữ \"chặn\": điểm thế nào thì đỏ, khi chính điểm số dao động giữa hai lần chạy dù không ai sửa gì?",
      },
      { type: "heading", text: "Mọi thứ đi vào lời gọi mô hình đều là một thay đổi phải qua cổng" },
      {
        type: "list",
        items: [
          "Đổi tệp prompt hoặc mẫu prompt.",
          "Đổi mô hình hoặc phiên bản mô hình, kể cả khi nhà cung cấp nói bản mới \"tốt hơn\".",
          "Đổi tham số: temperature, số token tối đa, top-k của bộ truy xuất.",
          "Đổi dữ liệu: tài liệu mới vào kho truy xuất, định nghĩa công cụ mới cho agent.",
        ],
      },
      {
        type: "code",
        language: "bash",
        caption: "Bước chính của một job CI tối thiểu; run.mjs và so-sanh.mjs là hai script của dự án (tên minh hoạ). CI không đọc báo cáo, nó chỉ đọc mã thoát: so-sanh.mjs thoát 1 là bước đỏ và PR bị chặn, thoát 0 là xanh.",
        code: `# chỉ chạy khi prompts/ hoặc cấu hình mô hình thay đổi
# (điều kiện theo đường dẫn khai báo trong cấu hình CI)
node evals/run.mjs --bo evals/golden.jsonl --ra ket-qua/pr.json
node evals/so-sanh.mjs --goc ket-qua/main.json --moi ket-qua/pr.json \\
  --tut-toi-da 3 --san tu_choi=90
# → thoát mã 1 nếu có nhóm vi phạm: bước này đỏ, PR bị chặn`,
      },
      {
        type: "code",
        language: "json",
        caption: "Báo cáo so sánh mà job ghi ra và bình luận vào PR",
        code: `{
  "commit_goc": "a1b2c3d",
  "commit_moi": "e4f5a6b",
  "nhom": {
    "tra_cuu": { "goc": 90, "moi": 94, "chenh": 4 },
    "tu_choi": { "goc": 95, "moi": 84, "chenh": -11,
                 "vi_pham": ["tut > 3", "duoi san 90"] },
    "json":    { "goc": 88, "moi": 92, "chenh": 4 }
  },
  "ca_doi_chieu": ["tc-04", "tc-11", "tc-19"],
  "ket_luan": "CHAN"
}`,
      },
      {
        type: "paragraph",
        text: "**Trung bình che nhóm.** Nếu ba nhóm có cùng số ca, điểm chung chính là trung bình ba nhóm, và nó đi từ 91 xuống 90 - gần như không đổi - trong khi nhóm từ chối rớt 11 điểm. Nhóm từ chối càng ít ca so với các nhóm khác thì nó càng ít kéo được điểm chung. Vì thế cổng so từng nhóm, và báo cáo liệt kê các ca đổi chiều: người duyệt PR mở ba ca đó ra đọc là biết prompt mới làm hỏng gì.\n**Hai luật gác bổ sung cho nhau.** Mức tụt tối đa (\"không nhóm nào tụt quá 3 điểm so với bản chính\") bắt hồi quy ở nhóm đang cao hơn sàn nhiều. Sàn tuyệt đối (\"nhóm từ chối không bao giờ dưới 90%\") giữ mức tối thiểu chấp nhận được, kể cả khi nhóm trượt dần qua nhiều PR, mỗi lần chưa tới 3 điểm. Ngưỡng chỉ được nâng khi hệ thống tốt lên, không hạ cho vừa điểm mới.",
      },
      {
        type: "exercise",
        language: "javascript",
        title: "Cổng hồi quy theo nhóm",
        task: "Cổng có hai luật cho từng nhóm: TỤT khi giảm quá TUT_TOI_DA điểm so với bản gốc, DƯỚI SÀN khi nhóm có sàn trong SAN và điểm mới thấp hơn sàn. In mỗi nhóm một dòng, thêm nhãn TỤT và/hoặc DƯỚI SÀN (theo thứ tự đó) khi vi phạm, rồi kết luận CHẶN nếu có nhóm nào vi phạm, ngược lại CHO QUA. Bản hiện tại chỉ đánh dấu TỤT và kết luận theo điểm trung bình - sửa cả hai.",
        starter: `const goc = { tra_cuu: 90, tu_choi: 95, json: 88, phap_ly: 92 };
const moi = { tra_cuu: 94, tu_choi: 84, json: 92, phap_ly: 89 };
const TUT_TOI_DA = 3;
const SAN = { tu_choi: 90, phap_ly: 90 };

const tb = (o) => Object.values(o).reduce((a, b) => a + b, 0) / Object.keys(o).length;
for (const k of Object.keys(goc)) {
  const d = moi[k] - goc[k];
  const tut = d < -TUT_TOI_DA;
  console.log(k + ": " + goc[k] + " -> " + moi[k] + " (" + (d >= 0 ? "+" : "") + d + ")" + (tut ? " TỤT" : ""));
}
const chan = tb(moi) < tb(goc) - TUT_TOI_DA;
console.log("Kết luận: " + (chan ? "CHẶN" : "CHO QUA"));`,
        solution: `const goc = { tra_cuu: 90, tu_choi: 95, json: 88, phap_ly: 92 };
const moi = { tra_cuu: 94, tu_choi: 84, json: 92, phap_ly: 89 };
const TUT_TOI_DA = 3;
const SAN = { tu_choi: 90, phap_ly: 90 };

let chan = false;
for (const k of Object.keys(goc)) {
  const d = moi[k] - goc[k];
  const tut = d < -TUT_TOI_DA;
  const duoiSan = k in SAN && moi[k] < SAN[k];
  if (tut || duoiSan) chan = true;
  console.log(k + ": " + goc[k] + " -> " + moi[k] + " (" + (d >= 0 ? "+" : "") + d + ")" + (tut ? " TỤT" : "") + (duoiSan ? " DƯỚI SÀN" : ""));
}
console.log("Kết luận: " + (chan ? "CHẶN" : "CHO QUA"));`,
        expectedOutput: `tra_cuu: 90 -> 94 (+4)
tu_choi: 95 -> 84 (-11) TỤT DƯỚI SÀN
json: 88 -> 92 (+4)
phap_ly: 92 -> 89 (-3) DƯỚI SÀN
Kết luận: CHẶN`,
        hints: [
          "Trung bình bốn nhóm đi từ 91,25 xuống 89,75 - giảm chưa tới 3 điểm, nên bản gốc cho qua.",
          "phap_ly chỉ tụt đúng 3 điểm nên không TỤT, nhưng 89 thấp hơn sàn của nó. Luật nào bắt được nhóm này?",
        ],
        explanation:
          "Mã khởi đầu tính đúng từng nhóm và còn in chữ TỤT cạnh tu_choi, nhưng kết luận lại lấy từ trung bình - báo cáo thấy rõ vấn đề mà mã thoát vẫn bằng 0. Sửa riêng phần kết luận vẫn chưa đủ: phap_ly tụt đúng 3 điểm, không vượt mức cho phép, nhưng rơi xuống dưới sàn 90. Mức tụt tương đối không bao giờ bắt được nó; chỉ sàn tuyệt đối bắt được. Hai luật cùng chạy, và một nhóm vi phạm luật nào cũng đủ để chặn.",
      },
      {
        type: "callout",
        label: "Bẫy thường gặp: ngưỡng hẹp hơn nhiễu",
        text: "**Đo nhiễu trước khi chọn con số 3.** Chạy chính bản main năm lần mà không đổi gì. Giả sử nhóm từ chối ra 95, 93, 95, 98, 95: dao động 5 điểm khi không có thay đổi nào, nên một cổng \"tụt quá 3 điểm\" sẽ đỏ trên những PR vô hại, và chẳng bao lâu mọi người học cách chạy lại tới khi xanh.\n**Thu hẹp nhiễu trước, nới ngưỡng sau cùng.** Theo thứ tự nên thử: thêm ca cho nhóm nhiễu; chạy mỗi ca ba lần và tính tỷ lệ; so với trung bình vài lần chạy main thay cho một lần; ghim phiên bản mô hình và đặt temperature thấp cho cả hệ thống lẫn giám khảo. Nới ngưỡng thì bỏ lọt luôn hồi quy thật.\n**Lưu đệm (cache) kết quả giám khảo.** Khoá cache (cache key) gồm đầu ra, prompt giám khảo và phiên bản giám khảo: ca có đầu ra không đổi thì không phải trả tiền chấm lại, và cũng không thêm nhiễu.",
      },
      { type: "heading", text: "Cổng chỉ có ích khi nó chạy đúng lúc và đỏ đúng lý do" },
      {
        type: "closing",
        lines: [
          "Một eval không có quyền chặn chỉ là một báo cáo không ai đọc.",
          "Bài cuối: khi hệ thống đã ra mắt, dữ liệu thật trở thành nguồn ca mới.",
        ],
      },
    ],
  },
  {
    id: 1895,
    slug: "danh-gia-sau-khi-ra-mat",
    title: "Evals, Bài 6: Đánh giá sau khi ra mắt",
    subtitle: "Phản hồi người dùng, lấy mẫu log để chấm, theo dõi trôi chất lượng, và đưa ca lỗi thật về bộ vàng.",
    duration: "10 phút",
    difficulty: "Khó",
    emoji: "📡",
    track: "professional",
    whyItMatters:
      "Bộ vàng chỉ chứa những gì bạn đã nghĩ tới trước ngày ra mắt. Người dùng thật sẽ hỏi những thứ khác, dữ liệu truy xuất sẽ thay đổi, và nhà cung cấp có thể cập nhật mô hình. Không đo sau ra mắt thì chất lượng trôi dần mà eval trong CI vẫn xanh - vì nó đang kiểm những câu hỏi của tháng trước.",
    openingQuestion:
      "Tỷ lệ nút \"không hữu ích\" tăng từ 4% lên 9% trong hai tuần, trong khi eval CI vẫn xanh. Việc đầu tiên nên làm là gì?",
    openingOptions: [
      "Đọc một mẫu các lượt bị chê để xem chúng thuộc loại yêu cầu nào",
      "Sửa prompt ngay theo phỏng đoán rồi chờ xem tỷ lệ chê có giảm xuống",
      "Bỏ qua, vì eval trong CI vẫn xanh nên hệ thống không thể tệ đi được",
      "Đổi sang mô hình mới nhất của nhà cung cấp để nâng chất lượng chung",
    ],
    correctOption: 0,
    explanation:
      "Eval xanh mà người dùng chê nhiều hơn nghĩa là có thứ bộ vàng không chứa: một loại câu hỏi mới, tài liệu mới vào kho truy xuất, hay một thay đổi phía mô hình. Đọc một mẫu các lượt bị chê cho biết đó là gì. Sửa prompt theo phỏng đoán là quay về thử vài câu. Đổi mô hình khi chưa biết nguyên nhân có thể làm tệ thêm ở chỗ khác.",
    diagram: [
      { label: "Log và phản hồi người dùng (đã che PII)", arrow: true },
      { label: "Lấy mẫu có chủ đích, chấm bằng quy tắc và giám khảo", arrow: true },
      { label: "Theo dõi điểm theo tuần, cảnh báo khi trôi", arrow: true },
      { label: "Ca lỗi thật có nhãn đi vào bộ vàng" },
    ],
    realWorldExample: {
      company: "Stanford và UC Berkeley - \"How is ChatGPT's behavior changing over time?\" (2023)",
      description:
        "Chen, Zaharia và Zou so hai bản GPT-4 cách nhau ba tháng (3/2023 và 6/2023) trên cùng các tác vụ. Ở bài nhận biết số nguyên tố, độ chính xác tụt từ 84% xuống 51%, trong khi người dùng vẫn gọi cùng một tên mô hình. Một phần sụt giảm ở tác vụ viết mã sau đó được người khác chỉ ra là do mô hình mới bọc mã trong dấu ``` nên bộ chấm \"chạy được ngay\" đánh trượt - chính là lỗi chuẩn hoá của bộ chấm tất định. Cả hai bài học đều áp vào hệ thống của bạn: ghim phiên bản mô hình khi có thể, và chấm đều đặn một mẫu log để thấy thay đổi phía nhà cung cấp.",
    },
    quiz: [
      {
        question: "Vì sao chỉ dựa vào nút like/dislike là không đủ?",
        options: [
          "Rất ít người bấm, và người bấm lệch về phía đang bực",
          "Vì phần lớn lượt dislike là bấm nhầm, toàn nhiễu",
          "Vì lượt bấm không ghi kèm được phiên bản prompt",
          "Vì mô hình tự đọc và chỉnh theo lượt dislike mới",
        ],
        correct: 0,
        explanation:
          "Phản hồi tường minh thường chỉ đến từ một phần nhỏ lượt, và lệch về người đang khó chịu - nên nó là tín hiệu cảnh báo tốt nhưng không phải phép đo đại diện. Thêm lượt bấm không chữa được độ lệch đó: một nghìn lượt bấm lệch vẫn lệch. Vấn đề là ai bấm, không phải bấm có thật không - lượt dislike phần lớn là thật; và phiên bản prompt ghi được cạnh mỗi lượt, như bản ghi log trong bài. Kết hợp với tín hiệu ngầm (người dùng sửa tay, hỏi lại, bỏ đi) và việc lấy mẫu log để chấm chủ động. Mô hình không tự chỉnh theo nút bấm.",
      },
      {
        question: "Người dùng sửa tay bản nháp email do hệ thống viết trước khi gửi. Tín hiệu này có giá trị gì?",
        options: [
          "Khoảng cách giữa bản nháp và bản gửi cho thấy mô hình sai ở đâu",
          "Không có giá trị, vì người dùng sửa theo sở thích cá nhân của họ",
          "Chỉ dùng được để tính số từ trung bình của các email người dùng gửi",
          "Là bằng chứng hệ thống đang chạy tốt vì người dùng vẫn dùng bản nháp",
        ],
        correct: 0,
        explanation:
          "Bản sửa tay là một dạng nhãn miễn phí: người dùng vừa viết ra câu trả lời họ muốn. Đo mức sửa (nhiều hay ít) cho một chỉ số chất lượng ngầm; đọc các bản sửa nhiều cho biết lỗi lặp lại. Có phần sửa theo sở thích, nhưng lỗi hệ thống sẽ hiện ra thành mẫu lặp. Vẫn dùng bản nháp không có nghĩa bản nháp tốt.",
      },
      {
        question:
          "Tuần này chấm hai mẫu: 200 lượt chọn ngẫu nhiên (30 trượt) và 50 lượt bị chê (35 trượt). Đoạn mã báo cáo in ra gì, và đó có phải tỷ lệ lỗi chung không?\n```\nconst ngauNhien = { cham: 200, truot: 30 };\nconst biChe = { cham: 50, truot: 35 };\nconst tyLe = (ngauNhien.truot + biChe.truot) / (ngauNhien.cham + biChe.cham);\nconsole.log(Math.round(tyLe * 100) + \"%\");\n```",
        options: [
          "In 26%, con số bị thổi lên; tỷ lệ chung là 15% (= 30 ÷ 200)",
          "In 26%, và đó là ước lượng tốt hơn vì 250 lượt nhiều hơn 200",
          "In 15% (= 30 ÷ 200), vì mã chỉ cộng các lượt chọn ngẫu nhiên",
          "In 70% (= 35 ÷ 50), chỉ tính phần lượt bị chê",
        ],
        correct: 0,
        explanation:
          "(30 + 35) ÷ (200 + 50) = 65 ÷ 250 = 0,26, nên mã in 26%. Nhưng 50 lượt bị chê được chọn chính vì chúng có vấn đề - tỷ lệ trượt của chúng là 70% - nên gộp vào mẫu số là thổi phồng tỷ lệ lỗi chung. Chỉ phần chọn ngẫu nhiên ước lượng được tỷ lệ chung: 30 ÷ 200 = 15%. Thêm lượt không làm ước lượng tốt hơn nếu chúng được chọn có chủ đích; phần bị chê dùng để đọc và tìm nguyên nhân, không dùng để tính tỷ lệ.",
      },
      {
        question: "Điểm giám khảo trên mẫu log hằng tuần: 88, 87, 88, 84, 82, 79. Chưa ai đổi prompt. Đây là dấu hiệu gì?",
        options: [
          "Trôi chất lượng: dữ liệu hay câu hỏi đầu vào đang đổi",
          "Dao động bình thường giữa các tuần, không cần xem xét gì",
          "Giám khảo đã hỏng, cần thay giám khảo khác ngay lập tức",
          "Người dùng đã quen tính năng nên bắt đầu khó tính hơn",
        ],
        correct: 0,
        explanation:
          "Ba tuần liên tiếp đi xuống, không có thay đổi phía bạn, là mẫu hình của trôi (drift): câu hỏi mới, tài liệu lỗi thời, hoặc thay đổi phía mô hình. Cần đọc các ca trượt để tìm nguyên nhân. Giám khảo có thể là nguyên nhân nhưng phải kiểm bằng nhãn người trước khi kết luận; và người dùng không chấm ở đây - giám khảo chấm.",
      },
      {
        question: "Tìm được 12 ca lỗi thật từ log tuần này. Nên làm gì với chúng?",
        options: [
          "Gắn nhãn đúng rồi thêm vào bộ vàng, phần giữ kín hoặc phần viết",
          "Sửa prompt cho 12 ca này đạt, rồi xoá chúng khỏi log cho gọn gàng",
          "Chép cả 12 ca vào prompt làm ví dụ để mô hình không sai lần nữa",
          "Không làm gì, vì 12 ca trên 350.000 lượt mỗi tuần là quá nhỏ",
        ],
        correct: 0,
        explanation:
          "Mỗi ca lỗi thật là một ca kiểm thử bộ vàng đang thiếu. Thêm nó vào (sau khi che dữ liệu cá nhân và gắn nhãn đúng) thì CI sẽ bắt lỗi đó nếu nó quay lại. Chỉ sửa prompt mà không thêm ca là không có gì ngăn tái phát. Nhồi ví dụ vào prompt làm prompt phình và không đo được gì.",
      },
    ],
    keyTakeaways: [
      "Eval trong CI so phiên bản với phiên bản; chỉ phép đo trên lưu lượng thật mới cho biết chất lượng với câu hỏi của tuần này.",
      "Phản hồi tường minh ít và lệch; kết hợp với tín hiệu ngầm như sửa tay, hỏi lại.",
      "Tỷ lệ lỗi chung chỉ tính trên mẫu ngẫu nhiên; lượt bị chê lấy thêm để đọc, không gộp vào mẫu số.",
      "Theo dõi điểm theo tuần; đi xuống liên tục khi không đổi gì là trôi.",
      "Mỗi ca lỗi thật, sau khi che PII và gắn nhãn, đi vào bộ vàng.",
    ],
    practicePrompt: {
      question: "Nhóm muốn lưu toàn bộ log hội thoại để chấm và đưa vào bộ vàng. Điều gì phải làm trước?",
      options: [
        "Che thông tin cá nhân và giới hạn thời gian lưu, quyền truy cập log",
        "Xin mô hình xác nhận là nội dung log không chứa thông tin nhạy cảm",
        "Lưu nguyên văn để nhãn chính xác nhất, xử lý quyền riêng tư về sau",
        "Chỉ lưu những lượt bị dislike vì người dùng đã đồng ý khi bấm nút",
      ],
      correct: 0,
      explanation:
        "Log hội thoại thường chứa tên, số điện thoại, nội dung nội bộ. Che PII trước khi lưu hay đưa vào bộ vàng, giới hạn ai đọc được và giữ bao lâu, theo quy định bảo vệ dữ liệu áp dụng cho bạn. Hỏi mô hình không phải phép kiểm; bấm dislike không phải đồng ý cho lưu dữ liệu.",
    },
    summary: {
      keyIdea: "Sau ra mắt, eval tiếp tục trên dữ liệu thật: phản hồi, mẫu log, theo dõi trôi, và nuôi bộ vàng bằng lỗi thật.",
      formula: "Log (đã che PII) → lấy mẫu → chấm → theo dõi theo tuần → ca lỗi vào bộ vàng → CI bắt lần sau.",
      commonMistake: "Tin eval CI xanh nghĩa là hệ thống vẫn tốt, trong khi bộ vàng không còn giống câu hỏi thật.",
      action: "Lập lịch hằng tuần: lấy 200 lượt ngẫu nhiên và mọi lượt bị chê, chấm, và thêm ca lỗi vào bộ vàng.",
    },
    application: {
      title: "Làm ngay hôm nay",
      message:
        "Thêm vào tính năng một tín hiệu phản hồi rẻ nhất có thể (nút hữu ích / không hữu ích, hoặc ghi lại khi người dùng sửa bản nháp). Lên lịch mỗi tuần đọc 20 lượt bị chê và chuyển ít nhất 3 ca thành ca bộ vàng.",
      secondary: "Cả chặng nối thành một vòng: bộ vàng → bộ chấm → CI → log → bộ vàng.",
    },
    sections: [
      {
        type: "lead",
        text: "Ngày ra mắt là ngày bộ vàng bắt đầu cũ đi: người dùng hỏi những thứ bạn chưa nghĩ tới, tài liệu trong kho thay đổi, và mô hình phía nhà cung cấp có thể đổi theo.\nBài cuối trả lời: đo chất lượng trên lưu lượng thật bằng tín hiệu nào, lấy mẫu thế nào cho con số không lệch, và đưa lỗi thật về bộ vàng ra sao.",
      },
      { type: "heading", text: "Mỗi nguồn tín hiệu lệch theo một kiểu, nên cần cả ba" },
      {
        type: "list",
        items: [
          "Phản hồi tường minh (explicit feedback): nút hữu ích / không hữu ích, báo lỗi. Thường chỉ một phần nhỏ lượt có phản hồi, và lệch về người đang bực - chuông báo sớm, không phải phép đo đại diện.",
          "Tín hiệu ngầm (implicit signals): người dùng sửa tay bản nháp, bấm tạo lại câu trả lời, hỏi lại cùng ý, chuyển sang gặp nhân viên, bỏ đi giữa chừng. Có trên mọi lượt nhưng nhiễu: bỏ đi có thể chỉ vì đã có câu trả lời.",
          "Chấm chủ động: lấy mẫu log và chấm. Log không có nhãn kỳ vọng, nên chỉ áp được nguyên xi những phép kiểm không cần đáp án (JSON hợp lệ, từ cấm, độ dài) và tiêu chí giám khảo tự đủ (\"chỉ dùng thông tin trong tài liệu truy xuất\"); quy tắc \"phải chứa\" cần người gắn nhãn trước. Đắt nhất, nhưng là nguồn duy nhất cho một tỷ lệ lỗi so được giữa các tuần.",
        ],
      },
      {
        type: "code",
        language: "json",
        caption: "Một bản ghi log đủ để chấm lại và truy vết (đã che PII)",
        code: `{
  "id": "turn-8f21",
  "thoi_gian": "2026-09-20T09:14:03Z",
  "phien_ban_prompt": "chinh-sach-v14",
  "mo_hinh": "<ten-mo-hinh>@<phien-ban>",
  "dau_vao": "làm từ xa được mấy ngày/tuần vậy [TEN]",
  "tai_lieu_truy_xuat": ["qd-lam-viec-tu-xa-2024.pdf#3"],
  "dau_ra": "Bạn được làm từ xa tối đa 2 ngày mỗi tuần...",
  "phan_hoi": "khong_huu_ich",
  "nguoi_dung_sua": null
}`,
      },
      {
        type: "paragraph",
        text: "**Hai trường hay bị quên là phiên bản prompt và phiên bản mô hình.** Không có chúng thì khi điểm tụt, bạn không biết tụt từ lúc nào và do thay đổi nào. Tài liệu truy xuất cũng cần lưu: bản ghi trên cho thấy hệ thống đã trả lời từ tệp quy định năm 2024 - nếu công ty đã có bản mới hơn, đó là chỗ bắt đầu tìm.\n**Mẫu ngẫu nhiên để ước lượng, mẫu có chủ đích để tìm lỗi - đừng trộn hai thứ.** 200 lượt chọn ngẫu nhiên cho một tỷ lệ lỗi không lệch; nếu tỷ lệ lỗi thật quanh 15%, độ lệch chuẩn của nó khoảng √(0,15 × 0,85 ÷ 200) ≈ 2,5 điểm. Lượt bị chê và nhóm rủi ro cao thì lấy thêm để đọc và tìm nguyên nhân, nhưng chúng được chọn chính vì có vấn đề: gộp vào mẫu số là thổi phồng tỷ lệ lỗi chung.\n**Đọc xu hướng, không đọc một tuần.** Với nhiễu cỡ ±2,5 điểm, tuần này kém tuần trước 2 điểm chưa nói gì; ba bốn tuần liên tiếp cùng đi xuống mới là tín hiệu. Vì thế điểm mẫu log được vẽ theo tuần chứ không báo thành một con số.",
      },
      {
        type: "callout",
        label: "Trôi chất lượng (drift) có ba nguồn",
        text: "**Đầu vào đổi**: người dùng bắt đầu hỏi loại câu mới. **Dữ liệu đổi**: tài liệu trong kho lỗi thời hoặc có bản mới. **Mô hình đổi**: một tên mô hình chung (alias) có thể được nhà cung cấp trỏ sang bản mới. Ghim phiên bản cụ thể (snapshot) khi nhà cung cấp cho phép thì loại được nguồn thứ ba; khi cố ý nâng phiên bản, cho nó qua cổng CI như mọi thay đổi khác. Hai nguồn đầu không ghim được - chỉ mẫu log chấm đều đặn mới thấy.",
      },
      {
        type: "comparison",
        left: { label: "Eval trước ra mắt", text: "Bộ vàng cố định, so giữa các phiên bản. Trả lời: bản mới có tệ hơn bản cũ không?" },
        right: { label: "Eval sau ra mắt", text: "Mẫu từ log thật, theo dõi theo thời gian. Trả lời: hệ thống có còn tốt với câu hỏi hôm nay không?" },
      },
      { type: "heading", text: "Một lỗi thật chưa thành ca kiểm thử thì sẽ quay lại" },
      {
        type: "paragraph",
        text: "**Thêm ca trước, sửa sau - và chọn cho ca một vai.** Bộ vàng có hai phần (bài 2): phần viết, được nhìn khi chỉnh prompt, và phần giữ kín, chỉ chạy để chấm. Ca lỗi tìm được trong mẫu log, sau khi che PII và gắn nhãn kỳ vọng, vào bộ vàng trước khi ai sửa gì. Nếu bạn sẽ dùng nó để chỉnh prompt, đặt nó vào phần viết: bạn thấy nó trượt trên bản cũ và đạt trên bản sửa, và từ đó CI giữ cho nó không quay lại. Nếu muốn nó là phép đo trung thực, đặt vào phần giữ kín và đừng nhìn nó lúc sửa - một ca đã được sửa riêng cho đạt thì không còn đo được gì.\n**Bộ vàng không nói bản mới tốt hơn với người dùng.** Nó chỉ nói bản mới không tệ hơn trên những câu đã biết. Để so hai phiên bản trên lưu lượng thật, cho bản mới nhận một phần nhỏ lưu lượng trước (canary, ví dụ 5%), so các chỉ số trực tuyến như tỷ lệ bị chê và tỷ lệ bấm tạo lại với phần còn lại, và có sẵn đường quay về bản cũ (rollback) nếu chúng xấu đi.",
      },
      {
        type: "closing",
        lines: [
          "Evals không phải một việc làm một lần - nó là vòng lặp nuôi bằng lỗi thật.",
          "Câu hỏi của tuần sau chưa ai viết ra; log thật là nơi duy nhất bạn đọc được chúng trước khi chúng thành khiếu nại.",
        ],
      },
    ],
  },
];
