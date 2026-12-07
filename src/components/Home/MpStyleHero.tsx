"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";

gsap.registerPlugin(useGSAP);

export function MpStyleHero() {
  const containerRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const tl = gsap.timeline({ defaults: { ease: "power3.out" } });

      tl.from(".mp-hero-item", {
        y: 26,
        opacity: 0,
        duration: 0.75,
        stagger: 0.1,
      }).from(
        ".mp-float-card",
        {
          y: 30,
          opacity: 0,
          duration: 0.85,
        },
        "-=0.45",
      );

      gsap.to(".mp-float-badge", {
        y: -7,
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });
    },
    { scope: containerRef },
  );

  return (
    <section
      ref={containerRef}
      className="relative overflow-hidden border-b border-border bg-gradient-to-b from-surface via-background to-background px-4 pt-12 pb-16 sm:px-6 md:pt-16 md:pb-24"
    >
      <div className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-primary/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-12 lg:grid-cols-12">
        {/* Coluna esquerda: proposta direta */}
        <div className="space-y-6 lg:col-span-7">
          <span className="mp-hero-item inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/10 px-3.5 py-1.5 text-xs font-bold uppercase tracking-wider text-primary">
            <span className="h-2 w-2 rounded-full bg-primary" />
            NEXUS Pay & Store
          </span>

          <h1 className="mp-hero-item text-4xl font-extrabold leading-[1.1] tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Compre com confiança,{" "}
            <span className="text-primary">do seu jeito.</span>
          </h1>

          <p className="mp-hero-item max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            Escolha seus produtos, acompanhe o carrinho em tempo real, simule
            parcelas no cartão e finalize com segurança do começo ao fim.
          </p>

          <div className="mp-hero-item flex flex-wrap items-center gap-3.5 pt-2">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-xl bg-primary px-7 py-4 text-sm font-bold text-primary-foreground shadow-sm transition hover:bg-primary-hover"
            >
              <span>Explorar produtos</span>
              <span>→</span>
            </Link>

            <Link
              href="/cart"
              className="inline-flex items-center gap-2 rounded-xl border border-border bg-background px-7 py-4 text-sm font-semibold text-foreground transition hover:border-primary/40 hover:bg-surface"
            >
              <span>Ver meu carrinho</span>
            </Link>
          </div>

          <div className="mp-hero-item grid grid-cols-3 gap-4 border-t border-border pt-6 sm:max-w-lg">
            <div>
              <p className="font-mono text-xl font-extrabold text-foreground sm:text-2xl">
                12x
              </p>
              <p className="text-xs text-muted">Simulação no cartão</p>
            </div>
            <div>
              <p className="font-mono text-xl font-extrabold text-primary sm:text-2xl">
                100%
              </p>
              <p className="text-xs text-muted">Checkout digital</p>
            </div>
            <div>
              <p className="font-mono text-xl font-extrabold text-foreground sm:text-2xl">
                24/7
              </p>
              <p className="text-xs text-muted">Catálogo ativo</p>
            </div>
          </div>
        </div>

        {/* Coluna direita: cartão resumo estilo fintech */}
        <div className="mp-float-card relative lg:col-span-5">
          <div className="mp-float-badge absolute -top-4 -right-2 z-20 rounded-2xl border border-primary/25 bg-background px-4 py-2.5 shadow-lg sm:-right-4">
            <p className="text-[11px] font-semibold text-muted">Status</p>
            <p className="text-xs font-extrabold text-primary">
              ✓ Carrinho sincronizado
            </p>
          </div>

          <div className="rounded-3xl border border-border bg-background p-6 shadow-xl sm:p-7">
            <div className="flex items-center justify-between border-b border-border pb-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                  Fluxo NEXUS
                </p>
                <p className="mt-0.5 text-lg font-extrabold text-foreground">
                  Resumo da experiência
                </p>
              </div>
              <span className="rounded-full bg-primary/15 px-3 py-1 font-mono text-xs font-bold text-primary">
                RÁPIDO
              </span>
            </div>

            <div className="mt-5 space-y-3.5">
              <div className="flex items-center justify-between rounded-2xl border border-border bg-surface p-3.5">
                <div>
                  <p className="text-xs font-bold text-foreground">
                    1. Seleção inteligente
                  </p>
                  <p className="text-[11px] text-muted">
                    Filtros, specs e quantidade exata
                  </p>
                </div>
                <span className="font-mono text-xs font-bold text-primary">
                  01
                </span>
              </div>

              <div className="flex items-center justify-between rounded-2xl border border-border bg-surface p-3.5">
                <div>
                  <p className="text-xs font-bold text-foreground">
                    2. Cartão 3D & parcelas
                  </p>
                  <p className="text-[11px] text-muted">
                    CPF/CNPJ, endereço e divisão na hora
                  </p>
                </div>
                <span className="font-mono text-xs font-bold text-primary">
                  02
                </span>
              </div>

              <div className="flex items-center justify-between rounded-2xl border border-border bg-surface p-3.5">
                <div>
                  <p className="text-xs font-bold text-foreground">
                    3. Pagamento protegido
                  </p>
                  <p className="text-[11px] text-muted">
                    Sessão segura integrada ao Stripe
                  </p>
                </div>
                <span className="font-mono text-xs font-bold text-primary">
                  03
                </span>
              </div>
            </div>

            <div className="mt-6 flex items-center justify-between rounded-2xl bg-[#0B0D10] px-5 py-4 text-white">
              <div>
                <p className="text-[11px] text-zinc-400">Pronto para testar</p>
                <p className="text-sm font-bold">Acesse a vitrine completa</p>
              </div>
              <Link
                href="/products"
                className="rounded-xl bg-primary px-4 py-2 text-xs font-extrabold text-primary-foreground transition hover:bg-primary-hover"
              >
                Abrir loja ↗
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
