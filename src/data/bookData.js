import { FREE_PREVIEW_LIMIT, TOTAL_BOOK_PAGES } from '../services/bookAccessService';

export const BOOK_META = {
  title: 'Thạch Loan Hoa Tích',
  introTitle: 'Trải nghiệm đọc thử và tương tác với ấn bản',
  introDescription:
    'Quan sát trực quan các tầng nếp gấp pop-up và tương tác AR không gian.',
  editionBadge: 'Ấn phẩm giới hạn 500 bản',
  totalPages: TOTAL_BOOK_PAGES,
  freePreviewCount: 12, // Bìa + 11 trang nội dung đầu
};

export const BOOK_CHAPTERS = [
  {
    id: 'cover',
    label: 'Bìa sách',
    pageText: 'Bìa',
    startIndex: 0,
    thumbnail: '/assets/book/pages/cover.jpg',
    isFree: true,
  },
  {
    id: 'ch1',
    label: 'Chương 1: Khởi nguồn',
    pageText: 'Trang 8–17',
    startIndex: 9, // Trang 8 nằm ở index 9 (sau bìa + trang lót)
    thumbnail: '/assets/book/pages/page-08.jpg',
    isFree: true,
  },
  {
    id: 'ch2',
    label: 'Chương 2: Hình & Tích',
    pageText: 'Trang 18–45',
    startIndex: 19,
    thumbnail: null,
    isFree: false,
  },
  {
    id: 'ch3',
    label: 'Chương 3: Nghệ thuật chế tác',
    pageText: 'Trang 46–53',
    startIndex: 47,
    thumbnail: null,
    isFree: false,
  },
  {
    id: 'ch4',
    label: 'Chương 4: Hồi kết',
    pageText: 'Trang 54–64',
    startIndex: 55,
    thumbnail: null,
    isFree: false,
  },
];

function getChapterByPageNumber(pageNumber) {
  if (pageNumber === 0) return 'BÌA ẤN PHẨM';
  if (pageNumber <= 3) return 'TRANG MỞ ĐẦU';
  if (pageNumber <= 5) return 'MỤC LỤC';
  if (pageNumber <= 7) return 'LỜI MỞ ĐẦU';
  if (pageNumber <= 17) return 'CHƯƠNG 1: KHỞI NGUỒN';
  if (pageNumber <= 45) return 'CHƯƠNG 2: HÌNH & TÍCH';
  if (pageNumber <= 53) return 'CHƯƠNG 3: NGHỆ THUẬT CHẾ TÁC';
  return 'CHƯƠNG 4: HỒI KẾT';
}

// Index 0: Cover, Index 1: Blank Beige Flyleaf (#FCF8EC), Index 2..65: Pages 1..64
export const BOOK_PAGES = [
  {
    index: 0,
    pageNumber: 0,
    label: 'Bìa sách',
    chapter: 'BÌA ẤN PHẨM',
    isCover: true,
    isFlyleaf: false,
    isFree: true,
    image: '/assets/book/pages/cover.jpg',
  },
  {
    index: 1,
    pageNumber: 0,
    label: 'Trang lót bìa',
    chapter: 'TRANG MỞ ĐẦU',
    isCover: false,
    isFlyleaf: true,
    isFree: true,
    image: null,
  },
  ...Array.from({ length: TOTAL_BOOK_PAGES }, (_, i) => {
    const pageNumber = i + 1;
    const index = i + 2;
    const isFree = index < FREE_PREVIEW_LIMIT;
    const padded = String(pageNumber).padStart(2, '0');

    return {
      index,
      pageNumber,
      label: `Trang ${pageNumber}`,
      chapter: getChapterByPageNumber(pageNumber),
      isCover: false,
      isFlyleaf: false,
      isFree,
      image: isFree ? `/assets/book/pages/page-${padded}.jpg` : null,
    };
  }),
];

export const VALUE_CARDS = [
  {
    id: 'popup-structure',
    title: 'CẤU TRÚC CÁC TẦNG NẾP GẤP',
    description:
      'Pop-up V-fold và cấu trúc đường hầm xếp lớp, tái hiện sống động chiều sâu kiến trúc hội quán và các quần thể tiếu tượng.',
  },
  {
    id: 'web-ar',
    title: 'WEB AR KHÔNG CẦN CÀI APP',
    description:
      'Quét mã QR trên trang sách để mở mô hình di sản 3D đa chiều.',
  },
  {
    id: 'paper-material',
    title: 'CHẤT LIỆU IN ẤN',
    description:
      'Giấy Eco rifle elegant bright 300gsm, chất giấy mỹ thuật định lượng cao, cho độ bám mực sắc nét.',
  },
];

export const PREVIEW_CTA = {
  title: 'Đưa bảo vật gốm nóc miếu vào không gian sống của bạn',
  description:
    'Mỗi cuốn sách hoàn thiện thủ công qua các công đoạn tỉ mỉ từ tác giả, đi kèm mã kích hoạt trải nghiệm bổ sung số hóa 3D.',
  benefits: [
    'Trọn vẹn 64 trang minh họa thủ công & các tầng Pop-up đa\u00A0lớp',
    'Kích hoạt Web AR 3D không cần cài ứng dụng kèm thuyết minh di\u00A0sản',
    'Giấy mỹ thuật Eco-mile 300gsm chuẩn bảo tồn, giữ màu men gốm sắc\u00A0nét',
    'Kèm mã định danh bộ sưu tập & quyền tham dự triển lãm ra\u00A0mắt\u00A0sách',
  ],
};
