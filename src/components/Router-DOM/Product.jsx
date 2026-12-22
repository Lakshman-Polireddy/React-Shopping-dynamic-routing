import React from "react";
// import { useProducts } from "./ProductContext";
import "../API-Fetching/Product.css";
import { useContext } from 'react'
import { ProductContext } from "./ProductContext"
import { Link } from "react-router-dom";

const Product = () => {
    const { product, loading, error } = useContext(ProductContext);

    if (loading) return <h2>Loading...</h2>;
    if (error) return <h2>{error}</h2>;

    return (
        <div className="products-container">
            <h1 className="title">Product Page!</h1>
            <div className="products-grid">
                {product.map((item) => (
                    <Link to={`/product/${item.id}`}
                        className="product-card"
                        key={item.id}
                        style={{ textDecoration: "none", color: "inherit" }}>

                        <img className="product-image" src={item.image} alt={item.title} />
                        <h2 className="product-title">{item.title}</h2>
                        <h2 className="product-price">{item.price}</h2>
                        <h3 className="product-rating">
                            {item.rating?.rate} - {item.rating?.count}
                        </h3>

                    </Link>
                ))}
            </div>
        </div>
    );
};

export default Product;
