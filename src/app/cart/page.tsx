import Link from "next/link";
import { CartContent } from "./CartContent";

export default function CartPage() {
  return (
    <main className="min-h-screen bg-background px-4 py-8 text-foreground sm:px-6 md:py-14 selection:bg-primary selection:text-primary-foreground">
      <div className="mx-auto max-w-6xl">
        <nav className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/products"
            className="group inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-sm font-medium text-muted transition-all hover:border-primary/40 hover:bg-surface-hover hover:text-foreground"
          >
            <span className="transition-transform duration-200 group-hover:-translate-x-1">
              ←
            </span>
            Continuar comprando
          </Link>
        </nav>

        <CartContent />
      </div>
    </main>
  );
}
