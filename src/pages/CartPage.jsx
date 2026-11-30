import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ArrowRight,
  Award,
  BookOpen,
  Gift,
  Headphones,
  Minus,
  Plus,
  RefreshCw,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Tag,
  Trash2,
  X,
} from 'lucide-react';
import BreadcrumbBar from '../components/BreadcrumbBar';
import {
  ADDON_PRODUCTS,
  ALL_PRODUCTS,
  PRODUCTS,
  RELEASE_STATUS,
  formatVND,
  formatVNDShort,
} from '../data/products';
import { useCart } from '../context/CartContext';

export default function CartPage() {
  const {
    items,
    totalCount,
    totalPrice,
    earlyBirdSavings,
    promoInfo,
    promoDiscount,
    applyPromoCode,
    removePromoCode,
    orderNote,
    setOrderNote,
    addToCart,
    updateQuantity,
    removeFromCart,
    showToast,
  } = useCart();

  const [promoInput, setPromoInput] = useState('');
  const navigate = useNavigate();

  const finalTotal = Math.max(0, totalPrice - promoDiscount);
  const limitedProduct = PRODUCTS[0];
  const hasLimitedBoxset = items.some((item) => item.id === 'limited-boxset');

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (applyPromoCode(promoInput)) {
      setPromoInput('');
    }
  };

  return (
    <div className="paper-texture min-h-[75vh] bg-[#FAF5E6] pb-20 text-[#0F1D3A]">
      <BreadcrumbBar
        items={[
          { label: 'Cửa hàng', path: '/shop' },
          { label: 'Giỏ hàng' },
        ]}
      />

      <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 sm:pt-10 lg:px-8">
        {/* Header */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <h1 className="font-display text-3xl font-bold text-[#CA431C] sm:text-4xl">
              Giỏ hàng ấn phẩm di sản
            </h1>
            <button
              type="button"
              onClick={() => showToast('Đã đồng bộ giỏ hàng mới nhất.')}
              className="mt-3 inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#DDD0B4] bg-white px-3.5 py-1.5 text-xs font-semibold text-[#0F1D3A] shadow-2xs transition-colors hover:border-[#007889] hover:text-[#007889]"
            >
              <RefreshCw className="h-3.5 w-3.5" />
              <span>Cập nhật giỏ</span>
            </button>
          </div>
        </div>

        {/* Main 2-Column Layout */}
        <div className="mt-7 grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-start">
          {/* Left Column */}
          <div className="space-y-6 lg:col-span-8">
            {items.length === 0 ? (
              <div className="card-ceramic-shadow rounded-2xl border border-[#E5D7BA] bg-white p-10 text-center">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#F4EBCE] text-[#007889]">
                  <ShoppingBag className="h-7 w-7" />
                </div>
                <h2 className="mt-4 font-display text-xl font-bold text-[#0F1D3A]">
                  Giỏ hàng của bạn đang trống
                </h2>
                <p className="mx-auto mt-1.5 max-w-md text-xs leading-relaxed text-[#263754]">
                  Khám phá hai ấn bản sách Pop-up Thạch Loan Hoa Tích hoặc thêm các vật phẩm trưng bày bên dưới vào bộ sưu tập.
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <Link
                    to="/shop"
                    className="inline-flex items-center gap-2 rounded-full bg-[#CA431C] px-6 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#AE3715]"
                  >
                    <span>Khám phá cửa hàng</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => addToCart(limitedProduct, 1)}
                    className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#007889] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#007889] transition-colors hover:bg-[#007889] hover:text-white"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Thêm Bản giới hạn</span>
                  </button>
                </div>
              </div>
            ) : (
              <div className="space-y-4">
                {items.map((item) => {
                  const meta = ALL_PRODUCTS.find((p) => p.id === item.id) || {};
                  const specs = meta.specs || [];
                  const discountPct = meta.discountPercent;
                  const origPrice = meta.originalPrice || item.originalPrice || item.price;
                  const hasDiscount = origPrice > item.price;

                  return (
                    <motion.article
                      key={item.id}
                      layout
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="card-ceramic-shadow rounded-2xl border border-[#E5D7BA] bg-white p-4 sm:p-5"
                    >
                      <div className="flex flex-col gap-5 sm:flex-row">
                        {/* Image */}
                        <Link
                          to={`/product/${item.id}`}
                          className="relative shrink-0 overflow-hidden rounded-xl border border-[#E5D7BA] bg-[#EFE5CC] sm:w-44"
                        >
                          <img
                            src={item.image}
                            alt={item.name}
                            className="aspect-[4/3] h-full w-full object-cover sm:aspect-[4/4]"
                          />
                          {item.id === 'limited-boxset' && (
                            <span className="absolute top-2.5 left-2.5 rounded-full bg-[#CA431C] px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white shadow-xs">
                              BẢN GIỚI HẠN
                            </span>
                          )}
                        </Link>

                        {/* Details */}
                        <div className="flex flex-1 flex-col justify-between">
                          <div>
                            <div className="flex items-start justify-between gap-3">
                              <div>
                                <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#007889]">
                                  {item.edition}
                                </p>
                                <Link to={`/product/${item.id}`}>
                                  <h2 className="mt-0.5 font-display text-lg font-bold text-[#0F1D3A] transition-colors hover:text-[#CA431C] sm:text-xl">
                                    {item.fullName || meta.fullName || item.name}
                                  </h2>
                                </Link>
                              </div>

                              <button
                                type="button"
                                onClick={() => removeFromCart(item.id)}
                                aria-label={`Xóa ${item.name}`}
                                className="cursor-pointer rounded-full p-1.5 text-[#5A6D8C] transition-colors hover:bg-[#CA431C]/10 hover:text-[#CA431C]"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </div>

                            {/* Specs */}
                            {specs.length > 0 && (
                              <ul className="mt-3 space-y-1.5 text-xs text-[#263754]">
                                {specs.map((sp) => (
                                  <li key={sp.label} className="flex items-start gap-2">
                                    <span className="mt-1 h-1.5 w-1.5 shrink-0 rounded-full bg-[#CA431C]" />
                                    <span>
                                      <strong className="font-semibold text-[#0F1D3A]">
                                        {sp.label}:
                                      </strong>{' '}
                                      {sp.value}
                                    </span>
                                  </li>
                                ))}
                              </ul>
                            )}

                            {/* Privilege Banner */}
                            {meta.privilege && (
                              <div className="mt-3 inline-flex items-center gap-1.5 rounded-lg border border-[#EABC64]/50 bg-[#FDF5DC] px-3 py-1.5 text-[11px] font-medium text-[#CA431C]">
                                <Award className="h-3.5 w-3.5 shrink-0 text-[#CA431C]" />
                                <span>{meta.privilege}</span>
                              </div>
                            )}
                          </div>

                          {/* Quantity & Price Row */}
                          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[#F0E6CE] pt-3.5">
                            <div className="flex items-center gap-2.5">
                              <span className="text-xs text-[#3B4E6E]">Số lượng:</span>
                              <div className="inline-flex items-center rounded-full border border-[#D8CCB0] bg-[#FAF5E6]">
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(item.id, -1)}
                                  aria-label="Giảm số lượng"
                                  className="cursor-pointer px-2.5 py-1 text-[#0F1D3A] hover:text-[#CA431C]"
                                >
                                  <Minus className="h-3 w-3" />
                                </button>
                                <span className="min-w-[28px] text-center text-xs font-bold tabular-nums">
                                  {String(item.quantity).padStart(2, '0')}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(item.id, 1)}
                                  aria-label="Tăng số lượng"
                                  className="cursor-pointer px-2.5 py-1 text-[#0F1D3A] hover:text-[#CA431C]"
                                >
                                  <Plus className="h-3 w-3" />
                                </button>
                              </div>
                            </div>

                            <div className="text-right">
                              {hasDiscount && (
                                <div className="flex items-center justify-end gap-1.5 text-[11px]">
                                  <span className="text-[#5A6D8C] line-through">
                                    {formatVND(origPrice * item.quantity)}
                                  </span>
                                  {discountPct && (
                                    <span className="rounded bg-[#CA431C]/12 px-1.5 py-0.5 text-[10px] font-bold text-[#CA431C]">
                                      -{discountPct}%
                                    </span>
                                  )}
                                </div>
                              )}
                              <p className="font-display text-lg font-bold text-[#CA431C] sm:text-xl">
                                {formatVND(item.price * item.quantity)}
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </motion.article>
                  );
                })}
              </div>
            )}

            {/* Free Gift Pack Section */}
            {hasLimitedBoxset && (
              <section className="card-ceramic-shadow rounded-2xl border border-[#E5D7BA] bg-[#FAF5E6] p-5 sm:p-6">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#CA431C]/12 text-[#CA431C]">
                      <Gift className="h-4 w-4" />
                    </div>
                    <div>
                      <h2 className="font-display text-base font-bold text-[#0F1D3A]">
                        Bộ Quà Tặng (Đi Kèm Miễn Phí)
                      </h2>
                      <p className="text-[11px] text-[#3B4E6E]">
                        Dành riêng cho {RELEASE_STATUS.total} bản đầu, giá trị lên tới 450.000 VNĐ
                      </p>
                    </div>
                  </div>
                  <span className="rounded-full bg-[#CA431C] px-3 py-1 text-[10px] font-bold text-white">
                    0 VNĐ
                  </span>
                </div>

                <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                  {limitedProduct.gifts.map((gift, idx) => (
                    <div
                      key={gift.title}
                      className="flex items-start gap-3 rounded-xl border border-[#E6DAC0] bg-white p-3.5"
                    >
                      <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#007889]/10 text-[#007889]">
                        {idx === 3 ? (
                          <ShieldCheck className="h-4 w-4" />
                        ) : (
                          <BookOpen className="h-4 w-4" />
                        )}
                      </div>
                      <div>
                        <p className="text-xs font-bold text-[#0F1D3A]">
                          {gift.title}
                        </p>
                        <p className="mt-0.5 text-[11px] leading-snug text-[#263754]">
                          {gift.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Display Add-ons Section (Vật phẩm trưng bày) */}
            <section className="card-ceramic-shadow rounded-2xl border border-[#E5D7BA] bg-white p-5 sm:p-6">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <h2 className="font-display text-lg font-bold text-[#0F1D3A]">
                    Vật phẩm trưng bày
                  </h2>
                  <p className="text-[11px] text-[#3B4E6E]">
                    Các chi tiết chế tác mẫu &amp; gốm đồng bộ Không gian Thưởng lãm
                  </p>
                </div>
                <Link
                  to="/shop?cat=other"
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#007889] hover:text-[#CA431C]"
                >
                  <span>Xem toàn bộ</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                {ADDON_PRODUCTS.map((addon) => (
                  <div
                    key={addon.id}
                    className="group flex flex-col justify-between rounded-xl border border-[#E6DAC0] bg-[#FAF5E6]/75 p-3 transition-shadow hover:shadow-md"
                  >
                    <div>
                      <Link
                        to={`/product/${addon.id}`}
                        className="block overflow-hidden rounded-lg bg-[#EFE5CC]"
                      >
                        <img
                          src={addon.image}
                          alt={addon.name}
                          className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      </Link>
                      <h3 className="mt-2.5 line-clamp-2 text-xs font-bold leading-snug text-[#0F1D3A]">
                        {addon.name}
                      </h3>
                      <p className="mt-1 line-clamp-2 text-[11px] leading-snug text-[#3B4E6E]">
                        {addon.shopDesc}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between border-t border-[#E6DAC0] pt-2.5">
                      <span className="text-xs font-bold text-[#CA431C]">
                        {addon.shortPriceFormatted || formatVNDShort(addon.price)}
                      </span>
                      <button
                        type="button"
                        onClick={() => addToCart(addon, 1)}
                        className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#D8CCB0] bg-white px-2.5 py-1 text-[11px] font-semibold text-[#0F1D3A] transition-colors hover:border-[#CA431C] hover:bg-[#CA431C] hover:text-white"
                      >
                        <Plus className="h-3 w-3" />
                        <span>Thêm</span>
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Special Note Card */}
            <section className="card-ceramic-shadow rounded-2xl border border-[#E5D7BA] bg-white p-5 sm:p-6">
              <label
                htmlFor="cart-order-note"
                className="flex items-center gap-2 font-display text-sm font-bold text-[#0F1D3A]"
              >
                <Sparkles className="h-4 w-4 text-[#CA431C]" />
                <span>Ghi Chú Đặt Hàng &amp; Yêu Cầu Đặc Biệt</span>
              </label>
              <p className="mt-1 text-[11px] text-[#3B4E6E]">
                Ví dụ: Yêu cầu khắc tên người tặng, thời gian nhận ấn phẩm vào dịp lễ hội, hoặc chữ ký chúc mừng...
              </p>
              <textarea
                id="cart-order-note"
                rows={3}
                value={orderNote}
                onChange={(e) => setOrderNote(e.target.value)}
                placeholder="Vui lòng để lại lưu ý đặc biệt cho xưởng hoàn thiện tác phẩm của bạn..."
                className="mt-3 w-full rounded-xl border border-[#DDD0B4] bg-[#FAF5E6]/70 p-3.5 text-xs text-[#0F1D3A] placeholder:text-[#5A6D8C] focus:border-[#007889] focus:bg-white focus:outline-none"
              />
            </section>
          </div>

          {/* Right Column: Order Summary */}
          <aside className="space-y-5 lg:sticky lg:top-24 lg:col-span-4">
            <div className="card-ceramic-shadow rounded-2xl border border-[#E5D7BA] bg-white p-6">
              <h2 className="font-display text-xl font-bold text-[#0F1D3A]">
                Tóm Tắt Đơn Hàng
              </h2>
              <p className="mt-0.5 text-[11px] text-[#3B4E6E]">
                Hội đồng phát hành ấn bản số 1
              </p>

              <div className="mt-5 space-y-2.5 border-t border-[#EFE5CC] pt-4 text-xs">
                <div className="flex items-center justify-between text-[#263754]">
                  <span>Tạm tính ({totalCount} sản phẩm)</span>
                  <span className="font-semibold text-[#0F1D3A]">
                    {formatVND(totalPrice)}
                  </span>
                </div>

                {earlyBirdSavings > 0 && (
                  <div className="flex items-center justify-between text-[#263754]">
                    <span className="inline-flex items-center gap-1">
                      <Tag className="h-3 w-3 text-[#CA431C]" />
                      Tiết kiệm mở bán sớm
                    </span>
                    <span className="font-semibold text-[#CA431C]">
                      -{formatVND(earlyBirdSavings)}
                    </span>
                  </div>
                )}

                {hasLimitedBoxset && (
                  <div className="flex items-center justify-between text-[#263754]">
                    <span>Bộ quà tặng đi kèm</span>
                    <span className="font-semibold text-[#007889]">
                      Miễn phí (0 VNĐ)
                    </span>
                  </div>
                )}

                <div className="flex items-center justify-between text-[#263754]">
                  <span>Vận chuyển bảo đảm di sản</span>
                  <span className="font-semibold text-[#2FAF8E]">Miễn phí</span>
                </div>
              </div>

              {/* Applied Promo Pill */}
              {promoInfo && items.length > 0 && (
                <div className="mt-3.5 flex items-center justify-between rounded-xl border border-[#CA431C]/30 bg-[#CA431C]/8 px-3 py-2 text-xs">
                  <span className="inline-flex items-center gap-1.5 font-bold text-[#CA431C]">
                    <Tag className="h-3.5 w-3.5" />
                    {promoInfo.code}
                  </span>
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-[#CA431C]">
                      -{formatVND(promoDiscount)}
                    </span>
                    <button
                      type="button"
                      onClick={removePromoCode}
                      aria-label="Gỡ mã ưu đãi"
                      className="cursor-pointer rounded-full p-0.5 text-[#CA431C] hover:bg-[#CA431C]/15"
                    >
                      <X className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              )}

              {/* Promo Form */}
              <form onSubmit={handleApplyPromo} className="mt-4">
                <label
                  htmlFor="cart-promo"
                  className="block text-[11px] font-semibold text-[#263754]"
                >
                  Nhập mã tri ân bảo trợ (gợi ý: CHOLON2026)
                </label>
                <div className="mt-1.5 flex gap-2">
                  <input
                    id="cart-promo"
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Mã coupon hoặc thẻ hội viên..."
                    className="w-full rounded-xl border border-[#DDD0B4] bg-[#FAF5E6]/70 px-3 py-2 text-xs text-[#0F1D3A] placeholder:text-[#5A6D8C] focus:border-[#007889] focus:bg-white focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="shrink-0 cursor-pointer rounded-xl border border-[#D8CCB0] bg-[#FAF5E6] px-3.5 py-2 text-xs font-bold text-[#0F1D3A] transition-colors hover:border-[#007889] hover:text-[#007889]"
                  >
                    Áp dụng
                  </button>
                </div>
              </form>

              {/* Grand Total */}
              <div className="mt-5 border-t border-[#EFE5CC] pt-4">
                <div className="flex items-baseline justify-between">
                  <span className="text-sm font-bold text-[#0F1D3A]">
                    Tổng Thanh Toán:
                  </span>
                  <span className="font-display text-2xl font-bold text-[#CA431C]">
                    {formatVND(finalTotal)}
                  </span>
                </div>
                <p className="mt-1 text-[10px] text-[#3B4E6E]">
                  Đã bao gồm thuế VAT &amp; bảo hiểm nguyên vẹn mẫu gốm
                </p>
              </div>

              {/* Actions */}
              <div className="mt-5 space-y-2.5">
                <motion.button
                  whileHover={{ scale: items.length > 0 ? 1.015 : 1 }}
                  whileTap={{ scale: items.length > 0 ? 0.985 : 1 }}
                  type="button"
                  disabled={items.length === 0}
                  onClick={() => navigate('/checkout')}
                  className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#CA431C] py-3.5 text-xs font-semibold uppercase tracking-[0.08em] text-white shadow-md transition-colors hover:bg-[#AE3715] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  <span>TIẾN HÀNH ĐẶT HÀNG</span>
                  <ArrowRight className="h-4 w-4" />
                </motion.button>

                <Link
                  to="/shop"
                  className="inline-flex w-full items-center justify-center gap-1.5 rounded-full py-2 text-xs font-semibold text-[#263754] transition-colors hover:text-[#007889]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                  <span>Tiếp tục xem sách</span>
                </Link>
              </div>
            </div>

            {/* Quality Assurance Card */}
            <div className="rounded-2xl border border-[#DFC99B] bg-[#F4E7C8] p-5">
              <p className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-[0.12em] text-[#CA431C]">
                <ShieldCheck className="h-4 w-4 text-[#007889]" />
                <span>BẢO CHỨNG CHẤT LƯỢNG DỰ ÁN</span>
              </p>

              <ul className="mt-3.5 space-y-2.5 text-[11px] leading-relaxed text-[#0F1D3A]">
                <li className="flex items-start gap-2">
                  <RefreshCw className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#CA431C]" />
                  <span>
                    <strong>100% Đổi mới tức thì:</strong> Cam kết hoàn đổi không thu phí nếu tác phẩm bị cấn móp, bung nếp gấp hoặc bong sình giấy khi vận chuyển.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <ShieldCheck className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#007889]" />
                  <span>
                    <strong>Bảo mật 256-bit SSL:</strong> Mọi hóa đơn thanh toán qua cổng Napas, Visa, Mastercard, Apple Pay an toàn tuyệt đối.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <Headphones className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#007889]" />
                  <span>
                    <strong>Hỗ trợ trực tiếp từ nghệ nhân:</strong> Tư vấn bảo quản hợp lệ kỹ thuật qua số <strong>0288 190 888</strong> (08:30 - 21:00).
                  </span>
                </li>
              </ul>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
