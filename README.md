# E-Commerce Web App

![E-Commerce Web App](./thumbnail.jpg)

An online shop demo, built with React and Firebase to practise accounts, a basket and card payments. The products are samples, and nothing is sold or delivered.

## Features

- Sign up and log in with an email and password
- A page of sample products, such as phones and earphones
- Add products to the basket and remove them, with a running total
- Card payment with Stripe, in test mode
- Each order is saved in Firestore

## Technologies Used

- **Client:** [React](https://react.dev/) with the Context API, React Router, Material UI and Axios
- **Accounts and orders:** [Firebase](https://firebase.google.com/) Authentication and Firestore
- **Payments:** [Stripe](https://stripe.com/), through an Express API that runs as a Firebase function

## Getting Started

You need Node.js, the [Firebase CLI](https://firebase.google.com/docs/cli), and your own Firebase project and Stripe account.

1. Clone the repository and install both parts:

   ```bash
   git clone https://github.com/Mukesh-Sharma400/E-Commerce.git
   cd E-Commerce
   npm install
   npm install --prefix functions
   ```

2. Use your own settings:

   - Firebase project: `src/firebase.js` and `.firebaserc`
   - Stripe publishable test key: `src/App.js`
   - Stripe secret test key: `functions/index.js`. Never commit this one.
   - Address of the payment API: `src/axios.js`. It contains the name of the Firebase project.

3. Start the payment API:

   ```bash
   cd functions
   npm run serve
   ```

4. In a second terminal, start the shop from the project's folder, then open http://localhost:3000:

   ```bash
   npm start
   ```

## Good to know

This is an early project from 2022. The browser sends the total to be paid, so don't use it for real payments as it is.

## Author

[Mukesh Sharma](https://mukesh-sharma.vercel.app/)
