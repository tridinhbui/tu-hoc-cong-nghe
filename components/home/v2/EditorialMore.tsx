"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, Plus } from "lucide-react";
import { useI18n } from "@/lib/i18n/context";
import { Scramble } from "@/components/ui/effects";
import { Magnetic, Reveal } from "@/components/ui/motion";
import { INK, Mono, PAPER, RULE, SheetHead } from "@/components/home/v2/kit";

/*
 * Các tờ bổ sung của trang chủ: câu hỏi hay gặp và thẻ mời bắt đầu. Cùng ngôn ngữ biên tập với kit.tsx - đường kẻ,
 * không bo góc, không bóng - và cùng luật chuyển động của components/ui/motion:
 * chỉ transform/opacity, giá trị động đi qua CSS variable, đứng yên khi
 * prefers-reduced-motion.
 */

function prefersReduced() {
  return typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

/* ───────────────────────── THANH TIẾN ĐỘ CUỘN ───────────────────────── */

/** Vạch xanh mảnh ở mép trên, dài ra theo phần trang đã đọc. */
export function ScrollProgress() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const el = ref.current;
    if (!el || prefersReduced()) return;
    let raf = 0;
    const paint = () => {
      raf = 0;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
      el.style.transform = `scaleX(${p.toFixed(4)})`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };
    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);
  return (
    <div aria-hidden className="pointer-events-none fixed inset-x-0 top-0 z-50 h-[3px]">
      <div ref={ref} className="h-full origin-left scale-x-0 bg-brand-600 will-change-transform dark:bg-brand-400" />
    </div>
  );
}

/* ───────────────────────── CÂU HỎI HAY GẶP ───────────────────────── */

export function EditorialFaq({ n }: { n: number }) {
  const { t } = useI18n();
  const v = t.home.v2;
  const [open, setOpen] = useState(0);

  return (
    <section data-dbg="section#faq" className={`border-b-2 ${RULE} ${PAPER} ${INK}`}>
      <div className="mx-auto grid max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-8 lg:py-20">
        <Reveal className="min-w-0 lg:col-span-4">
          <SheetHead n={n} kicker={v.faqKicker} title={v.faqTitle} loading={v.loadFaq} />
          <p className="mt-6 text-[14px] font-semibold opacity-70">{v.faqStillAsking}</p>
          <a
            href="https://www.facebook.com/groups/4402614233328401"
            target="_blank"
            rel="noopener noreferrer"
            className="thcn-ul mt-2 inline-flex min-h-11 items-center gap-2 text-sm font-bold underline-offset-4 hover:underline"
          >
            {v.faqAskCta}
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </Reveal>

        <Reveal delay={120} y={24} className="min-w-0 lg:col-span-8">
          <ul className={`border-t-2 ${RULE}`}>
            {v.faqItems.map((item, i) => {
              const on = open === i;
              return (
                <li key={item.q} className={`border-b ${RULE}`}>
                  <button
                    type="button"
                    aria-expanded={on}
                    aria-controls={`faq-panel-${i}`}
                    onClick={() => setOpen(on ? -1 : i)}
                    className={`group flex min-h-14 w-full items-center gap-4 py-4 pr-1 text-left transition-colors ${
                      on ? "text-accent-strong" : "hover:text-accent-strong"
                    }`}
                  >
                    <Mono className="w-7 shrink-0 opacity-50">{String(i + 1).padStart(2, "0")}</Mono>
                    <span className="min-w-0 flex-1 text-lg font-black leading-snug tracking-tight sm:text-xl">{item.q}</span>
                    <Plus
                      aria-hidden
                      className={`h-5 w-5 shrink-0 transition-transform duration-300 ${on ? "rotate-45" : ""}`}
                    />
                  </button>
                  {/* Mở bằng grid-template-rows 0fr -> 1fr: không cần đo chiều cao. */}
                  <div
                    id={`faq-panel-${i}`}
                    role="region"
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="max-w-2xl pb-5 pl-11 pr-4 text-[15px] leading-7 opacity-80">{item.a}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}

/* ───────────────────────── THẺ MỜI BẮT ĐẦU ───────────────────────── */

/**
 * Dải xanh cuối trang: chữ BẮT ĐẦU tràn mép, trôi chậm theo scroll, kèm hai
 * lối - tạo tài khoản, hoặc đọc thử một bài trước.
 */
export function EditorialFinalCta({ previewHref }: { previewHref: string }) {
  const { t } = useI18n();
  const v = t.home.v2;
  const wordRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const el = wordRef.current;
    if (!el || prefersReduced()) return;
    let raf = 0;
    const paint = () => {
      raf = 0;
      const r = el.getBoundingClientRect();
      const k = (window.innerHeight - r.top) / (window.innerHeight + r.height);
      el.style.transform = `translate3d(${((k - 0.5) * -6).toFixed(2)}vw, 0, 0)`;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(paint);
    };
    paint();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <section data-dbg="section#start" className={`relative overflow-hidden border-b-2 ${RULE} bg-brand-600 text-white`}>
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <p ref={wordRef} className="whitespace-nowrap text-[24vw] font-black uppercase leading-[0.85] tracking-[-0.06em] will-change-transform lg:text-[17rem]">
          <Scramble text={v.ctaBig} duration={900} />
        </p>
        <div className="mt-8 flex flex-col gap-6 border-t-2 border-white pt-6 lg:flex-row lg:items-center lg:justify-between">
          <p className="max-w-md text-lg font-semibold leading-snug">{v.ctaBigSub}</p>
          <div className="flex flex-wrap items-stretch gap-0">
            <Magnetic>
              <Link
                href="/login?mode=signup"
                className="thcn-glitch thcn-press group inline-flex items-center justify-center gap-3 bg-[#0d0e11] px-7 py-4 text-[15px] font-black uppercase tracking-wide text-white transition-colors hover:bg-white hover:text-[#0d0e11]"
              >
                {t.home.vision.cta}
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </Magnetic>
            <Link
              href={previewHref}
              className="thcn-press inline-flex items-center gap-2 border-2 border-white px-5 py-[14px] text-[14px] font-bold transition-colors hover:bg-white hover:text-brand-700"
            >
              {v.ctaSecondaryBig}
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
