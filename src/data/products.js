import { ASSETS } from './siteConfig';

export const RELEASE_STATUS = {
  batch: 'Đợt phát hành số 1',
  remaining: 42,
  total: 500,
};

export const PROMO_CODES = {
  CHOLON2026: {
    code: 'CHOLON2026',
    discount: 50000,
    label: 'Ưu đãi tri ân người yêu di sản (CHOLON2026)',
  },
  THACHLOAN: {
    code: 'THACHLOAN',
    discount: 50000,
    label: 'Ưu đãi bảo trợ nghệ thuật (THACHLOAN)',
  },
};

export const PRODUCTS = [
  {
    id: 'limited-boxset',
    name: 'Bản giới hạn',
    fullName: 'Phiên bản cao cấp "Thạch Loan Hoa Tích"',
    edition: "Collector's Boxset",
    price: 1090000,
    originalPrice: 1190000,
    priceFormatted: '1.090.000 VNĐ',
    originalPriceFormatted: '1.190.000 VNĐ',
    discountPercent: 8,
    ribbon: 'ẤN PHẨM GIỚI HẠN • 500 BẢN',
    imageBadge: 'HỘP NAM CHÂM CAO CẤP',
    image: ASSETS.limitedBoxset,
    category: 'limited',
    isPrimary: true,
    ctaLabel: 'ĐẶT TRƯỚC BẢN GIỚI HẠN',
    shopDesc:
      'Tặng kèm bộ 5 Postcard, 5 Art Print và 5 Bookmark thiết kế độc quyền',
    shortDesc:
      'Phiên bản hộp sưu tầm cao cấp giới hạn 500 bản đánh số, đi kèm bộ quà tặng nghệ thuật và thẻ đặc quyền AR 3D.',
    privilege: 'Đặc quyền: Chữ ký của nhóm tác giả ngay bên trong bìa sách',
    specs: [
      { label: 'Quy cách', value: 'Bìa chipboard 1300gsm cao cấp' },
      { label: 'Giấy in', value: 'Giấy Eco-mile elegant bright 300gsm' },
      {
        label: 'Định danh',
        value: 'Số thứ tự độc bản khắc đồng trên chất liệu giấy chuyên biệt',
      },
    ],
    gifts: [
      {
        title: 'Bộ 05 bookmark',
        desc: 'Ký họa phong tuyến & đường màu sơn từ tiếu tượng cổ điển.',
      },
      {
        title: 'Bộ 05 postcard',
        desc: 'Thiệp quét điểm chọn lọc mục lộ trải nghiệm tương tác bảng quét AR.',
      },
      {
        title: 'Bộ 05 art print',
        desc: 'In nghệ thuật sắc nét hình tượng gốm nóc miếu truyền thống.',
      },
      {
        title: 'Bao Gói Bảo Hiểm 5 Lớp & Găng Tay',
        desc: 'Găng tay vải trắng chuyên dụng mở lật nhẹ nhàng từng trang.',
      },
    ],
    features: [
      'Hộp sưu tầm cao cấp ép kim họa tiết gốm cổ, thiết kế riêng để lưu giữ ấn phẩm',
      'Tặng kèm bộ 5 Postcard, 5 Art Print và 5 Bookmark thiết kế độc quyền',
      'Bao gồm trọn vẹn sách Pop-up bìa cứng và trải nghiệm AR 3D của Bản tiêu chuẩn',
    ],
  },
  {
    id: 'standard-hardcover',
    name: 'Bản tiêu chuẩn',
    fullName: 'Sách Pop-up "Thạch Loan Hoa Tích" Bản Tiêu Chuẩn',
    edition: 'Standard Hardcover',
    price: 345000,
    originalPrice: 445000,
    priceFormatted: '345.000 VNĐ',
    originalPriceFormatted: '445.000 VNĐ',
    discountPercent: 22,
    ribbon: null,
    imageBadge: null,
    image: ASSETS.standardHardcover,
    category: 'book',
    isPrimary: false,
    ctaLabel: 'ĐẶT TRƯỚC BẢN TIÊU CHUẨN',
    shopDesc: 'Sách bìa cứng, đi kèm áo bìa rời thiết kế tinh xảo',
    shortDesc:
      'Ấn bản sách minh họa Pop-up bìa cứng in trên giấy mỹ thuật cao cấp, tích hợp mã kích hoạt không gian AR 3D.',
    privilege: 'Tặng kèm 01 Bookmark gốm cổ & mã kích hoạt AR 3D',
    specs: [
      { label: 'Quy cách', value: 'Bìa cứng mỹ thuật bọc áo rời tinh xảo' },
      { label: 'Giấy in', value: 'Giấy mỹ thuật Eco-mile 250gsm chuẩn bảo tồn' },
      {
        label: 'AR 3D',
        value: 'Tích hợp mã QR kích hoạt WebGL không cần cài đặt ứng dụng',
      },
    ],
    gifts: [],
    features: [
      'Sách minh họa bìa cứng in trên giấy mỹ thuật định lượng cao',
      'Trọn vẹn 4 chương di sản và các trang Pop-up thủ công đa tầng',
      'Tích hợp mã kích hoạt trải nghiệm AR 3D',
    ],
  },
];

