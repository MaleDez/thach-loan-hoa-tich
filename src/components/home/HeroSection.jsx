import { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { BookOpen, Sparkles, Paintbrush, Scissors, ScanLine, Eye } from 'lucide-react';
import { ASSETS, HERO_DATA } from '../../data/siteConfig';

export default function HeroSection() {
  const containerRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 20 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 20 });

  const leftCardX = useTransform(smoothX, [-1, 1], [-12, 12]);
  const leftCardY = useTransform(smoothY, [-1, 1], [-8, 8]);
  const rightCardX = useTransform(smoothX, [-1, 1], [14, -14]);
  const rightCardY = useTransform(smoothY, [-1, 1], [-10, 10]);
  const bottomCardX = useTransform(smoothX, [-1, 1], [-8, 8]);
  const bottomCardY = useTransform(smoothY, [-1, 1], [10, -10]);

  const handleMouseMove = (e) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
    const y = ((e.clientY - rect.top) / rect.height) * 2 - 1;
    mouseX.set(x);
    mouseY.set(y);
  };

  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  const scrollToVersions = () => {
    const el = document.getElementById(HERO_DATA.primaryCta.targetId);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-[#FAF5E6] via-[#F4EBCE]/65 to-[#FAF5E6] pt-12 pb-10 sm:pt-16 sm:pb-14">
      {/* Subtle decorative radial glow */}
      <div
        className="pointer-events-none absolute top-10 left-1/2 h-[420px] w-[720px] -translate-x-1/2 rounded-full bg-[#EABC64]/15 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top Copy */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: 'easeOut' }}
          className="mx-auto max-w-3xl text-center"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#007889] sm:text-sm md:text-base lg:text-[17px]">
            {HERO_DATA.eyebrow}
          </p>

          <h1 className="mt-2 font-display text-4xl font-bold tracking-tight text-[#CA431C] sm:text-5xl lg:text-[56px] lg:leading-[1.12]">
            {HERO_DATA.title}
          </h1>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-[#263754] sm:text-[15px]">
            {HERO_DATA.description}
          </p>

          {/* CTA Buttons */}
          <div className="mt-7 flex flex-col items-center justify-center gap-3.5 sm:flex-row sm:gap-4">
            <motion.button
              whileHover={{ y: -2, scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={scrollToVersions}
              className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#CA431C] px-7 py-3 text-xs font-semibold uppercase tracking-[0.08em] text-white shadow-md transition-colors hover:bg-[#B23815] sm:w-auto"
            >
              <Sparkles className="h-4 w-4 text-[#EABC64]" />
              <span>{HERO_DATA.primaryCta.label}</span>
            </motion.button>

            <motion.div whileHover={{ y: -2 }} whileTap={{ scale: 0.98 }} className="w-full sm:w-auto">
              <Link
                to={HERO_DATA.secondaryCta.path}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full border-[1.5px] border-[#007889] bg-white/70 px-7 py-3 text-xs font-semibold uppercase tracking-[0.08em] text-[#007889] transition-colors hover:bg-[#007889] hover:text-white sm:w-auto"
              >
                <BookOpen className="h-4 w-4" />
                <span>{HERO_DATA.secondaryCta.label}</span>
              </Link>
            </motion.div>
          </div>
        </motion.div>

        {/* Large Pop-up Book Showcase */}
        <motion.div
          ref={containerRef}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.15, ease: 'easeOut' }}
          className="relative mx-auto mt-10 max-w-4xl sm:mt-12"
        >
          {/* Outer editorial cream frame */}
          <div className="roof-shadow relative rounded-[24px] border border-[#E5D7BA] bg-[#F7F0DC] p-3 sm:p-5">
            <div className="relative overflow-hidden rounded-[18px] bg-[#221A14]">
              <img
                src={ASSETS.heroPopupBook}
                alt="Mô phỏng sách Pop-up Thạch Loan Hoa Tích"
                className="aspect-[16/9] w-full object-cover transition-transform duration-700 hover:scale-[1.02]"
              />

              {/* Subtle top-right angle badge */}
              <div className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#1C1612]/75 px-3 py-1.5 text-[11px] font-medium text-[#FAF5E6] backdrop-blur-sm">
                <Eye className="h-3.5 w-3.5 text-[#EABC64]" />
                <span>{HERO_DATA.angleBadge}</span>
              </div>

              {/* Bottom-left AR Mode Floating Card inside frame on desktop */}
              <motion.div
                style={{ x: bottomCardX, y: bottomCardY }}
                className="hidden items-center gap-3 rounded-xl border border-[#E5D7BA]/80 bg-[#FAF5E6]/95 p-3 shadow-lg backdrop-blur-md lg:absolute lg:bottom-4 lg:left-4 lg:flex lg:max-w-xs"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#007889] text-white">
                  <ScanLine className="h-5 w-5" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-[#0F1D3A]">
                      {HERO_DATA.floatingCards[2].title}
                    </span>
                    <span className="rounded-full bg-[#2FAF8E]/15 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wider text-[#007889]">
                      {HERO_DATA.floatingCards[2].badge}
                    </span>
                  </div>
                  <p className="mt-0.5 text-[10px] leading-snug text-[#263754]">
                    {HERO_DATA.floatingCards[2].description}
                  </p>
                </div>
              </motion.div>
            </div>
          </div>

          {/* Floating Card Left (Desktop) */}
          <motion.div
            style={{ x: leftCardX, y: leftCardY }}
            animate={{ y: [0, -6, 0] }}
            transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden items-start gap-2.5 rounded-xl border border-[#E5D7BA] bg-white/95 p-3.5 shadow-lg backdrop-blur-sm lg:absolute lg:top-1/3 lg:-left-10 lg:flex lg:max-w-[205px]"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#CA431C]/10 text-[#CA431C]">
              <Paintbrush className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-xs font-bold text-[#0F1D3A]">
                {HERO_DATA.floatingCards[0].title}
              </h3>
              <p className="mt-0.5 text-[11px] leading-snug text-[#263754]">
                {HERO_DATA.floatingCards[0].description}
              </p>
            </div>
          </motion.div>

          {/* Floating Card Right (Desktop) */}
          <motion.div
            style={{ x: rightCardX, y: rightCardY }}
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
            className="hidden items-start gap-2.5 rounded-xl border border-[#E5D7BA] bg-white/95 p-3.5 shadow-lg backdrop-blur-sm lg:absolute lg:bottom-14 lg:-right-10 lg:flex lg:max-w-[210px]"
          >
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#007889]/10 text-[#007889]">
              <Scissors className="h-4 w-4" />
            </div>
            <div>
              <h3 className="text-xs font-bold text-[#0F1D3A]">
                {HERO_DATA.floatingCards[1].title}
              </h3>
              <p className="mt-0.5 text-[11px] leading-snug text-[#263754]">
                {HERO_DATA.floatingCards[1].description}
              </p>
            </div>
          </motion.div>

          {/* Mobile/Tablet Floating Cards Grid */}
          <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3 lg:hidden">
            <div className="flex items-start gap-2.5 rounded-xl border border-[#E5D7BA] bg-white p-3.5 shadow-xs">
              <Paintbrush className="mt-0.5 h-4 w-4 shrink-0 text-[#CA431C]" />
              <div>
                <h3 className="text-xs font-bold text-[#0F1D3A]">
                  {HERO_DATA.floatingCards[0].title}
                </h3>
                <p className="mt-0.5 text-[11px] text-[#263754]">
                  {HERO_DATA.floatingCards[0].description}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5 rounded-xl border border-[#E5D7BA] bg-white p-3.5 shadow-xs">
              <Scissors className="mt-0.5 h-4 w-4 shrink-0 text-[#007889]" />
              <div>
                <h3 className="text-xs font-bold text-[#0F1D3A]">
                  {HERO_DATA.floatingCards[1].title}
                </h3>
                <p className="mt-0.5 text-[11px] text-[#263754]">
                  {HERO_DATA.floatingCards[1].description}
                </p>
              </div>
            </div>
            <div className="flex items-start gap-2.5 rounded-xl border border-[#E5D7BA] bg-white p-3.5 shadow-xs">
              <ScanLine className="mt-0.5 h-4 w-4 shrink-0 text-[#007889]" />
              <div>
                <div className="flex items-center gap-1.5">
                  <h3 className="text-xs font-bold text-[#0F1D3A]">
                    {HERO_DATA.floatingCards[2].title}
                  </h3>
                  <span className="rounded-full bg-[#2FAF8E]/15 px-1.5 py-0.5 text-[9px] font-bold text-[#007889]">
                    {HERO_DATA.floatingCards[2].badge}
                  </span>
                </div>
                <p className="mt-0.5 text-[11px] text-[#263754]">
                  {HERO_DATA.floatingCards[2].description}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
