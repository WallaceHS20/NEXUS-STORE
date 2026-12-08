import type { Metadata } from "next";
import { ProductsResponse, ProductsResponseKeys } from "@/interfaces/products";
import productsData from "../../../products.json";
import ProductsCatalog from "./ProductsCatalog";

const OG_IMAGE_URL =
  "https://static.vecteezy.com/system/resources/thumbnails/072/216/526/small/stacked-cardboard-boxes-in-sunlight-minimalist-interior-warm-tones-photo.jpeg";

export const metadata: Metadata = {
  title: "Catálogo de Produtos",
  description:
    "Explore todo o catálogo da NEXUS Store com filtros inteligentes, especificações transparentes, avaliações reais e compra rápida.",
  keywords: [
    "catálogo NEXUS Store",
    "produtos selecionados",
    "comprar online",
    "ofertas NEXUS",
  ],
  openGraph: {
    type: "website",
    locale: "pt_BR",
    siteName: "NEXUS Store",
    title: "Catálogo de Produtos | NEXUS Store",
    description:
      "Navegue pela vitrine completa da NEXUS Store, compare itens e adicione ao carrinho com checkout protegido.",
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1200,
        height: 630,
        alt: "Catálogo de produtos da NEXUS Store",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function ProductsPage() {
  const data = productsData as ProductsResponse;
  const products = data[ProductsResponseKeys.PRODUCTS] ?? [];

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Catálogo de Produtos — NEXUS Store",
    description:
      "Vitrine completa de produtos selecionados da NEXUS Store.",
    image: OG_IMAGE_URL,
  };

  return (
    <main className="min-h-screen bg-background px-4 py-10 text-foreground sm:px-6 md:py-14 selection:bg-primary selection:text-primary-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <div className="mx-auto max-w-7xl">
        <ProductsCatalog products={products} />
      </div>
    </main>
  );
}