
"use client";

import { useState } from "react";

export default function DemoInvoiceButton() {
  const [showMessage, setShowMessage] = useState(false);

  return (
    <div className="w-full md:w-auto">
      <button
        type="button"
        onClick={() => setShowMessage((prev) => !prev)}
        aria-expanded={showMessage}
        className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3.5 text-xs font-bold text-primary-foreground shadow-sm transition hover:-translate-y-0.5 hover:bg-primary-hover active:scale-[0.98] md:w-auto"
      >
        <svg
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          className="h-4 w-4"
        >
          <path d="M12 3v12m-5-5 5 5 5-5" />
          <path d="M5 17v4h14v-4" />
        </svg>

        Exportar NF-e
      </button>

      {showMessage && (
        <div
          role="status"
          className="mt-3 rounded-xl border border-amber-500/20 bg-amber-500/5 p-3 text-xs leading-5 text-muted md:max-w-xs"
        >
          <p className="font-bold text-foreground">
            Documento indisponível
          </p>

          <p className="mt-1">
            A emissão de NF-e ainda não está integrada à NEXUS Store.
            Esta é apenas uma demonstração visual.
          </p>
        </div>
      )}
    </div>
  );
}
