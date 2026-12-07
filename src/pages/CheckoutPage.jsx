import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  BookOpen,
  CheckCircle2,
  CreditCard,
  Gift,
  HelpCircle,
  Lock,
  Phone,
  Plus,
  QrCode,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Tag,
  Truck,
  Wallet,
} from 'lucide-react';
import BreadcrumbBar from '../components/BreadcrumbBar';
import { PRODUCTS, RELEASE_STATUS, formatVND } from '../data/products';
import { VIETNAM_PROVINCES as CITIES } from '../data/vietnamProvinces';
import { useCart } from '../context/CartContext';
import { sendEmailNotification } from '../utils/emailClient';

const FAQS = [
  {
    q: 'Thời gian nhận sách dự kiến?',
    a: 'Các ấn bản pop-up đợt 1 sẽ bắt đầu chuyển phát đến tay quý độc giả từ ngày 15 tháng sau, ngay trước lễ khai mạc sự kiện ra mắt 3 ngày.',
  },
  {
    q: 'Trải nghiệm AR hoạt động ra sao?',
    a: 'Bạn không cần tải ứng dụng phức tạp. Chỉ cần dùng camera điện thoại quét mã QR trong trang sách để kích hoạt mô hình 3D AR trên WebGL.',
  },
  {
    q: 'Tôi có thể xem trực tiếp trước khi mua?',
    a: 'Quý bạn có thể đến quầy tư liệu tại Hội quán Tuệ Thành (Chùa Bà • Quận 5) để chạm thử bản mẫu pop-up hoàn thiện trước khi quyết định sưu tập.',
  },
  {
    q: 'Chính sách bảo hành nếp gấp?',
    a: 'Toàn bộ cơ cấu lớp gấp bằng giấy Eco-mile elegant bright 300gsm được bảo hành nếp gấp tự nhiên 12 tháng. Đội ngũ sản xuất hỗ trợ nẹp sửa miễn phí.',
  },
];

function DecorativeVietQR() {
  const cells = [
    1, 1, 1, 0, 1, 0, 1, 1, 1,
    1, 0, 1, 1, 0, 1, 1, 0, 1,
    1, 1, 1, 0, 1, 1, 1, 1, 1,
    0, 1, 0, 1, 0, 1, 0, 0, 1,
    1, 0, 1, 1, 1, 0, 1, 1, 0,
    0, 1, 1, 0, 1, 1, 0, 1, 0,
    1, 1, 1, 0, 1, 0, 1, 0, 1,
    1, 0, 1, 1, 0, 1, 0, 1, 1,
    1, 1, 1, 0, 1, 1, 1, 0, 1,
  ];
  return (
    <div className="grid h-16 w-16 shrink-0 grid-cols-9 gap-[1.5px] rounded-lg border border-[#D8CCB0] bg-white p-1.5">
      {cells.map((active, i) => (
        <span
          key={i}
          className={active ? 'rounded-[1px] bg-[#1B3F8D]' : 'bg-transparent'}
        />
      ))}
    </div>
  );
}

