import type { Lesson } from "./lesson-types";

export const READING_STATEMENTS_LESSONS: Lesson[] = [
  {
    "id": 1690,
    "slug": "doc-chu-thich-va-tai-lieu-trong-ma",
    "title": "Đọc chú thích trong mã - nơi giữ lý do mà mã không tự nói",
    "subtitle": "Mã nói hệ thống làm gì; chú thích là nơi gần mã nhất nói vì sao nó làm thế.",
    "duration": "10 phút",
    "difficulty": "Trung bình",
    "track": "professional",
    "emoji": "📑",
    "whyItMatters": "Người dọn một đoạn mã trông thừa thường khôi phục đúng lỗi mà đoạn đó được viết ra để chặn - vì lý do nằm trong đầu người viết cũ, không nằm trong tệp.",
    "openingQuestion": "Chú thích nào đáng giá nhất khi đọc một kho mã lạ?",
    "openingOptions": [
      "Chú thích giải thích vì sao chọn cách này thay vì cách hiển nhiên hơn",
      "Chú thích mô tả tham số đầu vào và giá trị trả về của từng hàm công khai",
      "Chú thích tóm tắt luồng xử lý chính của từng thành phần trong hệ thống",
      "Chú thích ghi lại lịch sử thay đổi và người chịu trách nhiệm cho mỗi phần"
    ],
    "correctOption": 0,
    "explanation": "Ba loại kia đều đọc được từ chính mã và từ lịch sử kho mã, tuy tốn công. Lý do chọn một cách thay vì cách hiển nhiên hơn thì không suy ra được từ đâu - và nó là thứ ngăn người đọc dọn dẹp đúng chỗ đã được cân nhắc kỹ, rồi khôi phục lại đúng lỗi mà người trước đã trả giá để tránh.",
    "diagram": [
      {
        "label": "Mã nói CÁI GÌ; chú thích nói VÌ SAO",
        "arrow": true
      },
      {
        "label": "Cái gì thì đọc được từ mã, vì sao thì không",
        "arrow": true
      },
      {
        "label": "Chú thích lặp lại mã là nợ - nó lệch khi mã đổi",
        "arrow": true
      },
      {
        "label": "Chú thích đáng viết nhất: cách đã thử và bỏ vì lý do gì"
      }
    ],
    "realWorldExample": {
      "company": "Unix bản 6: \"You are not expected to understand this\"",
      "description": "Trong mã nhân Unix bản 6 (1975), cạnh đoạn chuyển ngữ cảnh giữa các tiến trình, có dòng chú thích nổi tiếng \"You are not expected to understand this\". Nó báo đây là chỗ khó nhưng không nói vì sao mã làm thế, và nhiều thế hệ sinh viên học Unix qua cuốn bình chú của John Lions đã phải tự dựng lại lý do. Dennis Ritchie về sau viết hẳn một bài giải thích đoạn đó - một chú thích \"vì sao\" ra đời muộn hàng chục năm."
    },
    "quiz": [
      {
        "question": "Đoạn mã này in ra gì?\n```\ndef giam_gia(tong):\n    # Giảm 10% cho đơn từ 500000 trở lên.\n    if tong >= 500000:\n        return tong * 0.8\n    return tong\n\nprint(giam_gia(500000))\n```",
        "options": [
          "400000.0 (= 500000 × 0,8, theo dòng mã)",
          "450000.0 (= 500000 × 0,9, theo chú thích)",
          "500000 (đọc >= như >, nên đúng mốc không được giảm)",
          "400000 (= 500000 × 0,8, tưởng kết quả vẫn là số nguyên)"
        ],
        "correct": 0,
        "explanation": "Python không đọc chú thích: dòng mã nhân 0.8, tức giảm 20%, dù chú thích hứa 10%. Điều kiện >= gồm cả đúng mốc 500000 nên đơn này được giảm, và nhân với số thực 0.8 trả về số thực nên in ra có \".0\". Câu hỏi còn lại thì đoạn mã không trả lời được: ý định là 10% hay 20%? Muốn biết phải tra lịch sử của dòng đó - và trong lúc chưa biết, chú thích lệch đã kịp dẫn người đọc tính sai."
      },
      {
        "question": "Vì sao chú thích về lý do ít lỗi thời hơn chú thích về hành vi?",
        "options": [
          "Vì ràng buộc dẫn tới quyết định thường tồn tại lâu hơn cách triển khai cụ thể",
          "Vì lý do viết bằng ngôn ngữ tự nhiên nên không phụ thuộc vào cú pháp của mã",
          "Vì chú thích về lý do thường được rà soát kỹ hơn nên ít khi sai ngay từ lúc viết",
          "Vì lý do thường ngắn hơn mô tả hành vi nên có ít chỗ để trở nên sai lệch"
        ],
        "correct": 0,
        "explanation": "Một hàm có thể được viết lại ba lần trong hai năm, còn giới hạn tần suất của đối tác buộc nó phải chờ thì vẫn nguyên. Mọi chú thích đều viết bằng ngôn ngữ tự nhiên, nên đó không phải điểm khác biệt; độ ngắn và mức được rà soát lúc viết cũng không quyết định chú thích lệch nhanh hay chậm. Thứ quyết định là nó bám vào cái gì: hành vi đổi theo từng lần sửa mã, ràng buộc bên ngoài thì không."
      },
      {
        "question": "Chú thích nào đáng viết nhất khi kết thúc một việc khó?",
        "options": [
          "Những cách đã thử và bỏ, kèm lý do bỏ từng cách",
          "Mô tả chi tiết cách mà giải pháp cuối cùng hoạt động",
          "Danh sách các trường hợp đặc biệt mà mã đang xử lý",
          "Ghi chú về những phần còn có thể cải thiện trong tương lai"
        ],
        "correct": 0,
        "explanation": "Cách giải pháp cuối hoạt động và các trường hợp đặc biệt nó xử lý đều đọc được từ mã. Kinh nghiệm âm bản thì không: không ai viết nó vì nó không mang lại uy tín và cũng không có chỗ tự nhiên để viết. Người tiếp theo nhìn mã sẽ thấy ngay cách hiển nhiên mà bạn đã thử và bỏ - như round() trong ví dụ phí giao hàng."
      },
      {
        "question": "Vì sao chú thích cạnh một con số kỳ lạ lại quan trọng?",
        "options": [
          "Vì không có nó thì người sau sẽ chỉnh con số đó mà không biết nó từ đâu ra",
          "Vì mọi con số cố định trong mã đều là dấu hiệu của mã kém chất lượng",
          "Vì con số cố định nào cũng sẽ phải đổi khi hệ thống mở rộng quy mô",
          "Vì chỉ cần đặt tên cho con số là người sau hiểu được nó từ đâu ra"
        ],
        "correct": 0,
        "explanation": "Một thời gian chờ ba giây có thể là con số tuỳ ý hoặc là con số đo được từ phân vị 99 của một dịch vụ cụ thể. Hai trường hợp trông giống hệt nhau trong mã và dẫn tới hai hành động khác hẳn. Đặt tên như GIA_MOI_KG nói con số dùng vào việc gì, không nói nó từ đâu ra; và nhiều con số cố định là đúng, như giá trong một hợp đồng."
      },
      {
        "question": "Khi nào tài liệu ngoài mã tốt hơn chú thích trong mã?",
        "options": [
          "Khi nội dung nói về nhiều thành phần cùng lúc nên không thuộc về tệp nào",
          "Khi lời giải thích dài hơn mức đọc thoải mái được ngay lúc đang đọc mã",
          "Khi đoạn mã còn đổi thường xuyên, để giải thích ở ngoài cho khỏi bị lệch",
          "Khi nội dung cần được cập nhật thường xuyên hơn so với mã nguồn"
        ],
        "correct": 0,
        "explanation": "Tiêu chí là PHẠM VI, không phải độ dài hay tần suất đổi: một lý do dài mười dòng về đúng một hàm vẫn nên nằm cạnh hàm đó. Đưa giải thích ra ngoài để \"khỏi lệch\" là ngược: tài liệu ngoài lệch NHANH hơn, vì nó không nằm cạnh thứ nó mô tả nên người sửa mã không thấy nó."
      }
    ],
    "keyTakeaways": [
      "Cái gì đọc được từ mã; vì sao chỉ còn trong chú thích, lịch sử kho mã và trí nhớ người viết.",
      "Không trình biên dịch hay kiểm thử nào đọc chú thích - nên chú thích tả hành vi lệch mà không ai hay.",
      "Lý do sống lâu hơn hành vi, vì ràng buộc bên ngoài sống lâu hơn cách triển khai.",
      "Chú thích và mã vênh nhau: máy chạy theo mã, còn lịch sử của dòng đó cho biết bên nào sai.",
      "Đáng viết nhất: con số từ đâu ra, cách đã thử và bỏ, và vì sao không dùng cách hiển nhiên."
    ],
    "practicePrompt": {
      "question": "Bạn thấy một dòng mã trông thừa và không có chú thích. Nên làm gì?",
      "options": [
        "Tìm trong lịch sử kho mã xem nó được thêm vào lúc nào và cùng với thay đổi gì",
        "Xoá nó đi và chạy bộ kiểm thử, vì kiểm thử xanh nghĩa là dòng đó thừa",
        "Giữ nguyên mãi, vì dòng mã không ai hiểu thì tuyệt đối không bao giờ nên đụng tới",
        "Hỏi người viết cũ trước tiên, vì lịch sử kho mã không lưu lại lý do sửa"
      ],
      "correct": 0,
      "explanation": "Bộ kiểm thử xanh không chứng minh dòng đó thừa - trường hợp mà nó xử lý có thể chính là trường hợp chưa có kiểm thử. Giữ nguyên mãi mà không hiểu thì để lại câu hỏi y nguyên cho người sau. Lịch sử kho mã có lưu lý do - trong thông điệp commit và lượt rà soát - và người viết cũ thường đã rời đi; hỏi họ là bước sau, khi lịch sử không đủ. Lịch sử kho mã thì hay cho câu trả lời trong hai phút, qua chính lần sửa lỗi đã sinh ra dòng đó."
    },
    "summary": {
      "keyIdea": "Đọc chú thích như một giả thuyết về ý định, kiểm nó bằng mã và lịch sử; viết chú thích cho điều mã không tự nói được.",
      "formula": "Viết lý do và cách đã bỏ; đừng viết lại thứ mã đã nói.",
      "commonMistake": "Tin một chú thích lệch vì nó nghe chắc chắn, rồi sửa mã theo nó.",
      "action": "Lần tới gặp chú thích vênh với mã, tra lịch sử dòng đó trước khi tin bên nào."
    },
    "application": {
      "title": "Làm ngay hôm nay",
      "message": "Tìm một con số cố định trong mã của bạn và thêm một dòng: nó từ đâu ra, đo được hay chọn tuỳ ý.",
      "secondary": "Rồi với việc khó gần nhất bạn vừa làm xong, viết hai câu về những cách đã thử và bỏ. Đó là phần duy nhất người sau không tự dựng lại được."
    },
    "sections": [
      {
        "type": "lead",
        "text": "Mở một hàm lạ, bạn đọc được nó làm gì - chậm, nhưng đọc được. Thứ không đọc được là vì sao nó làm theo cách đó chứ không theo cách hiển nhiên hơn, và phần lớn thời gian đọc một kho mã lạ bị tiêu vào việc đoán lại những lý do ấy.\nBài này trả lời hai câu: chú thích (comment) nào đáng tin khi đọc, và chú thích nào đáng viết trước khi bạn rời một đoạn mã."
      },
      {
        "type": "heading",
        "text": "Mã nói cái gì, chỉ chú thích nói được vì sao"
      },
      {
        "type": "paragraph",
        "text": "**Cái gì đọc được từ mã, vì sao thì không.** Một vòng lặp, một điều kiện, một con số 3 - đọc kỹ là biết chúng làm gì. Nhưng không dòng nào cho biết người viết đã cân nhắc cách nào khác, vì sao bỏ, hay con số 3 đo từ đâu. Thông tin ấy chỉ còn ở ba chỗ: chú thích, lịch sử kho mã, và trí nhớ của người viết - mà chỗ thứ ba rời công ty cùng họ.\n**Vì sao chú thích tả hành vi lệch nhanh.** Trình biên dịch không đọc chú thích, kiểm thử cũng không. Ai đó đổi mã mà quên sửa dòng chú thích phía trên thì không gì báo lỗi, và chú thích cứ thế mô tả một phiên bản không còn tồn tại. Mỗi lần sửa hành vi là một lần cơ hội lệch, nên loại chú thích này lỗi thời theo đúng nhịp mã thay đổi.\n**Vì sao chú thích về lý do sống lâu hơn.** Lý do bám vào ràng buộc nằm ngoài mã - giới hạn tần suất gọi của đối tác, một điều khoản hợp đồng, một sự cố đã xảy ra - và ràng buộc thường sống lâu hơn cách triển khai. Hàm có thể được viết lại ba lần; giới hạn của đối tác vẫn nguyên.\n**Khi nào viết ra ngoài mã.** Nội dung nói về nhiều thành phần cùng lúc - một đơn hàng đi qua năm dịch vụ, một quyết định kiến trúc - không thuộc về tệp nào, nên nó vào README hoặc bản ghi quyết định kiến trúc (ADR, architecture decision record). Tiêu chí là phạm vi, không phải độ dài: lý do dài mười dòng về đúng một hàm vẫn nên nằm cạnh hàm đó. Cái giá phải biết trước: tài liệu ngoài mã lệch nhanh hơn, vì nó không nằm cạnh thứ nó mô tả nên người sửa mã không thấy nó."
      },
      {
        "type": "callout",
        "label": "Sai lầm thường gặp: tin chú thích hơn mã",
        "text": "Một chú thích lệch tệ hơn không có chú thích nào: nó nghe chắc chắn, nên người đọc thôi kiểm bằng mã. Hãy đọc chú thích như một giả thuyết về ý định. Khi nó và mã nói khác nhau, máy chạy theo mã - nhưng đừng vội kết luận mã đúng, vì có khi chính mã đã trôi khỏi ý định. Tra lịch sử của dòng đó (git blame, rồi commit và lượt rà soát đã sinh ra nó) để biết bên nào đổi sau và vì sao, rồi sửa hoặc xoá chú thích sai ngay lúc ấy."
      },
      {
        "type": "heading",
        "text": "Ba loại chú thích đáng tìm khi đọc - và đáng viết trước khi rời đi"
      },
      {
        "type": "code",
        "language": "python",
        "runnable": true,
        "code": "import math\n\n# 15000 đồng/kg: giá trong hợp đồng với hãng vận chuyển (bản 2024), không phải số tự chọn.\nGIA_MOI_KG = 15000\n\ndef phi_giao_hang(kg):\n    # Miễn phí cho đơn dưới 2 kg.\n    if kg < 1:\n        return 0\n    # Làm tròn LÊN vì hãng tính 1,2 kg thành 2 kg.\n    # Đã thử round(): đơn 1,2 kg bị thu 15000 trong khi hãng tính ta 30000.\n    return math.ceil(kg) * GIA_MOI_KG\n\nprint(phi_giao_hang(0.5))  # → 0\nprint(phi_giao_hang(1.5))  # → 30000 - chú thích hứa miễn phí, máy chạy theo mã\nprint(phi_giao_hang(1.2))  # → 30000 - đúng bằng số hãng tính",
        "caption": "Bốn dòng chú thích, hai số phận. \"Miễn phí cho đơn dưới 2 kg\" tả lại mã và đã lệch: điều kiện trong mã là dưới 1 kg, không gì báo lỗi, và đơn 1,5 kg vẫn bị thu 30000. Ba dòng còn lại là ba loại đáng tìm khi đọc và đáng viết trước khi rời đi: con số từ đâu ra (15000 theo hợp đồng), vì sao không dùng cách hiển nhiên (làm tròn lên), và cách đã thử rồi bỏ (round()). Thiếu chúng, người sau thấy math.ceil \"thu thừa của khách\" và đổi lại thành round()."
      },
      {
        "type": "closing",
        "lines": [
          "Chú thích đáng giá nhất thường được viết ngay sau một lần thất bại: lúc cách hiển nhiên vừa không chạy, bạn là người duy nhất biết vì sao.",
          "Bài sau đọc một nguồn khác mà đội cũng tự sinh ra rồi ít ai đọc kỹ - báo cáo độ phủ kiểm thử - với cùng câu hỏi: con số ấy nói gì, và nó giấu gì."
        ]
      }
    ]
  },

  {
    "id": 1691,
    "slug": "doc-do-phu-kiem-thu-theo-ty-trong",
    "title": "Đọc độ phủ kiểm thử - so module lớn với module nhỏ",
    "subtitle": "Con số tuyệt đối không so được giữa hai phần khác quy mô; tỷ lệ thì so được, nếu biết nó đếm gì và giấu gì.",
    "duration": "9 phút",
    "difficulty": "Trung bình",
    "track": "professional",
    "emoji": "📐",
    "interactiveType": "ratios",
    "whyItMatters": "Quyết định dồn công kiểm thử vào đâu thường được đưa ra từ một bảng phần trăm, và đọc sai bảng đó nghĩa là một tuần công đổ vào chỗ không có rủi ro.",
    "openingQuestion": "Module A phủ 90%, module B phủ 60%. Nên dồn công vào đâu?",
    "openingOptions": [
      "Chưa biết - phải xem phần chưa phủ của mỗi bên là phần nào",
      "Module B, bởi vì độ phủ thấp hơn nên rủi ro còn lại tương đối lớn hơn",
      "Module A, vì đã gần đạt mức cao nên hoàn thiện nốt sẽ nhanh hơn",
      "Chia đều cho cả hai để độ phủ chung tăng đồng đều"
    ],
    "correctOption": 0,
    "explanation": "Mười phần trăm chưa phủ của module A có thể là toàn bộ nhánh xử lý thanh toán, còn bốn mươi phần trăm chưa phủ của module B có thể là mã tạo giao diện quản trị nội bộ. Tỷ lệ phủ cho phép so hai module khác quy mô, nhưng nó không cho biết thứ quan trọng nhất: phần chưa phủ đó nằm ở đâu.",
    "diagram": [
      {
        "label": "Độ phủ đếm dòng đã chạy, không đếm điều đã kiểm",
        "arrow": true
      },
      {
        "label": "Tỷ lệ so được hai phần khác quy mô, và giấu phần chưa phủ nằm ở đâu",
        "arrow": true
      },
      {
        "label": "Xem xu hướng theo thời gian, không xem một lát cắt",
        "arrow": true
      },
      {
        "label": "Và nhìn độ phủ của phần MỚI THÊM, không của toàn kho"
      }
    ],
    "realWorldExample": {
      "company": "SQLite: 100% độ phủ nhánh, và vẫn chạy fuzzing",
      "description": "SQLite công bố bộ kiểm thử TH3 của họ đạt 100% độ phủ nhánh và cả 100% MC/DC - mức mà tiêu chuẩn phần mềm hàng không DO-178B đòi hỏi. Họ vẫn chạy kiểm thử mờ (fuzzing) liên tục bên cạnh, và các công cụ fuzzing vẫn tìm ra lỗi: 100% nhánh nói mọi đường rẽ đã được đi qua, không nói mọi đầu vào đã được thử."
    },
    "quiz": [
      {
        "question": "Vì sao so hai module bằng tỷ lệ phủ thay vì số dòng được phủ?",
        "options": [
          "Vì số tuyệt đối không so được giữa hai module có quy mô khác nhau",
          "Vì số dòng được phủ đổi mỗi khi mã được viết lại dù chất lượng như cũ",
          "Vì công cụ đo độ phủ chỉ báo cáo theo phần trăm, không báo số dòng",
          "Vì tỷ lệ phản ánh được cả phần mã không thể viết kiểm thử"
        ],
        "correct": 0,
        "explanation": "Số dòng được phủ lớn lên theo kích thước module, nên khi so số tuyệt đối thì module lớn gần như luôn thắng, kể cả khi nó phủ kém hơn về tỷ lệ. Công cụ vẫn báo cả số dòng (coverage.py in cột Stmts và Miss), và phần trăm cũng đổi khi mã được viết lại; lý do dùng tỷ lệ chỉ là để so được hai quy mô khác nhau."
      },
      {
        "question": "Bộ kiểm thử chỉ có test_do. Độ phủ dòng và nhánh của phan_loai (bốn dòng thân hàm) là bao nhiêu?\n```\ndef phan_loai(diem):\n    ket_qua = \"trượt\"\n    if diem >= 5:\n        ket_qua = \"đỗ\"\n    return ket_qua\n\ndef test_do():\n    assert phan_loai(8) == \"đỗ\"\n```",
        "options": [
          "Dòng 100% (4/4 dòng đã chạy), nhánh 50% (1/2 đường rẽ)",
          "Dòng 75% (3/4, dòng gán \"trượt\" bị ghi đè), nhánh 50%",
          "Dòng 100% (4/4), nhánh 100% (mọi dòng chạy thì đủ nhánh)",
          "Dòng 50% (2/4, chỉ một kết quả được kiểm), nhánh 50%"
        ],
        "correct": 0,
        "explanation": "phan_loai(8) chạy cả bốn dòng thân hàm: gán \"trượt\", kiểm điều kiện, gán \"đỗ\", trả về - dòng bị ghi đè vẫn là dòng đã chạy, và độ phủ dòng đếm dòng chứ không đếm kết quả được kiểm. Dòng if có hai đường rẽ; điểm 8 chỉ đi đường đúng, còn đường điểm dưới 5 (rẽ thẳng xuống return) chưa chạy lần nào, nên nhánh là 1/2. Mọi dòng đã chạy không kéo theo mọi nhánh đã chạy - đó là khoảng cách giữa hai con số."
      },
      {
        "question": "Vì sao độ phủ của phần mới thêm hữu ích hơn độ phủ toàn kho?",
        "options": [
          "Vì nó không bắt đội trả nợ cũ mà vẫn ngăn khoản nợ đó lớn thêm",
          "Vì mã cũ đã chạy lâu trên sản phẩm thật nên không cần kiểm thử nữa",
          "Vì đo trên phần nhỏ hơn nên con số ổn định hơn và dễ theo dõi hơn",
          "Vì phần mã mới được rà soát kỹ hơn nên số đo trên nó đáng tin hơn"
        ],
        "correct": 0,
        "explanation": "Hai tính chất này đi cùng nhau và con số toàn kho không có cái nào: nó vừa làm đội nản vì khoản nợ quá lớn, vừa không ngăn được việc thêm mã không có kiểm thử. Mã cũ vẫn cần kiểm thử khi bị sửa; đo trên phần nhỏ thì con số dao động MẠNH hơn chứ không ổn định hơn; và rà soát không làm phép đo độ phủ chính xác hơn."
      },
      {
        "question": "Vì sao nên xem xu hướng thay vì một lát cắt?",
        "options": [
          "Vì một lần đo không phân biệt được đội đang cải thiện hay đang trượt",
          "Vì công cụ đo cho kết quả khác nhau mỗi lần chạy trên cùng mã",
          "Vì xu hướng cho phép dự báo thời điểm đạt mục tiêu đã đặt ra",
          "Vì cần so sánh với các module khác trong cùng khoảng thời gian"
        ],
        "correct": 0,
        "explanation": "Một lần đo chỉ là một điểm: cùng con số ấy có thể nằm trên đường đi lên sau một đợt viết kiểm thử, hoặc trên đường đi xuống vì mã mới được thêm mà không kiểm - và hai trường hợp cần hai hành động khác nhau. Cùng mã và cùng bộ kiểm thử thì công cụ cho cùng một con số; thứ đổi giữa hai lần đo là mã."
      },
      {
        "question": "Điều gì xảy ra khi độ phủ trở thành chỉ tiêu được đánh giá?",
        "options": [
          "Đội viết kiểm thử cho phần dễ phủ nhất, không cho phần rủi ro nhất",
          "Rủi ro lỗi giảm theo, vì mỗi dòng mới được phủ là một dòng đã được kiểm",
          "Đội dồn công vào phần rủi ro nhất, vì đó là nơi con số tăng nhanh nhất",
          "Con số đứng yên, vì chỉ tiêu không đổi được cách đội viết kiểm thử"
        ],
        "correct": 0,
        "explanation": "Đây là định luật Goodhart (Goodhart's law): một số đo bị biến thành chỉ tiêu thì thôi đo tốt điều nó từng đo. Dòng được phủ chỉ là dòng đã chạy, có thể không ai kiểm kết quả, nên rủi ro không giảm theo con số. Và con số tăng nhanh nhất ở mã đơn giản, dễ gọi - không ở nhánh thanh toán cần dựng cả cơ sở dữ liệu giả mới kiểm được."
      }
    ],
    "keyTakeaways": [
      "Độ phủ đếm dòng đã chạy, không đếm điều đã kiểm - một bài kiểm thử không assert vẫn làm dòng \"được phủ\".",
      "100% dòng có thể chỉ là 50% nhánh: dòng if đã chạy nhưng một đường rẽ chưa đi lần nào.",
      "Tỷ lệ phủ so được hai module khác quy mô, nhưng giấu phần chưa phủ nằm ở đâu.",
      "Đọc độ phủ phần mới thêm và xu hướng theo thời gian, không đọc một lát cắt toàn kho.",
      "Đặt độ phủ làm chỉ tiêu thì đội phủ phần dễ nhất, không phải phần rủi ro nhất."
    ],
    "practicePrompt": {
      "question": "Độ phủ toàn kho đứng yên ở 72% suốt một năm. Kết luận gì?",
      "options": [
        "Chưa kết luận được - phải xem độ phủ của phần mã mới thêm trong năm đó",
        "Đội không viết thêm kiểm thử nào trong năm, nên chất lượng đứng yên",
        "Bộ kiểm thử đã phủ hết phần dễ viết, phần còn lại không kiểm thử được",
        "Con số đã đạt mức bão hoà tự nhiên của kho mã này nên khó tăng thêm"
      ],
      "correct": 0,
      "explanation": "Con số đứng yên có thể là mã mới được phủ đúng bằng mức cũ, hoặc mã mới không phủ gì nhưng được bù bằng việc xoá một lượng mã cũ cũng không phủ. Hai trường hợp trái ngược cho ra cùng một con số toàn kho, và chỉ độ phủ của phần mới thêm tách được chúng."
    },
    "summary": {
      "keyIdea": "Độ phủ nói chắc chắn phần nào CHƯA chạy; về phần đã chạy, nó không nói đã được kiểm hay chưa.",
      "formula": "Nhìn độ phủ phần mới thêm + nhìn xu hướng + xem phần chưa phủ là phần nào.",
      "commonMistake": "Đặt độ phủ làm chỉ tiêu, khiến đội phủ phần dễ nhất chứ không phần rủi ro nhất.",
      "action": "Mở danh sách dòng chưa phủ của module quan trọng nhất và đọc xem đó là mã gì."
    },
    "application": {
      "title": "Làm ngay hôm nay",
      "message": "Tìm xem công cụ của bạn có báo độ phủ cho riêng phần mã mới thêm không - Codecov gọi nó là patch coverage, SonarQube gọi là coverage on new code.",
      "secondary": "Rồi bật độ phủ nhánh cho module quan trọng nhất (với coverage.py là cờ --branch) và so với độ phủ dòng. Khoảng cách giữa hai số là những đường rẽ chưa bài kiểm thử nào đi qua."
    },
    "sections": [
      {
        "type": "lead",
        "text": "Báo cáo độ phủ kiểm thử (test coverage) in cho mỗi module một con số phần trăm, và quyết định dồn công kiểm thử vào đâu thường được đưa ra từ bảng các con số đó.\nBài này trả lời ba câu: con số ấy đếm cái gì, so được gì giữa module lớn và module nhỏ, và nó giấu điều gì mà bạn phải tự mở ra xem."
      },
      {
        "type": "heading",
        "text": "Độ phủ đếm dòng đã chạy, không đếm điều đã kiểm"
      },
      {
        "type": "paragraph",
        "text": "**Công cụ đo thế nào.** Trong lúc bộ kiểm thử chạy, công cụ đo độ phủ (coverage.py cho Python, Istanbul hay c8 cho JavaScript) ghi lại từng dòng vừa được thực thi. Hết lượt chạy, nó chia số dòng đã chạy cho tổng số dòng: đó là độ phủ dòng (line coverage).\n**Đã chạy chưa phải đã kiểm.** Một bài kiểm thử gọi hàm mà không kiểm kết quả - không có assert nào - vẫn làm mọi dòng của hàm \"được phủ\". Vì vậy độ phủ chỉ nói chắc chắn một điều: phần nào CHƯA từng được chạm tới. Về phần đã chạm tới, nó không nói được kiểm đúng hay chưa.\n**Độ phủ nhánh hỏi câu khó hơn.** Một dòng if có hai đường đi: điều kiện đúng và điều kiện sai. Độ phủ nhánh (branch coverage) đếm số đường đã đi trên tổng số đường. Hàm có một if không có else, kiểm thử chỉ đi đường đúng, thì mọi dòng đều đã chạy - độ phủ dòng 100% - trong khi đường sai chưa chạy lần nào. Ví dụ dưới đây đo đúng điều đó bằng con số thật."
      },
      {
        "type": "heading",
        "text": "Một bài kiểm thử, 100% dòng, chỉ 50% nhánh"
      },
      {
        "type": "code",
        "language": "python",
        "runnable": true,
        "code": "import sys\n\ndef phi_giao_hang(kg, la_vip):\n    phi = kg * 15000    # dòng 1\n    if la_vip:          # dòng 2\n        phi = 0         # dòng 3\n    return phi          # dòng 4\n\n# Công cụ đo độ phủ làm đúng việc này: ghi lại từng dòng vừa chạy.\nda_chay = []\ndef ghi(frame, event, arg):\n    if event == \"line\" and frame.f_code is phi_giao_hang.__code__:\n        da_chay.append(frame.f_lineno - frame.f_code.co_firstlineno)\n    return ghi\n\nsys.settrace(ghi)\nphi_giao_hang(2, True)  # \"bộ kiểm thử\": một ca khách VIP, không kiểm kết quả\nsys.settrace(None)\n\nprint(\"Dòng đã chạy:\", da_chay)                  # → [1, 2, 3, 4]\nprint(\"Độ phủ dòng:\", len(set(da_chay)), \"/ 4\")  # → 4 / 4 = 100%\n\n# Nhánh = đường đi ra từ dòng if: 2→3 (VIP) hoặc 2→4 (khách thường).\nre_tu_if = {sau for truoc, sau in zip(da_chay, da_chay[1:]) if truoc == 2}\nprint(\"Từ dòng if đã rẽ sang:\", re_tu_if)      # → {3}\nprint(\"Độ phủ nhánh:\", len(re_tu_if), \"/ 2\")   # → 1 / 2 = 50%",
        "caption": "Đây là ý tưởng mà coverage.py dùng, thu gọn: Python báo từng dòng vừa chạy, công cụ ghi lại rồi chia; nhánh được đo bằng các cặp \"dòng trước → dòng sau\", đúng như ba dòng cuối. Một ca kiểm thử khách VIP chạy đủ bốn dòng nên độ phủ dòng là 100%, dù nó không kiểm kết quả và chưa từng đi đường khách thường - đường sinh ra tiền phí. Độ phủ nhánh 1/2 lộ ra lỗ hổng đó. Mỗi công cụ đếm nhánh theo cách riêng: đo hàm tương tự viết bằng JavaScript với độ phủ có sẵn của Node 24 (V8 đếm khối mã đã chạy) cho ra 100% nhánh. Nên chỉ so độ phủ nhánh giữa hai số đo của cùng một công cụ."
      },
      {
        "type": "heading",
        "text": "80% nghĩa là gì - và tỷ lệ phủ giấu gì"
      },
      {
        "type": "paragraph",
        "text": "**80% nghĩa là gì.** 80% số dòng đã chạy ít nhất một lần trong lúc bộ kiểm thử chạy. Nó không nói các dòng đó có được kiểm kết quả, không nói nhánh nào đã đi, và không nói 20% còn lại là mã gì.\n**Tỷ lệ so được hai module khác quy mô.** Module thanh toán 1.000 dòng phủ 800 dòng, module báo cáo 100 dòng phủ 90 dòng: số tuyệt đối làm cái đầu trông tốt hơn (800 so với 90), tỷ lệ cho thấy ngược lại (80% so với 90%). Gộp cả hai thì phải gộp theo tỷ trọng số dòng: (800 + 90) / (1.000 + 100) ≈ 81%, không phải 85% là trung bình cộng hai phần trăm - trung bình cộng coi module trăm dòng nặng bằng module nghìn dòng.\n**Nó giấu phần chưa phủ nằm ở đâu.** 200 dòng chưa phủ của thanh toán có thể là toàn bộ nhánh hoàn tiền; 10 dòng của báo cáo có thể là mã định dạng nhãn. Con số không phân biệt được hai chuyện đó, nên trước khi phân bổ công, mở danh sách dòng chưa phủ (coverage report -m in thêm cột Missing) và đọc xem đó là mã gì.\n**Hai cách đọc mà con số không giấu được.** Độ phủ của phần mới thêm (diff coverage) - chỉ tính những dòng mà bản thay đổi này thêm vào - không bắt đội trả nợ cũ mà vẫn ngăn khoản nợ lớn thêm. Và xu hướng: 70% đang tăng dần với 70% đang giảm dần là hai tình huống trái ngược.\n**Khi con số thành chỉ tiêu.** Đặt luật \"dưới 80% thì không được gộp\" và đội sẽ viết kiểm thử cho phần dễ phủ nhất - hàm thuần, hàm lấy giá trị - chứ không cho phần rủi ro nhất. Con số lên trong khi rủi ro đứng yên: đó là định luật Goodhart (Goodhart's law), một số đo bị biến thành chỉ tiêu thì thôi đo tốt điều nó từng đo."
      },
      {
        "type": "closing",
        "lines": [
          "Một con số phủ thấp là lời mời mở danh sách dòng chưa phủ ra đọc; một con số cao là lời mời hỏi các bài kiểm thử có thật sự kiểm gì không.",
          "Trong cả hai trường hợp, quyết định đến từ việc đọc phần con số tóm tắt, không từ chính con số."
        ]
      }
    ]
  },

  {
    "id": 1692,
    "slug": "ket-qua-review-doc-truoc-ca-phan-ma",
    "title": "Kết quả rà soát - dòng đáng đọc trước cả phần mã",
    "subtitle": "Một bản thay đổi được duyệt nhanh và một bản bị hỏi mười câu nói hai chuyện khác nhau về nó.",
    "duration": "9 phút",
    "difficulty": "Trung bình",
    "track": "professional",
    "emoji": "🔍",
    "whyItMatters": "Lịch sử rà soát là nguồn thông tin về chất lượng mà mọi đội đều đang tạo ra và gần như không đội nào đọc lại - trong khi nó chỉ đúng chỗ người sửa sau dễ làm hỏng nhất.",
    "openingQuestion": "Sắp sửa một phần mã lạ, điều gì đáng tìm nhất trong lịch sử rà soát của nó?",
    "openingOptions": [
      "Chỗ nào từng gây tranh cãi, và cuộc tranh cãi đó đã kết thúc bằng điều gì",
      "Ai viết nhiều dòng nhất, để biết nên tin mã của người nào hơn",
      "Bản thay đổi nào được duyệt nhanh nhất, vì đó là phần mã an toàn nhất",
      "Người rà soát nào nhận xét nhiều nhất, để gửi thay đổi cho người khác"
    ],
    "correctOption": 0,
    "explanation": "Ai viết nhiều, ai khó tính, bản nào qua nhanh - đều là thông tin về con người, và duyệt nhanh còn có thể chỉ là đọc ít. Thứ đáng tìm nhất là chỗ có đánh đổi và cách nó được chốt, vì đó là thứ quyết định bạn phải mang theo gì nếu muốn đổi lại quyết định ấy.",
    "diagram": [
      {
        "label": "Chỗ từng gây tranh cãi thường là chỗ có đánh đổi thật",
        "arrow": true
      },
      {
        "label": "Tranh cãi kết bằng SỐ ĐO thì kết luận còn đúng",
        "arrow": true
      },
      {
        "label": "Kết vì hết thời gian thì nó sẽ quay lại",
        "arrow": true
      },
      {
        "label": "Nhiều vòng sửa không phải dấu hiệu người viết kém"
      }
    ],
    "realWorldExample": {
      "company": "Nhân Linux: dòng Link: trong commit",
      "description": "Rà soát của nhân Linux diễn ra qua thư điện tử. Nhiều maintainer gắn vào commit một dòng \"Link:\" trỏ tới luồng thư trên lore.kernel.org nơi bản vá được thảo luận, nên từ git log của một dòng mã, người đọc đi thẳng tới cuộc tranh luận đã sinh ra nó - đúng việc mà số \"(#318)\" cuối tiêu đề một squash merge làm cho một kho trên GitHub."
    },
    "quiz": [
      {
        "question": "Vì sao chỗ từng gây tranh cãi đáng chú ý khi đọc mã lạ?",
        "options": [
          "Vì tranh cãi thường xuất hiện ở chỗ có đánh đổi thật, không có phương án hiển nhiên",
          "Vì đó là chỗ đã được rà soát kỹ nhất nên có thể sửa yên tâm nhất",
          "Vì nó cho thấy phần mã đó phức tạp hơn mức cần thiết và nên được đơn giản hoá",
          "Vì tranh cãi dài cho thấy người viết bản thay đổi đó còn non tay"
        ],
        "correct": 0,
        "explanation": "Chỗ chỉ có một cách làm đúng thường được chốt sau một hai bình luận. Nên một luồng bình luận dài bất thường - trừ khi nó chỉ cãi về tên gọi hay định dạng - thường đánh dấu chỗ có đánh đổi - chỗ mà người đọc sau dễ \"đơn giản hoá\" nhất và cần cẩn thận nhất. Rà soát kỹ không làm chỗ đó an toàn để sửa; nó làm chỗ đó có lý do để giữ."
      },
      {
        "question": "Vì sao cách kết thúc một tranh cãi lại quan trọng?",
        "options": [
          "Vì kết bằng số đo thì kết luận còn đúng, kết vì hết thời gian thì nó sẽ quay lại",
          "Vì nó cho biết ai là người có tiếng nói quyết định trong các vấn đề kỹ thuật của đội",
          "Vì tranh cãi kéo dài làm chậm tiến độ nên cần rút kinh nghiệm cho lần sau",
          "Vì bản thay đổi được duyệt ở cuối nghĩa là phía người viết đã đúng"
        ],
        "correct": 0,
        "explanation": "Đây là thông tin dùng được ngay: nếu bạn đang định đổi đúng chỗ đó, biết tranh cãi cũ kết thúc thế nào quyết định bạn cần chuẩn bị số đo hay chỉ cần một lập luận. Được duyệt chưa chắc là đã thuyết phục - một PR \"tạm vậy, xem lại sau\" vẫn được duyệt và gộp."
      },
      {
        "question": "Lệnh và đầu ra dưới đây cho bạn biết CHẮC điều gì?\n```\n$ git blame -L 42,42 src/phi_van_chuyen.py\n3f9a2c1e (Lan 2024-03-14 10:22:01 +0700 42)     if don.dia_chi.la_dao:\n```",
        "options": [
          "Commit 3f9a2c1e là lần gần nhất dòng 42 bị thay đổi",
          "Lan là người đầu tiên viết ra dòng 42, vào ngày 14/3/2024",
          "Lan là người đã duyệt dòng 42 trong lượt rà soát của PR đó",
          "Cả khối if mở ở dòng 42 đều do commit 3f9a2c1e viết ra"
        ],
        "correct": 0,
        "explanation": "git blame gán mỗi dòng cho commit gần nhất đã đổi nó, nên nó trả lời câu \"lần cuối\", không trả lời \"ai viết ra đầu tiên\" - một lần định dạng lại mã cũng đủ đổi tên trong cột này. Tên ở đó là tác giả commit, không phải người duyệt; người duyệt chỉ hiện trong PR. Và -L 42,42 chỉ hỏi về đúng một dòng: các dòng khác của khối if có thể đến từ commit khác. Từ commit này, git log và số PR mới đưa bạn tới cuộc thảo luận."
      },
      {
        "question": "Nhiều vòng sửa trong một lượt rà soát nói lên điều gì?",
        "options": [
          "Chưa nói gì cả - có thể là bản thay đổi khó, hoặc yêu cầu chưa rõ từ đầu",
          "Người viết chưa nắm vững phần mã hoặc chưa đủ cẩn thận khi làm",
          "Người rà soát đang đưa ra quá nhiều nhận xét về những chi tiết nhỏ",
          "Quy trình rà soát của đội chưa hiệu quả nên tốn nhiều vòng lặp"
        ],
        "correct": 0,
        "explanation": "Ba cách đọc kia đều quy chỉ số này về một người hoặc một quy trình mà chưa nhìn vào nội dung. Một nguyên nhân thường gặp nằm ở trước đó: yêu cầu chưa rõ khi bắt đầu, nên bản thay đổi phải đổi hướng giữa chừng. Đọc nhận xét của vòng đầu là phân biệt được. Số vòng nhiều cho biết luồng nào đáng đọc lại, không cho biết ai làm kém."
      },
      {
        "question": "Đội muốn biết khâu rà soát có đang làm chậm việc đưa thay đổi lên không. Chỉ số nào đo thẳng điều đó?",
        "options": [
          "Thời gian một bản thay đổi nằm chờ trước khi có người rà soát lần đầu",
          "Số lượng nhận xét trung bình trên mỗi bản thay đổi được gửi lên rà soát",
          "Tỷ lệ bản thay đổi được duyệt ngay mà không cần sửa thêm bất cứ chỗ nào",
          "Số người tham gia rà soát trung bình cho mỗi bản thay đổi của cả đội"
        ],
        "correct": 0,
        "explanation": "Câu hỏi là về tốc độ, và chỉ thời gian chờ đo đúng quãng một PR nằm im không ai đụng tới. Số nhận xét, tỷ lệ duyệt ngay và số người rà soát không đo thời gian, và còn đẹp lên được bằng cách đổi hành vi mà không đổi chất lượng: nhận xét ít đi, đọc lướt hơn. Nó cũng có giới hạn - một lần duyệt qua loa rút ngắn nó mà không rà soát gì - nên đọc nó cùng số lỗi lọt qua rà soát."
      }
    ],
    "keyTakeaways": [
      "Luồng tranh cãi dài thường đánh dấu đánh đổi thật - trừ khi nó chỉ cãi về tên gọi hay định dạng.",
      "Muốn đổi chỗ đã chốt bằng số đo thì mang số đo mới; chỗ chốt vì hết thời gian là câu hỏi còn mở mà bạn có thể đóng lại.",
      "git blame → commit → PR đưa bạn về cuộc thảo luận; chú thích cạnh mã thì đưa nó tới người đọc.",
      "Nhiều vòng sửa chỉ ra luồng đáng đọc lại; nguyên nhân hay gặp là yêu cầu chưa rõ, không phải người viết kém.",
      "Thời gian chờ lần rà soát đầu đo thứ làm chậm cả đội - đọc nó bằng trung vị và kèm số lỗi lọt qua."
    ],
    "practicePrompt": {
      "question": "Bạn sắp đổi một phần mã mà lịch sử rà soát cho thấy từng tranh cãi rất dài. Nên làm gì?",
      "options": [
        "Đọc xem tranh cãi đó kết thúc bằng gì trước khi viết dòng mã đầu tiên",
        "Hỏi những người đã tham gia tranh cãi đó xem họ còn giữ quan điểm cũ không",
        "Viết thay đổi theo cách đơn giản nhất rồi để lượt rà soát quyết định",
        "Tránh đổi phần đó và tìm cách giải quyết vấn đề ở một chỗ khác"
      ],
      "correct": 0,
      "explanation": "Hỏi lại những người trong cuộc tốn thời gian của nhiều người, và họ có thể đã quên hoặc đã rời đội - trong khi câu trả lời nằm sẵn trong lịch sử. Nếu tranh cãi cũ kết thúc bằng một số đo thì bạn biết mình cần chuẩn bị số đo mới; nếu nó kết thúc vì hết thời gian thì bạn đang có cơ hội đóng nó lại hẳn."
    },
    "summary": {
      "keyIdea": "Đọc kết quả rà soát trước diff: nó chỉ ra chỗ có đánh đổi và cho biết đánh đổi đó đã được chốt bằng gì.",
      "formula": "Tìm chỗ từng tranh cãi → xem nó kết thúc bằng gì → chuẩn bị theo cách đó.",
      "commonMistake": "Để kết luận nằm trong lượt rà soát, nơi nó biến mất khi bản thay đổi được gộp.",
      "action": "Mở lịch sử rà soát của phần mã bạn sắp đổi trước khi viết dòng đầu tiên."
    },
    "application": {
      "title": "Làm ngay hôm nay",
      "message": "Trước khi đổi một phần mã, mở lịch sử rà soát của nó và tìm lượt có nhiều thảo luận nhất. Việc này mất năm phút.",
      "secondary": "Rồi lần sau khi một tranh cãi trong lượt rà soát của bạn kết thúc bằng một số đo, chuyển kết luận đó thành một chú thích cạnh mã. Đó là cách chắc nhất để người đọc mã sáu tháng sau gặp được nó."
    },
    "sections": [
      {
        "type": "lead",
        "text": "Mở một pull request (PR) cũ, phần lớn người đọc nhảy thẳng vào diff. Phần ngắn hơn phía trên - trạng thái duyệt, các luồng bình luận, số vòng sửa - lại nói điều diff không nói: chỗ nào người ta đã cãi nhau, và cãi xong thì chốt bằng gì.\nBài này trả lời: đọc kết quả rà soát mã (code review) thế nào trước khi đọc mã, và vì sao nó đáng đọc nhất đúng lúc bạn sắp sửa một đoạn mã lạ."
      },
      {
        "type": "heading",
        "text": "Chỗ từng gây tranh cãi thường là chỗ có đánh đổi thật"
      },
      {
        "type": "paragraph",
        "text": "**Tranh cãi đáng đọc nổ ra ở chỗ có hai cách đúng.** Khi chỉ có một cách làm đúng, luồng bình luận thường dừng sau một hai câu. Tranh cãi kéo dài khi có ít nhất hai cách làm hợp lý và mỗi cách mất một thứ: nhanh hơn nhưng khó đọc, chính xác hơn nhưng tốn tiền hơn. Nên một luồng bình luận dài bất thường thường đánh dấu đúng chỗ có đánh đổi - chỗ mà người đọc sau dễ \"dọn cho gọn\" nhất và cần cẩn thận nhất. Nó làm việc đó tốt hơn mọi tài liệu kiến trúc, vì nó được viết đúng lúc quyết định được đưa ra. Ngoại lệ hay gặp là tranh luận về tên biến hay định dạng (bikeshedding) - đọc ba bình luận đầu là biết luồng thuộc loại nào.\n**Đọc gì trước diff.** Trên trang PR, theo thứ tự: trạng thái cuối (Approved hay Changes requested), các luồng bình luận còn chưa giải quyết (unresolved) lúc gộp, luồng dài nhất, và số vòng sửa. Mỗi thứ chỉ vào một vùng của diff. Đọc diff sau đó là đọc với một câu hỏi trong đầu, không phải đọc từ dòng đầu tới dòng cuối."
      },
      {
        "type": "heading",
        "text": "Cách tranh cãi kết thúc quyết định bạn cần chuẩn bị gì"
      },
      {
        "type": "comparison",
        "left": {
          "label": "Kết bằng số đo",
          "text": "Kết luận còn đúng chừng nào điều kiện lúc đo còn đúng. Muốn đổi, bạn cần một số đo mới - hoặc chỉ ra điều kiện đã khác, chẳng hạn dữ liệu đã lớn gấp mười."
        },
        "right": {
          "label": "Kết vì hết thời gian",
          "text": "\"Tạm vậy, xem lại sau\" là câu hỏi còn mở, không phải kết luận. Nó sẽ quay lại, và bạn đang có cơ hội đóng nó lại hẳn - với lập luận cho cả hai phía."
        }
      },
      {
        "type": "code",
        "language": "bash",
        "code": "# Dòng 42 trông thừa. Lần cuối nó bị đổi là trong commit nào?\ngit blame -L 42,42 src/phi_van_chuyen.py\n# → 3f9a2c1e (Lan 2024-03-14 10:22:01 +0700 42)     if don.dia_chi.la_dao:\n\n# Commit đó thuộc pull request nào? (squash merge trên GitHub ghi số PR cuối tiêu đề)\ngit log -1 --format=%s 3f9a2c1e\n# → Chặn đơn đi đảo khi bảng phí chưa hỗ trợ (#318)\n\n# Đọc kết quả rà soát trước: trạng thái duyệt và mọi luồng bình luận\ngh pr view 318 --comments",
        "caption": "Đầu ra là minh hoạ. Muốn biết một tranh cãi kết thúc thế nào, trước hết phải tìm ra nó: thảo luận rời khỏi tầm nhìn khi PR được gộp nhưng không mất, và ba lệnh này đi từ một dòng mã về đúng lượt rà soát đã đổi nó. Hai giới hạn: git blame chỉ ra lần sửa CUỐI của dòng, nên một lần định dạng lại mã có thể che lần sửa thật (lùi tiếp bằng git log -L 42,42:src/phi_van_chuyen.py); và nếu đội gộp bằng merge commit thường hay rebase, tiêu đề commit không mang số PR - khi đó dán mã commit vào ô tìm kiếm pull request của GitHub. Người đọc sau chỉ chạy những lệnh này khi đã nghi có gì để tìm, nên khi một tranh cãi chốt được kết luận, chép kết luận đó thành chú thích ngay cạnh dòng 42."
      },
      {
        "type": "heading",
        "text": "Đọc các chỉ số rà soát cho đúng"
      },
      {
        "type": "paragraph",
        "text": "**Nhiều vòng sửa chưa nói gì về người viết.** Nó chỉ ra luồng nào đáng đọc lại, còn nguyên nhân thì phải đọc mới biết. Một nguyên nhân thường gặp nằm trước dòng mã đầu tiên: yêu cầu chưa rõ, nên bản thay đổi phải đổi hướng giữa chừng. Cũng có thể bản thay đổi khó thật. Đọc nhận xét của vòng đầu là phân biệt được: nếu nó hỏi \"ta đang giải bài toán nào\", vấn đề nằm ở yêu cầu.\n**Số nhận xét và tỷ lệ duyệt ngay dễ làm đẹp.** Người rà soát bớt nhận xét nhỏ, hoặc duyệt nhanh hơn mà đọc ít hơn - hai con số đẹp lên trong khi chất lượng không đổi.\n**Thời gian chờ lần rà soát đầu đo thứ làm chậm cả đội.** Mỗi giờ một PR nằm chờ là một giờ người viết chuyển sang việc khác rồi phải quay lại nạp lại ngữ cảnh. Hướng dẫn rà soát mã công khai của Google đặt mức tối đa là một ngày làm việc cho lần phản hồi đầu tiên. Chỉ số này cũng có giới hạn: một lần duyệt qua loa rút ngắn thời gian chờ mà không rà soát gì, nên đọc nó cùng số lỗi lọt qua rà soát. Và vì vài ca chờ rất lâu kéo trung bình lên, hãy nhìn trung vị."
      },
      {
        "type": "closing",
        "lines": [
          "Ba bài vừa rồi đọc ba thứ đội tự sinh ra: chú thích nói vì sao, báo cáo độ phủ nói phần nào chưa chạy, lịch sử rà soát nói chỗ nào từng có đánh đổi.",
          "Cả ba đã có sẵn trong kho của bạn - phần lớn giá trị nằm ở việc đọc chúng trước khi sửa, không ở việc tạo thêm."
        ]
      }
    ]
  },
];
