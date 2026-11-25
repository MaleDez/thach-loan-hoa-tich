import { useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ShoppingBag, User, Menu, X } from 'lucide-react';
import { ASSETS, NAV_LINKS } from '../data/siteConfig';
import { useCart } from '../context/CartContext';

export default function Header() {
  const { totalCount, openDrawer, showToast } = useCart();
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const handleBookNow = () => {
    setMobileOpen(false);
    if (location.pathname === '/') {
      const el = document.getElementById('versions');
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
        return;
      }
    }
    navigate('/shop');
  };

  return (
    <header className="sticky top-0 z-40 bg-[#CA431C] text-white shadow-md">
      <div className="mx-auto flex h-[72px] max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Left: Logo + Desktop Nav */}
        <div className="flex items-center gap-8 lg:gap-10">
          <Link
            to="/"
            className="flex shrink-0 items-center transition-transform duration-200 hover:scale-[1.03]"
            aria-label="Thạch Loan Hoa Tích - Trang chủ"
          >
            <img
              src={ASSETS.logoWhite}
              alt="Thạch Loan Hoa Tích"
              className="h-12 w-auto object-contain"
            />
          </Link>

          <nav className="hidden items-center gap-6 md:flex" aria-label="Điều hướng chính">
            {NAV_LINKS.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  className="group relative py-2 text-[12px] font-medium uppercase tracking-[0.08em] text-[#FAF5E6] transition-colors hover:text-white"
                >
                  <span>{item.label}</span>
                  {isActive ? (
                    <motion.span
                      layoutId="nav-underline"
                      className="absolute inset-x-0 bottom-0 h-[2px] rounded-full bg-[#EABC64]"
                      transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                    />
                  ) : (
                    <span className="absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 rounded-full bg-[#F4EBCE]/70 transition-transform duration-300 group-hover:scale-x-100" />
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Right: CTA + Icons */}
        <div className="flex items-center gap-3 sm:gap-4">
          <motion.button
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleBookNow}
            className="hidden cursor-pointer rounded-full bg-[#007889] px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.08em] text-white shadow-sm transition-colors hover:bg-[#006270] sm:inline-flex"
          >
            ĐẶT SÁCH NGAY
          </motion.button>

          <button
            onClick={openDrawer}
            className="relative flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#FAF5E6] transition-colors hover:bg-white/15 hover:text-white"
            aria-label={`Giỏ hàng (${totalCount} sản phẩm)`}
          >
            <ShoppingBag className="h-[18px] w-[18px]" />
            <span className="absolute -top-0.5 -right-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[#EABC64] px-1 text-[10px] font-bold text-[#1B3F8D]">
              {totalCount}
            </span>
          </button>

          <button
            onClick={() =>
              showToast('Chế độ trình bày đồ án: tài khoản khách đang hoạt động.')
            }
            className="hidden h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[#FAF5E6] transition-colors hover:bg-white/15 hover:text-white sm:flex"
            aria-label="Tài khoản"
          >
            <User className="h-[18px] w-[18px]" />
          </button>

          <button
            onClick={() => setMobileOpen((prev) => !prev)}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-white transition-colors hover:bg-white/15 md:hidden"
            aria-label="Mở menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="overflow-hidden border-t border-white/15 bg-[#B33915] md:hidden"
          >
            <div className="flex flex-col space-y-1 px-4 py-4">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    `rounded-lg px-3 py-2.5 text-xs font-medium uppercase tracking-wider transition-colors ${
                      isActive
                        ? 'bg-white/15 text-[#EABC64]'
                        : 'text-[#FAF5E6] hover:bg-white/10'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <button
                onClick={handleBookNow}
                className="mt-2 w-full cursor-pointer rounded-full bg-[#007889] py-2.5 text-xs font-semibold uppercase tracking-wider text-white"
              >
                ĐẶT SÁCH NGAY
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
