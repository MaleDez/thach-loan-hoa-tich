import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import {
  Check,
  Eye,
  Plus,
  Search,
  ShoppingBag,
  Sparkles,
  X,
} from 'lucide-react';
import BreadcrumbBar from '../components/BreadcrumbBar';
import { ALL_PRODUCTS, RELEASE_STATUS, formatVND } from '../data/products';
import { useCart } from '../context/CartContext';

const CATEGORIES = [
  { id: 'all', label: 'Tất cả' },
  { id: 'book', label: 'Sách' },
  { id: 'limited', label: 'Ấn phẩm giới hạn' },
  { id: 'other', label: 'Khác' },
];

export default function ShopPage() {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCat = searchParams.get('cat') || 'all';
  const [activeCategory, setActiveCategory] = useState(
    CATEGORIES.some((c) => c.id === initialCat) ? initialCat : 'all'
  );
  const [searchQuery, setSearchQuery] = useState('');
  const [sortOrder, setSortOrder] = useState('featured');
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [quickQty, setQuickQty] = useState(1);

  const { addToCart, openDrawer } = useCart();

  const handleCategoryChange = (catId) => {
    setActiveCategory(catId);
    if (catId === 'all') {
      searchParams.delete('cat');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ cat: catId }, { replace: true });
    }
  };

  const filteredProducts = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    let list = ALL_PRODUCTS.filter((item) => {
      const matchesCat =
        activeCategory === 'all' ||
        item.category === activeCategory ||
        (activeCategory === 'book' && item.category === 'limited');
      const matchesQuery =
        !query ||
        item.name.toLowerCase().includes(query) ||
        (item.shopDesc || item.shortDesc).toLowerCase().includes(query) ||
        item.edition.toLowerCase().includes(query);
      return matchesCat && matchesQuery;
    });

    if (sortOrder === 'price-asc') {
      list = [...list].sort((a, b) => a.price - b.price);
    } else if (sortOrder === 'price-desc') {
      list = [...list].sort((a, b) => b.price - a.price);
    }
    return list;
  }, [activeCategory, searchQuery, sortOrder]);

  const handleOpenQuickView = (product) => {
    setQuickQty(1);
    setQuickViewProduct(product);
  };

  return (
    <div className="paper-texture min-h-[75vh] bg-[#FAF5E6] pb-20 text-[#0F1D3A]">
      <BreadcrumbBar items={[{ label: 'Cửa hàng' }]} />

      <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 sm:pt-10 lg:px-8">
        {/* Title & Release Batch Row */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
        >
          <h1 className="font-display text-3xl font-bold text-[#CA431C] sm:text-4xl">
            Cửa hàng ấn phẩm di sản
          </h1>

          <div className="mt-3 flex flex-wrap items-center gap-2.5 text-xs">
            <span className="inline-flex items-center rounded-full border border-[#CA431C]/25 bg-[#CA431C]/12 px-3 py-1 text-[11px] font-bold text-[#CA431C]">
              {RELEASE_STATUS.batch}
            </span>
            <span className="text-[#263754]">
              Còn{' '}
              <strong className="font-bold text-[#CA431C]">
                {RELEASE_STATUS.remaining} / {RELEASE_STATUS.total}
              </strong>{' '}
              bản thủ công giới hạn
            </span>
          </div>
        </motion.div>

        {/* Filter Tabs + Search & Sort */}
        <div className="mt-7 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div
            role="tablist"
            aria-label="Lọc danh mục sản phẩm"
            className="inline-flex w-fit flex-wrap items-center gap-1 rounded-full border border-[#E2D4B7] bg-[#EFE6CE] p-1"
          >
            {CATEGORIES.map((cat) => {
              const isActive = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleCategoryChange(cat.id)}
                  className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                    isActive
                      ? 'bg-white text-[#0F1D3A] shadow-xs'
                      : 'text-[#3B4E6E] hover:text-[#0F1D3A]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 sm:w-56 sm:flex-initial">
              <Search className="pointer-events-none absolute top-1/2 left-3.5 h-3.5 w-3.5 -translate-y-1/2 text-[#5A6D8C]" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Tìm ấn phẩm, phụ kiện..."
                aria-label="Tìm kiếm ấn phẩm"
                className="w-full rounded-full border border-[#DDD0B4] bg-white py-2 pr-3.5 pl-9 text-xs text-[#0F1D3A] placeholder:text-[#5A6D8C] focus:border-[#007889] focus:outline-none"
              />
            </div>

            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              aria-label="Sắp xếp theo giá"
              className="cursor-pointer rounded-full border border-[#DDD0B4] bg-white px-4 py-2 text-xs font-medium text-[#0F1D3A] focus:border-[#007889] focus:outline-none"
            >
              <option value="featured">Sắp xếp: Nổi bật</option>
              <option value="price-asc">Giá: Thấp đến cao</option>
              <option value="price-desc">Giá: Cao đến thấp</option>
            </select>
          </div>
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="mt-12 rounded-2xl border border-[#E5D7BA] bg-white/80 p-10 text-center">
            <p className="font-display text-lg font-bold text-[#0F1D3A]">
              Không tìm thấy ấn phẩm phù hợp
            </p>
            <p className="mt-1 text-xs text-[#3B4E6E]">
              Hãy thử chọn danh mục "Tất cả" hoặc xóa từ khóa tìm kiếm.
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                handleCategoryChange('all');
              }}
              className="mt-4 cursor-pointer rounded-full bg-[#007889] px-5 py-2 text-xs font-semibold text-white hover:bg-[#006270]"
            >
              Xem tất cả ấn phẩm
            </button>
          </div>
        ) : (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filteredProducts.map((product, index) => (
              <motion.article
                key={product.id}
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.06 }}
                whileHover={{ y: -4 }}
                className="group card-ceramic-shadow flex flex-col justify-between rounded-[20px] border border-[#E5D7BA] bg-white p-4 transition-shadow duration-300 hover:shadow-xl"
              >
                <div>
                  {/* Image container */}
                  <div className="relative overflow-hidden rounded-2xl bg-[#F4EBCE]">
                    <Link to={`/product/${product.id}`} className="block">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </Link>

                    {product.category === 'limited' && (
                      <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded-full bg-[#CA431C] px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-white shadow-xs">
                        <Sparkles className="h-2.5 w-2.5 text-[#EABC64]" />
                        500 bản
                      </span>
                    )}

                    <button
                      type="button"
                      onClick={() => handleOpenQuickView(product)}
                      className="absolute right-2.5 bottom-2.5 inline-flex cursor-pointer items-center gap-1 rounded-full bg-white/92 px-3 py-1.5 text-[11px] font-semibold text-[#0F1D3A] opacity-95 shadow-sm backdrop-blur-xs transition-all hover:bg-[#007889] hover:text-white md:opacity-0 md:group-hover:opacity-100"
                    >
                      <Eye className="h-3.5 w-3.5" />
                      <span>Xem nhanh</span>
                    </button>
                  </div>

                  {/* Title & Desc */}
                  <div className="mt-4 px-1">
                    <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#3B4E6E]">
                      {product.edition}
                    </p>
                    <Link to={`/product/${product.id}`}>
                      <h2 className="mt-1 font-display text-lg font-bold text-[#007889] transition-colors group-hover:text-[#CA431C]">
                        {product.name}
                      </h2>
                    </Link>
                    <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[#263754]">
                      {product.shopDesc || product.shortDesc}
                    </p>
                  </div>
                </div>

                {/* Price & Add Button */}
                <div className="mt-5 flex items-center justify-between border-t border-[#EFE5CC] px-1 pt-4">
                  <div>
                    <span className="font-display text-base font-bold text-[#CA431C] sm:text-lg">
                      {product.priceFormatted}
                    </span>
                    {product.originalPrice > product.price && (
                      <span className="ml-2 text-[11px] text-[#5A6D8C] line-through">
                        {formatVND(product.originalPrice)}
                      </span>
                    )}
                  </div>

                  <motion.button
                    whileTap={{ scale: 0.95 }}
                    onClick={() => {
                      addToCart(product, 1);
                      openDrawer();
                    }}
                    className="inline-flex cursor-pointer items-center gap-1 rounded-full border border-[#D8CCB0] bg-[#FAF5E6] px-3.5 py-1.5 text-xs font-semibold text-[#0F1D3A] transition-colors hover:border-[#CA431C] hover:bg-[#CA431C] hover:text-white"
                  >
                    <Plus className="h-3.5 w-3.5" />
                    <span>Thêm</span>
                  </motion.button>
                </div>
              </motion.article>
            ))}
          </div>
        )}
      </div>

      {/* Quick View Modal */}
      <AnimatePresence>
        {quickViewProduct && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setQuickViewProduct(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F1D3A]/50 p-4 backdrop-blur-xs"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94, y: 14 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.94, y: 14 }}
              onClick={(e) => e.stopPropagation()}
              className="relative grid w-full max-w-2xl grid-cols-1 overflow-hidden rounded-3xl border border-[#E5D7BA] bg-[#FAF5E6] shadow-2xl md:grid-cols-2"
            >
              <button
                onClick={() => setQuickViewProduct(null)}
                aria-label="Đóng xem nhanh"
                className="absolute top-3.5 right-3.5 z-10 cursor-pointer rounded-full bg-white/90 p-1.5 text-[#263754] shadow-xs hover:text-[#CA431C]"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="bg-[#EFE5CC]">
                <img
                  src={quickViewProduct.image}
                  alt={quickViewProduct.name}
                  className="h-64 w-full object-cover md:h-full"
                />
              </div>

              <div className="flex flex-col justify-between p-6">
                <div>
                  <p className="text-[10px] font-bold uppercase tracking-[0.14em] text-[#007889]">
                    {quickViewProduct.edition}
                  </p>
                  <h3 className="mt-1 font-display text-xl font-bold text-[#0F1D3A]">
                    {quickViewProduct.fullName || quickViewProduct.name}
                  </h3>
                  <div className="mt-2 flex items-baseline gap-2.5">
                    <span className="font-display text-2xl font-bold text-[#CA431C]">
                      {quickViewProduct.priceFormatted}
                    </span>
                    {quickViewProduct.originalPrice > quickViewProduct.price && (
                      <span className="text-xs text-[#5A6D8C] line-through">
                        {formatVND(quickViewProduct.originalPrice)}
                      </span>
                    )}
                  </div>
                  <p className="mt-3 text-xs leading-relaxed text-[#263754]">
                    {quickViewProduct.shortDesc}
                  </p>

                  {quickViewProduct.features && (
                    <ul className="mt-4 space-y-2 border-t border-[#E5D7BA] pt-3.5">
                      {quickViewProduct.features.map((feat) => (
                        <li
                          key={feat}
                          className="flex items-start gap-2 text-[11px] text-[#0F1D3A]"
                        >
                          <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#007889]" />
                          <span>{feat}</span>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>

                <div className="mt-6 space-y-2.5">
                  <div className="flex items-center gap-3">
                    <div className="flex items-center rounded-full border border-[#D8CCB0] bg-white px-2 py-1">
                      <button
                        type="button"
                        onClick={() => setQuickQty((q) => Math.max(1, q - 1))}
                        className="cursor-pointer px-2 text-sm font-bold text-[#0F1D3A]"
                      >
                        -
                      </button>
                      <span className="min-w-[24px] text-center text-xs font-bold">
                        {quickQty}
                      </span>
                      <button
                        type="button"
                        onClick={() => setQuickQty((q) => q + 1)}
                        className="cursor-pointer px-2 text-sm font-bold text-[#0F1D3A]"
                      >
                        +
                      </button>
                    </div>

                    <button
                      type="button"
                      onClick={() => {
                        addToCart(quickViewProduct, quickQty);
                        setQuickViewProduct(null);
                        openDrawer();
                      }}
                      className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#CA431C] py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#AE3715]"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      <span>Thêm vào giỏ</span>
                    </button>
                  </div>

                  <Link
                    to={`/product/${quickViewProduct.id}`}
                    onClick={() => setQuickViewProduct(null)}
                    className="block text-center text-xs font-semibold text-[#007889] hover:underline"
                  >
                    Xem trang chi tiết ấn phẩm →
                  </Link>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
