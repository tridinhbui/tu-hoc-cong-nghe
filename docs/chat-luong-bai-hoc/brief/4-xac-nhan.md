# Third-person verification brief (READ ONLY in the repo)

Repo: /Users/buidinhtri/Desktop/TuHocCongNghe. Vietnamese lessons were
rewritten, independently re-scored, then given a narrow correction pass. You
verify the corrections and look for problems the correction pass introduced.
You do NOT score lessons.

Inputs:
- The re-scorers' findings by slug:
  /private/tmp/claude-501/-Users-buidinhtri--claude-spares-spare-zJRQma/d05e0586-7ff2-4929-97f4-c16ae3316fb0/scratchpad/b1/FIX-LIST-b1.md
  — verify every item under "Technical errors" for your slugs.
- Current lessons: lib/lessons-data/<slug>.json (freshly regenerated).

Tasks for each of your slugs:
1. Each technical error in FIX-LIST-b1.md: fixed / not fixed / partly, with a
   short verbatim quote of the current text.
2. Every quiz question, practicePrompt and opening question: does
   `correct`/`correctOption` point at the option the explanation defends? Is
   any distractor defensible as true by someone who understood the lesson? Is
   any numeric distractor's stated arithmetic false? Does an explanation refer
   to an option by position ("đầu tiên", "thứ hai", "cuối", "cặp đầu") rather
   than by content? (options are shuffled at build time)
3. Questions with code use ``` fences: the fenced code is complete and the
   keyed output is right. Run python/JS (and SQL with python's sqlite3) in your
   scratch folder; JS lesson code runs inside an async function wrapper.
4. Any named real-world claim (company, incident, paper, CVE, law, product
   feature, date, figure): correct as stated? If you are not sure, say
   "unverified" with the quote; do not mark as wrong what you are confident
   is right.
5. Internal consistency: a number, name or order stated in one block that a
   different block (flow, scenario, caption, quiz) contradicts.

Write JSON to the file named in your task:
{"fix_status":[{"slug","item","status","current_quote"}],
 "new_problems":[{"slug","where","quote","why","severity":"critical|minor"}]}
"critical" = marks a learner who understood the material wrong, or states
something false as the lesson's teaching. Then reply with counts (fixed / not
fixed / partly) and the full list of new problems, quoted verbatim. Be precise;
do not invent.
