"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCartContext } from "@/contexts/Cart";
import { CartKey } from "@/interfaces/products";

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/products", label: "Produtos" },
  { href: "/cart", label: "Carrinho" },
];

export default function Header() {
  const pathname = usePathname();
  const { cart } = useCartContext();
  const [mounted, setMounted] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const totalUnits = useMemo(() => {
    if (!mounted) return 0;
    return cart
      .filter((item) => item[CartKey.IS_CONTABILIZE])
      .reduce((sum, item) => sum + item[CartKey.UNITYS], 0);
  }, [cart, mounted]);

  const isActive = (href: string) => {
    if (href === "/") return pathname === "/";
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 sm:py-5">
        {/* Marca */}
        <Link
          href="/"
          onClick={() => setMobileOpen(false)}
          className="text-2xl font-black tracking-tight text-foreground"
        >
          NEXUS<span className="text-primary">.</span>
        </Link>

        {/* Navegação Desktop */}
        <nav aria-label="Navegação principal" className="hidden items-center gap-8 md:flex">
          {navLinks.map((item) => {
            const active = isActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`relative text-sm font-medium transition-colors ${
                  active
                    ? "font-bold text-foreground"
                    : "text-muted hover:text-primary"
                }`}
              >
                <span>{item.label}</span>
                {active && (
                  <span className="absolute -bottom-2 left-0 h-0.5 w-full rounded-full bg-primary" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Ações direitas (Carrinho + CTA + Botão Mobile) */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <Link
            href="/cart"
            onClick={() => setMobileOpen(false)}
            aria-label={`Abrir carrinho com ${totalUnits} ${
              totalUnits === 1 ? "unidade" : "unidades"
            }`}
            className={`inline-flex items-center gap-2 whitespace-nowrap rounded-full border px-3.5 py-2 text-xs font-bold transition sm:px-4 sm:py-2.5 sm:text-sm ${
              isActive("/cart")
                ? "border-primary bg-primary/10 text-primary"
                : "border-border bg-surface text-foreground hover:border-primary/40 hover:bg-surface-hover"
            }`}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-4 w-4 text-primary"
            >
              <circle cx="8" cy="21" r="1" />
              <circle cx="19" cy="21" r="1" />
              <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
            </svg>
            <span className="hidden sm:inline">Carrinho</span>
            <span className="rounded-full bg-primary px-2 py-0.5 font-mono text-[11px] font-extrabold text-primary-foreground">
              {totalUnits}
            </span>
          </Link>

          <Link
            href="/products"
            onClick={() => setMobileOpen(false)}
            className="hidden whitespace-nowrap rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground shadow-xs transition hover:bg-primary-hover sm:inline-flex"
          >
            Explorar loja ↗
          </Link>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-border bg-surface text-foreground transition hover:border-primary/40 hover:bg-surface-hover md:hidden"
          >
            {mobileOpen ? "✕" : "☰"}
          </button>
        </div>
      </div>

      {/* Menu Mobile */}
      {mobileOpen && (
        <div className="border-t border-border bg-background px-4 py-4 md:hidden">
          <nav aria-label="Menu mobile" className="flex flex-col gap-2">
            {navLinks.map((item) => {
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition ${
                    active
                      ? "bg-primary/10 font-bold text-primary"
                      : "text-foreground hover:bg-surface"
                  }`}
                >
                  <span>{item.label}</span>
                  {item.href === "/cart" && (
                    <span className="rounded-full bg-primary px-2.5 py-0.5 font-mono text-xs font-extrabold text-primary-foreground">
                      {totalUnits} un.
                    </span>
                  )}
                </Link>
              );
            })}

            <Link
              href="/products"
              onClick={() => setMobileOpen(false)}
              className="mt-2 flex items-center justify-center rounded-xl bg-primary px-4 py-3 text-sm font-bold text-primary-foreground transition hover:bg-primary-hover"
            >
              Explorar loja ↗
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}