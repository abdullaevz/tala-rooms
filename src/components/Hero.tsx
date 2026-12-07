import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDownRight } from 'lucide-react';
import { useRef } from 'react';

interface HeroProps {
  onOpenReservation: () => void;
}

export function Hero({ onOpenReservation }: HeroProps) {
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end start'],
  });

  const imageY = useTransform(scrollYProgress, [0, 1], ['0%', '14%']);
  const imageScale = useTransform(scrollYProgress, [0, 1], [1.02, 1.1]);

  return (
    <section
      id="top"
      ref={containerRef}
      className="relative flex min-h-[100svh] w-full flex-col justify-end overflow-hidden bg-[#0E1310] text-[#F4EFE6]"
    >
      {/* Full-bleed twilight architectural plate */}
      <motion.div
        style={{ y: imageY, scale: imageScale }}
        className="pointer-events-none absolute inset-0"
      >
        <img
          src="/images/hero-estate.jpg"
          alt="TALA Rooms Hotel & Restaurant axşam memarlıq görünüşü"
          className="h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#0E1310] via-[#0E1310]/45 to-[#0E1310]/30" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#0E1310]/70 via-transparent to-transparent" />
      </motion.div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-14 pt-36 lg:px-10 lg:pb-20">
        <div className="grid items-end gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-[clamp(2.8rem,6.8vw,5.75rem)] font-light leading-[0.98] tracking-[-0.025em] text-[#F4EFE6]"
            >
              Dadlı yeməklər,
              <br />
              <span className="italic text-[#E4D5BC]">xoş anlar üçün.</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 max-w-xl text-[15px] leading-relaxed text-[#F4EFE6]/78 sm:text-base"
            >
              TALA Rooms Hotel &amp; Restaurant — Qafqaz dağlarının sakitliyi, əhəngdaşı və təbii
              ağac memarlığı, odun təndiri və ənənəvi Azərbaycan qonaqpərvərliyinin müasir ünvanı.
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9, delay: 0.24, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <a
                href="#menyu"
                className="inline-flex items-center gap-3 rounded-full bg-[#F4EFE6] px-7 py-3.5 text-[12px] font-semibold tracking-[0.14em] uppercase text-[#131A16] transition-all duration-300 hover:bg-[#C4A476] hover:text-[#0E1310]"
              >
                Menyunu Kəşf Et
                <ArrowDownRight className="h-4 w-4 stroke-[1.75]" />
              </a>
              <button
                type="button"
                onClick={onOpenReservation}
                className="inline-flex items-center justify-center rounded-full border border-[#F4EFE6]/35 px-7 py-3.5 text-[12px] font-medium tracking-[0.14em] uppercase text-[#F4EFE6] transition-colors duration-300 hover:border-[#C4A476] hover:text-[#C4A476] cursor-pointer"
              >
                Masa &amp; Otaq Rezervasiyası
              </button>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 0.35 }}
            className="hidden border-l border-[#F4EFE6]/20 pl-7 lg:col-span-4 lg:block"
          >
            <dl className="space-y-4 text-[13px]">
              <div className="flex items-baseline justify-between gap-4 border-b border-[#F4EFE6]/12 pb-3">
                <dt className="text-[#F4EFE6]/55">Restoran saatları</dt>
                <dd className="font-medium text-[#F4EFE6] tabular-price">08:00 — 01:00</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4 border-b border-[#F4EFE6]/12 pb-3">
                <dt className="text-[#F4EFE6]/55">Otel qəbulu</dt>
                <dd className="font-medium text-[#F4EFE6]">24 saat açıq</dd>
              </div>
              <div className="flex items-baseline justify-between gap-4">
                <dt className="text-[#F4EFE6]/55">Birbaşa xətt</dt>
                <dd className="font-medium text-[#E4D5BC] tabular-price">099 862 47 57</dd>
              </div>
            </dl>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
