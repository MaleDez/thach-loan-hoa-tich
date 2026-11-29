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
    price: 1755000,
    originalPrice: 2190000,
    priceFormatted: '1.755.000 VNĐ',
    originalPriceFormatted: '2.190.000 VNĐ',
    discountPercent: 20,
    ribbon: 'ẤN PHẨM GIỚI HẠN • 500 BẢN',
    imageBadge: 'HỘP NAM CHÂM CAO CẤP',
    image: ASSETS.limitedBoxset,
    category: 'limited',
    isPrimary: true,
    ctaLabel: 'ĐẶT TRƯỚC BẢN GIỚI HẠN',
    shopDesc:
      'Tặng kèm bộ 5 Bưu thiếp, Art Print và Bookmark được thiết kế riêng',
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
      'Giới hạn 500 bản đánh số từ 001–500',
      'Hộp nam châm cao cấp ép kim họa tiết gốm cổ',
      'Bộ quà tặng đi kèm: 5 Art Print, bưu thiếp & Bookmark thiết kế riêng',
      'Trải nghiệm AR 3D mở rộng kèm thuyết minh di sản',
    ],
  },
  {
    id: 'standard-hardcover',
    name: 'Bản tiêu chuẩn',
    fullName: 'Sách Pop-up "Thạch Loan Hoa Tích" Bản Tiêu Chuẩn',
    edition: 'Standard Hardcover',
    price: 345000,
    originalPrice: 430000,
    priceFormatted: '345.000 VNĐ',
    originalPriceFormatted: '430.000 VNĐ',
    discountPercent: 20,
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
    id: 'addon-frame',
    name: 'Khung gỗ chống ẩm bảo tồn cho tranh canvas',
    fullName: 'Khung gỗ chống ẩm bảo tồn cho tranh Art Print',
    edition: 'Phụ kiện trưng bày',
    price: 180000,
    originalPrice: 220000,
    priceFormatted: '180.000 VNĐ',
    shortPriceFormatted: '180.000 đ',
    image: '/assets/products/addon-frame.jpg',
    category: 'other',
    shopDesc:
      'Sử dụng gỗ óc chó sẫm màu, khít đường bo viền bảo vệ bộ Art Print.',
    shortDesc:
      'Sử dụng gỗ óc chó sẫm màu, khít đường bo viền, phụ kiện treo tường và chống ẩm tiêu chuẩn trưng bày.',
    specs: [
      { label: 'Chất liệu', value: 'Gỗ óc chó tự nhiên phủ sơn bảo vệ mờ' },
      { label: 'Kích thước', value: 'Vừa khít bộ Art Print khổ A4 đi kèm sách' },
    ],
    features: [
      'Gỗ óc chó tự nhiên xử lý chống ẩm mốc khí hậu nhiệt đới',
      'Mặt kính mica chống chói bảo toàn sắc độ màu in mỹ thuật',
    ],
  },
  {
    id: 'addon-stand',
    name: 'Chân Đế Gỗ Để Bàn Nghiêng Sách Pop-up',
    fullName: 'Chân Đế Gỗ Để Bàn Nghiêng Sách Pop-up',
    edition: 'Phụ kiện trưng bày',
    price: 220000,
    originalPrice: 260000,
    priceFormatted: '220.000 VNĐ',
    shortPriceFormatted: '220.000 đ',
    image: '/assets/products/addon-stand.jpg',
    category: 'other',
    shopDesc:
      'Thiết kế tối giản, nghiêng góc vừa tầm nhìn mô hình bật lên.',
    shortDesc:
      'Thiết kế tối giản bằng gỗ tếch, nghiêng góc 30° giữ gáy sách mở ổn định để trưng bày mô hình Pop-up.',
    specs: [
      { label: 'Chất liệu', value: 'Gỗ tếch tự nhiên gia công mộng thủ công' },
      { label: 'Góc nâng', value: 'Góc nghiêng 30° tối ưu ánh sáng mô hình' },
    ],
    features: [
      'Độ mở vừa khít gáy sách 180° không làm gãy nếp gấp Pop-up',
      'Đệm nỉ êm chống trầy mặt bìa cứng',
    ],
  },
  {
    id: 'addon-figurines',
    name: 'Bộ tượng tiểu thu nhỏ Men Cây Mai Cổ Mẫu',
    fullName: 'Bộ tượng tiểu thu nhỏ Men Cây Mai Cổ Mẫu',
    edition: 'Vật phẩm thủ công',
    price: 350000,
    originalPrice: 420000,
    priceFormatted: '350.000 VNĐ',
    shortPriceFormatted: '350.000 đ',
    image: '/assets/products/addon-figurines.jpg',
    category: 'other',
    shopDesc:
      'Điêu khắc thủ công mô phỏng men ngọc, lam Cây Mai Chợ Lớn.',
    shortDesc:
      'Bộ tiếu tượng trang trí bàn làm việc mô phỏng sắc men ngọc, vàng hổ phách và lam cổ của gốm Cây Mai.',
    specs: [
      { label: 'Chất liệu', value: 'Gốm tráng men thủ công nung nhiệt cao' },
      { label: 'Bộ gồm', value: '02 tiếu tượng lân & hộ pháp thu nhỏ' },
    ],
    features: [
      'Phục chế sắc men xanh ngọc lục bảo và vàng lưu ly truyền thống',
      'Kèm đế gỗ và thẻ chú thích điển tích hội quán',
    ],
  },
];

export const ALL_PRODUCTS = [...PRODUCTS, ...ADDON_PRODUCTS];

export const formatVND = (amount) =>
  new Intl.NumberFormat('vi-VN').format(amount) + ' VNĐ';

export const formatVNDShort = (amount) =>
  new Intl.NumberFormat('vi-VN').format(amount) + ' đ';
