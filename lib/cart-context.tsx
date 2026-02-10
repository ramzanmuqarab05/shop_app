import React, { createContext, useContext, useState, useMemo, useCallback, ReactNode } from "react";
import AsyncStorage from "@react-native-async-storage/async-storage";
import { CartItem, Product } from "./store-data";

interface CartContextValue {
  items: CartItem[];
  addToCart: (product: Product, color: string, size?: string) => void;
  removeFromCart: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  totalItems: number;
  totalPrice: number;
}

const CartContext = createContext<CartContextValue | null>(null);

const CART_KEY = "shop_cart";

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);

  React.useEffect(() => {
    AsyncStorage.getItem(CART_KEY).then((data) => {
      if (data) {
        try {
          setItems(JSON.parse(data));
        } catch {}
      }
    });
  }, []);

  const saveCart = useCallback((newItems: CartItem[]) => {
    setItems(newItems);
    AsyncStorage.setItem(CART_KEY, JSON.stringify(newItems));
  }, []);

  const addToCart = useCallback(
    (product: Product, color: string, size?: string) => {
      setItems((prev) => {
        const existing = prev.find((i) => i.product.id === product.id);
        let newItems: CartItem[];
        if (existing) {
          newItems = prev.map((i) =>
            i.product.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
          );
        } else {
          newItems = [...prev, { product, quantity: 1, selectedColor: color, selectedSize: size }];
        }
        AsyncStorage.setItem(CART_KEY, JSON.stringify(newItems));
        return newItems;
      });
    },
    []
  );

  const removeFromCart = useCallback(
    (productId: string) => {
      setItems((prev) => {
        const newItems = prev.filter((i) => i.product.id !== productId);
        AsyncStorage.setItem(CART_KEY, JSON.stringify(newItems));
        return newItems;
      });
    },
    []
  );

  const updateQuantity = useCallback(
    (productId: string, quantity: number) => {
      if (quantity <= 0) {
        removeFromCart(productId);
        return;
      }
      setItems((prev) => {
        const newItems = prev.map((i) =>
          i.product.id === productId ? { ...i, quantity } : i
        );
        AsyncStorage.setItem(CART_KEY, JSON.stringify(newItems));
        return newItems;
      });
    },
    [removeFromCart]
  );

  const clearCart = useCallback(() => {
    saveCart([]);
  }, [saveCart]);

  const totalItems = useMemo(
    () => items.reduce((sum, i) => sum + i.quantity, 0),
    [items]
  );

  const totalPrice = useMemo(
    () => items.reduce((sum, i) => sum + i.product.price * i.quantity, 0),
    [items]
  );

  const value = useMemo(
    () => ({
      items,
      addToCart,
      removeFromCart,
      updateQuantity,
      clearCart,
      totalItems,
      totalPrice,
    }),
    [items, addToCart, removeFromCart, updateQuantity, clearCart, totalItems, totalPrice]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return context;
}
