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

function App() {
  const router = createBrowserRouter([
    { path: "/", element: <Home /> },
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
    <ProductProvider>
      <RouterProvider router={router} />
    </ProductProvider>
  );
}

export default App;
