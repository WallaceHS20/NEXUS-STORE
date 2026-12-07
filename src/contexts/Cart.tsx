"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  ReactNode,
} from "react";
import { AddCartItemInput, CartKey, IPaymentCart } from "@/interfaces/products";
import FloatingCart from "@/components/FloatingCart";

interface CartContextValue {
  cart: IPaymentCart[];
  totalItems: number;
  handleAddItem: (paymentCart: AddCartItemInput) => void;
  removeItemsCarts: (itemsIdCart: number[]) => void;
  clearCart: () => void;
}

const STORAGE_KEY = "@nexus-store:cart";

const CartContext = createContext<CartContextValue | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<IPaymentCart[]>([]);
  const [isHydrated, setIsHydrated] = useState(false);

  const nextIdRef = useRef<number>(1);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed: IPaymentCart[] = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setCart(parsed);
          const maxId = parsed.reduce(
            (max, item) => Math.max(max, item[CartKey.ID_CART] ?? 0),
            0,
          );
          nextIdRef.current = maxId + 1;
        }
      }
    } catch (error) {
      console.error("Erro ao carregar carrinho do localStorage:", error);
    } finally {
      setIsHydrated(true);
    }
  }, []);

  useEffect(() => {
    if (!isHydrated) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(cart));
    } catch (error) {
      console.error("Erro ao salvar carrinho no localStorage:", error);
    }
  }, [cart, isHydrated]);

  const handleAddItem = useCallback((paymentCart: AddCartItemInput) => {
    const newId = nextIdRef.current++;

    const dataItem = {
      ...paymentCart,
      [CartKey.ID_CART]: newId,
    } as IPaymentCart;

    setCart((prev) => [...prev, dataItem]);
  }, []);

  const removeItemsCarts = useCallback((itemsIdCart: number[]) => {
    if (itemsIdCart.length === 0) return;

    const idsToRemove = new Set(itemsIdCart);
    setCart((prev) =>
      prev.filter((cartItem) => !idsToRemove.has(cartItem[CartKey.ID_CART])),
    );
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const value = useMemo<CartContextValue>(
    () => ({
      cart,
      totalItems: cart.length,
      handleAddItem,
      removeItemsCarts,
      clearCart,
    }),
    [cart, handleAddItem, removeItemsCarts, clearCart],
  );

  return (
    <CartContext.Provider value={value}>
      {
        <>
          {children}
          <FloatingCart />
        </>
      }
    </CartContext.Provider>
  );
};

export const useCartContext = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error("useCartContext deve ser usado dentro de CartProvider");
  }
  return context;
};
