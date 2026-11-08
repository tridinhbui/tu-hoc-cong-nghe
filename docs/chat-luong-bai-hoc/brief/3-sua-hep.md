# Brief for the pilot FIX pass (read fully before editing)

Batch-1 lessons in /Users/buidinhtri/Desktop/TuHocCongNghe were rewritten and
then re-scored by independent reviewers. The reviewers' findings are in
/private/tmp/claude-501/-Users-buidinhtri--claude-spares-spare-zJRQma/d05e0586-7ff2-4929-97f4-c16ae3316fb0/scratchpad/b1/FIX-LIST-b1.md
(grouped by slug). Your job is a NARROW correction pass on your lessons only.

All rules of the writer brief still apply — read it:
/private/tmp/claude-501/-Users-buidinhtri--claude-spares-spare-zJRQma/d05e0586-7ff2-4929-97f4-c16ae3316fb0/scratchpad/b1/WRITER-BRIEF-v2.md
(block indices are a DB key; no block count change before a practice block;
AGENTS.md quiz rules; run code in the scratchpad, never in the repo; do not run
npm audits / the generator / tests). Two changes from that brief:

1. This time you MAY edit the `lib/lesson-block-additions/*.ts` files named in
   your task, but only the entries for YOUR slugs. Editing text inside an
   existing additions block is fine; do not add, remove or reorder blocks.
2. A quiz question that embeds code must wrap the code in triple-backtick
   fences: "Đoạn mã này in ra gì?\n```\n<code>\n```\n<optional prose>". In the
   TS sources this is written with literal `\n` escapes inside the string. The
   UI renders the fenced part as a code block; anything outside fences is
   plain text and loses its newlines. Do not break existing fences.

What to do, in order:
1. Fix EVERY item under "Technical errors" for your slugs. If you judge a
   reported error to be wrong, do not change the text — say why in your report.
2. Make every quiz/practice/opening question unambiguous: no distractor that a
   learner who understood the lesson could defend as true. Rewrite such a
   distractor into a real misconception (AGENTS.md rule 3) — keep lengths
   within the rules, fix length tells by changing distractors, not the key.
3. Fix the cheap defects: the same sentence repeated across whyItMatters /
   lead / explanation / summary / closing / keyTakeaways / realWorldExample
   (rewrite the later occurrence so it adds something, or shorten it);
   concepts quizzed but not taught in the body (teach them in the body, or
   change the question); hints that give away the full solution; English
   industry terms missing (add on first use, e.g. "bản dặn (system prompt)").
4. Do NOT do another rewrite. Keep good text. No new sections. If a fix needs
   more than a sentence or two, keep it minimal.
5. Do not touch `correct`/`correctOption` except to fix a proven mis-key.

Checks: the quiz-lengths helper and `node scripts/check-lesson-batch.mjs <file>`
as in the writer brief (helper path is in that brief; it fails on files that
build quizzes with q() — patched copy at
/private/tmp/claude-501/-Users-buidinhtri--claude-spares-spare-zJRQma/d05e0586-7ff2-4929-97f4-c16ae3316fb0/scratchpad/ql2.mjs).

Report: per slug, each technical error → fixed (before → after) or rejected
(why); other edits in one line each; exercise runs if any exercise changed;
the check results. Do not score anything.

Batch-1 specifics:
- Cheap defects worth fixing in this pass: an `exercise` without an
  `explanation` field (add one: why the starter is wrong and why the fix
  works); a term used in a quiz/answer that the lesson never defines; a
  `realWorldExample` that is generic or labelled illustrative (replace with a
  real case you are SURE of, or leave it and say so); a heading that names a
  count the block below does not have.
- Do NOT attempt the "few headings / dense paragraphs" defect — it needs new
  blocks, which the block-index rule forbids.
- Run code in your own scratch folder given in the task; never in the repo.
