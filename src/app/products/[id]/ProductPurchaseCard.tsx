"use client";

interface ProductPurchaseCardProps {
  title: string;
  price: number;
  discount: number;
  stock: number;
  shippingInformation: string;
  warrantyInformation: string;
  returnPolicy: string;
}

export function ProductPurchaseCard({
  title,
  price,
  discount,
  stock,
  shippingInformation,
  warrantyInformation,
  returnPolicy,
}: ProductPurchaseCardProps) {
  const hasDiscount = discount > 0;
  const originalPrice = hasDiscount ? price / (1 - discount / 100) : price;

  const isOutOfStock = stock === 0;
  const isLowStock = stock > 0 && stock <= 5;

  function handleAddToCart() {
    alert(`"${title}" foi adicionado ao carrinho!`);
  }

  return (
    <div className="rounded-2xl border border-border bg-surface p-6 shadow-xs">
      <div className="flex flex-wrap items-start justify-between gap-4">
        <div>
          {hasDiscount && (
            <span className="block font-mono text-sm text-muted line-through">
              {originalPrice.toLocaleString("pt-BR", {
                style: "currency",
                currency: "USD",
              })}
            </span>
          )}

          <p className="font-mono text-4xl font-extrabold tracking-tight text-foreground">
            {price.toLocaleString("pt-BR", {
              style: "currency",
              currency: "USD",
            })}
          </p>
        </div>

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

      {/* Botões de Ação */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          disabled={isOutOfStock}
          className="group flex flex-1 cursor-pointer items-center justify-center gap-2 rounded-xl bg-primary px-6 py-4 text-base font-bold text-primary-foreground shadow-sm transition-all duration-200 hover:bg-primary-hover active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <span>{isOutOfStock ? "Indisponível" : "Comprar agora"}</span>
          {!isOutOfStock && (
            <span className="transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              ↗
            </span>
          )}
        </button>

        <button
          type="button"
          onClick={handleAddToCart}
          disabled={isOutOfStock}
          aria-label="Adicionar ao carrinho"
          className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-border bg-background px-5 py-4 text-sm font-semibold text-foreground transition-all duration-200 hover:border-primary/40 hover:bg-surface-hover active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="h-5 w-5 text-primary"
          >
            <circle cx="8" cy="21" r="1" />
            <circle cx="19" cy="21" r="1" />
            <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
          </svg>
          <span>Adicionar ao carrinho</span>
        </button>
      </div>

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
