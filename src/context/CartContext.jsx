import { createContext, useContext, useEffect, useRef, useState } from "react";

const CartContext = createContext();
const CART_STORAGE_KEY = "riana_kesuma_storefront_cart";
const WISHLIST_STORAGE_KEY = "riana_kesuma_wishlist";

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem(WISHLIST_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [promoCode, setPromoCode] = useState("");
  const [toast, setToast] = useState("");
  const [isChatOpen, setIsChatOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const toastTimerRef = useRef(null);

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  useEffect(() => {
    localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
  }, [wishlist]);

  const showToast = (message) => {
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setToast(message);
    toastTimerRef.current = setTimeout(() => setToast(""), 2800);
  };

  const addToCart = (product, size, color, qty = 1) => {
    const cartKey = `${product.id}-${size}-${color}`;
    setItems((prev) => {
      const exists = prev.find((i) => i.cartKey === cartKey);
      if (exists) {
        return prev.map((i) =>
          i.cartKey === cartKey ? { ...i, quantity: i.quantity + qty } : i,
        );
      }
      return [
        ...prev,
        {
          cartKey,
          id: product.id,
          name: product.name,
          price: product.price,
          image: product.images[0],
          size,
          color,
          quantity: qty,
        },
      ];
    });
    showToast(`${product.name} (${size}) ditambahkan ke tas`);
  };

  const updateQuantity = (cartKey, delta) => {
    setItems((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const removeFromCart = (cartKey) => {
    setItems((prev) => prev.filter((item) => item.cartKey !== cartKey));
  };

  const clearCart = () => {
    setItems([]);
    setPromoCode("");
  };

  const toggleWishlist = (productId, options = {}) => {
    const isAlreadySaved = wishlist.includes(productId);
    setWishlist((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId],
    );

    if (!isAlreadySaved && options.openOnAdd) {
      setIsWishlistOpen(true);
    }
  };

  const applyPromo = (code) => {
    const clean = code.trim().toUpperCase();
    if (clean === "RIANA10") {
      setPromoCode("RIANA10");
      showToast("Kode promo RIANA10 (diskon 10%) berhasil diterapkan");
      return { success: true, message: "Diskon 10% berhasil diterapkan." };
    }
    setPromoCode("");
    return {
      success: false,
      message: "Kode promo tidak valid. Coba gunakan RIANA10.",
    };
  };

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const discount = promoCode === "RIANA10" ? Math.round(subtotal * 0.1) : 0;

  return (
    <CartContext.Provider
      value={{
        items,
        wishlist,
        promoCode,
        totalItems,
        subtotal,
        discount,
        toast,
        isChatOpen,
        setIsChatOpen,
        isWishlistOpen,
        setIsWishlistOpen,
        addToCart,
        updateQuantity,
        removeFromCart,
        clearCart,
        toggleWishlist,
        applyPromo,
        showToast,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);
