export default function ProductDetailsLoading() {
  return (
    <main
      aria-busy="true"
      className="min-h-screen bg-background px-4 py-8 text-foreground sm:px-6 md:py-14"
    >
      <div className="mx-auto max-w-6xl">
        <p
          role="status"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-muted"
        >
          <span
            aria-hidden="true"
            className="h-2 w-2 animate-pulse rounded-full bg-primary"
          />
          Carregando detalhes do produto...
        </p>

        <div
          aria-hidden="true"
          className="h-10 w-40 animate-pulse rounded-full bg-surface"
        />

        <section
          aria-hidden="true"
          className="mt-8 grid items-start gap-8 lg:grid-cols-12 lg:gap-12"
        >
          <div className="space-y-6 lg:col-span-6">
            <div className="h-[400px] animate-pulse rounded-3xl bg-surface" />
            <div className="h-32 animate-pulse rounded-2xl bg-surface" />
          </div>

          <div className="space-y-5 lg:col-span-6">
            <div className="h-7 w-48 animate-pulse rounded-full bg-surface" />
            <div className="h-10 w-5/6 animate-pulse rounded-lg bg-surface" />
            <div className="h-20 animate-pulse rounded-lg bg-surface" />
            <div className="h-64 animate-pulse rounded-2xl bg-surface" />
          </div>
        </section>
      </div>
    </main>
  );
}
