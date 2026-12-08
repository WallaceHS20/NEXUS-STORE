
import Link from "next/link";
import DemoInvoiceButton from "./DemoInvoiceButton";

interface SuccessPageProps {
  searchParams: Promise<{
    session_id?: string;
  }>;
}

export default async function SuccessPage({
  searchParams,
}: SuccessPageProps) {
  const { session_id } = await searchParams;
  const shortSession = session_id ? session_id.slice(-10) : null;

  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* HEADER */}
      <header className="border-b border-border bg-surface/70">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-5 sm:px-8">
          <Link href="/" className="flex items-center gap-2.5">
            <div className="grid h-9 w-9 place-items-center rounded-xl bg-primary text-primary-foreground">
              <span className="text-lg font-black">N</span>
            </div>

            <span className="text-lg font-black tracking-tight">
              NEXUS<span className="text-primary">.</span>
            </span>
          </Link>

          <div className="flex items-center gap-2 text-xs font-medium text-muted">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              className="h-4 w-4 text-primary"
            >
              <rect x="3" y="11" width="18" height="11" rx="2" />
              <path d="M7 11V7a5 5 0 0 1 10 0v4" />
            </svg>
            Ambiente seguro
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-6xl px-5 py-8 sm:px-8 sm:py-12">
        {/* HERO */}
        <section className="relative isolate overflow-hidden rounded-[32px] bg-[#101827] text-white shadow-xl">
          <img
            src="https://static.vecteezy.com/system/resources/thumbnails/072/430/816/small/a-textured-closed-cardboard-box-on-a-wooden-surface-softly-lit-to-create-an-inviting-atmosphere-photo.jpeg"
            alt="Embalagem de produto em cenário premium"
            className="absolute inset-0 -z-20 h-full w-full object-cover opacity-70"
          />

          <div className="absolute inset-0 -z-10 bg-gradient-to-r from-[#101827] via-[#101827]/95 to-[#101827]/45" />

          <div className="absolute -right-20 -top-32 -z-10 h-96 w-96 rounded-full bg-emerald-500/15 blur-3xl" />

          <div className="grid items-center gap-12 px-7 py-12 sm:px-12 sm:py-16 lg:grid-cols-[1.2fr_0.8fr]">
            {/* TEXTO */}
            <div className="max-w-xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-3.5 py-2 text-[10px] font-bold uppercase tracking-[0.18em] text-emerald-300">
                <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
                Transação concluída
              </div>

              <h1 className="mt-7 text-4xl font-black leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
                Sua compra foi
                <span className="block text-emerald-400">
                  confirmada!
                </span>
              </h1>

              <p className="mt-5 max-w-md text-sm leading-7 text-white/65 sm:text-base">
                Tudo certo por aqui! Seu pagamento foi processado
                com sucesso. Agora é só aproveitar sua nova experiência
                com a NEXUS Store.
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  href="/products"
                  className="inline-flex items-center gap-2 rounded-xl bg-primary px-6 py-3.5 text-sm font-bold text-primary-foreground shadow-lg transition hover:-translate-y-0.5 hover:bg-primary-hover"
                >
                  Continuar comprando
                  <span>→</span>
                </Link>

                <Link
                  href="/"
                  className="inline-flex items-center rounded-xl border border-white/15 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white/10"
                >
                  Voltar ao início
                </Link>
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3 text-[11px] text-white/50">
                <span className="flex items-center gap-2">
                  <span className="text-emerald-400">✓</span>
                  Pagamento processado
                </span>

                <span className="flex items-center gap-2">
                  <span className="text-emerald-400">✓</span>
                  Checkout protegido
                </span>
              </div>
            </div>

            {/* CARD FLUTUANTE */}
            <div className="mx-auto w-full max-w-xs">
              <div className="rounded-3xl border border-white/15 bg-white/[0.08] p-6 shadow-2xl backdrop-blur-xl">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-medium text-white/60">
                    STATUS DA COMPRA
                  </span>

                  <div className="grid h-9 w-9 place-items-center rounded-full bg-emerald-400/15 text-emerald-400">
                    <svg
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.5"
                      className="h-5 w-5"
                    >
                      <path d="m5 12 4 4L19 6" />
                    </svg>
                  </div>
                </div>

                <p className="mt-6 text-3xl font-black tracking-tight">
                  APROVADO
                </p>

                <div className="mt-6 border-t border-white/10 pt-5">
                  <p className="text-[10px] uppercase tracking-widest text-white/40">
                    Referência da transação
                  </p>

                  <p className="mt-2 font-mono text-xs text-white/80">
                    {shortSession
                      ? `••••••${shortSession}`
                      : "Aguardando referência"}
                  </p>
                </div>

                <div className="mt-5 flex items-center gap-2 rounded-xl bg-emerald-400/10 p-3">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  <span className="text-[10px] font-semibold text-emerald-300">
                    Confirmado via Stripe Checkout
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ÁREA FISCAL */}
        <section className="mt-8 overflow-hidden rounded-3xl border border-border bg-surface">
          <div className="grid items-center gap-6 p-6 sm:p-8 md:grid-cols-[1fr_auto]">
            <div className="flex items-start gap-4">
              <div className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-primary/10 text-primary">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  className="h-6 w-6"
                >
                  <path d="M6 2h9l5 5v15H6z" />
                  <path d="M14 2v6h6M9 13h8M9 17h8" />
                </svg>
              </div>

              <div>
                <h2 className="font-bold">Documento fiscal</h2>

                <p className="mt-1 max-w-lg text-sm leading-6 text-muted">
                  Consulte a área de documentos fiscais da sua compra.
                  A disponibilização da NF-e depende da emissão e da
                  integração fiscal da loja.
                </p>

                <span className="mt-3 inline-flex rounded-full bg-amber-500/10 px-2.5 py-1 text-[9px] font-bold uppercase tracking-wider text-amber-600">
                  Funcionalidade demonstrativa
                </span>
              </div>
            </div>

            <DemoInvoiceButton />
          </div>
        </section>

        {/* SUPORTE */}
        <section className="mt-8 rounded-3xl border border-border bg-background p-6 sm:p-8">
          <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-lg font-bold">
                Precisa de alguma ajuda?
              </h3>

              <p className="mt-1 text-sm text-muted">
                Estamos aqui para ajudar com sua experiência na NEXUS Store.
              </p>
            </div>

            <Link
              href="/"
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-border px-5 py-3 text-xs font-bold transition hover:border-primary hover:bg-surface"
            >
              Voltar para a loja
              <span>→</span>
            </Link>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="mt-12 border-t border-border pt-6">
          <div className="flex flex-col items-center justify-between gap-3 text-center text-[10px] text-muted sm:flex-row sm:text-left">
            <p>
              © {new Date().getFullYear()} NEXUS Store. Todos os direitos reservados.
            </p>

            <p className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
              Checkout protegido por Stripe
            </p>
          </div>
        </footer>
      </div>
    </main>
  );
}
