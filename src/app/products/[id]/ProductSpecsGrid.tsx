import {
  IProductDimensions,
  ProductDimensionsKeys,
} from "@/interfaces/products";

interface ProductSpecsGridProps {
  weight: number;
  dimensions: IProductDimensions;
  minimumOrderQuantity: number;
}

export function ProductSpecsGrid({
  weight,
  dimensions,
  minimumOrderQuantity,
}: ProductSpecsGridProps) {
  const specs = [
    {
      label: "Peso",
      value: `${weight} g`,
    },
    {
      label: "Dimensões (L × A × P)",
      value: `${dimensions[ProductDimensionsKeys.WIDTH]} × ${dimensions[ProductDimensionsKeys.HEIGHT]} × ${dimensions[ProductDimensionsKeys.DEPTH]} cm`,
    },
    {
      label: "Quantidade mínima",
      value: `${minimumOrderQuantity} ${minimumOrderQuantity === 1 ? "unidade" : "unidades"}`,
    },
  ];

  return (
    <section
      aria-label="Especificações do produto"
      className="mt-4 rounded-2xl border border-border bg-surface p-5"
    >
      <h2 className="text-xs font-semibold uppercase tracking-wider text-muted">
        Especificações técnicas
      </h2>

      <dl className="mt-3 divide-y divide-border text-sm">
        {specs.map((item) => (
          <div
            key={item.label}
            className="flex flex-col gap-1 py-3 first:pt-1 last:pb-1 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
          >
            <dt className="text-muted">{item.label}</dt>
            <dd className="font-mono font-semibold text-foreground sm:text-right">
              {item.value}
            </dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
