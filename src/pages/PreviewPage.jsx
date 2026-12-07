import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  BookOpen,
  Check,
  ChevronLeft,
  ChevronRight,
  Layers,
  Lock,
  Maximize2,
  Minimize2,
  RotateCcw,
  ScanLine,
  ShoppingBag,
  Sparkles,
  Volume2,
  VolumeX,
  ZoomIn,
  ZoomOut,
} from 'lucide-react';
import BreadcrumbBar from '../components/BreadcrumbBar';
import NoBreakPopUp from '../components/NoBreakPopUp';
import BookFlipbook from '../components/preview/BookFlipbook';
import {
  BOOK_CHAPTERS,
  BOOK_META,
  BOOK_PAGES,
  PREVIEW_CTA,
  VALUE_CARDS,
} from '../data/bookData';
import { PRODUCTS } from '../data/products';
import {
  FREE_PREVIEW_LIMIT,
  TOTAL_BOOK_PAGES,
  getBookAccessState,
} from '../services/bookAccessService';
import { useCart } from '../context/CartContext';

const VALUE_ICONS = [Layers, ScanLine, BookOpen];

export default function PreviewPage() {
  const flipbookRef = useRef(null);
  const readerWrapperRef = useRef(null);

  const { addToCart, openDrawer, showToast } = useCart();

  const [accessState] = useState(() => getBookAccessState());
  const isUnlocked = accessState.isUnlocked;

  const [currentPage, setCurrentPage] = useState(0);
  const [zoom, setZoom] = useState(1);
  const [soundEnabled, setSoundEnabled] = useState(true); // Sound effect enabled by default
  const [isFullscreen, setIsFullscreen] = useState(false);

  // Sync fullscreen state on Esc or browser exit
  useEffect(() => {
    const handleFsChange = () => {
      setIsFullscreen(Boolean(document.fullscreenElement));
    };
    document.addEventListener('fullscreenchange', handleFsChange);
    return () => document.removeEventListener('fullscreenchange', handleFsChange);
  }, []);

  // Keyboard arrow navigation
  useEffect(() => {
    const handleKeyDown = (e) => {
      const tag = e.target?.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
      if (e.key === 'ArrowRight') {
        flipbookRef.current?.flipNext();
      } else if (e.key === 'ArrowLeft') {
        flipbookRef.current?.flipPrev();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const toggleFullscreen = useCallback(async () => {
    const el = readerWrapperRef.current;
    if (!el) return;
    try {
      if (!document.fullscreenElement) {
        await el.requestFullscreen();
      } else {
        await document.exitFullscreen();
      }
    } catch {
      showToast('Trình duyệt không hỗ trợ chế độ toàn màn hình tại đây.', 'error');
    }
  }, [showToast]);

  const handleZoomIn = () => setZoom((z) => Math.min(1.3, Number((z + 0.15).toFixed(2))));
  const handleZoomOut = () => setZoom((z) => Math.max(0.85, Number((z - 0.15).toFixed(2))));
  const handleZoomReset = () => setZoom(1);

  const activePageInfo = useMemo(() => {
    const page = BOOK_PAGES[currentPage] || BOOK_PAGES[0];
    if (currentPage === 0) {
      return {
        pageText: `Bìa sách / ${TOTAL_BOOK_PAGES}`,
        chapter: page.chapter,
      };
    }
    const isDesktopSpread = typeof window !== 'undefined' && window.innerWidth >= 768;
    if (isDesktopSpread) {
      if (currentPage <= 2) {
        return {
          pageText: `Trang 01 / ${TOTAL_BOOK_PAGES}`,
          chapter: 'TRANG BÌA PHỤ',
        };
      }
      const leftIndex = currentPage % 2 === 1 ? currentPage : currentPage - 1;
      const leftNum = Math.max(1, leftIndex - 1);
      const rightNum = Math.min(TOTAL_BOOK_PAGES, leftNum + 1);
      return {
        pageText:
          leftNum === rightNum
            ? `Trang ${leftNum} / ${TOTAL_BOOK_PAGES}`
            : `Trang ${leftNum}–${rightNum} / ${TOTAL_BOOK_PAGES}`,
        chapter: page.chapter,
      };
    }
    return {
      pageText:
        page.pageNumber === 0
          ? `Trang lót / ${TOTAL_BOOK_PAGES}`
          : `Trang ${page.pageNumber} / ${TOTAL_BOOK_PAGES}`,
      chapter: page.chapter,
    };
  }, [currentPage]);

  const activeChapterId = useMemo(() => {
    if (currentPage === 0) return 'cover';
    const pageNum = Math.max(1, currentPage - 1);
    if (pageNum <= 17) return 'ch1';
    if (pageNum <= 45) return 'ch2';
    if (pageNum <= 53) return 'ch3';
    return 'ch4';
  }, [currentPage]);

  const handleSelectThumbnail = (chapter) => {
    const chapterAccessible = isUnlocked || chapter.isFree;
    if (!chapterAccessible) {
      showToast(
        'Chương này thuộc ấn bản chính thức. Đặt mua sách để mở khóa toàn bộ 64 trang.',
        'error'
      );
      return;
    }
    flipbookRef.current?.flipToPage(chapter.startIndex);
  };

  const maxAllowedIndex = isUnlocked ? BOOK_PAGES.length - 1 : FREE_PREVIEW_LIMIT;
  const limitedProduct = PRODUCTS[0];

  return (
    <div className="paper-texture min-h-[80vh] bg-[#FFF8ED] pb-20 text-[#0F1D3A]">
      <BreadcrumbBar items={[{ label: 'Đọc thử ấn phẩm' }]} />

      {/* II.2. Book Intro Header */}
      <section className="mx-auto max-w-6xl px-4 pt-8 pb-6 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#008A98]">
              ĐỌC THỬ ẤN PHẨM TƯƠNG TÁC
            </p>
            <h1 className="mt-1.5 font-display text-2xl font-bold leading-tight text-balance text-[#C94420] sm:text-4xl">
              Trải nghiệm đọc thử và tương tác với{' '}
              <span className="whitespace-nowrap">ấn bản</span>
            </h1>
            <p className="mt-2 text-xs leading-relaxed text-[#263754] sm:text-sm">
              {BOOK_META.introDescription}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {isUnlocked ? (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#2FAF8E]/40 bg-[#2FAF8E]/12 px-3.5 py-1.5 text-xs font-bold text-[#007889]">
                <Check className="h-3.5 w-3.5" />
                Đã sở hữu ấn phẩm (64/64 trang)
              </span>
            ) : (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#C94420]/25 bg-[#FFF2D3] px-3.5 py-1.5 text-xs font-bold text-[#C94420]">
                <Sparkles className="h-3.5 w-3.5" />
                {BOOK_META.editionBadge}
              </span>
            )}

            <Link
              to="/shop"
              className="inline-flex items-center gap-2 rounded-full bg-[#C94420] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition-colors hover:bg-[#AA3717]"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span>Đặt sách</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Reader Stage (Toolbar + Flipbook + Thumbnails) */}
      <section
        ref={readerWrapperRef}
        className={`mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 ${
          isFullscreen ? 'flex h-screen max-w-none flex-col justify-center bg-[#FFF8ED] py-4' : ''
        }`}
      >
        {/* II.3. Reading Navigation Toolbar */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#E5D7BA] bg-white/95 px-4 py-3 shadow-xs">
          {/* Left: Prev / Page + Chapter / Next */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <button
              type="button"
              onClick={() => flipbookRef.current?.flipPrev()}
              disabled={currentPage <= 0}
              aria-label="Về trang trước"
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#DDD0B4] bg-[#FFF8ED] px-3 py-1.5 text-xs font-semibold text-[#0F1D3A] transition-colors hover:border-[#C94420] hover:text-[#C94420] disabled:pointer-events-none disabled:opacity-40"
            >
              <ChevronLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Trang trước</span>
            </button>

            <div className="flex items-center gap-2 rounded-full bg-[#FFF2D3]/75 px-3.5 py-1.5 text-xs">
              <span className="font-bold text-[#0F1D3A]">
                {activePageInfo.pageText}
              </span>
              <span className="text-[#C94420]/50">|</span>
              <span className="font-bold uppercase tracking-wider text-[#008A98]">
                {activePageInfo.chapter}
              </span>
            </div>

            <button
              type="button"
              onClick={() => flipbookRef.current?.flipNext()}
              disabled={currentPage >= maxAllowedIndex}
              aria-label="Trang kế tiếp"
              className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#DDD0B4] bg-[#FFF8ED] px-3 py-1.5 text-xs font-semibold text-[#0F1D3A] transition-colors hover:border-[#C94420] hover:text-[#C94420] disabled:pointer-events-none disabled:opacity-40"
            >
              <span className="hidden sm:inline">Trang sau</span>
              <ChevronRight className="h-3.5 w-3.5" />
            </button>
          </div>

          {/* Right: Zoom, Sound, Fullscreen */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            <div className="flex items-center rounded-full border border-[#DDD0B4] bg-[#FFF8ED] p-0.5">
              <button
                type="button"
                onClick={handleZoomOut}
                disabled={zoom <= 0.85}
                aria-label="Thu nhỏ"
                className="cursor-pointer rounded-full p-1.5 text-[#0F1D3A] transition-colors hover:text-[#C94420] disabled:opacity-40"
              >
                <ZoomOut className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={handleZoomReset}
                title="Khôi phục kích thước 100%"
                className="inline-flex cursor-pointer items-center gap-1 px-2 text-[11px] font-bold text-[#0F1D3A] hover:text-[#008A98]"
              >
                <span>{Math.round(zoom * 100)}%</span>
                {zoom !== 1 && <RotateCcw className="h-3 w-3" />}
              </button>
              <button
                type="button"
                onClick={handleZoomIn}
                disabled={zoom >= 1.3}
                aria-label="Phóng to"
                className="cursor-pointer rounded-full p-1.5 text-[#0F1D3A] transition-colors hover:text-[#C94420] disabled:opacity-40"
              >
                <ZoomIn className="h-3.5 w-3.5" />
              </button>
            </div>

            <button
              type="button"
              onClick={() => setSoundEnabled((s) => !s)}
              aria-label={soundEnabled ? 'Tắt âm thanh lật giấy' : 'Bật âm thanh lật giấy'}
              title={soundEnabled ? 'Đang bật âm thanh lật giấy' : 'Bật âm thanh lật giấy'}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors ${
                soundEnabled
                  ? 'border-[#008A98] bg-[#008A98]/10 text-[#008A98]'
                  : 'border-[#DDD0B4] bg-[#FFF8ED] text-[#3B4E6E] hover:text-[#0F1D3A]'
              }`}
            >
              {soundEnabled ? (
                <Volume2 className="h-3.5 w-3.5" />
              ) : (
                <VolumeX className="h-3.5 w-3.5" />
              )}
              <span className="hidden lg:inline">Âm thanh</span>
            </button>

            <button
              type="button"
              onClick={toggleFullscreen}
              aria-label={isFullscreen ? 'Thoát toàn màn hình' : 'Xem toàn màn hình'}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-[#DDD0B4] bg-[#FFF8ED] px-3 py-1.5 text-xs font-semibold text-[#0F1D3A] transition-colors hover:border-[#008A98] hover:text-[#008A98]"
            >
              {isFullscreen ? (
                <Minimize2 className="h-3.5 w-3.5" />
              ) : (
                <Maximize2 className="h-3.5 w-3.5" />
              )}
              <span className="hidden md:inline">
                {isFullscreen ? 'Thu gọn' : 'Toàn màn hình'}
              </span>
            </button>
          </div>
        </div>

        {/* II.4. Interactive 3D Flipbook */}
        <BookFlipbook
          ref={flipbookRef}
          isUnlocked={isUnlocked}
          soundEnabled={soundEnabled}
          zoom={zoom}
          onPageChange={setCurrentPage}
        />

        {/* IV. Thumbnail Chapter Selection Bar */}
        {!isFullscreen && (
          <div className="mt-6">
            <div className="mb-2.5 flex items-center justify-between text-xs">
              <p className="font-bold uppercase tracking-[0.14em] text-[#008A98]">
                Mục lục đọc thử theo chương
              </p>
              {!isUnlocked && (
                <p className="text-[11px] text-[#3B4E6E]">
                  Đang mở miễn phí {BOOK_META.freePreviewCount} trang đầu tiên
                </p>
              )}
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
              {BOOK_CHAPTERS.map((chapter) => {
                const accessible = isUnlocked || chapter.isFree;
                const isActive = activeChapterId === chapter.id;

                return (
                  <button
                    key={chapter.id}
                    type="button"
                    onClick={() => handleSelectThumbnail(chapter)}
                    aria-disabled={!accessible}
                    className={`group flex flex-col overflow-hidden rounded-2xl border bg-white p-2 text-left transition-all ${
                      isActive
                        ? 'border-2 border-[#C94420] shadow-md ring-2 ring-[#C94420]/15'
                        : accessible
                          ? 'cursor-pointer border-[#E5D7BA] hover:-translate-y-0.5 hover:border-[#008A98]'
                          : 'cursor-not-allowed border-[#E5D7BA]/80 opacity-85'
                    }`}
                  >
                    <div className="relative aspect-square w-full overflow-hidden rounded-xl bg-[#F4EBCE]">
                      {accessible && chapter.thumbnail ? (
                        <img
                          src={chapter.thumbnail}
                          alt={chapter.label}
                          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                        />
                      ) : (
                        <div className="relative flex h-full w-full items-center justify-center bg-gradient-to-br from-[#F7EED8] to-[#E6D4AC]">
                          <div
                            aria-hidden="true"
                            className="absolute inset-2 rounded-lg border border-dashed border-[#C94420]/25 bg-white/35 blur-[2px]"
                          />
                          <div className="relative z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#C94420]/15 text-[#C94420] shadow-xs">
                            <Lock className="h-4 w-4" />
                          </div>
                        </div>
                      )}
                    </div>

                    <div className="mt-2 px-1 pb-0.5">
                      <p
                        className={`truncate text-xs font-bold ${
                          isActive ? 'text-[#C94420]' : 'text-[#0F1D3A]'
                        }`}
                      >
                        {chapter.label}
                      </p>
                      <p className="mt-0.5 flex items-center justify-between text-[10px] text-[#3B4E6E]">
                        <span>{chapter.pageText}</span>
                        {!accessible && (
                          <span className="font-semibold text-[#C94420]">Khóa</span>
                        )}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </section>

      {/* V. Three Value Proposition Cards */}
      <section className="mx-auto mt-16 max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {VALUE_CARDS.map((card, idx) => {
            const Icon = VALUE_ICONS[idx % VALUE_ICONS.length];
            return (
              <motion.article
                key={card.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{ duration: 0.45, delay: idx * 0.08 }}
                className="card-ceramic-shadow rounded-2xl border border-[#E5D7BA] bg-white p-6"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#008A98]/12 text-[#008A98]">
                  <Icon className="h-5 w-5" />
                </div>
                <h2 className="mt-4 font-display text-sm font-bold uppercase tracking-[0.08em] text-[#C94420]">
                  {card.title}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-[#263754] sm:text-[13px]">
                  <NoBreakPopUp text={card.description} />
                </p>
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* VI. Purchase Call-To-Action Banner */}
      <section className="mx-auto mt-14 max-w-6xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.5 }}
          className="card-ceramic-shadow grid grid-cols-1 gap-8 rounded-3xl border border-[#E3CFA0] bg-[#FFF2D3] p-7 sm:p-10 lg:grid-cols-12 lg:items-center"
        >
          <div className="lg:col-span-7">
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#008A98]">
              SỞ HỮU ẤN PHẨM DI SẢN
            </p>
            <h2 className="mt-2 font-display text-2xl font-bold leading-snug text-[#C94420] sm:text-3xl">
              {PREVIEW_CTA.title}
            </h2>
            <p className="mt-3 max-w-xl text-xs leading-relaxed text-[#263754] sm:text-sm">
              {PREVIEW_CTA.description}
            </p>

            <div className="mt-6 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => {
                  addToCart(limitedProduct, 1);
                  openDrawer();
                }}
                className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[#C94420] px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-md transition-colors hover:bg-[#AA3717]"
              >
                <Sparkles className="h-3.5 w-3.5" />
                <span>ĐẶT TRƯỚC BẢN GIỚI HẠN</span>
              </button>

              <Link
                to="/product/standard-hardcover"
                className="inline-flex items-center gap-2 rounded-full border-[1.5px] border-[#008A98] bg-white/80 px-6 py-3 text-xs font-bold uppercase tracking-wider text-[#008A98] transition-colors hover:bg-[#008A98] hover:text-white"
              >
                <span>ĐẶT BẢN TIÊU CHUẨN</span>
              </Link>
            </div>
          </div>

          <div className="rounded-2xl border border-[#E5D2A4] bg-[#FFF8ED]/90 p-5 sm:p-6 lg:col-span-5">
            <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#008A98]">
              QUYỀN LỢI KHI SỞ HỮU SÁCH
            </p>
            <ul className="mt-3.5 space-y-2.5">
              {PREVIEW_CTA.benefits.map((benefit) => (
                <li
                  key={benefit}
                  className="flex items-start gap-2.5 text-xs leading-relaxed text-[#0F1D3A]"
                >
                  <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#008A98]/15 text-[#008A98]">
                    <Check className="h-3 w-3 stroke-[2.5]" />
                  </span>
                  <span className="text-pretty">
                    <NoBreakPopUp text={benefit} />
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </motion.div>
      </section>
    </div>
  );
}
