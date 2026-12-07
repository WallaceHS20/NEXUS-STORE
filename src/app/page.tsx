import Link from "next/link";

const benefits = [
  {
    number: "01",
    title: "Compra segura",
    description: "Uma experiência de compra simples e protegida.",
  },
  {
    number: "02",
    title: "Produtos selecionados",
    description: "Uma seleção de produtos para o seu dia a dia.",
  },
  {
    number: "03",
    title: "Experiência intuitiva",
    description: "Encontre o que procura sem complicação.",
  },
];

export default function Home() {
  return (
    <main className="min-h-screen bg-white text-zinc-950">
      {/* Hero */}
      <section className="relative flex min-h-[720px] items-center overflow-hidden bg-[#0B0D10] px-6 pb-20 pt-32">
        <div className="absolute -right-40 top-20 h-[550px] w-[550px] rounded-full bg-lime-400/10 blur-[120px]" />

        <div className="relative mx-auto grid w-full max-w-7xl items-center gap-16 lg:grid-cols-2">
          <div>
            <span className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/10 px-4 py-2 text-xs font-medium uppercase tracking-[0.2em] text-lime-400">
              <span className="h-2 w-2 rounded-full bg-lime-400" />
              Uma nova experiência de compra
            </span>

            <h1 className="max-w-2xl text-5xl font-black leading-[1.08] tracking-tight text-white sm:text-6xl lg:text-7xl">
              O que você procura.
              <span className="block text-lime-400">Está aqui.</span>
            </h1>

            <p className="mt-8 max-w-lg text-lg leading-relaxed text-zinc-400">
              Descubra produtos selecionados, encontre novidades e tenha uma
              experiência de compra mais simples e inteligente.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="/products"
                className="rounded-full bg-lime-400 px-8 py-4 font-bold text-zinc-950 transition hover:-translate-y-1 hover:bg-lime-300"
              >
                Conhecer produtos ↗
              </Link>

              <a
                href="#sobre"
                className="rounded-full border border-white/20 px-8 py-4 font-semibold text-white transition hover:border-white"
              >
                Conheça a NEXUS
              </a>
            </div>

            <div className="mt-16 flex gap-12 border-t border-white/10 pt-8">
              <div>
                <p className="text-3xl font-bold text-white">100%</p>
                <p className="mt-1 text-sm text-zinc-500">
                  Experiência digital
                </p>
              </div>
              <div>
                <p className="text-3xl font-bold text-white">NOVA</p>
                <p className="mt-1 text-sm text-zinc-500">Forma de comprar</p>
              </div>
            </div>
          </div>

          {/* Visual decorativo */}
          <div className="relative hidden h-[480px] items-center justify-center lg:flex">
            <div className="absolute h-[390px] w-[390px] rounded-full border border-white/10" />
            <div className="absolute h-[310px] w-[310px] rounded-full border border-white/10" />

            <div className="relative flex h-72 w-72 rotate-[-8deg] items-center justify-center rounded-[48px] border border-white/10 bg-gradient-to-br from-zinc-700 to-zinc-950 shadow-2xl shadow-lime-400/10">
              <span className="text-8xl font-black tracking-tighter text-lime-400">
                N.
              </span>
              <div className="absolute -right-12 top-10 rounded-2xl border border-white/10 bg-zinc-900 px-5 py-4 shadow-xl">
                <p className="text-xs text-zinc-400">Discover</p>
                <p className="font-bold text-white">Something new.</p>
              </div>
              <div className="absolute -bottom-8 -left-12 rounded-2xl bg-lime-400 px-5 py-4 shadow-xl">
                <p className="text-xs font-medium text-zinc-700">
                  Your next choice
                </p>
                <p className="font-black text-zinc-950">Starts here ↗</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Sobre */}
      <section id="sobre" className="mx-auto max-w-7xl px-6 py-28">
        <div className="grid gap-12 md:grid-cols-2">
          <div>
            <p className="text-sm font-bold uppercase tracking-[0.2em] text-lime-600">
              NEXUS Store
            </p>
            <h2 className="mt-5 max-w-xl text-4xl font-black leading-tight tracking-tight sm:text-5xl">
              Comprar bem começa com uma boa experiência.
            </h2>
          </div>

          <div className="flex items-end">
            <p className="max-w-lg text-lg leading-relaxed text-zinc-500">
              Acreditamos que encontrar o produto certo não precisa ser
              complicado. Criamos uma experiência direta, moderna e pensada para
              você.
            </p>
          </div>
        </div>

        <div className="mt-20 grid gap-6 md:grid-cols-3">
          {benefits.map((benefit) => (
            <article
              key={benefit.number}
              className="rounded-3xl border border-zinc-200 p-8 transition hover:-translate-y-1 hover:border-lime-400"
            >
              <span className="text-sm font-bold text-lime-600">
                / {benefit.number}
              </span>
              <h3 className="mt-12 text-xl font-bold">{benefit.title}</h3>
              <p className="mt-3 leading-relaxed text-zinc-500">
                {benefit.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* CTA */}
      <section className="px-6 pb-20">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-8 rounded-[32px] bg-lime-400 p-10 sm:p-16 md:flex-row md:items-center">
          <div>
            <p className="text-sm font-bold uppercase tracking-widest text-zinc-700">
              Explore a NEXUS
            </p>
            <h2 className="mt-4 max-w-xl text-4xl font-black tracking-tight sm:text-5xl">
              Seu próximo produto favorito está esperando.
            </h2>
          </div>

          <Link
            href="/products"
            className="shrink-0 rounded-full bg-zinc-950 px-8 py-4 font-bold text-white transition hover:bg-zinc-800"
          >
            Ver produtos ↗
          </Link>
        </div>
      </section>
    </main>
  );
}
