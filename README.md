# Shopping Cart

A multi-page shopping cart app built with React and React Router for [The Odin Project](https://www.theodinproject.com/).

**Live Demo:** [https://shopping-cart.delirium.workers.dev/]

## What it does

- Fetches product listings from the [FakeStore API](https://fakestoreapi.com/)
- Lets you adjust quantities with `+`/`-` buttons or type a number directly before adding to the cart
- Updates item quantities, removes items, and calculates the cart total automatically
- Uses React Router (`Outlet` context) to share cart state across the Home, Shop, and Cart pages

## Built with

- React
- React Router
- Vite
- CSS
- FakeStore API

## Run it locally

```bash
git clone [https://github.com/your-username/your-repo-name.git](https://github.com/your-username/your-repo-name.git)
cd your-repo-name
npm install
npm run dev
