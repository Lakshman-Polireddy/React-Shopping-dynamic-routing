import React from "react";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { ProductProvider } from "./components/Router-DOM/ProductContext";
import Home from "./components/Router-DOM/Home";
import About from "./components/Router-DOM/About";
import Contact from "./components/Router-DOM/Contact";
import NotFoundPage from "./components/Router-DOM/NotFoundPage";
import Navbar from "./components/Router-DOM/Navbar";
import Product from "./components/Router-DOM/Product";
import ProductDetails from "./components/Router-DOM/ProductDetails"
import NewTrend from "./components/Router-DOM/NewTrend"
import Offers from "./components/Router-DOM/Offers"
import LoginPage from "./components/UseNavigate/LoginPage";
import SignInPage from "./components/UseNavigate/SignInPage";
import {AuthProvider} from "./components/UseNavigate/AuthContext"

function App() {
  const router = createBrowserRouter([
    { path: "/", element: <LoginPage /> },
    { path: "/register", element: <SignInPage /> },
    {
      path: "/home", element: <Home />,
      children: [
        {
          path: "new-trand",
          element: <NewTrend />
        },
        {
          path: "offers",
          element: <Offers />
        }
      ]
    },
    {
      path: "/product",
      element: (
        <>
          <Navbar />
          <Product />
        </>
      ),
    },
    {
      path: "/product/:id",
      element: (
        <>
          <Navbar />
          <ProductDetails />
        </>
      ),
    },
    { path: "/about", element: <About /> },
    { path: "/contact", element: <Contact /> },
    { path: "*", element: <NotFoundPage /> },
  ]);

  return (
    <AuthProvider>
      <ProductProvider>
        <RouterProvider router={router} />
      </ProductProvider>
    </AuthProvider>

  );
}

export default App;
