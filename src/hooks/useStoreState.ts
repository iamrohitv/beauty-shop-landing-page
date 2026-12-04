import { useCallback, useMemo, useState } from 'react';
import type { Product } from '../data/storeData';

export interface CartItem {
  product: Product;
  quantity: number;
}

export function useStoreState() {
  const [cart, setCart] = useState<CartItem[]>([
    {
      product: {
        id: 'silksculpt-serum',
        name: 'SilkSculpt Serum',
        category: 'Skin Care',
        filterKey: 'Skin Care',
        price: 35.0,
        oldPrice: 70.0,
        discountBadge: '50% off',
        rating: 4.9,
        image: '/assets/images/prod-silksculpt-serum.jpg',
        description: 'Cold-pressed botanical peptides and hyaluronic complexes.',
      },
      quantity: 1,
    },
  ]);
  const [wishlist, setWishlist] = useState<Set<string>>(() => new Set(['silkskin-serum']));
  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [announcement, setAnnouncement] = useState('');

  const announce = useCallback((msg: string) => {
    setAnnouncement(msg);
    window.setTimeout(() => {
      setAnnouncement((current) => (current === msg ? '' : current));
    }, 3200);
  }, []);

  const addToCart = useCallback(
    (product: Product, qty = 1) => {
      setCart((prev) => {
        const existing = prev.find((item) => item.product.id === product.id);
        if (existing) {
          return prev.map((item) =>
            item.product.id === product.id
              ? { ...item, quantity: item.quantity + qty }
              : item,
          );
        }
        return [...prev, { product, quantity: qty }];
      });
      announce(`${product.name} added to your shopping bag.`);
    },
    [announce],
  );

  const updateCartQty = useCallback((productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  }, []);

  const removeFromCart = useCallback((productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
  }, []);

  const toggleWishlist = useCallback(
    (product: Product) => {
      setWishlist((prev) => {
        const next = new Set(prev);
        if (next.has(product.id)) {
          next.delete(product.id);
          announce(`${product.name} removed from wishlist.`);
        } else {
          next.add(product.id);
          announce(`${product.name} saved to wishlist.`);
        }
        return next;
      });
    },
    [announce],
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart],
  );

  const cartSubtotal = useMemo(
    () => cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0),
    [cart],
  );

  return {
    cart,
    cartCount,
    cartSubtotal,
    wishlist,
    activeCategory,
    setActiveCategory,
    isCartOpen,
    setIsCartOpen,
    isSearchOpen,
    setIsSearchOpen,
    quickViewProduct,
    setQuickViewProduct,
    announcement,
    announce,
    addToCart,
    updateCartQty,
    removeFromCart,
    toggleWishlist,
  };
}