export const ADDON_PRODUCTS = [
  {
    id: 'addon-bookmark',
    name: 'Bộ 5 bookmark',
    fullName: 'Bộ 5 Bookmark Di Sản Thạch Loan',
    edition: 'Ấn phẩm phụ trợ',
    price: 49000,
    originalPrice: 65000,
    priceFormatted: '49.000 VNĐ',
    shortPriceFormatted: '49.000 đ',
    image: '/assets/products/addon-bookmark.jpg',
    category: 'other',
    shopDesc:
      'Bộ 05 bookmark giấy mỹ thuật in họa tiết tiếu tượng gốm cổ Thạch Loan.',
    shortDesc:
      'Bộ 05 bookmark in trên giấy mỹ thuật định lượng 300gsm, họa tiết tiếu tượng gốm cổ và điểm nhấn ép kim tinh xảo.',
    specs: [
      { label: 'Chất liệu', value: 'Giấy mỹ thuật Eco-mile 300gsm' },
      { label: 'Số lượng', value: '05 mẫu thiết kế khác nhau' },
    ],
    features: [
      'In sắc nét màu men ngọc lục bảo, lam cổ và đất nung',
      'Bo góc mềm mại, bền màu theo thời gian',
    ],
  },
  {
    id: 'addon-artprint',
    name: 'Bộ 5 Art Print',
    fullName: 'Bộ 5 Tranh In Mỹ Thuật Art Print Di Sản',
    edition: 'Ấn phẩm trưng bày',
    price: 149000,
    originalPrice: 190000,
    priceFormatted: '149.000 VNĐ',
    shortPriceFormatted: '149.000 đ',
    image: '/assets/products/addon-artprint.jpg',
    category: 'other',
    shopDesc:
      'Bộ 05 tranh in mỹ thuật khổ A4 trên giấy cotton cao cấp, sắc độ men gốm cổ.',
    shortDesc:
      'Bộ 05 bản in nghệ thuật khổ A4 tái hiện chi tiết tiểu cảnh gốm nóc hội quán Chợ Lớn trên nền giấy cotton lưu trữ.',
    specs: [
      { label: 'Số lượng', value: '05 tranh in khác nhau (khổ A4: 21 × 29.7 cm)' },
      { label: 'Chất liệu', value: 'Giấy cotton mỹ thuật không axit' },
    ],
    features: [
      'Trọn bộ 5 chủ đề tiếu tượng gốm cổ Chợ Lớn',
      'Mực in pigment bền màu chuẩn trưng bày triển lãm',
    ],
  },
  {
    id: 'addon-postcard',
    name: 'Bộ 5 Postcard',
    fullName: 'Bộ 5 Postcard Di Sản Chợ Lớn (Tích Hợp AR)',
    edition: 'Ấn phẩm phụ trợ',
    price: 79000,
    originalPrice: 99000,
    priceFormatted: '79.000 VNĐ',
    shortPriceFormatted: '79.000 đ',
    image: '/assets/products/addon-postcard.jpg',
    category: 'other',
    shopDesc:
      'Bộ 05 postcard di sản Chợ Lớn tích hợp mã QR trải nghiệm AR 3D.',
    shortDesc:
      'Bộ 05 postcard sưu tầm in họa tiết tiếu tượng hội quán Nam Bộ, mặt sau tích hợp mã quét AR 3D trực tiếp.',
    specs: [
      { label: 'Kích thước', value: '10.5 × 14.8 cm (A6)' },
      { label: 'Tính năng', value: 'Tích hợp mã QR kích hoạt Web AR 3D' },
    ],
    features: [
      'Giấy mỹ thuật dày dặn, dễ viết tay hoặc trưng bày',
      'Quét mã QR để xem mô hình tiếu tượng 3D trên trình duyệt',
    ],
  },
  {
    id: 'addon-canvas',
    name: 'Tranh canvas',
    fullName: 'Tranh Canvas Nghệ Thuật Thạch Loan Hoa Tích',
    edition: 'Ấn phẩm trưng bày',
    price: 249000,
    originalPrice: 310000,
    priceFormatted: '249.000 VNĐ',
    shortPriceFormatted: '249.000 đ',
    image: '/assets/products/addon-canvas.jpg',
    category: 'other',
    shopDesc:
      'Tranh canvas trưng bày họa tiết tiếu tượng gốm nóc hội quán Nam Bộ.',
    shortDesc:
      'Tranh in trên vải canvas căng khung gỗ thông tự nhiên, tái hiện sinh động sắc men gốm cổ Nam Bộ.',
    specs: [
      { label: 'Chất liệu', value: 'Vải canvas mỹ thuật căng khung gỗ' },
      { label: 'Kích thước', value: '30 × 40 cm sẵn móc treo' },
    ],
    features: [
      'Bề mặt vải canvas có độ sần nhẹ tôn chiều sâu nét vẽ tay',
      'Phủ lớp bảo vệ chống ẩm mốc và phai màu',
    ],
  },
];

export const ALL_PRODUCTS = [...PRODUCTS, ...ADDON_PRODUCTS];

export const formatVND = (amount) =>
  new Intl.NumberFormat('vi-VN').format(amount) + ' VNĐ';

export const formatVNDShort = (amount) =>
  new Intl.NumberFormat('vi-VN').format(amount) + ' đ';
