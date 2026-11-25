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
          initial={{ opacity: 0, y: 24, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.95 }}
          className="fixed right-5 bottom-5 z-50 flex max-w-sm items-center gap-3 rounded-xl border border-[#E5D8BC] bg-white px-4 py-3 shadow-xl"
          role="status"
        >
          {toast.type === 'error' ? (
            <AlertCircle className="h-5 w-5 shrink-0 text-[#CA431C]" />
          ) : (
            <CheckCircle2 className="h-5 w-5 shrink-0 text-[#2FAF8E]" />
          )}
          <p className="text-xs font-medium text-[#0F1D3A]">{toast.message}</p>
          <button
            onClick={dismissToast}
            className="ml-1 cursor-pointer text-[#007889]/70 hover:text-[#CA431C]"
            aria-label="Đóng thông báo"
          >
            <X className="h-4 w-4" />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
