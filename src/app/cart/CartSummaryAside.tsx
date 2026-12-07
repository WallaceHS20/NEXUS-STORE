import { formatCurrency } from "@/utils";
import Link from "next/link";

interface CartSummaryAsideProps {
  itemsCount: number;
  totalUnits: number;
  totalPrice: number;
}

export function CartSummaryAside({
  itemsCount,
  totalUnits,
  totalPrice,
}: CartSummaryAsideProps) {
  const isDisabled = totalUnits === 0;

  return (
    <aside className="rounded-2xl border border-border bg-surface p-6 shadow-xs lg:sticky lg:top-8 lg:col-span-4">
      <h2 className="text-lg font-bold text-foreground">Resumo do pedido</h2>

      <dl className="mt-5 space-y-3 border-b border-border pb-5 text-sm">
        <div className="flex items-center justify-between">
          <dt className="text-muted">Itens no carrinho</dt>
          <dd className="font-mono font-semibold text-foreground">
            {itemsCount}
          </dd>
        </div>

        <div className="flex items-center justify-between">
          <dt className="text-muted">Quantidade total</dt>
          <dd className="font-mono font-semibold text-foreground">
            {totalUnits} {totalUnits === 1 ? "un." : "un."}
          </dd>
        </div>

        <div className="flex items-center justify-between">
          <dt className="text-muted">Frete</dt>
          <dd className="font-semibold text-success">A calcular</dd>
        </div>
      </dl>

      <div className="mt-5 flex items-baseline justify-between">
        <span className="text-sm font-semibold text-foreground">Total</span>
        <span className="font-mono text-3xl font-extrabold tracking-tight text-foreground">
          {formatCurrency(totalPrice)}
        </span>
      </div>

      {isDisabled ? (
        <button
          type="button"
          disabled
          className="mt-6 flex w-full cursor-not-allowed items-center justify-center gap-2 rounded-xl bg-primary px-6 py-4 text-base font-bold text-primary-foreground opacity-50"
        >
          <span>Finalizar compra</span>
          <span>↗</span>
        </button>
      ) : (
        <Link
          href="/checkout"
          className="mt-6 flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-primary px-6 py-4 text-base font-bold text-primary-foreground shadow-xs transition hover:bg-primary-hover active:scale-[0.99]"
        >
          <span>Finalizar compra</span>
          <span>↗</span>
        </Link>
      )}
    </aside>
  );
}
