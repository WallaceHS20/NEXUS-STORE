import Link from "next/link";
import { GetProductKeys, IGetProduct } from "@/interfaces/products";

interface ProductCardProps {
  product: IGetProduct;
}

export default function ProductCard({ product }: ProductCardProps) {
  const id = product[GetProductKeys.ID];
  const title = product[GetProductKeys.TITLE];
  const category = product[GetProductKeys.CATEGORY];
  const thumbnail = product[GetProductKeys.THUMBNAIL];
  const rating = product[GetProductKeys.RATING];
  const price = product[GetProductKeys.PRICE];
  const discount = product[GetProductKeys.DISCOUNT];
  const stock = product[GetProductKeys.STOCK];

  const productHref = `/products/${id}`;
  const isOutOfStock = stock === 0;
  const hasDiscount = discount > 0;
  const originalPrice = hasDiscount ? price / (1 - discount / 100) : price;

  return (
    <Link
      href={productHref}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-background transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/40 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-primary"
    >
      {/* Imagem */}
      <div className="relative flex h-56 items-center justify-center overflow-hidden bg-surface p-6">
        {hasDiscount && (
          <span className="absolute top-3 left-3 z-10 rounded-full bg-primary px-2.5 py-0.5 text-[11px] font-bold text-primary-foreground shadow-xs">
            -{Math.round(discount)}%
          </span>
        )}

        {isOutOfStock && (
          <span className="absolute top-3 right-3 z-10 rounded-full border border-error/20 bg-background/90 px-2.5 py-0.5 text-[11px] font-semibold text-error">
            Esgotado
          </span>
        )}

        <img
          src={thumbnail}
          alt={title}
          className="h-full w-full object-contain transition-transform duration-300 ease-out group-hover:scale-105"
        />
      </div>

      {/* Informações */}
      <div className="flex flex-1 flex-col p-5">
        {/* Categoria + Avaliação */}
        <div className="flex items-center justify-between gap-2">
          <span className="rounded-full border border-primary/25 bg-primary/10 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-primary">
            {category}
          </span>

          <div className="flex items-center gap-1 text-xs font-medium text-foreground">
            <span className="text-warning">★</span>
            <span>{rating.toFixed(1)}</span>
          </div>
        </div>

        {/* Título */}
        <h3 className="mt-3 line-clamp-2 text-base font-bold leading-snug text-foreground transition-colors group-hover:text-primary">
          {title}
        </h3>

        {/* Preço */}
        <div className="mt-auto pt-4">
          <div className="flex flex-wrap items-baseline gap-2">
            <p className="font-mono text-2xl font-extrabold tracking-tight text-foreground">
              {price.toLocaleString("pt-BR", {
                style: "currency",
                currency: "USD",
              })}
            </p>

            {hasDiscount && (
              <span className="font-mono text-xs text-muted line-through">
                {originalPrice.toLocaleString("pt-BR", {
                  style: "currency",
                  currency: "USD",
                })}
              </span>
            )}
          </div>

          {hasDiscount && (
            <p className="mt-1 text-xs font-medium text-success">
              Você economiza{" "}
              {(originalPrice - price).toLocaleString("pt-BR", {
                style: "currency",
                currency: "USD",
              })}
            </p>
          )}
        </div>
      </div>
    </Link>
  );
}
