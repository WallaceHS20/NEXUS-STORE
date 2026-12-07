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
  return (
    <div className="mt-4 grid grid-cols-3 gap-3 rounded-2xl border border-border bg-surface p-4 text-center">
      <div>
        <span className="block text-[11px] font-medium uppercase tracking-wider text-muted">
          Peso
        </span>
        <span className="mt-0.5 block font-mono text-sm font-semibold text-foreground">
          {weight}g
        </span>
      </div>

      <div className="border-x border-border px-2">
        <span className="block text-[11px] font-medium uppercase tracking-wider text-muted">
          Dimensões (L×A×P)
        </span>
        <span className="mt-0.5 block font-mono text-sm font-semibold text-foreground">
          {dimensions[ProductDimensionsKeys.WIDTH]} ×{" "}
          {dimensions[ProductDimensionsKeys.HEIGHT]} ×{" "}
          {dimensions[ProductDimensionsKeys.DEPTH]}
        </span>
      </div>

      <div>
        <span className="block text-[11px] font-medium uppercase tracking-wider text-muted">
          Pedido mín.
        </span>
        <span className="mt-0.5 block font-mono text-sm font-semibold text-foreground">
          {minimumOrderQuantity} un.
        </span>
      </div>
    </div>
  );
}
