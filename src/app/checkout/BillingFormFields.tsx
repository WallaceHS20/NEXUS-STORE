import {
  formatCpfCnpj,
  formatCurrency,
  INSTALLMENT_OPTIONS,
} from "./checkoutUtils";

interface BillingFormFieldsProps {
  holderName: string;
  onHolderNameChange: (value: string) => void;
  documentValue: string;
  onDocumentValueChange: (value: string) => void;
  installments: number;
  onInstallmentsChange: (value: number) => void;
  address: string;
  onAddressChange: (value: string) => void;
  totalAmount: number;
  error: string;
  isSubmitting: boolean;
}

export function BillingFormFields({
  holderName,
  onHolderNameChange,
  documentValue,
  onDocumentValueChange,
  installments,
  onInstallmentsChange,
  address,
  onAddressChange,
  totalAmount,
  error,
  isSubmitting,
}: BillingFormFieldsProps) {
  return (
    <div className="space-y-5 rounded-3xl border border-border bg-surface p-6 sm:p-8 lg:col-span-7">
      <div>
        <span className="inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-primary/25 bg-primary/10 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          Dados de cobrança
        </span>
        <h1 className="mt-3 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
          Informações de pagamento
        </h1>
        <p className="mt-1 text-sm text-muted">
          Preencha os dados do responsável para seguir ao checkout.
        </p>
      </div>

      <div>
        <label
          htmlFor="holderName"
          className="block text-xs font-semibold text-foreground"
        >
          Nome do responsável
        </label>
        <input
          id="holderName"
          type="text"
          required
          placeholder="Ex.: Ana Paula Souza"
          value={holderName}
          onChange={(e) => onHolderNameChange(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted/60 focus:border-primary focus:outline-none"
        />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="document"
            className="block text-xs font-semibold text-foreground"
          >
            CPF ou CNPJ
          </label>
          <input
            id="document"
            type="text"
            inputMode="numeric"
            required
            placeholder="000.000.000-00"
            value={documentValue}
            onChange={(e) =>
              onDocumentValueChange(formatCpfCnpj(e.target.value))
            }
            className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 font-mono text-sm text-foreground placeholder:text-muted/60 focus:border-primary focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="installments"
            className="block text-xs font-semibold text-foreground"
          >
            Parcelas no cartão
          </label>
          <select
            id="installments"
            value={installments}
            onChange={(e) => onInstallmentsChange(Number(e.target.value))}
            className="mt-1.5 w-full cursor-pointer rounded-xl border border-border bg-background px-4 py-3 font-mono text-sm text-foreground focus:border-primary focus:outline-none"
          >
            {INSTALLMENT_OPTIONS.map((num) => (
              <option key={num} value={num}>
                {num}x de {formatCurrency(totalAmount / num)}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="address"
          className="block text-xs font-semibold text-foreground"
        >
          Endereço
        </label>
        <input
          id="address"
          type="text"
          required
          placeholder="Rua, número, bairro, cidade - UF, CEP"
          value={address}
          onChange={(e) => onAddressChange(e.target.value)}
          className="mt-1.5 w-full rounded-xl border border-border bg-background px-4 py-3 text-sm text-foreground placeholder:text-muted/60 focus:border-primary focus:outline-none"
        />
      </div>

      {error && (
        <p
          role="alert"
          className="rounded-xl border border-error/30 bg-error/10 px-4 py-3 text-xs font-medium text-error"
        >
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting || totalAmount <= 0}
        className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-primary px-6 py-4 text-base font-bold text-primary-foreground shadow-xs transition hover:bg-primary-hover active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
      >
        <span>
          {isSubmitting
            ? "Redirecionando ao Stripe..."
            : `Pagar (${installments}x ${formatCurrency(totalAmount / installments)})`}
        </span>
        {!isSubmitting && <span>↗</span>}
      </button>
    </div>
  );
}
