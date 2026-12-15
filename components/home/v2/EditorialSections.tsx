"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useReducedMotion } from "framer-motion";
import { useI18n } from "@/lib/i18n/context";
import Logo from "@/components/Logo";
import PublicLeaderboardPreview from "@/components/login/PublicLeaderboardPreview";
import InteractiveKingdomPreview from "@/components/home/InteractiveKingdomPreview";
import ActivityPanel from "@/components/home/ActivityPanel";
import { Scramble, TypeText } from "@/components/ui/effects";
import { Reveal } from "@/components/ui/motion";
import { BAND, CropMarks, ID, INK, Mono, PAPER, RULE, SheetHead, Stamp } from "@/components/home/v2/kit";

/* ───────────────────────── NAV ───────────────────────── */

/**
 * Thanh điều hướng: tên, và MỘT nút vào học. Từng có thêm đường dẫn tờ đang
 * đọc (`THCN://.../HERO`), phần trăm đã cuộn và công tắc DEBUG - ba thứ chỉ
 * dân kỹ thuật đọc ra, trên một trang nhắm tới người chưa biết gì về công nghệ.
 */
export function EditorialNav() {
  const { t } = useI18n();
  return (
    <header className={`sticky top-0 z-40 border-b-2 ${RULE} ${PAPER} ${INK}`}>
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex min-h-11 min-w-0 items-center gap-2.5">
          <Logo size={26} />
          <span className="truncate text-[13px] font-black uppercase tracking-[0.02em] sm:text-[15px]">{t.home.brand}</span>
        </Link>
        <Link
          href="/login"
          className="group inline-flex min-h-11 shrink-0 items-center gap-2 bg-brand-600 px-3.5 py-2 text-[12px] font-black uppercase tracking-wide text-white transition-colors hover:bg-[#0d0e11] dark:hover:bg-brand-400 dark:hover:text-[#0d0e11]"
        >
          {t.home.navCta}
          <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
        </Link>
      </div>
    </header>
  );
}

/* ───────────────────────── 04 · CỘNG ĐỒNG ───────────────────────── */

