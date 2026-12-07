import Link from "next/link";

export function EmptyCartState() {
  return (
    <section className="rounded-3xl border border-border bg-surface p-10 text-center sm:p-14">
      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-border bg-background text-foreground">
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-6 w-6 text-primary"
        >
          <circle cx="8" cy="21" r="1" />
          <circle cx="19" cy="21" r="1" />
          <path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12" />
        </svg>
      </div>

      <h1 className="mt-5 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
        Seu carrinho está vazio
      </h1>
      <p className="mx-auto mt-2 max-w-md text-sm text-muted">
        Explore o catálogo da NEXUS Store e adicione os produtos que deseja
        levar.
      </p>

      <Link
        href="/products"
        className="mt-7 inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground shadow-xs transition hover:bg-primary-hover"
      >
        <span>Explorar produtos</span>
        <span>→</span>
      </Link>
    </section>
  );
}
