"use client";

import { useState, type PointerEvent } from "react";

interface InteractivePaymentCardProps {
  holderName: string;
  documentValue: string;
  installments: number;
  totalAmount: number;
  formatCurrency: (value: number) => string;
}

export function InteractivePaymentCard({
  holderName,
  documentValue,
  installments,
  totalAmount,
  formatCurrency,
}: InteractivePaymentCardProps) {
  const [tilt, setTilt] = useState({ rotateX: 0, rotateY: 0 });
  const [isFlipped, setIsFlipped] = useState(false);

  const safeInstallments = Math.max(1, installments);
  const installmentValue = totalAmount / safeInstallments;

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;

    setTilt({
      rotateX: Number((-y * 18).toFixed(2)),
      rotateY: Number((x * 22).toFixed(2)),
    });
  };

  const handlePointerLeave = () => {
    setTilt({ rotateX: 0, rotateY: 0 });
  };

  const flipAngle = isFlipped ? 180 : 0;

  return (
    <div className="space-y-3">
      <div
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onClick={() => setIsFlipped((prev) => !prev)}
        role="button"
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            setIsFlipped((prev) => !prev);
          }
        }}
        aria-label="Cartão interativo 3D. Clique para virar."
        className="group cursor-pointer select-none focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-3xl"
        style={{ perspective: "1100px" }}
      >
        <div
          className="relative h-52 w-full sm:h-56"
          style={{
            transformStyle: "preserve-3d",
            transform: `rotateX(${tilt.rotateX}deg) rotateY(${tilt.rotateY + flipAngle}deg)`,
            transition:
              tilt.rotateX === 0 && tilt.rotateY === 0
                ? "transform 450ms cubic-bezier(0.22, 1, 0.36, 1)"
                : "transform 90ms ease-out",
          }}
        >
          {/* FRENTE DO CARTÃO */}
          <div
            className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-3xl border border-primary/30 bg-gradient-to-br from-primary via-[#4d7c0f] to-[#1e293b] p-6 text-white shadow-xl"
            style={{ backfaceVisibility: "hidden" }}
          >
            {/* Detalhes decorativos em divs */}
            <div className="pointer-events-none absolute -top-12 -right-12 h-40 w-40 rounded-full bg-white/10 blur-2xl" />
            <div className="pointer-events-none absolute -bottom-16 -left-10 h-44 w-44 rounded-full bg-black/20 blur-2xl" />

            <div className="relative z-10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                {/* Chip estilizado */}
                <div className="grid h-8 w-11 grid-cols-2 gap-0.5 rounded-md border border-white/40 bg-white/20 p-1 backdrop-blur-xs">
                  <div className="rounded-[2px] border border-white/30" />
                  <div className="rounded-[2px] border border-white/30" />
                  <div className="rounded-[2px] border border-white/30" />
                  <div className="rounded-[2px] border border-white/30" />
                </div>

                {/* Ondas contactless */}
                <div className="flex items-center gap-0.5 opacity-80">
                  <div className="h-3 w-1.5 rounded-full border-r-2 border-white" />
                  <div className="h-4.5 w-1.5 rounded-full border-r-2 border-white" />
                  <div className="h-6 w-1.5 rounded-full border-r-2 border-white" />
                </div>
              </div>

              <span className="font-mono text-xs font-bold tracking-widest uppercase text-white/90">
                NEXUS CARD
              </span>
            </div>

            {/* Parcelamento e valor da parcela */}
            <div className="relative z-10 my-auto pt-2">
              <p className="font-mono text-[11px] uppercase tracking-wider text-white/75">
                Parcelamento selecionado
              </p>
              <p className="mt-0.5 font-mono text-xl font-extrabold tracking-tight sm:text-2xl">
                {safeInstallments}x de {formatCurrency(installmentValue)}
              </p>
            </div>

            {/* Responsável + Documento */}
            <div className="relative z-10 flex items-end justify-between gap-4 border-t border-white/15 pt-3">
              <div className="min-w-0">
                <span className="block text-[10px] uppercase tracking-wider text-white/70">
                  Responsável
                </span>
                <span className="block truncate text-sm font-bold tracking-wide uppercase">
                  {holderName.trim() || "NOME DO RESPONSÁVEL"}
                </span>
              </div>

              <div className="shrink-0 text-right">
                <span className="block text-[10px] uppercase tracking-wider text-white/70">
                  CPF / CNPJ
                </span>
                <span className="font-mono text-xs font-semibold">
                  {documentValue.trim() || "000.000.000-00"}
                </span>
              </div>
            </div>
          </div>

          {/* VERSO DO CARTÃO */}
          <div
            className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-3xl border border-border bg-[#0f172a] py-6 text-white shadow-xl"
            style={{
              backfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
            }}
          >
            <div className="h-10 w-full bg-white/15" />

            <div className="px-6">
              <div className="flex items-center justify-between rounded-xl bg-white/10 px-4 py-2.5">
                <span className="text-xs text-white/75">Total do pedido</span>
                <span className="font-mono text-sm font-bold text-primary">
                  {formatCurrency(totalAmount)}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-between px-6 text-[11px] text-white/70">
              <span>Checkout protegido</span>
              <span className="font-mono">CLIQUE PARA VIRAR</span>
            </div>
          </div>
        </div>
      </div>

      <p className="text-center text-xs text-muted">
        Passe o cursor para inclinar ou clique no cartão para virar.
      </p>
    </div>
  );
}
