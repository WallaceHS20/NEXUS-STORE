export default function Loading() {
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
          Carregando página...
        </p>

        <div
          aria-hidden="true"
          className="h-9 w-2/3 animate-pulse rounded-lg bg-surface sm:w-1/3"
        />
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {Array.from({ length: 4 }, (_, index) => (
            <div
              key={index}
              className="animate-pulse rounded-2xl border border-border bg-surface p-5"
            >
              <div className="h-40 rounded-xl bg-background" />
              <div className="mt-5 h-4 w-3/4 rounded bg-background" />
              <div className="mt-3 h-4 w-1/2 rounded bg-background" />
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
