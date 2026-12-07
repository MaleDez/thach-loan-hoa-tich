import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Check, Sparkles } from 'lucide-react';
import { PRODUCTS } from '../../data/products';
import { useCart } from '../../context/CartContext';
import NoBreakPopUp from '../NoBreakPopUp';

export default function ProductSection() {
  const { addToCart, openDrawer } = useCart();

  const handlePreorder = (product) => {
    addToCart(product, 1);
    openDrawer();
  };

  return (
    <section
      id="versions"
      className="bg-gradient-to-b from-[#FAF5E6] to-[#F4EBCE]/85 py-16 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55 }}
          className="mx-auto max-w-2xl text-center"
        >
          <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#007889]">
            HAI ẤN BẢN TUYỆT TÁC
          </p>
          <h2 className="mt-2 font-display text-3xl font-bold text-[#CA431C] sm:text-4xl">
            Lựa Chọn Phiên Bản Trải Nghiệm
          </h2>
          <p className="mt-3 text-xs leading-relaxed text-[#263754] sm:text-sm">
            Mỗi ấn bản đều mang trọn tinh hoa di sản Nam Bộ và được gia công tỉ mỉ bằng công nghệ đóng sách thủ công cao cấp.
          </p>
        </motion.div>

        {/* Two Product Cards */}
        <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2 lg:gap-10">
          {PRODUCTS.map((product, index) => (
            <motion.article
              key={product.id}
              initial={{ opacity: 0, y: 26 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, delay: index * 0.12 }}
              whileHover={{ y: -6 }}
              className="group card-ceramic-shadow relative flex flex-col justify-between rounded-[22px] border border-[#E2D4B7] bg-[#FAF5E6] p-6 transition-shadow duration-300 hover:shadow-2xl sm:p-7"
            >
              {/* Top-right Limited Ribbon */}
              {product.ribbon && (
                <div className="absolute -top-3.5 right-6 z-10 inline-flex items-center gap-1.5 rounded-full bg-[#CA431C] px-4 py-1.5 text-[10px] font-bold uppercase tracking-[0.1em] text-white shadow-md">
                  <Sparkles className="h-3 w-3 text-[#EABC64]" />
                  <span>{product.ribbon}</span>
                </div>
              )}

              <div>
                {/* Image Box */}
                <Link
                  to={`/product/${product.id}`}
                  className="relative block overflow-hidden rounded-2xl border border-[#E6DAC0] bg-[#EFE5CC]"
                >
                  <img
                    src={product.image}
                    alt={`${product.name} - ${product.edition}`}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {product.imageBadge && (
                    <span className="absolute bottom-3 left-3 rounded-md bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#0F1D3A] shadow-xs backdrop-blur-xs">
                      {product.imageBadge}
                    </span>
                  )}
                </Link>

                {/* Edition & Title */}
                <div className="mt-6">
                  <p className="text-[11px] font-bold uppercase tracking-[0.14em] text-[#007889]">
                    {product.edition}
                  </p>
                  <Link to={`/product/${product.id}`}>
                    <h3 className="mt-1 font-display text-2xl font-bold text-[#0F1D3A] transition-colors group-hover:text-[#CA431C]">
                      {product.name}
                    </h3>
                  </Link>

                  {/* Price */}
                  <div className="mt-2.5 flex items-baseline gap-3">
                    <span className="font-display text-2xl font-bold text-[#CA431C] sm:text-[28px]">
                      {product.priceFormatted}
                    </span>
                    {product.originalPriceFormatted && (
                      <span className="text-xs text-[#5A6D8C] line-through">
                        {product.originalPriceFormatted}
                      </span>
                    )}
                  </div>

                  {/* Features */}
                  <ul className="mt-5 space-y-2.5 border-t border-[#E6DAC0] pt-5">
                    {product.features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-2.5 text-xs leading-relaxed text-[#0F1D3A]"
                      >
                        <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-[#007889]/12 text-[#007889]">
                          <Check className="h-3 w-3 stroke-[2.5]" />
                        </span>
                        <span>
                          <NoBreakPopUp text={feature} />
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* CTA Button */}
              <div className="mt-7">
                <motion.button
                  whileHover={{ scale: 1.015 }}
                  whileTap={{ scale: 0.985 }}
                  onClick={() => handlePreorder(product)}
                  className={`w-full cursor-pointer rounded-full py-3.5 text-xs font-semibold uppercase tracking-[0.1em] transition-colors ${
                    product.isPrimary
                      ? 'bg-[#CA431C] text-white shadow-md hover:bg-[#B23815]'
                      : 'border-[1.5px] border-[#007889] bg-transparent text-[#007889] hover:bg-[#007889] hover:text-white'
                  }`}
                >
                  {product.ctaLabel}
                </motion.button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
