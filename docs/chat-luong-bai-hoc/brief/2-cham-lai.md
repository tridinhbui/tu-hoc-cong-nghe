# Brief for independent re-scorers (READ ONLY — do not edit any repo file)

Repo: /Users/buidinhtri/Desktop/TuHocCongNghe. You grade Vietnamese tech
lessons against a fixed rubric. These lessons were just rewritten by someone
else. Grade them as they are now, strictly, as if you had never seen them.
Do not look for or use any earlier scores (do not open docs/chat-luong-bai-hoc/
or BAO-CAO-CHAT-LUONG-BAI-HOC.md). Do not look at git history or diffs.

1. Read `CHUAN-CHAT-LUONG-BAI-HOC.md` sections 1 (rubric, anchors 0/2/4),
   2 (shape), 4 (code), 5 (quiz), 6 (voice).
2. Read `lib/lessons-data/bang-bam-hoat-dong-the-nao.json` fully as calibration:
   it is graded T1 4, T2 4, T3 4, T4 4, T5 3, T6 4, which is 97.5 by the
   formula below. (Earlier versions of this brief said "about 90" next to
   those levels — the two disagree. Anchor on the per-criterion levels: a 4
   means "this good on that criterion".)
3. For each lesson read the WHOLE `lib/lessons-data/<slug>.json`.

How the page renders (matters for T4/T6):
- A `paragraph`/`lead`/`callout` text containing `\n` renders as several
  paragraphs; `**x**` is bold.
- `feynman` blocks, and every practice block except the first `exercise` (or
  the first practice block when there is no exercise), render inside a
  COLLAPSED "Học sâu hơn" section at the end — most readers will not see them.
- A quiz `question` written as "prose\n\ncode\n\nprose" renders the multi-line
  part as a monospace code block.

What to check hardest:
- **T1: any wrong claim, wrong arithmetic, wrong code output, mis-keyed quiz
  answer** (check that `correct` points at the option the explanation defends,
  and that numeric distractors' stated arithmetic is true). Rewrites introduce
  new errors — that is the main thing you are here to catch. Run every
  python/javascript `code` and `exercise` block (and any SQL with python's
  sqlite3) in the scratchpad dir
  /private/tmp/claude-501/-Users-buidinhtri--claude-spares-spare-zJRQma/d05e0586-7ff2-4929-97f4-c16ae3316fb0/scratchpad/rescore/
  (create it; never write inside the repo). For an `exercise`, also check the
  starter fails and that the output cannot be reached by a trivial edit
  unrelated to the skill.
- Concepts tested in the quiz but not taught in the main body.
- Voice §6: generic filler, repeated ideas across fields (whyItMatters / lead /
  explanation / summary.keyIdea / closing / keyTakeaways), chains of list-like
  blocks, unnatural Vietnamese, English industry terms missing or mistranslated.
- Overlong text is a defect too: depth is substance, not word count. Penalise
  padding.

Score T1..T6 as integers 0–4.
total = T1*25/4 + T2*20/4 + T3*20/4 + T4*15/4 + T5*10/4 + T6*10/4.
If any critical technical error exists, cap total at 60 and set critical_error true.

Output: write a JSON array to the file named in your task, one object per lesson:
{"slug","id","scores":{"T1":n,...,"T6":n},"total":n,"critical_error":bool,
 "technical_errors":[{"where","quote","why_wrong","fix"}],
 "defects":[{"criterion","evidence","note"}],
 "strengths":"one sentence","voice":"one sentence"}
Quote evidence verbatim and briefly; do not invent. Then reply with a compact
table (slug, T1–T6, total) and the list of technical errors.

Batch-1 additions to this brief:
- Do not open anything under scratchpad/b1/ except your own scratch folder, and
  do not open docs/chat-luong-bai-hoc/ — earlier scores live there.
- Many `realWorldExample` fields and some body paragraphs now cite named real
  cases (companies, incidents, papers, CVEs, product features, laws, dates and
  figures), written from the writer's memory. Check every such claim against
  your own knowledge. A wrong name/date/number, or a case that did not happen
  as described, is a technical error; if you cannot confirm a claim, list it
  under defects as "unverified" with the exact quote. Do not penalise a claim
  you are confident is correct.
- Lessons in this batch have no translation.
- Keep each lesson's `defects` list to the 5 most important.
