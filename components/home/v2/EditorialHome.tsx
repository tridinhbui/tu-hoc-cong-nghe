"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { useI18n } from "@/lib/i18n/context";
import { format } from "@/lib/i18n";
import { XP_PER_LESSON } from "@/lib/levels";
import LiveNumber from "@/components/LiveNumber";
import { TypeText, useInViewOnce } from "@/components/ui/effects";
import { Magnetic, Parallax, Reveal, useLiveGate, usePointerVars } from "@/components/ui/motion";
import { scrollToNeeds } from "@/components/home/v2/EditorialNeeds";
import { BAND, Crosshair, ID, INK, Mono, PAPER, RULE, SheetHead, Stamp, useCrosshair } from "@/components/home/v2/kit";

/* ───────────────────────── HERO ───────────────────────── */

/**
 * "Một bài học trông thế nào" - bốn bước người học sẽ đi qua, nói bằng lời
 * thường. Thay cho khung terminal khởi động giả: người chưa biết gì về công
 * nghệ đọc `[ OK ] nạp 1500 bài vào bộ nhớ` như tín hiệu "trang này không dành
 * cho tôi", và nó không cho họ biết thêm điều gì về việc học.
 */
function LessonPreview() {
  const { t } = useI18n();
  const p = t.home.v2.lessonPreview;
  return (
    <div className={`border-2 ${RULE} bg-white/40 dark:bg-white/[0.03]`}>
      <p className={`border-b ${RULE} px-4 py-3 text-[13px] font-black uppercase tracking-wide`}>{p.title}</p>
      <ol>
        {p.steps.map((s, i) => (
          <li key={s.title} className={`flex gap-4 px-4 py-3 ${i > 0 ? `border-t ${RULE}` : ""}`}>
            <span className="font-mono text-sm font-bold text-accent-strong">{i + 1}</span>
            <span className="min-w-0">
              <span className="block text-[15px] font-bold leading-snug">{s.title}</span>
              <span className="block text-[13px] leading-5 opacity-75">{s.desc}</span>
            </span>
          </li>
        ))}
      </ol>
      <p className={`border-t ${RULE} px-4 py-2.5 text-[12px] font-semibold opacity-70`}>{p.foot}</p>
    </div>
  );
}

