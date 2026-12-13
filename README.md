# Cart App

A small shopping cart app built to practice **React**, **TypeScript** and **Redux Toolkit**. Browse products in three categories (clothes, bags and shoes), add them to a cart, and manage quantities and totals.

## Features

- Three category pages: Clothes, Bags and Shoes
- Add products to the cart from any category page
- Cart page with quantity controls (+ / -), remove item and clear cart
- Live item count in the navbar
- Order summary with total items and total price
- Empty-cart message
- Fully typed with TypeScript (no `any`)

## Tech Stack

- [React](https://react.dev/) with [TypeScript](https://www.typescriptlang.org/)
- [Vite](https://vitejs.dev/) for development and builds
- [Redux Toolkit](https://redux-toolkit.js.org/) and React Redux for state management
- [React Router](https://reactrouter.com/) for page routing
- Plain CSS for styling

## Getting Started

**Requirements:** Node.js 18 or newer.

```bash
git clone https://github.com/funizii/Carting-app.git
cd Carting-app/task-app
npm install
npm run dev
```

Then open the local address shown in the terminal (usually `http://localhost:5173`).

### Scripts

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the development server |
| `npm run build` | Type-checks and builds the app |
| `npm run preview` | Previews the production build |

## Project Structure

```
task-app/src/
├── app/            store.ts, hooks.ts (typed Redux hooks)
├── components/     Navbar, ProductCard, ProductList, CartItemRow, CartSummary
├── data/           products.ts (mock product data)
├── features/
│   └── cart/       cartSlice.ts, cartSelectors.ts
├── layouts/        MainLayout.tsx
├── pages/          ClothesPage, BagsPage, ShoesPage, CartPage
├── routes/         router.tsx
├── types/          product.ts, cart.ts
├── App.tsx
├── main.tsx
└── index.css
```

## How It Works

1. A product card dispatches an action such as `addToCart(product)`.
2. The reducer in `cartSlice.ts` updates the cart state in the Redux store.
3. Selectors in `cartSelectors.ts` calculate values like the total item count and total price.
4. Components that read those selectors update automatically.

## Author

Built by [Funaya](https://github.com/funizii).
