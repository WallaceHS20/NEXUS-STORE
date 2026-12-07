export default function SuccessPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-gray-50 px-6">
      <div className="w-full max-w-md rounded-2xl bg-white p-8 text-center shadow-sm">
        <div className="mb-4 text-5xl">✅</div>

        <h1 className="text-2xl font-bold text-gray-900">
          Obrigado pela compra!
        </h1>

        <p className="mt-3 text-gray-500">
          Seu pagamento foi processado. Agradecemos por comprar na NEXUS Store.
        </p>

        <a
          href="/"
          className="mt-6 inline-block rounded-lg bg-gray-900 px-6 py-3 font-semibold text-white hover:bg-gray-700"
        >
          Voltar para a loja
        </a>
      </div>
    </main>
  );
}