export function EditorialHero({
  lessonCount,
  learners,
  lessons,
  completed,
  previewHref,
}: {
  lessonCount: number;
  learners: number;
  lessons: number;
  completed: number;
  previewHref: string;
}) {
  const { t } = useI18n();
  const v = t.home.v2;
  const reduce = useReducedMotion();
  const { ref, pos } = useCrosshair<HTMLElement>();
  usePointerVars(ref);
  useLiveGate(ref);
  const stats = (
    [
      [v.statLearners, learners],
      [v.statLessons, lessons],
      [v.statCompleted, completed],
    ] as const
  ).filter(([, value]) => value > 0);

  return (
    <section ref={ref} data-dbg="section#hero" className={`relative overflow-hidden border-b-2 ${RULE} ${PAPER} ${INK}`}>
      {/* Chiều sâu: ba orb xanh mờ trôi chậm ở các tầng parallax khác nhau.
          Chỉ transform/opacity, dừng khi hero ra khỏi màn hình hoặc tab ẩn. */}
      <div aria-hidden className="pointer-events-none absolute inset-0 overflow-hidden">
        <Parallax speed={-0.06} className="absolute -left-[12vw] top-[8%] h-[38vw] w-[38vw] max-h-[34rem] max-w-[34rem]">
          <div className="thcn-orb thcn-orb-a inset-0 bg-brand-500/25 dark:bg-brand-500/20" />
        </Parallax>
        <Parallax speed={0.1} className="absolute -right-[10vw] top-[28%] h-[44vw] w-[44vw] max-h-[40rem] max-w-[40rem]">
          <div className="thcn-orb thcn-orb-b inset-0 bg-brand-300/30 dark:bg-brand-600/20" />
        </Parallax>
        <Parallax speed={0.18} className="absolute bottom-[-6%] left-[38%] h-[22vw] w-[22vw] max-h-[20rem] max-w-[20rem]">
          <div className="thcn-orb thcn-orb-c inset-0 bg-brand-400/20" />
        </Parallax>
      </div>
      <div aria-hidden className="thcn-spot hidden md:block" />
      {/* Lưới bản vẽ: 12 cột kẻ mảnh, trôi ngược chiều cuộn rất nhẹ. */}
      <Parallax speed={0.05} aria-hidden className="pointer-events-none absolute -inset-y-12 inset-x-0">
        <div className="mx-auto grid h-full max-w-7xl grid-cols-6 px-4 sm:px-6 lg:grid-cols-12 lg:px-8">
          {Array.from({ length: 12 }).map((_, i) => (
            <div key={i} className={`border-l border-black/[0.07] dark:border-white/[0.06] ${i >= 6 ? "hidden lg:block" : ""}`} />
          ))}
        </div>
      </Parallax>
      {!reduce && <Crosshair pos={pos} />}

      <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-8 pb-10 pt-8 lg:grid-cols-12 lg:gap-y-5 lg:pb-6 lg:pt-4">
          <h1 className="relative lg:col-span-12">
            <span className="block text-[16vw] font-black uppercase leading-[0.95] tracking-[-0.045em] lg:text-[min(11rem,12vh)]">
              {v.heroLine1}
            </span>
            <span className="-ml-[0.04em] block whitespace-nowrap text-[16vw] font-black uppercase leading-[0.95] tracking-[-0.045em] text-accent lg:text-[min(11rem,12vh)]">
              {v.heroLine2}
            </span>
            <span className="mt-2 block text-[9vw] font-light italic leading-none tracking-tight lg:ml-[40%] lg:text-[min(5.5rem,6vh)]">
              {v.heroLine3}
            </span>
          </h1>

          <div className="min-w-0 lg:col-span-5 lg:col-start-1">
            <p className="thcn-rise max-w-md text-[16px] leading-7 [animation-delay:600ms]">{format(v.heroSub, { count: lessonCount })}</p>
            <div className="mt-7 flex flex-wrap items-stretch gap-0">
              {/* Nút chính cuộn xuống "Bắt đầu từ việc bạn muốn làm" thay vì
                  mở form đăng ký: người mới được thử một bài trước, và thẻ cuối
                  bài mới là chỗ mời tạo tài khoản để lưu tiến độ. Đăng ký vẫn
                  ở nút "Vào học ngay" trên thanh điều hướng. */}
              <Magnetic>
              <a
                href="#bat-dau"
                onClick={(e) => {
                  // Có JS thì tự cuộn (và cập nhật địa chỉ); không có JS thì
                  // vẫn là liên kết neo bình thường.
                  if (scrollToNeeds(!reduce)) {
                    e.preventDefault();
                    window.history.replaceState(null, "", "#bat-dau");
                  }
                }}
                className="thcn-glitch thcn-press group inline-flex items-center gap-3 bg-brand-600 px-6 py-4 text-[15px] font-black uppercase tracking-wide text-white transition-colors hover:bg-[#0d0e11] dark:hover:bg-brand-400 dark:hover:text-[#0d0e11]"
              >
                {v.ctaPrimary}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </a>
              </Magnetic>
              <a
                href={previewHref}
                className={`thcn-press inline-flex items-center gap-2 border-2 ${RULE} px-5 py-[14px] text-[14px] font-bold transition-colors hover:bg-[#0d0e11] hover:text-[#eeebe3] dark:hover:bg-[#eeebe3] dark:hover:text-[#0d0e11]`}
              >
                {v.ctaSecondary}
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
            <p className="mt-3 pl-1 text-[13px] font-semibold text-accent-strong">{v.annotation}</p>

            {/* Ba con số sống, ngay dưới nút chính ở cột trái - chỗ trống mà
                cột này để lại cạnh khung "Một bài học", và là chỗ mắt rơi
                xuống sau khi đọc nút. Nhãn "Trực tiếp" + chấm xanh lá nói rõ
                đây là số đang chạy, không phải con số in sẵn.
                Ô nào đang là 0 thì không hiện: các con số chỉ được ghi đè khi
                truy vấn trả về số khác 0, nên 0 ở đây nghĩa là "chưa tải
                được", không phải "chưa ai học" - nhưng người mới đọc "NGƯỜI
                HỌC 0+" theo nghĩa thứ hai và rời trang. */}
            {stats.length > 0 && (
              <div className={`mt-8 max-w-xl border-2 lg:mt-5 ${RULE} bg-white/50 dark:bg-white/[0.04]`}>
                <p className={`flex items-center gap-2 border-b ${RULE} px-3 py-2 sm:px-4`}>
                  <span className="relative inline-flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 motion-safe:animate-ping" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
                  </span>
                  <Mono className="font-bold text-emerald-700 dark:text-emerald-400">{v.statLive}</Mono>
                </p>
                <dl className="grid" style={{ gridTemplateColumns: `repeat(${stats.length}, minmax(0, 1fr))` }}>
                  {stats.map(([label, value], i) => (
                    <div key={label} className={`flex min-w-0 flex-col justify-between gap-2 p-3 sm:p-4 ${i > 0 ? `border-l ${RULE}` : ""}`}>
                      <dt>
                        <Mono className="opacity-60">{label}</Mono>
                      </dt>
                      <dd className="font-mono text-lg font-bold tabular-nums sm:text-2xl">
                        <LiveNumber value={value} />
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
          </div>

          <div className="flex flex-col gap-4 lg:col-span-6 lg:col-start-7">
            <LessonPreview />
          </div>
        </div>
      </div>
    </section>
  );
}

/* ───────────────────────── THCN_OS ───────────────────────── */

/**
 * Một "hệ điều hành" giả nhưng không bịa: mọi tiến trình ở đây là việc hệ
 * thống thật làm cho người học, và +XP là XP_PER_LESSON thật.
 */
export function EditorialOS() {
  const { t } = useI18n();
  const v = t.home.v2;
  const reduce = useReducedMotion();
  const { ref, seen } = useInViewOnce<HTMLDivElement>();
  const [tick, setTick] = useState(0);

  useEffect(() => {
    if (reduce || !seen) return;
    const id = window.setInterval(() => setTick((n) => n + 1), 1600);
    return () => window.clearInterval(id);
  }, [reduce, seen]);

  const logLines = v.osLogLines.map((l) => format(l, { xp: XP_PER_LESSON }));
  const cycle = logLines.length + 2;
  const shown = reduce ? logLines.length : Math.min((tick % cycle) + 1, logLines.length);
  const activeProc = tick % v.osProc.length;

  return (
    <section data-dbg="section#os" className={`border-b-2 ${RULE} ${BAND}`}>
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-20">
        <Reveal className="min-w-0 lg:col-span-4">
          <SheetHead n={3} dark kicker={v.osKicker} title={v.osTitle} loading={v.loadOs} />
          <p className="mt-5 max-w-sm text-[15px] leading-7 text-[#eeebe3]/70">{v.osSub}</p>
          <Link
            href="/login?mode=signup"
            className="thcn-press group mt-8 inline-flex items-center gap-3 border-2 border-[#eeebe3] px-5 py-3 text-sm font-black uppercase tracking-wide transition-colors hover:bg-[#eeebe3] hover:text-[#0d0e11]"
          >
            {v.osCta}
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Link>
          <div className="mt-10">
            <Stamp className="thcn-stamp inline-block !border-brand-300 !text-brand-300 !outline-brand-300">{v.noteStamp}</Stamp>
          </div>
        </Reveal>

        <Reveal delay={150} y={26} className="min-w-0 lg:col-span-8">
        <div ref={ref} className="min-w-0 border-2 border-[#eeebe3] font-mono text-[12px]">
          <div className="flex items-center justify-between border-b-2 border-[#eeebe3] bg-[#eeebe3] px-3 py-1.5 text-[#0d0e11]">
            <span className="font-bold">{ID.os}</span>
            <span className="flex gap-1">
              <span className="h-3 w-3 border border-[#0d0e11]" />
              <span className="h-3 w-3 border border-[#0d0e11]" />
              <span className="h-3 w-3 bg-[#0d0e11]" />
            </span>
          </div>

          <div className="grid sm:grid-cols-2">
            <div className="border-b border-white/20 sm:border-r">
              <div className="border-b border-white/20 px-3 py-1.5 uppercase text-brand-300">{v.osProcesses}</div>
              <ul>
                {v.osProc.map((p, i) => (
                  <li
                    key={p}
                    className={`grid grid-cols-[3.5rem_1fr_auto] gap-2 px-3 py-1.5 transition-colors ${i === activeProc ? "bg-brand-600 text-white" : ""}`}
                  >
                    <span className="opacity-60">{ID.pid(i)}</span>
                    <span>{p}</span>
                    <span>{i === activeProc ? ID.run : ID.idle}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="border-b border-white/20">
              <div className="border-b border-white/20 px-3 py-1.5 uppercase text-brand-300">{v.osQueue}</div>
              <ul>
                {v.osQueueItems.map((q, i) => (
                  <li key={q} className="flex items-center justify-between gap-3 px-3 py-1.5">
                    <span className="truncate font-sans text-[13px]">{q}</span>
                    <span className="shrink-0 opacity-60">{v.osDue[i]}</span>
                  </li>
                ))}
              </ul>
              {/* Đường quên - mỗi lần ôn đẩy nó lên lại. */}
              <svg viewBox="0 0 200 48" className="mx-3 mb-3 mt-1 h-12 w-[calc(100%-1.5rem)]" aria-hidden>
                <polyline
                  className="thcn-draw"
                  fill="none"
                  stroke="currentColor"
                  strokeOpacity="0.5"
                  strokeWidth="1"
                  pathLength={1}
                  points="0,4 30,30 40,6 80,26 92,6 150,20 162,6 200,14"
                />
                {[40, 92, 162].map((x) => (
                  <rect key={x} x={x - 2} y={4} width={4} height={4} className="fill-brand-400" />
                ))}
              </svg>
            </div>

            <div className="sm:col-span-2">
              <div className="border-b border-white/20 px-3 py-1.5 uppercase text-brand-300">{v.osLog}</div>
              <ol className="min-h-[9.5rem] px-3 py-2">
                {logLines.slice(0, shown).map((l, i) => (
                  <li key={l} className="flex gap-3 py-0.5">
                    <span className="opacity-40">{String(i + 1).padStart(3, "0")}</span>
                    <span className="font-sans text-[13px]">
                      <span className="mr-2 font-mono text-brand-400">›</span>
                      {i === shown - 1 && !reduce ? <TypeText key={`${Math.floor(tick / cycle)}-${i}`} text={l} speed={22} /> : l}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>

          <div className="flex justify-between border-t-2 border-[#eeebe3] px-3 py-1.5 opacity-70">
            <span>{ID.status(12 + (tick % 5) * 7)}</span>
            <span>{ID.enc}</span>
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
}
