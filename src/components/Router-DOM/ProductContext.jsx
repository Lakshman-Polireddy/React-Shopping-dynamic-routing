import React, { createContext, useEffect, useState } from "react";
import axios from "axios";

export const ProductContext = createContext(null);

export const ProductProvider = ({ children }) => {
  const [product, setProduct] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    axios
      .get("https://fakestoreapi.com/products")
      .then((res) => {
        setProduct(res.data);
        setLoading(false);
      })
      .catch((err) => {
        setLoading(false); // was setLoading(true), which keeps "Loading" stuck on error
        setError("Please try after sometime.");
        console.log(err, "Error in fetching data");
      });
  }, []);

  return (
    <ProductContext.Provider value={{ product, loading, error }}>
      {children}
    </ProductContext.Provider>
  );
};

export default ProductProvider;
