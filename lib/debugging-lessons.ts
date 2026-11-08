import type { Lesson } from "./lesson-types";

// Chặng 41 "Gỡ lỗi có phương pháp" (ids 1940-1945, professional track).
//
// Mọi chặng trước dạy cách viết mã và cách kiểm nó; chặng này dạy việc chiếm phần
// lớn thời gian thật của nghề: tìm ra vì sao nó sai. Trọng tâm là phương pháp
// (tái hiện, thu hẹp, giả thuyết kiểm được) chứ không phải công cụ của một ngôn
// ngữ cụ thể. Bài tập mô phỏng các kỹ thuật - chia đôi đầu vào, bisect, đọc
// stack trace, lần theo mã yêu cầu, tranh chấp bất đồng bộ - bằng JavaScript.

export const DEBUGGING_LESSONS: Lesson[] = [
  {
    "id": 1940,
    "slug": "tai-hien-thu-hep-gia-thuyet",
    "title": "Gỡ lỗi, Bài 1: Tái hiện, thu hẹp, giả thuyết",
    "subtitle": "Đoán và sửa thử là cách chậm nhất để tìm một lỗi - dù cảm giác là nhanh nhất.",
    "duration": "11 phút",
    "difficulty": "Trung bình",
    "emoji": "🔍",
    "track": "professional",
    "whyItMatters": "Người mới gỡ lỗi bằng cách nhìn mã, đoán chỗ sai, sửa, chạy lại, và lặp lại tới khi hết lỗi hoặc hết kiên nhẫn. Cách đó hiệu quả với lỗi dễ và vô vọng với lỗi khó. Người có kinh nghiệm thắng nhờ quy trình chứ không nhờ trực giác: lỗi khó với họ chỉ là thêm vài vòng của cùng một quy trình.",
    "openingQuestion": "Người dùng báo \"đôi khi xuất hoá đơn bị lỗi\". Việc đầu tiên nên làm là gì?",
    "openingOptions": [
      "Đọc kỹ mã xuất hoá đơn, tìm chỗ đáng ngờ",
      "Tìm cách tái hiện lỗi một cách chắc chắn",
      "Bọc try/catch để người dùng không thấy lỗi",
      "Nâng thư viện PDF lên bản mới nhất"
    ],
    "correctOption": 1,
    "explanation": "Chưa tái hiện được thì mọi bản sửa đều là đoán, và bạn không có cách nào biết mình đã sửa đúng hay chỉ là lỗi tạm thời không xuất hiện. Tái hiện nghĩa là tìm đúng đầu vào và điều kiện - hoá đơn nào, người dùng nào, lúc nào - làm lỗi xảy ra mỗi lần. Từ đó mới thu hẹp được. Bọc khối bắt lỗi chỉ giấu triệu chứng, còn nâng thư viện là đổi một biến chưa biết lấy một biến chưa biết khác.",
    "diagram": [
      {
        "label": "Tái hiện: một cách chắc chắn làm lỗi xảy ra",
        "arrow": true
      },
      {
        "label": "Thu hẹp: chia đôi đầu vào, mã, hoặc thời gian",
        "arrow": true
      },
      {
        "label": "Giả thuyết kiểm được: nếu đúng thì X sẽ xảy ra",
        "arrow": true
      },
      {
        "label": "Sửa, rồi viết kiểm thử khoá lỗi lại"
      }
    ],
    "realWorldExample": {
      "company": "Câu chuyện \"email không gửi xa quá 500 dặm\" (Trey Harris, 2002)",
      "description": "Một trưởng khoa thống kê báo rằng email của khoa không gửi được tới nơi cách xa hơn khoảng 500 dặm. Nghe vô lý, nhưng ông đã tái hiện nó và đánh dấu các điểm gửi được lên bản đồ. Người quản trị tái hiện lại, nêu một giả thuyết kiểm được, và tìm ra cơ chế: sau một lần nâng cấp hệ điều hành, máy chủ chạy một phiên bản sendmail cũ đọc tệp cấu hình của bản mới, thời gian chờ kết nối thành 0, tức chỉ còn vài mili giây - quãng ánh sáng đi được khoảng 500 dặm. Một lỗi nghe như chuyện đùa được giải bằng đúng bốn bước của bài này."
    },
    "quiz": [
      {
        "question": "Dòng hỏng thật là dòng 4 trong 8 dòng, nhưng hàm này trả về 7. Lỗi nằm ở đâu?\n```\nfunction timDongHong(ds) {\n  let lo = 0, hi = ds.length;\n  while (hi - lo > 1) {\n    const giua = (lo + hi) >> 1;\n    if (coLoi(ds.slice(lo, giua))) hi = giua;\n    else lo = giua + 1;\n  }\n  return lo;\n}\n```",
        "options": [
          "lo = giua + 1 loại luôn dòng giua, mà dòng hỏng có thể chính là nó",
          "slice(lo, giua) lấy cả dòng giua, nên hai nửa chồng lên nhau một dòng",
          "hi = giua phải là hi = giua - 1, vì dòng giua đã được kiểm ở nửa đầu",
          "hi - lo > 1 dừng sớm một vòng, khi còn hai dòng chưa được phân định"
        ],
        "correct": 0,
        "explanation": "slice(lo, giua) lấy các dòng từ lo tới giua - 1, không có giua. Nửa đầu không lỗi chỉ nói dòng hỏng nằm trong [giua, hi), và giua thuộc khoảng đó. lo = giua + 1 vứt đúng dòng ấy: với dòng hỏng 4, vòng đầu kiểm [0, 4), không lỗi, lo nhảy sang 5, và từ đó khoảng tìm không còn chứa dòng hỏng - hàm thu hẹp dần về 7. Cùng lý do, hi = giua là đúng, vì dòng giua chưa hề được kiểm ở nửa đầu; và khoảng nửa mở [lo, hi) còn đúng một dòng khi hi - lo = 1, nên điều kiện dừng cũng đúng. Lệch một (off-by-one) ở biên là lỗi hay gặp nhất khi tự viết chia đôi."
      },
      {
        "question": "Một giả thuyết gỡ lỗi \"tốt\" có đặc điểm gì?",
        "options": [
          "Nó giải thích được mọi triệu chứng, nên không cần chạy thử để kiểm",
          "Nó được đề xuất bởi người có nhiều kinh nghiệm nhất với phần mã này trong đội",
          "Nó dự đoán được một điều kiểm tra được, và sai thì loại được hẳn",
          "Nó liên quan tới đoạn mã phức tạp nhất trong phần bị báo lỗi"
        ],
        "correct": 2,
        "explanation": "Giả thuyết có ích vì nó chia các kết quả có thể thành hai phía: \"nếu lỗi do múi giờ thì hoá đơn tạo lúc 23:30 sẽ lỗi, lúc 10:00 thì không\" - hai lần chạy là biết, và phía nào cũng loại được một phần khả năng. Giải thích khớp mọi triệu chứng mà không cần chạy gì để kiểm thì chưa phải giả thuyết, chỉ là một câu chuyện. Người nhiều kinh nghiệm cũng đưa ra giả thuyết sai, và đoạn mã phức tạp nhất không phải lúc nào cũng là chỗ hỏng: thứ quyết định là phép kiểm, không phải người nói hay chỗ trông đáng ngờ."
      },
      {
        "question": "Bạn sửa một dòng và lỗi biến mất. Việc gì còn thiếu trước khi coi là xong?",
        "options": [
          "Không thiếu gì: lỗi đã biến mất sau bản sửa nghĩa là bản sửa đúng",
          "Chạy lại toàn bộ ứng dụng thêm vài lần để chắc lỗi không quay lại",
          "Hỏi lại người báo lỗi xem họ còn gặp lỗi đó trên máy mình nữa không",
          "Giải thích được vì sao dòng đó gây lỗi, và viết kiểm thử khoá nó lại"
        ],
        "correct": 3,
        "explanation": "Lỗi biến mất sau một thay đổi có thể là trùng hợp - nhất là với lỗi \"đôi khi\". Nếu không giải thích được cơ chế, bạn có thể chỉ đổi thời gian chạy khiến lỗi tạm ẩn. Kiểm thử tái hiện lỗi, đỏ trước khi sửa và xanh sau khi sửa, là bằng chứng và cũng là rào chắn cho lần sau."
      },
      {
        "question": "\"Vịt cao su\" (rubber duck debugging) giúp gì?",
        "options": [
          "Buộc bạn nói rõ từng bước, và chỗ giả định sai thường lộ ra khi nói",
          "Giúp giảm căng thẳng để bạn tập trung vào mã tốt hơn khi bị kẹt lâu",
          "Là tên một công cụ gỡ lỗi tự động phổ biến trong nhiều ngôn ngữ",
          "Cho phép một người khác nhìn vào mã và chỉ ra lỗi thay cho bạn"
        ],
        "correct": 0,
        "explanation": "Con vịt không biết gì về mã nên không gợi ý được gì: tác dụng nằm hoàn toàn ở người nói. Vì vậy nó không phải công cụ phần mềm, cũng không phải nhờ người khác tìm lỗi hộ - một đồng nghiệp chỉ ngồi nghe cho đúng hiệu quả ấy, và nhiều khi bạn tự thấy lỗi giữa câu trước khi họ kịp mở miệng. Giảm căng thẳng có thể là tác dụng phụ, nhưng thứ tìm ra lỗi là việc phải nói rõ từng bước."
      },
      {
        "question": "Đang gỡ lỗi mà sửa ba thứ cùng lúc thì có vấn đề gì?",
        "options": [
          "Không vấn đề gì, sửa nhiều thứ cùng lúc giúp tiết kiệm thời gian chạy lại",
          "Lần chạy sau chậm hơn, vì công cụ build phải biên dịch lại cả ba tệp thay vì một",
          "Nếu lỗi hết, bạn không biết thứ nào đã sửa nó, và hai thứ kia có thể gây lỗi mới",
          "Commit khó review hơn, còn kết quả gỡ lỗi thì vẫn y như khi sửa từng thứ một"
        ],
        "correct": 2,
        "explanation": "Đã lỡ sửa ba thứ mà lỗi hết thì vẫn gỡ được: hoàn lại cả ba, rồi áp từng thứ một và chạy lại sau mỗi thứ - ba lần chạy cho biết chính xác thay đổi nào cần giữ, hai cái còn lại thì bỏ. Thời gian build hay độ khó review không phải vấn đề chính: kể cả khi build tức thì và commit gọn, một lần chạy với ba thay đổi vẫn không quy kết quả về được một nguyên nhân."
      }
    ],
    "keyTakeaways": [
      "Tái hiện trước; chưa tái hiện được thì mọi bản sửa là đoán.",
      "Chia đôi: mỗi bước loại một nửa khả năng.",
      "Giả thuyết tốt dự đoán một điều kiểm được, và sai thì loại được.",
      "Mỗi lần đổi một thứ.",
      "Xong khi giải thích được cơ chế và có kiểm thử khoá lỗi lại."
    ],
    "practicePrompt": {
      "question": "Nhập tệp CSV 10.000 dòng thì lỗi, 100 dòng đầu thì không. Bước tiếp theo hiệu quả nhất?",
      "options": [
        "Đọc tay từng dòng từ dòng 101 trở đi tới khi thấy dòng lạ",
        "Thử với nửa đầu và nửa sau của tệp, rồi chia tiếp nửa bị lỗi",
        "Tăng giới hạn bộ nhớ của tiến trình nhập lên gấp đôi rồi thử lại",
        "Đổi sang thư viện phân tích CSV khác rồi chạy lại"
      ],
      "correct": 1,
      "explanation": "Chia đôi 10.000 dòng tìm ra dòng gây lỗi trong khoảng 14 lần chạy. Đọc tay có thể mất cả ngày. Tăng bộ nhớ hay đổi thư viện là giả thuyết chưa có bằng chứng - có thể đúng, nhưng chia đôi sẽ cho bạn biết trong vài phút."
    },
    "summary": {
      "keyIdea": "Gỡ lỗi là thu hẹp có hệ thống, không phải đoán giỏi.",
      "formula": "Tái hiện → chia đôi → giả thuyết kiểm được → đổi một thứ → giải thích → kiểm thử khoá lại.",
      "commonMistake": "Sửa thử nhiều chỗ cùng lúc cho tới khi lỗi biến mất, mà không biết vì sao.",
      "action": "Lần tới gặp lỗi, viết ra câu \"nếu giả thuyết này đúng thì...\" trước khi sửa gì."
    },
    "application": {
      "title": "Làm ngay hôm nay",
      "message": "Lấy lỗi gần nhất bạn đã sửa và viết lại ba dòng: bạn tái hiện nó thế nào, giả thuyết nào đúng, và kiểm thử nào giờ khoá nó lại. Nếu không viết được dòng thứ ba, viết kiểm thử đó ngay.",
      "secondary": "Bài sau: đọc thông báo lỗi và stack trace - thứ người mới hay bỏ qua nhất."
    },
    "sections": [
      {
        "type": "lead",
        "text": "Chặng này nói về việc chiếm phần lớn thời gian thật của nghề lập trình: tìm ra vì sao mã sai. Thử trò đoán một số từ 1 tới 1.000, người kia chỉ trả lời \"cao hơn\" hay \"thấp hơn\": đoán theo cảm giác có thể mất hàng trăm lượt, còn luôn đoán số ở giữa thì không bao giờ cần quá 10. Gỡ lỗi giống trò chơi đó hơn là giống một cuộc thi đoán giỏi.\nBài này trả lời một câu: làm sao để mỗi bước gỡ lỗi chắc chắn loại được một phần khả năng, thay vì chỉ thử vận may?"
      },
      {
        "type": "feynman",
        "title": "Gỡ lỗi giải thích bằng tìm chỗ rò nước",
        "intro": "Nhà bạn có một chỗ rò trong hệ thống ống nước chạy khắp các tầng.",
        "columns": [
          "Bước",
          "Tìm chỗ rò",
          "Gỡ lỗi"
        ],
        "rows": [
          [
            "Tái hiện",
            "Mở vòi nào thì nước rỉ ra",
            "Đầu vào nào thì lỗi xảy ra"
          ],
          [
            "Chia đôi",
            "Khoá van giữa nhà: còn rỉ thì rò ở nửa vẫn còn nước",
            "Tắt nửa mã hoặc nửa dữ liệu"
          ],
          [
            "Giả thuyết",
            "Nếu rò ở mối nối thì lau khô sẽ thấy giọt mới ở đó",
            "Nếu đúng thì X sẽ xảy ra"
          ],
          [
            "Khoá lại",
            "Thay ống, rồi để giấy dưới đó một tuần",
            "Sửa, rồi viết kiểm thử"
          ]
        ],
        "oneLiner": "Thợ giỏi không đoán giỏi hơn - họ khoá van giữa nhà trước khi đục tường."
      },
      {
        "type": "heading",
        "text": "Mỗi bước phải loại được một phần khả năng"
      },
      {
        "type": "paragraph",
        "text": "**Tái hiện trước mọi thứ.** Tái hiện là tìm đúng đầu vào và điều kiện - tệp nào, tài khoản nào, phiên bản nào - làm lỗi xảy ra mỗi lần chạy. Chưa có nó thì không kiểm được bản sửa nào: lỗi \"đôi khi\" không xuất hiện sau khi bạn đổi gì đó có thể chỉ là lần này nó không đến lượt. Lỗi lúc có lúc không thì so lần lỗi với lần không lỗi, tìm thứ khác nhau giữa chúng.\n**Thu hẹp bằng chia đôi.** Mỗi lần chạy loại một nửa số chỗ còn nghi ngờ, nên số lần chạy tăng theo log₂ chứ không theo số chỗ: 10.000 dòng dữ liệu cần khoảng 14 lần (2^14 = 16.384). Thứ đem chia có thể là dữ liệu (nửa tệp nào gây lỗi), tính năng (tắt nửa số tuỳ chọn), lịch sử (commit nào - Bài 3), hay thời gian (lỗi bắt đầu trước hay sau lần triển khai lúc 14 giờ). Giới hạn: chia đôi giả định lỗi nằm gọn ở một chỗ. Nếu lỗi chỉ xảy ra khi hai dòng cùng có mặt, tới lúc hai dòng ấy rơi vào hai nửa khác nhau thì cả hai nửa đều chạy đúng, và bạn phải tìm theo cặp.\n**Giả thuyết phải dự đoán được một điều kiểm được.** \"Có thể do bộ nhớ đệm (cache)\" không kiểm được. \"Nếu do cache thì tắt cache đi lỗi sẽ biến mất\" thì kiểm được trong một phút, và dù kết quả ra sao bạn cũng biết thêm một điều chắc chắn. Một giả thuyết giải thích được mọi thứ mà không dự đoán gì thì không loại được gì.\n**Mỗi lần đổi đúng một thứ.** Đổi ba thứ một lúc mà lỗi hết, nguyên nhân có thể là bất kỳ tổ hợp nào trong bảy tổ hợp của ba thay đổi, và một lần chạy không phân biệt được chúng. Tệ hơn, một thay đổi có thể sửa lỗi trong khi thay đổi khác gây lỗi mới hoặc chỉ làm lỗi cũ tạm ẩn, và cả hai ở lại trong mã mà không ai biết có cần không. Đây là luật của mọi thí nghiệm: kết quả chỉ có một nguyên nhân để quy về.\n**Xong là khi giải thích được.** Lỗi biến mất chưa phải là xong. Xong là khi bạn nói được cơ chế - dòng này sai vì sao - và có một kiểm thử đỏ trước khi sửa, xanh sau khi sửa (Bài 6)."
      },
      {
        "type": "callout",
        "label": "Khi bị kẹt: nói thành lời, và ghi lại",
        "text": "**Vịt cao su (rubber duck debugging).** Giải thích từng dòng mã thành lời cho một đồng nghiệp - hay cho con vịt cao su trên bàn. Khi đọc thầm, bạn đọc thứ mình nghĩ mã làm; khi phải nói ra, bạn buộc phải nói thứ mã thật sự làm, và chỗ hai điều đó lệch nhau thường chính là giả định sai. Người nghe không cần trả lời gì.\n**Nhật ký gỡ lỗi.** Với lỗi khó, ghi lại đã thử gì, kết quả gì, loại được gì. Nó chặn việc thử lại cùng một thứ lần thứ ba, và khi phải nhờ người khác, bạn đưa được cho họ đúng những gì đã biết."
      },
      {
        "type": "exercise",
        "language": "javascript",
        "title": "Chia đôi để tìm dòng dữ liệu gây lỗi",
        "task": "xuLy(ds) ném lỗi nếu ds chứa ít nhất một dòng hỏng. Viết timDongHong(ds) trả về chỉ số của dòng hỏng DUY NHẤT bằng cách chia đôi (chỉ được gọi xuLy trên các đoạn con, không được tự kiểm tra từng dòng), và in số lần đã gọi xuLy. Mã hiện thử từng dòng một.",
        "starter": "const ds = Array.from({ length: 1000 }, (_, i) => ({ id: i, tien: i === 737 ? \"12,5\" : String(i * 10) }));\nlet soLanChay = 0;\nfunction xuLy(doan) {\n  soLanChay++;\n  for (const d of doan) if (!/^\\d+$/.test(d.tien)) throw new Error(\"Tiền không hợp lệ\");\n}\n\nfunction timDongHong(ds) {\n  for (let i = 0; i < ds.length; i++) {\n    try { xuLy([ds[i]]); } catch { return i; }\n  }\n  return -1;\n}\n\nconst i = timDongHong(ds);\nconsole.log(\"Dòng hỏng: \" + i + \" (tien = \" + ds[i].tien + \")\");\nconsole.log(\"Số lần chạy: \" + soLanChay);",
        "solution": "const ds = Array.from({ length: 1000 }, (_, i) => ({ id: i, tien: i === 737 ? \"12,5\" : String(i * 10) }));\nlet soLanChay = 0;\nfunction xuLy(doan) {\n  soLanChay++;\n  for (const d of doan) if (!/^\\d+$/.test(d.tien)) throw new Error(\"Tiền không hợp lệ\");\n}\n\nconst coLoi = (doan) => { try { xuLy(doan); return false; } catch { return true; } };\n\nfunction timDongHong(ds) {\n  let lo = 0, hi = ds.length;\n  while (hi - lo > 1) {\n    const giua = (lo + hi) >> 1;\n    if (coLoi(ds.slice(lo, giua))) hi = giua;\n    else lo = giua;\n  }\n  return lo;\n}\n\nconst i = timDongHong(ds);\nconsole.log(\"Dòng hỏng: \" + i + \" (tien = \" + ds[i].tien + \")\");\nconsole.log(\"Số lần chạy: \" + soLanChay);",
        "hints": [
          "Giữ một khoảng [lo, hi) chắc chắn chứa dòng hỏng. Chạy xuLy trên nửa đầu: lỗi thì dòng hỏng ở nửa đầu, không lỗi thì ở nửa sau.",
          "Dừng khi khoảng chỉ còn một dòng. Với 1000 dòng, cần khoảng 10 lần chạy."
        ],
        "expectedOutput": "Dòng hỏng: 737 (tien = 12,5)\nSố lần chạy: 10",
        "explanation": "Mã khởi đầu cho đúng dòng nhưng tốn 738 lần chạy, vì nó loại mỗi lần đúng một dòng; tệp một triệu dòng sẽ là cả triệu lần. Lời giải giữ một khoảng [lo, hi) luôn chứa dòng hỏng và chạy xuLy trên nửa đầu: lỗi thì dòng hỏng ở nửa đầu, không lỗi thì ở nửa sau. Khoảng co lại một nửa mỗi lần, nên 1.000 dòng cần 10 lần (2^10 = 1.024). Cách này dựa trên giả định trong bài: lỗi do một dòng gây ra. Có hai dòng hỏng thì nó tìm ra dòng đứng trước, và bạn chạy lại sau khi sửa dòng đó."
      },
      {
        "type": "closing",
        "lines": [
          "Quy trình không làm bạn thông minh hơn; nó làm cho việc bạn không biết chỗ sai ở đâu trở nên vô hại.",
          "Bài sau đọc thứ đầu tiên máy nói với bạn khi có lỗi: stack trace."
        ]
      }
    ]
  },
  {
    "id": 1941,
    "slug": "doc-thong-bao-loi-va-stack-trace",
    "title": "Gỡ lỗi, Bài 2: Đọc thông báo lỗi và stack trace",
    "subtitle": "Máy đã nói cho bạn lỗi ở đâu - chỉ cần biết đọc từ chỗ nào.",
    "duration": "10 phút",
    "difficulty": "Dễ",
    "emoji": "📜",
    "track": "professional",
    "whyItMatters": "Phần lớn thông báo lỗi chứa sẵn câu trả lời hoặc gần như vậy: loại lỗi, thông điệp, và đường đi chính xác của chương trình tới chỗ hỏng. Người mới thấy một khối chữ đỏ dài và chụp màn hình gửi người khác; người có kinh nghiệm đọc hai dòng đúng và biết phải mở tệp nào. Khác biệt là biết bỏ qua phần nào.",
    "openingQuestion": "Stack trace của Node.js dài 30 dòng, phần lớn trong node_modules. Nên đọc dòng nào trước?",
    "openingOptions": [
      "Dòng cuối cùng, vì đó là nơi chương trình bắt đầu chạy",
      "Dòng khung đầu tiên nằm trong mã của chính bạn",
      "Dòng nằm giữa, vì lỗi thường xảy ra ở giữa chuỗi các lời gọi hàm",
      "Mọi dòng trong node_modules, vì lỗi thường nằm ở thư viện"
    ],
    "correctOption": 1,
    "explanation": "Đọc dòng thông điệp ở đầu trước (loại lỗi và nội dung), rồi đi xuống tới khung (frame) đầu tiên thuộc mã của bạn. Khung đó là chỗ mã của bạn gọi vào nơi hỏng - thường là chỗ bạn truyền sai thứ gì đó. Lỗi thật sự nằm trong thư viện phổ biến hiếm hơn nhiều so với lỗi do cách gọi thư viện. Dòng cuối thường là điểm khởi đầu của vòng lặp sự kiện hay bộ chạy, ít khi hữu ích. Python in theo chiều ngược lại: thông điệp nằm ở dòng cuối, và khung của bạn ở phía trên nó.",
    "diagram": [
      {
        "label": "Dòng đầu: loại lỗi và thông điệp",
        "arrow": true
      },
      {
        "label": "Bỏ qua khung của thư viện và của môi trường chạy",
        "arrow": true
      },
      {
        "label": "Khung đầu tiên trong mã của bạn: mở tệp, tới dòng",
        "arrow": true
      },
      {
        "label": "Đọc tiếp các khung người gọi nếu cần biết giá trị sai từ đâu tới"
      }
    ],
    "realWorldExample": {
      "company": "Kênh hỏi đáp nội bộ của một đội (tình huống minh hoạ)",
      "description": "Đội thống kê một tháng câu hỏi \"lỗi này là sao\": khoảng hai phần ba có câu trả lời nằm ngay trong hai dòng đầu của thông báo lỗi được dán kèm - tên biến chưa định nghĩa, tệp không tồn tại, cổng đã có người dùng. Họ thêm vào hướng dẫn cho người mới một mục ngắn: đọc dòng đầu, rồi tìm khung đầu tiên của mình."
    },
    "quiz": [
      {
        "question": "TypeError: Cannot read properties of undefined (reading 'ten') nói lên điều gì?",
        "options": [
          "Thuộc tính ten có giá trị sai kiểu, ví dụ là một số",
          "Biến chứa ten bị viết sai chính tả ở đâu đó trong tệp hiện tại",
          "Thứ đứng trước .ten là undefined, không phải bản thân ten",
          "Đối tượng có thuộc tính ten nhưng thuộc tính đó được đặt chỉ đọc"
        ],
        "correct": 2,
        "explanation": "Lỗi không nằm ở ten mà ở vật chứa nó: trong nguoiDung.ten, chính nguoiDung là undefined. Câu hỏi tiếp theo là vì sao - hàm trả về undefined khi không tìm thấy, dữ liệu mạng thiếu một tầng, mảng rỗng mà vẫn lấy phần tử [0]. Khung stack chỉ đúng dòng đó."
      },
      {
        "question": "Stack trace của mã đã rút gọn (minified) trên production chỉ ra app.min.js:1:48213. Cần gì để đọc được?",
        "options": [
          "Tệp source map để ánh xạ về tệp và dòng của mã gốc",
          "Tải tệp app.min.js về và định dạng lại cho dễ đọc bằng công cụ",
          "Chạy lại ứng dụng trên máy cá nhân ở chế độ phát triển",
          "Không cần gì, vì cột 48213 đã đủ để tìm ra chỗ lỗi trong mã"
        ],
        "correct": 0,
        "explanation": "Bộ đóng gói ghép mọi tệp thành một dòng dài và đổi tên biến. Source map lưu bản đồ từ vị trí đã rút gọn về tệp và dòng gốc. Công cụ theo dõi lỗi dùng nó để hiện stack trace đọc được - thường source map được tải lên riêng thay vì công khai cùng trang."
      },
      {
        "question": "Với mã bất đồng bộ, stack trace đôi khi chỉ có vài khung và không thấy ai đã gọi. Vì sao?",
        "options": [
          "Vì mã bất đồng bộ không bao giờ tạo ra stack trace đầy đủ nào",
          "Vì trình duyệt cố tình giấu stack trace để bảo vệ mã nguồn",
          "Vì lỗi xảy ra trên một luồng khác, tách khỏi luồng chính của chương trình",
          "Vì hàm gọi lại chạy sau từ hàng đợi, lúc hàm gọi ban đầu đã kết thúc"
        ],
        "correct": 3,
        "explanation": "Khi hàm gọi lại chạy, ngăn xếp gọi chỉ còn vòng lặp sự kiện và chính hàm đó (Bài 229 ở chặng JavaScript). Dùng async/await thay cho chuỗi then giúp môi trường chạy dựng lại được \"async stack trace\" dài hơn; và mã yêu cầu trong log (Bài 4) nối các mảnh lại."
      },
      {
        "question": "Thông báo lỗi là \"ECONNREFUSED 127.0.0.1:5432\". Điều này gợi ý gì trước tiên?",
        "options": [
          "Mật khẩu kết nối cơ sở dữ liệu đã hết hạn và cần được đặt lại",
          "Không có dịch vụ nào đang nghe ở cổng 5432 trên máy đó",
          "Cơ sở dữ liệu đang quá tải nên từ chối nhận thêm kết nối mới",
          "Tường lửa của nhà cung cấp mạng đang chặn toàn bộ cổng 5432"
        ],
        "correct": 1,
        "explanation": "\"Connection refused\" nghĩa là máy đích trả lời ngay rằng không có ai nghe ở cổng đó - cơ sở dữ liệu chưa chạy, chạy ở cổng khác, hoặc (Bài 5 chặng Docker) bạn đang ở trong container và localhost không phải máy có Postgres. Sai mật khẩu cho lỗi xác thực; bị chặn thường là hết thời gian chờ chứ không phải bị từ chối."
      },
      {
        "question": "Python in ra (rút gọn: đã bỏ các dòng ~~~^^^ đánh dấu biểu thức và dòng thứ hai của lệnh raise):\n```\nTraceback (most recent call last):\n  File \"/app/main.py\", line 7, in <module>\n    khoi_dong()\n  File \"/app/main.py\", line 4, in khoi_dong\n    cfg = doc_cau_hinh()\n  File \"/app/cau_hinh.py\", line 5, in doc_cau_hinh\n    return json.loads(raw)\n  File \"/usr/lib/python3.13/json/__init__.py\", line 339, in loads\n    raise TypeError(f'the JSON object must be str, bytes or bytearray, '\nTypeError: the JSON object must be str, bytes or bytearray, not NoneType\n```\nNên mở dòng nào trước?",
        "options": [
          "json/__init__.py dòng 339, vì đó là nơi lỗi được ném ra",
          "main.py dòng 7, vì Python in khung gần lỗi nhất ở trên cùng",
          "cau_hinh.py dòng 5, nơi mã của bạn truyền raw vào json.loads",
          "main.py dòng 4, nơi biến cfg nhận giá trị trả về bị sai"
        ],
        "correct": 2,
        "explanation": "Python in khung mới nhất ở dưới cùng, nên đọc từ dòng TypeError ngược lên. Khung sát nó là json/__init__.py - thư viện chuẩn, nơi lỗi được ném nhưng không phải nơi sai: loads làm đúng việc là từ chối None. Khung đầu tiên của bạn tính từ nơi ném là cau_hinh.py dòng 5, và câu hỏi ở đó là vì sao raw là None. Trace không trả lời được câu đó: dòng gán raw đã chạy xong nên không còn khung nào cho nó. Phải mở cau_hinh.py mà đọc - ví dụ, nếu raw lấy từ os.environ.get(\"APP_CONFIG\"), nó là None khi biến môi trường chưa được đặt. main.py dòng 7 là nơi chương trình bắt đầu; dòng 4 chỉ là người gọi, chưa hề nhận được giá trị nào."
      }
    ],
    "keyTakeaways": [
      "Thứ tự đọc: thông điệp, rồi khung đầu tiên trong mã của bạn, bỏ qua khung thư viện.",
      "Khung đó chỉ nơi giá trị sai bị dùng; nơi nó sinh ra thường ở một khung người gọi, hoặc ở dòng đã chạy xong nên không còn trong trace.",
      "\"Cannot read properties of undefined\": thứ đứng trước dấu chấm mới là thứ sai.",
      "Mã rút gọn cần source map; mã bất đồng bộ cần async/await và mã yêu cầu.",
      "Node in khung mới nhất ở trên; Python in nó ở dưới, và loại lỗi là dòng cuối."
    ],
    "practicePrompt": {
      "question": "Lỗi: \"Error: ENOENT: no such file or directory, open './config.json'\". Tệp config.json nằm ngay trong thư mục dự án. Nguyên nhân khả dĩ nhất?",
      "options": [
        "Tệp config.json bị hỏng định dạng nên hệ điều hành không mở được",
        "Chương trình chạy từ một thư mục khác, nên ./ trỏ sai chỗ",
        "Ứng dụng thiếu quyền đọc tệp vì tệp được tạo bởi người dùng khác",
        "Tên tệp có chữ hoa chữ thường khác nhau trên hai hệ điều hành"
      ],
      "correct": 1,
      "explanation": "Đường dẫn tương đối tính từ thư mục làm việc hiện tại của tiến trình, không phải từ thư mục chứa tệp mã. Chạy node src/app.js từ thư mục cha thì ./config.json trỏ sai chỗ. Thiếu quyền cho lỗi EACCES, không phải ENOENT; chữ hoa thường cũng có thể gây ENOENT nhưng hiếm hơn."
    },
    "summary": {
      "keyIdea": "Thông báo lỗi là manh mối tốt nhất bạn có, nếu đọc đúng chỗ.",
      "formula": "Đọc thông điệp → bỏ khung thư viện → khung đầu tiên của bạn → đi tiếp sang người gọi nếu cần.",
      "commonMistake": "Chụp màn hình khối chữ đỏ gửi người khác mà chưa đọc dòng đầu tiên.",
      "action": "Lần tới gặp stack trace, gạch chân khung đầu tiên thuộc mã của bạn trước khi làm gì khác."
    },
    "application": {
      "title": "Làm ngay hôm nay",
      "message": "Cố ý gây một lỗi trong dự án của bạn - gọi thuộc tính của một biến undefined sâu ba tầng hàm - rồi đọc stack trace: tìm dòng thông điệp, khung đầu tiên của bạn, và các khung gọi tới nó.",
      "secondary": "Bài sau: git bisect - chia đôi lịch sử để tìm commit gây lỗi."
    },
    "sections": [
      {
        "type": "lead",
        "text": "Khi chương trình hỏng, nó để lại một bản tường thuật: hỏng vì sao, và đi qua những hàm nào để tới đó. Bài này dạy đọc bản tường thuật ấy theo đúng thứ tự.\n**Stack trace là ảnh chụp ngăn xếp gọi.** Mỗi lần một hàm gọi hàm khác, môi trường chạy đặt thêm một khung (frame) lên ngăn xếp gọi (call stack): hàm nào, tệp nào, dòng nào. Hàm trả về thì khung của nó được nhấc đi. Khi một lỗi không ai bắt, các khung còn trên ngăn xếp lúc đó được in ra. Nên trace không phải nhật ký mọi thứ đã chạy, mà là danh sách những hàm **đang dở dang** lúc hỏng.\n**Ba phần, ba câu hỏi.** Loại lỗi (TypeError, AttributeError) nói hỏng kiểu gì; thông điệp nói hỏng với giá trị nào; tệp:dòng:cột ở mỗi khung nói hỏng ở đâu. Khung trong cùng là **nơi ném lỗi**. Mỗi khung còn lại là một hàm đang chờ hàm bên trong nó trả về - tức **chuỗi người gọi**.\n**Hai ngôn ngữ in theo hai chiều.** Node.js và trình duyệt in khung mới nhất ngay dưới thông điệp. Python ghi rõ \"most recent call last\": khung mới nhất ở dưới cùng, còn loại lỗi và thông điệp là dòng cuối. Dù ngôn ngữ nào, tìm dòng loại lỗi trước rồi đi từ đó ra xa.\n**Dừng ở khung đầu tiên của bạn.** Phần lớn khung thuộc node_modules, site-packages hay node: - thư viện và môi trường chạy, gần như luôn làm đúng việc của chúng. Lỗi thường do mã của bạn đưa vào thứ sai, nên tính từ nơi ném lỗi, khung đầu tiên thuộc mã của bạn là tệp cần mở. Khung đó chỉ ra nơi giá trị sai bị dùng; nơi nó sinh ra thường nằm ở một khung người gọi xa hơn.\n**Bẫy: vá ngay tại dòng báo lỗi.** Thêm ?. hay một câu if vào đúng dòng 14 làm thông báo biến mất, nhưng giá trị vẫn sai: chương trình chạy tiếp với một đơn hàng không có khách và hỏng muộn hơn, ở chỗ xa hơn, khó lần hơn. Sửa ở nơi giá trị sinh ra, không phải nơi nó bị đọc."
      },
      {
        "type": "code",
        "language": "text",
        "caption": "Cùng một lỗi do Node.js 24 (Express 5) và Python 3.13 in ra - chạy thật, chỉ rút đường dẫn về /app; chú thích ← là của bài. Hai bản đọc theo hai chiều ngược nhau nhưng cùng dẫn tới một dòng: chỗ đọc .email trong tệp thông báo. Node chỉ giữ 10 khung theo mặc định (Error.stackTraceLimit), nên trace dài bị cắt mất phía người gọi xa nhất.",
        "code": "── Node.js 24 + Express 5: khung MỚI NHẤT ở TRÊN, đọc từ trên xuống ──\nTypeError: Cannot read properties of undefined (reading 'email')        ← 1. loại lỗi + thông điệp\n    at guiThuXacNhan (/app/src/thong-bao.js:14:32)                      ← 2. nơi ném lỗi = khung đầu tiên của bạn\n    at xuLyDonHang (/app/src/don-hang.js:41:5)                          ← 3. ai đã gọi nó\n    at /app/src/routes.js:22:12                                         ←    hàm vô danh gọi xuLyDonHang\n    at Layer.handleRequest (/app/node_modules/router/lib/layer.js:152:17)   ← thư viện: bỏ qua\n    at next (/app/node_modules/router/lib/route.js:157:13)\n    at Route.dispatch (/app/node_modules/router/lib/route.js:117:3)\n    at handle (/app/node_modules/router/index.js:435:11)\n    at Layer.handleRequest (/app/node_modules/router/lib/layer.js:152:17)\n    at /app/node_modules/router/index.js:295:15\n    at param (/app/node_modules/router/index.js:600:14)                 ← khung thứ 10: Node cắt ở đây\n\n── Python 3.13, cùng lỗi: \"most recent call last\", khung MỚI NHẤT ở DƯỚI ──\nTraceback (most recent call last):\n  File \"/app/routes.py\", line 3, in <module>                            ←    nơi chương trình bắt đầu\n    xu_ly_don_hang(\"918\")\n    ~~~~~~~~~~~~~~^^^^^^^\n  File \"/app/don_hang.py\", line 5, in xu_ly_don_hang                    ← 3. ai đã gọi nó\n    gui_thu_xac_nhan(don_hang)\n    ~~~~~~~~~~~~~~~~^^^^^^^^^^\n  File \"/app/thong_bao.py\", line 2, in gui_thu_xac_nhan                 ← 2. nơi ném lỗi = khung đầu tiên của bạn\n    dia_chi = don_hang[\"khach\"].email\n              ^^^^^^^^^^^^^^^^^^^^^^^\nAttributeError: 'NoneType' object has no attribute 'email'              ← 1. loại lỗi + thông điệp: dòng CUỐI"
      },
      {
        "type": "conceptTable",
        "title": "Những dòng lỗi hay gặp và câu hỏi đầu tiên nên hỏi",
        "concepts": [
          {
            "vi": "Không đọc được thuộc tính của undefined",
            "en": "TypeError",
            "def": "Thứ đứng trước dấu chấm là undefined (Python: AttributeError với 'NoneType'). Nó lấy từ đâu?"
          },
          {
            "vi": "Không tìm thấy tệp",
            "en": "ENOENT",
            "def": "Đường dẫn tính từ thư mục làm việc nào?"
          },
          {
            "vi": "Bị từ chối kết nối",
            "en": "ECONNREFUSED",
            "def": "Có dịch vụ nào đang nghe ở địa chỉ và cổng đó không?"
          },
          {
            "vi": "Cổng đã có người dùng",
            "en": "EADDRINUSE",
            "def": "Tiến trình nào đang giữ cổng này?"
          },
          {
            "vi": "Không tìm thấy mô-đun",
            "en": "Cannot find module",
            "def": "Đã cài chưa, và đường dẫn nhập có đúng chữ hoa chữ thường?"
          },
          {
            "vi": "Khung trỏ vào mã đã rút gọn",
            "en": "app.min.js:1:48213",
            "def": "Đã có source map để ánh xạ về tệp và dòng gốc chưa?"
          },
          {
            "vi": "Trace ngắn, không thấy ai đã gọi",
            "en": "async",
            "def": "Hàm này có chạy từ hàng đợi sau khi người gọi đã xong không? async/await giúp nối lại chuỗi."
          }
        ]
      },
      {
        "type": "exercise",
        "language": "javascript",
        "title": "Tìm khung đầu tiên trong mã của bạn",
        "task": "Viết khungCuaToi(stack) trả về tệp, dòng và tên hàm của khung đầu tiên KHÔNG thuộc node_modules và không thuộc node: (môi trường chạy), cùng dòng thông điệp. Khung có hai dạng: \"at ten (tệp:dòng:cột)\" và \"at tệp:dòng:cột\" (hàm vô danh). Mã hiện lấy khung cuối cùng.",
        "starter": "const stack = `TypeError: Cannot read properties of undefined (reading 'email')\n    at Object.get (/app/node_modules/orm/lib/model.js:210:18)\n    at node:internal/util:430:7\n    at guiThuXacNhan (/app/src/thong-bao.js:14:32)\n    at xuLyDonHang (/app/src/don-hang.js:41:5)\n    at /app/src/routes.js:22:12\n    at Layer.handleRequest (/app/node_modules/router/lib/layer.js:152:17)`;\n\nfunction khungCuaToi(stack) {\n  const dong = stack.split(\"\\n\");\n  const cuoi = dong[dong.length - 1].trim();\n  return { thongDiep: dong[0], ham: \"?\", vitri: cuoi };\n}\n\nconst k = khungCuaToi(stack);\nconsole.log(k.thongDiep);\nconsole.log(\"Mở \" + k.vitri + \" trong hàm \" + k.ham);",
        "solution": "const stack = `TypeError: Cannot read properties of undefined (reading 'email')\n    at Object.get (/app/node_modules/orm/lib/model.js:210:18)\n    at node:internal/util:430:7\n    at guiThuXacNhan (/app/src/thong-bao.js:14:32)\n    at xuLyDonHang (/app/src/don-hang.js:41:5)\n    at /app/src/routes.js:22:12\n    at Layer.handleRequest (/app/node_modules/router/lib/layer.js:152:17)`;\n\nfunction khungCuaToi(stack) {\n  const dong = stack.split(\"\\n\");\n  for (const d of dong.slice(1)) {\n    const m = d.trim().match(/^at (?:(.+?) \\()?(.+?):(\\d+):\\d+\\)?$/);\n    if (!m) continue;\n    const [, ham, tep, so] = m;\n    if (tep.includes(\"/node_modules/\") || tep.startsWith(\"node:\")) continue;\n    return { thongDiep: dong[0], ham: ham ?? \"(vô danh)\", vitri: tep + \":\" + so };\n  }\n  return null;\n}\n\nconst k = khungCuaToi(stack);\nconsole.log(k.thongDiep);\nconsole.log(\"Mở \" + k.vitri + \" trong hàm \" + k.ham);",
        "hints": [
          "Duyệt các dòng từ dòng thứ hai; bỏ dòng có /node_modules/ hoặc bắt đầu bằng node:.",
          "Một biểu thức chính quy là đủ cho cả hai dạng: cho phần \"tên (\" ở đầu và dấu \")\" ở cuối là tuỳ chọn, rồi bắt riêng tệp và số dòng trước \":cột\"."
        ],
        "expectedOutput": "TypeError: Cannot read properties of undefined (reading 'email')\nMở /app/src/thong-bao.js:14 trong hàm guiThuXacNhan",
        "explanation": "Mã khởi đầu lấy khung cuối, nhưng Node in khung mới nhất ở trên, nên khung cuối là khung xa nơi hỏng nhất - ở đây là router của Express. Lời giải đi từ trên xuống và bỏ khung node_modules và node:, vì mã thư viện hiếm khi là chỗ sai; khung đầu tiên còn lại là nơi mã của bạn chạm vào giá trị undefined. Với trace của Python, cùng thói quen ấy nhưng đi từ dòng cuối lên."
      },
      {
        "type": "closing",
        "lines": [
          "Dòng đầu nói cái gì hỏng; khung đầu tiên của bạn nói bạn đã làm gì để nó hỏng.",
          "Bài sau tìm lỗi theo thời gian: commit nào đã gây ra nó."
        ]
      }
    ]
  },
  {
    "id": 1942,
    "slug": "git-bisect-tim-commit-gay-loi",
    "title": "Gỡ lỗi, Bài 3: git bisect - tìm commit gây lỗi",
    "subtitle": "Tuần trước còn chạy, hôm nay thì hỏng, ở giữa là 200 commit: chỉ cần 8 lần thử.",
    "duration": "11 phút",
    "difficulty": "Trung bình",
    "emoji": "🪓",
    "track": "professional",
    "whyItMatters": "Lỗi hồi quy - thứ từng chạy nay không chạy - là loại lỗi có một lợi thế lớn: bạn biết một điểm tốt và một điểm xấu trong lịch sử. git bisect chia đôi khoảng đó cho bạn, và nếu kiểm tra được viết thành lệnh, nó tự chạy tới commit gây lỗi. Không cần hiểu mã trước; commit tìm được sẽ chỉ ra chỗ cần đọc.",
    "openingQuestion": "Có 256 commit giữa bản tốt tuần trước và bản hỏng hôm nay. Cần kiểm tra khoảng bao nhiêu commit để tìm ra commit gây lỗi?",
    "openingOptions": [
      "Khoảng 128 (= 256 ÷ 2, trung bình phải xem một nửa số commit)",
      "Khoảng 8 (= log₂ 256, mỗi lần loại một nửa)",
      "Khoảng 16 (= √256, chia lịch sử thành khối)",
      "Cả 256 (= kiểm từng commit, vì lỗi có thể nằm ở bất kỳ đâu)"
    ],
    "correctOption": 1,
    "explanation": "Mỗi lần kiểm, bisect chọn commit ở giữa khoảng còn nghi ngờ: tốt thì lỗi nằm ở nửa sau, xấu thì ở nửa đầu. 256 → 128 → 64 → ... → 1 là 8 bước (log₂ 256). Đây chính là tìm kiếm nhị phân của chặng thuật toán, áp lên lịch sử: gấp đôi số commit chỉ thêm đúng một lần kiểm.",
    "diagram": [
      {
        "label": "git bisect start, đánh dấu một commit xấu và một commit tốt",
        "arrow": true
      },
      {
        "label": "Git nhảy tới commit ở giữa",
        "arrow": true
      },
      {
        "label": "Bạn (hoặc một lệnh) nói tốt hay xấu",
        "arrow": true
      },
      {
        "label": "Lặp tới khi còn đúng một commit: commit gây lỗi"
      }
    ],
    "realWorldExample": {
      "company": "Nhân Linux",
      "description": "git bisect có mặt từ những tháng đầu của Git năm 2005, và nó được làm cho đúng nhu cầu của nhân Linux: người gặp lỗi hồi quy thường là người dùng, không phải tác giả đoạn mã, và giữa hai bản phát hành có hàng nghìn commit. Hướng dẫn báo lỗi của nhân Linux đến nay vẫn đề nghị người báo lỗi tự bisect giữa bản còn chạy và bản hỏng: kết quả là một commit có tên tác giả, và người đó biết ngay phải đọc chỗ nào - người báo lỗi không cần hiểu mã nhân."
    },
    "quiz": [
      {
        "question": "git bisect run với tập lệnh này đánh dấu mọi commit là tốt, rồi kết luận chính HEAD là commit gây lỗi. Vì sao?\n```\n#!/bin/sh\npython3 -c \"import phi, sys; sys.exit(0 if phi.phi(500000) == 0 else 1)\"\necho \"Đã kiểm xong\"\n```",
        "options": [
          "Tập lệnh thoát với mã của lệnh cuối, echo, nên luôn là 0",
          "bisect run đọc dòng in ra cuối cùng, và \"Đã kiểm xong\" được hiểu là đạt",
          "python3 trả 1 khi kiểm trượt, mà bisect chỉ coi mã 125 là commit xấu",
          "Git chạy tập lệnh ở commit tốt ban đầu chứ không checkout từng commit"
        ],
        "correct": 0,
        "explanation": "Một tập lệnh shell kết thúc với mã thoát của lệnh chạy sau cùng. python3 trả 1 ở commit xấu, nhưng echo chạy tiếp và trả 0, nên bisect run nhận 0 ở mọi bước: mọi commit đều \"tốt\", và commit duy nhất còn bị coi là xấu là HEAD bạn đánh dấu lúc đầu - chạy trên kho thử của bài cho đúng kết quả đó. Sửa bằng cách bỏ echo hoặc đặt phép kiểm ở dòng cuối. bisect run không đọc thứ được in ra; mọi mã từ 1 tới 127 trừ 125 đều là xấu; và Git checkout từng commit trước mỗi lần chạy."
      },
      {
        "question": "Một commit ở giữa không dựng được vì lỗi khác. Nên làm gì?",
        "options": [
          "Dừng bisect và bắt đầu lại từ một khoảng lịch sử khác",
          "Đánh dấu nó là xấu, vì commit này đang hỏng thật",
          "Đánh dấu nó là tốt để bisect tiếp tục đi về phía sau",
          "Dùng git bisect skip để Git chọn một commit lân cận"
        ],
        "correct": 3,
        "explanation": "Đánh dấu xấu có thể khiến bisect kết luận sai rằng commit đó gây ra lỗi bạn đang tìm; đánh dấu tốt thì có thể đẩy mốc tốt vượt qua commit gây lỗi thật. skip bảo Git chọn một commit khác trong khoảng còn nghi ngờ. Bắt đầu lại ở khoảng khác thì vứt đi những gì đã loại được. Nếu chính commit ở biên không dựng được, kết quả là một nhóm commit thay vì một."
      },
      {
        "question": "Vì sao lịch sử gồm các commit nhỏ, mỗi commit dựng được, làm bisect hữu ích hơn nhiều?",
        "options": [
          "Vì commit nhỏ thì mỗi lần kiểm chạy nhanh hơn",
          "Vì commit nhỏ giúp Git nén kho mã tốt hơn nên chạy nhanh hơn",
          "Vì commit tìm được nhỏ thì chỉ ra đúng thay đổi gây lỗi",
          "Vì bisect tự động bỏ qua mọi commit lớn hơn một trăm dòng"
        ],
        "correct": 2,
        "explanation": "Bisect trả về một commit. Nếu commit đó sửa hai nghìn dòng ở ba mươi tệp, bạn lại phải gỡ lỗi trong một đống lớn. Commit nhỏ, một ý mỗi commit, và mỗi commit đều dựng được thì kết quả của bisect gần như là câu trả lời. Kích thước commit không đổi tốc độ mỗi lần kiểm: phép kiểm chạy trên toàn bộ mã ở commit đó, dù commit đổi một dòng hay một nghìn."
      },
      {
        "question": "Tập lệnh kiểm tra cho bisect nên có đặc điểm gì?",
        "options": [
          "Nhanh, tất định, và chỉ kiểm đúng lỗi đang tìm",
          "Chạy cả bộ kiểm thử để chắc không còn lỗi khác",
          "Kiểm kỹ mọi tính năng, dù mỗi lần chạy mất cả tiếng",
          "In thật nhiều thông tin để bisect biết tốt hay xấu"
        ],
        "correct": 0,
        "explanation": "Chạy cả bộ kiểm thử thì một kiểm thử khác đang hỏng ở giữa lịch sử sẽ làm bisect đi sai hướng. Kiểm đúng một điều - lỗi bạn đang tìm - và kiểm nhanh, vì nó chạy khoảng log₂(n) lần: một tiếng mỗi lần thành cả ngày. Thứ được in ra không ảnh hưởng gì, vì bisect chỉ đọc mã thoát. Nếu lỗi chập chờn, kiểm vài lần trong tập lệnh để không đánh dấu nhầm."
      },
      {
        "question": "Bisect tìm ra commit gây lỗi. Việc tiếp theo là gì?",
        "options": [
          "Revert ngay commit đó, vì kết quả của bisect đã là chắc chắn",
          "Đọc thay đổi của commit để hiểu cơ chế, rồi mới quyết định sửa hay revert",
          "Gửi commit cho tác giả của nó và chờ họ tự sửa trong lần phát hành sau",
          "Xoá commit đó khỏi lịch sử bằng rebase để lỗi không bao giờ quay lại được"
        ],
        "correct": 1,
        "explanation": "Commit tìm được là nơi lỗi xuất hiện, không nhất thiết là nơi lỗi nằm: nó có thể chỉ làm lộ một lỗi cũ ở chỗ khác. Đọc để hiểu cơ chế (Bài 1), rồi chọn giữa sửa tiếp hay revert. Xoá commit khỏi lịch sử đã chia sẻ bằng rebase thì bắt mọi người đang giữ bản sao phải đồng bộ lại, mà cũng không ngăn được lỗi quay lại; viết lại lịch sử chung chỉ đáng làm trong ca hiếm như gỡ một bí mật bị lộ, không phải để sửa lỗi."
      }
    ],
    "keyTakeaways": [
      "Lỗi hồi quy có sẵn một điểm tốt và một điểm xấu: chia đôi lịch sử.",
      "n commit chỉ cần khoảng log₂(n) lần kiểm.",
      "bisect run chỉ đọc mã thoát: 0 tốt, 1-127 xấu, 125 bỏ qua, từ 128 trở lên thì dừng.",
      "Tập lệnh kiểm nhanh, tất định, chỉ kiểm đúng lỗi đang tìm.",
      "Commit nhỏ, mỗi commit dựng được, làm kết quả của bisect gần như là câu trả lời."
    ],
    "practicePrompt": {
      "question": "Bisect chỉ ra một commit chỉ nâng phiên bản một thư viện. Kết luận hợp lý nhất?",
      "options": [
        "Thư viện mới chắc chắn có lỗi, nên báo ngay cho tác giả thư viện kèm commit",
        "Bisect đã chạy sai, vì commit nâng phiên bản không chứa dòng mã nào của bạn",
        "Thay đổi hành vi của thư viện làm lộ lỗi; đọc ghi chú phát hành rồi kiểm cách gọi",
        "Hạ phiên bản thư viện vĩnh viễn và khoá không cho ai nâng lên nữa"
      ],
      "correct": 2,
      "explanation": "Thường thì thư viện đổi một hành vi (theo ghi chú phát hành) mà mã của bạn dựa vào một cách ngầm. Đọc ghi chú phát hành trước, rồi xem mã gọi thư viện đó. Hạ phiên bản tạm thời để chữa cháy thì được; khoá vĩnh viễn là tích nợ."
    },
    "summary": {
      "keyIdea": "Lỗi hồi quy là bài toán tìm kiếm nhị phân trên lịch sử.",
      "formula": "bisect start + bad + good → kiểm commit giữa → lặp ~log₂(n) lần → đọc commit tìm được.",
      "commonMistake": "Dùng cả bộ kiểm thử làm tập lệnh kiểm, để một lỗi khác kéo bisect đi sai hướng.",
      "action": "Viết sẵn một tập lệnh kiểm cho lỗi bạn đang tìm trước khi bắt đầu bisect."
    },
    "application": {
      "title": "Làm ngay hôm nay",
      "message": "Trên một kho mã bất kỳ, chọn một hàm, cố ý sửa nó sai ở một commit cũ trên một nhánh thử, rồi dùng git bisect run với một lệnh kiểm để xem Git tự tìm lại commit đó sau bao nhiêu bước.",
      "secondary": "Bài sau: gỡ lỗi trên production bằng log và mã yêu cầu."
    },
    "sections": [
      {
        "type": "lead",
        "text": "\"Tuần trước còn chạy\" là một câu đáng giá: nó cho bạn một điểm tốt trong lịch sử, bên cạnh điểm xấu là hôm nay. Ở giữa có thể là 200 commit bạn chưa đọc cái nào - và không cần đọc.\nBài này trả lời: làm sao tìm đúng commit đầu tiên gây lỗi trong khoảng log₂(n) lần thử, và làm sao để máy tự thử thay bạn?"
      },
      {
        "type": "paragraph",
        "text": "**Bisect là tìm kiếm nhị phân trên lịch sử.** Git giữ hai mốc: một commit đã biết là tốt và một commit đã biết là xấu. Mỗi bước nó checkout commit ở giữa khoảng còn nghi ngờ; bạn kiểm rồi trả lời git bisect good hoặc git bisect bad, và một nửa khoảng bị loại. 256 commit cần 8 lần thử (2^8 = 256), 1.000 commit cần khoảng 10. Không bước nào đòi bạn hiểu mã - chỉ cần một phép kiểm trả lời được \"lỗi có ở commit này không\". Ý tưởng này áp được cho mọi thứ có thứ tự, không riêng commit: các phiên bản của một thư viện, hay hai mốc thời gian trước và sau một lần triển khai.\n**Điều kiện để kết quả đúng.** Bisect giả định lịch sử chia làm hai đoạn: mọi commit trước một điểm đều tốt, mọi commit từ điểm đó trở đi đều xấu. Lỗi bị sửa rồi quay lại ở giữa, hoặc phép kiểm lúc đỏ lúc xanh (flaky), phá giả định đó - và bisect vẫn trả về một commit, chỉ là commit sai. Lỗi chập chờn thì cho tập lệnh kiểm vài lần và chỉ báo tốt khi mọi lần đều đạt.\n**Tự động bằng mã thoát.** git bisect run <lệnh> chạy lệnh ở mỗi bước và chỉ đọc mã thoát (exit code) của nó, không đọc thứ nó in ra: 0 là tốt; 1 tới 127 là xấu, trừ 125 nghĩa là \"không kiểm được commit này, bỏ qua\"; mã từ 128 trở lên - ví dụ tiến trình bị hệ điều hành giết - làm bisect dừng hẳn. Vì vậy tập lệnh chỉ nên kiểm đúng lỗi đang tìm: dùng cả bộ kiểm thử thì một kiểm thử khác đang hỏng ở giữa lịch sử sẽ kéo bisect sai hướng. Nó cũng nên nhanh và tất định, vì nó chạy khoảng log₂(n) lần.\n**Commit không dựng được: skip, đừng đoán.** Gặp commit hỏng vì một lỗi không liên quan, đánh dấu bad sẽ khiến bisect đổ lỗi cho nó, đánh dấu good thì có thể đẩy kết quả sang sai phía. git bisect skip (hoặc mã thoát 125) bảo Git chọn một commit khác trong khoảng còn nghi ngờ. Nếu chính commit ở biên không kiểm được, Git không đoán: nó báo \"The first bad commit could be any of\" kèm một nhóm commit.\n**Kết quả là nơi lỗi xuất hiện, chưa chắc là nơi lỗi nằm.** Một commit nâng phiên bản thư viện có thể chỉ làm lộ một giả định sai đã có từ lâu ở mã gọi thư viện. Đọc thay đổi của commit để hiểu cơ chế rồi mới chọn sửa tiếp hay revert - git revert <hash> tạo một commit mới đảo ngược đúng thay đổi đó, không viết lại lịch sử chung. Lịch sử gồm commit nhỏ, mỗi commit dựng được, làm kết quả gần như là câu trả lời; một commit hai nghìn dòng thì bắt bạn gỡ lỗi lại từ đầu bên trong nó."
      },
      {
        "type": "code",
        "language": "bash",
        "caption": "Chạy thật với git 2.39.5 trên kho thử mô tả ở hai dòng đầu (hash rút gọn, lược bớt các bước giữa; chú thích # bên phải là của bài). Tập lệnh trả 125 ở hai commit không import được, nên Git bỏ qua chúng và tự chọn commit khác thay vì đoán. Cả phiên tốn 10 lần chạy cho 256 commit: 8 lần như khi mọi commit đều dựng được, cộng 2 lần rơi vào commit bị bỏ qua. Commit thay thế được chọn theo khoảng cách tới điểm giữa, hoà thì xếp theo mã băm của commit; mà mã băm đổi theo tác giả, ngày giờ và nội dung. Dựng lại đúng kho này với băm khác, Git có thể chọn 127 ngay sau khi bỏ 128 và cả phiên chỉ còn 9 lần chạy - vết dưới đây là một lần chạy thật, không phải lần duy nhất có thể.",
        "code": "# Kho thử: 256 commit sau thẻ v2.3.0, mỗi commit cách nhau một phút. Từ một commit\n# nào đó, đơn đúng 500.000đ bị tính phí ship. Commit 128 và 129 có lỗi cú pháp không liên quan.\n\n$ cat ../kiem-phi.sh\n#!/bin/sh\n# 0 = tốt, 1 = xấu, 125 = không kiểm được commit này\npython3 -c \"import phi\" 2>/dev/null || exit 125\npython3 -c \"import phi, sys; sys.exit(0 if phi.phi(500000) == 0 else 1)\"\n\n$ git bisect start HEAD v2.3.0             # commit xấu trước, commit tốt sau\nBisecting: 127 revisions left to test after this (roughly 7 steps)\n[6856164…] Thay đổi số 128\n$ git bisect run ../kiem-phi.sh\nrunning  '../kiem-phi.sh'                   # 128 không import được: mã 125, bỏ qua\nBisecting: 127 revisions left to test after this (roughly 7 steps)\n[6f706a2…] Thay đổi số 129                  # Git chọn ngay commit bên cạnh\nrunning  '../kiem-phi.sh'                   # 129 cũng không import được\nBisecting: 127 revisions left to test after this (roughly 7 steps)\n[8c6f249…] Thay đổi số 80                   # lần này là một commit cách xa\nrunning  '../kiem-phi.sh'                   # 80 tốt: loại cả đoạn trước nó\nBisecting: 87 revisions left to test after this (roughly 7 steps)\n[99f9f6a…] Thay đổi số 168\n...                                         # lược 7 lần chạy nữa: 168, 212, 190, 179, 185, 182, 183\n11dcd17f8c3125b67a3f0e9ae627f754ac9f1bf7 is the first bad commit\n    Thay đổi số 183\n$ git bisect reset                          # quay về nhánh đang làm"
      },
      {
        "type": "exercise",
        "language": "javascript",
        "title": "Tự viết git bisect",
        "task": "Lịch sử là mảng commit từ cũ tới mới; commit đầu chắc chắn tốt, commit cuối chắc chắn xấu, và từ một commit nào đó trở đi thì mọi commit đều xấu. Viết bisect(ls, laXau) trả về commit xấu ĐẦU TIÊN; chương trình in số lần đã gọi laXau. Mỗi bước kiểm commit giữa = Math.floor((tot + xau) / 2), với tot và xau là chỉ số của commit tốt và commit xấu đã biết. laXau(c) trả true (xấu), false (tốt), hoặc \"bỏ qua\" với commit không dựng được: khi đó dời sang commit liền sau và kiểm lại - không được coi nó là tốt hay xấu. Mã hiện kiểm từ cũ tới mới từng commit một.",
        "starter": "const ls = Array.from({ length: 300 }, (_, i) => \"c\" + String(i).padStart(3, \"0\"));\nconst XAU_TU = 211;\nconst KHONG_DUNG_DUOC = new Set([\"c149\", \"c150\", \"c224\", \"c225\"]);\nlet soLan = 0;\nfunction laXau(c) {\n  soLan++;\n  if (KHONG_DUNG_DUOC.has(c)) return \"bỏ qua\";\n  return Number(c.slice(1)) >= XAU_TU;\n}\n\nfunction bisect(ls, laXau) {\n  for (const c of ls) if (laXau(c) === true) return c;\n  return null;\n}\n\nconsole.log(\"Commit gây lỗi: \" + bisect(ls, laXau));\nconsole.log(\"Số lần kiểm: \" + soLan);",
        "solution": "const ls = Array.from({ length: 300 }, (_, i) => \"c\" + String(i).padStart(3, \"0\"));\nconst XAU_TU = 211;\nconst KHONG_DUNG_DUOC = new Set([\"c149\", \"c150\", \"c224\", \"c225\"]);\nlet soLan = 0;\nfunction laXau(c) {\n  soLan++;\n  if (KHONG_DUNG_DUOC.has(c)) return \"bỏ qua\";\n  return Number(c.slice(1)) >= XAU_TU;\n}\n\nfunction bisect(ls, laXau) {\n  let tot = 0, xau = ls.length - 1;          // ls[tot] chắc chắn tốt, ls[xau] chắc chắn xấu\n  while (xau - tot > 1) {\n    let giua = Math.floor((tot + xau) / 2);\n    let kq = laXau(ls[giua]);\n    // không dựng được: thử commit liền sau, miễn còn nằm trước xau\n    while (kq === \"bỏ qua\" && giua + 1 < xau) kq = laXau(ls[++giua]);\n    // hết commit kiểm được: báo cả nhóm nghi ngờ thay vì đoán, như git\n    if (kq === \"bỏ qua\") return \"một trong \" + ls.slice(tot + 1, xau + 1).join(\", \");\n    if (kq === true) xau = giua;\n    else tot = giua;\n  }\n  return ls[xau];\n}\n\nconsole.log(\"Commit gây lỗi: \" + bisect(ls, laXau));\nconsole.log(\"Số lần kiểm: \" + soLan);",
        "hints": [
          "Giữ hai chỉ số tot và xau. Kiểm commit giữa: xấu thì xau = giua, tốt thì tot = giua; dừng khi xau - tot = 1.",
          "\"bỏ qua\" là một chuỗi khác rỗng, nên if (kq) coi nó là xấu. So sánh kq === true, và khi gặp \"bỏ qua\" thì kiểm commit liền sau trước khi quyết định."
        ],
        "expectedOutput": "Commit gây lỗi: c211\nSố lần kiểm: 11",
        "explanation": "Mã khởi đầu tìm đúng c211 nhưng tốn 212 lần kiểm. Chia đôi chỉ cần 11, trong đó 3 lần rơi vào commit không dựng được. Dữ liệu cố ý đặt commit hỏng ngay trên đường chia đôi để bắt hai cách xử lý sai: coi \"bỏ qua\" là xấu thì bước đầu tiên đã kết luận c149 gây lỗi; coi nó là tốt thì c224 đẩy mốc tốt lên quá commit gây lỗi thật và kết quả là c226. Git thật không có luật \"commit liền sau\": nó chọn một commit khác trong khoảng còn nghi ngờ theo cách giả ngẫu nhiên, có khi ngay cạnh chỗ vừa bỏ qua (trong lần chạy ở trên, bỏ 128 thì sang 129), có khi cách xa (rồi sang 80). Bài tập dùng commit liền sau để kết quả tất định."
      },
      {
        "type": "closing",
        "lines": [
          "Không cần hiểu mã để tìm ra commit gây lỗi; cần hiểu mã để hiểu commit đó.",
          "Bài sau gỡ lỗi ở nơi không đặt được điểm dừng: production."
        ]
      }
    ]
  },
  {
    "id": 1943,
    "slug": "go-loi-bang-log-va-ma-yeu-cau",
    "title": "Gỡ lỗi, Bài 4: Gỡ lỗi trên production bằng log và mã yêu cầu",
    "subtitle": "Không đặt được điểm dừng trên máy chủ thật - nên log phải kể được câu chuyện thay bạn.",
    "duration": "12 phút",
    "difficulty": "Trung bình",
    "emoji": "🧵",
    "track": "professional",
    "whyItMatters": "Trên production bạn không đặt được điểm dừng, không chạy lại được với dữ liệu của người dùng, và lỗi thường chỉ xảy ra một lần. Thứ duy nhất còn lại là những gì hệ thống đã ghi lại. Log có cấu trúc kèm một mã yêu cầu xuyên suốt biến hàng triệu dòng rời rạc thành câu chuyện của đúng một yêu cầu bị lỗi.",
    "openingQuestion": "Một yêu cầu thanh toán lỗi đi qua ba dịch vụ, mỗi dịch vụ ghi log riêng. Làm sao ghép log của đúng yêu cầu đó?",
    "openingOptions": [
      "Lọc log của cả ba dịch vụ theo đúng khoảng thời gian người dùng báo lỗi",
      "Tìm theo tên người dùng trong log của từng dịch vụ, rồi ghép lại",
      "Chuyển tiếp một mã yêu cầu qua mọi dịch vụ, và ghi nó ở mọi dòng log",
      "Gộp ba dịch vụ làm một để chỉ còn đúng một nguồn log duy nhất"
    ],
    "correctOption": 2,
    "explanation": "Lọc theo thời gian cho bạn log của hàng trăm yêu cầu xen kẽ nhau trong cùng giây. Mã yêu cầu (request id hay correlation id; trong hệ tracing, vai trò này do trace id đảm nhận) được sinh ở cửa ngoài, gửi kèm trong phần đầu của mọi lời gọi giữa các dịch vụ, và ghi ở mọi dòng log. Lọc theo nó là thấy đúng câu chuyện của một yêu cầu, theo thứ tự, qua cả ba dịch vụ. Tên người dùng không có trên mọi dòng và một người dùng có nhiều yêu cầu.",
    "diagram": [
      {
        "label": "Cửa ngoài sinh mã yêu cầu và gửi kèm phần đầu",
        "arrow": true
      },
      {
        "label": "Mọi dịch vụ chuyển tiếp mã đó khi gọi dịch vụ khác",
        "arrow": true
      },
      {
        "label": "Mọi dòng log là JSON có mã yêu cầu",
        "arrow": true
      },
      {
        "label": "Lọc theo mã: câu chuyện của đúng một yêu cầu"
      }
    ],
    "realWorldExample": {
      "company": "Hệ thống đặt vé (tình huống minh hoạ)",
      "description": "Khách báo bị trừ tiền nhưng không nhận vé. Trang lỗi trả cho khách một mã tham chiếu - chính là mã yêu cầu. Nhân viên hỗ trợ dán mã đó vào công cụ log và thấy ngay: dịch vụ thanh toán thành công, dịch vụ xuất vé hết thời gian chờ khi gọi nhà cung cấp, và bước hoàn tiền chưa từng được gọi. Mười phút thay vì một buổi chiều."
    },
    "quiz": [
      {
        "question": "Log trong cùng một giây, lẫn ba dịch vụ:\n```\n{\"muc\":\"info\",\"dich_vu\":\"cong\",\"ma_yc\":\"a1\",\"su_kien\":\"nhan_yeu_cau\"}\n{\"muc\":\"info\",\"dich_vu\":\"cong\",\"ma_yc\":\"b2\",\"su_kien\":\"nhan_yeu_cau\"}\n{\"muc\":\"warn\",\"dich_vu\":\"thanh-toan\",\"ma_yc\":\"a1\",\"su_kien\":\"thu_lai\",\"lan_thu\":2}\n{\"muc\":\"info\",\"dich_vu\":\"thanh-toan\",\"ma_yc\":\"b2\",\"su_kien\":\"tru_tien_ok\"}\n{\"muc\":\"info\",\"dich_vu\":\"thanh-toan\",\"ma_yc\":\"a1\",\"su_kien\":\"tru_tien_ok\"}\n{\"muc\":\"error\",\"dich_vu\":\"xuat-ve\",\"ma_yc\":\"b2\",\"su_kien\":\"het_gio\",\"cho_ms\":5000}\n```\nKhách có mã tham chiếu b2 báo bị trừ tiền mà không nhận được vé. Chuyện gì đã xảy ra với b2?",
        "options": [
          "Thanh toán phải thử lại lần 2, trừ tiền xong thì xuất vé hết giờ",
          "Trừ tiền được ngay lần đầu, rồi xuất vé hết giờ sau 5000 ms chờ",
          "Xuất vé hết giờ vì thanh toán chậm do phải thử lại tới lần thứ hai",
          "Yêu cầu chưa tới được dịch vụ xuất vé; dòng error kia là của yêu cầu a1"
        ],
        "correct": 1,
        "explanation": "Lọc theo ma_yc = b2 còn ba dòng: cổng nhận yêu cầu, thanh toán trừ tiền ngay, xuất vé hết giờ sau 5000 ms. Dòng thu_lai thuộc a1 - đọc theo thứ tự dòng thì nó lẫn vào câu chuyện của b2, và dòng error đứng sát dòng tru_tien_ok của a1 nên dễ bị gán nhầm. Hai yêu cầu chạy cùng giây không có nghĩa là một cái làm chậm cái kia. Câu hỏi tiếp theo: vì sao sau lỗi xuất vé không có dòng nào về hoàn tiền."
      },
      {
        "question": "Mức log (debug, info, warn, error) nên được dùng thế nào?",
        "options": [
          "Ghi mọi thứ ở mức error để chắc chắn không bỏ sót gì quan trọng, rồi lọc bớt khi đọc",
          "Chỉ dùng hai mức info và error, vì warn và debug chỉ làm log dài thêm mà không ai đọc",
          "Mức thể hiện độ quan trọng của đoạn mã đang chạy, không phải mức nghiêm trọng của sự kiện",
          "error cho việc cần người xử lý; warn cho bất thường tự phục hồi; info cho sự kiện nghiệp vụ"
        ],
        "correct": 3,
        "explanation": "Nếu mọi thứ đều là error thì không ai phân biệt được lỗi thật, và cảnh báo theo mức error trở nên vô dụng. Một lần thử lại thành công là warn; một đơn hàng được tạo là info; chi tiết từng bước là debug, thường tắt trên production và bật tạm khi cần."
      },
      {
        "question": "Thứ gì không được ghi vào log?",
        "options": [
          "Mã yêu cầu, đường dẫn API vừa được gọi và phương thức HTTP đã dùng",
          "Thời gian xử lý của mỗi yêu cầu, tính bằng mili giây từ lúc nhận",
          "Mật khẩu, mã thông báo, số thẻ và dữ liệu cá nhân không cần thiết",
          "Mã trạng thái HTTP mà dịch vụ trả về cho người gọi ở cuối yêu cầu"
        ],
        "correct": 2,
        "explanation": "Log được giữ lâu, được nhiều người đọc, và thường được gửi sang dịch vụ bên ngoài. Ghi nguyên thân yêu cầu đăng nhập là ghi mật khẩu. Che hoặc bỏ các trường nhạy cảm ngay ở bộ ghi log, trước khi chúng rời khỏi tiến trình (bài thu thập dữ liệu ở chặng triển khai)."
      },
      {
        "question": "Lỗi xảy ra một lần trên production, log hiện có không đủ để hiểu. Bước hợp lý?",
        "options": [
          "Thêm log ở những điểm quyết định còn thiếu, triển khai, và chờ lần sau",
          "Bật mức debug cho toàn bộ hệ thống vĩnh viễn để không bao giờ thiếu log",
          "Chép toàn bộ cơ sở dữ liệu production về máy cá nhân để chạy thử",
          "Kết luận lỗi không tái hiện được và đóng báo cáo lỗi lại"
        ],
        "correct": 0,
        "explanation": "Gỡ lỗi production thường là một vòng lặp: log hiện có loại được một số giả thuyết, bạn thêm log để phân biệt các giả thuyết còn lại, và lần xảy ra tiếp theo cho câu trả lời. Debug toàn hệ thống tốn rất nhiều và làm chìm tín hiệu; chép dữ liệu thật về máy cá nhân là vấn đề quyền riêng tư."
      },
      {
        "question": "Vì sao trả mã yêu cầu cho người dùng trên trang lỗi là một thói quen tốt?",
        "options": [
          "Vì người dùng tự dùng mã đó để tra cứu và sửa lỗi, không cần bộ phận hỗ trợ",
          "Vì mã đó giúp trình duyệt tự động gửi lại đúng yêu cầu khi có mạng",
          "Vì báo lỗi của người dùng nối thẳng được tới log của đúng yêu cầu đó",
          "Vì pháp luật bắt buộc mọi trang lỗi phải hiện một mã tham chiếu"
        ],
        "correct": 2,
        "explanation": "\"Thanh toán lúc chiều bị lỗi\" gần như không tìm được trong log; \"mã tham chiếu 7f3a-91c2\" thì tìm được trong một giây. Mã yêu cầu không tiết lộ gì về hệ thống, nên hiện cho người dùng là an toàn."
      }
    ],
    "keyTakeaways": [
      "Production không có điểm dừng: log phải kể được câu chuyện.",
      "Log có cấu trúc để lọc theo trường thay vì dò chuỗi.",
      "Mã yêu cầu xuyên suốt mọi dịch vụ và mọi dòng log.",
      "Mức log có nghĩa: error là cần người xử lý.",
      "Không ghi bí mật và dữ liệu cá nhân; hiện mã yêu cầu cho người dùng."
    ],
    "practicePrompt": {
      "question": "Log của một yêu cầu lỗi chỉ có \"Error: timeout\" mà không biết gọi tới đâu. Thêm gì vào dòng log đó có ích nhất?",
      "options": [
        "Tên dịch vụ đích, thời gian đã chờ, số lần thử và mã yêu cầu",
        "Toàn bộ thân yêu cầu và phản hồi, gồm cả dữ liệu của người dùng",
        "Stack trace đầy đủ của mọi luồng đang chạy lúc xảy ra lỗi",
        "Một câu mô tả chi tiết bằng lời về những gì có thể đã xảy ra"
      ],
      "correct": 0,
      "explanation": "Ba câu hỏi đầu tiên với một lỗi hết thời gian chờ là: chờ ai, chờ bao lâu, đã thử mấy lần. Kèm mã yêu cầu để nối với phần còn lại của câu chuyện. Toàn bộ thân yêu cầu có thể chứa dữ liệu nhạy cảm và thường không trả lời được câu hỏi nào trong ba câu trên."
    },
    "summary": {
      "keyIdea": "Trên production, thứ bạn không ghi lại thì bạn không bao giờ biết.",
      "formula": "Log gỡ lỗi được = JSON + mã yêu cầu xuyên suốt + mức có nghĩa + không dữ liệu nhạy cảm.",
      "commonMistake": "Ghi log bằng câu văn tự do, không có mã yêu cầu, và ghi mọi thứ ở mức error.",
      "action": "Chọn một yêu cầu bất kỳ trên hệ thống của bạn và thử dựng lại câu chuyện của nó chỉ từ log."
    },
    "application": {
      "title": "Làm ngay hôm nay",
      "message": "Gọi một đường dẫn API của bạn, lấy mã yêu cầu (hoặc thêm cơ chế sinh nó nếu chưa có), rồi tìm trong log mọi dòng của đúng yêu cầu đó. Nếu không tìm được qua mọi dịch vụ nó đi qua, đó là việc cần làm đầu tiên.",
      "secondary": "Bài sau: những lỗi khó nhất - tranh chấp và lỗi chỉ xảy ra đôi khi."
    },
    "sections": [
      {
        "type": "lead",
        "text": "Trên máy mình, bạn có điểm dừng và có thể chạy lại bao nhiêu lần tuỳ ý. Trên production, bạn chỉ có những gì hệ thống đã ghi lại lúc lỗi xảy ra - nằm lẫn trong hàng triệu dòng của mọi người dùng khác.\n**Cái khó không phải thiếu log mà là ghép log.** Một yêu cầu đặt vé đi qua cổng, dịch vụ thanh toán, dịch vụ xuất vé; mỗi nơi ghi log riêng, và trong cùng một giây hàng trăm yêu cầu khác cũng đang ghi. Lọc theo thời gian ra một mớ dòng xen kẽ. Lọc theo tên người dùng thường hỏng ở các dịch vụ phía sau, vì không phải dịch vụ nào cũng ghi người dùng trên mọi dòng, và một người dùng có nhiều yêu cầu cùng lúc.\n**Mã yêu cầu (request id, hay correlation id) giải bài này bằng một quy ước ba vế.** Cửa ngoài - nơi yêu cầu chạm vào hệ thống đầu tiên - sinh một mã duy nhất, đúng một lần. Mỗi lời gọi sang dịch vụ khác mang mã đó trong header (thường là x-request-id), và bên nhận dùng lại chứ không sinh mã mới. Mọi dòng log đều ghi mã ấy. Đủ ba vế thì lọc theo một mã ra đúng đường đi của một yêu cầu, qua mọi dịch vụ. Thiếu một vế ở một dịch vụ là câu chuyện đứt tại đó. Các hệ thống tracing như OpenTelemetry làm đúng việc này với header chuẩn traceparent, thêm cả thời gian từng chặng."
      },
      {
        "type": "code",
        "language": "javascript",
        "caption": "Hai dịch vụ, ba dòng log, cùng một ma_yc. Mã chỉ sinh ở cửa ngoài; dịch vụ sau đọc lại từ header, nên dòng nào cũng lọc được theo nó. Trong Express, ba dòng đầu của congDatVe là một middleware: req.get(\"x-request-id\") ?? crypto.randomUUID(), rồi req.log = logger.child({ ma_yc }). Bộ ghi log thật (pino, winston) thêm thời gian vào mỗi dòng; bản này bỏ đi để đầu ra cố định.",
        "code": "// Bộ ghi log tối giản: mỗi lần ghi in đúng MỘT dòng JSON (JSON Lines).\n// child() trả về logger mới mang sẵn các trường chung - đây là chỗ ma_yc \"dính\" vào mọi dòng.\nfunction taoLogger(chung) {\n  const ghi = (muc) => (truong) => console.log(JSON.stringify({ muc, ...chung, ...truong }));\n  return { info: ghi(\"info\"), warn: ghi(\"warn\"), error: ghi(\"error\"),\n           child: (them) => taoLogger({ ...chung, ...them }) };\n}\n\n// Dịch vụ thứ hai KHÔNG sinh mã mới: nó đọc lại mã người gọi gửi sang.\nfunction xuatVe(req) {\n  req.log = taoLogger({ dich_vu: \"xuat-ve\" }).child({ ma_yc: req.headers[\"x-request-id\"] });\n  req.log.warn({ su_kien: \"goi_nha_cung_cap_het_gio\", dich: \"nha-cung-cap-ve\", cho_ms: 5000, lan_thu: 2 });\n  return { status: 504 };\n}\n\n// Cửa ngoài: dùng mã nếu yêu cầu đã mang sẵn, chưa có thì sinh MỘT lần, ở đây.\nfunction congDatVe(req) {\n  const maYc = req.headers[\"x-request-id\"] ?? crypto.randomUUID();\n  req.log = taoLogger({ dich_vu: \"cong\" }).child({ ma_yc: maYc });\n  req.log.info({ su_kien: \"nhan_yeu_cau\", duong_dan: req.path });\n  const kq = xuatVe({ headers: { \"x-request-id\": maYc } }); // chuyển tiếp mã qua header\n  req.log.error({ su_kien: \"tra_loi_loi\", trang_thai: kq.status });\n  return { status: kq.status, headers: { \"x-request-id\": maYc } }; // mã về tới trang lỗi\n}\n\ncongDatVe({ path: \"/dat-ve\", headers: { \"x-request-id\": \"7f3a-91c2\" } });\n// → {\"muc\":\"info\",\"dich_vu\":\"cong\",\"ma_yc\":\"7f3a-91c2\",\"su_kien\":\"nhan_yeu_cau\",\"duong_dan\":\"/dat-ve\"}\n// → {\"muc\":\"warn\",\"dich_vu\":\"xuat-ve\",\"ma_yc\":\"7f3a-91c2\",\"su_kien\":\"goi_nha_cung_cap_het_gio\",\"dich\":\"nha-cung-cap-ve\",\"cho_ms\":5000,\"lan_thu\":2}\n// → {\"muc\":\"error\",\"dich_vu\":\"cong\",\"ma_yc\":\"7f3a-91c2\",\"su_kien\":\"tra_loi_loi\",\"trang_thai\":504}",
        "runnable": true
      },
      {
        "type": "paragraph",
        "text": "**Log có cấu trúc thì lọc được, câu văn thì phải dò.** \"Người dùng 42 đặt đơn 918 thất bại vì hết hàng\" dễ đọc, nhưng đếm số lần hết hàng theo sản phẩm thì cần một biểu thức chính quy cho mỗi kiểu câu - và ai sửa câu là biểu thức hỏng. Mỗi dòng là một đối tượng JSON thì công cụ log lọc, đếm, nhóm theo từng trường, kể cả ma_yc.\n**Mức log là lời hứa với người đọc.** error: cần một người xử lý. warn: bất thường hệ thống tự vượt qua, như một lần thử lại thành công. info: sự kiện nghiệp vụ - đơn được tạo, vé được xuất. debug: chi tiết từng bước, thường tắt trên production. Hệ thống ghi mọi thứ ở mức error sẽ dạy người trực quen tắt cảnh báo.\n**Ghi ở ranh giới, đủ để đọc một mình.** Nơi đáng ghi là lúc nhận yêu cầu, gọi ra ngoài, rẽ nhánh nghiệp vụ và trả kết quả. Mỗi dòng mang đủ ngữ cảnh - cái gì, giá trị nào, kết quả ra sao - và lời gọi ra ngoài kèm thời gian chờ, vì chậm cũng là lỗi. Khi log hiện có vẫn không đủ để hiểu một lỗi, đừng đoán: thêm log ở điểm rẽ nhánh còn thiếu, triển khai, và để lần lỗi sau trả lời. Gỡ lỗi production là một vòng lặp như vậy, không phải một lần nhìn. Log trả lời \"chuyện gì đã xảy ra với yêu cầu này\"; số đo (metrics) trả lời \"hệ thống có khoẻ không\" - cần cả hai.\n**Không bí mật, không dữ liệu cá nhân thừa.** Kho log sống lâu hơn dữ liệu gốc và có nhiều người đọc hơn. Mật khẩu, token, số thẻ không bao giờ được vào đó, nên che chúng ngay trong bộ ghi log thay vì tin từng lời gọi nhớ bỏ đi. Mã yêu cầu thì không tiết lộ gì, nên in được lên trang lỗi cho người dùng."
      },
      {
        "type": "exercise",
        "language": "javascript",
        "title": "Dựng lại câu chuyện của một yêu cầu lỗi",
        "task": "Log của ba dịch vụ bị trộn lẫn. Viết cauChuyen(log) tìm mọi yêu cầu có ít nhất một dòng mức error, rồi in câu chuyện của từng yêu cầu đó: các dòng của đúng mã yêu cầu ấy, sắp theo thời gian, dạng \"thời điểm dịch-vụ sự-kiện\". Mã hiện lọc theo khoảng thời gian quanh dòng lỗi, nên lẫn cả yêu cầu khác.",
        "starter": "const log = [\n  { luc: 100, dv: \"cong\", ma: \"a1\", muc: \"info\", sk: \"nhan_yeu_cau\" },\n  { luc: 101, dv: \"cong\", ma: \"b2\", muc: \"info\", sk: \"nhan_yeu_cau\" },\n  { luc: 104, dv: \"thanh-toan\", ma: \"b2\", muc: \"info\", sk: \"tru_tien_ok\" },\n  { luc: 105, dv: \"xuat-ve\", ma: \"b2\", muc: \"info\", sk: \"xuat_ve_ok\" },\n  { luc: 110, dv: \"xuat-ve\", ma: \"a1\", muc: \"warn\", sk: \"goi_nha_cung_cap_het_gio\" },\n  { luc: 102, dv: \"cong\", ma: \"c3\", muc: \"info\", sk: \"nhan_yeu_cau\" },\n  { luc: 116, dv: \"xuat-ve\", ma: \"a1\", muc: \"error\", sk: \"xuat_ve_that_bai\" },\n  { luc: 103, dv: \"thanh-toan\", ma: \"a1\", muc: \"info\", sk: \"tru_tien_ok\" },\n  { luc: 117, dv: \"cong\", ma: \"a1\", muc: \"error\", sk: \"tra_loi_500\" },\n];\n\nfunction cauChuyen(log) {\n  const loi = log.filter((d) => d.muc === \"error\");\n  return loi.map((l) => ({ ma: l.ma, dong: log.filter((d) => Math.abs(d.luc - l.luc) <= 15) }));\n}\n\nfor (const c of cauChuyen(log)) {\n  console.log(\"Yêu cầu \" + c.ma + \":\");\n  for (const d of c.dong) console.log(\"  \" + d.luc + \" \" + d.dv + \" \" + d.sk);\n}",
        "solution": "const log = [\n  { luc: 100, dv: \"cong\", ma: \"a1\", muc: \"info\", sk: \"nhan_yeu_cau\" },\n  { luc: 101, dv: \"cong\", ma: \"b2\", muc: \"info\", sk: \"nhan_yeu_cau\" },\n  { luc: 104, dv: \"thanh-toan\", ma: \"b2\", muc: \"info\", sk: \"tru_tien_ok\" },\n  { luc: 105, dv: \"xuat-ve\", ma: \"b2\", muc: \"info\", sk: \"xuat_ve_ok\" },\n  { luc: 110, dv: \"xuat-ve\", ma: \"a1\", muc: \"warn\", sk: \"goi_nha_cung_cap_het_gio\" },\n  { luc: 102, dv: \"cong\", ma: \"c3\", muc: \"info\", sk: \"nhan_yeu_cau\" },\n  { luc: 116, dv: \"xuat-ve\", ma: \"a1\", muc: \"error\", sk: \"xuat_ve_that_bai\" },\n  { luc: 103, dv: \"thanh-toan\", ma: \"a1\", muc: \"info\", sk: \"tru_tien_ok\" },\n  { luc: 117, dv: \"cong\", ma: \"a1\", muc: \"error\", sk: \"tra_loi_500\" },\n];\n\nfunction cauChuyen(log) {\n  const maLoi = [...new Set(log.filter((d) => d.muc === \"error\").map((d) => d.ma))];\n  return maLoi.map((ma) => ({ ma, dong: log.filter((d) => d.ma === ma).sort((a, b) => a.luc - b.luc) }));\n}\n\nfor (const c of cauChuyen(log)) {\n  console.log(\"Yêu cầu \" + c.ma + \":\");\n  for (const d of c.dong) console.log(\"  \" + d.luc + \" \" + d.dv + \" \" + d.sk);\n}",
        "hints": [
          "Khoảng thời gian gom cả yêu cầu b2 và c3 chạy cùng lúc. Lọc theo mã yêu cầu mới tách được đúng một câu chuyện.",
          "Log từ nhiều dịch vụ không đến theo thứ tự: sắp lại theo luc."
        ],
        "expectedOutput": "Yêu cầu a1:\n  100 cong nhan_yeu_cau\n  103 thanh-toan tru_tien_ok\n  110 xuat-ve goi_nha_cung_cap_het_gio\n  116 xuat-ve xuat_ve_that_bai\n  117 cong tra_loi_500",
        "explanation": "Mã khởi đầu gom mọi dòng trong khoảng 15 đơn vị thời gian quanh từng dòng lỗi, nên b2 và c3 - chạy cùng lúc với a1 - lọt vào câu chuyện của a1, dòng 100 của chính a1 thì rơi ra ngoài, và a1 bị in hai lần vì nó có hai dòng error (xuất vé và cổng). Lời giải gom mã trùng bằng Set: một yêu cầu, một câu chuyện. Thời gian chỉ nói các dòng xảy ra gần nhau, không nói chúng thuộc cùng một yêu cầu; chỉ mã yêu cầu nói được điều đó. Vẫn phải sắp lại theo luc, vì log từ nhiều dịch vụ về tới kho không theo thứ tự xảy ra."
      },
      {
        "type": "closing",
        "lines": [
          "Log tốt nhất được viết trước khi lỗi xảy ra: ghi ở ranh giới, mang mã yêu cầu, đủ để đọc một mình.",
          "Bài sau: những lỗi mà cả log cũng khó bắt - tranh chấp."
        ]
      }
    ]
  },
  {
    "id": 1944,
    "slug": "loi-tranh-chap-va-loi-luc-co-luc-khong",
    "title": "Gỡ lỗi, Bài 5: Lỗi tranh chấp và lỗi lúc có lúc không",
    "subtitle": "Hai việc đúng, chạy xen kẽ nhau theo một thứ tự xui xẻo, ra một kết quả sai.",
    "duration": "13 phút",
    "difficulty": "Khó",
    "emoji": "🏁",
    "track": "professional",
    "whyItMatters": "Lỗi tranh chấp (race condition) là loại lỗi khó nhất: mã đọc đúng, kiểm thử xanh, máy của bạn không bao giờ gặp, và nó chỉ xuất hiện dưới tải thật - rồi biến mất khi bạn thêm log để nhìn nó. Hiểu cơ chế \"đọc - chờ - ghi\" và biết vài cách khoá nó lại là khác biệt giữa sửa được trong một giờ và đoán mò trong một tuần.",
    "openingQuestion": "Hai yêu cầu cùng lúc mua sản phẩm cuối cùng còn trong kho. Mỗi yêu cầu đọc tồn kho = 1, kiểm tra > 0, rồi ghi tồn kho = 0. Kết quả?",
    "openingOptions": [
      "Cả hai mua thành công, bán hai món trong khi kho chỉ có một",
      "Một yêu cầu thành công, yêu cầu kia báo hết hàng như mong đợi",
      "Cả hai đều thất bại vì cơ sở dữ liệu phát hiện xung đột và huỷ cả hai",
      "Tồn kho thành âm một và cơ sở dữ liệu báo lỗi ràng buộc ngay"
    ],
    "correctOption": 0,
    "explanation": "Cả hai đều đọc trước khi bên kia kịp ghi, nên cả hai thấy 1 và cả hai đi tiếp. Cả hai ghi 0, không ai thấy số âm - chỉ là hai đơn hàng cho một món, và không có con số nào để báo động, nên loại lỗi này thường chỉ lộ ra lúc đối soát kho. Cách sửa là làm cho kiểm tra và ghi thành một thao tác không chia cắt được: UPDATE ... SET ton = ton - 1 WHERE id = ? AND ton > 0, rồi kiểm số dòng bị ảnh hưởng.",
    "diagram": [
      {
        "label": "A đọc tồn kho = 1",
        "arrow": true
      },
      {
        "label": "B đọc tồn kho = 1 (A chưa kịp ghi)",
        "arrow": true
      },
      {
        "label": "A ghi 0, B ghi 0",
        "arrow": true
      },
      {
        "label": "Hai đơn hàng, một món hàng"
      }
    ],
    "realWorldExample": {
      "company": "Thẻ quà tặng Starbucks (Egor Homakov, 2015)",
      "description": "Nhà nghiên cứu bảo mật Egor Homakov công bố rằng gửi đồng thời nhiều yêu cầu chuyển số dư giữa hai thẻ quà tặng Starbucks của chính mình làm tổng số dư trên các thẻ tăng lên: các yêu cầu cùng đọc số dư cũ trước khi yêu cầu nào kịp ghi, đúng khoảng hở đọc - kiểm - ghi của bài này. Chỉ cần vài yêu cầu chen vào nhau là đủ sinh ra tiền từ không khí. Lỗi được tái hiện bằng đúng cách bài này gợi ý: bắn các yêu cầu song song vào cùng một bản ghi."
    },
    "quiz": [
      {
        "question": "Vì sao thêm log hoặc chạy trong trình gỡ lỗi đôi khi làm lỗi tranh chấp biến mất?",
        "options": [
          "Vì log tự động khoá tài nguyên dùng chung trong lúc ghi ra màn hình",
          "Vì chúng đổi thời gian chạy, nên thứ tự xui xẻo khó xảy ra hơn",
          "Vì trình gỡ lỗi buộc chương trình chạy trên một luồng",
          "Vì lỗi tranh chấp chỉ xảy ra khi chương trình được biên dịch tối ưu"
        ],
        "correct": 1,
        "explanation": "Lỗi tranh chấp phụ thuộc vào thứ tự chính xác của các bước xen kẽ. Thêm một dòng log hay một điểm dừng làm chậm một bên, đổi thứ tự đó, và lỗi \"biến mất\" - log không khoá gì, trình gỡ lỗi không đổi số luồng, chúng chỉ đổi thời gian. Đây là lý do nó được gọi là heisenbug. Bắt nó bằng cách ép thứ tự xấu xảy ra (tăng song song, chèn độ trễ ở đúng khoảng hở) chứ không phải bằng cách quan sát kỹ hơn."
      },
      {
        "question": "JavaScript chạy một luồng. Đoạn mã này in ra gì?\n```\nlet diem = 0;\nasync function cong(n) {\n  const cu = diem;\n  await null;\n  diem = cu + n;\n}\n\nawait Promise.all([cong(10), cong(10), cong(10)]);\nconsole.log(diem);\n```",
        "options": [
          "10 (cả ba lần đều đọc cu = 0 trước khi ai kịp ghi)",
          "30 (= 10 + 10 + 10, một luồng thì không có gì chen vào)",
          "20 (= 30 − 10, chỉ lần cộng cuối bị ghi đè mất)",
          "0 (console.log chạy trước khi ba lần cộng kịp ghi)"
        ],
        "correct": 0,
        "explanation": "Promise.all gọi cong ba lần liền nhau. Mỗi lần chạy tới await null thì dừng, nên cả ba đã đọc cu = 0 trước khi lần nào chạy tiếp. Sau đó ba lần lần lượt ghi 0 + 10: kết quả là 10, mất hai lần cộng chứ không phải một. Một luồng chỉ bảo đảm hai đoạn mã không chạy cùng khoảnh khắc; await là chỗ chúng chen vào nhau. console.log đứng sau await Promise.all, nên chỉ chạy khi cả ba đã ghi xong. Viết diem += n trước await - không tách đọc và ghi - thì in 30."
      },
      {
        "question": "Cách nào loại bỏ khoảng hở giữa kiểm tra và ghi trong cơ sở dữ liệu?",
        "options": [
          "Kiểm tra hai lần liên tiếp trước khi ghi để chắc chắn giá trị không đổi",
          "Thêm một độ trễ ngẫu nhiên trước khi ghi để hai yêu cầu không trùng nhau",
          "Chạy máy chủ với đúng một tiến trình để tránh xung đột",
          "Gộp điều kiện vào câu lệnh ghi, hoặc khoá dòng trong một giao dịch"
        ],
        "correct": 3,
        "explanation": "UPDATE ... WHERE ton > 0 để cơ sở dữ liệu kiểm và ghi trong một bước nguyên tử; hoặc SELECT ... FOR UPDATE trong giao dịch để khoá dòng; hoặc ràng buộc duy nhất để chặn bản trùng. Kiểm hai lần vẫn còn khoảng hở, độ trễ ngẫu nhiên chỉ làm lỗi hiếm hơn, còn một tiến trình Node vẫn xen kẽ ở mỗi await - và không mở rộng được."
      },
      {
        "question": "Làm sao tái hiện chắc chắn một lỗi tranh chấp nghi ngờ?",
        "options": [
          "Chạy ứng dụng thật nhiều lần liên tiếp trên máy cá nhân của bạn",
          "Chờ người dùng báo lại lỗi lần sau rồi xem log ngay lúc đó",
          "Chạy nhiều yêu cầu song song, và chèn độ trễ vào đúng khoảng hở nghi ngờ",
          "Đọc kỹ mã nguồn cho tới khi thấy chỗ có thể xảy ra tranh chấp"
        ],
        "correct": 2,
        "explanation": "Chạy tuần tự thì không bao giờ xen kẽ. Bắn song song tăng xác suất; chèn một độ trễ nhân tạo giữa đọc và ghi (chỉ trong kiểm thử) thì biến \"hiếm khi\" thành \"mỗi lần\". Khi đã tái hiện được mỗi lần, bạn có kiểm thử đỏ để chứng minh bản sửa."
      },
      {
        "question": "Hai người cùng mở trang sửa một bài viết, cùng bấm lưu. Người lưu sau ghi đè mất thay đổi của người trước. Cách xử lý phổ biến?",
        "options": [
          "Không cần gì thêm, vì cơ sở dữ liệu đã xử lý từng câu UPDATE một",
          "Tự động gộp nội dung của hai người lại bằng cách nối văn bản",
          "Luôn giữ bản của người lưu trước và bỏ qua bản của người lưu sau",
          "Lưu kèm số phiên bản đã đọc; phiên bản đã đổi thì từ chối và báo người dùng"
        ],
        "correct": 3,
        "explanation": "Khoá lạc quan (optimistic locking): UPDATE bai_viet SET ..., phien_ban = phien_ban + 1 WHERE id = ? AND phien_ban = ?. Không dòng nào được cập nhật nghĩa là người khác đã lưu trước; báo cho người dùng xem lại thay vì âm thầm ghi đè. Cơ sở dữ liệu chạy hai câu UPDATE lần lượt cũng không cứu được: câu thứ hai vẫn ghi đè hợp lệ lên câu thứ nhất, vì nội dung nó mang được soạn từ bản đã cũ. Giữ bản lưu trước hay nối văn bản thì vẫn làm mất hoặc làm hỏng thay đổi của một người mà không ai được báo."
      }
    ],
    "keyTakeaways": [
      "Tranh chấp = khoảng hở giữa đọc và ghi, cộng một thứ tự xen kẽ xui xẻo.",
      "JavaScript một luồng vẫn xen kẽ ở mỗi await.",
      "Sửa bằng thao tác nguyên tử: câu lệnh ghi có điều kiện, khoá dòng, ràng buộc duy nhất.",
      "Tái hiện bằng chạy song song và chèn độ trễ vào khoảng hở.",
      "Khoá lạc quan bằng số phiên bản cho việc sửa đồng thời."
    ],
    "practicePrompt": {
      "question": "Điểm thưởng của người dùng thỉnh thoảng bị cộng thiếu khi họ hoàn thành hai bài học gần như cùng lúc. Mã: đọc điểm, cộng 10, ghi lại. Sửa gốc rễ là gì?",
      "options": [
        "Thêm độ trễ 100ms trước khi ghi để hai lần cộng không bao giờ trùng nhau",
        "Cộng trong một câu lệnh: UPDATE ... SET diem = diem + 10",
        "Đọc điểm hai lần và chỉ ghi khi hai lần đọc cho cùng một giá trị",
        "Chặn hoàn thành bài học thứ hai trong vòng một phút"
      ],
      "correct": 1,
      "explanation": "Đọc - cộng - ghi ở tầng ứng dụng có khoảng hở; hai lần cộng đọc cùng giá trị cũ và một lần bị mất. diem = diem + 10 trong câu UPDATE để cơ sở dữ liệu làm việc đó nguyên tử - giống bài tập đầu tiên của chặng cơ sở dữ liệu."
    },
    "summary": {
      "keyIdea": "Lỗi tranh chấp sống ở khoảng hở giữa đọc và ghi; sửa là đóng khoảng hở, không phải thu hẹp nó.",
      "formula": "Tìm khoảng hở → ép nó xảy ra bằng song song và độ trễ → đóng nó bằng một thao tác nguyên tử.",
      "commonMistake": "\"Sửa\" bằng độ trễ hoặc kiểm tra hai lần, làm lỗi hiếm hơn mà không biến mất.",
      "action": "Tìm trong mã của bạn mọi chỗ đọc một giá trị, await, rồi ghi lại giá trị đã tính từ nó."
    },
    "application": {
      "title": "Làm ngay hôm nay",
      "message": "Chọn một đường dẫn API có đọc rồi ghi (đặt hàng, cộng điểm, đổi trạng thái) và viết một kiểm thử gọi nó 50 lần song song. So kết quả cuối với kết quả mong đợi. Nếu lệch, bạn vừa tìm được một lỗi tranh chấp trước người dùng.",
      "secondary": "Bài cuối: sau khi sửa xong - phân tích sau sự cố (postmortem) và khoá lỗi bằng kiểm thử hồi quy."
    },
    "sections": [
      {
        "type": "lead",
        "text": "Có những lỗi mà mọi dòng mã đều đúng. Chúng chỉ sai khi hai việc chạy xen kẽ nhau theo một thứ tự cụ thể - thứ tự mà máy của bạn gần như không bao giờ tạo ra, còn production dưới tải thật thì tạo ra mỗi ngày.\nBài này trả lời: khoảng hở nằm ở đâu, vì sao càng nhìn kỹ nó càng trốn, và đóng nó bằng gì?"
      },
      {
        "type": "paragraph",
        "text": "**Lỗi tranh chấp (race condition) sống trong khoảng hở giữa đọc và ghi.** Mẫu nguy hiểm nhất là đọc - sửa - ghi (read-modify-write): đọc tồn kho, tính giá trị mới ở ứng dụng, ghi lại. Nếu yêu cầu B đọc sau khi A đọc nhưng trước khi A ghi, cả hai tính từ cùng một giá trị cũ. Kho còn 1: A và B cùng thấy 1, cùng ghi 0 - hai đơn cho một món, mà con số tồn kho trông vẫn hợp lệ. Biến thể kiểm-rồi-làm (check-then-act) khác ở bước ghi: nếu sau khi kiểm thấy còn hàng, mỗi bên chạy UPDATE kho SET ton = ton - 1 không kèm điều kiện, cả hai lần trừ đều được áp và tồn kho thành -1. Chỉ một thứ tự xen kẽ (interleaving) cụ thể làm nó sai, nên kiểm từng yêu cầu một thì không bao giờ thấy.\n**JavaScript một luồng vẫn xen kẽ.** Một luồng nghĩa là hai đoạn mã không chạy trong cùng một khoảnh khắc, không có nghĩa là chúng không chen vào nhau. Mỗi await trả quyền cho vòng lặp sự kiện, và một yêu cầu khác có thể chạy trọn bước đọc của nó trong đúng khoảng đó. Có nhiều tiến trình máy chủ cùng nói chuyện với một cơ sở dữ liệu thì khoảng hở còn nằm cả giữa các tiến trình.\n**Vì sao nhìn kỹ hơn làm lỗi biến mất.** Lỗi chỉ xảy ra khi bước đọc của B rơi đúng vào khoảng hở của A. Thêm một dòng log, một lệnh sleep hay một điểm dừng (breakpoint) làm thay đổi thời gian chạy của một bên, và thứ tự xui xẻo thôi xảy ra - nên loại lỗi này có biệt danh heisenbug. Cùng lý do, \"sửa\" bằng độ trễ hay bằng cách kiểm tra hai lần chỉ dời hoặc thu hẹp khoảng hở: lỗi hiếm hơn, không hết. Muốn tái hiện thì làm ngược lại: bắn nhiều yêu cầu song song vào cùng một bản ghi, và trong kiểm thử, chèn độ trễ nhân tạo vào chính khoảng hở để thứ tự xấu xảy ra mỗi lần.\n**Đóng khoảng hở thay vì thu hẹp nó.** Có hai cách gốc. Thao tác nguyên tử (atomic): gộp kiểm và ghi thành một bước không gì chen vào được - câu UPDATE có điều kiện, hay ràng buộc duy nhất (unique constraint) để cơ sở dữ liệu tự từ chối bản ghi trùng. Khoá (lock): bắt các bên xếp hàng, mỗi bên chạy trọn đọc - ghi rồi bên sau mới bắt đầu - SELECT ... FOR UPDATE trong giao dịch, hay một mutex trong tiến trình. Mutex trong bộ nhớ chỉ có tác dụng trong một tiến trình; chạy nhiều máy chủ thì khoá phải nằm ở cơ sở dữ liệu."
      },
      {
        "type": "code",
        "language": "sql",
        "caption": "Bốn cách đóng khoảng hở, viết cho Postgres. Ba cách đầu đóng nó ở ba chỗ khác nhau: trong một câu lệnh, bằng hàng đợi khoá, hay bằng ràng buộc mà cơ sở dữ liệu tự kiểm lúc ghi. Cách thứ tư - khoá lạc quan (optimistic locking) - không khoá gì lúc đọc mà phát hiện xung đột lúc ghi, hợp với việc người dùng mở trang sửa hàng phút liền.",
        "code": "-- 1. Câu lệnh ghi có điều kiện: kiểm và trừ trong một bước\nUPDATE kho SET ton = ton - 1 WHERE san_pham_id = 42 AND ton > 0;\n-- psql in UPDATE 1 (mua được) hoặc UPDATE 0 (hết hàng): ứng dụng đọc số dòng bị ảnh hưởng\n\n-- 2. Khoá dòng trong giao dịch, khi phải đọc rồi tính phức tạp ở ứng dụng\nBEGIN;\nSELECT ton FROM kho WHERE san_pham_id = 42 FOR UPDATE;  -- giao dịch khác muốn khoá hay sửa dòng này phải chờ tới COMMIT\n-- ứng dụng kiểm ton > 0 ở đây; hết hàng thì ROLLBACK\nUPDATE kho SET ton = ton - 1 WHERE san_pham_id = 42;\nCOMMIT;\n\n-- 3. Ràng buộc duy nhất: mỗi mã giảm giá chỉ được dùng một lần\nALTER TABLE luot_dung_ma ADD CONSTRAINT mot_lan_moi_ma UNIQUE (ma_giam_gia);\n-- hai yêu cầu chèn cùng một mã cùng lúc: lần thứ hai bị từ chối với lỗi vi phạm ràng buộc\n\n-- 4. Khoá lạc quan bằng số phiên bản, cho việc sửa của con người\nUPDATE bai_viet SET noi_dung = ?, phien_ban = phien_ban + 1\nWHERE id = ? AND phien_ban = ?;  -- 0 dòng: đã có người lưu trước, báo người dùng xem lại"
      },
      {
        "type": "exercise",
        "language": "javascript",
        "title": "Tranh chấp giữa hai await, và cách khoá nó",
        "task": "Kho còn 3 món, năm người bấm mua cùng lúc (Promise.all). mua() đọc tồn kho, chờ một chuyến tới cơ sở dữ liệu, rồi ghi - nên cả năm cùng đọc thấy 3 và cả năm mua được. Viết muaAnToan(ai) để bán đúng 3 món và hai người cuối nhận \"hết hàng\". Không sửa khuHoi, doc, ghi, mua; không dùng setTimeout hay độ trễ - bài vừa giải thích vì sao độ trễ chỉ làm lỗi hiếm hơn. Có hai cách đúng: một khoá để các lượt mua chạy lần lượt, hoặc một bước kiểm-và-trừ không có await nào ở giữa.",
        "starter": "let ton = 3;\nconst khuHoi = async () => { await null; await null; };  // một chuyến khứ hồi tới cơ sở dữ liệu\nconst doc = async () => { await khuHoi(); return ton; };\nconst ghi = async (v) => { await khuHoi(); ton = v; };\n\nasync function mua(ai) {\n  const hienTai = await doc();\n  if (hienTai <= 0) return ai + \": hết hàng\";\n  await ghi(hienTai - 1);  // khoảng hở: lúc ghi, hienTai có thể đã cũ\n  return ai + \": mua được\";\n}\nconst muaAnToan = mua;  // chưa an toàn: năm lượt mua chạy xen kẽ\n\nconst kq = await Promise.all([\"An\", \"Bình\", \"Chi\", \"Dũng\", \"Em\"].map(muaAnToan));\nkq.forEach((d) => console.log(d));\nconsole.log(\"Bán ra: \" + kq.filter((d) => d.endsWith(\"mua được\")).length + \", tồn còn: \" + ton);",
        "solution": "let ton = 3;\nconst khuHoi = async () => { await null; await null; };  // một chuyến khứ hồi tới cơ sở dữ liệu\nconst doc = async () => { await khuHoi(); return ton; };\nconst ghi = async (v) => { await khuHoi(); ton = v; };\n\nasync function mua(ai) {\n  const hienTai = await doc();\n  if (hienTai <= 0) return ai + \": hết hàng\";\n  await ghi(hienTai - 1);  // khoảng hở: lúc ghi, hienTai có thể đã cũ\n  return ai + \": mua được\";\n}\n\nlet khoa = Promise.resolve();  // lượt mua sau cùng đang giữ khoá\nfunction muaAnToan(ai) {\n  const luot = khoa.then(() => mua(ai));  // chỉ bắt đầu khi lượt trước đã đọc và ghi xong\n  khoa = luot.catch(() => {});  // một lượt lỗi không được làm kẹt cả hàng đợi\n  return luot;\n}\n\nconst kq = await Promise.all([\"An\", \"Bình\", \"Chi\", \"Dũng\", \"Em\"].map(muaAnToan));\nkq.forEach((d) => console.log(d));\nconsole.log(\"Bán ra: \" + kq.filter((d) => d.endsWith(\"mua được\")).length + \", tồn còn: \" + ton);",
        "hints": [
          "Với Promise.all, cả năm lượt đều chạy tới await doc() trước khi lượt nào kịp ghi: cả năm cùng thấy 3. Đọc lại lần nữa trước khi ghi cũng vậy - cả năm cùng thấy 3 hai lần.",
          "Khoá đơn giản nhất là một chuỗi promise: giữ một biến khoa, cho mỗi lượt mới chạy trong khoa.then(...), rồi gán khoa bằng chính lượt đó để lượt sau xếp hàng phía sau."
        ],
        "expectedOutput": "An: mua được\nBình: mua được\nChi: mua được\nDũng: hết hàng\nEm: hết hàng\nBán ra: 3, tồn còn: 0",
        "explanation": "Mã khởi đầu bán 5 món từ kho 3 vì cả năm lượt đọc trong cùng một khoảng hở: mỗi await trong doc trả quyền cho lượt kế tiếp trước khi lượt nào ghi, nên cả năm ghi 3 - 1 = 2. Lời giải xếp các lượt vào một chuỗi promise - một mutex tự viết: lượt sau chỉ bắt đầu khi lượt trước đã đọc và ghi xong, nên lượt thứ tư đọc thấy 0. Cách còn lại, kiểm ton > 0 và trừ liền nhau không await xen giữa, là bản thu nhỏ của UPDATE ... WHERE ton > 0. Khoá này chỉ sống trong một tiến trình: chạy hai máy chủ thì mỗi bên có khoá riêng và khoảng hở quay lại, vì vậy khoá thật cho dữ liệu dùng chung nằm ở cơ sở dữ liệu."
      },
      {
        "type": "closing",
        "lines": [
          "Không bắt được tranh chấp bằng cách nhìn kỹ hơn; phải ép nó xảy ra, rồi đóng khoảng hở.",
          "Bài cuối: sau khi lỗi đã được sửa, làm gì để nó không quay lại."
        ]
      }
    ]
  },
  {
    "id": 1945,
    "slug": "viet-lai-su-co-va-kiem-thu-hoi-quy",
    "title": "Gỡ lỗi, Bài 6: Phân tích sau sự cố và kiểm thử hồi quy",
    "subtitle": "Một lỗi đã sửa mà không để lại kiểm thử là một lỗi đã hẹn ngày quay lại.",
    "duration": "11 phút",
    "difficulty": "Trung bình",
    "emoji": "📝",
    "track": "professional",
    "whyItMatters": "Lỗi đã sửa có thói quen quay lại: một lần dọn mã, một lần gộp nhánh, một người mới không biết vì sao dòng kia được viết như vậy. Kiểm thử hồi quy nhớ thay cả đội mà không cần ai đọc lại: chú thích hay postmortem chỉ nhắc được người chịu mở chúng ra. Còn sự cố lớn hiếm khi chỉ do một dòng mã - lỗi phải đi qua review, CI, cảnh báo và đường quay lại mới tới được người dùng, và phân tích đúng cách chỉ ra lớp nào đã để lọt.",
    "openingQuestion": "Bản phân tích sau sự cố (postmortem) kết luận: \"Nguyên nhân: lập trình viên X triển khai mã lỗi\". Vấn đề của kết luận này là gì?",
    "openingOptions": [
      "Nó dừng ở một người, không hỏi vì sao các lớp bảo vệ để lỗi lọt qua",
      "Nó không ghi rõ thời gian chính xác tới từng giây lúc mã lỗi được triển khai",
      "Nó nên ghi tên cả người duyệt mã chứ không chỉ người viết",
      "Nó quá ngắn so với độ dài thường thấy của một bản postmortem"
    ],
    "correctOption": 0,
    "explanation": "Ai cũng sẽ có lúc viết mã lỗi; câu hỏi đáng giá là vì sao lỗi đó đi được tới người dùng. Kiểm thử nào đáng lẽ bắt được nó? Vì sao canary không phát hiện? Vì sao quay lại mất 40 phút? Mỗi câu trả lời là một thay đổi hệ thống, có tác dụng với mọi người. Đổ lỗi cho cá nhân thì chỉ dạy mọi người giấu lỗi lần sau - và mất luôn thông tin cần để sửa.",
    "diagram": [
      {
        "label": "Dòng thời gian: chuyện gì xảy ra, lúc nào",
        "arrow": true
      },
      {
        "label": "Vì sao các lớp bảo vệ không chặn được",
        "arrow": true
      },
      {
        "label": "Việc cần làm: có người nhận, có hạn",
        "arrow": true
      },
      {
        "label": "Kiểm thử hồi quy khoá đúng lỗi này lại"
      }
    ],
    "realWorldExample": {
      "company": "GitLab.com, sự cố cơ sở dữ liệu tháng 1/2017",
      "description": "Trong lúc xử lý sự cố tải, một kỹ sư xoá nhầm thư mục dữ liệu trên máy cơ sở dữ liệu chính thay vì máy bản sao. Khi khôi phục, đội phát hiện không cơ chế sao lưu và nhân bản nào trong năm cơ chế đã dựng hoạt động đáng tin cậy, và khoảng sáu giờ dữ liệu bị mất. GitLab công bố postmortem chi tiết: trọng tâm không phải ai gõ nhầm lệnh, mà là vì sao không ai biết bản sao lưu đã hỏng từ trước - và mỗi câu trả lời thành một việc cần làm có người nhận."
    },
    "quiz": [
      {
        "question": "Một kiểm thử hồi quy tốt cho một lỗi vừa sửa phải thoả điều kiện nào?",
        "options": [
          "Kiểm tra toàn bộ chức năng liên quan, không riêng ca gây lỗi",
          "Được viết sau khi sửa để chắc chắn nó xanh ngay từ lần chạy đầu",
          "Đỏ với mã trước khi sửa, xanh với mã sau khi sửa",
          "Chạy riêng ngoài CI để bộ kiểm thử chính không chậm đi"
        ],
        "correct": 2,
        "explanation": "Một kiểm thử xanh cả trước lẫn sau khi sửa không chứng minh được gì - nó không bắt được lỗi này. Viết kiểm thử trước, thấy nó đỏ đúng vì lỗi đó, rồi mới sửa và thấy nó xanh. Kiểm thử rộng cho cả chức năng vẫn có thể bỏ qua đúng ca biên đã gây lỗi. Và nó phải nằm trong bộ chạy ở CI: chạy riêng thì không ai thấy khi nó đỏ lại."
      },
      {
        "question": "Kỹ thuật 5 Whys (hỏi \"vì sao\" lặp lại) dùng để làm gì?",
        "options": [
          "Đi từ triệu chứng xuống nguyên nhân hệ thống, thay vì dừng ở lớp đầu",
          "Đếm số lần sự cố xảy ra trong năm để xếp mức nghiêm trọng",
          "Hỏi năm người khác nhau để có năm góc nhìn về sự cố",
          "Giới hạn thời gian của buổi họp sau sự cố ở năm câu hỏi"
        ],
        "correct": 0,
        "explanation": "Dịch vụ sập - vì sao? Hết kết nối cơ sở dữ liệu. Vì sao? Kết nối không được trả về. Vì sao? Lời gọi hết giờ bỏ qua bước trả. Vì sao không ai thấy? Không có số đo nào cho số kết nối đang dùng. Mỗi tầng cho một việc sửa khác nhau, và tầng sâu nhất thường có tác dụng rộng nhất."
      },
      {
        "question": "Bạn viết kiểm thử trước khi sửa lỗi phí ship, chạy, và nó đỏ:\n```\ntest(\"đơn đúng 500.000đ được miễn phí\", () => {\n  expect(phiVanChuyen(500000)).toBe(0);\n});\n\n✗ ReferenceError: phiVanChuyen is not defined\n```\nĐã đủ để tin kiểm thử này bắt được lỗi chưa?",
        "options": [
          "Rồi: đỏ trước khi sửa là đủ, lý do đỏ không quan trọng",
          "Rồi: ReferenceError cho thấy hàm phí hỏng ở mốc 500.000đ",
          "Chưa: nó đỏ vì chưa import hàm, không phải vì phí sai",
          "Chưa: phải thêm ca 499.999đ thì mới thành kiểm thử hồi quy"
        ],
        "correct": 2,
        "explanation": "Kiểm thử chưa hề gọi tới hàm phí: ReferenceError nghĩa là tên phiVanChuyen không tồn tại trong tệp kiểm thử, thường do thiếu import. Nó sẽ đỏ với cả mã lỗi lẫn mã đã sửa, nên chưa nói gì về bản sửa. Thêm import rồi chạy lại: đỏ đúng lý do là một dòng so sánh mong 0 mà nhận 30000. Ca 499.999đ nên thêm để khoá phía dưới mốc, nhưng thiếu nó không phải lý do kiểm thử này chưa đáng tin."
      },
      {
        "question": "Việc cần làm sau sự cố thường bị bỏ quên. Điều gì giúp chúng được làm?",
        "options": [
          "Ghi thật nhiều việc, càng chi tiết càng tốt, để không bỏ sót điều gì quan trọng",
          "Giao toàn bộ việc cho người trực lúc xảy ra sự cố, vì họ hiểu rõ sự cố nhất",
          "Để các việc đó lại tới khi đội có một tuần rảnh, không phải làm tính năng mới",
          "Mỗi việc cụ thể, có một người nhận, có hạn, và nằm trong danh sách việc chung"
        ],
        "correct": 3,
        "explanation": "\"Cải thiện giám sát\" không bao giờ xong; \"thêm cảnh báo khi số kết nối dùng trên 80%, An nhận, trước thứ sáu\" thì xong được. Ít việc làm được tốt hơn nhiều việc bị bỏ quên - và việc nằm ngoài danh sách việc chung của đội thì thực tế là không tồn tại. Giao hết cho người trực dồn việc vào người vừa thức đêm xử lý sự cố, còn \"tuần rảnh\" thì không bao giờ tới."
      },
      {
        "question": "Khi nào đáng viết một bản postmortem đầy đủ?",
        "options": [
          "Sau mọi lỗi, kể cả lỗi chính tả trên giao diện, để không bỏ sót bài học nào",
          "Khi người dùng bị ảnh hưởng đáng kể, hoặc suýt bị, hoặc sự cố lặp lại",
          "Chỉ khi ban lãnh đạo yêu cầu một báo cáo chính thức về sự cố",
          "Chỉ khi dịch vụ ngừng hẳn lâu hơn một ngày làm việc"
        ],
        "correct": 1,
        "explanation": "Viết cho mọi lỗi thì không ai đọc; không viết cho những sự cố lớn thì mất bài học. \"Suýt bị\" đáng viết vì nó cho bài học mà không tốn giá của sự cố thật. Và một sự cố lặp lại là dấu hiệu rõ nhất rằng lần trước chưa sửa tới gốc."
      }
    ],
    "keyTakeaways": [
      "Kiểm thử hồi quy phải đỏ trước khi sửa và xanh sau khi sửa.",
      "Postmortem không đổ lỗi (blameless): hỏi lớp bảo vệ nào đã để lỗi lọt qua.",
      "5 Whys: hỏi vì sao tới khi gặp nguyên nhân ở tầng hệ thống, không dừng ở triệu chứng.",
      "Dòng thời gian có đủ mốc phát hiện, giảm thiểu, khắc phục.",
      "Việc cần làm: cụ thể, một người nhận, có hạn."
    ],
    "practicePrompt": {
      "question": "Bạn sửa lỗi tính phí vận chuyển sai với đơn đúng 500.000đ. Kiểm thử mới gọi hàm với 300.000đ và 800.000đ, cả hai xanh trước và sau khi sửa. Vấn đề là gì?",
      "options": [
        "Không có vấn đề gì, hai giá trị đó đã đủ đại diện cho mọi đơn hàng",
        "Kiểm thử không có đúng ca đã gây lỗi, nên không chứng minh gì về bản sửa",
        "Kiểm thử nên dùng số tiền ngẫu nhiên để bao phủ nhiều trường hợp hơn",
        "Kiểm thử cần chạy trên dữ liệu thật của production mới đáng tin"
      ],
      "correct": 1,
      "explanation": "Lỗi nằm ở biên (500.000đ đúng mốc miễn phí vận chuyển). Kiểm thử không chạm biên thì xanh với cả mã lỗi. Kiểm thử hồi quy phải chứa đúng ca đã gây lỗi - ở đây là 500.000đ, và nên thêm 499.999đ - rồi thấy nó đỏ trước khi sửa."
    },
    "summary": {
      "keyIdea": "Một sự cố để lại hai thứ: một kiểm thử khoá đúng lỗi này, và một thay đổi hệ thống chặn cả nhóm lỗi cùng loại.",
      "formula": "Kiểm thử đỏ-trước-xanh-sau (đỏ đúng lý do) + postmortem không đổ lỗi + 5 Whys + việc có người nhận.",
      "commonMistake": "Viết kiểm thử sau khi sửa và không bao giờ thấy nó đỏ - nên không biết nó có bắt được lỗi không.",
      "action": "Với lỗi gần nhất bạn sửa, tạm bỏ bản sửa và chạy kiểm thử: nó có đỏ không?"
    },
    "application": {
      "title": "Làm ngay hôm nay",
      "message": "Lấy lần sự cố gần nhất của đội bạn và viết một bản một trang: dòng thời gian với năm mốc, chuỗi \"vì sao\" cho tới một nguyên nhân ở tầng hệ thống, và tối đa ba việc cần làm có người nhận. So với những gì đội đã thực sự làm sau sự cố đó.",
      "secondary": "Hết chặng: mang khung postmortem một trang của bài vào buổi họp sau sự cố tới của đội."
    },
    "sections": [
      {
        "type": "lead",
        "text": "Sửa xong một lỗi mới là nửa việc. Nửa còn lại là bảo đảm nó không quay lại: một kiểm thử hồi quy (regression test) khoá đúng lỗi đó, và với sự cố lớn, một bản phân tích sau sự cố (postmortem) để cả đội học được từ nó.\nBài này trả lời: kiểm thử thế nào thì thật sự bắt được lỗi, và phân tích thế nào để lần sau hệ thống chặn được cả những lỗi cùng loại?"
      },
      {
        "type": "paragraph",
        "text": "**Phân tích không đổ lỗi (blameless).** Postmortem hỏi lớp bảo vệ nào đã để lỗi lọt qua: review, kiểm thử, bản phát hành thử cho một phần nhỏ người dùng (canary), cảnh báo, đường quay lại. Sửa một lớp có tác dụng với mọi lỗi sau; trách một người thì không - và người bị trách lần sau sẽ im lặng, nên đội mất luôn thông tin cần để sửa.\n**Hỏi vì sao cho tới tầng hệ thống.** Kỹ thuật thường gọi là 5 Whys: dịch vụ sập vì hết kết nối cơ sở dữ liệu; hết vì kết nối không được trả về khi lời gọi hết giờ chờ; không ai thấy vì không có số đo nào cho số kết nối đang dùng. Mỗi tầng cho một việc sửa khác nhau, và tầng sâu nhất thường chặn được cả nhóm lỗi cùng loại. Con số năm chỉ là gợi ý: dừng khi tới một nguyên nhân mà sửa nó thì thay đổi được hệ thống.\n**Việc cần làm phải làm được.** \"Cải thiện giám sát\" không bao giờ xong; mỗi việc cần cụ thể, có một người nhận và một ngày, như hai dòng cuối của khung bên dưới. Viết postmortem đầy đủ khi người dùng bị ảnh hưởng đáng kể, khi suýt bị (near-miss: có bài học mà chưa phải trả giá), và khi một sự cố lặp lại - dấu hiệu lần trước chưa sửa tới gốc. Viết cho mọi lỗi nhỏ thì không ai đọc.\n**Kiểm thử hồi quy phải đỏ trước khi sửa.** Kiểm thử viết sau bản sửa xanh ngay lần chạy đầu - và cũng xanh với mã lỗi nếu nó không chạm đúng ca đã gây lỗi. Hai trường hợp đó trông giống hệt nhau, vì bạn chưa từng thấy nó đỏ. Thứ tự đúng: viết kiểm thử cho đúng ca gây lỗi, chạy trên mã cũ và thấy đỏ, rồi mới sửa và thấy xanh. Nằm trong bộ chạy ở CI, nó sẽ đỏ lại ngay khi ai đó vô tình gỡ bản sửa.\n**Đỏ vì đúng lý do.** Kiểm thử cũng có thể đỏ vì sai tên hàm, thiếu import hay thiếu dữ liệu mẫu - đỏ như vậy không chứng minh gì. Đọc thông báo lỗi: nó phải nói phí là 30000 trong khi mong 0. Lỗi ở biên như mốc 500.000đ cần một ca nằm đúng biên, và một ca sát dưới (499.999đ) để khoá phía bên kia."
      },
      {
        "type": "code",
        "language": "text",
        "caption": "Khung một trang cho postmortem. Đọc dòng thời gian bằng khoảng cách giữa các mốc chứ không bằng từng mốc: 39 phút từ lúc bắt đầu tới lúc phát hiện là câu hỏi về cảnh báo, 25 phút từ lúc bắt đầu xử lý tới lúc giảm thiểu là câu hỏi về đường quay lại. Chỉ ghi đầu và cuối thì mất cả hai câu hỏi đó.",
        "code": "# Sự cố: [một câu mô tả tác động lên người dùng]\n\n## Tác động\nAi bị ảnh hưởng, bao nhiêu, trong bao lâu.\n\n## Dòng thời gian (giờ Việt Nam)\n14:02  Bắt đầu: triển khai api:3f2a1c9\n14:41  Phát hiện: cảnh báo tỷ lệ lỗi thanh toán\n14:45  Bắt đầu xử lý: người trực nhận cảnh báo\n15:10  Giảm thiểu: quay lại api:9c1e2d4\n16:30  Khắc phục: bản sửa và kiểm thử hồi quy đã lên\n\n## Vì sao - 5 Whys, không nhắm vào cá nhân\n1. Vì sao lỗi? ...   2. Vì sao kiểm thử không bắt? ...   3. Vì sao 39 phút mới phát hiện? ...\n\n## Việc cần làm\n- [ ] Kiểm thử cho ca đơn đúng mốc 500.000đ - Bình - 03/10\n- [ ] Cảnh báo tỷ lệ lỗi theo từng đường dẫn, không chỉ toàn dịch vụ - An - 10/10"
      },
      {
        "type": "exercise",
        "language": "javascript",
        "title": "Viết một kiểm thử bắt được lỗi",
        "task": "Đơn từ 500.000đ trở lên được miễn phí vận chuyển; dưới đó phí 30.000đ. banLoi là mã đang chạy (sai ở đúng mốc), banSua là bản sửa. Bộ ca kiểm thử hiện xanh cả trước lẫn sau khi sửa - tức nó không chứng minh được gì. Thêm ca vào mảng ca (không sửa hai hàm, không sửa phần in kết quả) để kiểm thử đỏ với bản lỗi và xanh với bản sửa.",
        "starter": "const banLoi = (tien) => (tien > 500000 ? 0 : 30000);    // mã đang chạy trên production\nconst banSua = (tien) => (tien >= 500000 ? 0 : 30000);   // bản sửa\n\nconst ca = [\n  [300000, 30000],\n  [800000, 0],\n];\n\nconst truot = (f) => ca.filter(([tien, mong]) => f(tien) !== mong).map(([tien]) => tien);\nconst truocKhiSua = truot(banLoi), sauKhiSua = truot(banSua);\nconsole.log(\"Trước khi sửa: \" + (truocKhiSua.length ? \"ĐỎ ở \" + truocKhiSua.join(\", \") : \"XANH\"));\nconsole.log(\"Sau khi sửa: \" + (sauKhiSua.length ? \"ĐỎ ở \" + sauKhiSua.join(\", \") : \"XANH\"));\nconsole.log(truocKhiSua.length && !sauKhiSua.length ? \"Kiểm thử hồi quy khoá được lỗi này\" : \"Kiểm thử chưa chứng minh được gì về bản sửa\");",
        "solution": "const banLoi = (tien) => (tien > 500000 ? 0 : 30000);    // mã đang chạy trên production\nconst banSua = (tien) => (tien >= 500000 ? 0 : 30000);   // bản sửa\n\nconst ca = [\n  [300000, 30000],\n  [800000, 0],\n  [500000, 0],       // đúng mốc: ca đã gây sự cố\n  [499999, 30000],   // sát dưới mốc: khoá phía bên kia\n];\n\nconst truot = (f) => ca.filter(([tien, mong]) => f(tien) !== mong).map(([tien]) => tien);\nconst truocKhiSua = truot(banLoi), sauKhiSua = truot(banSua);\nconsole.log(\"Trước khi sửa: \" + (truocKhiSua.length ? \"ĐỎ ở \" + truocKhiSua.join(\", \") : \"XANH\"));\nconsole.log(\"Sau khi sửa: \" + (sauKhiSua.length ? \"ĐỎ ở \" + sauKhiSua.join(\", \") : \"XANH\"));\nconsole.log(truocKhiSua.length && !sauKhiSua.length ? \"Kiểm thử hồi quy khoá được lỗi này\" : \"Kiểm thử chưa chứng minh được gì về bản sửa\");",
        "hints": [
          "Hai hàm chỉ khác nhau ở > và >=. Hai ca hiện có đều nằm xa mốc, nên hai hàm cho cùng kết quả.",
          "Ca nào làm > và >= cho kết quả khác nhau? Thêm cả một ca sát dưới mốc để khoá phía bên kia."
        ],
        "expectedOutput": "Trước khi sửa: ĐỎ ở 500000\nSau khi sửa: XANH\nKiểm thử hồi quy khoá được lỗi này",
        "explanation": "Mã khởi đầu kiểm 300.000đ và 800.000đ - hai ca mà > và >= trả cùng một kết quả, nên bộ kiểm thử xanh với cả mã lỗi. Đó là kiểm thử viết sau khi sửa điển hình: trông như có bảo vệ, nhưng chưa từng đỏ. Ca 500.000đ là ca duy nhất làm hai bản khác nhau, nên nó là ca đã gây sự cố và là ca phải có. Ca 499.999đ không làm bản lỗi đỏ, nhưng sẽ đỏ nếu sau này ai đó lỡ dời mốc xuống dưới 500.000đ, ví dụ viết >= 499999. Kết quả không phụ thuộc vào số ca bạn thêm: chỉ cần trước khi sửa đỏ đúng ở mốc, sau khi sửa xanh."
      },
      {
        "type": "closing",
        "lines": [
          "Kiểm thử canh lỗi này; postmortem canh những lỗi cùng loại mà chưa ai viết kiểm thử cho.",
          "Hết chặng gỡ lỗi. Bạn đã có đủ vòng: đóng gói, kiểm tra và phát hành tự động, và tìm lỗi khi nó vẫn lọt qua."
        ]
      }
    ]
  }
];
