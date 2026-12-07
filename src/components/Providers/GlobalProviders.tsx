"use client";

import { ReactNode } from "react";
import { CartProvider } from "@/contexts/Cart";

interface Props {
  children: ReactNode;
}

export function GlobalProvider({ children }: Props) {
  return <CartProvider>{children}</CartProvider>;
}
