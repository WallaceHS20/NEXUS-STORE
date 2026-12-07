"use client";

import { useState } from "react";
import { useCartContext } from "@/contexts/Cart";
import { CartKey } from "@/interfaces/products";

interface ProductPurchaseCardProps {
  productId: number;
  price: number;
  discount: number;
  stock: number;
  minimumOrderQuantity?: number;
  shippingInformation: string;
  warrantyInformation: string;
  returnPolicy: string;
}

const formatCurrency = (value: number) =>
  value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "USD",
  });

export function ProductPurchaseCard({
  productId,
  price,
  discount,
  stock,
  minimumOrderQuantity = 1,
  shippingInformation,
  warrantyInformation,
  returnPolicy,
}: ProductPurchaseCardProps) {
  const { handleAddItem } = useCartContext();

  const isOutOfStock = stock === 0;
  const isLowStock = stock > 0 && stock <= 5;

  const minQty = isOutOfStock ? 0 : Math.min(minimumOrderQuantity, stock);
  const maxQty = stock;

  const [quantity, setQuantity] = useState<number>(minQty);
  const [justAdded, setJustAdded] = useState(false);

  const hasDiscount = discount > 0;
  const originalUnitPrice = hasDiscount ? price / (1 - discount / 100) : price;
  const totalPrice = Number((price * quantity).toFixed(2));
  const totalOriginalPrice = Number((originalUnitPrice * quantity).toFixed(2));

  const handleDecrease = () => {
    setQuantity((prev) => Math.max(minQty, prev - 1));
  };

  const handleIncrease = () => {
    setQuantity((prev) => Math.min(maxQty, prev + 1));
  };

  const handleInputChange = (value: string) => {
    const parsed = Number(value);
    if (Number.isNaN(parsed)) return;
    const clamped = Math.max(minQty, Math.min(maxQty, Math.floor(parsed)));
    setQuantity(clamped);
  };

  const handleAddToCart = () => {
    if (isOutOfStock || quantity <= 0) return;

    handleAddItem({
      [CartKey.ID]: productId,
      [CartKey.PRICE]: totalPrice,
      [CartKey.UNITYS]: quantity,
      [CartKey.IS_CONTABILIZE]: true,
    });

    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1500);
  };

  return (
    <div className="rounded-2xl border border-border bg-surface p-6 shadow-xs">
      {/* Cabeçalho: Preço Total Dinâmico + Estoque */}
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          {hasDiscount && (
            <span className="block font-mono text-sm text-muted line-through">
              {formatCurrency(totalOriginalPrice)}
            </span>
          )}

          <p className="font-mono text-4xl font-extrabold tracking-tight text-foreground">
            {formatCurrency(totalPrice)}
          </p>

          {quantity > 1 && (
            <span className="mt-1 block font-mono text-xs text-muted">
              {quantity} × {formatCurrency(price)} cada
            </span>
          )}
        </div>

        {/* Badge de Estoque */}
        <div className="flex items-center gap-2 rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium">
          <span
            className={`h-2 w-2 rounded-full ${
              isOutOfStock
                ? "bg-error"
                : isLowStock
                  ? "animate-pulse bg-warning"
                  : "bg-success"
            }`}
          />
          <span
            className={
              isOutOfStock
                ? "text-error"
                : isLowStock
                  ? "text-warning"
                  : "text-success"
            }
          >
            {isOutOfStock
              ? "Esgotado"
              : isLowStock
                ? `Restam ${stock} un.`
                : `${stock} em estoque`}
          </span>
        </div>
      </div>

      {/* Seletor de Quantidade */}
      {!isOutOfStock && (
        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-border bg-background px-4 py-3">
          <div>
            <span className="block text-xs font-semibold text-foreground">
              Quantidade
            </span>
            {minimumOrderQuantity > 1 && (
              <span className="text-[11px] text-muted">
                Pedido mínimo: {minQty} un.
              </span>
            )}
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={handleDecrease}
              disabled={quantity <= minQty}
              aria-label="Diminuir quantidade"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-base font-bold text-foreground transition hover:border-primary/40 hover:bg-surface-hover disabled:cursor-not-allowed disabled:opacity-40"
            >
              −
            </button>

            <input
              type="number"
              inputMode="numeric"
              min={minQty}
              max={maxQty}
              value={quantity}
              onChange={(e) => handleInputChange(e.target.value)}
              aria-label="Quantidade selecionada"
              className="h-9 w-16 rounded-lg border border-border bg-surface text-center font-mono text-sm font-bold text-foreground focus:border-primary focus:outline-none"
            />

            <button
              type="button"
              onClick={handleIncrease}
              disabled={quantity >= maxQty}
              aria-label="Aumentar quantidade"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-lg border border-border bg-surface text-base font-bold text-foreground transition hover:border-primary/40 hover:bg-surface-hover disabled:cursor-not-allowed disabled:opacity-40"
            >
              +
            </button>
          </div>
        </div>
      )}

      {/* Botões de Ação */}
      <div className="mt-5 flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          disabled={isOutOfStock}
          className="group flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-primary px-6 py-4 text-base font-bold text-primary-foreground shadow-sm transition-all duration-200 hover:bg-primary-hover active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <span>{isOutOfStock ? "Indisponível" : "Comprar agora"}</span>
        </button>

        <button
          type="button"
          onClick={handleAddToCart}
          disabled={isOutOfStock}
          className={`flex cursor-pointer items-center justify-center gap-2 rounded-xl border px-5 py-4 text-sm font-semibold transition-all duration-200 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50 ${
            justAdded
              ? "border-success bg-success/10 text-success"
              : "border-border bg-background text-foreground hover:border-primary/40 hover:bg-surface-hover"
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
            className={`h-5 w-5 ${justAdded ? "text-success" : "text-primary"}`}
          >
            <circle cx="8" cy="21" r="1" />
            <circle cx="19" cy="21" r="1" />
            <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
          </svg>
          <span>{justAdded ? "Adicionado ✓" : "Adicionar ao carrinho"}</span>
        </button>
      </div>

      {/* Políticas de Envio, Garantia e Devolução */}
      <div className="mt-5 grid gap-2.5 border-t border-border pt-4 text-xs text-muted sm:grid-cols-3">
        <div className="flex items-center gap-1.5">
          <span className="text-primary">●</span>
          <span>{shippingInformation}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-primary">●</span>
          <span>{warrantyInformation}</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="text-primary">●</span>
          <span>{returnPolicy}</span>
        </div>
      </div>
    </div>
  );
}
