import { useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Check,
  Minus,
  Plus,
  ShoppingBag,
  Sparkles,
} from 'lucide-react';
import BreadcrumbBar from '../components/BreadcrumbBar';
import { ALL_PRODUCTS, formatVND } from '../data/products';
import { useCart } from '../context/CartContext';

export default function ProductDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { addToCart, openDrawer } = useCart();
  const [quantity, setQuantity] = useState(1);

  const product =
    ALL_PRODUCTS.find((p) => p.id === id) || ALL_PRODUCTS[0];

  const related = ALL_PRODUCTS.filter((p) => p.id !== product.id).slice(0, 3);

  return (
    <div className="paper-texture min-h-[75vh] bg-[#FAF5E6] pb-20 text-[#0F1D3A]">
      <BreadcrumbBar
        items={[
          { label: 'Cửa hàng', path: '/shop' },
          { label: product.name },
        ]}
      />

      <div className="mx-auto max-w-6xl px-4 pt-8 sm:px-6 lg:px-8">
        <Link
          to="/shop"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#007889] hover:text-[#CA431C]"
        >
          <ArrowLeft className="h-3.5 w-3.5" />
          <span>Quay lại Cửa hàng</span>
        </Link>

        <div className="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
          {/* Left Image */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            className="card-ceramic-shadow overflow-hidden rounded-3xl border border-[#E5D7BA] bg-white p-3 lg:col-span-6"
          >
            <div className="relative overflow-hidden rounded-2xl bg-[#EFE5CC]">
              <img
                src={product.image}
                alt={product.name}
                className="aspect-[4/3] w-full object-cover"
              />
              {product.ribbon && (
                <span className="absolute top-3 left-3 inline-flex items-center gap-1 rounded-full bg-[#CA431C] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                  <Sparkles className="h-3 w-3 text-[#EABC64]" />
                  {product.ribbon}
                </span>
              )}
            </div>
          </motion.div>

          {/* Right Info */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.08 }}
            className="lg:col-span-6"
          >
            <p className="text-[11px] font-bold uppercase tracking-[0.16em] text-[#007889]">
              {product.edition}
            </p>
            <h1 className="mt-1.5 font-display text-3xl font-bold text-[#CA431C] sm:text-4xl">
              {product.fullName || product.name}
            </h1>

            <div className="mt-4 flex items-baseline gap-3">
              <span className="font-display text-3xl font-bold text-[#CA431C]">
                {product.priceFormatted}
              </span>
              {product.originalPrice > product.price && (
                <span className="text-sm text-[#5A6D8C] line-through">
                  {formatVND(product.originalPrice)}
                </span>
              )}
            </div>

            <p className="mt-4 text-sm leading-relaxed text-[#263754]">
              {product.shortDesc}
            </p>

            {product.features && product.features.length > 0 && (
              <ul className="mt-5 space-y-2.5 border-t border-[#E5D7BA] pt-5">
                {product.features.map((feat) => (
                  <li
                    key={feat}
                    className="flex items-start gap-2.5 text-xs text-[#0F1D3A]"
                  >
                    <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#007889]/12 text-[#007889]">
                      <Check className="h-3 w-3 stroke-[2.5]" />
                    </span>
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>
            )}

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <div className="inline-flex items-center rounded-full border border-[#D8CCB0] bg-white px-2 py-1.5">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  className="cursor-pointer px-2.5 text-[#0F1D3A] hover:text-[#CA431C]"
                  aria-label="Giảm số lượng"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="min-w-[28px] text-center text-xs font-bold">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  className="cursor-pointer px-2.5 text-[#0F1D3A] hover:text-[#CA431C]"
                  aria-label="Tăng số lượng"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  addToCart(product, quantity);
                  openDrawer();
                }}
                className="inline-flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-full bg-[#CA431C] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-white shadow-md transition-colors hover:bg-[#AE3715]"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>Thêm vào giỏ hàng</span>
              </button>

              <button
                type="button"
                onClick={() => {
                  addToCart(product, quantity, { silent: true });
                  navigate('/checkout');
                }}
                className="cursor-pointer rounded-full border border-[#007889] px-6 py-3 text-xs font-semibold uppercase tracking-wider text-[#007889] transition-colors hover:bg-[#007889] hover:text-white"
              >
                Mua ngay
              </button>
            </div>
          </motion.div>
        </div>

        {/* Related Products */}
        <section className="mt-16 border-t border-[#E5D7BA] pt-12">
          <h2 className="font-display text-2xl font-bold text-[#0F1D3A]">
            Ấn phẩm &amp; Vật phẩm liên quan
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-3">
            {related.map((item) => (
              <Link
                key={item.id}
                to={`/product/${item.id}`}
                className="group card-ceramic-shadow rounded-2xl border border-[#E5D7BA] bg-white p-4 transition-transform hover:-translate-y-1"
              >
                <div className="overflow-hidden rounded-xl bg-[#EFE5CC]">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>
                <p className="mt-3 text-[10px] font-bold uppercase tracking-wider text-[#007889]">
                  {item.edition}
                </p>
                <h3 className="mt-0.5 font-display text-base font-bold text-[#0F1D3A] group-hover:text-[#CA431C]">
                  {item.name}
                </h3>
                <p className="mt-1 font-display text-sm font-bold text-[#CA431C]">
                  {item.priceFormatted}
                </p>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
