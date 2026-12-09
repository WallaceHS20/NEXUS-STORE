"use client";

import { useMemo, useState } from "react";
import { useCartContext } from "@/contexts/Cart";
import { useProductsContext } from "@/contexts/Products";
import {
  CartKey,
  GetProductKeys,
  IGetProduct,
  IPaymentCart,
} from "@/interfaces/products";
import { EmptyCartState } from "./EmptyCartState";
import { CartItemRow } from "./CartItemRow";
import { CartSummaryAside } from "./CartSummaryAside";
import { formatCurrency } from "@/utils";

export function CartContent() {
  const { cart, removeItemsCarts, clearCart } = useCartContext();
  const products = useProductsContext();
  const [selectedIds, setSelectedIds] = useState<number[]>([]);
  const [checkoutMessage, setCheckoutMessage] = useState("");

  const productsMap = useMemo(() => {
    const map = new Map<number, IGetProduct>();
    for (const product of products) {
      map.set(product[GetProductKeys.ID], product);
    }
    return map;
  }, [products]);

  const selectedSet = useMemo(() => new Set(selectedIds), [selectedIds]);

  const accountedItems = useMemo(
    () => cart.filter((item) => item[CartKey.IS_CONTABILIZE]),
    [cart],
  );

  const totalUnits = useMemo(
    () => accountedItems.reduce((sum, item) => sum + item[CartKey.UNITYS], 0),
    [accountedItems],
  );

  const totalPrice = useMemo(
    () =>
      Number(
        accountedItems
          .reduce((sum, item) => sum + item[CartKey.PRICE], 0)
          .toFixed(2),
      ),
    [accountedItems],
  );

  const allSelected =
    cart.length > 0 &&
    cart.every((item) => selectedSet.has(item[CartKey.ID_CART]));

  const toggleSelectItem = (cartItemId: number) => {
    setSelectedIds((prev) =>
      prev.includes(cartItemId)
        ? prev.filter((id) => id !== cartItemId)
        : [...prev, cartItemId],
    );
  };

  const toggleSelectAll = () => {
    if (allSelected) {
      setSelectedIds([]);
      return;
    }
    setSelectedIds(cart.map((item) => item[CartKey.ID_CART]));
  };

  const handleRemoveSingle = (cartItemId: number) => {
    removeItemsCarts([cartItemId]);
    setSelectedIds((prev) => prev.filter((id) => id !== cartItemId));
  };

  const handleRemoveSelected = () => {
    if (selectedIds.length === 0) return;
    removeItemsCarts(selectedIds);
    setSelectedIds([]);
  };

  const handleClearAll = () => {
    clearCart();
    setSelectedIds([]);
    setCheckoutMessage("");
  };

  const handleFinishOrder = () => {
    setCheckoutMessage(
      `Pedido preparado com ${totalUnits} ${
        totalUnits === 1 ? "unidade" : "unidades"
      } no valor total de ${formatCurrency(totalPrice)}.`,
    );
  };

  if (cart.length === 0) {
    return <EmptyCartState />;
  }

  return (
    <div className="space-y-8">
      <header className="flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-end">
        <div className="min-w-0">
          <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-primary/25 bg-primary/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
            <span className="h-1.5 w-1.5 rounded-full bg-primary" />
            Meu carrinho
          </span>
          <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-foreground sm:text-4xl">
            Itens selecionados
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {selectedIds.length > 0 && (
            <button
              type="button"
              onClick={handleRemoveSelected}
              className="cursor-pointer whitespace-nowrap rounded-xl border border-error/30 bg-error/10 px-4 py-2 text-xs font-semibold text-error transition hover:bg-error/15"
            >
              Remover selecionados ({selectedIds.length})
            </button>
          )}

          <button
            type="button"
            onClick={handleClearAll}
            className="cursor-pointer whitespace-nowrap rounded-xl border border-border bg-surface px-4 py-2 text-xs font-semibold text-muted transition hover:border-primary/40 hover:bg-surface-hover hover:text-foreground"
          >
            Limpar carrinho
          </button>
        </div>
      </header>

      <section className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10">
        <div className="space-y-4 lg:col-span-8">
          <div className="flex items-center justify-between gap-3 rounded-2xl border border-border bg-surface px-4 py-3 text-xs font-medium text-muted">
            <label className="flex cursor-pointer items-center gap-2.5 text-foreground">
              <input
                type="checkbox"
                checked={allSelected}
                onChange={toggleSelectAll}
                className="h-4 w-4 shrink-0 cursor-pointer rounded border-border accent-primary"
              />
              <span>Selecionar todos ({cart.length})</span>
            </label>

            <span className="shrink-0 whitespace-nowrap font-mono">
              {totalUnits} {totalUnits === 1 ? "unidade" : "unidades"}
            </span>
          </div>

          <ul className="space-y-4">
            {cart.map((cartItem: IPaymentCart) => {
              const cartItemId = cartItem[CartKey.ID_CART];
              const productId = cartItem[CartKey.ID];

              return (
                <CartItemRow
                  key={cartItemId}
                  cartItem={cartItem}
                  product={productsMap.get(productId)}
                  isSelected={selectedSet.has(cartItemId)}
                  onToggleSelect={toggleSelectItem}
                  onRemove={handleRemoveSingle}
                />
              );
            })}
          </ul>
        </div>

        <CartSummaryAside
          itemsCount={cart.length}
          totalUnits={totalUnits}
          totalPrice={totalPrice}
        />
      </section>
    </div>
  );
}
