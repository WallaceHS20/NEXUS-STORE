"use server";

import {
  GetProductKeys,
  ProductsResponse,
  ProductsResponseKeys,
} from "@/interfaces/products";
import Stripe from "stripe";
import productsData from "../../products.json";

export async function handleBuy(productId: number) {
  const secretKey = process.env.STRIPE_SECRET_KEY;
  const appUrl = process.env.NEXT_PUBLIC_APP_URL;

  if (!secretKey || !appUrl) {
    throw new Error("Configurações do Stripe não encontradas.");
  }

  const data = productsData as ProductsResponse;
  const products = data[ProductsResponseKeys.PRODUCTS];
  const product = products.find(
    (item) => item[GetProductKeys.ID] === productId,
  );

  if (!product) {
    throw new Error("Produto não encontrado.");
  }

  const stripe = new Stripe(secretKey);
  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: [
      {
        price_data: {
          currency: "usd",
          product_data: {
            name: product[GetProductKeys.TITLE],
          },
          unit_amount: Math.round(product[GetProductKeys.PRICE] * 100),
        },
        quantity: 1,
      },
    ],

    success_url: `${appUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${appUrl}/`,
  });

  if (!session.url) {
    throw new Error("Não foi possível gerar o checkout.");
  }
  return session.url;
}
