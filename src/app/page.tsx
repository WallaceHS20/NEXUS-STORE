import { MpStyleHero } from "@/components/Home/MpStyleHero";
import { MpStyleSections } from "@/components/Home/MpStyleSections";
import productsData from "../../products.json";
import {
  GetProductKeys,
  ProductsResponse,
  ProductsResponseKeys,
} from "@/interfaces/products";

export default function Home() {
  const data = productsData as ProductsResponse;
  const products = data[ProductsResponseKeys.PRODUCTS] ?? [];

  // Pega os 4 produtos mais bem avaliados para exibir na vitrine da home
  const featuredProducts = [...products]
    .sort((a, b) => b[GetProductKeys.RATING] - a[GetProductKeys.RATING])
    .slice(0, 4);

  return (
    <main className="min-h-screen bg-white text-zinc-950">
      <MpStyleHero />
      <MpStyleSections featuredProducts={featuredProducts} />
    </main>
  );
}
