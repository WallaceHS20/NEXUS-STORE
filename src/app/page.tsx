import { MpStyleHero } from "@/components/Home/MpStyleHero";
import { MpStyleSections } from "@/components/Home/MpStyleSections";
import productsData from "../../products.json";
import {
  GetProductKeys,
  ProductsResponse,
  ProductsResponseKeys,
} from "@/interfaces/products";
import { Metadata } from "next";

const OG_IMAGE_URL =
  "https://static.vecteezy.com/system/resources/thumbnails/072/217/362/small/minimalist-cardboard-box-on-white-fabric-with-sunlight-photo.jpeg";

const SITE_URL = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

export const metadata: Metadata = {
  title: "NEXUS Store — Compre com confiança, do seu jeito",
  description:
    "Explore produtos selecionados na NEXUS Store com especificações transparentes, simulação de parcelas no cartão e checkout protegido.",
  keywords: [
    "NEXUS Store",
    "e-commerce minimalista",
    "loja online",
    "compra segura",
    "parcelamento no cartão",
  ],
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    type: "website",
    locale: "pt_BR",
    url: SITE_URL,
    siteName: "NEXUS Store",
    title: "NEXUS Store — Compre com confiança, do seu jeito",
    description:
      "Descubra produtos selecionados, simule parcelas no cartão e finalize sua compra com segurança na NEXUS Store.",
    images: [
      {
        url: OG_IMAGE_URL,
        width: 1200,
        height: 630,
        alt: "Embalagem minimalista da NEXUS Store sob luz natural",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function Home() {
  const data = productsData as ProductsResponse;
  const products = data[ProductsResponseKeys.PRODUCTS] ?? [];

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
