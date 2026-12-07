import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Calendar, MapPin, CheckCircle2, Ticket, X } from 'lucide-react';
import { EVENT_CONFIG } from '../../data/siteConfig';
import { useCart } from '../../context/CartContext';
import { sendEmailNotification } from '../../utils/emailClient';

function calculateTimeLeft(targetIso) {
  const diff = new Date(targetIso).getTime() - Date.now();
  if (diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0 };
  }
  return {
    days: Math.floor(diff / (1000 * 60 * 60 * 24)),
    hours: Math.floor((diff / (1000 * 60 * 60)) % 24),
    minutes: Math.floor((diff / (1000 * 60)) % 60),
    seconds: Math.floor((diff / 1000) % 60),
  };
}

const pad = (n) => String(n).padStart(2, '0');

export default function EventSection() {
  const { showToast } = useCart();
  const [timeLeft, setTimeLeft] = useState(() =>
    calculateTimeLeft(EVENT_CONFIG.targetDate)
  );
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [ticketModal, setTicketModal] = useState(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft(EVENT_CONFIG.targetDate));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleRegister = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    const isValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    if (!isValid) {
      setError('Vui lòng nhập đúng định dạng email (ví dụ: ten@email.com).');
      return;
    }
    setError('');
    const code = 'TLHT-' + Math.floor(1000 + Math.random() * 9000);
    setTicketModal({ email: trimmed, code });
    setEmail('');
    showToast('Đăng ký tham dự triển lãm thành công!');
    sendEmailNotification({
      type: 'ticket',
      email: trimmed,
      code,
      eventDate: EVENT_CONFIG.displayDate,
      eventLocation: EVENT_CONFIG.location,
    });
  };

  const timeBlocks = [
    { value: pad(timeLeft.days), label: 'NGÀY', accent: false },
    { value: pad(timeLeft.hours), label: 'GIỜ', accent: false },
    { value: pad(timeLeft.minutes), label: 'PHÚT', accent: false },
    { value: pad(timeLeft.seconds), label: 'GIÂY', accent: true },
  ];

  return (
    <section className="relative overflow-hidden bg-[#EAE0C8] py-16 sm:py-20">
      {/* Subtle architectural curve accent at top */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-3 bg-gradient-to-b from-black/5 to-transparent"
        aria-hidden="true"
      />

      <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#007889]">
            {EVENT_CONFIG.eyebrow}
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-[#CA431C] sm:text-4xl">
            {EVENT_CONFIG.title}
          </h2>

          {/* Date & Location */}
          <div className="mt-3 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs font-medium text-[#263754]">
            <span className="inline-flex items-center gap-1.5">
              <Calendar className="h-3.5 w-3.5 text-[#007889]" />
              {EVENT_CONFIG.displayDate}
            </span>
            <span className="hidden text-[#5A6D8C] sm:inline">•</span>
            <span className="inline-flex items-center gap-1.5 uppercase tracking-wide">
              <MapPin className="h-3.5 w-3.5 text-[#007889]" />
              {EVENT_CONFIG.location}
            </span>
          </div>
        </motion.div>

        {/* Countdown Grid */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, delay: 0.1 }}
          className="mx-auto mt-8 grid max-w-xl grid-cols-4 gap-3 sm:gap-4"
        >
          {timeBlocks.map((block) => (
            <div
              key={block.label}
              className="card-ceramic-shadow flex flex-col items-center justify-center rounded-2xl border border-[#DFD2B4] bg-[#FAF5E6] py-4 sm:py-5"
            >
              <span
                className={`font-display text-3xl font-bold tabular-nums sm:text-4xl ${
                  block.accent ? 'text-[#007889]' : 'text-[#CA431C]'
                }`}
              >
                {block.value}
              </span>
              <span className="mt-1 text-[10px] font-semibold uppercase tracking-[0.14em] text-[#3B4E6E]">
                {block.label}
              </span>
            </div>
          ))}
        </motion.div>

        {/* Free Exhibition Registration Card */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, delay: 0.18 }}
          className="card-ceramic-shadow mx-auto mt-8 max-w-xl rounded-2xl border border-[#DFD2B4] bg-[#FAF5E6] px-6 py-7 sm:px-8"
        >
          <h3 className="font-display text-lg font-bold text-[#CA431C] sm:text-xl">
            {EVENT_CONFIG.formTitle}
          </h3>
          <p className="mx-auto mt-1.5 max-w-lg whitespace-pre-line text-xs leading-relaxed text-[#263754]">
            {EVENT_CONFIG.formSubtitle}
          </p>

          <form
            onSubmit={handleRegister}
            noValidate
            className="mt-5 flex flex-col gap-2.5 sm:flex-row"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => {
                setEmail(e.target.value);
                if (error) setError('');
              }}
              placeholder={EVENT_CONFIG.inputPlaceholder}
              aria-label="Email đăng ký tham dự triển lãm"
              className="flex-1 rounded-full border border-[#D8CCB0] bg-[#F4EBCE]/60 px-5 py-3 text-xs text-[#0F1D3A] placeholder:text-[#5A6D8C] focus:border-[#007889] focus:bg-white focus:outline-none"
            />
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#CA431C] px-7 py-3 text-xs font-semibold uppercase tracking-[0.08em] text-white shadow-sm transition-colors hover:bg-[#AE3715]"
            >
              <Ticket className="h-3.5 w-3.5" />
              <span>{EVENT_CONFIG.buttonLabel}</span>
            </motion.button>
          </form>

          {error && (
            <p className="mt-2.5 text-left text-xs font-medium text-[#CA431C]">
              {error}
            </p>
          )}
        </motion.div>
      </div>

      {/* Registration Success Modal */}
      <AnimatePresence>
        {ticketModal && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1D3A]/45 p-4 backdrop-blur-xs"
            onClick={() => setTicketModal(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.92, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.92, y: 12 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md rounded-2xl border border-[#E5D7BA] bg-[#FAF5E6] p-7 text-center shadow-2xl"
            >
              <button
                onClick={() => setTicketModal(null)}
                className="absolute top-4 right-4 cursor-pointer rounded-full p-1 text-[#3B4E6E] hover:bg-black/5"
                aria-label="Đóng hộp thoại"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#2FAF8E]/15 text-[#2FAF8E]">
                <CheckCircle2 className="h-8 w-8" />
              </div>

              <h4 className="mt-4 font-display text-2xl font-bold text-[#CA431C]">
                Đăng Ký Thành Công
              </h4>
              <p className="mt-2 text-xs leading-relaxed text-[#263754]">
                Vé mời điện tử mô phỏng đã được ghi nhận cho{' '}
                <strong className="text-[#0F1D3A]">{ticketModal.email}</strong>. Hẹn gặp bạn tại sự kiện ra mắt sách Thạch Loan Hoa Tích!
              </p>

              <div className="mt-5 rounded-xl border border-dashed border-[#007889]/40 bg-white px-4 py-3">
                <p className="text-[10px] font-semibold uppercase tracking-[0.15em] text-[#007889]">
                  MÃ VÉ THAM DỰ DEMO
                </p>
                <p className="mt-1 font-display text-xl font-bold tracking-wider text-[#0F1D3A]">
                  {ticketModal.code}
                </p>
              </div>

              <button
                onClick={() => setTicketModal(null)}
                className="mt-6 w-full cursor-pointer rounded-full bg-[#007889] py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#006270]"
              >
                Đóng
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
