"use client";

import { useEffect, useMemo, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { handleCartCheckout } from "@/actions";
import { useCartContext } from "@/contexts/Cart";
import { CartKey } from "@/interfaces/products";
import { BillingFormFields } from "./BillingFormFields";
import { CheckoutSummaryCard } from "./CheckoutSummaryCard";
import { formatCurrency, validateBillingData } from "./checkoutUtils";
import { InteractivePaymentCard } from "./InteractivePaymentCard";

export function CheckoutClient() {
  const router = useRouter();
  const { cart, clearCart } = useCartContext();

  const [holderName, setHolderName] = useState("");
  const [documentValue, setDocumentValue] = useState("");
  const [address, setAddress] = useState("");
  const [installments, setInstallments] = useState(1);
  const [error, setError] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const accountedItems = useMemo(
    () => cart.filter((item) => item[CartKey.IS_CONTABILIZE]),
    [cart],
  );

  const totalUnits = useMemo(
    () => accountedItems.reduce((sum, item) => sum + item[CartKey.UNITYS], 0),
    [accountedItems],
  );

  const totalAmount = useMemo(
    () =>
      Number(
        accountedItems
          .reduce((sum, item) => sum + item[CartKey.PRICE], 0)
          .toFixed(2),
      ),
    [accountedItems],
  );

  useEffect(() => {
    if (cart.length === 0 && !isSubmitting) {
      router.replace("/cart");
    }
  }, [cart.length, isSubmitting, router]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError("");

    const validationError = validateBillingData({
      holderName,
      documentValue,
      address,
    });

    if (validationError) {
      setError(validationError);
      return;
    }

    try {
      setIsSubmitting(true);
      const checkoutUrl = await handleCartCheckout(cart);
      clearCart();
      window.location.href = checkoutUrl;
    } catch (err) {
      setIsSubmitting(false);
      setError(
        err instanceof Error
          ? err.message
          : "Não foi possível iniciar o pagamento no Stripe.",
      );
    }
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="grid items-start gap-8 lg:grid-cols-12 lg:gap-10"
    >
      <div className="space-y-6 lg:sticky lg:top-8 lg:col-span-5">
        <InteractivePaymentCard
          holderName={holderName}
          documentValue={documentValue}
          installments={installments}
          totalAmount={totalAmount}
          formatCurrency={formatCurrency}
        />

        <CheckoutSummaryCard
          totalUnits={totalUnits}
          installments={installments}
          totalAmount={totalAmount}
        />
      </div>

      <BillingFormFields
        holderName={holderName}
        onHolderNameChange={setHolderName}
        documentValue={documentValue}
        onDocumentValueChange={setDocumentValue}
        installments={installments}
        onInstallmentsChange={setInstallments}
        address={address}
        onAddressChange={setAddress}
        totalAmount={totalAmount}
        error={error}
        isSubmitting={isSubmitting}
      />
    </form>
  );
}
