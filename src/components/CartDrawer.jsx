import { AnimatePresence, motion } from 'framer-motion';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { formatVND } from '../data/products';

export default function CartDrawer() {
  const {
    items,
    totalPrice,
    totalCount,
    isDrawerOpen,
    closeDrawer,
    updateQuantity,
    removeFromCart,
  } = useCart();
  const navigate = useNavigate();

  const handleGoTo = (path) => {
    closeDrawer();
    navigate(path);
  };

  return (
    <AnimatePresence>
      {isDrawerOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeDrawer}
            className="fixed inset-0 z-50 bg-[#0F1D3A]/45 backdrop-blur-[2px]"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="fixed top-0 right-0 z-50 flex h-full w-full max-w-md flex-col bg-[#FAF5E6] shadow-2xl"
            aria-label="Giỏ hàng"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[#E5D8BC] bg-[#CA431C] px-6 py-4 text-white">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5 text-[#EABC64]" />
                <h2 className="font-display text-lg font-semibold">
                  Giỏ hàng ({totalCount})
                </h2>
              </div>
              <button
                onClick={closeDrawer}
                className="cursor-pointer rounded-full p-1.5 transition-colors hover:bg-white/15"
                aria-label="Đóng giỏ hàng"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-6 py-5">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#F4EBCE] text-[#007889]">
                    <ShoppingBag className="h-7 w-7" />
                  </div>
                  <p className="mt-4 font-display text-lg font-semibold text-[#0F1D3A]">
                    Giỏ hàng đang trống
                  </p>
                  <p className="mt-1 max-w-xs text-xs text-[#3B4E6E]">
                    Khám phá hai ấn bản đặc biệt của Thạch Loan Hoa Tích để thêm vào bộ sưu tập.
                  </p>
                  <button
                    onClick={() => handleGoTo('/shop')}
                    className="mt-5 cursor-pointer rounded-full border border-[#007889] px-5 py-2 text-xs font-semibold uppercase tracking-wider text-[#007889] transition-colors hover:bg-[#007889] hover:text-white"
                  >
                    Tiếp tục mua sắm
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="flex gap-4 rounded-xl border border-[#E6DAC0] bg-white p-3.5 shadow-xs"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-20 w-20 shrink-0 rounded-lg object-cover"
                      />
                      <div className="flex flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <p className="text-[10px] font-semibold uppercase tracking-wider text-[#007889]">
                              {item.edition}
                            </p>
                            <h3 className="font-display text-sm font-bold text-[#0F1D3A]">
                              {item.name}
                            </h3>
                          </div>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="cursor-pointer text-[#5A6D8C] transition-colors hover:text-[#CA431C]"
                            aria-label={`Xóa ${item.name}`}
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </div>

                        <div className="mt-2 flex items-center justify-between">
                          <div className="flex items-center rounded-full border border-[#D8CCB0] bg-[#FAF5E6]">
                            <button
                              onClick={() => updateQuantity(item.id, -1)}
                              className="cursor-pointer px-2 py-1 text-[#0F1D3A] hover:text-[#CA431C]"
                              aria-label="Giảm số lượng"
                            >
                              <Minus className="h-3 w-3" />
                            </button>
                            <span className="min-w-[24px] text-center text-xs font-semibold">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQuantity(item.id, 1)}
                              className="cursor-pointer px-2 py-1 text-[#0F1D3A] hover:text-[#CA431C]"
                              aria-label="Tăng số lượng"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                          <span className="text-xs font-bold text-[#CA431C]">
                            {formatVND(item.price * item.quantity)}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {items.length > 0 && (
              <div className="border-t border-[#E5D8BC] bg-white px-6 py-5">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[#263754]">Tạm tính</span>
                  <span className="font-display text-lg font-bold text-[#CA431C]">
                    {formatVND(totalPrice)}
                  </span>
                </div>
                <div className="mt-4 grid grid-cols-2 gap-3">
                  <button
                    onClick={() => handleGoTo('/cart')}
                    className="cursor-pointer rounded-full border border-[#007889] py-2.5 text-xs font-semibold uppercase tracking-wider text-[#007889] transition-colors hover:bg-[#007889]/10"
                  >
                    Xem giỏ hàng
                  </button>
                  <button
                    onClick={() => handleGoTo('/checkout')}
                    className="inline-flex cursor-pointer items-center justify-center gap-1.5 rounded-full bg-[#CA431C] py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition-colors hover:bg-[#AE3715]"
                  >
                    <span>Đặt hàng</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
