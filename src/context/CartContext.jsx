import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { ALL_PRODUCTS, PROMO_CODES } from '../data/products';

const STORAGE_KEY = 'tlht_cart_v1';
const PROMO_STORAGE_KEY = 'tlht_promo_v1';
const NOTE_STORAGE_KEY = 'tlht_note_v1';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed)
        ? parsed.map((item) => {
            const latest = ALL_PRODUCTS.find((p) => p.id === item.id);
            return latest
              ? {
                  ...item,
                  price: latest.price,
                  originalPrice: latest.originalPrice || latest.price,
                }
              : item;
          })
        : [];
    } catch {
      return [];
    }
  });

  const [promoCode, setPromoCode] = useState('');

  const [orderNote, setOrderNote] = useState(() => {
    try {
      return localStorage.getItem(NOTE_STORAGE_KEY) || '';
    } catch {
      return '';
    }
  });

  const [isDrawerOpen, setIsDrawerOpen] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota errors in demo mode
    }
    if (items.length === 0 && promoCode) {
      setPromoCode('');
    }
  }, [items, promoCode]);

  useEffect(() => {
    try {
      if (promoCode) {
        localStorage.setItem(PROMO_STORAGE_KEY, promoCode);
      } else {
        localStorage.removeItem(PROMO_STORAGE_KEY);
      }
    } catch {
      // Ignore storage quota errors in demo mode
    }
  }, [promoCode]);

  useEffect(() => {
    try {
      if (orderNote) {
        localStorage.setItem(NOTE_STORAGE_KEY, orderNote);
      } else {
        localStorage.removeItem(NOTE_STORAGE_KEY);
      }
    } catch {
      // Ignore storage quota errors in demo mode
    }
  }, [orderNote]);

  const showToast = (message, type = 'success') => {
    const id = Date.now();
    setToast({ id, message, type });
    setTimeout(() => {
      setToast((current) => (current?.id === id ? null : current));
    }, 3600);
  };

  const addToCart = (product, quantity = 1, { silent = false } = {}) => {
    setItems((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [
        ...prev,
        {
          id: product.id,
          name: product.name,
          fullName: product.fullName || product.name,
          edition: product.edition,
          price: product.price,
          originalPrice: product.originalPrice || product.price,
          image: product.image,
          category: product.category || 'book',
          quantity,
        },
      ];
    });
    if (!silent) {
      showToast(`Đã thêm "${product.name}" vào giỏ hàng`);
    }
  };

  const updateQuantity = (productId, delta) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const removeFromCart = (productId) => {
    setItems((prev) => prev.filter((item) => item.id !== productId));
  };

  const clearCart = () => {
    setItems([]);
    setPromoCode('');
    setOrderNote('');
  };

  const promoInfo = useMemo(() => {
    if (!promoCode) return null;
    return PROMO_CODES[promoCode] || null;
  }, [promoCode]);

  const applyPromoCode = (rawCode) => {
    const normalized = rawCode.trim().toUpperCase();
    if (!normalized) {
      showToast('Vui lòng nhập mã tri ân.', 'error');
      return false;
    }
    const found = PROMO_CODES[normalized];
    if (!found) {
      showToast('Mã tri ân không hợp lệ. Thử: CHOLON2026', 'error');
      return false;
    }
    setPromoCode(found.code);
    showToast(`Đã áp dụng mã ${found.code} (-50.000 VNĐ)`);
    return true;
  };

  const removePromoCode = () => {
    setPromoCode('');
    showToast('Đã gỡ mã ưu đãi');
  };

  const totalCount = useMemo(
    () => items.reduce((sum, item) => sum + item.quantity, 0),
    [items]
  );

  const totalPrice = useMemo(
    () => items.reduce((sum, item) => sum + item.price * item.quantity, 0),
    [items]
  );

  const originalTotalPrice = useMemo(
    () =>
      items.reduce(
        (sum, item) => sum + (item.originalPrice || item.price) * item.quantity,
        0
      ),
    [items]
  );

  const earlyBirdSavings = Math.max(0, originalTotalPrice - totalPrice);
  const promoDiscount =
    items.length > 0 && promoInfo ? Math.min(promoInfo.discount, totalPrice) : 0;

  return (
    <CartContext.Provider
      value={{
        items,
        totalCount,
        totalPrice,
        originalTotalPrice,
        earlyBirdSavings,
        promoCode,
        promoInfo,
        promoDiscount,
        orderNote,
        setOrderNote,
        applyPromoCode,
        removePromoCode,
        isDrawerOpen,
        openDrawer: () => setIsDrawerOpen(true),
        closeDrawer: () => setIsDrawerOpen(false),
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        toast,
        dismissToast: () => setToast(null),
        showToast,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error('useCart must be used within CartProvider');
  }
  return ctx;
}
