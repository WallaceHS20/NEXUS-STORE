"use client";

import { ReactNode } from "react";
import { CartProvider } from "@/contexts/Cart";
import { ProductsProvider } from "@/contexts/Products";
import { IGetProduct } from "@/interfaces/products";

interface Props {
  children: ReactNode;
  products: IGetProduct[];
}

export function GlobalProvider({ children, products }: Props) {
  return (
    <ProductsProvider products={products}>
      <CartProvider>{children}</CartProvider>
    </ProductsProvider>
  );
}
