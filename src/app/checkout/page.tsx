import Link from "next/link";
import { CheckoutClient } from "./CheckoutClient";

export default function CheckoutPage() {
  return (
    <main className="min-h-screen bg-background px-4 py-8 text-foreground sm:px-6 md:py-14 selection:bg-primary selection:text-primary-foreground">
      <div className="mx-auto max-w-6xl">
        <nav className="mb-8">
          <Link
            href="/cart"
            className="group inline-flex items-center gap-2 whitespace-nowrap rounded-full border border-border bg-surface px-4 py-2 text-sm font-medium text-muted transition-all hover:border-primary/40 hover:bg-surface-hover hover:text-foreground"
          >
            <span className="transition-transform duration-200 group-hover:-translate-x-1">
              ←
            </span>
            Voltar ao carrinho
          </Link>
        </nav>

        <CheckoutClient />
      </div>
    </main>
  );
}
