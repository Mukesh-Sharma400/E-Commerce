# E-Commerce Web App

Gadget Gully is a demo shop for phones, sound and watches that don't exist. It's built with React, Firebase and Stripe to practise a basket, accounts and card payments. Nothing is delivered and no real money is taken.

![The home page of Gadget Gully](./thumbnail.webp)

## Features

- Search, categories and sorting by price, with links that can be shared
- A page for each product, drawn in code with no image files
- A basket that is still there after a refresh, and in other tabs
- Checkout with a test card, or as a demo order when card payments are off
- Accounts with an email and password, and a list of past orders
- Light and dark themes, for phones, tablets and computers

## Built with

- **Client:** React 19, React Router, Vite, plain CSS
- **Accounts and orders:** Firebase Authentication and Firestore
- **Payments:** Stripe Checkout, through a Vercel function

## Run it locally

You need Node.js 22 or newer.

```sh
git clone https://github.com/Mukesh-Sharma400/E-Commerce.git
cd E-Commerce
npm install
npm run dev
```

The shop opens at http://localhost:3000. It works without any settings, with demo orders in place of card payments.

Other commands: `npm test`, `npm run lint` and `npm run build`.

## Card payments

Card payments are off until you add a key:

1. In the [Stripe dashboard](https://dashboard.stripe.com/test/apikeys), copy the secret key for **test mode**. It starts with `sk_test_`.
2. On your computer, copy `.env.example` to `.env` and add the key. On Vercel, add it as the environment variable `STRIPE_SECRET_KEY` and deploy again.

The key is only read by `api/checkout.js` on the server. Never put it in the code. Keys for real payments are refused, because this shop delivers nothing.

The browser only sends what is in the basket. The server looks up the prices itself, and an order is only marked as paid after Stripe confirms it.

## Accounts

Accounts use the Firebase project in `src/firebase.js`. To use your own:

1. Create a project in the [Firebase console](https://console.firebase.google.com/), and turn on **Email/Password** sign-in and Firestore.
2. Put its settings in `src/firebase.js`, and its name in `.firebaserc`.
3. Publish the rules, which let people see only their own orders:

   ```sh
   npx firebase-tools login
   npx firebase-tools deploy --only firestore:rules
   ```

If an order can't be saved to the account, it's kept in the browser instead.

## Files

| File                            | What it does                                 |
| ------------------------------- | -------------------------------------------- |
| `src/data/products.js`          | The products and their prices                |
| `src/components/ProductArt.jsx` | The drawing of each product                  |
| `src/cart.js`                   | The basket, used by the pages and the server |
| `api/checkout.js`               | Makes and checks payments                    |
| `src/orders.js`                 | Saves and lists orders                       |

## Author

[Mukesh Sharma](https://mukesh-sharma.vercel.app/)
