import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react';
import { Link } from 'react-router-dom';
import { PageFlip } from 'page-flip';
import { ArrowLeft, ChevronLeft, ChevronRight, Lock, ShoppingBag } from 'lucide-react';
import { BOOK_PAGES } from '../../data/bookData';
import {
  FREE_PREVIEW_LIMIT,
  getAuthorizedPageImage,
  isPageAccessible,
} from '../../services/bookAccessService';
import { playPageFlipSound } from '../../utils/flipSound';

function createPageElement(page, isUnlocked) {
  const el = document.createElement('div');
  el.className = 'tlht-flip-page relative overflow-hidden bg-[#FFF8ED]';
  el.setAttribute('data-density', page.isCover ? 'hard' : 'soft');

  const accessible = isPageAccessible(page.index, isUnlocked);
  const authorizedImg = getAuthorizedPageImage(page, isUnlocked);

  if (accessible && page.isFlyleaf) {
    // Solid beige flyleaf page (#FCF8EC) matching Trang bìa phụ
    const wrapper = document.createElement('div');
    wrapper.className = 'relative h-full w-full bg-[#FCF8EC]';
    const spineShade = document.createElement('div');
    spineShade.setAttribute('aria-hidden', 'true');
    spineShade.className =
      'pointer-events-none absolute inset-y-0 right-0 w-7 bg-gradient-to-l from-black/10 to-transparent';
    wrapper.appendChild(spineShade);
    el.appendChild(wrapper);
  } else if (accessible && authorizedImg) {
    const wrapper = document.createElement('div');
    wrapper.className = 'relative h-full w-full';

    const img = document.createElement('img');
    img.src = authorizedImg;
    img.alt = `${page.label} - ${page.chapter}`;
    img.draggable = false;
    img.className = 'h-full w-full object-cover';
    wrapper.appendChild(img);

    if (!page.isCover) {
      const spineShade = document.createElement('div');
      spineShade.setAttribute('aria-hidden', 'true');
      spineShade.className = `pointer-events-none absolute inset-y-0 w-7 ${
        page.index % 2 === 1
          ? 'right-0 bg-gradient-to-l from-black/12 to-transparent'
          : 'left-0 bg-gradient-to-r from-black/12 to-transparent'
      }`;
      wrapper.appendChild(spineShade);
    }

    el.appendChild(wrapper);
  } else {
    // Locked page placeholder: no paid image is ever exposed or loaded
    const locked = document.createElement('div');
    locked.className =
      'relative flex h-full w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#F7EED8] via-[#EFE2C3] to-[#E6D4AC] p-6 text-center';
    locked.innerHTML = `
      <div aria-hidden="true" class="pointer-events-none absolute inset-4 rounded-xl border border-dashed border-[#C94420]/25 bg-white/30 blur-[2px]"></div>
      <div class="relative z-10 flex flex-col items-center">
        <div class="flex h-12 w-12 items-center justify-center rounded-full bg-[#C94420]/12 text-[#C94420]">
          <svg xmlns="http://www.w3.org/2000/svg" class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect width="18" height="11" x="3" y="11" rx="2" ry="2"/><path d="M7 11V7a5 5 0 0 1 10 0v4"/></svg>
        </div>
        <p class="mt-3 text-[11px] font-bold uppercase tracking-[0.14em] text-[#008A98]">${page.chapter}</p>
        <p class="mt-1 font-display text-base font-bold text-[#0F1D3A]">${page.label}</p>
        <p class="mt-1 text-[11px] text-[#3B4E6E]">Nội dung dành riêng cho ấn bản chính thức</p>
      </div>
    `;
    el.appendChild(locked);
  }

  return el;
}

