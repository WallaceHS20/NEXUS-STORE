import Link from "next/link";
import { notFound } from "next/navigation";

import productsData from "../../../../products.json";

import {
  GetProductKeys,
  ProductsResponse,
  ProductsResponseKeys,
} from "@/interfaces/products";
import { ProductGallery } from "./ProductGallery";
import { ProductSpecsGrid } from "./ProductSpecsGrid";
import { ProductPurchaseCard } from "./ProductPurchaseCard";
import { ProductReviews } from "./ProductReviews";

interface ProductDetailsProps {
  params: Promise<{
    id: string;
  }>;
}

export default async function ProductDetails({ params }: ProductDetailsProps) {
  const { id } = await params;
  const productId = Number(id);

  if (!Number.isInteger(productId) || productId <= 0) {
    notFound();
  }

  const data = productsData as ProductsResponse;
  const products = data[ProductsResponseKeys.PRODUCTS];

  const product = products.find(
    (item) => item[GetProductKeys.ID] === productId,
  );

  if (!product) {
    notFound();
  }

  const brand = product[GetProductKeys.BRAND];
  const tags = product[GetProductKeys.TAGS] ?? [];
  const reviews = product[GetProductKeys.REVIEWS] ?? [];
  const rating = product[GetProductKeys.RATING];

  return (
    <main className="min-h-screen bg-background px-4 py-8 text-foreground sm:px-6 md:py-14 selection:bg-primary selection:text-primary-foreground">
      <div className="mx-auto max-w-6xl">
        <nav className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/products"
            className="group inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2 text-sm font-medium text-muted transition-all hover:border-primary/40 hover:bg-surface-hover hover:text-foreground"
          >
            <span className="transition-transform duration-200 group-hover:-translate-x-1">
              ←
            </span>
            Voltar aos produtos
          </Link>

          <span className="font-mono text-xs text-muted">
            SKU: {product[GetProductKeys.SKU]}
          </span>
        </nav>

        <section className="grid items-start gap-8 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-6">
            <ProductGallery
              title={product[GetProductKeys.TITLE]}
              thumbnail={product[GetProductKeys.THUMBNAIL]}
              images={product[GetProductKeys.IMAGES] ?? []}
              discount={product[GetProductKeys.DISCOUNT]}
            />

            <ProductSpecsGrid
              weight={product[GetProductKeys.WEIGHT]}
              dimensions={product[GetProductKeys.DIMENSIONS]}
              minimumOrderQuantity={
                product[GetProductKeys.MINIMUM_ORDER_QUANTITY]
              }
            />
          </div>

          <div className="flex flex-col lg:col-span-6">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="rounded-full border border-primary/25 bg-primary/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-primary">
                {product[GetProductKeys.CATEGORY]}
              </span>

              {brand && (
                <span className="rounded-full border border-border bg-surface px-3.5 py-1 text-xs font-medium text-foreground">
                  {brand}
                </span>
              )}

              <div className="flex items-center gap-1.5 rounded-full border border-border bg-surface px-3 py-1 text-xs font-medium text-foreground">
                <span className="text-warning">★</span>
                <span className="font-semibold">{rating.toFixed(1)}</span>
                <span className="text-muted">({reviews.length})</span>
              </div>
            </div>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              {product[GetProductKeys.TITLE]}
            </h1>

            <p className="mt-4 text-base leading-relaxed text-muted">
              {product[GetProductKeys.DESCRIPTION]}
            </p>

            {tags.length > 0 && (
              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium text-muted">Tags:</span>
                {tags.map((tag) => (
                  <span
                    key={tag}
                    className="rounded-md border border-border bg-surface px-2.5 py-1 text-xs font-medium text-muted transition-colors hover:border-primary/30 hover:text-foreground"
                  >
                    #{tag}
                  </span>
                ))}
              </div>
            )}

            <hr className="my-6 border-border" />

            <ProductPurchaseCard
              productId={product[GetProductKeys.ID]}
              price={product[GetProductKeys.PRICE]}
              discount={product[GetProductKeys.DISCOUNT]}
              stock={product[GetProductKeys.STOCK]}
              minimumOrderQuantity={
                product[GetProductKeys.MINIMUM_ORDER_QUANTITY]
              }
              shippingInformation={product[GetProductKeys.SHIPPING_INFORMATION]}
              warrantyInformation={product[GetProductKeys.WARRANTY_INFORMATION]}
              returnPolicy={product[GetProductKeys.RETURN_POLICY]}
            />
          </div>
        </section>

        <ProductReviews rating={rating} reviews={reviews} />
      </div>
    </main>
  );
}
