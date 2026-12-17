"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useI18n } from "@/lib/i18n/context";
import Logo from "@/components/Logo";
import PublicLeaderboardPreview from "@/components/login/PublicLeaderboardPreview";
import InteractiveKingdomPreview from "@/components/home/InteractiveKingdomPreview";
import { Reveal } from "@/components/ui/motion";
import { BAND, CropMarks, INK, PAPER, RULE, SheetHead } from "@/components/home/v2/kit";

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

  return (
    <section data-dbg="section#community" className={`border-b-2 ${RULE} ${PAPER} ${INK}`}>
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:py-20">
        {/* Chữ bên PHẢI trên desktop - section duy nhất đặt minh hoạ trước chữ. */}
        <Reveal className="min-w-0 lg:order-2 lg:col-span-4 lg:col-start-9">
          <SheetHead n={n} kicker={v.communityKicker} title={t.home.social.title} loading={v.loadCommunity} />
        </Reveal>

        <Reveal delay={150} y={26} className="min-w-0 lg:order-1 lg:col-span-7">
          <div className={`relative min-w-0 border-2 ${RULE} p-3 sm:p-4`}>
            <CropMarks className="border-brand-600" />
            <PublicLeaderboardPreview />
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
        </div>
        <Reveal y={30} className="relative mt-10 border-2 border-[#eeebe3] p-2 sm:p-3">
          <CropMarks className="border-brand-400" />
          <InteractiveKingdomPreview />
        </Reveal>
      </div>
    </section>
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
