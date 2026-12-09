"use client";

import {
  createContext,
  ReactNode,
  useContext,
} from "react";
import { IGetProduct } from "@/interfaces/products";

const ProductsContext = createContext<IGetProduct[] | undefined>(undefined);

export function ProductsProvider({
  children,
  products,
}: {
  children: ReactNode;
  products: IGetProduct[];
}) {
  return (
    <ProductsContext.Provider value={products}>
      {children}
    </ProductsContext.Provider>
  );
}

export function useProductsContext() {
  const context = useContext(ProductsContext);

  if (!context) {
    throw new Error(
      "useProductsContext deve ser usado dentro de ProductsProvider",
    );
  }

  return context;
}
