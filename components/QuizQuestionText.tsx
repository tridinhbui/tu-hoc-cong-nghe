import React from "react";

/**
 * Văn bản câu hỏi quiz, có thể nhúng mã.
 *
 * Câu hỏi đọc mã / dự đoán đầu ra / tìm lỗi (CHUAN-CHAT-LUONG-BAI-HOC.md mục 5)
 * viết mã ngay trong `question`, bọc trong rào ba dấu huyền:
 *
 *   "Đoạn mã này in ra gì?\n```\ndef f(x):\n    return x\n\nprint(f(1))\n```"
 *
 * Trước component này mọi nơi hiển thị câu hỏi đều là `<p>{q.question}</p>`,
 * nên xuống dòng và thụt lề bị gộp - một đoạn Python mất thụt lề thì không còn
 * là cùng một chương trình.
 *
 * Vì sao rào chứ không đoán. Bản đầu tách theo dòng trống và coi đoạn nào có
 * xuống dòng là mã. Nó hỏng ngay ở câu đầu tiên đem ra thử: một hàm, một dòng
 * trống, rồi `print(...)` - dòng `print` bị cắt ra thành chữ thường. Mã thật có
 * dòng trống, nên ranh giới phải được tác giả viết ra, không suy ra được.
 *
 * Câu không có rào (toàn bộ kho trước đợt pilot) đi qua y như cũ.
 */
const FENCE = /```[a-z]*\n?([\s\S]*?)\n?```/g;

export function hasCode(text: string): boolean {
  return text.includes("```");
}

export default function QuizQuestionText({ text }: { text: string }) {
  if (!hasCode(text)) return <>{text}</>;
  const parts: { code: boolean; text: string }[] = [];
  let last = 0;
  for (const m of text.matchAll(FENCE)) {
    const before = text.slice(last, m.index).trim();
    if (before) parts.push({ code: false, text: before });
    parts.push({ code: true, text: m[1].replace(/\s+$/, "") });
    last = (m.index ?? 0) + m[0].length;
  }
  const after = text.slice(last).trim();
  if (after) parts.push({ code: false, text: after });

  return (
    <span className="block space-y-2">
      {parts.map((part, i) =>
        part.code ? (
          <pre
            key={i}
            className="overflow-x-auto rounded-md border border-line-strong bg-surface-raised px-3 py-2 font-mono text-[13px] font-normal leading-5 text-ink-heading sm:text-sm"
          >
            <code>{part.text}</code>
          </pre>
        ) : (
          <span key={i} className="block">
            {part.text}
          </span>
        ),
      )}
    </span>
  );
}
