import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  Building2,
  Compass,
  Landmark,
  Layers,
  Palette,
  ScanLine,
  ScrollText,
  ShoppingCart,
  Sparkles,
  UserRound,
  Users,
} from 'lucide-react';
import BreadcrumbBar from '../components/BreadcrumbBar';
import {
  ABOUT_CTA,
  ABOUT_HERO,
  ABOUT_PARTNERS,
  ABOUT_PILLARS,
  ABOUT_STORY,
  ABOUT_TEAM,
} from '../data/aboutData';

const PILLAR_STYLES = {
  terracotta: {
    iconBg: 'bg-[#CA431C] text-white',
    stepColor: 'text-[#CA431C]',
    Icon: BookOpen,
  },
  teal: {
    iconBg: 'bg-[#007889] text-white',
    stepColor: 'text-[#007889]',
    Icon: Layers,
  },
  heritage: {
    iconBg: 'bg-[#1B3F8D] text-white',
    stepColor: 'text-[#1B3F8D]',
    Icon: ScanLine,
  },
};

const PARTNER_ICONS = [Landmark, Building2, ScrollText, Compass, Palette];

export default function AboutPage() {
  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="paper-texture bg-[#FAF5E6] text-[#0F1D3A]">
      <BreadcrumbBar
        items={[{ label: 'Về Dự Án' }]}
        rightContent={
          <span className="inline-flex items-center gap-2 font-medium text-[#263754]">
            <span className="h-2 w-2 rounded-full bg-[#CA431C]" />
            Hồ sơ dự án • Di sản Văn hóa Nam Bộ
          </span>
        }
      />

      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-[#FAF5E6] via-[#F4EBCE]/60 to-[#FAF5E6] pt-10 pb-14 sm:pt-14 sm:pb-18">
        <div
          className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[#EABC64]/15 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
            className="max-w-3xl"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-[#E5C996] bg-[#F5E6C4] px-3.5 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#CA431C]">
              <Sparkles className="h-3 w-3 text-[#CA431C]" />
              <span>{ABOUT_HERO.badge}</span>
            </div>

            <p className="mt-5 text-[11px] font-bold uppercase tracking-[0.18em] text-[#CA431C]">
              {ABOUT_HERO.eyebrow}
            </p>

            <h1 className="mt-2 font-display text-3xl font-bold tracking-tight text-[#0F1D3A] sm:text-5xl lg:text-[52px]">
              {ABOUT_HERO.titlePrefix}{' '}
              <span className="italic text-[#CA431C]">{ABOUT_HERO.titleHighlight}</span>
            </h1>

            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#263754] sm:text-[15px]">
              {ABOUT_HERO.description}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => scrollToSection('pillars')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#CA431C] px-6 py-3 text-xs font-semibold uppercase tracking-[0.08em] text-white shadow-md transition-colors hover:bg-[#AE3715]"
              >
                <span>KHÁM PHÁ 3 TRỤ CỘT</span>
                <ArrowDown className="h-3.5 w-3.5" />
              </motion.button>

              <motion.button
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => scrollToSection('team')}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#CA431C] bg-white/80 px-6 py-3 text-xs font-semibold uppercase tracking-[0.08em] text-[#CA431C] transition-colors hover:bg-[#CA431C] hover:text-white"
              >
                <Users className="h-3.5 w-3.5" />
                <span>ĐỘI NGŨ KIẾN TẠO</span>
              </motion.button>
            </div>
          </motion.div>

          {/* 4 Stat Cards */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.12 }}
            className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
          >
            {ABOUT_HERO.stats.map((stat) => (
              <div
                key={stat.label}
                className="card-ceramic-shadow rounded-2xl border border-[#E5D7BA] bg-white/95 p-5 transition-transform duration-300 hover:-translate-y-1"
              >
                <p className="font-display text-3xl font-bold text-[#CA431C] sm:text-4xl">
                  {stat.value}
                </p>
                <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.14em] text-[#007889]">
                  {stat.label}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#263754]">
                  {stat.desc}
                </p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Historical Context & Story Section */}
      <section className="bg-[#EFE4C8]/75 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="max-w-3xl"
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#CA431C]">
              {ABOUT_STORY.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold leading-snug text-[#0F1D3A] sm:text-3xl lg:text-4xl">
              {ABOUT_STORY.heading}
            </h2>
          </motion.div>

          <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch">
            {/* Left Story Card */}
            <motion.div
              initial={{ opacity: 0, y: 22 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55 }}
              className="card-ceramic-shadow flex flex-col justify-between rounded-2xl border border-[#E5D7BA] bg-white p-6 sm:p-8 lg:col-span-5"
            >
              <div>
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#CA431C]/12 text-[#CA431C]">
                  <Landmark className="h-5 w-5" />
                </div>
                <h3 className="mt-4 font-display text-xl font-bold text-[#CA431C]">
                  {ABOUT_STORY.cardTitle}
                </h3>
                <div className="mt-4 space-y-3.5 text-xs leading-relaxed text-[#0F1D3A] sm:text-[13px]">
                  {ABOUT_STORY.paragraphs.map((p, idx) => (
                    <p key={idx}>{p}</p>
                  ))}
                </div>
              </div>

              <div className="mt-6 border-t border-[#EAE0C8] pt-4">
                <Link
                  to="/preview"
                  className="inline-flex items-center gap-1.5 text-xs font-bold text-[#007889] transition-colors hover:text-[#CA431C]"
                >
                  <span>{ABOUT_STORY.ctaLabel}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            </motion.div>

            {/* Right Photos + Vision Card */}
            <div className="flex flex-col justify-between gap-5 lg:col-span-7">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {ABOUT_STORY.photos.map((photo, idx) => (
                  <motion.figure
                    key={photo.caption}
                    initial={{ opacity: 0, y: 22 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, amount: 0.2 }}
                    transition={{ duration: 0.55, delay: idx * 0.1 }}
                    className="group relative overflow-hidden rounded-2xl border border-[#DFD2B4] bg-[#221A14] shadow-md"
                  >
                    <img
                      src={photo.src}
                      alt={photo.caption}
                      className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#1C140F]/90 via-[#1C140F]/55 to-transparent px-4 pt-8 pb-3 text-[11px] font-medium text-[#FAF5E6]">
                      {photo.caption}
                    </figcaption>
                  </motion.figure>
                ))}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.55, delay: 0.15 }}
                className="rounded-2xl border border-[#DFC99B] bg-[#F4E7C8] p-6 shadow-xs"
              >
                <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#CA431C]">
                  {ABOUT_STORY.visionTitle}
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-[#0F1D3A] sm:text-[13px]">
                  {ABOUT_STORY.visionText}
                </p>
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* 3 Pillars Section */}
      <section id="pillars" className="bg-[#FAF5E6] py-16 sm:py-22">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="mx-auto max-w-2xl text-center"
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#CA431C]">
              {ABOUT_PILLARS.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#0F1D3A] sm:text-4xl">
              {ABOUT_PILLARS.heading}
            </h2>
            <p className="mt-3 text-xs leading-relaxed text-[#263754] sm:text-sm">
              {ABOUT_PILLARS.subtitle}
            </p>
          </motion.div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {ABOUT_PILLARS.items.map((item, idx) => {
              const style = PILLAR_STYLES[item.accent] || PILLAR_STYLES.terracotta;
              const Icon = style.Icon;
              return (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: idx * 0.1 }}
                  className="card-ceramic-shadow flex flex-col justify-between rounded-2xl border border-[#E5D7BA] bg-[#F7F0DC] p-6 sm:p-7"
                >
                  <div>
                    <div
                      className={`flex h-11 w-11 items-center justify-center rounded-full shadow-sm ${style.iconBg}`}
                    >
                      <Icon className="h-5 w-5" />
                    </div>
                    <p
                      className={`mt-5 text-[10px] font-bold uppercase tracking-[0.16em] ${style.stepColor}`}
                    >
                      {item.step}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-bold text-[#0F1D3A]">
                      {item.title}
                    </h3>
                    <p className="mt-3 text-xs leading-relaxed text-[#263754]">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t border-[#E2D4B7] pt-4">
                    <p className={`text-[10px] font-bold uppercase tracking-[0.12em] ${style.stepColor}`}>
                      {item.metaLabel}
                    </p>
                    <p className="mt-1 text-[10px] leading-relaxed text-[#3B4E6E]">
                      {item.metaValue}
                    </p>
                  </div>
                </motion.article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section id="team" className="bg-[#F4EBCE]/55 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="mx-auto max-w-2xl text-center"
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#CA431C]">
              {ABOUT_TEAM.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-3xl font-bold text-[#0F1D3A] sm:text-4xl">
              {ABOUT_TEAM.heading}
            </h2>
          </motion.div>

          <p className="mt-10 text-[11px] font-bold uppercase tracking-[0.16em] text-[#007889]">
            {ABOUT_TEAM.subheading}
          </p>

          <div className="mt-4 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {ABOUT_TEAM.members.map((member, idx) => (
              <motion.article
                key={member.name}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.08 }}
                className="group card-ceramic-shadow overflow-hidden rounded-2xl border border-[#E5D7BA] bg-[#FAF5E6] p-3.5 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                <div className="overflow-hidden rounded-xl bg-[#EFE5CC]">
                  {member.image ? (
                    <img
                      src={member.image}
                      alt={`${member.name} - ${member.role}`}
                      className="aspect-square w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex aspect-square w-full flex-col items-center justify-center bg-gradient-to-br from-[#F5EBD4] to-[#EAE0C6] p-4 text-center">
                      <div className="flex h-full w-full flex-col items-center justify-center rounded-lg border border-dashed border-[#007889]/30 bg-white/35">
                        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#007889]/10 text-[#007889]/70">
                          <UserRound className="h-7 w-7" />
                        </div>
                        <p className="mt-2.5 text-[11px] font-semibold text-[#3B4E6E]">
                          Chưa cập nhật ảnh
                        </p>
                      </div>
                    </div>
                  )}
                </div>
                <div className="px-1 pt-4 pb-1">
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#007889]">
                    {member.role}
                  </p>
                  <h3 className="mt-1 font-display text-lg font-bold text-[#CA431C]">
                    {member.name}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#263754]">
                    {member.bio}
                  </p>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* Partners & Bottom CTA */}
      <section className="bg-[#FAF5E6] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#007889]">
              {ABOUT_PARTNERS.eyebrow}
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#0F1D3A] sm:text-3xl">
              {ABOUT_PARTNERS.heading}
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
            {ABOUT_PARTNERS.items.map((partner, idx) => {
              const Icon = PARTNER_ICONS[idx % PARTNER_ICONS.length];
              return (
                <div
                  key={partner.name}
                  className="flex flex-col items-center rounded-2xl border border-[#E5D7BA] bg-white/90 px-4 py-5 text-center shadow-xs transition-colors hover:border-[#007889]/40"
                >
                  <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#F4EBCE] text-[#CA431C]">
                    <Icon className="h-4 w-4" />
                  </div>
                  <p className="mt-3 font-display text-xs font-bold text-[#0F1D3A]">
                    {partner.name}
                  </p>
                  <p className="mt-1 text-[10px] text-[#007889]">{partner.sub}</p>
                </div>
              );
            })}
          </div>

          {/* Bottom Pre-order CTA Card */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="relative mt-14 overflow-hidden rounded-3xl border border-[#DEC99A] bg-gradient-to-br from-[#F4E7C8] via-[#EFE0BC] to-[#E9D3A3] p-8 sm:p-12"
          >
            {/* Atmospheric Pop-up book image fading smoothly into the warm background */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-full md:w-[56%]"
              style={{
                maskImage:
                  'linear-gradient(to right, transparent 0%, rgba(0, 0, 0, 0.55) 32%, rgba(0, 0, 0, 1) 72%, rgba(0, 0, 0, 1) 100%)',
                WebkitMaskImage:
                  'linear-gradient(to right, transparent 0%, rgba(0, 0, 0, 0.55) 32%, rgba(0, 0, 0, 1) 72%, rgba(0, 0, 0, 1) 100%)',
              }}
            >
              <img
                src="/assets/book/hero-popup-book.jpg"
                alt=""
                className="h-full w-full object-cover object-center opacity-45 md:opacity-90"
              />
            </div>

            <div className="relative z-10 max-w-2xl">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-[#D4B47A] bg-[#FAF5E6]/85 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.12em] text-[#CA431C]">
                <Sparkles className="h-3 w-3 text-[#CA431C]" />
                <span>{ABOUT_CTA.badge}</span>
              </div>

              <h2 className="mt-4 font-display text-2xl font-bold leading-snug text-[#0F1D3A] sm:text-3xl lg:text-4xl">
                {ABOUT_CTA.heading}
              </h2>

              <p className="mt-3 text-xs leading-relaxed text-[#263754] sm:text-sm">
                {ABOUT_CTA.description}
              </p>

              <Link
                to="/shop"
                className="mt-6 inline-flex items-center gap-2 rounded-full bg-[#CA431C] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.08em] text-white shadow-md transition-colors hover:bg-[#AE3715]"
              >
                <ShoppingCart className="h-4 w-4" />
                <span>{ABOUT_CTA.buttonLabel}</span>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
