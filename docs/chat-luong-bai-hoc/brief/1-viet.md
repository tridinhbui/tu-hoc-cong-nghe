# Brief for pilot lesson writers (read all of it before editing)

Repo: /Users/buidinhtri/Desktop/TuHocCongNghe — a Vietnamese tech-learning site.
You are upgrading the TEACHING QUALITY of a few existing lessons. Lessons are
in Vietnamese; write natural Vietnamese, keep common English industry terms
(pull request, cache, pipeline, token, JIT, lockfile, SQL injection, window
function...) — on first use write the Vietnamese gloss with the English term,
e.g. "chèn lệnh SQL (SQL injection)".

## Read first
1. `CHUAN-CHAT-LUONG-BAI-HOC.md` — the quality standard. Sections 1 (rubric),
   2 (lesson shape), 3 (what edits are allowed), 4 (code), 5 (quiz), 6 (voice).
2. `AGENTS.md` — the "Writing quiz questions" section and its six Rules. They
   are binding: option-length balance, every distractor a real mistake with its
   arithmetic, no absurd distractors, never contradict another lesson.
3. `BAO-CAO-CHAT-LUONG-BAI-HOC.md` §4 — the P0/P1 issues already found.
4. `docs/chat-luong-bai-hoc/rubric-baseline-2026-11-07.json` — per-lesson
   baseline scores, defects and technical_errors (only some pilot lessons are in it).
5. Calibration examples of the target quality (read at least one fully):
   `lib/lessons-data/bang-bam-hoat-dong-the-nao.json`,
   `lib/lessons-data/kieu-du-lieu-co-ban.json`, `lib/lessons-data/nhanh-va-gop-ma.json`.
6. The block map for your lessons:
   `/private/tmp/claude-501/-Users-buidinhtri--claude-spares-spare-zJRQma/d05e0586-7ff2-4929-97f4-c16ae3316fb0/scratchpad/b1/blockmap.txt`
   It lists every block of the RENDERED lesson (`lib/lessons-data/<slug>.json`)
   with its index and whether it comes from the lesson source file or from
   `lib/lesson-block-additions/*.ts`.

## THE HARD CONSTRAINT — block indices are a database key
Learner progress on practice blocks (`exercise | sim | aiLab | scenario | machine`)
is stored by the block's INDEX in the merged `sections` array. Additions blocks
are appended after the source body and before `closing`. So:

- **You must not change the number of blocks in the source body**, and must not
  change the type of any practice block. Every practice block must keep its index.
- Allowed: (a) rewrite/enrich the text inside an existing block; (b) swap one
  NON-practice block for another NON-practice block at the same index
  (e.g. a `list` becomes a `paragraph`, a label-like `heading` becomes a claim,
  a bare `code` becomes a commented `code`); (c) add/remove blocks only AFTER
  the last practice block of the rendered lesson — which in practice is only
  possible where the block map marks a SOURCE block "[after last practice]".
- A `paragraph`, `lead` or `callout` text may contain several paragraphs
  separated by `\n` — the renderer splits on newlines and supports `**bold**`.
  This is the main way to add depth without adding blocks.
- `feynman` blocks and every practice block except the first exercise (or first
  practice block) are rendered in a COLLAPSED "Học sâu hơn" section at the end
  (`lib/lesson-block-budget.ts`). So the mechanism explanation must live in the
  main flow (lead/paragraph/callout/list/comparison/code), not in a feynman.
- Do NOT edit `lib/lesson-block-additions/*`, `lib/lessons-data/*`,
  `lib/lesson-quiz-overrides.js`, or any file outside your assignment. If an
  additions block needs a change (wrong fact in a flow/scenario), describe the
  exact change in your report instead.
- Do not change `id`, `slug`, `track`, `difficulty`, lesson order.

## What "upgraded" means here (target ≥ 85 on the rubric)
The baseline weakness is T2 conceptual depth: lessons show tables, flows and
scenarios but never explain WHY the mechanism works, WHEN to use it, and its
LIMITS. For each lesson:

1. Fix every technical error listed for it (P0 first). For a mis-keyed or wrong
   numeric option, fix the figure in the option, never move `correct` to the
   nearest option (AGENTS.md rule 4).
2. Add the missing mechanism explanation in the main flow: intuition first,
   then how it works step by step, then when to use it / limits. Typically
   150–350 words of real explanation in total, spread over existing
   lead/paragraph/callout blocks or a list→paragraph swap. No filler sentences,
   no restating the same idea in several fields.
3. Code: if the lesson teaches syntax/config/commands, its `code` blocks must be
   correct, carry comments or a caption saying WHY, and show the output
   (`# → ...` comments or the caption). Correct the `language` label
   (JSON is `json`; YAML/Dockerfile stay `text` because there is no yaml type).
   python/javascript examples that can run should be `runnable: true`.
4. A concept tested in the quiz must be taught in the body, not first appear in
   `closing` or a quiz explanation.
5. Quiz: keep the question COUNT the same. If the lesson has code, replace the
   weakest definition-style question with one code-reading / predict-output /
   find-the-bug question (code goes inside `question` with `\n`). Follow AGENTS.md
   rules 1–6 for every option you touch: correct option states the claim only;
   in ~3 of 4 questions a distractor is longer than the correct option; options
   within ±20% of their mean length; distractors are real mistakes; numeric
   distractors carry the arithmetic that produces them and that arithmetic must
   be TRUE. Every question keeps a clear `explanation`. `correct` is the index in
   the SOURCE file's option order.
6. Exercises (`exercise` blocks in the source): the starter must run and be
   wrong; the solution must print `expectedOutput` exactly; the output must
   depend on actually doing the task (it must not be passable by a one-character
   fix unrelated to the skill). Run both yourself in the scratchpad dir
   (`python3` / `node`), never inside the repo.
7. Keep what is already good. Do not rewrite blocks that are fine.
8. Voice (§6 of the standard): headings form an argument, no chains of lists,
   no generic sentences, every idea once.

## Checks you run (only these — others regenerate shared data)
- Option-length helper (works on any source file, including lib/lessons.ts),
  run from the repo root:
  `node /private/tmp/claude-501/-Users-buidinhtri--claude-spares-spare-zJRQma/d05e0586-7ff2-4929-97f4-c16ae3316fb0/scratchpad/quiz-lengths.mjs <source file> <slug>`
  It prints, for opening/practice/each quiz question, the option lengths,
  whether the correct option is uniquely LONGEST / SHORTEST / middle, and
  whether all four are within ±20% of the mean. Run it before and after.
  Across your lessons aim for roughly a quarter LONGEST, a quarter SHORTEST,
  the rest middle — and fix a tell by rewriting a DISTRACTOR, never by trimming
  the correct option.
- `node scripts/check-lesson-batch.mjs <your source file>` for each source file
  you edited (it does NOT work on lib/lessons.ts — use the helper above there).
  Fix every error. Ignore its structural warnings "khối thứ hai phải là
  feynman" / "thiếu chart hoặc flow" / "thiếu khối thực hành" for files outside
  `lib/ai-work-lessons/` — those lessons get those blocks from the additions files.
- `npx tsc --noEmit -p tsconfig.json` is slow; instead make sure your edits are
  valid TypeScript by running `node -e "require('typescript')"`-free means: re-read
  the edited region after editing and check quotes/commas/brackets carefully.
  Strings use double quotes in these files; escape inner double quotes.
- Do NOT run `npm run audit:*`, `scripts/generate-lesson-data.mjs`, or tests —
  the coordinator runs them once after all writers finish.

## Your report (final message)
For each lesson: (1) technical errors fixed, with before → after text;
(2) a list of edited blocks by rendered index and what changed; (3) quiz
changes; (4) exercise runs (starter output vs solution output); (5) the
`check-lesson-batch.mjs` result; (6) anything you could not fix, including
required edits to additions files, written exactly. Do NOT give the lesson a
score — it will be re-scored by someone else.

