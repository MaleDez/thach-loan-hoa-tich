import { useEffect, useRef, useState } from 'react';
import { motion, useInView } from 'framer-motion';
import { STATS_DATA } from '../../data/siteConfig';

function CountUpNumber({ target, suffix }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const duration = 1200;
    const start = performance.now();

    let frameId;
    const tick = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setCount(Math.round(eased * target));
      if (progress < 1) {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [inView, target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export default function StatsSection() {
  return (
    <section className="relative z-10 bg-[#FAF5E6] pb-14 sm:pb-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.55 }}
          className="card-ceramic-shadow grid grid-cols-2 divide-y divide-[#EAE0C8] rounded-2xl border border-[#E5D7BA] bg-white/95 py-6 sm:grid-cols-4 sm:divide-x sm:divide-y-0"
        >
          {STATS_DATA.map((stat) => (
            <div
              key={stat.label}
              className="flex flex-col items-center justify-center px-4 py-3 text-center sm:py-1"
            >
              <div className="font-display text-3xl font-bold text-[#1B3F8D] sm:text-[34px]">
                <CountUpNumber target={stat.value} suffix={stat.suffix} />
              </div>
              <p className="mt-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#3B4E6E]">
                {stat.label}
              </p>
            </div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
