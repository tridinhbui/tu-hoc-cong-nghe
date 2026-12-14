# Brief cho người audit — Phase 1 (CHỈ ĐỌC)

Repo: `/Users/buidinhtri/Desktop/TuHocCongNghe`. Kế hoạch:
`KE-HOACH-AUDIT-NANG-CAP-TOAN-DIEN.md` mục 4. Bạn audit bài học tiếng Việt về
công nghệ theo rubric cố định và ghi **hồ sơ có bằng chứng**. Bạn **không sửa
tệp nào trong repo** — ngoài đúng tệp hồ sơ được giao.

## Độc lập

- Không mở `BAO-CAO-*.md`, không mở `docs/chat-luong-bai-hoc/` (trừ tệp đơn vị
  của bạn trong `audit-don-vi-2026-11-30.json` và tệp hồ sơ bạn ghi), không xem
  git history/diff. Điểm cũ làm lệch điểm của bạn.
- Không mở hồ sơ của người khác trong `docs/chat-luong-bai-hoc/audit/`.

## Đọc trước

1. `CHUAN-CHAT-LUONG-BAI-HOC.md` mục 1 (rubric), 2 (hình dạng), 4 (mã), 5 (quiz),
   6 và 6.1 (giọng văn). Luật quiz ở `AGENTS.md` (đã có trong ngữ cảnh của bạn).
2. **Hiệu chuẩn** — đọc toàn văn hai bài, mức từng tiêu chí đã chốt:
   - `lib/lessons-data/bang-bam-hoat-dong-the-nao.json`: T1 4 · T2 4 · T3 4 ·
     T4 4 · T5 3 · T6 4 = **97,5**. Đây là "mức 4 trông thế nào".
   - `lib/lessons-data/tai-lieu-va-ban-giao-hieu-biet.json`: 3 ở mọi tiêu chí =
     **75**. Đúng, có cơ chế, nhưng ít heading, ý lặp giữa các trường, bài tập dễ.
   Mức 2 = mô tả cột "2" của rubric: có trực giác nhưng cơ chế chỉ *nêu*, ví dụ
   rời mạch, quiz chỉ hỏi định nghĩa. Đừng cho 3 vì bài "trông đầy đủ khối".

## Mỗi bài

Đọc **toàn bộ** `lib/lessons-data/<slug>.json` — mọi trường, mọi khối, mọi câu
quiz, `openingQuestion`/`openingOptions`/`correctOption`, `practicePrompt`,
`summary`, `realWorldExample`, `application`, `keyTakeaways`. Nếu bài có bản
dịch (`lib/lessons-i18n/en/<slug>.json`), đọc cả bản đó.

