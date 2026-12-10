# NEXUS Store

E-commerce minimalista desenvolvido com **Next.js (App Router)**, **React**, **TypeScript** e **Stripe**, focado em uma experiência de compra fluida, transparente e segura com estética moderna inspirada em plataformas fintech.

---

## ✨ Funcionalidades

- **Vitrine & Catálogo Dinâmico:** Exibição de produtos em destaque por avaliação, filtros inteligentes e navegação rápida entre itens.
- **Carrinho de Compras Interativo:** Gerenciamento de quantidades, cálculo de subtotal em tempo real e simulação transparente de parcelamento no cartão.
- **Checkout Seguro com Stripe:** Criação de sessões de pagamento via **Server Actions** (`stripe.checkout.sessions.create`), mantendo chaves secretas isoladas no servidor.
- **Página de Confirmação Pós-Compra:** Resumo detalhado do pedido, status de aprovação e exportação/visualização de comprovante fiscal simulado (NF-e).
- **SEO & Compartilhamento Otimizado:** Metadados dinâmicos, **Open Graph** para cards de compartilhamento em redes sociais e **JSON-LD (`Schema.org`)** para indexação.

---

## 🛠️ Stack Tecnológica

- **Framework:** [Next.js](https://nextjs.org/) (App Router & Server Actions)
- **Biblioteca UI:** [React](https://react.dev/)
- **Linguagem:** [TypeScript](https://www.typescriptlang.org/)
- **Estilização:** [Tailwind CSS](https://tailwindcss.com/)
- **Animações:** [GSAP](https://gsap.com/)
- **Pagamentos:** [Stripe](https://stripe.com/)
- **Deploy:** [Vercel](https://vercel.com/)

---

## 📁 Estrutura do Projeto

```text
├── public/                 # Arquivos estáticos
├── src/
│   ├── app/                # Rotas (App Router), layouts, metadados e páginas
│   │   ├── cart/           # Carrinho e fluxo de checkout
│   │   ├── products/       # Catálogo completo e detalhes de produtos
│   │   └── success/        # Confirmação de pedido pós-Stripe
│   ├── components/         # Componentes reutilizáveis (Header, Hero, Vitrine, UI)
│   ├── interfaces/         # Tipagens e contratos TypeScript
│   └── actions/            # Server Actions (integração com API do Stripe)
├── products.json           # Base de produtos da loja
└── package.json
