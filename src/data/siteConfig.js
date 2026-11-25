export const ASSETS = {
  logoWhite: '/assets/logo/logo-white.png',
  logoPrimary: '/assets/logo/logo-primary.png',
  heroPopupBook: '/assets/book/hero-popup-book.jpg',
  limitedBoxset: '/assets/products/limited-boxset.jpg',
  standardHardcover: '/assets/products/standard-hardcover.jpg',
  footerPattern: '/assets/patterns/footer-pattern.png',
  footerPatternTile: '/assets/patterns/footer-pattern-tile.png',
};

export const NAV_LINKS = [
  { label: 'Trang chủ', path: '/' },
  { label: 'Đọc thử ấn phẩm', path: '/preview' },
  { label: 'Cửa hàng', path: '/shop' },
  { label: 'Về dự án', path: '/about' },
];

export const HERO_DATA = {
  eyebrow: 'KỲ QUAN GỐM CỔ NAM BỘ TÁI KHỞI SẮC',
  title: 'Thạch Loan Hoa Tích',
  description:
    'Đánh thức linh hồn tiểu tượng gốm trên nóc các hội quán cổ kính của người Hoa Nam Bộ qua từng lớp giấy Pop-up thủ công đa tầng và không gian AR sống động.',
  primaryCta: {
    label: 'ĐẶT SÁCH TRƯỚC — GIẢM 20%',
    targetId: 'versions',
  },
  secondaryCta: {
    label: 'ĐỌC THỬ SÁCH MINH HỌA',
    path: '/preview',
  },
  angleBadge: 'Góc nhìn mô phỏng Pop-up 45°',
  floatingCards: [
    {
      id: 'handcraft',
      title: 'Minh họa thủ công',
      description: 'Hơn 300 giờ phục chế màu men gốm',
      position: 'left',
      badge: null,
    },
    {
      id: 'papercut',
      title: 'Kỹ thuật cắt giấy',
      description: 'Từng nếp gấp cấu trúc cơ học chính xác',
      position: 'right',
      badge: null,
    },
    {
      id: 'ar-mode',
      title: 'AR Mode tương tác',
      description:
        'Quét mã để hiển thị mô hình tiểu tượng và nghe thuyết minh lồng tiếng',
      position: 'bottom-left',
      badge: 'Sẵn sàng',
    },
  ],
};

export const STATS_DATA = [
  { value: 4, suffix: '', label: 'CHƯƠNG DI SẢN' },
  { value: 300, suffix: '+', label: 'GIỜ MINH HỌA' },
  { value: 20, suffix: '+', label: 'ẢNH MINH HỌA' },
  { value: 100, suffix: '%', label: 'GIẤY MỸ THUẬT' },
];

/**
 * Cấu hình sự kiện ra mắt sách.
 * Chỉnh sửa `targetDate` (ISO 8601) để thay đổi ngày đếm ngược.
 */
export const EVENT_CONFIG = {
  eyebrow: 'SỰ KIỆN VĂN HÓA ĐẶC BIỆT',
  title: 'Ra Mắt Sách Minh Họa',
  targetDate: '2027-01-12T09:00:00+07:00',
  displayDate: '12.01.2027',
  location: 'TRUNG TÂM VĂN HÓA DI SẢN CHỢ LỚN, TP. HỒ CHÍ MINH',
  formTitle: 'Đăng Ký Tham Dự Triển Lãm (Miễn Phí)',
  formSubtitle:
    'Dành cho 100 khách đăng ký sớm. Cơ hội được trải nghiệm toàn bộ sản phẩm của dự án Thạch Loan Hoa Tích.',
  inputPlaceholder: 'Nhập email của bạn',
  buttonLabel: 'NHẬN VÉ',
};

export const FOOTER_DATA = {
  description:
    'Nhằm kế thừa và bảo tồn nghệ thuật tiểu tượng gốm, ấn phẩm Pop-up thủ công kết hợp thực tế tăng cường (AR) tái hiện sinh động nghệ thuật tiểu tượng gốm Thạch Loan trên nóc các hội quán cổ kính Nam Bộ.',
  exploreLinks: [
    { label: 'Trang chủ', path: '/' },
    { label: 'Đọc thử ấn phẩm', path: '/preview' },
    { label: 'Cửa hàng', path: '/shop' },
    { label: 'Về dự án', path: '/about' },
  ],
  partners: [
    'Đơn vị bảo trợ & đối tác hội quán',
    'Hội quán Tuệ Thành (Chùa Bà Thiên Hậu)',
    'Hội quán Nghĩa An (Chùa Ông)',
    'Hội quán Minh Hương Gia Thạnh',
  ],
  newsletterTitle: 'BẢN TIN DI SẢN',
  newsletterDesc:
    'Đăng ký nhận vé mời tham dự triển lãm không gian Tương tác AR và ngày phát hành chính thức đầu tiên.',
  copyright:
    '© 2026 Thạch Loan Hoa Tích. Dự án Nghệ thuật & Công nghệ Di sản Nam Bộ. All rights reserved.',
};
