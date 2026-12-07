"use client";

import { useMemo, useState } from "react";
import { GetProductKeys, IGetProduct } from "@/interfaces/products";
import ProductCard from "@/components/Cards/ProductCard";

interface ProductsCatalogProps {
  products: IGetProduct[];
}

const ALL_CATEGORIES = "all";

export default function ProductsCatalog({ products }: ProductsCatalogProps) {
  const [selectedCategory, setSelectedCategory] =
    useState<string>(ALL_CATEGORIES);

  const categories = useMemo(() => {
    const unique = new Set(
      products.map((item) => item[GetProductKeys.CATEGORY]).filter(Boolean),
    );
    return Array.from(unique);
  }, [products]);

  const filteredProducts = useMemo(() => {
    if (selectedCategory === ALL_CATEGORIES) {
      return products;
    }
    return products.filter(
      (item) => item[GetProductKeys.CATEGORY] === selectedCategory,
    );
  }, [products, selectedCategory]);

  return (
    <section aria-label="Catálogo de produtos">
      {/* Cabeçalho da seção + contador */}
      <div className="flex flex-col justify-between gap-4 border-b border-border pb-6 sm:flex-row sm:items-end">
        <div>
          <h2 className="text-2xl font-bold tracking-tight text-foreground">
            Nossos produtos
          </h2>
          <p className="mt-1 text-sm text-muted">
            Exibindo{" "}
            <span className="font-mono font-semibold text-foreground">
              {filteredProducts.length}
            </span>{" "}
            {filteredProducts.length === 1 ? "produto" : "produtos"}
            {selectedCategory !== ALL_CATEGORIES && (
              <>
                {" "}
                em{" "}
                <span className="font-semibold text-primary">
                  {selectedCategory}
                </span>
              </>
            )}
          </p>
        </div>

        {/* Barra de categorias */}
        {categories.length > 0 && (
          <div
            role="tablist"
            aria-label="Filtrar por categoria"
            className="flex flex-wrap items-center gap-2"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === ALL_CATEGORIES}
              onClick={() => setSelectedCategory(ALL_CATEGORIES)}
              className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                selectedCategory === ALL_CATEGORIES
                  ? "bg-primary text-primary-foreground shadow-xs"
                  : "border border-border bg-surface text-muted hover:border-primary/40 hover:bg-surface-hover hover:text-foreground"
              }`}
            >
              Todos
            </button>

            {categories.map((category) => {
              const isActive = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setSelectedCategory(category)}
                  className={`cursor-pointer rounded-full px-4 py-1.5 text-xs font-semibold capitalize transition-all ${
                    isActive
                      ? "bg-primary text-primary-foreground shadow-xs"
                      : "border border-border bg-surface text-muted hover:border-primary/40 hover:bg-surface-hover hover:text-foreground"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        )}
      </div>

      {/* Grid de produtos */}
      {filteredProducts.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-border bg-surface p-10 text-center">
          <p className="text-sm font-medium text-foreground">
            Nenhum produto encontrado nessa categoria.
          </p>
          <button
            type="button"
            onClick={() => setSelectedCategory(ALL_CATEGORIES)}
            className="mt-4 cursor-pointer rounded-full bg-primary px-5 py-2 text-xs font-bold text-primary-foreground transition hover:bg-primary-hover"
          >
            Ver todos os produtos
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {filteredProducts.map((product) => (
            <ProductCard key={product[GetProductKeys.ID]} product={product} />
          ))}
        </div>
      )}
    </section>
  );
}
