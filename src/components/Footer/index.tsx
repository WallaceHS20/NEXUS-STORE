import Link from "next/link";

export default function Footer() {
  return (
    <footer className="border-t border-border bg-background">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-4 px-6 py-8 sm:flex-row sm:items-center">
        <Link href="/" className="text-xl font-black">
          NEXUS<span className="text-primary">.</span>
        </Link>

        <p className="text-sm text-muted">
          © 2026 NEXUS Store. Todos os direitos reservados.
        </p>
      </div>
    </footer>
  );
}