export function EditorialCommunity({ n = 4 }: { n?: number }) {
  const { t } = useI18n();
  const v = t.home.v2;
  const [queryDone, setQueryDone] = useState(false);
  const reduce = useReducedMotion();

  return (
    <section data-dbg="section#community" className={`border-b-2 ${RULE} ${PAPER} ${INK}`}>
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:py-20">
        {/* Chữ bên PHẢI trên desktop - section duy nhất đặt minh hoạ trước chữ. */}
        <Reveal className="min-w-0 lg:order-2 lg:col-span-4 lg:col-start-9">
          <SheetHead n={n} kicker={v.communityKicker} title={t.home.social.title} loading={v.loadCommunity} />
          <p className="mt-5 text-[15px] leading-7 opacity-80">{t.home.social.sub}</p>
          <ActivityPanel />
        </Reveal>

        <Reveal delay={150} y={26} className="min-w-0 lg:order-1 lg:col-span-7">
        <div className={`relative min-w-0 border-2 ${RULE}`}>
          <CropMarks className="border-brand-600" />
          <div className={`flex items-center justify-between border-b-2 ${RULE} px-3 py-1.5`}>
            <Mono>{ID.sqlFile}</Mono>
            <Mono className={queryDone ? "text-accent" : "opacity-50"}>{queryDone || reduce ? v.done : "…"}</Mono>
          </div>
          <div className={`border-b ${RULE} ${BAND} px-3 py-3 font-mono text-[12px]`}>
            <span className="text-brand-400">{ID.prompt} </span>
            <TypeText text={ID.sql} speed={20} onDone={() => setQueryDone(true)} />
            <p className={`mt-1 text-[#eeebe3]/60 transition-opacity duration-300 ${queryDone || reduce ? "opacity-100" : "opacity-0"}`}>
              › {v.communityRows}
            </p>
          </div>
          <div className={`p-3 transition-opacity duration-500 sm:p-4 ${queryDone || reduce ? "opacity-100" : "opacity-30"}`}>
            <PublicLeaderboardPreview />
          </div>
        </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────────────────── 05 · GAME KINGDOM ───────────────────────── */

export function EditorialKingdom({ n = 5 }: { n?: number }) {
  const { t } = useI18n();
  const v = t.home.v2;
  return (
    <section data-dbg="section#kingdom" className={`relative overflow-hidden border-b-2 ${RULE} ${BAND}`}>
      {/* Chữ viền khổng lồ cắt mép phía sau - chỉ trang trí. */}
      <div
        aria-hidden
        className="pointer-events-none absolute -right-[4vw] top-6 select-none whitespace-nowrap text-[22vw] font-black uppercase leading-none tracking-[-0.06em] text-transparent [-webkit-text-stroke:1px_rgb(108_155_220_/_0.35)] lg:text-[16rem]"
      >
        {v.kingdomWord}
      </div>
      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <div className="grid gap-6 lg:grid-cols-12">
          <SheetHead n={n} dark kicker={t.home.kingdom.eyebrow} title={t.home.kingdom.title} loading={v.loadKingdom} className="lg:col-span-7" />
          <Reveal as="p" delay={250} className="self-end text-[15px] leading-7 text-[#eeebe3]/70 lg:col-span-4 lg:col-start-9">{t.home.kingdom.sub}</Reveal>
        </div>
        <Reveal y={30} className="relative mt-10 border-2 border-[#eeebe3] p-2 sm:p-3">
          <CropMarks className="border-brand-400" />
          <InteractiveKingdomPreview />
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────────────────── 07 · HỆ SINH THÁI: MANIFEST ───────────────────────── */

export function EditorialManifest() {
  const { t } = useI18n();
  const v = t.home.v2;
  const features = [
    t.home.ticker.liveXp,
    t.home.ticker.weeklyBoard,
    t.home.ticker.spacedRepetition,
    t.home.ticker.gameKingdom,
    t.home.ticker.feed,
    t.home.ticker.studyGroup,
  ];
  const audience = t.dataTables.scrollytelling.panels.panel2.items;

  return (
    <section data-dbg="section#manifest" className={`border-b-2 ${RULE} ${PAPER} ${INK}`}>
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8 lg:py-20">
        <SheetHead
          n={3}
          kicker={v.manifestKicker}
          title={`${t.home.ecosystem.titlePart1} ${t.home.ecosystem.titleHighlight}`}
          loading={v.loadManifest}
          className="max-w-5xl"
        />
        <Reveal as="p" delay={200} className="mt-5 max-w-2xl text-[15px] leading-7 opacity-80">{t.home.ecosystem.sub}</Reveal>

        <Reveal y={26} className={`mt-12 grid border-2 ${RULE} lg:grid-cols-12`}>
          {/* Cột trái: tính năng, đánh số như danh mục linh kiện. */}
          <div className={`border-b-2 ${RULE} lg:col-span-5 lg:border-b-0 lg:border-r-2`}>
            <div className={`border-b ${RULE} ${BAND} px-4 py-2`}>
              <Mono>{v.manifestFeatures}</Mono>
            </div>
            <ol>
              {features.map((f, i) => (
                <li
                  key={f}
                  className={`group grid grid-cols-[3rem_minmax(0,1fr)_auto] items-center gap-3 border-b border-black/15 px-4 py-3.5 transition-[background-color,color,padding] duration-300 last:border-b-0 hover:bg-brand-600 hover:pl-6 hover:text-white dark:border-white/15`}
                >
                  <Mono className="opacity-50 group-hover:opacity-100">{ID.featureId(i + 1)}</Mono>
                  <span className="text-[17px] font-black tracking-tight">{f}</span>
                  <span className="h-2 w-2 bg-brand-600 group-hover:bg-white dark:bg-brand-400" />
                </li>
              ))}
            </ol>
          </div>
          {/* Cột phải: dành cho ai - bảng dày chữ, có nhãn phân loại. */}
          <div className="lg:col-span-7">
            <div className={`border-b ${RULE} px-4 py-2`}>
              <Mono>{v.manifestAudience}</Mono>
            </div>
            <div className="grid sm:grid-cols-2">
              {audience.map((a, i) => (
                <div
                  key={a.title}
                  className={`thcn-lift relative border-black/15 p-5 hover:bg-black/[0.03] dark:border-white/15 dark:hover:bg-white/[0.04] ${i % 2 === 0 ? "sm:border-r" : ""} ${i < 2 ? "border-b" : i === 2 ? "border-b sm:border-b-0" : ""}`}
                >
                  <Mono className="text-accent-strong">{"tag" in a ? (a as { tag?: string }).tag : ""}</Mono>
                  <p className="mt-2 text-2xl font-black leading-tight tracking-tight">{a.title}</p>
                  <p className="mt-2 text-[14px] leading-6 opacity-75">{a.desc}</p>
                  <span className="absolute right-4 top-4 font-mono text-[40px] font-black leading-none opacity-[0.08]">{String(i + 1).padStart(2, "0")}</span>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────────────────── 08 · BÁO CÁO + CTA ───────────────────────── */

/**
 * Ba con số phải đọc CẠNH nhau mới có nghĩa, nên chúng là một bảng - và bảng
 * có cột NGUỒN. Nguồn chi tiết: 11% ManpowerGroup Total Workforce Index; 7/10
 * VnEconomy; 1,2 triệu Bộ KH&CN. Đổi số thì đổi cả nguồn trong từ điển.
 */
export function EditorialReport() {
  const { t } = useI18n();
  const v = t.home.v2;
  const vi = t.home.vision;
  const rows = [
    { label: vi.stat1Label, value: "11%", note: vi.stat1Note, source: vi.stat1Source, key: true },
    { label: vi.stat2Label, value: "7/10", note: vi.stat2Note, source: vi.stat2Source, key: false },
    { label: vi.stat3Label, value: vi.stat3Value, note: vi.stat3Note, source: vi.stat3Source, key: false },
  ];

  return (
    <>
      <section data-dbg="section#report" className={`border-b-2 ${RULE} ${PAPER} ${INK}`}>
        <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:py-20">
          <Reveal className="min-w-0 lg:col-span-7">
            <SheetHead n={4} kicker={vi.eyebrow} title={vi.title} loading={v.loadReport} />
            <div className="relative mt-10">
              <Stamp className="thcn-stamp absolute -top-5 right-2 z-10 inline-block bg-[#eeebe3] dark:bg-[#0c0d10]">{v.noteStamp}</Stamp>
              {/* Ba số xếp thành ba dòng lớn thay vì bảng nhỏ: số là nhân vật chính. */}
              <ol className={`border-t-2 ${RULE}`}>
                {rows.map((r) => (
                  <li key={r.label} className={`group grid gap-x-6 gap-y-1 border-b ${RULE} py-5 sm:grid-cols-[minmax(0,11rem)_minmax(0,1fr)]`}>
                    <span
                      className={`text-5xl font-black leading-none tracking-[-0.04em] sm:text-6xl ${r.key ? "text-accent" : ""} ${
                        /^[\d.,/%\s]+$/.test(r.value) ? "font-mono" : ""
                      }`}
                    >
                      <Scramble text={r.value} duration={700} />
                    </span>
                    <span>
                      <span className="block text-sm font-black uppercase tracking-wide">{r.label}</span>
                      <span className="mt-1 block text-[14px] leading-6 opacity-80">{r.note}</span>
                      <Mono className="mt-1 block normal-case opacity-50">↳ {r.source}</Mono>
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </Reveal>

          <Reveal delay={200} y={26} className="min-w-0 lg:col-span-4 lg:col-start-9 lg:pt-24">
            <div className={`relative border-2 ${RULE}`}>
              <CropMarks className="border-brand-600" />
              <div className={`flex justify-between border-b-2 ${RULE} ${BAND} px-3 py-1.5`}>
                <Mono>{ID.readme}</Mono>
                <Mono className="text-brand-300">{v.done}</Mono>
              </div>
              <div className="p-5">
                <Mono className="opacity-60">{vi.missionLabel}</Mono>
                <p className="mt-3 min-h-[9rem] text-[16px] leading-7">
                  <TypeText text={vi.missionBody} speed={12} />
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* CTA lớn: chữ tràn mép trên nền xanh - khoảnh khắc duy nhất trang dùng
          xanh làm nền cả dải. */}
      <section data-dbg="section#start" className={`relative overflow-hidden border-b-2 ${RULE} bg-brand-600 text-white`}>
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
          <p className="whitespace-nowrap text-[24vw] font-black uppercase leading-[0.85] tracking-[-0.06em] lg:text-[17rem]">
            <Scramble text={v.ctaBig} duration={900} />
          </p>
          <div className="mt-8 flex flex-col gap-6 border-t-2 border-white pt-6 sm:flex-row sm:items-center sm:justify-between">
            <p className="max-w-md text-lg font-semibold leading-snug">{v.ctaBigSub}</p>
            <Link
              href="/login?mode=signup"
              className="thcn-glitch thcn-press group inline-flex items-center justify-center gap-3 bg-[#0d0e11] px-7 py-4 text-[15px] font-black uppercase tracking-wide text-white transition-colors hover:bg-white hover:text-[#0d0e11]"
            >
              {vi.cta}
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </div>
        </div>
      </section>
    </>
  );
}

/* ───────────────────────── FOOTER ───────────────────────── */

export function EditorialFooter() {
  const { t } = useI18n();
  const f = t.home.footer;
  // Chỉ những trang khách mở được. Cột "hệ sinh thái" (nhóm học, bảng tin, cửa
  // hàng) và hai dòng /dashboard, /game từng ở đây, và cả bốn đều đưa khách thẳng
  // sang trang đăng nhập: một liên kết ghi "Lộ trình học" mà không cho xem lộ
  // trình. Đã học vài bài thì chúng nằm trong thanh bên của ứng dụng.
  const cols = [
    {
      title: f.tracksTitle,
      links: [["/hoc-theo-nhu-cau", f.trackNeeds]],
    },
    {
      title: f.supportTitle,
      links: [
        ["/dieu-khoan", f.terms],
        ["/chinh-sach-bao-mat", f.privacy],
        ["/login", f.login],
      ],
    },
  ];

  return (
    <footer data-dbg="section#footer" className={`overflow-hidden ${BAND}`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-10 border-b border-white/20 py-12 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2.5">
              <Logo size={28} />
              <span className="text-base font-black uppercase tracking-tight">{t.home.brand}</span>
            </div>
            <p className="mt-4 max-w-sm text-[13px] leading-6 text-[#eeebe3]/60">{f.blurb}</p>
          </div>
          {cols.map((col) => (
            <div key={col.title} className="lg:col-span-3 lg:first-of-type:col-start-7">
              <p className="text-xs font-black uppercase tracking-[0.1em]">{col.title}</p>
              <ul className="mt-4 space-y-0 text-[13px] font-semibold sm:space-y-2.5">
                {col.links.map(([href, label]) => (
                  <li key={label}>
                    <Link href={href} className="group inline-flex items-center gap-1.5 py-3 text-[#eeebe3]/60 sm:py-0 transition-colors hover:text-white">
                      <span className="font-mono text-brand-400 opacity-0 transition-opacity group-hover:opacity-100">›</span>
                      {label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Khẳng định chủ quyền: giữ nguyên nội dung và màu cờ. */}
        <div className="flex flex-col gap-4 py-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="inline-flex items-center gap-2.5 text-[13px] font-bold">
            <span className="inline-flex h-4 w-6 items-center justify-center bg-[#DA251D]" aria-hidden="true">
              <svg viewBox="0 0 24 24" className="h-2.5 w-2.5 text-[#FFCD00]" fill="currentColor">
                <path d="m12 2 2.9 6.6 7.1.6-5.4 4.7 1.6 7L12 17.2 5.8 20.9l1.6-7L2 9.2l7.1-.6L12 2Z" />
              </svg>
            </span>
            {f.sovereignty}
          </p>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#eeebe3]/50">
            <span>{f.copyright}</span>
          </div>
        </div>
      </div>
      {/* Chữ ký khổng lồ cắt nửa dưới - trang kết thúc như gáy một cuốn sách. */}
      <p aria-hidden className="-mb-[0.14em] mt-4 select-none whitespace-nowrap px-2 text-center text-[8.4vw] font-black uppercase leading-none tracking-[-0.06em] text-brand-600">
        {t.home.brand}
      </p>
    </footer>
  );
}
