import "server-only";

import {
  IGetProduct,
  ProductsResponse,
  ProductsResponseKeys,
} from "@/interfaces/products";

const PRODUCTS_API_URL = "https://dummyjson.com/products";
const PRODUCTS_REVALIDATE_SECONDS = 3600;

export async function getProducts(): Promise<IGetProduct[]> {
  const response = await fetch(`${PRODUCTS_API_URL}?limit=0`, {
    next: { revalidate: PRODUCTS_REVALIDATE_SECONDS },
  });

  if (!response.ok) {
    throw new Error("Erro ao buscar produtos.");
  }

  const data = (await response.json()) as ProductsResponse;
  return data[ProductsResponseKeys.PRODUCTS] ?? [];
}

export async function getProductById(
  productId: number,
): Promise<IGetProduct | null> {
  const response = await fetch(`${PRODUCTS_API_URL}/${productId}`, {
    next: { revalidate: PRODUCTS_REVALIDATE_SECONDS },
  });

  if (response.status === 404) {
    return null;
  }

  if (!response.ok) {
    throw new Error("Erro ao buscar produto.");
  }

  return (await response.json()) as IGetProduct;
}
