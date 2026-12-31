# Product Explorer

A mini e-commerce product explorer built with React, React Router and the [DummyJSON API](https://dummyjson.com/products).

## Features
- Product cards with loading, error and retry states
- Search debounced by 500ms (custom `useDebounce` hook) and category filter
- Product detail page on the dynamic route `/product/:id`
- Cart with Context API + `useReducer` (add, remove, update quantity)
- Total item count in the navbar
- Cart saved in `localStorage`

## Setup
Requires Node.js 20.19+ or 22.12+.

```bash
npm install
npm run dev
```
Open http://localhost:5173

Production build: `npm run build`, then `npm run preview`.

## Folder structure
```
src/
  components/  Navbar, Hero, ProductCard, SearchFilter, CartItem, Loader, ErrorMessage
  context/     CartContext, cartReducer
  hooks/       useDebounce, useFetch
  pages/       ProductList, ProductDetail, Cart, NotFound
```

## Screenshots
<!-- Add your screenshots to the screenshots/ folder with these names -->
![Product list](screenshots/list.png)
![Product detail](screenshots/detail.png)
![Cart](screenshots/cart.png)

## Live demo
Add your Vercel/Netlify link here (optional).
