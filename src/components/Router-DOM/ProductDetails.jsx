import React, { useContext, useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import axios from "axios";
import { ProductContext } from "./ProductContext";
import "../API-Fetching/Product.css";

const ProductDetails = () => {
  const { id } = useParams();
  const { product, loading: contextLoading, error: contextError } =
    useContext(ProductContext);

  const existingItem = product.find((item) => String(item.id) === String(id));
  const [fetchedItem, setFetchedItem] = useState(null);
  const [fetching, setFetching] = useState(false);
  const [fetchError, setFetchError] = useState("");

  useEffect(() => {
    if (existingItem || !id) return;

    setFetching(true);
    setFetchError("");

    axios
      .get(`https://fakestoreapi.com/products/${id}`)
      .then((res) => {
        setFetchedItem(res.data);
      })
      .catch(() => {
        setFetchError("Product not found.");
      })
      .finally(() => {
        setFetching(false);
      });
  }, [existingItem, id]);

  const item = existingItem || fetchedItem;

  if ((contextLoading && !item) || fetching) return <h2>Loading details...</h2>;
  if (fetchError || (!item && contextError)) {
    return (
      <div>
        <h2>{fetchError || contextError}</h2>
        <Link to="/product">Back to Products</Link>
      </div>
    );
  }
  if (!item) return <h2>Product not found.</h2>;

  return (
    <div className="products-container">
      <Link to="/product">← Back to Products</Link>
      <div className="product-details">
        <img className="product-image" src={item.image} alt={item.title} />
        <div>
          <h1>{item.title}</h1>
          <p><strong>Category:</strong> {item.category}</p>
          <p>{item.description}</p>
          <h2>${item.price}</h2>
          <h3>
            Rating: {item.rating?.rate} ({item.rating?.count} reviews)
          </h3>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
