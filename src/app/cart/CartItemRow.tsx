import Link from "next/link";
import {
  CartKey,
  GetProductKeys,
  IGetProduct,
  IPaymentCart,
} from "@/interfaces/products";
import { formatCurrency } from "@/utils";

interface CartItemRowProps {
  cartItem: IPaymentCart;
  product?: IGetProduct;
  isSelected: boolean;
  onToggleSelect: (cartItemId: number) => void;
  onRemove: (cartItemId: number) => void;
}

export function CartItemRow({
  cartItem,
  product,
  isSelected,
  onToggleSelect,
  onRemove,
}: CartItemRowProps) {
  const cartItemId = cartItem[CartKey.ID_CART];
  const productId = cartItem[CartKey.ID];
  const units = cartItem[CartKey.UNITYS];
  const itemPrice = cartItem[CartKey.PRICE];

  const title = product
    ? product[GetProductKeys.TITLE]
    : `Produto #${productId}`;
  const category = product?.[GetProductKeys.CATEGORY];
  const thumbnail = product?.[GetProductKeys.THUMBNAIL];
  const unitPrice = units > 0 ? itemPrice / units : itemPrice;

  return (
    <li
      className={`flex flex-col gap-4 rounded-2xl border p-4 transition-all sm:flex-row sm:items-center sm:justify-between sm:p-5 ${
        isSelected ? "border-primary bg-primary/5" : "border-border bg-surface"
      }`}
    >
      <div className="flex min-w-0 items-start gap-3 sm:items-center sm:gap-4">
        <input
          type="checkbox"
          checked={isSelected}
          onChange={() => onToggleSelect(cartItemId)}
          aria-label={`Selecionar ${title}`}
          className="mt-1 h-4 w-4 shrink-0 cursor-pointer rounded border-border accent-primary sm:mt-0"
        />

        <Link
          href={`/products/${productId}`}
          className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl border border-border bg-background p-1.5 transition hover:border-primary/40 sm:h-20 sm:w-20 sm:p-2"
        >
          {thumbnail ? (
            <img
              src={thumbnail}
              alt={title}
              className="h-full w-full object-contain"
            />
          ) : (
            <span className="font-mono text-xs text-muted">#{productId}</span>
          )}
        </Link>

        <div className="min-w-0 flex-1">
          {category && (
            <span className="inline-block rounded-full border border-primary/25 bg-primary/10 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-primary">
              {category}
            </span>
          )}

          <Link
            href={`/products/${productId}`}
            className="mt-1 block break-words text-sm font-bold leading-snug text-foreground transition hover:text-primary sm:text-base"
          >
            {title}
          </Link>

          <p className="mt-1 font-mono text-xs text-muted">
            {units} {units === 1 ? "unidade" : "unidades"} ×{" "}
            {formatCurrency(unitPrice)}
          </p>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 border-t border-border pt-3 sm:shrink-0 sm:justify-end sm:border-t-0 sm:pt-0">
        <p className="font-mono text-base font-extrabold text-foreground sm:text-lg">
          {formatCurrency(itemPrice)}
        </p>

        <button
          type="button"
          onClick={() => onRemove(cartItemId)}
          aria-label={`Remover ${title} do carrinho`}
          className="shrink-0 cursor-pointer whitespace-nowrap rounded-xl border border-border bg-background px-3 py-2 text-xs font-semibold text-muted transition hover:border-error/40 hover:bg-error/10 hover:text-error"
        >
          Remover
        </button>
      </div>
    </li>
  );
}
