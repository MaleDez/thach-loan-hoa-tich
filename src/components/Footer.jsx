import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BadgeCheck, ArrowRight } from 'lucide-react';
import { ASSETS, FOOTER_DATA } from '../data/siteConfig';
import { useCart } from '../context/CartContext';
import { sendEmailNotification } from '../utils/emailClient';

export default function Footer() {
  const { showToast } = useCart();
  const [email, setEmail] = useState('');

  const handleNewsletter = (e) => {
    e.preventDefault();
    const trimmed = email.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    if (!valid) {
      showToast('Vui lòng nhập địa chỉ email hợp lệ.', 'error');
      return;
    }
    setEmail('');
    showToast('Đã đăng ký nhận Bản Tin Di Sản thành công!');
    sendEmailNotification({
      type: 'newsletter',
      email: trimmed,
    });
  };

  return (
    <footer className="relative bg-[#E7DCC0] text-[#0F1D3A]">
      {/* Top heritage multi-tone ceramic border */}
      <div className="h-2.5 w-full bg-gradient-to-r from-[#CA431C] via-[#007889] via-50% to-[#1B3F8D]" />

      <div className="mx-auto max-w-6xl px-4 pt-12 pb-6 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Column 1: Logo & Intro */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-block">
              <img
                src={ASSETS.logoPrimary}
                alt="Thạch Loan Hoa Tích"
                className="h-24 w-auto object-contain sm:h-28"
              />
            </Link>
            <p className="mt-3 max-w-[270px] text-[13px] leading-[1.65] text-[#263754]">
              {FOOTER_DATA.description}
            </p>
          </div>

          {/* Column 2: Explore */}
          <div className="lg:col-span-2">
            <h3 className="text-[13px] font-bold uppercase tracking-[0.06em] text-[#007889]">
              KHÁM PHÁ
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_DATA.exploreLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-[13px] text-[#263754] transition-colors hover:text-[#CA431C]"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Partners */}
          <div className="lg:col-span-3">
            <h3 className="text-[13px] font-bold uppercase tracking-[0.06em] text-[#007889]">
              ĐỐI TÁC VĂN HÓA &amp; HỘI QUÁN
            </h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_DATA.partners.map((partner) => (
                <li
                  key={partner}
                  className="flex items-start gap-2 text-[13px] text-[#263754]"
                >
                  <BadgeCheck className="mt-0.5 h-4 w-4 shrink-0 text-[#CA431C]" />
                  <span>{partner}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4: Newsletter */}
          <div className="lg:col-span-3">
            <h3 className="text-[13px] font-bold uppercase tracking-[0.06em] text-[#007889]">
              {FOOTER_DATA.newsletterTitle}
            </h3>
            <p className="mt-4 text-[13px] leading-[1.6] text-[#263754]">
              {FOOTER_DATA.newsletterDesc}
            </p>
            <form
              onSubmit={handleNewsletter}
              className="mt-4 flex items-center rounded-full border border-[#D4C4A0] bg-white p-1.5 pl-4 shadow-2xs focus-within:border-[#007889]"
            >
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Email"
                aria-label="Email nhận bản tin di sản"
                className="w-full min-w-0 bg-transparent text-xs text-[#0F1D3A] placeholder:text-[#5A6D8C] focus:outline-none"
              />
              <button
                type="submit"
                className="inline-flex shrink-0 cursor-pointer items-center gap-1 rounded-full bg-[#CA431C] px-4 py-1.5 text-[11px] font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#AE3715]"
              >
                <span>ĐĂNG KÝ</span>
                <ArrowRight className="h-3 w-3" />
              </button>
            </form>
            <p className="mt-2 text-[10px] text-[#3B4E6E]">
              Bảo mật thông tin - Gửi thư thông báo khi ra mắt
            </p>
          </div>
        </div>
      </div>

      {/* Bottom decorative ceramic pattern band with copyright */}
      <div className="relative flex min-h-[140px] items-center overflow-hidden py-8 sm:min-h-[164px]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-20"
          style={{
            backgroundImage: `url(${ASSETS.footerPatternTile})`,
            backgroundRepeat: 'repeat-x',
            backgroundPosition: 'left center',
            backgroundSize: 'auto 100%',
          }}
        />

        {/* Copyright & Policy row */}
        <div className="relative z-10 mx-auto flex w-full max-w-6xl flex-col items-center justify-between gap-3 px-4 py-2 text-xs font-semibold text-[#0F1D3A] sm:flex-row sm:px-6 lg:px-8">
          <p>{FOOTER_DATA.copyright}</p>
          <div className="flex items-center gap-6">
            <button
              type="button"
              onClick={() =>
                showToast(
                  'Điều khoản & Bản quyền tư liệu: Phiên bản demo phục vụ bảo vệ đồ án.'
                )
              }
              className="cursor-pointer transition-colors hover:text-[#CA431C]"
            >
              Điều khoản &amp; Bản quyền tư liệu
            </button>
            <button
              type="button"
              onClick={() =>
                showToast(
                  'Chính sách số hóa di sản: Không thu thập hay gửi dữ liệu ra ngoài.'
                )
              }
              className="cursor-pointer transition-colors hover:text-[#CA431C]"
            >
              Chính sách số hóa di sản
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
