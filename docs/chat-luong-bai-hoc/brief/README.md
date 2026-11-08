# Bộ brief cho một đợt nâng cấp bài học

Bốn brief đã dùng ở Phase 4 đợt 1 (`BAO-CAO-CHAT-LUONG-BAI-HOC.md` mục 9), theo
đúng thứ tự quy trình ở `CHUAN-CHAT-LUONG-BAI-HOC.md` mục 7:

| Tệp | Cho ai | Ghi chú |
|---|---|---|
| `1-viet.md` | người viết, một người một tệp nguồn | phần cuối "v2 ADDENDUM" là bài học từ pilot — giữ nguyên |
| `2-cham-lai.md` | người chấm lại, không phải người viết | không được xem điểm cũ |
| `3-sua-hep.md` | lượt sửa hẹp theo danh sách của người chấm lại | không viết lại bài |
| `4-xac-nhan.md` | người thứ ba | xác nhận từng lỗi, không chấm điểm |

Đường dẫn trong các brief trỏ vào scratchpad của phiên đã chạy đợt 1; khi dùng
lại, thay bằng thư mục tạm của phiên mới.

Công cụ đi kèm (chạy từ gốc repo):

- `blockmap.mjs <tệp danh sách slug>` — in từng khối của bài đã sinh, nguồn
  của nó (tệp bài hay `lib/lesson-block-additions/*`) và khối thực hành cuối
  cùng. Người viết cần bản đồ này để biết khối nào được đụng.
- `quiz-lengths.mjs <tệp nguồn> <slug>` — độ dài phương án từ tệp NGUỒN (chạy
  được cả trên `lib/lessons.ts`, nơi `scripts/check-lesson-batch.mjs` không chạy).
  Tệp dựng quiz bằng `q()` thì không đọc được.
- `apply_additions.py` — hàm `rep`/`region_rep` để áp chỉnh sửa tệp additions,
  khẳng định mỗi chuỗi khớp đúng số lần mong đợi. Người viết KHÔNG sửa tệp
  additions: nhiều bài dùng chung một tệp, nên một người giữ và áp theo báo cáo.