export default function CheckoutPage() {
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
    clearCart,
    showToast,
  } = useCart();

  const [form, setForm] = useState({
    fullName: '',
    phone: '',
    email: '',
    city: 'TP. Hồ Chí Minh',
    district: 'Quận 5 (Khu Chợ Lớn)',
    address: '',
  });
  const [errors, setErrors] = useState({});
  const [shippingMethod, setShippingMethod] = useState('standard');
  const [paymentMethod, setPaymentMethod] = useState('vietqr');
  const [promoInput, setPromoInput] = useState('');
  const [completedOrder, setCompletedOrder] = useState(null);

  const shippingFee = shippingMethod === 'express' ? 50000 : 0;
  const finalTotal = Math.max(0, totalPrice + shippingFee - promoDiscount);
  const hasLimitedBoxset = items.some((i) => i.id === 'limited-boxset');
  const limitedProduct = PRODUCTS[0];

  const handleFieldChange = (field, value) => {
    setForm((prev) => {
      const next = { ...prev, [field]: value };
      if (field === 'city') {
        next.district = CITIES[value]?.[0] || '';
      }
      return next;
    });
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!form.fullName.trim()) {
      nextErrors.fullName = 'Vui lòng nhập họ và tên người nhận.';
    }
    if (!/^[0-9+\s().-]{8,15}$/.test(form.phone.trim())) {
      nextErrors.phone = 'Số điện thoại liên lạc chưa hợp lệ.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = 'Vui lòng nhập email hợp lệ để nhận xác nhận đơn hàng.';
    }
    if (!form.address.trim()) {
      nextErrors.address = 'Vui lòng nhập địa chỉ nhận sách chi tiết.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (items.length === 0) {
      showToast('Giỏ hàng đang trống. Hãy chọn ít nhất 1 ấn phẩm.', 'error');
      return;
    }
    if (!validate()) {
      showToast('Vui lòng kiểm tra lại các trường thông tin bắt buộc.', 'error');
      return;
    }

    const orderCode = 'TLHT-2026-' + Math.floor(1000 + Math.random() * 9000);

    const orderSnapshot = [...items];
    const totalSnapshot = finalTotal;
    setCompletedOrder({
      orderCode,
      recipient: { ...form },
      note: orderNote,
      shippingMethod,
      paymentMethod,
      items: orderSnapshot,
      finalTotal: totalSnapshot,
    });
    clearCart();
    showToast('Đặt trước ấn phẩm mô phỏng thành công!');
    window.scrollTo({ top: 0, behavior: 'smooth' });
    sendEmailNotification({
      type: 'order',
      email: form.email.trim(),
      fullName: form.fullName.trim(),
      phone: form.phone.trim(),
      address: form.address.trim(),
      district: form.district,
      city: form.city,
      orderCode,
      items: orderSnapshot.map((i) => ({
        name: i.name,
        quantity: i.quantity,
        price: i.price,
      })),
      finalTotal: totalSnapshot,
    });
  };

  const handleApplyPromo = (e) => {
    e.preventDefault();
    if (applyPromoCode(promoInput)) {
      setPromoInput('');
    }
  };

  if (completedOrder) {
    return (
      <div className="paper-texture min-h-[75vh] bg-[#FAF5E6] pb-20 text-[#0F1D3A]">
        <BreadcrumbBar
          items={[
            { label: 'Cửa hàng', path: '/shop' },
            { label: 'Giỏ hàng', path: '/cart' },
            { label: 'Hoàn tất đặt trước' },
          ]}
        />

        <div className="mx-auto max-w-3xl px-4 pt-12 sm:px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="card-ceramic-shadow rounded-3xl border border-[#E5D7BA] bg-white p-8 text-center sm:p-10"
          >
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#2FAF8E]/15 text-[#2FAF8E]">
              <CheckCircle2 className="h-9 w-9" />
            </div>

            <p className="mt-4 text-[11px] font-bold uppercase tracking-[0.18em] text-[#007889]">
              XÁC NHẬN ĐẶT HÀNG MÔ PHỎNG
            </p>
            <h1 className="mt-1 font-display text-3xl font-bold text-[#CA431C]">
              Cảm ơn bạn đã đồng hành cùng di sản!
            </h1>
            <p className="mx-auto mt-2 max-w-lg text-xs leading-relaxed text-[#263754]">
              Đơn đặt trước ấn phẩm <strong>Thạch Loan Hoa Tích</strong> của{' '}
              <strong>{completedOrder.recipient.fullName}</strong> đã được ghi nhận trong phiên trình diễn đồ án (không phát sinh giao dịch thật).
            </p>

            <div className="mx-auto mt-6 max-w-sm">
              <div className="rounded-2xl border border-dashed border-[#007889]/40 bg-[#FAF5E6] p-4">
                <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#007889]">
                  MÃ ĐƠN HÀNG MÔ PHỎNG
                </p>
                <p className="mt-1 font-display text-xl font-bold text-[#0F1D3A]">
                  {completedOrder.orderCode}
                </p>
              </div>
            </div>

            <div className="mt-6 rounded-2xl border border-[#EAE0C8] bg-[#FAF5E6]/60 p-5 text-left text-xs text-[#0F1D3A]">
              <p className="font-bold text-[#0F1D3A]">Thông tin giao nhận:</p>
              <p className="mt-1">
                {completedOrder.recipient.fullName} • {completedOrder.recipient.phone} •{' '}
                {completedOrder.recipient.email}
              </p>
              <p className="mt-1">
                {completedOrder.recipient.address}, {completedOrder.recipient.district},{' '}
                {completedOrder.recipient.city}
              </p>
              <div className="mt-3 flex items-center justify-between border-t border-[#E5D7BA] pt-3 font-bold">
                <span>Tổng giá trị đơn hàng:</span>
                <span className="text-base text-[#CA431C]">
                  {formatVND(completedOrder.finalTotal)}
                </span>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap justify-center gap-3">
              <Link
                to="/"
                className="rounded-full bg-[#CA431C] px-7 py-3 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#AE3715]"
              >
                Quay lại Trang chủ
              </Link>
              <Link
                to="/preview"
                className="rounded-full border border-[#007889] px-7 py-3 text-xs font-semibold uppercase tracking-wider text-[#007889] transition-colors hover:bg-[#007889] hover:text-white"
              >
                Đọc thử ấn phẩm
              </Link>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  return (
    <div className="paper-texture min-h-[75vh] bg-[#FAF5E6] pb-20 text-[#0F1D3A]">
      <BreadcrumbBar
        items={[
          { label: 'Cửa hàng', path: '/shop' },
          { label: 'Giỏ hàng', path: '/cart' },
          { label: 'Thanh toán' },
        ]}
      />

      <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 sm:pt-10 lg:px-8">
        {/* Top Heading + Release Status Box */}
        <div className="flex flex-col justify-between gap-5 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-1.5 rounded-full border border-[#DFC99B] bg-[#F5E8CA] px-3 py-1 text-[10px] font-bold uppercase tracking-[0.14em] text-[#CA431C]">
              <Sparkles className="h-3 w-3 text-[#CA431C]" />
              <span>THỦ TỤC SƯU TẦM ẤN PHẨM SỐ HÓA</span>
            </div>
            <h1 className="mt-3 font-display text-3xl font-bold leading-tight text-[#0F1D3A] sm:text-4xl">
              Hoàn tất đặt trước ấn phẩm di sản
              <span className="block text-[#CA431C]">Thạch Loan Hoa Tích</span>
            </h1>
            <p className="mt-2 text-xs leading-relaxed text-[#263754] sm:text-[13px]">
              Mỗi ấn bản pop-up được chế tác thủ công bằng giấy mỹ thuật bồi gắn lụa, liên kết cùng hệ sinh thái 3D AR tái hiện nguyên mẫu tiếu tượng gốm nóc Hội quán Chợ Lớn thế kỷ XIX.
            </p>
          </div>

          <div className="flex shrink-0 items-center gap-3 rounded-2xl border border-[#DFC99B] bg-[#F7EED8] px-4 py-3 shadow-xs">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-[#007889]/12 text-[#007889]">
              <BookOpen className="h-4 w-4" />
            </div>
            <div>
              <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#007889]">
                {RELEASE_STATUS.batch}
              </p>
              <p className="font-display text-sm font-bold text-[#0F1D3A]">
                Chỉ còn {RELEASE_STATUS.remaining} / {RELEASE_STATUS.total} bản
              </p>
            </div>
          </div>
        </div>

        {/* Empty Cart Helper Banner */}
        {items.length === 0 && (
          <div className="mt-7 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#E5C996] bg-[#FDF5DC] p-5">
            <div>
              <p className="font-display text-base font-bold text-[#0F1D3A]">
                Giỏ hàng hiện chưa có ấn phẩm nào
              </p>
              <p className="text-xs text-[#263754]">
                Thêm nhanh một ấn bản hoặc quay lại cửa hàng để lựa chọn trước khi xác nhận đơn.
              </p>
            </div>
            <div className="flex flex-wrap gap-2.5">
              <button
                type="button"
                onClick={() => addToCart(limitedProduct, 1)}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[#CA431C] px-4 py-2 text-xs font-semibold text-white hover:bg-[#AE3715]"
              >
                <Plus className="h-3.5 w-3.5" />
                <span>Thêm Bản giới hạn</span>
              </button>
              <Link
                to="/shop"
                className="rounded-full border border-[#007889] bg-white px-4 py-2 text-xs font-semibold text-[#007889] hover:bg-[#007889] hover:text-white"
              >
                Đến Cửa hàng
              </Link>
            </div>
          </div>
        )}

        {/* Main 2-Column Checkout Form */}
        <form
          onSubmit={handleSubmit}
          noValidate
          className="mt-8 grid grid-cols-1 gap-7 lg:grid-cols-12 lg:items-start"
        >
          {/* Left Column: 3 Steps */}
          <div className="space-y-6 lg:col-span-7">
            {/* Step 1: Recipient Info */}
            <section className="card-ceramic-shadow rounded-2xl border border-[#E5D7BA] bg-white p-5 sm:p-7">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#CA431C] text-xs font-bold text-white">
                    1
                  </span>
                  <h2 className="font-display text-lg font-bold text-[#0F1D3A]">
                    Thông tin nhận sách &amp; liên hệ
                  </h2>
                </div>
                <span className="inline-flex items-center gap-1 rounded-full bg-[#1B3F8D]/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#1B3F8D]">
                  <Lock className="h-3 w-3" />
                  BẢO MẬT SSL 256-BIT
                </span>
              </div>

              <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="co-fullname"
                    className="block text-[10px] font-bold uppercase tracking-wider text-[#0F1D3A]"
                  >
                    HỌ VÀ TÊN NGƯỜI NHẬN *
                  </label>
                  <input
                    id="co-fullname"
                    type="text"
                    value={form.fullName}
                    onChange={(e) => handleFieldChange('fullName', e.target.value)}
                    placeholder="Nguyễn Văn An"
                    className={`mt-1.5 w-full rounded-xl border bg-[#FAF5E6]/85 px-3.5 py-2.5 text-xs text-[#0F1D3A] placeholder:text-[#5A6D8C] focus:bg-white focus:outline-none ${
                      errors.fullName
                        ? 'border-[#CA431C]'
                        : 'border-[#DDD0B4] focus:border-[#007889]'
                    }`}
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-[11px] text-[#CA431C]">{errors.fullName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="co-phone"
                    className="block text-[10px] font-bold uppercase tracking-wider text-[#0F1D3A]"
                  >
                    SỐ ĐIỆN THOẠI LIÊN LẠC *
                  </label>
                  <input
                    id="co-phone"
                    type="tel"
                    value={form.phone}
                    onChange={(e) => handleFieldChange('phone', e.target.value)}
                    placeholder="0908 423 889"
                    className={`mt-1.5 w-full rounded-xl border bg-[#FAF5E6]/85 px-3.5 py-2.5 text-xs text-[#0F1D3A] placeholder:text-[#5A6D8C] focus:bg-white focus:outline-none ${
                      errors.phone
                        ? 'border-[#CA431C]'
                        : 'border-[#DDD0B4] focus:border-[#007889]'
                    }`}
                  />
                  {errors.phone && (
                    <p className="mt-1 text-[11px] text-[#CA431C]">{errors.phone}</p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="co-email"
                    className="block text-[10px] font-bold uppercase tracking-wider text-[#0F1D3A]"
                  >
                    ĐỊA CHỈ EMAIL NHẬN XÁC NHẬN ĐƠN HÀNG *
                  </label>
                  <input
                    id="co-email"
                    type="email"
                    value={form.email}
                    onChange={(e) => handleFieldChange('email', e.target.value)}
                    placeholder="docgia@heritage.vn"
                    className={`mt-1.5 w-full rounded-xl border bg-[#FAF5E6]/85 px-3.5 py-2.5 text-xs text-[#0F1D3A] placeholder:text-[#5A6D8C] focus:bg-white focus:outline-none ${
                      errors.email
                        ? 'border-[#CA431C]'
                        : 'border-[#DDD0B4] focus:border-[#007889]'
                    }`}
                  />
                  {errors.email ? (
                    <p className="mt-1 text-[11px] text-[#CA431C]">{errors.email}</p>
                  ) : (
                    <p className="mt-1 text-[10px] text-[#3B4E6E]">
                      Thông tin xác nhận đơn hàng sẽ được gửi tới hòm thư ngay khi hoàn tất.
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="co-city"
                    className="block text-[10px] font-bold uppercase tracking-wider text-[#0F1D3A]"
                  >
                    TỈNH / THÀNH PHỐ *
                  </label>
                  <select
                    id="co-city"
                    value={form.city}
                    onChange={(e) => handleFieldChange('city', e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#DDD0B4] bg-[#FAF5E6]/85 px-3.5 py-2.5 text-xs text-[#0F1D3A] focus:border-[#007889] focus:bg-white focus:outline-none"
                  >
                    {Object.keys(CITIES).map((city) => (
                      <option key={city} value={city}>
                        {city}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="co-district"
                    className="block text-[10px] font-bold uppercase tracking-wider text-[#0F1D3A]"
                  >
                    QUẬN / HUYỆN *
                  </label>
                  <select
                    id="co-district"
                    value={form.district}
                    onChange={(e) => handleFieldChange('district', e.target.value)}
                    className="mt-1.5 w-full rounded-xl border border-[#DDD0B4] bg-[#FAF5E6]/85 px-3.5 py-2.5 text-xs text-[#0F1D3A] focus:border-[#007889] focus:bg-white focus:outline-none"
                  >
                    {(CITIES[form.city] || []).map((dist) => (
                      <option key={dist} value={dist}>
                        {dist}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="co-address"
                    className="block text-[10px] font-bold uppercase tracking-wider text-[#0F1D3A]"
                  >
                    ĐỊA CHỈ CHI TIẾT (SỐ NHÀ, TÊN ĐƯỜNG, PHƯỜNG/XÃ) *
                  </label>
                  <input
                    id="co-address"
                    type="text"
                    value={form.address}
                    onChange={(e) => handleFieldChange('address', e.target.value)}
                    placeholder="45 Triệu Quang Phục, Phường 10"
                    className={`mt-1.5 w-full rounded-xl border bg-[#FAF5E6]/85 px-3.5 py-2.5 text-xs text-[#0F1D3A] placeholder:text-[#5A6D8C] focus:bg-white focus:outline-none ${
                      errors.address
                        ? 'border-[#CA431C]'
                        : 'border-[#DDD0B4] focus:border-[#007889]'
                    }`}
                  />
                  {errors.address && (
                    <p className="mt-1 text-[11px] text-[#CA431C]">{errors.address}</p>
                  )}
                </div>

                <div className="sm:col-span-2">
                  <label
                    htmlFor="co-note"
                    className="block text-[10px] font-bold uppercase tracking-wider text-[#0F1D3A]"
                  >
                    GHI CHÚ VẬN CHUYỂN TÁC PHẨM THỦ CÔNG
                  </label>
                  <textarea
                    id="co-note"
                    rows={2}
                    value={orderNote}
                    onChange={(e) => setOrderNote(e.target.value)}
                    placeholder="Giao giờ hành chính, gọi trước khi đến. Vui lòng giữ phẳng nguyên hộp."
                    className="mt-1.5 w-full rounded-xl border border-[#DDD0B4] bg-[#FAF5E6]/85 px-3.5 py-2.5 text-xs text-[#0F1D3A] placeholder:text-[#5A6D8C] focus:border-[#007889] focus:bg-white focus:outline-none"
                  />
                </div>
              </div>
            </section>

            {/* Step 2: Shipping Method */}
            <section className="card-ceramic-shadow rounded-2xl border border-[#E5D7BA] bg-white p-5 sm:p-7">
              <div className="flex items-center gap-2.5">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#CA431C] text-xs font-bold text-white">
                  2
                </span>
                <h2 className="font-display text-lg font-bold text-[#0F1D3A]">
                  Phương thức vận chuyển
                </h2>
              </div>

              <div className="mt-4 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                <label
                  className={`flex cursor-pointer flex-col justify-between rounded-xl border p-4 transition-all ${
                    shippingMethod === 'standard'
                      ? 'border-[#007889] bg-[#007889]/5 ring-1 ring-[#007889]'
                      : 'border-[#E5D7BA] bg-[#FAF5E6]/50 hover:border-[#007889]/50'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="shipping"
                        checked={shippingMethod === 'standard'}
                        onChange={() => setShippingMethod('standard')}
                        className="accent-[#007889]"
                      />
                      <span className="font-display text-sm font-bold text-[#0F1D3A]">
                        Tiêu chuẩn
                      </span>
                    </div>
                    <span className="text-[11px] font-bold text-[#1F8A6B]">
                      MIỄN PHÍ
                    </span>
                  </div>
                  <p className="mt-2 text-[11px] leading-relaxed text-[#263754]">
                    Đóng gói chuyên dụng bọc chống sốc 5 lớp, hộp gỗ carton bồi cứng chống ẩm. Dự kiến nhận trong 2 – 3 ngày làm việc.
                  </p>
                  <p className="mt-2 inline-flex items-center gap-1 text-[10px] font-semibold text-[#007889]">
                    <ShieldCheck className="h-3 w-3" />
                    Bảo toàn 100% nguyên vẹn nếp gấp
                  </p>
                </label>

                <label
                  className={`flex cursor-pointer flex-col justify-between rounded-xl border p-4 transition-all ${
                    shippingMethod === 'express'
                      ? 'border-[#CA431C] bg-[#CA431C]/5 ring-1 ring-[#CA431C]'
                      : 'border-[#E5D7BA] bg-[#FAF5E6]/50 hover:border-[#CA431C]/50'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <input
                        type="radio"
                        name="shipping"
                        checked={shippingMethod === 'express'}
                        onChange={() => setShippingMethod('express')}
                        className="accent-[#CA431C]"
                      />
                      <span className="font-display text-sm font-bold text-[#0F1D3A]">
                        Hỏa tốc
                      </span>
                    </div>
                    <span className="text-[11px] font-bold text-[#CA431C]">
                      + 50.000 VNĐ
                    </span>
                  </div>
                  <p className="mt-2 text-[11px] leading-relaxed text-[#263754]">
                    Giao tận tay 24H nội thành HCM &amp; HN. Kèm cặp găng tay vải trắng mở sách và thư tay cảm tạ từ chủ nhiệm dự án.
                  </p>
                  <p className="mt-2 inline-flex items-center gap-1 text-[10px] font-semibold text-[#CA431C]">
                    <Truck className="h-3 w-3" />
                    Kèm phụ kiện găng tay bảo quản
                  </p>
                </label>
              </div>
            </section>

            {/* Step 3: Payment Method */}
            <section className="card-ceramic-shadow rounded-2xl border border-[#E5D7BA] bg-white p-5 sm:p-7">
              <div className="flex items-center gap-2.5">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[#CA431C] text-xs font-bold text-white">
                  3
                </span>
                <h2 className="font-display text-lg font-bold text-[#0F1D3A]">
                  Phương thức thanh toán
                </h2>
              </div>

              <div className="mt-4 space-y-3">
                {/* VietQR */}
                <label
                  className={`block cursor-pointer rounded-xl border p-4 transition-all ${
                    paymentMethod === 'vietqr'
                      ? 'border-[#CA431C] bg-[#FAF5E6]/75 ring-1 ring-[#CA431C]'
                      : 'border-[#E5D7BA] bg-white hover:border-[#CA431C]/40'
                  }`}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <input
                        type="radio"
                        name="payment"
                        checked={paymentMethod === 'vietqr'}
                        onChange={() => setPaymentMethod('vietqr')}
                        className="accent-[#CA431C]"
                      />
                      <QrCode className="h-4 w-4 text-[#CA431C]" />
                      <span className="font-display text-sm font-bold text-[#0F1D3A]">
                        Chuyển khoản VietQR tự động (Khuyên dùng)
                      </span>
                    </div>
                    <span className="rounded-full bg-[#CA431C] px-2.5 py-0.5 text-[9px] font-bold uppercase tracking-wider text-white">
                      XÁC NHẬN TỨC THÌ
                    </span>
                  </div>

                  {paymentMethod === 'vietqr' && (
                    <div className="mt-3 pl-6">
                      <p className="text-[11px] text-[#263754]">
                        Hệ thống khởi tạo mã QR mô phỏng với nội dung chuyển khoản và số tiền chính xác. Không lo chuyển nhầm số tài khoản.
                      </p>
                      <div className="mt-3 flex flex-wrap items-center gap-4 rounded-xl border border-[#E5D7BA] bg-white p-3.5">
                        <DecorativeVietQR />
                        <div className="space-y-0.5 text-[11px]">
                          <p className="font-bold text-[#0F1D3A]">
                            Ngân hàng TMCP Quân Đội (MB Bank)
                          </p>
                          <p className="text-[#263754]">
                            Số tài khoản:{' '}
                            <strong className="text-[#CA431C]">0288 9988 6688</strong>
                          </p>
                          <p className="text-[#263754]">
                            Chủ tài khoản:{' '}
                            <strong className="text-[#0F1D3A]">
                              QUY DI SAN GOM THACH LOAN
                            </strong>
                          </p>
                          <p className="text-[#263754]">
                            Nội dung mẫu:{' '}
                            <strong className="text-[#007889]">
                              TLHT {form.phone.replace(/\s+/g, '') || '0908423889'}
                            </strong>
                          </p>
                        </div>
                      </div>
                    </div>
                  )}
                </label>

                {/* International Card */}
                <label
                  className={`flex cursor-pointer items-center justify-between rounded-xl border p-4 transition-all ${
                    paymentMethod === 'card'
                      ? 'border-[#007889] bg-[#007889]/5 ring-1 ring-[#007889]'
                      : 'border-[#E5D7BA] bg-white hover:border-[#007889]/40'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'card'}
                      onChange={() => setPaymentMethod('card')}
                      className="accent-[#007889]"
                    />
                    <div>
                      <p className="font-display text-sm font-bold text-[#0F1D3A]">
                        Thẻ tín dụng / Ghi nợ quốc tế
                      </p>
                      <p className="text-[11px] text-[#3B4E6E]">
                        Visa, MasterCard, JCB, American Express bảo mật qua Cổng OnePay
                      </p>
                    </div>
                  </div>
                  <CreditCard className="h-5 w-5 text-[#3B4E6E]" />
                </label>

                {/* E-Wallet */}
                <label
                  className={`flex cursor-pointer items-center justify-between rounded-xl border p-4 transition-all ${
                    paymentMethod === 'ewallet'
                      ? 'border-[#007889] bg-[#007889]/5 ring-1 ring-[#007889]'
                      : 'border-[#E5D7BA] bg-white hover:border-[#007889]/40'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'ewallet'}
                      onChange={() => setPaymentMethod('ewallet')}
                      className="accent-[#007889]"
                    />
                    <div>
                      <p className="font-display text-sm font-bold text-[#0F1D3A]">
                        Ví điện tử MoMo / VNPay-QR
                      </p>
                      <p className="text-[11px] text-[#3B4E6E]">
                        Quét mã tiện lợi qua ứng dụng ngân hàng hoặc MoMo
                      </p>
                    </div>
                  </div>
                  <Wallet className="h-5 w-5 text-[#3B4E6E]" />
                </label>

                {/* 50% Deposit */}
                <label
                  className={`flex cursor-pointer items-center justify-between rounded-xl border p-4 transition-all ${
                    paymentMethod === 'cod50'
                      ? 'border-[#007889] bg-[#007889]/5 ring-1 ring-[#007889]'
                      : 'border-[#E5D7BA] bg-white hover:border-[#007889]/40'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'cod50'}
                      onChange={() => setPaymentMethod('cod50')}
                      className="accent-[#007889]"
                    />
                    <div>
                      <p className="font-display text-sm font-bold text-[#0F1D3A]">
                        Đặt cọc 50% ({formatVND(Math.round(finalTotal / 2))}) &amp; Phần còn lại khi nhận
                      </p>
                      <p className="text-[11px] text-[#3B4E6E]">
                        Kiểm tra sách hài lòng rồi tất toán
                      </p>
                    </div>
                  </div>
                  <ShieldCheck className="h-5 w-5 text-[#007889]" />
                </label>
              </div>
            </section>

            {/* Heritage Insurance Callout */}
            <div className="flex items-start gap-3.5 rounded-2xl border border-[#2FAF8E]/35 bg-[#E7F6F1] p-5">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#2FAF8E]/20 text-[#007889]">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-sm font-bold text-[#007889]">
                  Cam kết bảo hiểm di sản
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#007889]">
                  Đổi trả 100% bản mới lập tức nếu hộp đựng móp góc hoặc rách cấu trúc khớp pop-up 3D trong quá trình vận chuyển. Mỗi bộ ấn phẩm đều kèm túi hút ẩm tự nhiên.
                </p>
              </div>
            </div>
          </div>

          {/* Right Column: Order Summary */}
          <aside className="space-y-5 lg:sticky lg:top-24 lg:col-span-5">
            <div className="card-ceramic-shadow rounded-2xl border border-[#E5D7BA] bg-white p-6">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#CA431C]">
                    ĐƠN HÀNG CỦA BẠN
                  </p>
                  <h2 className="mt-0.5 font-display text-xl font-bold text-[#0F1D3A]">
                    {hasLimitedBoxset
                      ? `Ấn bản giới hạn (${RELEASE_STATUS.total} bản)`
                      : `Tổng cộng ${totalCount} ấn phẩm`}
                  </h2>
                </div>
                <Link
                  to="/cart"
                  className="text-xs font-semibold text-[#007889] hover:underline"
                >
                  Sửa giỏ
                </Link>
              </div>

              {/* Cart Items List */}
              <div className="mt-4 space-y-3">
                {items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center gap-3.5 rounded-xl border border-[#E6DAC0] bg-[#FAF5E6]/85 p-3"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-16 w-16 shrink-0 rounded-lg object-cover"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="text-[9px] font-bold uppercase tracking-wider text-[#CA431C]">
                        {item.edition}
                      </p>
                      <p className="truncate font-display text-sm font-bold text-[#0F1D3A]">
                        {item.name}
                      </p>
                      <p className="text-[11px] text-[#3B4E6E]">
                        Số lượng: {item.quantity}
                      </p>
                    </div>
                    <div className="text-right">
                      <p className="font-display text-sm font-bold text-[#CA431C]">
                        {formatVND(item.price * item.quantity)}
                      </p>
                      {item.originalPrice > item.price && (
                        <p className="text-[10px] text-[#5A6D8C] line-through">
                          {formatVND(item.originalPrice * item.quantity)}
                        </p>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              {/* Auto Gift List */}
              {hasLimitedBoxset && (
                <div className="mt-4 border-t border-[#EFE5CC] pt-4">
                  <p className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.12em] text-[#007889]">
                    <Gift className="h-3.5 w-3.5" />
                    BỘ QUÀ TẶNG ĐÍNH KÈM TỰ ĐỘNG:
                  </p>
                  <ul className="mt-2 space-y-1.5 text-xs text-[#0F1D3A]">
                    {['Bộ 05 Bookmark', 'Bộ 05 Art print', 'Bộ 05 Postcard'].map(
                      (gift) => (
                        <li
                          key={gift}
                          className="flex items-center justify-between"
                        >
                          <span className="inline-flex items-center gap-1.5">
                            <Sparkles className="h-3 w-3 text-[#CA431C]" />
                            {gift}
                          </span>
                          <span className="font-semibold text-[#1F8A6B]">
                            Miễn phí
                          </span>
                        </li>
                      )
                    )}
                  </ul>
                </div>
              )}

              {/* Promo Code */}
              <div className="mt-4 border-t border-[#EFE5CC] pt-4">
                <label
                  htmlFor="co-promo"
                  className="block text-[10px] font-bold uppercase tracking-wider text-[#263754]"
                >
                  MÃ TRI ÂN NGƯỜI YÊU DI SẢN
                </label>
                <div className="mt-1.5 flex gap-2">
                  <input
                    id="co-promo"
                    type="text"
                    value={promoInput}
                    onChange={(e) => setPromoInput(e.target.value)}
                    placeholder="Nhập mã tri ân (nếu có)"
                    className="w-full rounded-xl border border-[#DDD0B4] bg-[#FAF5E6]/75 px-3 py-2 text-xs font-semibold uppercase text-[#0F1D3A] placeholder:text-[#5A6D8C] focus:border-[#007889] focus:bg-white focus:outline-none"
                  />
                  <button
                    type="button"
                    onClick={handleApplyPromo}
                    className="shrink-0 cursor-pointer rounded-xl bg-[#007889] px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#006270]"
                  >
                    ÁP DỤNG
                  </button>
                </div>
                {promoInfo && items.length > 0 ? (
                  <div className="mt-1.5 flex items-center justify-between gap-2 text-[11px] font-semibold text-[#1F8A6B]">
                    <p className="inline-flex items-center gap-1">
                      <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                      Hợp lệ: Mã {promoInfo.code} đã áp dụng (-
                      {formatVND(promoDiscount)})
                    </p>
                    <button
                      type="button"
                      onClick={removePromoCode}
                      className="cursor-pointer text-[#5A6D8C] underline hover:text-[#CA431C]"
                    >
                      Gỡ mã
                    </button>
                  </div>
                ) : (
                  <p className="mt-1.5 text-[11px] text-[#5A6D8C]">
                    Gợi ý mã tri ân: <span className="font-semibold text-[#007889]">CHOLON2026</span>
                  </p>
                )}
              </div>

              {/* Totals */}
              <div className="mt-4 space-y-2 border-t border-[#EFE5CC] pt-4 text-xs">
                <div className="flex justify-between text-[#263754]">
                  <span>Tạm tính ({totalCount} ấn phẩm)</span>
                  <span className="font-semibold text-[#0F1D3A]">
                    {formatVND(totalPrice)}
                  </span>
                </div>
                <div className="flex justify-between text-[#263754]">
                  <span>Vận chuyển bảo hiểm di sản toàn quốc</span>
                  <span
                    className={`font-semibold ${
                      shippingFee === 0 ? 'text-[#1F8A6B]' : 'text-[#0F1D3A]'
                    }`}
                  >
                    {shippingFee === 0 ? 'MIỄN PHÍ' : formatVND(shippingFee)}
                  </span>
                </div>
                {promoDiscount > 0 && (
                  <div className="flex justify-between text-[#1F8A6B]">
                    <span>Ưu đãi tri ân ({promoInfo?.code})</span>
                    <span className="font-semibold">
                      -{formatVND(promoDiscount)}
                    </span>
                  </div>
                )}
              </div>

              <div className="mt-4 border-t border-[#EFE5CC] pt-4">
                <div className="flex items-baseline justify-between">
                  <div>
                    <p className="text-sm font-bold text-[#0F1D3A]">
                      Tổng Thanh Toán:
                    </p>
                    <p className="text-[10px] text-[#3B4E6E]">
                      Đã bao gồm thuế VAT &amp; bảo hiểm nguyên vẹn mẫu gốm
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-display text-2xl font-bold text-[#CA431C] sm:text-3xl">
                      {formatVND(finalTotal)}
                    </p>
                    {earlyBirdSavings + promoDiscount > 0 && (
                      <p className="text-[11px] font-semibold text-[#007889]">
                        Tiết kiệm{' '}
                        {formatVND(earlyBirdSavings + promoDiscount)}
                      </p>
                    )}
                  </div>
                </div>
              </div>

              {/* Submit Button */}
              <motion.button
                whileHover={{ scale: 1.015 }}
                whileTap={{ scale: 0.985 }}
                type="submit"
                className="mt-5 inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full bg-[#CA431C] py-3.5 text-xs font-bold uppercase tracking-[0.08em] text-white shadow-md transition-colors hover:bg-[#AE3715]"
              >
                <CheckCircle2 className="h-4 w-4" />
                <span>XÁC NHẬN ĐẶT HÀNG &amp; NHẬN ĐẶC QUYỀN</span>
              </motion.button>

              {/* Trust Badges */}
              <div className="mt-4 grid grid-cols-3 gap-2 border-t border-[#EFE5CC] pt-4 text-center text-[10px] text-[#3B4E6E]">
                <span className="inline-flex items-center justify-center gap-1">
                  <Lock className="h-3 w-3 text-[#007889]" />
                  Mã hóa 256-bit
                </span>
                <span className="inline-flex items-center justify-center gap-1">
                  <RefreshCw className="h-3 w-3 text-[#007889]" />
                  Đổi trả 7 ngày
                </span>
                <span className="inline-flex items-center justify-center gap-1">
                  <ShieldCheck className="h-3 w-3 text-[#007889]" />
                  Chính phẩm
                </span>
              </div>

              <div className="mt-3 flex items-center justify-center gap-2 rounded-xl bg-[#FAF5E6] py-2 text-[11px] text-[#263754]">
                <Phone className="h-3.5 w-3.5 text-[#CA431C]" />
                <span>Hotline Giám tuyển trực 24/7:</span>
                <span className="rounded bg-[#CA431C]/10 px-2 py-0.5 font-bold text-[#CA431C]">
                  0288 190 888
                </span>
              </div>
            </div>

            {/* Archive Box */}
            <div className="flex items-start gap-3 rounded-2xl border border-[#DFC99B] bg-[#F4E7C8] p-4">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#007889]/15 text-[#007889]">
                <BookOpen className="h-4 w-4" />
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-[0.12em] text-[#007889]">
                  ẤN BẢN SƯU TẬP LƯU TRỮ
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-[#0F1D3A]">
                  Được lưu chiếu và bảo trợ chuyên môn bởi Hội đồng Di sản Văn hóa Nam Bộ &amp; Lò gốm Cây Mai.
                </p>
              </div>
            </div>
          </aside>
        </form>

        {/* FAQ Section */}
        <section className="mt-16 border-t border-[#E5D7BA] pt-14">
          <div className="text-center">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#CA431C]">
              GIẢI ĐÁP THẮC MẮC
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold text-[#CA431C] sm:text-3xl">
              Câu hỏi thường gặp khi mua ấn phẩm
            </h2>
          </div>

          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {FAQS.map((item) => (
              <div
                key={item.q}
                className="card-ceramic-shadow rounded-2xl border border-[#E5D7BA] bg-white p-6"
              >
                <h3 className="flex items-center gap-2 font-display text-sm font-bold text-[#0F1D3A]">
                  <HelpCircle className="h-4 w-4 shrink-0 text-[#CA431C]" />
                  <span>{item.q}</span>
                </h3>
                <p className="mt-2.5 text-xs leading-relaxed text-[#263754]">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