---------------------------------------------------------------------------
# v2 ADDENDUM — lessons from the 15-lesson pilot (binding; overrides above where they differ)

The pilot was re-scored by independent reviewers. What cost points, and what
to do instead:

1. **Dense lead, no headings (T4/T6 drop).** Writers dumped 4–5 paragraphs into
   `lead` and lessons ended with zero headings. Rule now: `lead` is at most TWO
   short paragraphs (intuition + the question the lesson answers). Mechanism
   goes in `paragraph` blocks. If the lesson has a redundant non-practice block
   (a `list`/`comparison`/`conceptTable` that only restates a `flow`/`feynman`/
   the lead), swap it 1:1 for a `paragraph`, and where you have a second
   redundant block, swap it for a `heading` that states a claim. Inside a
   multi-paragraph `paragraph`, open each paragraph with a **bold claim** —
   `**Vì sao thứ tự quan trọng.** ...` — a skimmable sub-heading.
2. **Rewrites introduced ~2 small errors per lesson**, almost all in prose
   AROUND correct code: a caption describing a step the code does not have, a
   flow saying "only two files are copied" when the Dockerfile copies three, an
   explanation naming a cause the question never shows, "phần lớn hệ CI" when
   it is true only for GitHub Actions. Before you finish: re-read every
   caption, flow step (in the source), explanation and table cell you wrote
   against the code and against reality, one claim at a time. Scope claims
   ("trong GitHub Actions", "thường", "với Postgres mặc định") instead of
   overgeneralising.
3. **Distractors that are true in some context** were the most common quiz
   defect. After writing each question ask: could a learner who understood
   this lesson defend this distractor? If yes, rewrite it into a real
   misconception. Explanations refer to options by CONTENT, never by position
   ("cặp đầu", "phương án thứ hai") — options are shuffled at build time.
4. **Repetition across fields grows when the body grows.** After rewriting the
   body, re-read whyItMatters, explanation (opening), summary.*, closing,
   keyTakeaways, realWorldExample, practicePrompt.explanation, application —
   the same sentence must not appear twice; a later field adds an angle.
   realWorldExample should be a real, specific case (named product/incident/
   public report you are sure of), not a restatement of a block.
   Two things read `keyTakeaways` verbatim, so a rewrite has side effects the
   coordinator must close: `lib/recall-schedule.ts` quotes takeaways word for
   word as recall cards (re-sync by (slug, index) after each batch;
   `recall-i18n.test.ts` goes red below 90% matched), and
   `lib/widget-topics.ts` checks title/subtitle/whyItMatters/keyTakeaways for
   topic keywords (`widget-topic-match.test.ts`). Keep a topic word in.
5. **Code inside a quiz question MUST be fenced**:
   "Đoạn mã này in ra gì?\n```\n<code>\n```\n<optional prose after>" — in TS
   source written with literal `\n` escapes. Everything that belongs to the
   program goes inside the fence (blank lines inside are fine). Outside the
   fence, newlines are lost. A test fails on unfenced multi-line questions.
   The fenced code must **run as pasted**: imports, the table it queries, the
   variables it reads. Run it and check the keyed option against the real
   output. Batch 2 shipped two questions (an sqlite table, a `sdt` variable)
   that only described their setup in prose; only the verifier who ran them
   noticed.
6. **Exercises must test what the lesson teaches.** Check that a naive wrong
   solution (the misconception the lesson warns about) FAILS. A hint must not
   be the full solution. If two answers tie, the grader must not reject one.
7. **Never leave files in the repo.** Write every scratch/extracted file under
   your own scratchpad subfolder (given in your task) and run code from there.
   A pilot writer left four `.js` files in the repo root.
8. English industry terms on first use next to the Vietnamese gloss
   (system prompt, embedding, chunk, tool calling, golden set, LLM-as-judge,
   canary, rollback, cache key, race condition, regression test, ...).

Keep what is already good — some lessons in this batch are already solid; for
those, fix only errors and the cheap defects above.
