export const INSTALLMENT_OPTIONS = [1, 2, 3, 4, 6, 10, 12] as const;

export const formatCurrency = (value: number) =>
  value.toLocaleString("pt-BR", {
    style: "currency",
    currency: "USD",
  });

export function formatCpfCnpj(raw: string) {
  const digits = raw.replace(/\D/g, "").slice(0, 14);

  if (digits.length <= 11) {
    return digits
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d)/, "$1.$2")
      .replace(/(\d{3})(\d{1,2})$/, "$1-$2");
  }

  return digits
    .replace(/^(\d{2})(\d)/, "$1.$2")
    .replace(/^(\d{2})\.(\d{3})(\d)/, "$1.$2.$3")
    .replace(/\.(\d{3})(\d)/, ".$1/$2")
    .replace(/(\d{4})(\d{1,2})$/, "$1-$2");
}

export function validateBillingData(data: {
  holderName: string;
  documentValue: string;
  address: string;
}): string | null {
  const cleanDoc = data.documentValue.replace(/\D/g, "");

  if (!data.holderName.trim()) {
    return "Informe o nome do responsável.";
  }
  if (cleanDoc.length !== 11 && cleanDoc.length !== 14) {
    return "Informe um CPF (11 dígitos) ou CNPJ (14 dígitos) válido.";
  }
  if (!data.address.trim()) {
    return "Informe o endereço completo.";
  }

  return null;
}
