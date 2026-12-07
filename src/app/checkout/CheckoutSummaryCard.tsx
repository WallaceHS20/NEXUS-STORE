import { formatCurrency } from "./checkoutUtils";

interface CheckoutSummaryCardProps {
  totalUnits: number;
  installments: number;
  totalAmount: number;
}

export function CheckoutSummaryCard({
  totalUnits,
  installments,
  totalAmount,
}: CheckoutSummaryCardProps) {
  return (
    <div className="rounded-2xl border border-border bg-surface p-5">
      <h2 className="text-sm font-bold text-foreground">Resumo</h2>
      <div className="mt-3 space-y-2 text-xs text-muted">
        <div className="flex justify-between">
          <span>Quantidade de itens</span>
          <span className="font-mono font-semibold text-foreground">
            {totalUnits} un.
          </span>
        </div>
        <div className="flex justify-between">
          <span>Parcelamento</span>
          <span className="font-mono font-semibold text-foreground">
            {installments}x de {formatCurrency(totalAmount / installments)}
          </span>
        </div>
        <div className="flex justify-between border-t border-border pt-2.5 text-sm font-bold text-foreground">
          <span>Total</span>
          <span className="font-mono text-base">
            {formatCurrency(totalAmount)}
          </span>
        </div>
      </div>
    </div>
  );
}
