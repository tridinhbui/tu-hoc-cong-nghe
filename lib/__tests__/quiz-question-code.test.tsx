import { describe, expect, it } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import React from "react";
import QuizQuestionText, { hasCode } from "@/components/QuizQuestionText";
import { lessons } from "../lessons";

// Câu hỏi đọc mã (CHUAN-CHAT-LUONG-BAI-HOC.md mục 5) nhúng mã trong `question`
// bằng rào ba dấu huyền. Mọi nơi hiển thị câu hỏi đều đi qua QuizQuestionText.
//
// Bản đầu của component tách theo dòng trống và hỏng ngay ở câu đầu đem ra thử:
// hàm, dòng trống, rồi `print(...)` - dòng print bị in thành chữ thường. Hai
// test dưới đây giữ đúng hai điều đó.

describe("QuizQuestionText", () => {
  it("giữ nguyên dòng trống và thụt lề bên trong một khối mã", () => {
    const q = "Đoạn mã này in ra gì?\n```\ndef f(x):\n    return x\n\nprint(f(1))\n```";
    const html = renderToStaticMarkup(<QuizQuestionText text={q} />);
    expect(html.match(/<pre/g)).toHaveLength(1);
    expect(html).toContain("def f(x):\n    return x\n\nprint(f(1))");
    expect(html).toContain("Đoạn mã này in ra gì?");
  });

  it("câu không có rào hiển thị y như trước", () => {
    expect(renderToStaticMarkup(<QuizQuestionText text="Một câu thường?" />)).toBe("Một câu thường?");
  });
});

describe("câu hỏi nhiều dòng trong kho bài học", () => {
  it("câu nào có xuống dòng thì có đúng một cặp rào mã", () => {
    // Xuống dòng ngoài rào bị <p> gộp mất - đó chính là lỗi đã làm Python mất thụt lề.
    const bad: string[] = [];
    for (const l of lessons) {
      const qs = [...(l.quiz ?? []), ...(l.practicePrompt ? [l.practicePrompt] : [])];
      qs.forEach((q, i) => {
        if (q.question.includes("\n") && (q.question.match(/```/g) ?? []).length !== 2) bad.push(`${l.slug}#${i}`);
        if (hasCode(q.question) && (q.question.match(/```/g) ?? []).length % 2 !== 0) bad.push(`${l.slug}#${i} (rào lẻ)`);
      });
    }
    expect(bad).toEqual([]);
  });
});
