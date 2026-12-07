"use client";

import { useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { GetProductKeys, IGetProduct } from "@/interfaces/products";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const perks = [
  {
    title: "Parcelamento claro",
    subtitle: "Visualize o valor de cada parcela antes de pagar",
  },
  {
    title: "Carrinho persistente",
    subtitle: "Seus itens salvos com seleção e remoção simples",
  },
  {
    title: "Detalhes transparentes",
    subtitle: "Especificações, avaliações e estoque em um só lugar",
  },
  {
    title: "Fluxo direto",
    subtitle: "Do produto ao checkout em poucos passos",
  },
];

interface MpStyleSectionsProps {
  featuredProducts: IGetProduct[];
}

export function MpStyleSections({ featuredProducts }: MpStyleSectionsProps) {
  const rootRef = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      gsap.from(".mp-perk", {
        y: 22,
        opacity: 0,
        duration: 0.6,
        stagger: 0.09,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".mp-perks-grid",
          start: "top 85%",
          once: true,
        },
      });

      gsap.from(".mp-product-card", {
        y: 28,
        opacity: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: ".mp-products-grid",
          start: "top 82%",
          once: true,
        },
      });
    },
    { scope: rootRef },
  );

  return (
    <div ref={rootRef}>
      {/* Faixa de vantagens */}
      <section className="mx-auto max-w-6xl px-4 py-14 sm:px-6">
        <div className="mp-perks-grid grid gap-4 rounded-3xl border border-border bg-surface p-6 sm:grid-cols-2 lg:grid-cols-4">
          {perks.map((perk) => (
            <div
              key={perk.title}
              className="mp-perk rounded-2xl border border-border bg-background p-4"
            >
              <span className="inline-block h-2 w-2 rounded-full bg-primary" />
              <h2 className="mt-3 text-sm font-extrabold text-foreground">
                {perk.title}
              </h2>
              <p className="mt-1 text-xs leading-relaxed text-muted">
                {perk.subtitle}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Vitrine em destaque */}
      {featuredProducts.length > 0 && (
        <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6 sm:py-16">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-primary">
                Em destaque
              </span>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
                Escolhidos para você
              </h2>
            </div>

            <Link
              href="/products"
              className="text-sm font-bold text-primary transition hover:underline"
            >
              Ver todos os produtos →
            </Link>
          </div>

          <div className="mp-products-grid mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {featuredProducts.map((product) => {
              const id = product[GetProductKeys.ID];
              const title = product[GetProductKeys.TITLE];
              const price = product[GetProductKeys.PRICE];
              const category = product[GetProductKeys.CATEGORY];
              const thumbnail = product[GetProductKeys.THUMBNAIL];

              return (
                <Link
                  key={id}
                  href={`/products/${id}`}
                  className="mp-product-card group flex flex-col justify-between rounded-2xl border border-border bg-surface p-5 transition-colors hover:border-primary/50"
                >
                  <div>
                    <span className="inline-block rounded-full bg-background px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-muted">
                      {category}
                    </span>

                    <div className="my-5 flex h-40 items-center justify-center">
                      <img
                        src={thumbnail}
                        alt={title}
                        className="h-full w-full object-contain transition-transform duration-300 group-hover:scale-105"
                      />
                    </div>
                  </div>

                  <div className="border-t border-border pt-3.5">
                    <h3 className="line-clamp-1 text-sm font-bold text-foreground group-hover:text-primary">
                      {title}
                    </h3>
                    <p className="mt-1 font-mono text-base font-extrabold text-foreground">
                      ${price.toFixed(2)}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
