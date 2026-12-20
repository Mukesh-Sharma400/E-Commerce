import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router";
import "@fontsource-variable/rubik";
import "./styles.css";
import Layout from "./components/Layout";
import Notice from "./components/Notice";
import Account from "./pages/Account";
import Basket from "./pages/Basket";
import Checkout from "./pages/Checkout";
import Home from "./pages/Home";
import Orders from "./pages/Orders";
import Product from "./pages/Product";
import { CartProvider } from "./state/cart";
import { SessionProvider } from "./state/session";
import { read } from "./storage";

const theme = read("theme");
if (theme) document.documentElement.style.colorScheme = theme;

const notFound = (
  <Notice
    title="Page not found"
    text="The link may be wrong, or the page may have moved."
  />
);

const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: "/", element: <Home /> },
      { path: "/product/:id", element: <Product /> },
      { path: "/basket", element: <Basket /> },
      { path: "/checkout", element: <Checkout /> },
      { path: "/orders", element: <Orders /> },
      { path: "/account", element: <Account /> },
      { path: "*", element: notFound },
    ],
  },
]);

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <SessionProvider>
      <CartProvider>
        <RouterProvider router={router} />
      </CartProvider>
    </SessionProvider>
  </StrictMode>
);