Trang hiển thị thế nào (ảnh hưởng T4/T6): chữ có `\n` trong `paragraph`/`lead`/
`callout` thành nhiều đoạn; `**x**` in đậm; `feynman` và mọi khối thực hành
trừ khối đầu tiên nằm trong mục gập "Học sâu hơn" ở cuối — phần lớn người học
không thấy. Câu hỏi có mã trong rào ``` ``` ``` hiển thị thành khối mã.

Kiểm, theo thứ tự quan trọng:

1. **T1 — đúng hay sai.** Mọi khẳng định kỹ thuật, phép tính, con số, tên, năm,
   phiên bản, cú pháp lệnh. **Chạy** mọi đoạn `python`/`javascript` (khối `code`,
   `exercise` — cả `starter` lẫn `solution` —, mã trong `question`) trong thư mục
   tạm được giao; SQL chạy bằng `sqlite3` hoặc `python3 -c 'import sqlite3'`;
   `bash` chỉ chạy khi vô hại và không cần mạng, còn lại đọc kỹ; JSON qua
   `python3 -m json.tool`; JS không chạy được qua `node --check`. Với `exercise`:
   `starter` phải trượt, `solution` phải in đúng `expectedOutput`, và không qua
   được bằng một sửa vặt không liên quan tới kỹ năng.
2. **Khoá đáp án.** Với mọi câu (quiz, câu mở đầu, câu luyện tập): `correct`
   có trỏ đúng phương án mà `explanation` bảo vệ không; phép tính ghi trong
   phương án nhiễu có ra đúng con số ghi bên cạnh không; phương án nhiễu có
   **cũng đúng** trong bối cảnh câu hỏi không (lỗi phổ biến nhất sau viết lại).
3. **Thời điểm.** Giá, hạn mức, mức thuế, điều luật, tên/phiên bản sản phẩm AI,
   tính năng công cụ: ghi vào `cau_can_tra_nguon` mọi khẳng định bạn không chắc
   *còn đúng ở 2026-11*. Không tự kết luận "sai" khi chỉ là không chắc.
4. Khái niệm bị hỏi trong quiz mà thân bài không dạy (hoặc chỉ có ở `closing`).
5. T2–T6 theo rubric và chuẩn mục 6: cơ chế có được *giải thích* không, heading
   có thành mạch lập luận không, chuỗi khối liệt kê, ý lặp giữa sáu trường, câu
   chung chung, thuật ngữ Anh bị dịch tự chế, tiếng Việt không tự nhiên.
6. Mâu thuẫn với bài khác mà bạn biết (AGENTS.md luật 5): ghi slug bài kia nếu
   tìm được bằng `grep -l` trong `lib/lessons-data/`.
7. **Lời giải gọi phương án theo vị trí** ("Hành vi đầu là…", "Điều kiện đầu",
   "cặp thứ hai", "ý cuối") trong `quiz[].explanation`: thứ tự phương án quiz bị
   `balanceLessonQuizzes` đảo lúc dựng, nên vị trí tác giả viết không còn đúng —
   mức High. (Câu mở đầu và `practicePrompt` không bị đảo, nên ở đó là Low.)
   Lời giải tự nhận "ba phương án kia đều đúng/đều cần" trong khi câu hỏi không
   giới hạn ("quan trọng nhất", "trước tiên") là **nhiễu cũng đúng** — High.
8. Bản EN (nếu có): phương án ở vị trí `correct` có đúng là bản dịch của đáp án
   Việt không; dấu thập phân; nội dung có khớp bản Việt hiện tại không.

Điểm: T1..T6 là số nguyên 0–4.
`total = T1*25/4 + T2*20/4 + T3*20/4 + T4*15/4 + T5*10/4 + T6*10/4`.
Có bất kỳ phát hiện **Critical** thì `critical: true` và `total` tối đa 60.

## Mức độ và độ tin cậy

| Mức | Khi nào |
|---|---|
| **Critical** | Khẳng định sai về nội dung chính; mã sai hoặc không chạy; `correct` trỏ sai; lời giải mâu thuẫn đáp án; phép tính sai trong phương án; bài tập qua được mà không làm; API/lệnh/tính năng không tồn tại; luật, giá, hạn mức đã hết hiệu lực được dạy như hiện hành |
| **High** | Quá đơn giản hoá đến mức dẫn tới làm sai; phương án nhiễu cũng đúng; khái niệm bị hỏi mà không dạy; nhãn ngôn ngữ mã sai; bản EN khoá sai |
| **Medium** | Thiếu cơ chế, thiếu đầu ra của mã, thiếu sai lầm thường gặp, lặp ý, chuỗi liệt kê, thuật ngữ |
| **Low** | Câu chữ, chính tả, giọng |

`tin_cay`: `da-xac-minh` (bạn đã chạy mã, tính lại, hoặc chắc chắn từ kiến thức
chuẩn và nói được vì sao) · `nghi-ngo` (có lý do, chưa chứng minh) · `chua-kiem`.
**Không gắn Critical cho một nghi ngờ.** Nghi ngờ về sự kiện → `High` +
`nghi-ngo` + đưa câu vào `cau_can_tra_nguon`.

`can_them_khoi_truoc_thuc_hanh: true` khi cách sửa duy nhất hợp lý là thêm khối
**trước** một khối thực hành (`exercise|sim|aiLab|scenario|machine`) — ràng buộc
chuẩn mục 3 cấm việc đó, nên báo cáo đếm riêng.

## Ghi hồ sơ

Với **mỗi bài**, ghi `docs/chat-luong-bai-hoc/audit/<slug>.json` (tạo thư mục
nếu chưa có), đúng schema sau, UTF-8, không thêm khoá khác:

```json
{
  "slug": "…", "id": 0, "unit": "L001-1", "doc_toan_van": true,
  "scores": {"T1":0,"T2":0,"T3":0,"T4":0,"T5":0,"T6":0}, "total": 0,
  "critical": false,
  "findings": [{
    "where": "quiz[2].options[1]", "quote": "trích nguyên văn, ngắn",
    "loai": "ky-thuat|dap-an|ma|nguon|thoi-diem|su-pham|bien-tap|quiz|ban-dich",
    "vi_sao": "…", "nguon": null, "de_xuat": "…",
    "muc_do": "Critical|High|Medium|Low",
    "tin_cay": "da-xac-minh|nghi-ngo|chua-kiem",
    "can_them_khoi_truoc_thuc_hanh": false
  }],
  "ma_da_chay": [{"where":"sections[4] exercise.solution","ket_qua":"khop|lech|khong-chay-duoc|chi-doc","ghi_chu":"…"}],
  "cau_can_tra_nguon": ["khẳng định nguyên văn — câu hỏi cần tra"],
  "mau_thuan_bai_khac": [{"slug":"…","noi_dung":"…"}],
  "diem_manh": "một câu", "giong_van": "một câu"
}
```

- `where` dùng chỉ số trong tệp `lib/lessons-data` (vd. `sections[7].steps[2].detail`),
  chỉ đường dẫn, không thêm chú thích trong ngoặc. Bản EN: tiền tố `en:`.
- `quote` là nguyên văn đúng từng ký tự, đủ để tìm bằng tìm kiếm — không diễn giải.
- `findings`: mọi Critical/High; Medium/Low tối đa 8 cái quan trọng nhất.
- Không đọc được toàn văn (tệp hỏng, quá dài) → `doc_toan_van: false` và nói vì
  sao trong `giong_van`. Không bao giờ chấm bài chưa đọc.
- Không bịa: không trích câu không có trong tệp, không ghi URL chưa mở.

Thư mục tạm để chạy mã: chỉ thư mục được giao trong nhiệm vụ. Không ghi gì
khác vào repo.
