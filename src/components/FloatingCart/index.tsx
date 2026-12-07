"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { useCartContext } from "@/contexts/Cart";

export default function FloatingCart() {
  const pathname = usePathname();
  const { totalItems } = useCartContext();

  const [isBouncing, setIsBouncing] = useState(false);
  const prevTotalRef = useRef<number | null>(null);

  useEffect(() => {
    if (prevTotalRef.current === null) {
      prevTotalRef.current = totalItems;
      return;
    }

    if (totalItems > prevTotalRef.current) {
      setIsBouncing(true);
      const timer = window.setTimeout(() => setIsBouncing(false), 550);
      prevTotalRef.current = totalItems;
      return () => window.clearTimeout(timer);
    }

    prevTotalRef.current = totalItems;
  }, [totalItems]);

  if (pathname === "/cart" || pathname.startsWith("/cart/")) {
    return null;
  }

  return (
    <Link
      href="/cart"
      aria-label={`Abrir carrinho com ${totalItems} ${
        totalItems === 1 ? "produto" : "produtos"
      }`}
      className={`group fixed right-5 bottom-5 z-50 flex h-14 w-14 items-center justify-center rounded-full border bg-background/95 text-foreground shadow-[0_8px_30px_rgb(0,0,0,0.08)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/50 hover:shadow-[0_12px_32px_rgb(0,0,0,0.12)] active:scale-95 sm:right-7 sm:bottom-7 ${
        isBouncing
          ? "-translate-y-3 scale-110 border-primary shadow-[0_14px_34px_rgba(101,163,13,0.3)]"
          : "border-border"
      }`}
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.9"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`h-5 w-5 transition-transform duration-300 ${
          isBouncing
            ? "-rotate-12 scale-110 text-primary"
            : "group-hover:text-primary"
        }`}
      >
        <circle cx="8" cy="21" r="1" />
        <circle cx="19" cy="21" r="1" />
        <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
      </svg>

      <span
        className={`absolute -top-1 -right-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 font-mono text-[11px] font-bold text-primary-foreground ring-2 ring-background transition-transform duration-300 ${
          isBouncing ? "scale-125" : "group-hover:scale-105"
        }`}
      >
        {totalItems}
      </span>
    </Link>
  );
}
