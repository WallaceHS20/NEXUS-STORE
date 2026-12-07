import { ProductsResponse, ProductsResponseKeys } from "@/interfaces/products";
import productsData from "../../../products.json";
import ProductsCatalog from "./ProductsCatalog";

export default function Home() {
  const data = productsData as ProductsResponse;
  const products = data[ProductsResponseKeys.PRODUCTS] ?? [];

  return (
    <main className="min-h-screen bg-background px-4 py-10 text-foreground sm:px-6 md:py-14 selection:bg-primary selection:text-primary-foreground">
      <div className="mx-auto max-w-7xl">
        <ProductsCatalog products={products} />
      </div>
    </main>
  );
}
