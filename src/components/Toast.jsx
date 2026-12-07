import { AnimatePresence, motion } from 'framer-motion';
import { CheckCircle2, AlertCircle, X } from 'lucide-react';
import { useCart } from '../context/CartContext';

export default function Toast() {
  const { toast, dismissToast } = useCart();

  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          key={toast.id}
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.92 }}
          transition={{ duration: 0.2 }}
          className="fixed top-1/2 left-1/2 z-[60] flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-3 rounded-2xl border border-[#DFD2B4] bg-white px-7 py-6 text-center shadow-2xl"
          role="status"
        >
          <button
            onClick={dismissToast}
            className="absolute top-3.5 right-3.5 cursor-pointer rounded-full p-1 text-[#5A6D8C] transition-colors hover:bg-[#FAF5E6] hover:text-[#CA431C]"
            aria-label="Đóng thông báo"
          >
            <X className="h-5 w-5" />
          </button>

          {toast.type === 'error' ? (
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#CA431C]/12 text-[#CA431C]">
              <AlertCircle className="h-7 w-7" />
            </div>
          ) : (
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#2FAF8E]/15 text-[#2FAF8E]">
              <CheckCircle2 className="h-7 w-7" />
            </div>
          )}

          <p className="text-base font-semibold leading-snug text-[#0F1D3A]">
            {toast.message}
          </p>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
