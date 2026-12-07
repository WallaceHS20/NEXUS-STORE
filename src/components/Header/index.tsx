import Link from "next/link";

export default function Header() {
  return (
    <header className="border-b border-border bg-background">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
        <Link href="/" className="text-2xl font-black tracking-tight">
          NEXUS<span className="text-primary">.</span>
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          <Link
            href="/"
            className="text-sm text-muted transition hover:text-primary"
          >
            Home
          </Link>

          <Link
            href="/products"
            className="text-sm text-muted transition hover:text-primary"
          >
            Produtos
          </Link>
        </nav>

        <Link
          href="/products"
          className="rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground transition hover:bg-primary-hover"
        >
          Explorar loja ↗
        </Link>
      </div>
    </header>
  );
}
