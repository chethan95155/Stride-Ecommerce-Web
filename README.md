# Stride E-Commerce Website

Stride is a simple front-end e-commerce storefront for shoes and lifestyle footwear. It includes a landing page, a product grid, and a local cart experience powered by browser storage.

## Live Demo

The project is not deployed in this workspace yet. Add your hosted URL here once the site is published.

## Features

- Responsive homepage with hero, product showcase, about, and contact sections.
- Product cards with image, name, description, price, and add-to-cart actions.
- Cart page with quantity controls, remove actions, subtotal, shipping estimate, and total.
- Cart state saved in `localStorage` so items persist between page visits.

## Project Structure

- `index.html` - main storefront page.
- `cart.html` - cart and order summary page.
- `style.css` - site styling.
- `script.js` - cart logic and product interactions.
- `img/` - logo and product images.

## Running Locally

1. Open the project folder in VS Code or File Explorer.
2. Open `index.html` in a browser, or use a local live server extension.
3. Add products to the cart from the homepage and view them in `cart.html`.

## Notes

- This project is a front-end demo and does not include a backend, payment gateway, or user accounts.
- Shipping is estimated in the cart script and is not connected to a real checkout service.