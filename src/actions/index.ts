"use server";

import Stripe from "stripe";
import productsData from "../../products.json";
import {
  CartKey,
  GetProductKeys,
  IPaymentCart,
  ProductsResponse,
  ProductsResponseKeys,
} from "@/interfaces/products";

const getStripeClient = () => {
  const secretKey = process.env.STRIPE_SECRET_KEY;
  const appUrl = process.env.NEXT_PUBLIC_APP_URL;

  if (!secretKey || !appUrl) {
    throw new Error("Configurações do Stripe não encontradas.");
  }

  return {
    stripe: new Stripe(secretKey),
    appUrl: appUrl.replace(/\/+$/, ""),
  };
};

const getProductsCatalog = () => {
  const data = productsData as ProductsResponse;
  const products = data[ProductsResponseKeys.PRODUCTS] ?? [];

  const byId = new Map<number, (typeof products)[number]>();
  for (const product of products) {
    byId.set(product[GetProductKeys.ID], product);
  }

  return byId;
};

/**
 * Compra direta de um único produto (com quantidade opcional, padrão 1).
 */
export async function handleBuy(productId: number, quantity = 1) {
  const { stripe, appUrl } = getStripeClient();
  const productsMap = getProductsCatalog();
  const product = productsMap.get(productId);

  if (!product) {
    throw new Error("Produto não encontrado.");
  }

  const safeQuantity = Math.max(1, Math.floor(quantity));
  const stock = product[GetProductKeys.STOCK];

  if (stock <= 0 || safeQuantity > stock) {
    throw new Error("Quantidade indisponível em estoque.");
  }

  const thumbnail = product[GetProductKeys.THUMBNAIL];
  const description = product[GetProductKeys.DESCRIPTION];

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: [
      {
        price_data: {
          currency: "usd",
          product_data: {
            name: product[GetProductKeys.TITLE],
            ...(description ? { description } : {}),
            ...(thumbnail ? { images: [thumbnail] } : {}),
          },
          unit_amount: Math.round(product[GetProductKeys.PRICE] * 100),
        },
        quantity: safeQuantity,
      },
    ],
    success_url: `${appUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${appUrl}/products/${productId}`,
  });

  if (!session.url) {
    throw new Error("Não foi possível gerar o checkout.");
  }

  return session.url;
}

/**
 * Checkout com múltiplos itens vindos do carrinho.
 * Valida os produtos no servidor e respeita IS_CONTABILIZE.
 */
export async function handleCartCheckout(cartItems: IPaymentCart[]) {
  const { stripe, appUrl } = getStripeClient();
  const productsMap = getProductsCatalog();

  const itemsToCharge = cartItems.filter(
    (item) => item[CartKey.IS_CONTABILIZE],
  );

  if (itemsToCharge.length === 0) {
    throw new Error("Nenhum item válido selecionado para o checkout.");
  }

  const lineItems: Stripe.Checkout.SessionCreateParams.LineItem[] = [];

  for (const cartItem of itemsToCharge) {
    const product = productsMap.get(cartItem[CartKey.ID]);
    const quantity = Math.max(1, Math.floor(cartItem[CartKey.UNITYS]));

    if (!product) {
      throw new Error(`Produto #${cartItem[CartKey.ID]} não encontrado.`);
    }

    if (product[GetProductKeys.STOCK] <= 0) {
      throw new Error(
        `O produto "${product[GetProductKeys.TITLE]}" está esgotado.`,
      );
    }

    const thumbnail = product[GetProductKeys.THUMBNAIL];

    lineItems.push({
      price_data: {
        currency: "usd",
        product_data: {
          name: product[GetProductKeys.TITLE],
          ...(thumbnail ? { images: [thumbnail] } : {}),
        },
        // Preço unitário calculado no servidor a partir do catálogo
        unit_amount: Math.round(product[GetProductKeys.PRICE] * 100),
      },
      quantity,
    });
  }

  const session = await stripe.checkout.sessions.create({
    mode: "payment",
    line_items: lineItems,
    success_url: `${appUrl}/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${appUrl}/cart`,
  });

  if (!session.url) {
    throw new Error("Não foi possível gerar o checkout.");
  }

  return session.url;
}
