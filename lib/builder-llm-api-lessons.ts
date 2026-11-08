import type { Lesson } from "./lesson-types";

// Chặng 44 "Gọi LLM qua API: token, chi phí và độ tin cậy" (ids 1860-1865,
// professional track). Chặng mở đầu dải "AI ứng dụng trong doanh nghiệp" cho
// người xây hệ thống: XÂY sản phẩm có LLM bên trong, không phải dùng AI để viết
// mã (việc đó là chặng 1261-1280).
//
// Cố ý không gắn với SDK nào: request/response viết ở dạng HTTP/JSON chung, tên
// trường khác nhau giữa nhà cung cấp được nói rõ trong bài. Mọi giá tiền đều là
// GIÁ GIẢ ĐỊNH để tập tính - giá thật đổi liên tục.

export const BUILDER_LLM_API_LESSONS: Lesson[] = [
  {
    id: 1860,
    slug: "llm-nhin-tu-phia-api",
    title: "LLM API, Bài 1: Mô hình ngôn ngữ nhìn từ phía API",
    subtitle: "Token, cửa sổ ngữ cảnh, không trạng thái và nhiệt độ - bốn thứ quyết định mọi lời gọi.",
    duration: "10 phút",
    difficulty: "Trung bình",
    emoji: "🧠",
    track: "professional",
    whyItMatters:
      "Từ phía giao diện chat, mô hình có vẻ nhớ bạn và đọc chữ như người. Từ phía API thì khác: nó đếm token, quên sạch sau mỗi lời gọi, và trả lời ngẫu nhiên có kiểm soát. Không nắm bốn điều này, bạn sẽ thiết kế sai từ chỗ lưu lịch sử tới chỗ tính tiền.",
    openingQuestion:
      "Người dùng chat 20 lượt với bot của bạn. Ở lượt 21, ứng dụng gửi lên API những gì để mô hình còn nhớ ngữ cảnh?",
    openingOptions: [
      "Chỉ câu hỏi lượt 21, vì máy chủ nhà cung cấp đã giữ phiên hội thoại",
      "Câu hỏi lượt 21 kèm mã phiên, để API tự tra lại 20 lượt trước",
      "Toàn bộ lịch sử cần thiết cộng câu hỏi mới, trong cùng lời gọi",
      "Chỉ bản tóm tắt do mô hình tự lưu ở lượt 20 trên máy chủ",
    ],
    correctOption: 2,
    explanation:
      "API của mô hình ngôn ngữ về bản chất là không trạng thái (stateless): mỗi lời gọi độc lập, mô hình chỉ thấy đúng những gì nằm trong lời gọi đó. Muốn nó \"nhớ\" 20 lượt trước, ứng dụng phải gửi lại lịch sử - toàn bộ hoặc một bản rút gọn do chính ứng dụng quản lý. Hệ quả trực tiếp: hội thoại càng dài thì mỗi lượt càng nhiều token vào, càng đắt và càng chậm, và tới một lúc chạm trần cửa sổ ngữ cảnh. Một số nhà cung cấp có tính năng lưu hội thoại phía máy chủ, nhưng đó là lớp tiện ích bọc ngoài; bên dưới mô hình vẫn đọc lại toàn bộ ngữ cảnh mỗi lượt và bạn vẫn trả tiền cho nó.",
    diagram: [
      { label: "Văn bản được tách thành token", arrow: true },
      { label: "Lịch sử + câu hỏi mới gửi trong một lời gọi", arrow: true },
      { label: "Mô hình sinh token ra, lấy mẫu theo nhiệt độ", arrow: true },
      { label: "Ứng dụng tự lưu lịch sử cho lượt sau" },
    ],
    realWorldExample: {
      company: "OpenAI: Chat Completions và Responses API",
      description:
        "Chat Completions API của OpenAI không giữ hội thoại: tài liệu hướng dẫn gửi lại các tin trước trong mảng messages ở mỗi lời gọi. Responses API ra sau cho phép trỏ tới phản hồi trước bằng previous_response_id để máy chủ tự nối chuỗi, nhưng tài liệu nói rõ token của các lượt trước trong chuỗi vẫn được tính là token vào. Lưu phía máy chủ đỡ việc cho lập trình viên; nó không làm lượt thứ 30 rẻ đi.",
    },
    quiz: [
      {
        question: "Đoạn mã này in ra gì?\n```\nconst SYSTEM = 300;\nconst MOI_TIN = 50;\nconst luot = 5;\n\nconst vao = SYSTEM + (luot - 1) * 2 * MOI_TIN + MOI_TIN;\nconsole.log(vao);\n```",
        options: [
          "350 (= 300 + 50, như thể API tự nhớ)",
          "750 (= 300 + 4 × 2 × 50 + 50, đủ 4 cặp cũ)",
          "550 (= 300 + 4 × 50 + 50, bỏ sót câu trả lời cũ)",
          "800 (= 300 + 5 × 2 × 50, tính cả cặp lượt 5 chưa có)",
        ],
        correct: 1,
        explanation:
          "Lượt 5 gửi system prompt (300), bốn cặp hỏi-đáp của lượt 1-4 (4 × 2 × 50 = 400) và câu hỏi mới (50): 750 token vào. Bỏ sót câu trả lời cũ của mô hình (550) là lỗi hay gặp khi tự lưu lịch sử - mô hình sẽ không biết mình đã nói gì. 350 là con số của một API có trạng thái, thứ LLM API không phải. 800 đếm luôn câu trả lời của lượt 5, thứ chưa tồn tại lúc gửi.",
      },
      {
        question: "Cửa sổ ngữ cảnh (context window) giới hạn điều gì?",
        options: [
          "Tổng token của đầu vào cộng đầu ra trong một lời gọi",
          "Số lời gọi mỗi phút mà một khoá API được phép gửi lên",
          "Số lượt hội thoại tối đa máy chủ lưu cho mỗi người dùng",
          "Chỉ số token đầu ra, còn đầu vào dài bao nhiêu cũng được",
        ],
        correct: 0,
        explanation:
          "Cửa sổ ngữ cảnh là lượng token tối đa mô hình xử lý trong một lời gọi, gồm cả phần bạn gửi lên và phần nó sinh ra. Số lời gọi mỗi phút là giới hạn tốc độ (rate limit), một thứ khác. Cửa sổ đếm token trong một lời gọi, không đếm lượt được lưu: kể cả khi nhà cung cấp có tính năng lưu hội thoại phía máy chủ, các lượt cũ vẫn được nạp lại vào ngữ cảnh và vẫn chiếm chỗ trong cùng cái trần đó.",
      },
      {
        question: "Vì sao chi phí mỗi lượt chat tăng dần khi hội thoại dài ra?",
        options: [
          "Vì nhà cung cấp tính giá luỹ tiến theo số lượt trong phiên",
          "Vì mô hình trả lời dài hơn khi nó đã quen với người dùng",
          "Mỗi lượt gửi lại lịch sử, nên token vào tăng theo từng lượt",
          "Vì cửa sổ ngữ cảnh tự mở rộng và mỗi lần mở rộng đều bị tính phí",
        ],
        correct: 2,
        explanation:
          "Không trạng thái nghĩa là mô hình đọc lại toàn bộ lịch sử ở mỗi lượt. Lượt 1 gửi một tin, lượt 20 gửi lại 19 cặp hỏi-đáp cộng câu hỏi mới - token vào tăng tuyến tính mỗi lượt, tổng chi phí cả hội thoại tăng gần như bình phương. Cách xử lý là cắt bớt, tóm tắt phần cũ, hoặc dùng prompt caching cho phần tiền tố cố định.",
      },
      {
        question: "Đặt nhiệt độ (temperature) = 0 cho tác vụ trích xuất dữ liệu có tác dụng gì?",
        options: [
          "Đảm bảo đầu ra đúng sự thật, vì mô hình không còn sáng tạo",
          "Giảm độ ngẫu nhiên khi chọn token, đầu ra ổn định hơn",
          "Làm mô hình trả lời nhanh gấp đôi vì bỏ bước lấy mẫu",
          "Tắt hẳn giới hạn max tokens để câu trả lời không bị cắt",
        ],
        correct: 1,
        explanation:
          "Nhiệt độ điều chỉnh độ phân tán khi lấy mẫu token kế tiếp: thấp thì bám lựa chọn xác suất cao nhất, cao thì đa dạng hơn. Nhiệt độ 0 làm đầu ra ổn định hơn (nhiều hệ thống vẫn không đảm bảo giống hệt từng ký tự), nhưng không làm mô hình đúng hơn - một câu sai có xác suất cao vẫn được chọn đều đặn. Nó cũng không đổi tốc độ hay max tokens.",
      },
      {
        question: "Hội thoại sắp chạm trần cửa sổ ngữ cảnh. Cách xử lý hợp lý nhất?",
        options: [
          "Giữ các lượt gần đây, tóm tắt phần cũ thành một đoạn ngắn",
          "Tăng max tokens thật cao để mô hình chứa thêm lịch sử",
          "Xoá system prompt để lấy thêm chỗ trống cho lịch sử",
          "Bỏ lịch sử, vì mô hình đã tự học được người dùng rồi",
        ],
        correct: 0,
        explanation:
          "Chiến lược phổ biến là cửa sổ trượt cộng tóm tắt: giữ nguyên vài lượt gần nhất, nén phần cũ thành bản tóm tắt do ứng dụng lưu. Tăng max tokens chỉ nới phần đầu ra và còn ăn thêm chỗ của đầu vào. Xoá system prompt làm mất luật chơi. Mô hình không học gì từ lời gọi của bạn trong lúc chạy - không có lịch sử thì nó không biết gì cả.",
      },
    ],
    keyTakeaways: [
      "Mọi giới hạn và mọi đồng tiền đều tính bằng token, không bằng từ.",
      "API không trạng thái: ứng dụng tự lưu và tự gửi lại lịch sử mỗi lượt.",
      "Cửa sổ ngữ cảnh chứa cả đầu vào lẫn đầu ra của một lời gọi.",
      "Nhiệt độ thấp cho đầu ra ổn định, không cho đầu ra đúng hơn.",
      "Hội thoại dài cần chiến lược cắt hoặc tóm tắt lịch sử ngay từ thiết kế.",
    ],
    practicePrompt: {
      question: "Bạn cần mô hình viết 5 phương án tiêu đề quảng cáo khác nhau cho cùng một sản phẩm. Nên chỉnh gì?",
      options: [
        "Nhiệt độ 0 và gọi 5 lần, vì nhiệt độ thấp cho chất lượng cao nhất",
        "Nhiệt độ vừa phải, xin 5 phương án trong một lời gọi hoặc gọi vài lần",
        "Nhiệt độ 0 và thêm câu \"hãy sáng tạo\" vào system prompt là đủ",
        "Tăng max tokens gấp năm lần, vì độ đa dạng phụ thuộc độ dài đầu ra",
      ],
      correct: 1,
      explanation:
        "Việc cần đa dạng thì cần độ ngẫu nhiên khi lấy mẫu. Nhiệt độ 0 gọi 5 lần dễ ra 5 kết quả gần giống nhau. Câu \"hãy sáng tạo\" giúp một phần nhưng không thay được tham số lấy mẫu. Max tokens chỉ là trần độ dài, không đổi độ đa dạng.",
    },
    summary: {
      keyIdea: "Từ phía API, mô hình là hàm không trạng thái: nhận token, trả token, lấy mẫu theo nhiệt độ.",
      formula: "Token vào lượt n ≈ system prompt + lịch sử n−1 lượt + câu hỏi mới; phải ≤ cửa sổ ngữ cảnh − max tokens.",
      commonMistake: "Tưởng nhà cung cấp nhớ hội thoại hộ mình, rồi bất ngờ vì chi phí tăng theo số lượt.",
      action: "Đo số token vào của lượt 1, lượt 10, lượt 30 trong bot của bạn và vẽ nó thành đường.",
    },
    application: {
      title: "Làm ngay hôm nay",
      message:
        "Ghi log số token vào và ra của mỗi lời gọi trong ứng dụng của bạn (hầu hết API trả về trường usage). Một tuần sau, bạn sẽ biết hội thoại nào đang đắt dần lên.",
      secondary: "Bài sau: mổ xẻ cấu trúc một lời gọi - vai trò, lịch sử, max tokens và lý do dừng.",
    },
    sections: [
      {
        type: "lead",
        text: "Chặng này dạy bạn gọi mô hình ngôn ngữ lớn (LLM) từ mã như một kỹ sư: mỗi lời gọi tốn bao nhiêu, chậm bao lâu, hỏng ra sao.\nBài đầu đặt nền bằng một hình ảnh: từ phía API, mô hình là một hàm nhận một dãy token và trả một dãy token, không giữ gì giữa hai lần gọi. Lưu lịch sử ở đâu, cắt bớt thế nào, tính tiền ra sao - các bài sau đều suy ra từ hình ảnh đó.",
      },
      {
        type: "feynman",
        title: "Gọi món qua tổng đài không nhớ bạn",
        intro: "Hình dung bạn đặt đồ ăn qua một tổng đài mà mỗi cuộc gọi lại gặp một nhân viên mới, không có sổ ghi chép nào.",
        columns: ["Khái niệm", "Tổng đài đặt món", "LLM API"],
        rows: [
          ["Không trạng thái", "Mỗi cuộc gọi gặp người mới, phải đọc lại cả đơn", "Mỗi lời gọi phải gửi lại lịch sử hội thoại"],
          ["Token", "Tính cước theo từng giây nói", "Tính tiền theo từng mẩu văn bản vào và ra"],
          ["Cửa sổ ngữ cảnh", "Cuộc gọi dài quá thì bị ngắt", "Tổng token vào cộng ra có trần cứng"],
          ["Nhiệt độ", "Nhân viên đọc đúng kịch bản hay tự ứng biến", "Lấy mẫu chắc chắn hay đa dạng"],
        ],
        oneLiner: "LLM API là một tổng đài không nhớ bạn: muốn nó biết gì, mỗi lần gọi phải nói lại, và nói bao nhiêu trả tiền bấy nhiêu.",
      },
      { type: "heading", text: "Mô hình đọc token, và mọi giới hạn đều đếm bằng token" },
      {
        type: "paragraph",
        text: "**Token là gì.** Trước khi tới mô hình, văn bản đi qua bộ tách từ (tokenizer). Bộ này có một từ vựng cố định, cỡ vài chục nghìn tới vài trăm nghìn mẩu, được chọn lúc huấn luyện sao cho chuỗi hay gặp thành một mẩu: một từ tiếng Anh phổ biến thường là một token, còn từ hiếm bị cắt thành vài mảnh. Mô hình chỉ thấy dãy số hiệu của các mẩu đó, và sinh đầu ra cũng từng token một.\n**Vì sao tiếng Việt thường tốn hơn.** Dữ liệu dựng bộ tách từ thường nghiêng về tiếng Anh, nên ít chuỗi tiếng Việt được gộp thành một mẩu, và chữ có dấu chiếm nhiều byte hơn trong UTF-8. Cùng một ý, bản tiếng Việt thường ra nhiều token hơn bản tiếng Anh; chênh bao nhiêu tuỳ bộ tách từ.\n**Hệ quả cho mã.** Cửa sổ ngữ cảnh, max tokens và giá đều tính bằng token, nên ước lượng bằng token chứ không bằng từ hay ký tự. Mỗi nhà cung cấp có bộ tách từ riêng, nên cùng một câu cho số token khác nhau giữa các mô hình; con số chính xác nằm ở trường usage trong phản hồi.",
      },
      { type: "heading", text: "Không trạng thái: lịch sử là việc của bạn" },
      {
        type: "code",
        language: "javascript",
        runnable: true,
        caption: "Giả định 60 token mỗi tin, system prompt 400. Mỗi lượt gửi lại mọi cặp hỏi-đáp cũ, nên token vào của một lượt tăng đều, còn tổng cả hội thoại tăng theo bình phương số lượt: 66.000 token, gần gấp năm lần con số 30 × 460 = 13.800 mà người ta hay nhẩm.",
        code: `const SYSTEM = 400;   // token của system prompt, gửi ở mọi lượt
const MOI_TIN = 60;   // giả định mỗi tin (hỏi hoặc đáp) 60 token
let tongVao = 0;

for (let luot = 1; luot <= 30; luot++) {
  // lịch sử: (luot - 1) cặp hỏi-đáp trước đó, cộng câu hỏi mới
  const vao = SYSTEM + (luot - 1) * 2 * MOI_TIN + MOI_TIN;
  tongVao += vao;
  if (luot === 1 || luot === 10 || luot === 30) {
    console.log("Lượt " + luot + ": " + vao + " token vào");
  }
}
console.log("Cả hội thoại: " + tongVao + " token vào");
// → Lượt 1: 460 token vào
// → Lượt 10: 1540 token vào
// → Lượt 30: 3940 token vào
// → Cả hội thoại: 66000 token vào`,
      },
      {
        type: "paragraph",
        text: "**Vì sao mô hình không nhớ.** Ở mỗi lời gọi, mô hình tính token kế tiếp từ đúng dãy token nằm trong lời gọi đó; xong lời gọi, không còn gì được giữ lại cho lượt sau. \"Trí nhớ\" của một chatbot thực ra là ứng dụng lưu lịch sử rồi gửi lại. Vì thế lượt 30 ở trên mang theo 29 cặp hỏi-đáp và tốn gần gấp chín lần lượt 1 (3.940 so với 460 token), dù người dùng chỉ gõ một câu ngắn.\n**Giới hạn của bức tranh này.** Một số nhà cung cấp có API lưu hội thoại phía máy chủ, hoặc prompt caching để xử lý lại phần đầu prompt rẻ hơn. Cả hai là lớp tiện ích: lịch sử vẫn nằm trong ngữ cảnh của mỗi lượt, vẫn chiếm chỗ trong cửa sổ ngữ cảnh và thường vẫn được tính tiền - rẻ hơn nếu trúng cache, không phải miễn phí.",
      },
      {
        type: "paragraph",
        text: "**Cửa sổ ngữ cảnh chứa cả hai chiều.** Context window là trần số token của một lời gọi, tính cả phần gửi lên lẫn phần mô hình sinh ra. Lịch sử càng dài thì chỗ còn lại cho câu trả lời càng ít.\n**Max tokens là trần, không phải mục tiêu.** Tham số này giới hạn token đầu ra của riêng lời gọi đó. Mô hình không cố viết cho đủ con số; nó viết tới khi xong hoặc bị cắt ngang.\n**Nhiệt độ chỉnh cách lấy mẫu, không chỉnh sự thật.** Ở mỗi bước, mô hình cho ra một phân bố xác suất trên mọi token có thể đi tiếp. Nhiệt độ (temperature) làm phân bố đó nhọn hơn (thấp) hoặc phẳng hơn (cao) trước khi bốc một token. Gần 0, mô hình gần như luôn chọn token có xác suất cao nhất, nên đầu ra ổn định giữa các lần gọi - nhưng một câu sai mà có xác suất cao vẫn được chọn đều đặn. Nhiều hệ thống cũng không bảo đảm nhiệt độ 0 cho kết quả giống hệt từng ký tự. Việc cần đa dạng, như viết nhiều phương án tiêu đề, thì cần nhiệt độ cao hơn.",
      },
      {
        type: "callout",
        label: "Sai lầm thường gặp: nới max tokens khi sắp chạm trần",
        text: "Khi hội thoại sắp chạm trần cửa sổ ngữ cảnh, tăng max tokens không giúp gì: nó chỉ nới phần đầu ra, và vì cửa sổ chứa cả hai chiều nên còn lấy thêm chỗ của lịch sử. Cách hay dùng là cửa sổ trượt cộng tóm tắt: giữ nguyên vài lượt gần nhất, nén phần cũ thành một đoạn ngắn do ứng dụng lưu. Cái giá là chi tiết của phần cũ có thể mất - một con số khách nhắc ở lượt 3 có thể không còn trong bản tóm tắt.",
      },
      {
        type: "closing",
        lines: [
          "Chi phí tăng theo lượt, trần cửa sổ ngữ cảnh và việc phải tự lưu lịch sử không phải ba vấn đề riêng - cả ba cùng một gốc là lời gọi không giữ gì lại.",
          "Bài sau mở một lời gọi ra từng trường: vai trò, lịch sử, max tokens và lý do dừng.",
        ],
      },
    ],
  },
  {
    id: 1861,
    slug: "cau-truc-mot-loi-goi-llm",
    title: "LLM API, Bài 2: Cấu trúc một lời gọi",
    subtitle: "Vai trò system, user, assistant; max tokens; và đọc lý do dừng trước khi tin câu trả lời.",
    duration: "11 phút",
    difficulty: "Trung bình",
    emoji: "📦",
    track: "professional",
    whyItMatters:
      "Phần lớn lỗi tích hợp LLM không nằm ở mô hình mà ở lời gọi: đặt chỉ dẫn sai vai trò, quên lịch sử, đặt max tokens quá thấp rồi lưu một câu trả lời bị cắt giữa chừng như thể nó hoàn chỉnh. Đọc được request và response là kỹ năng nền cho mọi bài sau.",
    openingQuestion:
      "Phản hồi từ API có nội dung trông bình thường, nhưng trường lý do dừng ghi \"max_tokens\". Ứng dụng nên làm gì?",
    openingOptions: [
      "Coi là hoàn chỉnh, vì mô hình đã trả lời và trạng thái HTTP là 200",
      "Coi là bị cắt: không lưu như kết quả cuối, xử lý lại hoặc báo lỗi",
      "Gửi lại y hệt lời gọi đó, vì lần sau mô hình sẽ tự viết ngắn hơn",
      "Bỏ qua trường đó, vì lý do dừng chỉ dùng để thống kê phía nhà cung cấp",
    ],
    correctOption: 1,
    explanation:
      "HTTP 200 chỉ nói lời gọi thành công, không nói câu trả lời hoàn chỉnh. Lý do dừng (stop reason, có nơi gọi là finish reason) cho biết vì sao mô hình ngừng sinh: tự kết thúc, chạm trần max tokens, gặp chuỗi dừng, hay muốn gọi công cụ. \"max_tokens\" nghĩa là câu trả lời bị cắt - một JSON bị cắt sẽ không parse được, một bản tóm tắt bị cắt sẽ thiếu kết luận. Ứng dụng phải kiểm trường này trước khi dùng kết quả: nâng max tokens, yêu cầu ngắn hơn, hoặc báo lỗi. Gửi lại y hệt thường ra kết quả y hệt.",
    diagram: [
      { label: "system: luật chơi và vai trò", arrow: true },
      { label: "messages: user / assistant xen kẽ", arrow: true },
      { label: "Tham số: model, max tokens, nhiệt độ", arrow: true },
      { label: "Phản hồi: nội dung + lý do dừng + usage" },
    ],
    realWorldExample: {
      company: "OpenAI: max_completion_tokens cho mô hình suy luận",
      description:
        "Khi OpenAI ra dòng mô hình suy luận o1 (2024), Chat Completions API dùng tham số max_completion_tokens thay cho max_tokens với các mô hình này, vì token suy luận ẩn cũng tính vào phần đầu ra. Tài liệu của họ cảnh báo: chạm trần khi mô hình còn đang suy luận thì phản hồi có thể không có chữ nào hiển thị, trong khi token vào và token suy luận vẫn bị tính tiền. Ứng dụng chỉ nhìn nội dung thấy một chuỗi rỗng khó hiểu; ứng dụng đọc lý do dừng thấy ngay \"length\".",
    },
    quiz: [
      {
        question: "Chỉ dẫn \"luôn trả lời bằng tiếng Việt, không bàn chuyện chính trị\" nên đặt ở đâu?",
        options: [
          "Trong system prompt, nơi đặt luật chơi cho cả hội thoại",
          "Trong tin nhắn assistant đầu tiên, để mô hình tưởng mình đã hứa",
          "Trong tin user đầu tiên, rồi bỏ khỏi lịch sử ở các lượt sau",
          "Trong tham số nhiệt độ, vì luật chơi là một dạng giới hạn lấy mẫu",
        ],
        correct: 0,
        explanation:
          "System prompt (lời nhắn hệ thống) là chỗ dành cho vai trò, luật chơi và định dạng áp dụng xuyên suốt, và được gửi ở mọi lời gọi. Đặt luật trong tin user đầu rồi cắt khỏi lịch sử thì từ lượt sau mô hình không còn thấy luật nữa - API không trạng thái. Luật trộn trong tin user cũng lẫn với nội dung người dùng gõ. Tên trường khác nhau: có API đặt system là tham số riêng, có API đặt nó như một message có role \"system\".",
      },
      {
        question: "Vai trò \"assistant\" trong mảng messages dùng để làm gì?",
        options: [
          "Chứa chỉ dẫn của lập trình viên, có quyền cao hơn tin nhắn của user",
          "Chứa các câu trả lời trước đó của mô hình trong lịch sử",
          "Đánh dấu tin nhắn do nhân viên chăm sóc khách hàng gõ tay",
          "Chứa kết quả trả về từ công cụ khi mô hình yêu cầu gọi",
        ],
        correct: 1,
        explanation:
          "Messages là lịch sử xen kẽ: user hỏi, assistant đáp. Gửi lại các lượt assistant cũ là cách mô hình \"nhớ\" mình đã nói gì. Chỉ dẫn của lập trình viên thuộc system. Kết quả công cụ có định dạng riêng (tool_result ở nơi này, role \"tool\" ở nơi khác) - chi tiết ở chặng về agent.",
      },
      {
        question: "Max tokens = 200 nghĩa là gì?",
        options: [
          "Mô hình sẽ cố viết đúng 200 token cho mỗi câu trả lời",
          "Đầu vào cộng đầu ra của lời gọi không quá 200 token",
          "Đầu ra dừng khi chạm 200 token, dù câu trả lời chưa xong",
          "Mỗi phút khoá API chỉ được sinh tối đa 200 token đầu ra",
        ],
        correct: 2,
        explanation:
          "Max tokens là trần cứng cho phần đầu ra của lời gọi này. Mô hình không nhắm tới con số đó - nó viết tới khi xong hoặc bị cắt. Muốn câu ngắn thì yêu cầu trong prompt; max tokens là rào an toàn chống chi phí và độ trễ vượt tầm, và khi nó cắt thì lý do dừng báo cho bạn biết.",
      },
      {
        question: "Ứng dụng đặt max_tokens = 20 và nhận phản hồi HTTP 200 dưới đây. Kết luận đúng?\n```\n{\n  \"content\": [\n    { \"type\": \"text\", \"text\": \"Tóm tắt: khách muốn đổi địa chỉ giao đơn 1024 sang\" }\n  ],\n  \"stop_reason\": \"max_tokens\",\n  \"usage\": { \"input_tokens\": 410, \"output_tokens\": 20 }\n}\n```",
        options: [
          "Đầu ra bị cắt ở trần 20 token; không lưu như bản tóm tắt",
          "Dùng được, vì có HTTP 200 và trong content đã có chữ",
          "Lời gọi bị cắt nên nhà cung cấp không tính tiền 410 + 20 token",
          "Mô hình tự dừng vì chưa biết địa chỉ mới, cần hỏi lại khách hàng",
        ],
        correct: 0,
        explanation:
          "stop_reason là max_tokens và output_tokens đúng bằng trần 20: câu dừng giữa chừng vì chạm trần, không phải vì mô hình nói xong. HTTP 200 chỉ nói lời gọi đã được xử lý. usage cho thấy cả 410 token vào và 20 token ra đều được đếm - lời gọi bị cắt vẫn tính tiền, nên ghi usage cho mọi lời gọi chứ không chỉ lời gọi dùng được. Nếu mô hình tự dừng để hỏi lại, lý do dừng sẽ là kết thúc tự nhiên kèm một câu hỏi, không phải max_tokens.",
      },
      {
        question: "Lý do dừng báo mô hình muốn gọi công cụ (tool use). Ứng dụng làm gì tiếp?",
        options: [
          "Hiển thị nội dung cho người dùng, vì đó là câu trả lời đã xong",
          "Chạy công cụ, gửi kết quả vào lời gọi tiếp theo cùng lịch sử",
          "Gọi lại y hệt với nhiệt độ 0 để mô hình trả lời thẳng",
          "Báo lỗi, vì mô hình không được tự ý đòi thêm dữ liệu",
        ],
        correct: 1,
        explanation:
          "Đây chưa phải câu trả lời cuối: mô hình dừng để chờ bạn chạy công cụ. Ứng dụng thực thi, rồi gửi lời gọi mới gồm lịch sử cũ, lượt assistant chứa yêu cầu gọi công cụ, và kết quả công cụ. Hiển thị ngay thì người dùng thấy câu trả lời dở. Vòng lặp này là nền của agent - chặng sau.",
      },
    ],
    keyTakeaways: [
      "system đặt luật chơi; messages là lịch sử user và assistant xen kẽ.",
      "Max tokens là trần cứng của đầu ra, không phải độ dài mục tiêu.",
      "HTTP 200 không có nghĩa là câu trả lời hoàn chỉnh - đọc lý do dừng.",
      "usage là số token do nhà cung cấp đếm; dùng nó để tính tiền.",
      "Tên trường khác nhau giữa nhà cung cấp; khái niệm thì giống nhau.",
    ],
    practicePrompt: {
      question: "Bạn muốn mô hình luôn trả lời theo đúng một định dạng mẫu. Cách nào ổn định nhất?",
      options: [
        "Mô tả định dạng trong system prompt, kèm một ví dụ mẫu ngắn",
        "Để nhiệt độ 0, vì đầu ra ổn định thì định dạng cũng sẽ ổn định",
        "Đặt max tokens đúng bằng độ dài mẫu để mô hình buộc phải khớp",
        "Nhắc lại định dạng ở cuối câu trả lời của assistant mỗi lượt trước",
      ],
      correct: 0,
      explanation:
        "Định dạng là luật chơi, thuộc system prompt; một ví dụ ngắn (few-shot) giúp mô hình bắt chước chính xác hơn mô tả suông. Nhiệt độ 0 chỉ làm ổn định cái mô hình đang có xu hướng viết. Max tokens chỉ cắt. Sửa lượt assistant cũ là làm giả lịch sử, khó bảo trì.",
    },
    summary: {
      keyIdea: "Một lời gọi = system + messages + tham số; một phản hồi = nội dung + lý do dừng + usage.",
      formula: "Dùng kết quả khi và chỉ khi: HTTP 2xx VÀ lý do dừng là kết thúc tự nhiên hoặc chuỗi dừng đã khai báo; tool use thì chạy công cụ rồi gọi tiếp.",
      commonMistake: "Chỉ đọc content và trạng thái HTTP, bỏ qua stop_reason và usage - hai trường nói câu trả lời có xong chưa và lời gọi tốn bao nhiêu.",
      action: "Thêm một nhánh xử lý cho mọi lý do dừng khác \"kết thúc tự nhiên\" trong mã gọi API của bạn.",
    },
    application: {
      title: "Làm ngay hôm nay",
      message:
        "Mở mã gọi LLM của bạn và tìm chỗ đọc phản hồi. Nếu nó chỉ lấy nội dung mà không nhìn lý do dừng, thêm kiểm tra đó trước tiên.",
      secondary: "Bài sau: bắt mô hình trả JSON đúng schema và kiểm tra nó bằng mã.",
    },
    sections: [
      {
        type: "lead",
        text: "Nhà cung cấp nào cũng có SDK riêng, nhưng bên dưới đều là một lời gọi HTTP gửi JSON và nhận JSON. Đọc được hai khối JSON đó thì đổi SDK hay đổi nhà cung cấp chỉ là đổi tên trường.\nBài này đọc từng phần của hai khối ấy để trả lời hai câu: trường nào quyết định mô hình thấy gì, và trường nào quyết định bạn có được dùng câu trả lời hay không.",
      },
      { type: "heading", text: "Request gói mọi thứ mô hình được thấy vào ba phần" },
      {
        type: "code",
        language: "json",
        caption: "Dạng chung của một request (tên trường khác nhau giữa nhà cung cấp). Câu \"Đổi địa chỉ giao được không?\" chỉ có nghĩa vì hai tin trước được gửi kèm - bỏ chúng đi, mô hình không biết đang nói về đơn nào.",
        code: `{
  "model": "ten-mo-hinh",
  "max_tokens": 500,
  "temperature": 0.2,
  "system": "Bạn là trợ lý hỗ trợ đơn hàng. Trả lời bằng tiếng Việt, tối đa 3 câu.",
  "messages": [
    { "role": "user", "content": "Đơn 1024 của tôi đang ở đâu?" },
    { "role": "assistant", "content": "Đơn 1024 đang ở kho Bình Dương, dự kiến giao thứ Năm." },
    { "role": "user", "content": "Đổi địa chỉ giao được không?" }
  ]
}`,
      },
      {
        type: "paragraph",
        text: "**Tham số.** model chọn mô hình; max_tokens (có API gọi là max_output_tokens hay max_completion_tokens) đặt trần đầu ra; temperature chỉnh cách lấy mẫu như bài trước.\n**Vai trò là nhãn trên một dãy token.** Phía nhà cung cấp, system và messages được ghép thành một dãy token duy nhất, mỗi đoạn mang dấu đánh dấu vai trò, rồi mô hình viết tiếp từ chỗ đánh dấu lượt của assistant (với các mô hình mở, khuôn ghép này - chat template - được công bố). Mô hình được huấn luyện để coi system là luật chơi và lượt user là yêu cầu cần đáp. Có API để system là trường riêng, có API để nó là một message role \"system\" đứng đầu mảng; bên dưới cùng một cơ chế.\n**messages là trí nhớ duy nhất.** Vì API không trạng thái, mảng này phải chứa lịch sử user và assistant xen kẽ, thường kết thúc bằng lượt user mới. Lượt assistant cũ là câu trả lời trước của mô hình mà ứng dụng gửi lại; thiếu nó, mô hình không biết mình đã hứa gì.\n**Giới hạn: system không phải hàng rào bảo mật.** Mô hình thường ưu tiên system hơn tin user, nhưng đó là thói quen học được chứ không phải quyền được thực thi. Người dùng vẫn có thể thuyết phục mô hình bỏ qua luật, nên kiểm tra quyền và chặn dữ liệu nhạy cảm phải nằm trong mã, không chỉ trong prompt.",
      },
      { type: "heading", text: "Response: đọc ba thứ, không phải một" },
      {
        type: "code",
        language: "json",
        caption: "Dạng chung của một response. content là mảng vì một phản hồi có thể gồm nhiều khối (văn bản, yêu cầu gọi công cụ). Ba thứ phải đọc: nội dung, stop_reason, và usage - 142 token vào và 31 token ra là số bạn bị tính tiền cho lời gọi này.",
        code: `{
  "id": "msg_abc123",
  "model": "ten-mo-hinh",
  "content": [
    { "type": "text", "text": "Được. Bạn gửi địa chỉ mới, tôi cập nhật trước khi đơn rời kho." }
  ],
  "stop_reason": "end_turn",
  "usage": { "input_tokens": 142, "output_tokens": 31 }
}`,
      },
      {
        type: "conceptTable",
        title: "Bốn lý do dừng hay gặp và việc ứng dụng nên làm",
        concepts: [
          { vi: "Kết thúc tự nhiên", en: "end_turn / stop", def: "Mô hình tự nói xong. Ứng dụng nên: dùng kết quả." },
          { vi: "Chạm trần đầu ra", en: "max_tokens / length", def: "Đầu ra bị cắt. Ứng dụng nên: không lưu; nâng trần hoặc yêu cầu ngắn hơn." },
          { vi: "Gọi công cụ", en: "tool_use / tool_calls", def: "Mô hình chờ bạn chạy công cụ. Ứng dụng nên: chạy, gửi kết quả, gọi tiếp." },
          { vi: "Chuỗi dừng", en: "stop_sequence", def: "Gặp chuỗi bạn đã khai báo; chuỗi đó không nằm trong đầu ra. Có API báo trường hợp này chung một giá trị với kết thúc tự nhiên (\"stop\"). Ứng dụng nên: dùng kết quả tới điểm đó." },
        ],
      },
      {
        type: "callout",
        label: "Lỗi im lặng đắt nhất",
        text: "Mô hình sinh từng token và thường không được báo trần max tokens là bao nhiêu, nên câu trả lời bị cắt không có dấu hiệu gì ở cuối: nó dừng giữa câu, giữa đoạn JSON, và trông gần như bình thường. Không kiểm lý do dừng, bạn sẽ lưu nửa bản tóm tắt và chỉ phát hiện khi người dùng phàn nàn.\nNgoài bốn giá trị trên còn có giá trị khác, ví dụ khi bộ lọc nội dung chặn hoặc mô hình từ chối. Mã an toàn coi mọi lý do dừng chưa biết là chưa dùng được, thay vì đoán.",
      },
      {
        type: "paragraph",
        text: "**tool_use nghĩa là \"tới lượt bạn\".** Mô hình không tự chạy công cụ nào. Khi request có khai báo công cụ, mô hình có thể dừng với lý do tool_use (có API gọi là tool_calls) và trả về tên công cụ cùng tham số dạng JSON. Mã của bạn chạy công cụ, rồi gửi lời gọi mới gồm lịch sử cũ, lượt assistant chứa yêu cầu đó, và kết quả công cụ (khối tool_result ở API này, message role \"tool\" ở API khác). Mô hình đọc kết quả rồi trả lời tiếp - hoặc xin gọi thêm công cụ.\n**Vì sao vòng lặp cần trần.** Mỗi vòng là một lời gọi tính tiền với lịch sử dài hơn vòng trước. Đặt số vòng tối đa, vì một mô hình cứ xin gọi lại cùng công cụ sẽ đốt tiền tới khi có người để ý. Chặng về agent dựng vòng lặp này đầy đủ.",
      },
      {
        type: "closing",
        lines: [
          "Request quyết định mô hình thấy gì; response chỉ dùng được khi lý do dừng nói nó đã xong.",
          "Bài sau: khi mã của bạn cần dữ liệu để đọc chứ không cần văn - đầu ra có cấu trúc.",
        ],
      },
    ],
  },
  {
    id: 1862,
    slug: "dau-ra-co-cau-truc-tu-llm",
    title: "LLM API, Bài 3: Đầu ra có cấu trúc",
    subtitle: "Yêu cầu JSON theo schema, kiểm tra bằng mã, sửa hoặc gọi lại khi sai.",
    duration: "13 phút",
    difficulty: "Khó",
    emoji: "📋",
    track: "professional",
    whyItMatters:
      "Khi đầu ra của mô hình đi vào mã - ghi xuống cơ sở dữ liệu, định tuyến ticket, gọi API khác - thì văn bản tự do là thứ nguy hiểm nhất bạn có thể nhận. Đầu ra có cấu trúc cộng một bước kiểm tra biến một nguồn không đáng tin thành dữ liệu có thể dùng, hoặc thành một lỗi rõ ràng.",
    openingQuestion:
      "Mô hình phân loại ticket và trả lời \"Đây có vẻ là yêu cầu hoàn tiền, mức ưu tiên cao.\" Mã của bạn cần lấy ra loại và mức ưu tiên. Cách nào bền nhất?",
    openingOptions: [
      "Dùng regex tìm chữ \"hoàn tiền\" và \"cao\" trong câu trả lời",
      "Yêu cầu JSON theo schema, rồi kiểm tra từng trường bằng mã",
      "Nhờ một lời gọi LLM thứ hai đọc câu trả lời và tóm tắt lại cho gọn",
      "Để nhiệt độ 0 cho câu chữ ổn định, rồi cắt chuỗi theo vị trí cố định",
    ],
    correctOption: 1,
    explanation:
      "Văn bản tự do đổi cách diễn đạt giữa các lần gọi: \"hoàn tiền\" thành \"trả lại tiền\", \"cao\" thành \"khẩn\". Regex bám vào câu chữ sẽ gãy im lặng. Cách bền là đổi hình dạng của đầu ra: yêu cầu JSON theo một schema cố định, rồi kiểm tra bằng mã trước khi dùng. Một lời gọi LLM thứ hai chỉ chuyển văn bản tự do sang một văn bản tự do khác, còn cắt chuỗi theo vị trí thì gãy ngay khi mô hình thêm một chữ.",
    diagram: [
      { label: "Prompt kèm schema JSON", arrow: true },
      { label: "Mô hình trả chuỗi JSON", arrow: true },
      { label: "Parse và kiểm từng trường", arrow: true },
      { label: "Hợp lệ: dùng. Sai: gọi lại kèm lỗi, tối đa N lần" },
    ],
    realWorldExample: {
      company: "OpenAI Structured Outputs (8/2024)",
      description:
        "Tháng 8/2024 OpenAI ra Structured Outputs: khi bật chế độ strict, đầu ra được ép khớp JSON Schema đã khai báo bằng giải mã có ràng buộc, chặt hơn JSON mode vốn chỉ bảo đảm JSON hợp lệ. Ngay trong tài liệu của tính năng, họ vẫn chỉ ra hai đường đầu ra không khớp schema: mô hình từ chối (trả về trường refusal thay cho dữ liệu), và đầu ra bị cắt khi chạm trần token. Nhà cung cấp bảo đảm chặt nhất cũng dặn bạn kiểm tra trước khi dùng.",
    },
    quiz: [
      {
        question: "Hàm kiểm tra dưới đây in ra gì?\n```\nfunction validate(o) {\n  if (!o.intent || !o.priority) return \"thiếu trường\";\n  if (o.priority < 1 || o.priority > 3) return \"ngoài miền\";\n  return \"hợp lệ\";\n}\n\nconsole.log(validate({ intent: \"hoi_dap\", priority: \"2\", summary: \"Hỏi phí ship\" }));\nconsole.log(validate({ intent: \"hoi_dap\", priority: 0, summary: \"Hỏi giờ mở cửa\" }));\n```",
        options: [
          "hợp lệ, rồi thiếu trường (0 bị !o.priority bắt)",
          "hợp lệ, rồi ngoài miền (vì 0 nhỏ hơn 1)",
          "ngoài miền hai lần (chuỗi \"2\" và số 0 đều sai miền)",
          "TypeError ở phép so sánh \"2\" < 1, như Python 3",
        ],
        correct: 0,
        explanation:
          "Chuỗi \"2\" khác rỗng nên !o.priority là false, và phép < hay > tự đổi \"2\" thành số 2 - nên một priority sai kiểu lọt qua với kết quả hợp lệ. Số 0 thì ngược lại: 0 là falsy, nên !o.priority bắt nó ở dòng đầu và báo nhầm thiếu trường, chưa tới dòng kiểm miền. JavaScript không ném lỗi khi so chuỗi với số như Python 3. Cả hai lỗi biến mất khi kiểm có mặt bằng \"k in obj\" và kiểm kiểu bằng Number.isInteger trước khi so miền.",
      },
      {
        question: "Đã bật chế độ JSON của nhà cung cấp. Còn cần kiểm tra đầu ra bằng mã không?",
        options: [
          "Không, chế độ JSON bảo đảm đủ trường và đúng giá trị",
          "Có: JSON hợp lệ vẫn có thể sai nghĩa, sai miền giá trị",
          "Không, chỉ cần kiểm khi nhiệt độ lớn hơn 0 là đủ an toàn",
          "Có, nhưng chỉ cần thử JSON.parse, parse được là dữ liệu đúng",
        ],
        correct: 1,
        explanation:
          "Chế độ JSON (và cả chế độ bám schema) giảm mạnh lỗi cú pháp, nhưng dữ liệu vẫn có thể sai ở tầng nghĩa: mức ưu tiên 7 khi miền là 1-3, nhãn hợp lệ nhưng sai ticket, chuỗi rỗng. Mức đảm bảo cũng khác nhau giữa nhà cung cấp. Kiểm tra bằng mã là lớp phòng thủ bạn kiểm soát.",
      },
      {
        question: "Đầu ra thiếu trường bắt buộc. Cách xử lý hợp lý nhất?",
        options: [
          "Điền giá trị mặc định cho trường thiếu rồi lưu, để hệ thống không dừng",
          "Gọi lại, đưa thông báo lỗi cụ thể vào lời gọi, giới hạn số lần thử",
          "Gọi lại đúng prompt cũ, không kèm lỗi, vì lần sau mô hình thường tự sửa",
          "Lưu đầu ra như cũ và để người dùng tự sửa khi phát hiện ra lỗi",
        ],
        correct: 1,
        explanation:
          "Gửi lại kèm lỗi cụ thể (\"thiếu trường priority\") thường sửa được ở lần thử sau. Gọi lại y nguyên prompt cũ thì mô hình không biết mình sai ở đâu và hay lặp đúng lỗi đó. Phải giới hạn số lần: hết lượt thì trả lỗi rõ hoặc đưa người duyệt. Điền mặc định im lặng biến lỗi thành dữ liệu sai trông hợp lệ - ví dụ mọi ticket thiếu ưu tiên đều thành \"thấp\".",
      },
      {
        question: "Trường intent chỉ được là một trong ba giá trị. Trong schema, khai báo nó thế nào?",
        options: [
          "Là một chuỗi, ghi chú \"thường là một trong ba giá trị\" trong mô tả",
          "Là enum liệt kê đúng ba giá trị, và mã kiểm lại đúng tập đó",
          "Là một số nguyên 0-2, để mô hình khỏi phải viết chữ",
          "Là ba trường boolean is_hoan_tien, is_doi_hang, is_hoi_dap",
        ],
        correct: 1,
        explanation:
          "Enum cho mô hình biết rõ tập hợp lệ, và cho mã của bạn một phép kiểm đơn giản. Chỉ ghi chú trong mô tả là lời khuyên, không phải ràng buộc. Mã số 0-2 kiểm được nhưng mất nghĩa - mô hình dễ nhầm số nào là nhãn nào hơn là nhầm chữ, và log khó đọc. Ba trường boolean cho phép hai trường cùng true hoặc cả ba cùng false, nên schema hợp lệ mà dữ liệu vẫn vô nghĩa.",
      },
      {
        question: "Mô hình trả \"Chắc chắn rồi! Đây là kết quả: {...}\". Cách xử lý bền nhất?",
        options: [
          "Cắt từ dấu { đầu tiên tới dấu } cuối, parse, và coi như xong",
          "Ép đầu ra thuần JSON bằng chế độ JSON hoặc công cụ; vẫn kiểm tra",
          "Thêm vào prompt \"làm ơn đừng nói gì thêm\" rồi tin vào kết quả",
          "Hạ max tokens xuống thật thấp để mô hình không kịp viết lời chào",
        ],
        correct: 1,
        explanation:
          "Gốc của vấn đề là đầu ra chưa bị ràng buộc. Chế độ JSON, structured output hoặc định nghĩa công cụ buộc đầu ra là JSON thuần. Cắt từ { đến } là vá tạm hữu ích làm lưới an toàn nhưng gãy khi văn bản có ngoặc nhọn. Hạ max tokens thì cắt cụt chính JSON.",
      },
    ],
    keyTakeaways: [
      "Đầu ra đi vào mã thì phải là dữ liệu có schema, không phải văn bản tự do.",
      "Chế độ JSON giảm lỗi cú pháp, không thay được kiểm tra bằng mã.",
      "Kiểm: parse được, đủ trường, đúng kiểu, đúng miền giá trị.",
      "Sai thì gọi lại kèm lỗi cụ thể, có giới hạn số lần thử.",
      "Chỉ sửa nhẹ khi quy tắc hẹp, viết sẵn và có ghi log; còn lại thì từ chối.",
    ],
    practicePrompt: {
      question: "Schema yêu cầu priority là số nguyên 1-3. Mô hình trả \"priority\": \"2\" (chuỗi). Nên làm gì?",
      options: [
        "Đổi \"2\" thành số 2 theo quy tắc viết rõ, ghi log, rồi kiểm miền 1-3",
        "Từ chối và gọi lại ngay, vì bất kỳ sai lệch kiểu nào cũng là lỗi nặng",
        "Lưu nguyên chuỗi \"2\", vì cơ sở dữ liệu tự chuyển kiểu khi so sánh",
        "Đặt priority = 3 cho an toàn, vì ưu tiên cao thì không bỏ sót ticket",
      ],
      correct: 0,
      explanation:
        "Ép kiểu (coercion) chấp nhận được khi nó tường minh và được ghi lại: quy tắc hẹp viết sẵn trong mã, không đổi nghĩa, mỗi lần sửa ghi một dòng log để thấy mô hình lệch kiểu bao nhiêu - rồi vẫn kiểm miền. Ép kiểu im lặng, không ai biết đã xảy ra, thì lại là giấu lỗi. Gọi lại tốn thêm một lời gọi cho lỗi mã sửa được. Để cơ sở dữ liệu tự chuyển kiểu là giấu lỗi. Tự đặt 3 là bịa dữ liệu.",
    },
    summary: {
      keyIdea: "Đầu ra LLM là dữ liệu không đáng tin cho tới khi mã của bạn kiểm tra xong.",
      formula: "Đầu ra dùng được = JSON parse được + đủ trường + đúng kiểu + đúng miền; sai → gọi lại kèm lỗi (≤ N lần).",
      commonMistake: "Coi \"parse được JSON\" là \"dữ liệu đúng\", hoặc điền mặc định cho trường thiếu.",
      action: "Viết một hàm validate cho đầu ra LLM quan trọng nhất của bạn và ghi log mọi lần nó từ chối.",
    },
    application: {
      title: "Làm ngay hôm nay",
      message:
        "Tìm chỗ trong mã của bạn đang rút dữ liệu từ câu trả lời LLM bằng tìm chuỗi hoặc regex. Thay bằng JSON có schema và một hàm kiểm tra.",
      secondary: "Bài sau: mỗi lời gọi tốn bao nhiêu, và làm sao cho nó rẻ và nhanh hơn.",
    },
    sections: [
      {
        type: "lead",
        text: "Người đọc tha thứ cho một câu văn diễn đạt lạ. Mã thì không: một nhãn viết khác đi một chữ là một ticket đi nhầm hàng đợi, và không dòng nào báo lỗi.\nBài này trả lời hai câu: làm sao bắt mô hình trả dữ liệu đúng hình dạng, và vì sao dù đã bắt được, mã của bạn vẫn phải gác cổng.",
      },
      { type: "heading", text: "Schema là hợp đồng giữa mô hình và mã của bạn" },
      {
        type: "code",
        language: "json",
        caption: "Schema JSON cho đầu ra phân loại ticket. enum khoá intent vào ba giá trị, minimum/maximum khoá priority vào 1-3, required liệt kê trường không được thiếu. Đây cũng là danh sách mã của bạn sẽ kiểm lại - không chỉ là lời dặn cho mô hình.",
        code: `{
  "type": "object",
  "properties": {
    "intent":   { "type": "string", "enum": ["hoan_tien", "doi_hang", "hoi_dap"] },
    "priority": { "type": "integer", "minimum": 1, "maximum": 3 },
    "summary":  { "type": "string" }
  },
  "required": ["intent", "priority", "summary"]
}`,
      },
      {
        type: "paragraph",
        text: "**Ba cách đưa schema cho mô hình, ba mức bảo đảm.** Một: mô tả schema trong prompt kèm một ví dụ - mô hình thường làm theo, nhưng không gì bảo đảm. Hai: bật chế độ JSON (JSON mode) - đầu ra là JSON hợp lệ, nhưng chưa chắc đúng schema của bạn. Ba: chế độ bám schema (structured output), hoặc khai báo schema làm tham số của một công cụ rồi yêu cầu mô hình \"gọi\" công cụ đó. Tên gọi và mức bảo đảm khác nhau giữa nhà cung cấp, nên đọc tài liệu của đúng API bạn dùng.\n**Cơ chế bên dưới: giải mã có ràng buộc.** Mô hình vẫn sinh từng token. Ở chế độ bám schema chặt, trước mỗi bước nhà cung cấp loại bỏ những token làm chuỗi lệch khỏi cú pháp của schema - ngay sau \"priority\": thì token chữ cái không còn được chọn. Vì vậy hình dạng được bảo đảm theo cách mà một lời dặn trong prompt không làm được.",
      },
      {
        type: "paragraph",
        text: "**Vì sao vẫn phải kiểm bằng mã.** Ràng buộc chỉ bảo đảm hình dạng, không bảo đảm nghĩa: intent hoi_dap cho một ticket đòi hoàn tiền vẫn khớp schema. Đầu ra còn hỏng theo những đường schema không chặn được: bị cắt ở max tokens giữa chừng (lý do dừng ở bài trước), mô hình từ chối trả lời, hoặc API không hỗ trợ đủ từ khoá của JSON Schema - minimum, maximum có thể chỉ còn là lời dặn. Còn nếu chỉ mô tả trong prompt thì cả cú pháp cũng không ai bảo đảm.\n**Thứ tự kiểm đi từ rẻ tới đắt.** Parse trước, vì không parse được thì chưa có gì để kiểm. Rồi đủ trường, rồi đúng kiểu và miền giá trị. Mỗi bước trả về một thông báo lỗi cụ thể (\"thiếu trường priority\"), vì chính thông báo đó được gửi lại cho mô hình ở lần gọi lại - tối đa hai tới ba lần, hết lượt thì chuyển người duyệt.",
      },
      {
        type: "exercise",
        language: "javascript",
        title: "Gác cổng đầu ra của mô hình",
        task: "Năm chuỗi dưới đây là đầu ra thật từ mô hình phân loại ticket. Hàm validate hiện tại chỉ kiểm JSON.parse nên đánh giá quá dễ dãi - nó cho qua ticket thiếu trường và giá trị sai miền. Sửa hàm để kiểm đủ ba trường bắt buộc, intent thuộc tập cho phép, và priority là số nguyên 1-3. Thứ tự kiểm: parse, đủ trường, intent, priority.",
        starter: `const INTENTS = ["hoan_tien", "doi_hang", "hoi_dap"];
const REQUIRED = ["intent", "priority", "summary"];

const dauRa = [
  '{"intent":"hoan_tien","priority":2,"summary":"Khách muốn hoàn tiền đơn 123"}',
  'Chắc chắn rồi! {"intent":"hoi_dap","priority":1,"summary":"Hỏi giờ mở cửa"}',
  '{"intent":"doi_hang","summary":"Đổi size áo"}',
  '{"intent":"khieu_nai","priority":1,"summary":"Giao trễ"}',
  '{"intent":"hoi_dap","priority":"cao","summary":"Hỏi phí ship"}',
];

function validate(raw) {
  let obj;
  try {
    obj = JSON.parse(raw);
  } catch (e) {
    return "lỗi: không phải JSON";
  }
  return "hợp lệ";
}

let ok = 0;
dauRa.forEach((raw, i) => {
  const kq = validate(raw);
  if (kq === "hợp lệ") ok++;
  console.log("#" + (i + 1) + " " + kq);
});
console.log("Hợp lệ: " + ok + "/" + dauRa.length);`,
        solution: `const INTENTS = ["hoan_tien", "doi_hang", "hoi_dap"];
const REQUIRED = ["intent", "priority", "summary"];

const dauRa = [
  '{"intent":"hoan_tien","priority":2,"summary":"Khách muốn hoàn tiền đơn 123"}',
  'Chắc chắn rồi! {"intent":"hoi_dap","priority":1,"summary":"Hỏi giờ mở cửa"}',
  '{"intent":"doi_hang","summary":"Đổi size áo"}',
  '{"intent":"khieu_nai","priority":1,"summary":"Giao trễ"}',
  '{"intent":"hoi_dap","priority":"cao","summary":"Hỏi phí ship"}',
];

function validate(raw) {
  let obj;
  try {
    obj = JSON.parse(raw);
  } catch (e) {
    return "lỗi: không phải JSON";
  }
  for (const k of REQUIRED) {
    if (!(k in obj)) return "lỗi: thiếu trường " + k;
  }
  if (!INTENTS.includes(obj.intent)) return "lỗi: intent không hợp lệ";
  if (!Number.isInteger(obj.priority) || obj.priority < 1 || obj.priority > 3) {
    return "lỗi: priority phải là số nguyên 1-3";
  }
  return "hợp lệ";
}

let ok = 0;
dauRa.forEach((raw, i) => {
  const kq = validate(raw);
  if (kq === "hợp lệ") ok++;
  console.log("#" + (i + 1) + " " + kq);
});
console.log("Hợp lệ: " + ok + "/" + dauRa.length);`,
        expectedOutput: `#1 hợp lệ
#2 lỗi: không phải JSON
#3 lỗi: thiếu trường priority
#4 lỗi: intent không hợp lệ
#5 lỗi: priority phải là số nguyên 1-3
Hợp lệ: 1/5`,
        hints: [
          "Dùng toán tử in hoặc hasOwnProperty để kiểm trường có mặt.",
          "Number.isInteger(\"cao\") là false - một phép kiểm bắt được cả sai kiểu lẫn số lẻ.",
        ],
        explanation:
          "Mã khởi đầu coi \"parse được\" là \"dùng được\" - đúng cái sai mà chế độ JSON khiến người ta mắc. JSON.parse chỉ bắt được #2; #3 thiếu priority, #4 có intent ngoài tập, #5 có priority là chữ, cả ba đều là JSON hợp lệ. Mỗi lớp kiểm bắt một kiểu lỗi khác nhau, và thông báo riêng của từng lớp là thứ bạn gửi lại cho mô hình khi gọi lại. Dùng \"k in obj\" chứ không dùng !obj[k], vì priority = 0 là falsy và sẽ bị báo nhầm là thiếu.",
      },
      {
        type: "callout",
        label: "Sai lầm thường gặp: điền mặc định để hệ thống chạy tiếp",
        text: "Gán priority = 1 khi thiếu trường làm mọi lỗi của mô hình thành dữ liệu trông hợp lệ: ticket \"bị trừ tiền hai lần\" nằm cùng hàng với câu hỏi giờ mở cửa, và không số liệu nào cho thấy mô hình đang hỏng nhiều hơn. Lỗi phải lộ ra - trong log, trong tỷ lệ từ chối, hoặc ở hàng đợi người duyệt. Sửa nhẹ chỉ ổn khi quy tắc hẹp, không đổi nghĩa và được ghi log, như đổi chuỗi \"2\" thành số 2 rồi vẫn kiểm miền; sửa mà không ghi lại thì cũng là một kiểu điền mặc định im lặng.",
      },
      {
        type: "closing",
        lines: [
          "Mô hình đề xuất, mã của bạn quyết định cái gì được đi tiếp.",
          "Bài sau: mỗi lần gọi lại để sửa lỗi là thêm một lời gọi tính tiền - chi phí và độ trễ của từng lời gọi.",
        ],
      },
    ],
  },
  {
    id: 1863,
    slug: "chi-phi-va-do-tre-llm",
    title: "LLM API, Bài 4: Chi phí và độ trễ",
    subtitle: "Token vào và ra giá khác nhau; nhân với lưu lượng; rồi cắt bằng caching, streaming và mô hình nhỏ.",
    duration: "13 phút",
    difficulty: "Khó",
    emoji: "💰",
    track: "professional",
    whyItMatters:
      "Một tính năng LLM rẻ khi thử với mười người dùng có thể thành khoản chi lớn nhất của hệ thống khi lên một trăm nghìn. Ước lượng chi phí trước khi ra mắt, và biết bốn đòn bẩy giảm chi phí và độ trễ, là việc của kỹ sư chứ không phải của phòng tài chính.",
    openingQuestion:
      "Giá giả định: token vào 3 USD mỗi 1 triệu token, token ra 15 USD mỗi 1 triệu. Một yêu cầu dùng 1.000 token vào và 1.000 token ra. Chi phí yêu cầu đó?",
    openingOptions: [
      "0,018 USD (= 1.000 × 3/1.000.000 + 1.000 × 15/1.000.000)",
      "0,003 USD (= 1.000 × 3/1.000.000, quên cộng phần token ra)",
      "18 USD (= 1.000 × 3/1.000 + 1.000 × 15/1.000, nhầm giá theo 1 nghìn)",
      "0,006 USD (= 2.000 × 3/1.000.000, tính cả đầu ra theo giá đầu vào)",
    ],
    correctOption: 0,
    explanation:
      "Chi phí một yêu cầu = token vào × giá vào + token ra × giá ra, với giá đã chia về cùng đơn vị. Ở đây: 1.000 × 3/1.000.000 = 0,003 USD và 1.000 × 15/1.000.000 = 0,015 USD, tổng 0,018 USD. Hai lỗi hay gặp nhất: dùng một giá cho cả hai chiều (token ra thường đắt hơn token vào nhiều lần), và nhầm đơn vị giá (mỗi 1 triệu token so với mỗi 1 nghìn token) làm kết quả lệch đúng một nghìn lần. Các con số trong bài là giá giả định để tập tính; giá thật đổi theo mô hình và theo thời gian.",
    diagram: [
      { label: "Token vào × giá vào + token ra × giá ra", arrow: true },
      { label: "× số yêu cầu mỗi ngày × 30", arrow: true },
      { label: "So với ngân sách", arrow: true },
      { label: "Cắt: caching, mô hình nhỏ, ít token ra" },
    ],
    realWorldExample: {
      company: "Anthropic: prompt caching (8/2024)",
      description:
        "Khi đưa prompt caching vào Claude API tháng 8/2024, Anthropic công bố mức giảm tới 90% chi phí và tới 85% độ trễ cho prompt dài, với điều kiện phần đầu prompt được đánh dấu để cache và giống hệt giữa các lời gọi; cache hết hạn sau vài phút không dùng. Các ví dụ họ nêu đều cùng một hình dạng: một tài liệu dài hay một bộ chỉ dẫn lớn gửi kèm mọi lời gọi, còn câu hỏi thì ngắn. Với prompt ngắn hoặc phần đầu đổi liên tục, đòn bẩy này gần như không có tác dụng.",
    },
    quiz: [
      {
        question: "Đoạn mã này in ra gì?\n```\nconst GIA_VAO = 2;   // USD mỗi 1 triệu token (giả định)\nconst GIA_RA = 10;   // USD mỗi 1 triệu token (giả định)\nconst vao = 2000;\nconst ra = 500;\n\nconst moiYeuCau = (vao + ra) * GIA_VAO / 1000000;\nconsole.log(moiYeuCau.toFixed(4));\n```",
        options: [
          "0.0050 (= 2.500 × 2 ÷ 1.000.000, giá vào)",
          "0.0090 (= (2.000 × 2 + 500 × 10) ÷ 1.000.000)",
          "0.0300 (= 2.500 × (2 + 10) ÷ 1.000.000)",
          "5.0000 (= 2.500 × 2 ÷ 1.000, đọc nhầm đơn vị)",
        ],
        correct: 0,
        explanation:
          "Mã cộng token hai chiều rồi nhân cả tổng với GIA_VAO, nên in 0.0050 - và GIA_RA được khai báo mà không dùng tới. 0.0090 là chi phí đúng mà mã lẽ ra phải tính, không phải thứ nó in: đọc mã theo ý định thay vì theo dòng lệnh là cách lỗi này lọt qua review. Lỗi đánh giá thấp gần một nửa (0,005 so với 0,009 USD), vì 500 token ra đắt gấp năm lần mỗi token mà bị tính theo giá vào.",
      },
      {
        question: "Chi phí mỗi yêu cầu 0,01 USD, 50.000 yêu cầu mỗi ngày. Chi phí 30 ngày?",
        options: [
          "15.000 USD (= 0,01 × 50.000 × 30 ngày)",
          "500 USD (= 0,01 × 50.000, quên nhân số ngày)",
          "1.500 USD (= 0,01 × 5.000 × 30, sai một chữ số 0)",
          "15 USD (= 0,01 × 50.000 × 30 ÷ 1.000, chia thừa)",
        ],
        correct: 0,
        explanation:
          "0,01 × 50.000 = 500 USD mỗi ngày, × 30 = 15.000 USD mỗi tháng. Phép tính đơn giản nhưng hay bị bỏ qua: con số mỗi yêu cầu trông nhỏ tới mức không ai nhân nó với lưu lượng thật. Làm phép nhân này trước khi ra mắt, và làm lại khi lưu lượng đổi.",
      },
      {
        question: "Prompt caching giúp nhiều nhất trong trường hợp nào?",
        options: [
          "Mọi lời gọi đều khác nhau hoàn toàn từ ký tự đầu tiên",
          "Các lời gọi chung một tiền tố dài: system prompt, tài liệu",
          "Khi cần câu trả lời giống hệt nhau cho cùng một câu hỏi",
          "Khi đầu ra dài, vì caching giảm giá của token ra",
        ],
        correct: 1,
        explanation:
          "Prompt caching cho phép tái dùng phần đầu giống nhau của đầu vào (system prompt dài, tài liệu tham chiếu) giữa các lời gọi, giảm chi phí và độ trễ cho phần đó. Nó áp cho token vào ở phần tiền tố, không cho token ra, và không trả lại câu trả lời cũ - đó là cache phản hồi, một kỹ thuật khác. Cách bật và mức giảm khác nhau giữa nhà cung cấp.",
      },
      {
        question: "Streaming giúp gì cho trải nghiệm người dùng?",
        options: [
          "Giảm một nửa tổng thời gian sinh xong câu trả lời",
          "Giảm số token ra vì mô hình biết câu trả lời được đọc dần",
          "Người dùng thấy chữ đầu tiên sớm, giảm độ trễ cảm nhận",
          "Giảm chi phí vì chỉ tính phí phần người dùng đã đọc tới",
        ],
        correct: 2,
        explanation:
          "Streaming gửi token về ngay khi sinh, nên thời gian tới token đầu tiên (time to first token) ngắn lại dù tổng thời gian sinh gần như không đổi. Người dùng bắt đầu đọc sớm nên cảm thấy nhanh. Nó không giảm token hay chi phí, và phức tạp hơn khi cần kiểm tra toàn bộ đầu ra trước khi hiển thị.",
      },
      {
        question: "Tác vụ phân loại email vào 5 nhãn đang chạy trên mô hình lớn nhất. Bước đầu hợp lý?",
        options: [
          "Giữ nguyên, vì mô hình lớn nhất luôn cho kết quả phân loại an toàn nhất",
          "Thử mô hình nhỏ trên bộ ví dụ có nhãn; đủ tốt thì chuyển",
          "Chuyển ngay sang mô hình nhỏ nhất vì phân loại dễ",
          "Giảm max tokens xuống 1 để chi phí mô hình lớn gần bằng mô hình nhỏ",
        ],
        correct: 1,
        explanation:
          "Việc dễ, đầu ra ngắn như phân loại thường chạy tốt trên mô hình nhỏ, rẻ và nhanh hơn nhiều - nhưng \"thường\" phải được đo trên dữ liệu của bạn, không đoán. Chuyển thẳng không đo là đánh cược. Giảm max tokens không đổi giá token vào, vốn là phần lớn chi phí của tác vụ phân loại.",
      },
    ],
    keyTakeaways: [
      "Chi phí = token vào × giá vào + token ra × giá ra, cùng một đơn vị giá.",
      "Nhân với lưu lượng thật trước khi ra mắt, không phải sau hoá đơn đầu tiên.",
      "Prompt caching giảm chi phí và độ trễ của tiền tố lặp lại.",
      "Streaming giảm độ trễ cảm nhận, không giảm chi phí.",
      "Việc dễ thì thử mô hình nhỏ - và đo trước khi chuyển.",
    ],
    practicePrompt: {
      question: "Bot tư vấn có system prompt 3.000 token giống nhau ở mọi lời gọi; câu hỏi khoảng 100 token, câu trả lời khoảng 150 token. Đòn bẩy chi phí lớn nhất?",
      options: [
        "Bật prompt caching cho phần system prompt lặp lại ở mọi lời gọi",
        "Giảm max tokens đầu ra từ 500 xuống 100 cho mọi câu trả lời",
        "Bật streaming để người dùng đọc sớm và hỏi ít câu tiếp theo hơn",
        "Đặt nhiệt độ 0 để mô hình trả lời ngắn gọn và tốn ít token hơn",
      ],
      correct: 0,
      explanation:
        "Với giá giả định 3 USD và 15 USD mỗi triệu token vào và ra, system prompt chiếm 3.000 × 3 = 9.000 trên tổng 3.100 × 3 + 150 × 15 = 11.550 phần triệu USD, tức gần 80% chi phí mỗi lời gọi - đúng hình dạng mà prompt caching nhắm tới. Hạ max tokens xuống 100 cắt cụt những câu trả lời cần 150 token, mà tiết kiệm nhiều nhất 50 × 15 = 750, chưa tới 7%. Streaming không đổi chi phí. Nhiệt độ không điều khiển độ dài.",
    },
    summary: {
      keyIdea: "Chi phí LLM = token × giá × lưu lượng; độ trễ cảm nhận khác tổng độ trễ.",
      formula: "Chi phí tháng = (vào × giá vào + ra × giá ra) ÷ đơn vị giá × yêu cầu/ngày × 30.",
      commonMistake: "Tính chi phí trên vài yêu cầu thử rồi dừng ở đó, không nhân với lưu lượng thật và không tách phần token ra đắt hơn.",
      action: "Lập một bảng tính: token vào, token ra, giá, lưu lượng - cho từng tính năng LLM của bạn.",
    },
    application: {
      title: "Làm ngay hôm nay",
      message:
        "Lấy usage trung bình của một tính năng LLM, nhân với lưu lượng dự kiến khi mở cho mọi người dùng, và so với ngân sách. Nếu vượt, xem bốn đòn bẩy trong bài theo thứ tự.",
      secondary: "Bài sau: khi API trả lỗi - retry, backoff và fallback.",
    },
    sections: [
      {
        type: "lead",
        text: "Bài này có một phép tính và bốn đòn bẩy. Phép tính cho bạn biết một tính năng sẽ tốn bao nhiêu mỗi tháng; đòn bẩy cho bạn cách giảm nó mà không đổi sản phẩm.\nCả hai đều dễ dùng sai nếu không biết vì sao token ra đắt hơn token vào, và vì sao một câu trả lời dài lại chậm - nên bài bắt đầu từ cơ chế đó.",
      },
      { type: "heading", text: "Chi phí là token nhân giá, và hai chiều có hai giá" },
      {
        type: "paragraph",
        text: "**Phép tính.** Bảng giá thường ghi theo mỗi 1 triệu token (có nơi, có thời điểm ghi theo 1 nghìn) và tách giá vào, giá ra. Chi phí mỗi yêu cầu = token vào × giá vào + token ra × giá ra, sau khi quy về cùng đơn vị; nhân tiếp với số yêu cầu mỗi ngày và số ngày là ra chi phí tháng. Mọi con số trong bài là giá giả định.\n**Vì sao token ra đắt hơn.** Mô hình xử lý toàn bộ đầu vào trong một lượt tính song song (giai đoạn prefill). Đầu ra thì khác: mỗi token mới cần một lượt tính riêng và phải chờ token trước nó, nên sinh 500 token là 500 bước nối tiếp nhau (giai đoạn decode). Tính trên mỗi token, phần ra chiếm máy lâu hơn hẳn - đó là lý do bảng giá thường để token ra đắt gấp vài lần token vào.\n**Cùng cơ chế ấy quyết định độ trễ.** Thời gian tới token đầu tiên (time to first token) gồm thời gian xếp hàng và prefill, tăng theo độ dài đầu vào. Sau đó mỗi token ra cộng thêm một khoảng gần như cố định. Ví dụ minh hoạ: nếu mô hình sinh 50 token mỗi giây, câu trả lời 500 token mất thêm khoảng 10 giây sau token đầu tiên, dù đầu vào ngắn tới đâu.",
      },
      {
        type: "exercise",
        language: "javascript",
        title: "Chi phí tháng của một tính năng",
        task: "Giá giả định: token vào 3 USD mỗi 1 triệu token, token ra 15 USD mỗi 1 triệu token. Mỗi yêu cầu trung bình 1.200 token vào, 300 token ra; 20.000 yêu cầu mỗi ngày; 30 ngày. Mã hiện tại in ra một con số không ai duyệt nổi, và nó có HAI lỗi: sửa xong một lỗi, con số trông hợp lý mà vẫn sai. Sửa để in đúng phần vào, phần ra, chi phí mỗi yêu cầu và mỗi tháng.",
        starter: `const GIA_VAO = 3;   // USD mỗi 1 triệu token (giả định)
const GIA_RA = 15;   // USD mỗi 1 triệu token (giả định)
const DON_VI = 1000;

const tokenVao = 1200;
const tokenRa = 300;
const yeuCauMoiNgay = 20000;
const soNgay = 30;

const phanVao = tokenVao * GIA_VAO / DON_VI;
const phanRa = tokenRa * GIA_VAO / DON_VI;
const moiYeuCau = phanVao + phanRa;
const moiThang = moiYeuCau * yeuCauMoiNgay * soNgay;

console.log("Phần vào: $" + phanVao.toFixed(4) + ", phần ra: $" + phanRa.toFixed(4));
console.log("Mỗi yêu cầu: $" + moiYeuCau.toFixed(4));
console.log("Mỗi tháng: $" + moiThang.toFixed(2));`,
        solution: `const GIA_VAO = 3;   // USD mỗi 1 triệu token (giả định)
const GIA_RA = 15;   // USD mỗi 1 triệu token (giả định)
const DON_VI = 1000000;

const tokenVao = 1200;
const tokenRa = 300;
const yeuCauMoiNgay = 20000;
const soNgay = 30;

const phanVao = tokenVao * GIA_VAO / DON_VI;
const phanRa = tokenRa * GIA_RA / DON_VI;
const moiYeuCau = phanVao + phanRa;
const moiThang = moiYeuCau * yeuCauMoiNgay * soNgay;

console.log("Phần vào: $" + phanVao.toFixed(4) + ", phần ra: $" + phanRa.toFixed(4));
console.log("Mỗi yêu cầu: $" + moiYeuCau.toFixed(4));
console.log("Mỗi tháng: $" + moiThang.toFixed(2));`,
        expectedOutput: `Phần vào: $0.0036, phần ra: $0.0045
Mỗi yêu cầu: $0.0081
Mỗi tháng: $4860.00`,
        hints: [
          "Giá ghi \"mỗi 1 triệu token\", vậy token × giá phải chia cho bao nhiêu?",
          "Kiểm từng chiều bằng tay: 1.200 token vào ở 3 USD mỗi triệu phải ra 0,0036 USD. Rồi làm tương tự cho 300 token ra.",
        ],
        explanation:
          "Lỗi thứ nhất là đơn vị: giá ghi theo 1 triệu token mà mã chia 1.000, nên mọi con số lớn gấp đúng một nghìn lần. Sửa riêng lỗi đó, mã in 2.700 USD mỗi tháng - một con số trông hoàn toàn hợp lý, và đó là lý do lỗi thứ hai nguy hiểm hơn: phần ra đang tính theo GIA_VAO. 300 token ra ở giá 15 USD đắt hơn cả 1.200 token vào ở giá 3 USD (0,0045 so với 0,0036), nên dùng một giá cho cả hai chiều đánh giá thấp gần một nửa hoá đơn. In riêng từng phần là cách nhanh nhất để thấy chiều nào đang sai.",
      },
      { type: "heading", text: "Ba đòn bẩy cắt một số hạng của phép tính, đòn thứ tư chỉ cắt độ trễ cảm nhận" },
      {
        type: "conceptTable",
        title: "Bốn đòn bẩy chi phí và độ trễ",
        concepts: [
          { vi: "Prompt caching", en: "Prompt caching", def: "Giảm: chi phí và thời gian prefill của phần đầu prompt lặp lại. Cơ chế: nhà cung cấp giữ kết quả tính của phần đầu đó, lời gọi sau có cùng phần đầu thì bỏ qua bước tính lại. Đánh đổi: phải giống hệt từ token đầu tiên; cache hết hạn sau một thời gian ngắn; cách bật và cách tính giá khác nhau giữa nhà cung cấp." },
          { vi: "Mô hình nhỏ cho việc dễ", en: "Smaller model", def: "Giảm: giá mỗi token và thời gian sinh mỗi token. Đánh đổi: chất lượng phải đo trên dữ liệu của bạn." },
          { vi: "Ít token ra", en: "Fewer output tokens", def: "Giảm: số hạng đắt nhất của bảng giá và phần lớn tổng thời gian. Đánh đổi: phải yêu cầu ngắn trong prompt; chỉ hạ max tokens thì câu trả lời bị cắt chứ không ngắn lại." },
          { vi: "Streaming", en: "Streaming", def: "Giảm: độ trễ cảm nhận, vì người dùng đọc từ token đầu tiên. Đánh đổi: không giảm chi phí hay tổng thời gian; khó kiểm đầu ra trước khi hiện." },
        ],
      },
      {
        type: "callout",
        label: "Độ trễ có hai con số",
        text: "Thời gian tới token đầu tiên quyết định người dùng thấy ứng dụng nhanh hay chậm; tổng thời gian quyết định khi nào bạn có đủ đầu ra để kiểm tra. Đầu ra có cấu trúc phải chờ đủ mới validate được, nên streaming giúp ít ở đó - với JSON, bớt token ra mới là đòn bẩy độ trễ thật.",
      },
      {
        type: "closing",
        lines: [
          "Một con số nhỏ nhân với lưu lượng thật không còn nhỏ - và token ra là chỗ nó lớn nhanh nhất.",
          "Bài sau: API sẽ hỏng, và mỗi lần thử lại cũng là một lời gọi tính tiền - thiết kế cho lúc đó.",
        ],
      },
    ],
  },
  {
    id: 1864,
    slug: "do-tin-cay-khi-goi-llm",
    title: "LLM API, Bài 5: Độ tin cậy",
    subtitle: "429, 5xx, timeout: retry có backoff và jitter, idempotency, fallback và circuit breaker.",
    duration: "14 phút",
    difficulty: "Khó",
    emoji: "🛡️",
    track: "professional",
    whyItMatters:
      "LLM API là một dịch vụ mạng bên ngoài, chạy trên phần cứng đắt và thường bị giới hạn tốc độ. Nó sẽ trả 429, sẽ quá tải, sẽ chậm bất thường. Ứng dụng không có chiến lược lỗi sẽ sập theo nhà cung cấp - hoặc tệ hơn, tự làm nhà cung cấp quá tải thêm bằng những lần retry dồn dập.",
    openingQuestion:
      "Lúc cao điểm, 1.000 yêu cầu cùng nhận lỗi 429 và cùng retry sau đúng 1 giây. Chuyện gì xảy ra?",
    openingOptions: [
      "Mọi yêu cầu thành công ở lần thử thứ hai vì giới hạn đã được đặt lại",
      "Cả 1.000 dồn tới cùng lúc, lại bị 429, và cứ thế lặp theo từng đợt",
      "Nhà cung cấp tự xếp hàng các yêu cầu retry nên không có gì xảy ra",
      "Yêu cầu nào retry cũng bị tính phí gấp đôi nên chi phí tăng gấp đôi",
    ],
    correctOption: 1,
    explanation:
      "Retry cùng một khoảng chờ cố định tạo ra đàn dẫm đạp (thundering herd): mọi client tỉnh dậy cùng lúc và tái tạo đúng cái đỉnh tải vừa gây lỗi. Cách chữa chuẩn là exponential backoff (khoảng chờ tăng gấp đôi mỗi lần, có trần) cộng jitter (thêm ngẫu nhiên để các client tản ra). Nếu phản hồi có header Retry-After, tôn trọng nó. Và giới hạn số lần thử - retry vô hạn chỉ chuyển sự cố của nhà cung cấp thành sự cố của bạn.",
    diagram: [
      { label: "Lỗi: 429, 5xx, timeout?", arrow: true },
      { label: "Có thể thử lại? Chờ backoff + jitter", arrow: true },
      { label: "Hết lượt: fallback sang mô hình khác", arrow: true },
      { label: "Lỗi dồn dập: circuit breaker mở, dừng gọi" },
    ],
    realWorldExample: {
      company: "AWS Architecture Blog: \"Exponential Backoff And Jitter\" (2015)",
      description:
        "Marc Brooker (AWS) mô phỏng nhiều client cùng tranh một tài nguyên và so retry với backoff luỹ thừa không jitter, full jitter và vài biến thể. Không jitter, các client vẫn dồn tới theo từng đợt và tổng số lời gọi cao nhất; thêm jitter làm cả số lời gọi lẫn thời gian hoàn thành giảm rõ. Cách tính full jitter trong bài này lấy từ bài viết đó, và các SDK của AWS mặc định thử lại bằng backoff có jitter.",
    },
    quiz: [
      {
        question: "Lỗi nào KHÔNG nên retry nguyên trạng?",
        options: [
          "429 Too Many Requests khi vừa vượt giới hạn tốc độ",
          "400 Bad Request vì chính request bị sai định dạng",
          "503 Service Unavailable khi dịch vụ đang quá tải tạm thời",
          "Timeout khi không nhận được phản hồi trong thời hạn đặt ra",
        ],
        correct: 1,
        explanation:
          "Lỗi 4xx (trừ 429 và vài trường hợp như 408) là do request của bạn: sai định dạng, sai khoá, vượt cửa sổ ngữ cảnh. Gửi lại y hệt sẽ lỗi y hệt, chỉ tốn thời gian. 429, 5xx và timeout thường là tạm thời nên đáng thử lại có backoff. Phân loại lỗi là bước đầu của mọi chiến lược retry.",
      },
      {
        question: "Đoạn mã này in ra gì?\n```\nBASE, CAP = 1, 4\nfor k in range(4):\n    print(min(CAP, BASE * 2 ** k), end=\" \")\n```",
        options: [
          "1 2 4 8 (bỏ qua min, chỉ lấy 2 ** k)",
          "1 2 4 4 (trần CAP = 4 chặn lần cuối)",
          "2 4 4 4 (tưởng range(4) đếm k từ 1)",
          "0 2 4 4 (đọc 2 ** k thành 2 * k)",
        ],
        correct: 1,
        explanation:
          "range(4) cho k = 0, 1, 2, 3, nên base × 2^k là 1, 2, 4, 8 - và min với CAP = 4 kéo lần cuối về 4. Bỏ qua min là quên rằng trần tồn tại để một lần chờ không vượt ngân sách người dùng. Đếm k từ 1 là lỗi off-by-one hay gặp, làm lần chờ đầu dài gấp đôi. ** là luỹ thừa, * là nhân: 2 * k chỉ tăng tuyến tính, đúng kiểu khoảng chờ quá chậm để giảm tải.",
      },
      {
        question: "Jitter trong retry nhằm mục đích gì?",
        options: [
          "Tản các client ra, để chúng không retry cùng một thời điểm",
          "Làm khoảng chờ ngắn lại để người dùng đỡ phải chờ lâu",
          "Che giấu với nhà cung cấp rằng đây là yêu cầu gửi lại",
          "Đảm bảo lần thử sau thành công vì đã đổi thời điểm gửi",
        ],
        correct: 0,
        explanation:
          "Backoff luỹ thừa không có jitter vẫn đồng bộ: mọi client lỗi cùng lúc sẽ chờ 1, 2, 4 giây cùng nhau và dồn tới cùng lúc. Jitter nhân khoảng chờ với một hệ số ngẫu nhiên, các lần thử tản ra theo thời gian và tải được san phẳng. Nó không đảm bảo thành công, cũng không nhằm rút ngắn thời gian chờ.",
      },
      {
        question: "Vì sao idempotency quan trọng khi retry một thao tác có tác dụng phụ?",
        options: [
          "Vì nó làm lời gọi LLM trả cùng một câu trả lời ở mọi lần thử lại",
          "Để lần thử lại không làm thao tác chạy hai lần, ví dụ gửi email kép",
          "Vì các nhà cung cấp từ chối retry nếu request không có khoá riêng",
          "Để giảm chi phí, vì các lời gọi trùng khoá được tính phí một lần",
        ],
        correct: 1,
        explanation:
          "Timeout không cho biết thao tác đã chạy hay chưa. Nếu bước sau lời gọi LLM là gửi email, tạo ticket hay ghi đơn, retry mù có thể làm hai lần. Idempotency key (một khoá duy nhất cho mỗi thao tác logic, bên nhận kiểm để bỏ qua bản trùng) làm retry an toàn. Nó không làm mô hình trả lời giống nhau.",
      },
      {
        question: "Circuit breaker làm gì khi nhà cung cấp lỗi liên tục?",
        options: [
          "Retry mỗi yêu cầu nhiều lần hơn để tăng tỷ lệ thành công khi đang lỗi",
          "Ngừng gọi một lúc, lỗi nhanh hoặc fallback, rồi thử lại dè dặt",
          "Tự động mua thêm hạn mức từ nhà cung cấp để vượt qua giới hạn tốc độ",
          "Chuyển mọi yêu cầu sang hàng đợi và xử lý hết sau khi hệ thống hồi phục",
        ],
        correct: 1,
        explanation:
          "Khi tỷ lệ lỗi vượt ngưỡng, breaker \"mở\": các yêu cầu mới không gọi nhà cung cấp nữa mà lỗi ngay hoặc đi đường dự phòng. Sau một khoảng, nó cho vài yêu cầu thử (nửa mở); thành công thì đóng lại. Điều này bảo vệ cả hai phía: bạn không treo người dùng chờ timeout, nhà cung cấp không bị dồn thêm tải.",
      },
    ],
    keyTakeaways: [
      "Phân loại lỗi trước: 429, 5xx, timeout đáng thử lại; 4xx khác thì không.",
      "Backoff luỹ thừa có trần, cộng jitter, giới hạn số lần thử.",
      "Tôn trọng Retry-After khi nhà cung cấp gửi nó.",
      "Thao tác có tác dụng phụ cần idempotency key trước khi được retry.",
      "Fallback giữ sản phẩm chạy; circuit breaker ngăn dồn tải khi sự cố kéo dài.",
    ],
    practicePrompt: {
      question: "Người dùng chờ câu trả lời trong khung chat. Ngân sách thời gian là 20 giây. Chiến lược nào hợp lý?",
      options: [
        "Retry tối đa 10 lần, backoff luỹ thừa từ 1 giây, không cần trần",
        "Vài lần thử có backoff và jitter trong 20 giây, sau đó fallback",
        "Không retry; lỗi là hiện thông báo và để người dùng tự bấm gửi lại",
        "Retry liên tục không chờ cho tới khi có câu trả lời hoặc hết giờ",
      ],
      correct: 1,
      explanation:
        "Chiến lược retry phải vừa ngân sách thời gian của người dùng: 10 lần luỹ thừa từ 1 giây là hơn 17 phút chờ. Vài lần thử có jitter rồi fallback giữ trải nghiệm trong giới hạn. Không retry bỏ phí những lỗi tạm thời dễ vượt qua; retry không chờ là tự gây đàn dẫm đạp.",
    },
    summary: {
      keyIdea: "Lỗi là trạng thái bình thường của một API mạng; thiết kế cho nó từ đầu.",
      formula: "chờ_k = random(0..1) × min(trần, base × 2^k); thử tối đa N lần trong ngân sách thời gian, rồi fallback.",
      commonMistake: "Retry mọi lỗi với khoảng chờ cố định hoặc tuyến tính, không trần, không jitter.",
      action: "Viết ra bảng: lỗi nào retry, bao nhiêu lần, trong bao lâu, rồi fallback sang đâu - cho tính năng LLM của bạn.",
    },
    application: {
      title: "Làm ngay hôm nay",
      message:
        "Tìm chỗ gọi LLM trong mã của bạn và kiểm: có timeout không, có retry không, retry lỗi nào, chờ bao lâu. Nếu không có câu trả lời, đó là việc đầu tiên.",
      secondary: "Bài sau: chọn mô hình và nhà cung cấp, và đừng khoá chết vào một cái.",
    },
    sections: [
      {
        type: "lead",
        text: "Mọi lời gọi mạng đều có thể hỏng, và lời gọi LLM hỏng thường hơn phần lớn API bạn quen gọi: giới hạn tốc độ chặt, tải dao động mạnh, và mỗi lời gọi kéo dài nhiều giây.\nBài này là bộ công cụ tiêu chuẩn của hệ thống phân tán, áp vào LLM, theo đúng thứ tự một lỗi đi qua: phân loại, chờ rồi thử lại, chuyển dự phòng, và ngừng gọi khi sự cố kéo dài.",
      },
      {
        type: "paragraph",
        text: "**Bước một: phân loại lỗi.** 429 (Too Many Requests) là vượt giới hạn tốc độ hoặc hạn mức; 500, 502, 503 và mã quá tải riêng của từng nhà cung cấp là sự cố phía họ; timeout là không có phản hồi trong thời hạn bạn đặt. Ba loại này thường tạm thời, nên đáng thử lại. 400, 401, 403 thì khác: request sai (kể cả vượt cửa sổ ngữ cảnh), khoá sai, không đủ quyền - gửi lại y hệt sẽ lỗi y hệt, nên sửa request hoặc báo lỗi, không thử lại.\n**Vì sao không thử lại ngay.** Khi dịch vụ đang quá tải, mỗi lần thử lại là thêm tải vào đúng chỗ đang nghẽn. Hai ý tưởng giải quyết chuyện đó: chờ lâu dần sau mỗi lần thất bại, để tổng lượng thử lại giảm nhanh và dịch vụ có thời gian hồi phục; và làm các client chờ những khoảng khác nhau, để chúng không quay lại cùng một lúc.",
      },
      { type: "heading", text: "Chờ lâu dần và lệch nhau: backoff luỹ thừa cộng jitter" },
      {
        type: "exercise",
        language: "python",
        title: "Lịch backoff cho sáu lần thử lại",
        task: "Tính lịch chờ cho 6 lần thử lại: trần của lần k (đếm từ 0) là min(CAP, BASE × 2^k), và khoảng chờ thật là trần × hệ số jitter. Hệ số jitter được cho sẵn trong danh sách để kết quả tái lập được (thực tế dùng random). Mã hiện tại tăng khoảng chờ tuyến tính - quá chậm để giảm tải khi dịch vụ quá tải. Sửa công thức trần.",
        starter: `BASE = 0.5   # giây
CAP = 8.0    # giây
JITTER = [0.3, 0.9, 0.5, 0.7, 0.1, 0.8]  # thực tế: random.random()

tong = 0.0
for k in range(6):
    tran = min(CAP, BASE * (k + 1))
    cho = tran * JITTER[k]
    tong += cho
    print(f"Lần {k + 1}: trần {tran:.2f}s, chờ {cho:.2f}s")
print(f"Tổng chờ: {tong:.2f}s")`,
        solution: `BASE = 0.5   # giây
CAP = 8.0    # giây
JITTER = [0.3, 0.9, 0.5, 0.7, 0.1, 0.8]  # thực tế: random.random()

tong = 0.0
for k in range(6):
    tran = min(CAP, BASE * 2 ** k)
    cho = tran * JITTER[k]
    tong += cho
    print(f"Lần {k + 1}: trần {tran:.2f}s, chờ {cho:.2f}s")
print(f"Tổng chờ: {tong:.2f}s")`,
        expectedOutput: `Lần 1: trần 0.50s, chờ 0.15s
Lần 2: trần 1.00s, chờ 0.90s
Lần 3: trần 2.00s, chờ 1.00s
Lần 4: trần 4.00s, chờ 2.80s
Lần 5: trần 8.00s, chờ 0.80s
Lần 6: trần 8.00s, chờ 6.40s
Tổng chờ: 12.05s`,
        hints: [
          "Trần của lần sau phải gấp đôi lần trước, chứ không chỉ cộng thêm một BASE.",
          "Lần 5 và 6 chạm trần CAP - đó là lý do phải có min().",
        ],
        explanation:
          "Khoảng chờ tuyến tính (0,5; 1; 1,5...) tăng quá chậm: khi dịch vụ quá tải, mọi client vẫn quay lại dày đặc đúng lúc nó cần thở. Nhân đôi mỗi lần làm lượng thử lại dồn lên dịch vụ giảm nhanh, còn trần CAP giữ cho một lần chờ không dài vô lý - thiếu min(), lần 6 sẽ là 16 × 0,8 = 12,8 giây. Hệ số jitter làm mỗi client chờ một khoảng khác nhau trong [0, trần], nên chúng không quay lại cùng một giây.",
      },
      {
        type: "paragraph",
        text: "**Full jitter và các biến thể.** Cách nhân hệ số ngẫu nhiên ở bài tập gọi là full jitter: khoảng chờ rải đều từ 0 tới trần. Một nghìn client cùng lỗi lúc 10:00:00 vì thế quay lại rải rác trong cả khoảng, thay vì cùng lúc 10:00:00,5 và cùng lỗi tiếp. Có biến thể giữ lại một phần cố định của trần; điểm chung là không để các client đồng bộ.\n**Retry-After thắng công thức.** Nếu phản hồi 429 có header Retry-After, nhà cung cấp đang nói cho bạn biết khi nào hạn mức được đặt lại - chờ đúng khoảng đó thay vì tự đoán.\n**Tổng thời gian chờ có ngân sách.** Lịch ở bài tập tốn 12 giây chỉ để chờ, chưa tính thời gian của chính các lời gọi. Một khung chat không chờ nổi một phút, nên vòng thử lại phải dừng khi lần chờ kế tiếp vượt ngân sách - và chuyển sang dự phòng.",
      },
      {
        type: "code",
        language: "javascript",
        runnable: true,
        caption: "Vòng thử lại có ngân sách thời gian và fallback, chạy được: mô hình chính giả lập đang trả 503, dự phòng trả lời được. Lần thử cuối của mô hình chính không chờ - chờ xong mà không thử nữa chỉ phí thời gian người dùng - và mọi lần chờ đều kiểm ngân sách 20 giây trước. Mã thật dùng async/await và đặt thêm timeout cho từng lời gọi.",
        code: `// Giả lập: mô hình chính đang quá tải (503), mô hình dự phòng trả lời được.
// Mã thật dùng async/await; ở đây ngu() chỉ cộng vào đồng hồ giả để chạy ngay.
let dongHo = 0;                                // ms đã trôi qua
const ngu = (ms) => { dongHo += ms; };
const JITTER = [0.6, 0.2, 0.9];                // thực tế: Math.random()

function goiApi(model) {
  dongHo += 300;                               // mỗi lời gọi mất 300 ms
  if (model === "chinh") throw { status: 503 };
  return "trả lời từ " + model;
}

// 429, 5xx và timeout là lỗi tạm thời; 400, 401 thì thử lại cũng vô ích.
const coTheThuLai = (err) => err.status === 429 || err.status >= 500 || err.timeout === true;

function goiCoDuPhong(models, soLan = 3, nganSachMs = 20000) {
  for (const model of models) {
    for (let k = 0; k < soLan; k++) {
      try {
        const kq = goiApi(model);
        console.log(dongHo + " ms: " + model + " lần " + (k + 1) + " → OK");
        return kq;
      } catch (err) {
        console.log(dongHo + " ms: " + model + " lần " + (k + 1) + " → " + err.status);
        if (!coTheThuLai(err)) throw err;
        if (k === soLan - 1) break;            // lần cuối: không chờ, sang dự phòng
        const tran = Math.min(8000, 500 * 2 ** k);
        const cho = err.retryAfterMs ?? JITTER[k] * tran;
        if (dongHo + cho > nganSachMs) break;  // chờ nữa là vượt ngân sách người dùng
        ngu(cho);
      }
    }
  }
  throw new Error("Hết lượt ở cả mô hình chính và dự phòng");
}

console.log(goiCoDuPhong(["chinh", "du-phong"]));
// → 300 ms: chinh lần 1 → 503
// → 900 ms: chinh lần 2 → 503
// → 1400 ms: chinh lần 3 → 503
// → 1700 ms: du-phong lần 1 → OK
// → trả lời từ du-phong`,
      },
      {
        type: "paragraph",
        text: "**Fallback giữ sản phẩm chạy.** Hết lượt ở mô hình chính thì chuyển sang mô hình khác, cùng hoặc khác nhà cung cấp, như vòng lặp ngoài của đoạn mã trên. Prompt có thể cần chỉnh cho từng mô hình và chất lượng có thể khác, nên đo trước và ghi lại tỷ lệ fallback.\n**Circuit breaker ngừng gọi khi sự cố kéo dài.** Retry xử lý lỗi lẻ tẻ; khi nhà cung cấp sập hẳn, mỗi yêu cầu vẫn đốt ba lần thử và hơn một giây như trên trước khi tới dự phòng. Breaker đếm tỷ lệ lỗi gần đây: vượt ngưỡng thì \"mở\" - yêu cầu mới đi thẳng đường dự phòng, không gọi nhà cung cấp nữa. Sau một khoảng, nó \"nửa mở\": cho vài yêu cầu thử; thành công thì đóng lại, lỗi thì mở tiếp.\n**Idempotency cho bước có tác dụng phụ.** Timeout không cho biết thao tác đã chạy hay chưa. Gọi lại chính mô hình thường chỉ tốn thêm tiền; nhưng nếu sau lời gọi là gửi email hay tạo ticket, gắn cho mỗi thao tác logic một idempotency key cố định qua mọi lần thử, để bên nhận bỏ qua bản trùng thay vì làm hai lần.",
      },
      {
        type: "callout",
        label: "Retry cũng tốn tiền",
        text: "Một lời gọi timeout ở phía bạn có thể vẫn đang chạy và vẫn được tính phí ở phía nhà cung cấp. Ba lần thử trên mô hình chính rồi một lần ở dự phòng là bốn lời gọi có thể đều bị tính tiền cho một câu trả lời. Giới hạn số lần thử là giới hạn cả thời gian lẫn tiền.",
      },
      {
        type: "closing",
        lines: [
          "Nhà cung cấp sẽ hỏng; câu hỏi là ứng dụng của bạn hỏng theo, hay xuống cấp nhẹ nhàng.",
          "Fallback cần một mô hình thứ hai đã được đo trước - bài sau là cách đo và chọn nó.",
        ],
      },
    ],
  },
  {
    id: 1865,
    slug: "chon-mo-hinh-va-nha-cung-cap-llm",
    title: "LLM API, Bài 6: Chọn mô hình và nhà cung cấp",
    subtitle: "Đo trên bộ việc của bạn, xét cả dữ liệu và điều khoản, và giữ một lớp trừu tượng mỏng.",
    duration: "12 phút",
    difficulty: "Trung bình",
    emoji: "⚖️",
    track: "professional",
    whyItMatters:
      "Bảng xếp hạng công khai đo việc của người khác. Mô hình tốt nhất cho bạn là mô hình đủ tốt trên việc của bạn, trong ngân sách độ trễ và chi phí của bạn, và được phép xử lý dữ liệu của bạn. Chọn sai thì trả giá bằng tiền, bằng chất lượng, hoặc bằng một cuộc họp với bộ phận pháp chế.",
    openingQuestion:
      "Hai mô hình: A đứng đầu một bảng xếp hạng công khai, B xếp thấp hơn nhưng rẻ và nhanh hơn. Làm sao chọn cho tính năng trích xuất hoá đơn của bạn?",
    openingOptions: [
      "Chọn A, vì mô hình đứng đầu bảng xếp hạng thì làm tốt mọi việc",
      "Chọn B, vì trích xuất là việc dễ nên mô hình nào cũng làm được",
      "Chạy cả hai trên vài chục hoá đơn thật có đáp án, so chất lượng, độ trễ, giá",
      "Chọn mô hình mới ra gần nhất, vì mô hình mới luôn vượt mô hình cũ",
    ],
    correctOption: 2,
    explanation:
      "Bảng xếp hạng đo trên bộ bài chung, còn việc của bạn có định dạng, ngôn ngữ và trường hợp khó riêng - hoá đơn tiếng Việt, ảnh chụp mờ, nhiều mẫu khác nhau. Cách đáng tin duy nhất là một bộ ví dụ thật có đáp án (dù chỉ vài chục) và chạy mọi ứng viên trên nó, đo chất lượng cùng độ trễ và chi phí. Nếu B đủ tốt thì B thắng vì rẻ và nhanh hơn; nếu không thì bạn biết chính xác A đáng giá bao nhiêu. Bộ ví dụ này còn dùng lại mỗi khi có mô hình mới - chặng về đánh giá (evals) sẽ đi sâu.",
    diagram: [
      { label: "Bộ ví dụ thật có đáp án", arrow: true },
      { label: "Chạy mọi ứng viên: chất lượng, độ trễ, chi phí", arrow: true },
      { label: "Lọc theo dữ liệu, vùng lưu trữ, điều khoản", arrow: true },
      { label: "Chọn, sau một lớp trừu tượng mỏng" },
    ],
    realWorldExample: {
      company: "OpenAI ngừng các mô hình Completions cũ (2023-2024)",
      description:
        "Tháng 7/2023 OpenAI thông báo ngừng nhóm mô hình Completions cũ, trong đó có text-davinci-003, và tắt hẳn vào ngày 4/1/2024. Ứng dụng ghi cứng tên mô hình ở nhiều chỗ phải tìm và sửa từng nơi, rồi đoán xem prompt cũ có còn chạy tốt trên mô hình thay thế hay không. Nhóm có một hàm gọi chung và một bộ ví dụ có đáp án thì đổi tên mô hình ở một chỗ và biết kết quả sau một lần chạy. Nhà cung cấp nào cũng ngừng mô hình theo chu kỳ, nên đây là việc sẽ lặp lại chứ không phải sự cố hiếm.",
    },
    quiz: [
      {
        question: "Bộ chuyển đổi cho nhà cung cấp B in ra gì?\n```\nconst LY_DO = { end_turn: \"xong\", stop: \"xong\", max_tokens: \"bi_cat\" };\n\nfunction chuanB(r) {\n  return LY_DO[r.choices[0].finish_reason] ?? \"khong_ro\";\n}\n\nconsole.log(chuanB({ choices: [{ finish_reason: \"length\" }] }));\n```",
        options: [
          "bi_cat, vì length và max_tokens cùng nghĩa là bị cắt",
          "khong_ro, vì \"length\" chưa có trong bảng LY_DO",
          "undefined, vì ?? chỉ thay null chứ không thay undefined",
          "Lỗi TypeError, vì đọc một khoá không có trong LY_DO",
        ],
        correct: 1,
        explanation:
          "Đọc một khoá không tồn tại trên object JavaScript trả về undefined chứ không ném lỗi (khác dict của Python, nơi nó ném KeyError), và ?? thay cả null lẫn undefined - nên hàm in khong_ro. Mã không tự biết length và max_tokens cùng nghĩa: chính bảng ánh xạ phải nói điều đó. Đây là lỗi thật của một lớp trừu tượng: B báo bị cắt bằng chữ length, nên mọi câu trả lời bị cắt của B thành khong_ro. Mặc định khong_ro là an toàn chỉ khi mã gọi coi nó là chưa dùng được; sửa tận gốc là thêm length: \"bi_cat\" vào bảng.",
      },
      {
        question: "Vì sao nơi lưu dữ liệu và điều khoản huấn luyện là tiêu chí kỹ thuật, không chỉ pháp lý?",
        options: [
          "Vì mô hình lưu ở vùng gần người dùng luôn trả lời chính xác hơn",
          "Vì chúng quyết định có được gửi loại dữ liệu đó lên API hay không",
          "Vì điều khoản huấn luyện làm mô hình chạy chậm hơn khi có dữ liệu nhạy cảm",
          "Vì các nhà cung cấp tính giá khác nhau theo độ nhạy cảm của dữ liệu",
        ],
        correct: 1,
        explanation:
          "Nếu dữ liệu khách hàng không được phép rời một vùng địa lý, hoặc hợp đồng cấm để bên thứ ba dùng dữ liệu huấn luyện, thì một mô hình không đáp ứng bị loại dù nó tốt nhất. Đây là ràng buộc cứng, kiểm trước khi tốn công đo chất lượng. Điều khoản khác nhau theo gói dịch vụ và đổi theo thời gian - đọc bản hiện hành.",
      },
      {
        question: "Lớp trừu tượng giữa ứng dụng và nhà cung cấp nên mỏng hay dày?",
        options: [
          "Dày: bọc mọi tính năng riêng của từng nhà cung cấp ngay từ đầu",
          "Mỏng: một giao diện nội bộ cho các thao tác bạn thực sự dùng",
          "Không cần: gọi thẳng SDK ở mọi nơi, đổi thì tìm và thay",
          "Dày: tự viết lại mọi SDK để không phụ thuộc thư viện nào",
        ],
        correct: 1,
        explanation:
          "Một hàm nội bộ kiểu goiLLM({system, messages, maxTokens}) trả về {text, stopReason, usage} là đủ để đổi nhà cung cấp ở một chỗ, thêm fallback và ghi log thống nhất. Bọc mọi tính năng riêng từ đầu là tối ưu sớm, tốn công cho thứ chưa dùng. Gọi thẳng SDK ở ba mươi chỗ biến việc đổi nhà cung cấp thành một dự án.",
      },
      {
        question: "Tính năng mới, chưa có người dùng. Chiến lược chọn mô hình hợp lý?",
        options: [
          "Dùng một mô hình đủ mạnh để chứng minh tính năng, tối ưu chi phí sau",
          "Tối ưu chi phí ngay bằng mô hình nhỏ nhất, vì chưa có ai dùng",
          "Tự huấn luyện mô hình riêng trước, để không phụ thuộc nhà cung cấp",
          "Chạy song song ba nhà cung cấp cho mọi yêu cầu để chọn câu tốt nhất",
        ],
        correct: 0,
        explanation:
          "Giai đoạn đầu, rủi ro lớn nhất là tính năng không có ích - không phải hoá đơn. Mô hình đủ mạnh giúp bạn biết tính năng có đáng làm không; khi có lưu lượng và bộ ví dụ, tối ưu sang mô hình rẻ hơn mới có cơ sở. Mô hình nhỏ nhất ngay từ đầu có thể làm bạn kết luận sai rằng ý tưởng không chạy.",
      },
      {
        question: "Nhà cung cấp ra mô hình mới. Khi nào nên chuyển?",
        options: [
          "Ngay khi ra mắt, vì bản mới cùng dòng thường vượt bản cũ trên benchmark",
          "Khi chạy bộ ví dụ của bạn thấy nó tốt hơn hoặc rẻ hơn mà đủ tốt",
          "Chỉ khi bản cũ bị ngừng, vì prompt hiện tại đã tối ưu cho bản cũ",
          "Khi bảng xếp hạng cho thấy nó hơn ở hạng mục gần việc của bạn",
        ],
        correct: 1,
        explanation:
          "Mô hình mới có thể tốt hơn trung bình mà kém hơn ở đúng việc của bạn, hoặc đổi định dạng đầu ra làm gãy phần parse - benchmark và bảng xếp hạng, kể cả ở hạng mục gần, đều đo trên dữ liệu của người khác. Bộ ví dụ biến câu hỏi \"có nên chuyển\" thành một lần chạy. Chờ tới khi bản cũ bị ngừng thì bỏ lỡ những lần chuyển rẻ hơn mà đủ tốt, và khi buộc phải chuyển vẫn phải chạy bộ ví dụ trước để biết prompt cần sửa gì.",
      },
    ],
    keyTakeaways: [
      "Mô hình tốt nhất là mô hình đủ tốt trên việc của bạn, rẻ và nhanh nhất.",
      "Một bộ vài chục ví dụ thật có đáp án đáng tin hơn mọi bảng xếp hạng.",
      "Nơi lưu dữ liệu và điều khoản huấn luyện là ràng buộc cứng, kiểm trước.",
      "Lớp trừu tượng mỏng: một hàm nội bộ, không phải bọc mọi tính năng.",
      "Chứng minh tính năng trước, tối ưu chi phí khi có lưu lượng và dữ liệu đo.",
    ],
    practicePrompt: {
      question: "Ứng dụng xử lý hồ sơ bệnh nhân, dữ liệu phải ở trong nước. Bước đầu khi chọn mô hình?",
      options: [
        "Lọc ứng viên theo vùng xử lý dữ liệu và điều khoản trước khi đo chất lượng",
        "Đo chất lượng mọi mô hình phổ biến trước, rồi hỏi pháp chế về mô hình tốt nhất",
        "Chọn mô hình tốt nhất và ẩn danh dữ liệu bằng cách xoá trường họ tên là đủ",
        "Chọn mô hình có cửa sổ ngữ cảnh lớn nhất để chứa trọn một hồ sơ bệnh án",
      ],
      correct: 0,
      explanation:
        "Ràng buộc cứng loại ứng viên trước, đo chất lượng sau - không thì bạn tốn công đo những mô hình không được phép dùng. Xoá họ tên chưa phải ẩn danh: hồ sơ y tế có nhiều trường định danh gián tiếp. Cửa sổ ngữ cảnh là ràng buộc cần đủ, không phải tiêu chí để tối đa hoá.",
    },
    summary: {
      keyIdea: "Chọn mô hình bằng phép đo trên việc của bạn, trong ràng buộc dữ liệu và điều khoản.",
      formula: "Ứng viên = qua ràng buộc cứng (dữ liệu, điều khoản, ngữ cảnh); chọn = đủ tốt trên bộ ví dụ, rồi rẻ và nhanh nhất.",
      commonMistake: "Chọn theo bảng xếp hạng công khai rồi khoá chết vào một SDK gọi rải rác khắp mã.",
      action: "Gom 30 ví dụ thật có đáp án cho tính năng LLM quan trọng nhất của bạn - đó là tài sản dùng lại mãi.",
    },
    application: {
      title: "Làm ngay hôm nay",
      message:
        "Đếm số chỗ trong mã gọi thẳng SDK nhà cung cấp. Nếu nhiều hơn một, gom chúng về một hàm nội bộ trả về nội dung, lý do dừng và usage.",
      secondary: "Chặng sau: đưa kiến thức của riêng bạn vào mô hình bằng truy xuất (RAG).",
    },
    sections: [
      {
        type: "lead",
        text: "Thị trường mô hình đổi nhanh hơn chu kỳ phát hành của hầu hết sản phẩm. Bài này không nói nên chọn mô hình nào - câu trả lời đó sẽ cũ trước khi bạn đọc xong - mà nói cách chọn và cách giữ quyền chọn lại.",
      },
      {
        type: "conceptTable",
        title: "Tiêu chí chọn mô hình",
        concepts: [
          { vi: "Nơi xử lý và lưu dữ liệu", en: "Data residency", def: "Ràng buộc cứng. Kiểm bằng: tài liệu và hợp đồng của gói dịch vụ." },
          { vi: "Điều khoản dùng dữ liệu để huấn luyện", en: "Training terms", def: "Ràng buộc cứng. Kiểm bằng: điều khoản hiện hành của gói bạn dùng." },
          { vi: "Cửa sổ ngữ cảnh", en: "Context window", def: "Ràng buộc: đủ hay không. Kiểm bằng: token lớn nhất của đầu vào thật + đầu ra." },
          { vi: "Chất lượng trên việc của bạn", en: "Task quality", def: "Tiêu chí chính. Kiểm bằng: bộ ví dụ thật có đáp án." },
          { vi: "Độ trễ", en: "Latency", def: "Tiêu chí. Kiểm bằng: đo p50 và p95 trên chính request của bạn." },
          { vi: "Chi phí", en: "Cost", def: "Tiêu chí. Kiểm bằng: usage thật × giá × lưu lượng." },
        ],
      },
      {
        type: "paragraph",
        text: "**Loại trước, đo sau.** Ràng buộc cứng - nơi xử lý dữ liệu, điều khoản huấn luyện, cửa sổ ngữ cảnh - chỉ có đạt hay không, và kiểm bằng cách đọc tài liệu, rẻ. Đo chất lượng tốn công; đừng tốn nó cho mô hình mà pháp chế sẽ gạch tên.\n**Vì sao bảng xếp hạng không trả lời câu hỏi của bạn.** Benchmark công khai đo một bộ bài chung, thường bằng tiếng Anh, theo định dạng của người ra đề. Việc của bạn có ngôn ngữ, định dạng và trường hợp khó riêng; một mô hình hơn vài điểm trên benchmark vẫn có thể kém hẳn trên hoá đơn tiếng Việt chụp mờ. Bảng xếp hạng giúp chọn ứng viên, không giúp quyết định.\n**Một bộ ví dụ nhỏ đo được gì, và không đo được gì.** Với 30 ví dụ có đáp án, mỗi ví dụ là khoảng 3,3 điểm phần trăm. 27/30 so với 18/30 là khác biệt thật; 26/30 so với 25/30 chỉ là hơn kém một ví dụ, và có thể đảo ngược khi đổi bộ ví dụ. Bộ nhỏ đủ để loại mô hình kém hẳn và bắt lỗi định dạng; muốn tách hai mô hình sát nhau thì cần nhiều ví dụ hơn - lúc đó độ trễ (đo p50 và p95 trên chính request của bạn) và chi phí thường là thứ quyết định.",
      },
      { type: "heading", text: "Giữ quyền chọn lại bằng một lớp trừu tượng mỏng" },
      {
        type: "code",
        language: "javascript",
        runnable: true,
        caption: "Một giao diện nội bộ, hai bộ chuyển đổi giả lập hai nhà cung cấp. Đổi tên trường là phần dễ; phần hay bị quên là giá trị: \"max_tokens\" của A và \"length\" của B cùng nghĩa là bị cắt, và mã gọi goiLLM chỉ nên phải biết một tên.",
        code: `// A theo dạng Messages API của Anthropic, B theo dạng Chat Completions của OpenAI.
// Tên trường khác nhau, và giá trị lý do dừng cũng khác nhau.
const nhaCungCap = {
  a: {
    goi: (req) => ({ content: [{ type: "text", text: "Xin chào từ A" }], stop_reason: "end_turn",
                     usage: { input_tokens: 12, output_tokens: 4 } }),
    chuan: (r) => ({ text: r.content[0].text, stop: r.stop_reason,
                     vao: r.usage.input_tokens, ra: r.usage.output_tokens }),
  },
  b: {
    goi: (req) => ({ choices: [{ message: { content: "Xin chào từ B, hôm" }, finish_reason: "length" }],
                     usage: { prompt_tokens: 12, completion_tokens: 6 } }),
    chuan: (r) => ({ text: r.choices[0].message.content, stop: r.choices[0].finish_reason,
                     vao: r.usage.prompt_tokens, ra: r.usage.completion_tokens }),
  },
};

// Chuẩn hoá cả giá trị: "max_tokens" của A và "length" của B cùng nghĩa là bị cắt.
// Giá trị chưa có trong bảng thì coi là chưa dùng được, không đoán.
const LY_DO = { end_turn: "xong", stop: "xong", max_tokens: "bi_cat", length: "bi_cat" };

function goiLLM(ten, req) {
  const p = nhaCungCap[ten];
  const kq = p.chuan(p.goi(req));
  return { ...kq, stop: LY_DO[kq.stop] ?? "khong_ro" };
}

for (const ten of ["a", "b"]) {
  const kq = goiLLM(ten, { system: "...", messages: [] });
  console.log(ten + ": " + kq.text + " | dừng: " + kq.stop + " | token " + kq.vao + "/" + kq.ra);
}
// → a: Xin chào từ A | dừng: xong | token 12/4
// → b: Xin chào từ B, hôm | dừng: bi_cat | token 12/6`,
      },
      {
        type: "paragraph",
        text: "**Giao diện chỉ gồm những gì bạn dùng hôm nay.** system, messages, maxTokens đi vào; text, lý do dừng đã chuẩn hoá và usage đi ra. Đổi nhà cung cấp thì viết thêm một bộ chuyển đổi, không sửa chỗ gọi.\n**Một chỗ cho mọi thứ dùng chung.** Retry, fallback, timeout và ghi usage để tính tiền - các bài 2, 4 và 5 của chặng này - gắn một lần ở đây thay vì rải khắp mã.\n**Lớp mỏng không xoá được khác biệt.** Prompt tốt cho mô hình này có thể kém ở mô hình kia; tính năng riêng như cách khai báo công cụ, chế độ bám schema hay prompt caching mỗi nơi một kiểu. Đừng bọc trước tính năng bạn chưa dùng - thêm vào giao diện khi thật sự cần, và chạy lại bộ ví dụ mỗi khi đổi mô hình phía sau nó.",
      },
      {
        type: "comparison",
        left: {
          label: "Tối ưu sớm",
          text: "Chọn mô hình rẻ nhất trước khi biết tính năng có ích; bọc mọi tính năng của ba nhà cung cấp; tự huấn luyện mô hình riêng từ tuần đầu.",
        },
        right: {
          label: "Đúng thời điểm",
          text: "Mô hình đủ mạnh để chứng minh giá trị; một hàm nội bộ mỏng; tối ưu khi đã có lưu lượng và bộ ví dụ để đo.",
        },
      },
      {
        type: "callout",
        label: "Bộ ví dụ là tài sản",
        text: "Mô hình, giá và nhà cung cấp sẽ đổi nhiều lần trong đời sản phẩm; bộ ví dụ có đáp án là thứ duy nhất trong bài này không cũ đi theo chúng. Gom nó một lần, giữ đáp án cập nhật, và mỗi lựa chọn sau chỉ còn là chạy lại. Chặng đánh giá (evals) sẽ biến nó thành quy trình.",
      },
      {
        type: "closing",
        lines: [
          "Chọn bằng phép đo trên việc của bạn, và giữ quyền chọn lại - giá đổi, mô hình mới ra, mô hình cũ bị ngừng sẽ cho bạn lý do dùng tới quyền đó.",
          "Hết chặng LLM API. Chặng sau: đưa tài liệu của riêng bạn vào mô hình bằng RAG.",
        ],
      },
    ],
  },
];