const BookFlipbook = forwardRef(function BookFlipbook(
  {
    isUnlocked = false,
    soundEnabled = false,
    zoom = 1,
    onPageChange,
  },
  ref
) {
  const mountRef = useRef(null);
  const pageFlipInstanceRef = useRef(null);
  const soundRef = useRef(soundEnabled);
  const onPageChangeRef = useRef(onPageChange);

  const [currentPage, setCurrentPage] = useState(0);
  const [isPortrait, setIsPortrait] = useState(false);

  useEffect(() => {
    soundRef.current = soundEnabled;
  }, [soundEnabled]);

  useEffect(() => {
    onPageChangeRef.current = onPageChange;
  }, [onPageChange]);

  // Only mount free preview pages + 1 locked teaser spread when not unlocked.
  const visiblePages = useMemo(() => {
    if (isUnlocked) return BOOK_PAGES;
    return BOOK_PAGES.slice(0, FREE_PREVIEW_LIMIT + 2);
  }, [isUnlocked]);

  const isOnLockedPage = !isUnlocked && currentPage >= FREE_PREVIEW_LIMIT;
  const maxAllowedIndex = isUnlocked ? BOOK_PAGES.length - 1 : FREE_PREVIEW_LIMIT;

  useEffect(() => {
    const mountEl = mountRef.current;
    if (!mountEl) return;

    // Create an isolated DOM host that PageFlip owns & can safely .remove() on destroy()
    // without interfering with React's Virtual DOM reconciliation during route changes.
    mountEl.innerHTML = '';
    const flipHost = document.createElement('div');
    mountEl.appendChild(flipHost);

    const pageNodes = visiblePages.map((page) => {
      const node = createPageElement(page, isUnlocked);
      flipHost.appendChild(node);
      return node;
    });

    const pageFlip = new PageFlip(flipHost, {
      width: 470,
      height: 470,
      size: 'stretch',
      minWidth: 260,
      maxWidth: 540,
      minHeight: 260,
      maxHeight: 540,
      maxShadowOpacity: 0.45,
      showCover: true,
      mobileScrollSupport: false,
      swipeDistance: 28,
      flippingTime: 760,
      usePortrait: true,
      startZIndex: 0,
      autoSize: true,
      drawShadow: true,
      showPageCorners: true,
      disableFlipByClick: false,
    });

    pageFlip.loadFromHTML(pageNodes);

    pageFlip.on('flip', (e) => {
      const nextIdx = e.data;
      setCurrentPage(nextIdx);
      onPageChangeRef.current?.(nextIdx);
      if (soundRef.current) {
        playPageFlipSound();
      }
    });

    pageFlip.on('changeOrientation', (e) => {
      setIsPortrait(e.data === 'portrait');
    });

    setIsPortrait(window.innerWidth < 768);
    pageFlipInstanceRef.current = pageFlip;

    return () => {
      try {
        pageFlip.destroy();
      } catch {
        // Ignore cleanup errors if already detached
      }
      pageFlipInstanceRef.current = null;
      if (mountEl) {
        mountEl.innerHTML = '';
      }
    };
  }, [isUnlocked, visiblePages]);

  useImperativeHandle(ref, () => ({
    flipNext() {
      const pf = pageFlipInstanceRef.current;
      if (!pf) return;
      if (!isUnlocked && currentPage >= FREE_PREVIEW_LIMIT) return;
      pf.flipNext('bottom');
    },
    flipPrev() {
      const pf = pageFlipInstanceRef.current;
      if (!pf) return;
      pf.flipPrev('bottom');
    },
    flipToPage(targetIndex) {
      const pf = pageFlipInstanceRef.current;
      if (!pf) return;
      if (!isUnlocked && targetIndex >= FREE_PREVIEW_LIMIT) return;
      pf.flip(targetIndex, 'bottom');
    },
    getCurrentPage() {
      return currentPage;
    },
  }));

  const handleReturnToFreePreview = () => {
    const pf = pageFlipInstanceRef.current;
    if (!pf) return;
    pf.flip(FREE_PREVIEW_LIMIT - 2, 'bottom');
  };

  return (
    <div className="relative flex w-full flex-col items-center justify-center overflow-hidden rounded-3xl border border-[#DFCEAA] bg-gradient-to-b from-[#F5EBD4] via-[#EFE2C6] to-[#E6D5B0] px-3 py-8 shadow-inner sm:px-8 sm:py-12">
      {/* Subtle ambient desk glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-10 top-6 bottom-6 rounded-full bg-white/25 blur-3xl"
      />

      {/* Side Prev / Next floating touch buttons */}
      <button
        type="button"
        onClick={() => pageFlipInstanceRef.current?.flipPrev('bottom')}
        disabled={currentPage <= 0}
        aria-label="Trang trước"
        className="absolute top-1/2 left-2 z-20 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#DFCEAA] bg-[#FFF8ED]/95 text-[#0F1D3A] shadow-md backdrop-blur-xs transition-all hover:border-[#C94420] hover:bg-[#C94420] hover:text-white disabled:pointer-events-none disabled:opacity-30 sm:left-4 sm:h-12 sm:w-12"
      >
        <ChevronLeft className="h-5 w-5" />
      </button>

      <button
        type="button"
        onClick={() => {
          if (!isUnlocked && currentPage >= FREE_PREVIEW_LIMIT) return;
          pageFlipInstanceRef.current?.flipNext('bottom');
        }}
        disabled={currentPage >= maxAllowedIndex}
        aria-label="Trang sau"
        className="absolute top-1/2 right-2 z-20 flex h-11 w-11 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full border border-[#DFCEAA] bg-[#FFF8ED]/95 text-[#0F1D3A] shadow-md backdrop-blur-xs transition-all hover:border-[#C94420] hover:bg-[#C94420] hover:text-white disabled:pointer-events-none disabled:opacity-30 sm:right-4 sm:h-12 sm:w-12"
      >
        <ChevronRight className="h-5 w-5" />
      </button>

      {/* Zoomable Book Stage */}
      <div
        className="relative z-10 flex w-full max-w-[980px] items-center justify-center transition-transform duration-300 ease-out"
        style={{
          transform: `scale(${zoom})`,
          transformOrigin: 'center center',
        }}
      >
        <div className="relative w-full max-w-[360px] md:max-w-[940px]">
          {/* Layered paper-edge thickness under open book */}
          {currentPage > 0 && !isPortrait && (
            <>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-2 -left-2 bottom-2 w-2 rounded-l-md border-y border-l border-[#D5C39F] bg-gradient-to-r from-[#E5D7B8] to-[#FAF3E1] shadow-xs"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-2 -right-2 bottom-2 w-2 rounded-r-md border-y border-r border-[#D5C39F] bg-gradient-to-l from-[#E5D7B8] to-[#FAF3E1] shadow-xs"
              />
            </>
          )}

          {/* Isolated React Host for StPageFlip */}
          <div
            ref={mountRef}
            className="mx-auto select-none"
            style={{
              filter: 'drop-shadow(0 22px 28px rgba(42, 33, 28, 0.22))',
            }}
          />

          {/* Center Spine Crease Shadow on Desktop 2-page spread */}
          {currentPage > 0 && !isPortrait && (
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-1/2 z-10 w-8 -translate-x-1/2 bg-gradient-to-r from-transparent via-black/18 to-transparent"
            />
          )}

          {/* Locked Spread Modal Overlay (State B) */}
          {isOnLockedPage && (
            <div className="absolute inset-0 z-30 flex items-center justify-center rounded-xl bg-[#0F1D3A]/45 p-4 backdrop-blur-[5px]">
              <div className="w-full max-w-lg rounded-2xl border border-[#DFCEAA] bg-[#FFF8ED] p-6 text-center shadow-2xl sm:p-8">
                <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#C94420]/12 text-[#C94420]">
                  <Lock className="h-6 w-6" />
                </div>

                <h3 className="mt-4 font-display text-lg font-bold text-balance text-[#C94420] sm:text-xl">
                  Bạn đã khám phá hết phần{' '}
                  <span className="whitespace-nowrap">đọc thử miễn phí.</span>
                </h3>
                <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-balance text-[#263754] sm:text-[13px]">
                  Đặt mua Thạch Loan Hoa Tích để tiếp tục hành trình khám phá những câu chuyện di sản.
                </p>

                <div className="mt-6 flex flex-col gap-2.5 sm:flex-row sm:justify-center">
                  <Link
                    to="/shop"
                    className="inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-full bg-[#C94420] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white shadow-md transition-colors hover:bg-[#AA3717]"
                  >
                    <ShoppingBag className="h-3.5 w-3.5 shrink-0" />
                    <span>ĐẶT SÁCH NGAY</span>
                  </Link>

                  <button
                    type="button"
                    onClick={handleReturnToFreePreview}
                    className="inline-flex cursor-pointer items-center justify-center gap-1.5 whitespace-nowrap rounded-full border border-[#008A98] bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#008A98] transition-colors hover:bg-[#008A98] hover:text-white"
                  >
                    <ArrowLeft className="h-3.5 w-3.5 shrink-0" />
                    <span>QUAY LẠI TRANG ĐỌC THỬ</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Subtle corner drag hint */}
      <p className="relative z-10 mt-5 text-center text-[11px] font-medium text-[#3B4E6E]">
        {isPortrait
          ? 'Vuốt trái/phải hoặc chạm vào góc trang để lật sách'
          : 'Kéo góc trang sách bằng chuột, dùng phím mũi tên ← → hoặc bấm nút hai bên để lật trang'}
      </p>
    </div>
  );
});

export default BookFlipbook;
